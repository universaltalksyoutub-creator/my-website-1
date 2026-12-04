import React, { useCallback, useEffect, useState } from 'react';
import QRCode from 'qrcode';
import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  Clock,
  CreditCard,
  Loader2,
  RotateCcw,
  ShieldCheck,
  X,
} from 'lucide-react';

interface EyeTestPaymentModalProps {
  open: boolean;
  onClose: () => void;
  onPaymentComplete: () => void;
}

interface RazorpaySuccessResponse {
  razorpay_order_id: string;
  razorpay_payment_id: string;
  razorpay_signature: string;
}

interface RazorpayInstance {
  open: () => void;
  on: (event: string, handler: () => void) => void;
}

declare global {
  interface Window {
    Razorpay?: new (options: Record<string, unknown>) => RazorpayInstance;
  }
}

const FIXED_AMOUNT_INR = 29;
const PAYEE_VPA = 'parasharji13@fam';
const UPI_PAYMENT_URI = `upi://pay?pa=${encodeURIComponent(PAYEE_VPA)}&pn=${encodeURIComponent(
  'EYEFY'
)}&am=${FIXED_AMOUNT_INR}&cu=INR&tn=${encodeURIComponent('EYEFY Online Eye Test')}`;

function loadRazorpayCheckoutScript(): Promise<boolean> {
  if (typeof window !== 'undefined' && window.Razorpay) {
    return Promise.resolve(true);
  }
  return new Promise((resolve) => {
    const existing = document.querySelector<HTMLScriptElement>(
      'script[src="https://checkout.razorpay.com/v1/checkout.js"]'
    );
    if (existing) {
      existing.addEventListener('load', () => resolve(true), { once: true });
      existing.addEventListener('error', () => resolve(false), { once: true });
      return;
    }
    const script = document.createElement('script');
    script.src = 'https://checkout.razorpay.com/v1/checkout.js';
    script.async = true;
    script.onload = () => resolve(true);
    script.onerror = () => resolve(false);
    document.body.appendChild(script);
  });
}

export const EyeTestPaymentModal: React.FC<EyeTestPaymentModalProps> = ({
  open,
  onClose,
  onPaymentComplete,
}) => {
  const [qrDataUrl, setQrDataUrl] = useState<string>('');
  const [transactionId, setTransactionId] = useState('');
  const [idError, setIdError] = useState<string | null>(null);
  const [isVerifying, setIsVerifying] = useState(false);
  const [paymentConfirmed, setPaymentConfirmed] = useState(false);
  const [pendingState, setPendingState] = useState<{
    transactionId: string;
    claimToken: string;
  } | null>(null);

  const [razorpayEnabled, setRazorpayEnabled] = useState(false);
  const [isGatewayLoading, setIsGatewayLoading] = useState(false);

  useEffect(() => {
    let active = true;
    QRCode.toDataURL(UPI_PAYMENT_URI, {
      width: 480,
      margin: 2,
      color: {
        dark: '#111111',
        light: '#FFFFFF',
      },
      errorCorrectionLevel: 'M',
    })
      .then((url) => {
        if (active) setQrDataUrl(url);
      })
      .catch(() => {
        if (active) setQrDataUrl('');
      });

    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    setIdError(null);
    setIsVerifying(false);
    setPaymentConfirmed(false);
    setPendingState(null);
    setIsGatewayLoading(false);

    fetch('/api/eye-test/payment-config')
      .then((res) => (res.ok ? res.json() : null))
      .then((data: { razorpayEnabled?: boolean } | null) => {
        if (data && typeof data.razorpayEnabled === 'boolean') {
          setRazorpayEnabled(data.razorpayEnabled);
        }
      })
      .catch(() => {
        setRazorpayEnabled(false);
      });

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  const redeemApprovedId = useCallback(
    async (approvedId: string) => {
      try {
        const res = await fetch('/api/eye-test/verify-payment', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ transactionId: approvedId }),
        });
        const data = (await res.json().catch(() => ({}))) as {
          status?: string;
          error?: string;
        };

        if (res.ok && data.status === 'verified') {
          setPendingState(null);
          setPaymentConfirmed(true);
          window.setTimeout(() => {
            setTransactionId('');
            onPaymentComplete();
          }, 350);
          return;
        }

        setPendingState(null);
        setIdError(data.error || 'Invalid ID. Please enter a valid ₹29 Transaction ID.');
      } catch {
        setPendingState(null);
        setIdError('Unable to complete verification. Please try again.');
      }
    },
    [onPaymentComplete]
  );

  // Poll server while payment confirmation is pending
  useEffect(() => {
    if (!open || !pendingState) return;

    let active = true;
    const poll = async () => {
      try {
        const params = new URLSearchParams({
          transactionId: pendingState.transactionId,
          claimToken: pendingState.claimToken,
        });
        const res = await fetch(`/api/eye-test/payment-status?${params.toString()}`);
        if (!active || !res.ok) return;
        const data = (await res.json().catch(() => ({}))) as { status?: string };

        if (data.status === 'approved') {
          await redeemApprovedId(pendingState.transactionId);
        } else if (data.status === 'rejected') {
          setPendingState(null);
          setIdError(
            'Invalid ID — no ₹29 payment was found for this Transaction ID. Please pay ₹29 and enter your real Transaction ID.'
          );
        } else if (data.status === 'redeemed') {
          setPendingState(null);
          setIdError('Invalid ID — this Transaction ID has already been used.');
        }
      } catch {
        // Keep polling quietly on transient network hiccups
      }
    };

    const timer = window.setInterval(poll, 2500);
    return () => {
      active = false;
      window.clearInterval(timer);
    };
  }, [open, pendingState, redeemApprovedId]);

  if (!open) return null;

  const handleSubmitPayment = async (e: React.FormEvent) => {
    e.preventDefault();
    const cleanedId = transactionId.trim();

    if (!cleanedId) {
      setIdError('Invalid ID — please enter the Transaction ID from your ₹29 UPI payment.');
      return;
    }

    setIdError(null);
    setIsVerifying(true);

    try {
      const response = await fetch('/api/eye-test/verify-payment', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          transactionId: cleanedId,
        }),
      });

      const payload = (await response.json().catch(() => ({}))) as {
        status?: string;
        transactionId?: string;
        claimToken?: string;
        error?: string;
      };

      if (response.status === 202 && payload.status === 'pending' && payload.transactionId && payload.claimToken) {
        setIsVerifying(false);
        setPendingState({
          transactionId: payload.transactionId,
          claimToken: payload.claimToken,
        });
        return;
      }

      if (!response.ok || payload.status !== 'verified') {
        setIdError(
          payload.error ||
            'Invalid ID — enter a valid UPI Transaction ID / UTR from your ₹29 payment.'
        );
        setIsVerifying(false);
        return;
      }

      setIsVerifying(false);
      setPaymentConfirmed(true);
      window.setTimeout(() => {
        setTransactionId('');
        onPaymentComplete();
      }, 350);
    } catch {
      setIdError('Unable to verify payment right now. Please try again.');
      setIsVerifying(false);
    }
  };

  const handleRazorpayCheckout = async () => {
    setIdError(null);
    setIsGatewayLoading(true);
    try {
      const scriptLoaded = await loadRazorpayCheckoutScript();
      if (!scriptLoaded || !window.Razorpay) {
        setIdError('Could not load instant payment checkout. Please use QR verification below.');
        setIsGatewayLoading(false);
        return;
      }

      const orderRes = await fetch('/api/eye-test/razorpay/create-order', {
        method: 'POST',
      });
      const orderData = (await orderRes.json().catch(() => ({}))) as {
        orderId?: string;
        amount?: number;
        currency?: string;
        keyId?: string;
        error?: string;
      };

      if (!orderRes.ok || !orderData.orderId || !orderData.keyId) {
        setIdError(orderData.error || 'Could not start instant checkout.');
        setIsGatewayLoading(false);
        return;
      }

      const rzp = new window.Razorpay({
        key: orderData.keyId,
        amount: orderData.amount,
        currency: orderData.currency || 'INR',
        name: 'EYEFY',
        description: 'EYEFY Online Eye Test',
        order_id: orderData.orderId,
        theme: { color: '#111111' },
        handler: async (response: RazorpaySuccessResponse) => {
          setIsVerifying(true);
          try {
            const verifyRes = await fetch('/api/eye-test/razorpay/verify', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify(response),
            });
            const verifyData = (await verifyRes.json().catch(() => ({}))) as {
              status?: string;
              error?: string;
            };

            if (!verifyRes.ok || verifyData.status !== 'verified') {
              setIdError(verifyData.error || 'Payment verification failed.');
              setIsVerifying(false);
              setIsGatewayLoading(false);
              return;
            }

            setIsVerifying(false);
            setIsGatewayLoading(false);
            setPaymentConfirmed(true);
            window.setTimeout(() => {
              onPaymentComplete();
            }, 350);
          } catch {
            setIdError('Unable to confirm instant payment.');
            setIsVerifying(false);
            setIsGatewayLoading(false);
          }
        },
        modal: {
          ondismiss: () => {
            setIsGatewayLoading(false);
          },
        },
      });

      rzp.on('payment.failed', () => {
        setIsGatewayLoading(false);
        setIdError('Payment failed or was cancelled. Please try again.');
      });
      rzp.open();
    } catch {
      setIsGatewayLoading(false);
      setIdError('Unable to start instant payment right now.');
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="eyefy-payment-title"
      onClick={onClose}
      className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-[430px] bg-[#FAF6F0] text-[#111111] border border-[#D8CEC0] shadow-2xl overflow-hidden my-auto"
      >
        {/* Top Modal Header */}
        <div className="flex items-center justify-between px-5 py-4 bg-[#111111] text-white border-b border-white/10">
          <div>
            <p className="text-[10px] tracking-[0.2em] uppercase text-[#D6C2A0]">
              EYEFY Online Screening
            </p>
            <h2
              id="eyefy-payment-title"
              className="font-serif text-[18px] sm:text-[20px] font-normal tracking-wide text-white mt-0.5"
            >
              Pay ₹{FIXED_AMOUNT_INR} to Begin Test
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close payment modal"
            className="p-1.5 text-white/75 hover:text-white border border-white/15 hover:border-white/35 transition-colors"
          >
            <X className="w-4 h-4" strokeWidth={1.6} />
          </button>
        </div>

        {/* Body */}
        {pendingState ? (
          <div className="p-6 flex flex-col items-center text-center space-y-4">
            <div className="w-12 h-12 rounded-full bg-[#EFE8DE] border border-[#D8CEC0] flex items-center justify-center">
              <Clock className="w-5 h-5 text-[#9F8354]" strokeWidth={1.7} />
            </div>

            <div className="space-y-1.5">
              <p className="text-[11px] tracking-[0.2em] uppercase text-[#9F8354] font-semibold">
                Payment Verification Pending
              </p>
              <h3 className="font-serif text-[19px] text-[#111111]">
                Confirming ₹{FIXED_AMOUNT_INR} Payment
              </h3>
              <p className="text-[12px] text-[#5C544B] leading-relaxed max-w-xs">
                Random or unverified Transaction IDs cannot start the test. Your test will unlock
                automatically once Transaction ID{' '}
                <span className="font-semibold text-[#111111] tabular-nums">
                  {pendingState.transactionId}
                </span>{' '}
                is confirmed against the ₹{FIXED_AMOUNT_INR} payment received.
              </p>
            </div>

            <div className="w-full bg-white border border-[#D8CEC0] px-4 py-3 flex items-center justify-center gap-2 text-[12px] text-[#111111]">
              <Loader2 className="w-4 h-4 animate-spin text-[#9F8354]" />
              <span>Checking verification status...</span>
            </div>

            <button
              type="button"
              onClick={() => {
                setPendingState(null);
                setIdError(null);
              }}
              className="inline-flex items-center gap-1.5 text-[11px] tracking-[0.14em] uppercase text-[#5C544B] hover:text-[#111111] underline underline-offset-4 transition-colors pt-1"
            >
              <RotateCcw className="w-3.5 h-3.5" strokeWidth={1.6} />
              <span>Enter a Different Transaction ID</span>
            </button>
          </div>
        ) : (
          <form
            onSubmit={handleSubmitPayment}
            noValidate
            className="p-5 sm:p-6 flex flex-col items-center text-center space-y-4"
          >
            {razorpayEnabled && (
              <div className="w-full space-y-2.5 pb-1 border-b border-[#E5DBCF]">
                <button
                  type="button"
                  onClick={handleRazorpayCheckout}
                  disabled={isGatewayLoading || isVerifying || paymentConfirmed}
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 bg-[#9F8354] hover:bg-[#8A7044] text-white text-[11px] tracking-[0.18em] uppercase transition-colors shadow-sm disabled:opacity-75"
                >
                  {isGatewayLoading ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>Opening Secure Checkout...</span>
                    </>
                  ) : (
                    <>
                      <CreditCard className="w-4 h-4" strokeWidth={1.7} />
                      <span>Pay ₹{FIXED_AMOUNT_INR} Instantly (Auto-Verified)</span>
                    </>
                  )}
                </button>
                <p className="text-[10px] tracking-[0.16em] uppercase text-[#777067]">
                  or scan UPI QR &amp; verify 12-digit Transaction ID
                </p>
              </div>
            )}

            <p className="text-[12px] leading-relaxed text-[#5C544B] max-w-xs">
              Scan the QR code using any UPI app. A fixed amount of{' '}
              <span className="font-semibold text-[#111111]">₹{FIXED_AMOUNT_INR}</span> will appear
              automatically.
            </p>

            {/* QR Code Frame */}
            <div className="w-full max-w-[216px] bg-white p-3 border border-[#D8CEC0] shadow-sm flex flex-col items-center">
              {qrDataUrl ? (
                <img
                  src={qrDataUrl}
                  alt={`Scan QR code to pay fixed amount ₹${FIXED_AMOUNT_INR} for EYEFY Eye Test`}
                  className="w-full h-auto aspect-square object-contain block"
                />
              ) : (
                <div className="w-full aspect-square flex items-center justify-center bg-[#FAF6F0]">
                  <Loader2 className="w-6 h-6 animate-spin text-[#9F8354]" />
                </div>
              )}
              <div className="w-full border-t border-[#E5DBCF] mt-2.5 pt-2 flex items-center justify-between text-[11px]">
                <span className="tracking-[0.14em] uppercase text-[#777067]">Fixed Fee</span>
                <span className="font-semibold text-[#111111] tabular-nums">
                  ₹{FIXED_AMOUNT_INR}.00
                </span>
              </div>
            </div>

            {/* Mandatory Transaction ID Input */}
            <div className="w-full text-left space-y-1.5">
              <label
                htmlFor="upi-ref-input"
                className="block text-[10px] tracking-[0.16em] uppercase text-[#5C544B] font-medium"
              >
                Transaction ID / UPI UTR Number <span className="text-[#DC2626]">*</span>
              </label>
              <input
                id="upi-ref-input"
                type="text"
                required
                autoComplete="off"
                value={transactionId}
                onChange={(e) => {
                  setTransactionId(e.target.value);
                  if (idError) setIdError(null);
                }}
                aria-invalid={Boolean(idError)}
                placeholder="Enter UPI Transaction ID / 12-digit UTR"
                className={`w-full px-3 py-2.5 bg-white border text-[12px] text-[#111111] placeholder:text-[#9A9186] focus:outline-none transition-colors ${
                  idError
                    ? 'border-[#DC2626] focus:border-[#DC2626]'
                    : 'border-[#D8CEC0] focus:border-[#111111]'
                }`}
              />
              {idError && (
                <p
                  role="alert"
                  className="flex items-start gap-1.5 text-[11px] font-medium text-[#DC2626] pt-0.5"
                >
                  <AlertCircle className="w-3.5 h-3.5 shrink-0 mt-0.5" strokeWidth={2} />
                  <span>{idError}</span>
                </p>
              )}
            </div>

            {/* Verify Payment & Start Test Button */}
            <button
              type="submit"
              disabled={isVerifying || paymentConfirmed}
              className="w-full inline-flex items-center justify-center gap-2.5 px-6 py-3 bg-[#111111] text-[#F7F1E9] text-[11px] tracking-[0.2em] uppercase hover:bg-[#2A2622] disabled:opacity-80 transition-colors shadow-sm"
            >
              {paymentConfirmed ? (
                <>
                  <CheckCircle2 className="w-4 h-4 text-[#D6C2A0]" strokeWidth={1.8} />
                  <span>Verified · Starting Eye Test...</span>
                </>
              ) : isVerifying ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin text-[#D6C2A0]" strokeWidth={1.8} />
                  <span>Verifying...</span>
                </>
              ) : (
                <>
                  <span>Verify &amp; Start Eye Test</span>
                  <ArrowRight className="w-3.5 h-3.5 text-[#D6C2A0]" strokeWidth={1.6} />
                </>
              )}
            </button>

            <div className="flex items-center justify-center gap-1.5 text-[10px] text-[#777067] pt-0.5">
              <ShieldCheck className="w-3.5 h-3.5 text-[#9F8354]" strokeWidth={1.6} />
              <span>Confirmed ₹{FIXED_AMOUNT_INR} payment ID required to unlock test</span>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};
