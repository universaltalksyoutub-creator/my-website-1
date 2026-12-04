import 'dotenv/config';
import crypto from 'crypto';
import express from 'express';
import fs from 'fs/promises';
import path from 'path';
import { createServer as createViteServer } from 'vite';

const SESSION_SECRET = process.env.SESSION_SECRET || crypto.randomBytes(32).toString('hex');
const OTP_TTL_MS = 5 * 60 * 1000;
const OTP_COOLDOWN_MS = 30 * 1000;
const OTP_MAX_ATTEMPTS = 5;
const SESSION_TTL_MS = 24 * 60 * 60 * 1000;

const PORT = 3000;
const DATA_DIR = path.resolve(process.cwd(), 'data');
const SUBSCRIBERS_FILE = path.resolve(DATA_DIR, 'newsletter-subscribers.json');
const RESERVATIONS_FILE = path.resolve(DATA_DIR, 'reservations.json');
const EYE_TEST_PAYMENTS_FILE = path.resolve(DATA_DIR, 'eye-test-payments.json');
const MERCHANT_AUTH_FILE = path.resolve(DATA_DIR, 'merchant-auth.json');

// Canonical server-side product pricing table so client cannot alter prices
const CANONICAL_PRODUCTS: Record<string, { name: string; price: number }> = {
  'elora-no-01': { name: 'ELORA NO. 01', price: 395 },
  verite: { name: 'VÉRITÉ', price: 370 },
  solenne: { name: 'SOLENNE', price: 390 },
  'monte-carlo': { name: 'MONTE CARLO', price: 365 },
  'saint-germain': { name: 'SAINT-GERMAIN', price: 350 },
  rivoli: { name: 'RIVOLI', price: 370 },
  opera: { name: 'OPÉRA', price: 360 },
  monaco: { name: 'MONACO', price: 345 },
  'celeste-optical': { name: 'CÉLESTE OPTICAL', price: 340 },
  'archiviste-optical': { name: 'ARCHIVISTE OPTICAL', price: 355 },
  'bellecour-optical': { name: 'BELLECOUR OPTICAL', price: 350 },
  capri: { name: 'CAPRI', price: 380 },
};

interface SubscriberRecord {
  email: string;
  subscribedAt: string;
}

interface ReservationRecord {
  reference: string;
  customerName: string;
  customerEmail: string;
  shippingCity: string;
  items: { productId: string; name: string; colorway: string; quantity: number; unitPrice: number }[];
  subtotal: number;
  createdAt: string;
  mode: 'boutique_reservation_demo';
}

type EyeTestPaymentStatus = 'pending' | 'approved' | 'rejected' | 'redeemed';

interface EyeTestPaymentRecord {
  transactionId: string;
  amount: number;
  status: EyeTestPaymentStatus;
  source: 'upi_qr' | 'merchant_preapproved' | 'razorpay';
  submittedAt: string;
  verifiedAt?: string;
  redeemedAt?: string;
  claimTokenHash?: string;
}

interface MerchantAuthRecord {
  salt: string;
  passcodeHashHex: string;
  claimedAt: string;
}

const RAZORPAY_ORDERS = new Map<string, { amount: number; createdAt: number; used: boolean }>();
let paymentMutex: Promise<void> = Promise.resolve();
let merchantClaimInFlight = false;

function withPaymentLock<T>(fn: () => Promise<T>): Promise<T> {
  const next = paymentMutex.then(fn, fn);
  paymentMutex = next.then(
    () => undefined,
    () => undefined
  );
  return next;
}

function sha256Hex(value: string): string {
  return crypto.createHash('sha256').update(value).digest('hex');
}

function timingSafeStringEqual(a: string, b: string): boolean {
  const aDigest = crypto.createHash('sha256').update(a).digest();
  const bDigest = crypto.createHash('sha256').update(b).digest();
  return crypto.timingSafeEqual(aDigest, bDigest);
}

async function readMerchantAuthRecord(): Promise<MerchantAuthRecord | null> {
  if (!MERCHANT_AUTH_FILE.startsWith(DATA_DIR + path.sep)) {
    throw new Error('Invalid storage path');
  }
  try {
    const raw = await fs.readFile(MERCHANT_AUTH_FILE, 'utf-8');
    const parsed = JSON.parse(raw) as Partial<MerchantAuthRecord>;
    if (
      typeof parsed?.salt === 'string' &&
      typeof parsed?.passcodeHashHex === 'string' &&
      typeof parsed?.claimedAt === 'string'
    ) {
      return {
        salt: parsed.salt,
        passcodeHashHex: parsed.passcodeHashHex,
        claimedAt: parsed.claimedAt,
      };
    }
    return null;
  } catch {
    return null;
  }
}

async function writeMerchantAuthRecord(record: MerchantAuthRecord): Promise<void> {
  if (!MERCHANT_AUTH_FILE.startsWith(DATA_DIR + path.sep)) {
    throw new Error('Invalid storage path');
  }
  await ensureDataDir();
  await fs.writeFile(MERCHANT_AUTH_FILE, JSON.stringify(record, null, 2), 'utf-8');
}

function normalizeUpiTransactionId(rawId: string): string {
  return rawId.trim().replace(/[\s-]+/g, '').toUpperCase();
}

function isStrictSequentialDigits(digits: string): boolean {
  let asc = true;
  let desc = true;
  for (let i = 1; i < digits.length; i++) {
    const prev = Number(digits[i - 1]);
    const curr = Number(digits[i]);
    if (curr !== (prev + 1) % 10) asc = false;
    if (prev !== (curr + 1) % 10) desc = false;
  }
  return asc || desc;
}

function isValidUpiTransactionId(rawId: string): boolean {
  const id = normalizeUpiTransactionId(rawId);
  if (id.length < 10 || id.length > 40) return false;

  // Reject all-identical characters (e.g. 111111111111) or simple 2-char repeats (121212121212)
  if (/^(.)\1+$/.test(id) || /^(..)\1+$/.test(id)) return false;

  // Case 1: Numeric UPI UTR / RRN / Bank Ref (12 to 22 digits, including leading 0)
  if (/^\d{12,22}$/.test(id)) {
    if (isStrictSequentialDigits(id)) return false;
    return true;
  }

  // Case 2: Alphanumeric UPI Transaction ID (FamPay FT/FAM..., PhonePe T/OM/NX..., GPay CICAg..., Bank UTRs)
  if (/^(?=[A-Z0-9_]{10,40}$)(?=.*[A-Z])(?=.*\d)[A-Z0-9_]+$/.test(id)) {
    return true;
  }

  return false;
}

interface OtpChallengeRecord {
  salt: string;
  otpHashHex: string;
  expiresAt: number;
  lastSentAt: number;
  attempts: number;
}

const otpChallenges = new Map<string, OtpChallengeRecord>();
const revokedTokens = new Set<string>();

function normalizePhoneNumber(rawPhone: string): string | null {
  const cleaned = rawPhone.replace(/[\s()-]/g, '').trim();
  if (/^[6-9]\d{9}$/.test(cleaned)) {
    return `+91${cleaned}`;
  }
  if (/^\+[1-9]\d{7,14}$/.test(cleaned)) {
    return cleaned;
  }
  return null;
}

function hashOtp(otp: string, salt: string): string {
  return crypto.scryptSync(otp, salt, 64).toString('hex');
}

function verifyOtpHash(otp: string, salt: string, expectedHashHex: string): boolean {
  const actual = Buffer.from(hashOtp(otp, salt), 'hex');
  const expected = Buffer.from(expectedHashHex, 'hex');
  if (actual.length !== expected.length) return false;
  return crypto.timingSafeEqual(actual, expected);
}

function createSessionToken(sub: string, role: 'user' | 'merchant' = 'user'): string {
  const payload = Buffer.from(
    JSON.stringify({
      sub,
      role,
      jti: crypto.randomUUID(),
      exp: Date.now() + SESSION_TTL_MS,
    })
  ).toString('base64url');
  const sig = crypto
    .createHmac('sha256', SESSION_SECRET)
    .update(payload)
    .digest('base64url');
  return `${payload}.${sig}`;
}

function verifySessionToken(
  token: string,
  expectedRole?: 'user' | 'merchant'
): { sub: string; role: 'user' | 'merchant'; jti: string; exp: number } | null {
  const parts = token.split('.');
  if (parts.length !== 2) return null;
  const [payload, sig] = parts;
  const expectedSig = crypto
    .createHmac('sha256', SESSION_SECRET)
    .update(payload)
    .digest('base64url');
  const sigBuf = Buffer.from(sig);
  const expectedBuf = Buffer.from(expectedSig);
  if (sigBuf.length !== expectedBuf.length || !crypto.timingSafeEqual(sigBuf, expectedBuf)) {
    return null;
  }
  try {
    const parsed = JSON.parse(Buffer.from(payload, 'base64url').toString('utf-8')) as {
      sub?: unknown;
      role?: unknown;
      jti?: unknown;
      exp?: unknown;
    };
    const role: 'user' | 'merchant' = parsed.role === 'merchant' ? 'merchant' : 'user';
    if (
      typeof parsed.sub !== 'string' ||
      typeof parsed.jti !== 'string' ||
      typeof parsed.exp !== 'number' ||
      parsed.exp < Date.now() ||
      revokedTokens.has(parsed.jti) ||
      (expectedRole && role !== expectedRole)
    ) {
      return null;
    }
    return { sub: parsed.sub, role, jti: parsed.jti, exp: parsed.exp };
  } catch {
    return null;
  }
}

function requireMerchantAuth(
  req: express.Request,
  res: express.Response,
  next: express.NextFunction
): void {
  const authHeader = req.headers.authorization || '';
  const token = authHeader.startsWith('Bearer ') ? authHeader.slice(7).trim() : '';
  const session = token ? verifySessionToken(token, 'merchant') : null;
  if (!session) {
    res.status(401).json({ error: 'Merchant authentication required.' });
    return;
  }
  next();
}

async function sendSmsOtp(phone: string, otp: string): Promise<{ ok: boolean; error?: string; notConfigured?: boolean }> {
  const twilioSid = process.env.TWILIO_ACCOUNT_SID?.trim();
  const twilioToken = process.env.TWILIO_AUTH_TOKEN?.trim();
  const twilioFrom = process.env.TWILIO_PHONE_NUMBER?.trim();
  const fast2SmsKey = process.env.FAST2SMS_API_KEY?.trim();

  if (twilioSid && twilioToken && twilioFrom) {
    const endpoint = `https://api.twilio.com/2010-04-01/Accounts/${encodeURIComponent(
      twilioSid
    )}/Messages.json`;
    const body = new URLSearchParams({
      To: phone,
      From: twilioFrom,
      Body: `Your EYEFY login verification code is ${otp}. Valid for 5 minutes.`,
    });
    const authHeader = Buffer.from(`${twilioSid}:${twilioToken}`).toString('base64');
    const resp = await fetch(endpoint, {
      method: 'POST',
      headers: {
        Authorization: `Basic ${authHeader}`,
        'Content-Type': 'application/x-www-form-urlencoded',
      },
      body: body.toString(),
    });
    if (!resp.ok) {
      return { ok: false, error: 'SMS carrier could not deliver the verification code. Please check your phone number.' };
    }
    return { ok: true };
  }

  if (fast2SmsKey) {
    const indianTenDigit = phone.startsWith('+91') ? phone.slice(3) : null;
    if (!indianTenDigit || !/^[6-9]\d{9}$/.test(indianTenDigit)) {
      return { ok: false, error: 'Configured SMS provider supports 10-digit Indian mobile numbers (+91).' };
    }
    const resp = await fetch('https://www.fast2sms.com/dev/bulkV2', {
      method: 'POST',
      headers: {
        authorization: fast2SmsKey,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        route: 'otp',
        variables_values: otp,
        numbers: indianTenDigit,
      }),
    });
    if (!resp.ok) {
      return { ok: false, error: 'SMS service failed to send OTP. Please try again shortly.' };
    }
    return { ok: true };
  }

  return {
    ok: false,
    notConfigured: true,
    error: 'SMS delivery is not configured yet. Add Twilio (TWILIO_ACCOUNT_SID, TWILIO_AUTH_TOKEN, TWILIO_PHONE_NUMBER) or FAST2SMS_API_KEY in Secrets to send live SMS OTPs.',
  };
}

async function ensureDataDir(): Promise<void> {
  await fs.mkdir(DATA_DIR, { recursive: true });
}

async function readJsonArray<T>(filePath: string): Promise<T[]> {
  // Path confinement check
  if (!filePath.startsWith(DATA_DIR + path.sep)) {
    throw new Error('Invalid storage path');
  }
  try {
    const raw = await fs.readFile(filePath, 'utf-8');
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

async function writeJsonArray<T>(filePath: string, data: T[]): Promise<void> {
  if (!filePath.startsWith(DATA_DIR + path.sep)) {
    throw new Error('Invalid storage path');
  }
  await ensureDataDir();
  await fs.writeFile(filePath, JSON.stringify(data, null, 2), 'utf-8');
}

const EMAIL_REGEX = /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)+$/;

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '100kb' }));

  app.get('/api/health', (_req, res) => {
    res.json({ status: 'ok', brand: 'EYEFY' });
  });

  app.post('/api/newsletter', async (req, res) => {
    try {
      const rawEmail = typeof req.body?.email === 'string' ? req.body.email.trim() : '';
      if (!rawEmail || rawEmail.length > 254 || !EMAIL_REGEX.test(rawEmail)) {
        res.status(400).json({
          error: 'Please enter a valid email address.',
        });
        return;
      }

      const normalizedEmail = rawEmail.toLowerCase();
      const subscribers = await readJsonArray<SubscriberRecord>(SUBSCRIBERS_FILE);
      const exists = subscribers.some((sub) => sub.email === normalizedEmail);

      if (exists) {
        res.status(200).json({
          status: 'already_subscribed',
          message: 'This email is already inscribed on the EYEFY private list.',
        });
        return;
      }

      const updated: SubscriberRecord[] = [
        ...subscribers,
        { email: normalizedEmail, subscribedAt: new Date().toISOString() },
      ];
      await writeJsonArray(SUBSCRIBERS_FILE, updated);

      res.status(201).json({
        status: 'subscribed',
        message: 'Thank you. You are now subscribed to EYEFY optical dispatches.',
      });
    } catch {
      res.status(500).json({
        error: 'Unable to save your subscription right now. Please try again shortly.',
      });
    }
  });

  app.post('/api/reservations', async (req, res) => {
    try {
      const customerName =
        typeof req.body?.customerName === 'string' ? req.body.customerName.trim() : '';
      const customerEmail =
        typeof req.body?.customerEmail === 'string' ? req.body.customerEmail.trim().toLowerCase() : '';
      const shippingCity =
        typeof req.body?.shippingCity === 'string' ? req.body.shippingCity.trim() : '';
      const rawItems = Array.isArray(req.body?.items) ? req.body.items : [];

      if (!customerName || customerName.length < 2 || customerName.length > 100) {
        res.status(400).json({ error: 'Please enter your full name.' });
        return;
      }
      if (!customerEmail || !EMAIL_REGEX.test(customerEmail)) {
        res.status(400).json({ error: 'Please provide a valid email address.' });
        return;
      }
      if (!shippingCity || shippingCity.length < 2 || shippingCity.length > 120) {
        res.status(400).json({ error: 'Please provide your city and country for concierge dispatch.' });
        return;
      }
      if (rawItems.length === 0 || rawItems.length > 20) {
        res.status(400).json({ error: 'Your shopping bag is empty.' });
        return;
      }

      const verifiedItems: ReservationRecord['items'] = [];
      let subtotal = 0;

      for (const entry of rawItems) {
        const productId = typeof entry?.productId === 'string' ? entry.productId : '';
        const colorway =
          typeof entry?.colorway === 'string' ? entry.colorway.trim().slice(0, 60) : 'Standard';
        const qty = Number(entry?.quantity);

        const canonical = CANONICAL_PRODUCTS[productId];
        if (!canonical || !Number.isInteger(qty) || qty < 1 || qty > 10) {
          res.status(400).json({ error: 'One or more selected frames are invalid.' });
          return;
        }

        verifiedItems.push({
          productId,
          name: canonical.name,
          colorway,
          quantity: qty,
          unitPrice: canonical.price,
        });
        subtotal += canonical.price * qty;
      }

      const randomCode = Math.floor(100000 + Math.random() * 900000);
      const reservation: ReservationRecord = {
        reference: `ME-${randomCode}`,
        customerName,
        customerEmail,
        shippingCity,
        items: verifiedItems,
        subtotal,
        createdAt: new Date().toISOString(),
        mode: 'boutique_reservation_demo',
      };

      const existing = await readJsonArray<ReservationRecord>(RESERVATIONS_FILE);
      await writeJsonArray(RESERVATIONS_FILE, [reservation, ...existing].slice(0, 100));

      res.status(201).json({
        status: 'reserved',
        reservation,
      });
    } catch {
      res.status(500).json({
        error: 'Unable to record your boutique reservation. Please try again.',
      });
    }
  });

  app.get('/api/eye-test/payment-config', (_req, res) => {
    const razorpayKeyId = process.env.RAZORPAY_KEY_ID?.trim();
    const razorpaySecret = process.env.RAZORPAY_KEY_SECRET?.trim();
    res.status(200).json({
      amountInr: 29,
      razorpayEnabled: Boolean(razorpayKeyId && razorpaySecret),
      razorpayKeyId: razorpayKeyId && razorpaySecret ? razorpayKeyId : null,
    });
  });

  app.post('/api/eye-test/razorpay/create-order', async (_req, res) => {
    try {
      const razorpayKeyId = process.env.RAZORPAY_KEY_ID?.trim();
      const razorpaySecret = process.env.RAZORPAY_KEY_SECRET?.trim();
      if (!razorpayKeyId || !razorpaySecret) {
        res.status(503).json({ error: 'Instant gateway payment is not configured.' });
        return;
      }

      const authHeader = Buffer.from(`${razorpayKeyId}:${razorpaySecret}`).toString('base64');
      const orderRes = await fetch('https://api.razorpay.com/v1/orders', {
        method: 'POST',
        headers: {
          Authorization: `Basic ${authHeader}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          amount: 2900,
          currency: 'INR',
          receipt: `eyefy_${Date.now()}`,
          notes: { purpose: 'EYEFY Online Eye Test' },
        }),
      });

      if (!orderRes.ok) {
        res.status(502).json({ error: 'Unable to initialize payment order. Please try QR verification.' });
        return;
      }

      const orderData = (await orderRes.json()) as { id?: string; amount?: number; currency?: string };
      if (!orderData.id) {
        res.status(502).json({ error: 'Invalid payment order response.' });
        return;
      }

      RAZORPAY_ORDERS.set(orderData.id, {
        amount: 2900,
        createdAt: Date.now(),
        used: false,
      });

      res.status(201).json({
        orderId: orderData.id,
        amount: 2900,
        currency: 'INR',
        keyId: razorpayKeyId,
      });
    } catch {
      res.status(500).json({ error: 'Unable to create Razorpay order right now.' });
    }
  });

  app.post('/api/eye-test/razorpay/verify', async (req, res) => {
    try {
      const razorpayKeyId = process.env.RAZORPAY_KEY_ID?.trim();
      const razorpaySecret = process.env.RAZORPAY_KEY_SECRET?.trim();
      if (!razorpayKeyId || !razorpaySecret) {
        res.status(503).json({ error: 'Instant gateway payment is not configured.' });
        return;
      }

      const orderId = typeof req.body?.razorpay_order_id === 'string' ? req.body.razorpay_order_id.trim() : '';
      const paymentId = typeof req.body?.razorpay_payment_id === 'string' ? req.body.razorpay_payment_id.trim() : '';
      const signature = typeof req.body?.razorpay_signature === 'string' ? req.body.razorpay_signature.trim() : '';

      if (!orderId || !paymentId || !signature) {
        res.status(400).json({ error: 'Missing payment verification details.' });
        return;
      }

      const trackedOrder = RAZORPAY_ORDERS.get(orderId);
      if (!trackedOrder || trackedOrder.used) {
        res.status(400).json({ error: 'Payment order not found or already redeemed.' });
        return;
      }

      const expectedSignature = crypto
        .createHmac('sha256', razorpaySecret)
        .update(`${orderId}|${paymentId}`)
        .digest('hex');

      if (!timingSafeStringEqual(signature, expectedSignature)) {
        res.status(400).json({ error: 'Invalid payment signature.' });
        return;
      }

      const authHeader = Buffer.from(`${razorpayKeyId}:${razorpaySecret}`).toString('base64');
      const paymentRes = await fetch(`https://api.razorpay.com/v1/payments/${encodeURIComponent(paymentId)}`, {
        headers: { Authorization: `Basic ${authHeader}` },
      });

      if (!paymentRes.ok) {
        res.status(502).json({ error: 'Could not verify payment with gateway.' });
        return;
      }

      const paymentInfo = (await paymentRes.json()) as {
        status?: string;
        amount?: number;
        currency?: string;
        order_id?: string;
      };

      if (
        (paymentInfo.status !== 'captured' && paymentInfo.status !== 'authorized') ||
        paymentInfo.amount !== 2900 ||
        paymentInfo.currency !== 'INR' ||
        paymentInfo.order_id !== orderId
      ) {
        res.status(400).json({ error: '₹29 payment was not completed.' });
        return;
      }

      const outcome = await withPaymentLock(async () => {
        const existingPayments = await readJsonArray<EyeTestPaymentRecord>(EYE_TEST_PAYMENTS_FILE);
        const normalizedPaymentId = paymentId.toUpperCase();
        if (existingPayments.some((entry) => entry.transactionId === normalizedPaymentId)) {
          return { ok: false as const, error: 'This payment has already been redeemed.' };
        }

        trackedOrder.used = true;
        const nowIso = new Date().toISOString();
        const record: EyeTestPaymentRecord = {
          transactionId: normalizedPaymentId,
          amount: 29,
          status: 'redeemed',
          source: 'razorpay',
          submittedAt: nowIso,
          verifiedAt: nowIso,
          redeemedAt: nowIso,
        };
        await writeJsonArray(EYE_TEST_PAYMENTS_FILE, [record, ...existingPayments].slice(0, 500));
        return { ok: true as const };
      });

      if (!outcome.ok) {
        res.status(400).json({ error: outcome.error });
        return;
      }

      res.status(200).json({ status: 'verified', amount: 29 });
    } catch {
      res.status(500).json({ error: 'Unable to verify payment right now.' });
    }
  });

  app.post('/api/eye-test/verify-payment', async (req, res) => {
    try {
      const rawTransactionInput =
        typeof req.body?.transactionId === 'string' ? req.body.transactionId.trim() : '';

      if (!rawTransactionInput || rawTransactionInput.length > 100) {
        res.status(400).json({
          error: 'Invalid ID. Please enter a valid 12-digit UPI Transaction ID / UTR.',
        });
        return;
      }

      const rawId = normalizeUpiTransactionId(rawTransactionInput);
      if (!isValidUpiTransactionId(rawId)) {
        res.status(400).json({
          error: 'Invalid ID. Please enter a valid UPI Transaction ID / UTR.',
        });
        return;
      }

      const result = await withPaymentLock(async () => {
        const existingPayments = await readJsonArray<EyeTestPaymentRecord>(EYE_TEST_PAYMENTS_FILE);
        const matchIndex = existingPayments.findIndex((entry) => entry.transactionId === rawId);

        if (matchIndex >= 0) {
          const match = existingPayments[matchIndex];
          // Legacy records before status field were already redeemed
          const effectiveStatus: EyeTestPaymentStatus = match.status || 'redeemed';

          if (effectiveStatus === 'redeemed') {
            return {
              httpStatus: 400,
              body: { error: 'This Transaction ID has already been used for a previous eye test.' },
            };
          }

          if (effectiveStatus === 'rejected') {
            return {
              httpStatus: 400,
              body: {
                error: 'Invalid ID. No ₹29 payment was found for this Transaction ID.',
              },
            };
          }

          if (effectiveStatus === 'approved') {
            const nowIso = new Date().toISOString();
            const updated = [...existingPayments];
            updated[matchIndex] = {
              ...match,
              status: 'redeemed',
              redeemedAt: nowIso,
            };
            await writeJsonArray(EYE_TEST_PAYMENTS_FILE, updated);
            return {
              httpStatus: 200,
              body: { status: 'verified', amount: 29 },
            };
          }

          // Currently pending merchant confirmation: refresh claim token for this submission
          const freshClaimToken = crypto.randomBytes(24).toString('hex');
          const updated = [...existingPayments];
          updated[matchIndex] = {
            ...match,
            claimTokenHash: sha256Hex(freshClaimToken),
          };
          await writeJsonArray(EYE_TEST_PAYMENTS_FILE, updated);
          return {
            httpStatus: 202,
            body: {
              status: 'pending',
              transactionId: rawId,
              claimToken: freshClaimToken,
              message:
                'Awaiting ₹29 payment confirmation. Your eye test will start automatically once this Transaction ID is verified.',
            },
          };
        }

        // Never auto-unlock unknown/random 12-digit IDs
        const claimToken = crypto.randomBytes(24).toString('hex');
        const pendingRecord: EyeTestPaymentRecord = {
          transactionId: rawId,
          amount: 29,
          status: 'pending',
          source: 'upi_qr',
          submittedAt: new Date().toISOString(),
          claimTokenHash: sha256Hex(claimToken),
        };
        await writeJsonArray(
          EYE_TEST_PAYMENTS_FILE,
          [pendingRecord, ...existingPayments].slice(0, 500)
        );
        return {
          httpStatus: 202,
          body: {
            status: 'pending',
            transactionId: rawId,
            claimToken,
            message:
              'Awaiting ₹29 payment confirmation. Your eye test will start automatically once this Transaction ID is verified.',
          },
        };
      });

      res.status(result.httpStatus).json(result.body);
    } catch {
      res.status(500).json({
        error: 'Unable to verify payment ID right now. Please try again.',
      });
    }
  });

  app.get('/api/eye-test/payment-status', async (req, res) => {
    try {
      const rawId =
        typeof req.query?.transactionId === 'string'
          ? normalizeUpiTransactionId(req.query.transactionId)
          : '';
      const claimToken =
        typeof req.query?.claimToken === 'string' ? req.query.claimToken.trim() : '';

      if (!rawId || !claimToken) {
        res.status(400).json({ error: 'Missing transactionId or claimToken.' });
        return;
      }

      const existingPayments = await readJsonArray<EyeTestPaymentRecord>(EYE_TEST_PAYMENTS_FILE);
      const match = existingPayments.find((entry) => entry.transactionId === rawId);
      if (!match || !match.claimTokenHash || !timingSafeStringEqual(sha256Hex(claimToken), match.claimTokenHash)) {
        res.status(404).json({ error: 'Verification request not found.' });
        return;
      }

      const effectiveStatus: EyeTestPaymentStatus = match.status || 'redeemed';
      res.status(200).json({ status: effectiveStatus });
    } catch {
      res.status(500).json({ error: 'Unable to check payment status.' });
    }
  });

  // Merchant Payment Verification Auth & Controls
  app.get('/api/merchant/auth-status', async (_req, res) => {
    const envPasscode = process.env.EYEFY_MERCHANT_PASSCODE?.trim();
    const claimedRecord = await readMerchantAuthRecord();
    res.status(200).json({
      configuredViaEnv: Boolean(envPasscode),
      claimed: Boolean(claimedRecord),
    });
  });

  app.post('/api/merchant/claim', async (req, res) => {
    if (merchantClaimInFlight) {
      res.status(409).json({ error: 'Setup already in progress.' });
      return;
    }
    merchantClaimInFlight = true;
    try {
      const envPasscode = process.env.EYEFY_MERCHANT_PASSCODE?.trim();
      if (envPasscode) {
        res.status(403).json({
          error: 'Merchant passcode is already configured in Secrets. Please sign in.',
        });
        return;
      }

      const existing = await readMerchantAuthRecord();
      if (existing) {
        res.status(403).json({
          error: 'Merchant passcode has already been claimed. Please sign in.',
        });
        return;
      }

      const passcode = typeof req.body?.passcode === 'string' ? req.body.passcode.trim() : '';
      if (passcode.length < 6 || passcode.length > 100) {
        res.status(400).json({ error: 'Please choose a passcode of at least 6 characters.' });
        return;
      }

      const salt = crypto.randomBytes(16).toString('hex');
      const passcodeHashHex = hashOtp(passcode, salt);
      await writeMerchantAuthRecord({
        salt,
        passcodeHashHex,
        claimedAt: new Date().toISOString(),
      });

      const token = createSessionToken('merchant', 'merchant');
      res.status(201).json({ status: 'claimed', token });
    } catch {
      res.status(500).json({ error: 'Unable to save merchant passcode.' });
    } finally {
      merchantClaimInFlight = false;
    }
  });

  app.post('/api/merchant/login', async (req, res) => {
    try {
      const passcode = typeof req.body?.passcode === 'string' ? req.body.passcode.trim() : '';
      if (!passcode) {
        res.status(400).json({ error: 'Please enter your merchant passcode.' });
        return;
      }

      const envPasscode = process.env.EYEFY_MERCHANT_PASSCODE?.trim();
      if (envPasscode) {
        if (!timingSafeStringEqual(passcode, envPasscode)) {
          res.status(401).json({ error: 'Incorrect merchant passcode.' });
          return;
        }
        const token = createSessionToken('merchant', 'merchant');
        res.status(200).json({ status: 'authenticated', token });
        return;
      }

      const claimed = await readMerchantAuthRecord();
      if (!claimed) {
        res.status(400).json({ error: 'No merchant passcode configured yet. Set one up first.' });
        return;
      }

      if (!verifyOtpHash(passcode, claimed.salt, claimed.passcodeHashHex)) {
        res.status(401).json({ error: 'Incorrect merchant passcode.' });
        return;
      }

      const token = createSessionToken('merchant', 'merchant');
      res.status(200).json({ status: 'authenticated', token });
    } catch {
      res.status(500).json({ error: 'Unable to verify merchant login.' });
    }
  });

  app.post('/api/merchant/logout', (req, res) => {
    const authHeader = req.headers.authorization || '';
    const token = authHeader.startsWith('Bearer ') ? authHeader.slice(7).trim() : '';
    const session = token ? verifySessionToken(token, 'merchant') : null;
    if (session) {
      revokedTokens.add(session.jti);
    }
    res.status(200).json({ status: 'logged_out' });
  });

  app.get('/api/merchant/payments', requireMerchantAuth, async (_req, res) => {
    try {
      const payments = await readJsonArray<EyeTestPaymentRecord>(EYE_TEST_PAYMENTS_FILE);
      const sanitized = payments.map((p) => ({
        transactionId: p.transactionId,
        amount: p.amount,
        status: p.status || 'redeemed',
        source: p.source || 'upi_qr',
        submittedAt: p.submittedAt || p.verifiedAt || new Date().toISOString(),
        verifiedAt: p.verifiedAt ?? null,
        redeemedAt: p.redeemedAt ?? null,
      }));
      res.status(200).json({ payments: sanitized });
    } catch {
      res.status(500).json({ error: 'Unable to load payment verification records.' });
    }
  });

  app.post('/api/merchant/payments/approve', requireMerchantAuth, async (req, res) => {
    try {
      const rawId =
        typeof req.body?.transactionId === 'string'
          ? normalizeUpiTransactionId(req.body.transactionId)
          : '';
      if (!rawId || !isValidUpiTransactionId(rawId)) {
        res.status(400).json({ error: 'Please provide a valid UPI Transaction ID / UTR.' });
        return;
      }

      const result = await withPaymentLock(async () => {
        const payments = await readJsonArray<EyeTestPaymentRecord>(EYE_TEST_PAYMENTS_FILE);
        const idx = payments.findIndex((p) => p.transactionId === rawId);
        const nowIso = new Date().toISOString();

        if (idx >= 0) {
          const existing = payments[idx];
          if ((existing.status || 'redeemed') === 'redeemed') {
            return { ok: false as const, error: 'This Transaction ID has already been redeemed.' };
          }
          const updated = [...payments];
          updated[idx] = {
            ...existing,
            status: 'approved',
            verifiedAt: nowIso,
          };
          await writeJsonArray(EYE_TEST_PAYMENTS_FILE, updated);
          return { ok: true as const };
        }

        const newRecord: EyeTestPaymentRecord = {
          transactionId: rawId,
          amount: 29,
          status: 'approved',
          source: 'merchant_preapproved',
          submittedAt: nowIso,
          verifiedAt: nowIso,
        };
        await writeJsonArray(EYE_TEST_PAYMENTS_FILE, [newRecord, ...payments].slice(0, 500));
        return { ok: true as const };
      });

      if (!result.ok) {
        res.status(400).json({ error: result.error });
        return;
      }
      res.status(200).json({ status: 'approved', transactionId: rawId });
    } catch {
      res.status(500).json({ error: 'Unable to approve Transaction ID.' });
    }
  });

  app.post('/api/merchant/payments/reject', requireMerchantAuth, async (req, res) => {
    try {
      const rawId =
        typeof req.body?.transactionId === 'string'
          ? normalizeUpiTransactionId(req.body.transactionId)
          : '';
      if (!rawId) {
        res.status(400).json({ error: 'Missing Transaction ID.' });
        return;
      }

      const result = await withPaymentLock(async () => {
        const payments = await readJsonArray<EyeTestPaymentRecord>(EYE_TEST_PAYMENTS_FILE);
        const idx = payments.findIndex((p) => p.transactionId === rawId);
        if (idx < 0) {
          return { ok: false as const, error: 'Transaction ID not found.' };
        }
        if ((payments[idx].status || 'redeemed') === 'redeemed') {
          return { ok: false as const, error: 'Cannot reject an already redeemed Transaction ID.' };
        }
        const updated = [...payments];
        updated[idx] = {
          ...payments[idx],
          status: 'rejected',
          verifiedAt: new Date().toISOString(),
        };
        await writeJsonArray(EYE_TEST_PAYMENTS_FILE, updated);
        return { ok: true as const };
      });

      if (!result.ok) {
        res.status(400).json({ error: result.error });
        return;
      }
      res.status(200).json({ status: 'rejected', transactionId: rawId });
    } catch {
      res.status(500).json({ error: 'Unable to reject Transaction ID.' });
    }
  });

  app.post('/api/merchant/payments/add-utrs', requireMerchantAuth, async (req, res) => {
    try {
      const rawList: string = typeof req.body?.utrs === 'string' ? req.body.utrs : '';
      const candidates: string[] = rawList
        .split(/[\r\n,;]+/)
        .map((s: string) => normalizeUpiTransactionId(s))
        .filter(Boolean);

      if (candidates.length === 0 || candidates.length > 50) {
        res.status(400).json({ error: 'Enter 1 to 50 valid Transaction IDs separated by commas or new lines.' });
        return;
      }

      const invalid = candidates.filter((id) => !isValidUpiTransactionId(id));
      if (invalid.length > 0) {
        res.status(400).json({ error: `Invalid Transaction ID format: ${invalid[0]}` });
        return;
      }

      const addedCount = await withPaymentLock(async () => {
        const payments = await readJsonArray<EyeTestPaymentRecord>(EYE_TEST_PAYMENTS_FILE);
        const nowIso = new Date().toISOString();
        let next = [...payments];
        let count = 0;

        for (const id of Array.from(new Set(candidates))) {
          const idx = next.findIndex((p) => p.transactionId === id);
          if (idx >= 0) {
            if ((next[idx].status || 'redeemed') !== 'redeemed') {
              next[idx] = { ...next[idx], status: 'approved', verifiedAt: nowIso };
              count += 1;
            }
          } else {
            next = [
              {
                transactionId: id,
                amount: 29,
                status: 'approved',
                source: 'merchant_preapproved',
                submittedAt: nowIso,
                verifiedAt: nowIso,
              },
              ...next,
            ];
            count += 1;
          }
        }
        await writeJsonArray(EYE_TEST_PAYMENTS_FILE, next.slice(0, 500));
        return count;
      });

      res.status(200).json({ status: 'added', count: addedCount });
    } catch {
      res.status(500).json({ error: 'Unable to add Transaction IDs.' });
    }
  });

  app.post('/api/auth/send-otp', async (req, res) => {
    try {
      const rawPhone = typeof req.body?.phone === 'string' ? req.body.phone : '';
      const phone = normalizePhoneNumber(rawPhone);
      if (!phone) {
        res.status(400).json({
          error: 'Please enter a valid mobile number (e.g. 10-digit number or +country code).',
        });
        return;
      }

      const existing = otpChallenges.get(phone);
      const now = Date.now();
      if (existing && now - existing.lastSentAt < OTP_COOLDOWN_MS) {
        const waitSec = Math.ceil((OTP_COOLDOWN_MS - (now - existing.lastSentAt)) / 1000);
        res.status(429).json({
          error: `Please wait ${waitSec}s before requesting another OTP.`,
        });
        return;
      }

      const otp = crypto.randomInt(100000, 1000000).toString();
      const smsResult = await sendSmsOtp(phone, otp);
      if (!smsResult.ok) {
        res.status(smsResult.notConfigured ? 503 : 502).json({
          error: smsResult.error || 'Failed to send OTP.',
        });
        return;
      }

      const salt = crypto.randomBytes(16).toString('hex');
      otpChallenges.set(phone, {
        salt,
        otpHashHex: hashOtp(otp, salt),
        expiresAt: now + OTP_TTL_MS,
        lastSentAt: now,
        attempts: 0,
      });

      res.status(200).json({
        status: 'sent',
        phone,
      });
    } catch {
      res.status(500).json({ error: 'Unable to send OTP right now. Please try again.' });
    }
  });

  app.post('/api/auth/verify-otp', (req, res) => {
    const rawPhone = typeof req.body?.phone === 'string' ? req.body.phone : '';
    const rawOtp = typeof req.body?.otp === 'string' ? req.body.otp.trim() : '';
    const phone = normalizePhoneNumber(rawPhone);

    if (!phone || !/^\d{6}$/.test(rawOtp)) {
      res.status(400).json({ error: 'Please enter a valid phone number and 6-digit OTP.' });
      return;
    }

    const challenge = otpChallenges.get(phone);
    if (!challenge) {
      res.status(400).json({ error: 'No active OTP found for this number. Please request a new OTP.' });
      return;
    }

    if (Date.now() > challenge.expiresAt) {
      otpChallenges.delete(phone);
      res.status(400).json({ error: 'This OTP has expired. Please request a new code.' });
      return;
    }

    if (challenge.attempts >= OTP_MAX_ATTEMPTS) {
      otpChallenges.delete(phone);
      res.status(429).json({ error: 'Too many invalid attempts. Please request a fresh OTP.' });
      return;
    }

    if (!verifyOtpHash(rawOtp, challenge.salt, challenge.otpHashHex)) {
      challenge.attempts += 1;
      res.status(401).json({ error: 'Incorrect OTP. Please check the code sent to your number.' });
      return;
    }

    otpChallenges.delete(phone);
    const token = createSessionToken(phone);
    res.status(200).json({
      status: 'authenticated',
      phone,
      token,
    });
  });

  app.get('/api/auth/me', (req, res) => {
    const authHeader = req.headers.authorization || '';
    const token = authHeader.startsWith('Bearer ') ? authHeader.slice(7).trim() : '';
    const session = token ? verifySessionToken(token) : null;
    if (!session) {
      res.status(401).json({ error: 'Not signed in.' });
      return;
    }
    res.status(200).json({ phone: session.sub });
  });

  app.post('/api/auth/logout', (req, res) => {
    const authHeader = req.headers.authorization || '';
    const token = authHeader.startsWith('Bearer ') ? authHeader.slice(7).trim() : '';
    const session = token ? verifySessionToken(token) : null;
    if (session) {
      revokedTokens.add(session.jti);
    }
    res.status(200).json({ status: 'logged_out' });
  });

  const publicAssetsDir = path.resolve(process.cwd(), 'public', 'assets');
  app.use(
    '/assets',
    express.static(publicAssetsDir, {
      maxAge: '1h',
      etag: true,
      lastModified: true,
      acceptRanges: true,
    })
  );

  if (process.env.NODE_ENV !== 'production') {
    const srcAssetsDir = path.resolve(process.cwd(), 'src', 'assets');
    app.use(
      '/src/assets',
      express.static(srcAssetsDir, {
        maxAge: '1h',
        etag: true,
        lastModified: true,
      })
    );

    const vite = await createViteServer({
      server: {
        middlewareMode: true,
        hmr: false,
      },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(process.cwd(), 'dist');
    app.use(express.static(distDir, { maxAge: '1h' }));
    app.get('*', (_req, res) => {
      res.sendFile(path.resolve(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`MAISON ÉLORA server running on http://localhost:${PORT}`);
  });
}

startServer();
