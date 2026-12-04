import React, { useCallback, useEffect, useState } from 'react';
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Loader2,
  Lock,
  LogOut,
  Plus,
  RefreshCw,
  ShieldCheck,
  X,
} from 'lucide-react';

interface MerchantPaymentItem {
  transactionId: string;
  amount: number;
  status: 'pending' | 'approved' | 'rejected' | 'redeemed';
  source: 'upi_qr' | 'merchant_preapproved' | 'razorpay';
  submittedAt: string;
  verifiedAt: string | null;
  redeemedAt: string | null;
}

interface MerchantVerificationModalProps {
  open: boolean;
  merchantToken: string | null;
  onAuthenticated: (token: string) => void;
  onLogout: () => void;
  onClose: () => void;
}

export const MerchantVerificationModal: React.FC<MerchantVerificationModalProps> = ({
  open,
  merchantToken,
  onAuthenticated,
  onLogout,
  onClose,
}) => {
  const [authStatus, setAuthStatus] = useState<{
    configuredViaEnv: boolean;
    claimed: boolean;
  } | null>(null);
  const [passcodeInput, setPasscodeInput] = useState('');
  const [authError, setAuthError] = useState<string | null>(null);
  const [isSubmittingAuth, setIsSubmittingAuth] = useState(false);

  const [payments, setPayments] = useState<MerchantPaymentItem[]>([]);
  const [isLoadingPayments, setIsLoadingPayments] = useState(false);
  const [actionBusyId, setActionBusyId] = useState<string | null>(null);
  const [utrBulkInput, setUtrBulkInput] = useState('');
  const [panelError, setPanelError] = useState<string | null>(null);
  const [panelNotice, setPanelNotice] = useState<string | null>(null);

  const fetchPayments = useCallback(async () => {
    if (!merchantToken) return;
    setIsLoadingPayments(true);
    setPanelError(null);
    try {
      const res = await fetch('/api/merchant/payments', {
        headers: { Authorization: `Bearer ${merchantToken}` },
      });
      if (res.status === 401) {
        onLogout();
        setIsLoadingPayments(false);
        return;
      }
      const data = (await res.json().catch(() => ({}))) as {
        payments?: MerchantPaymentItem[];
        error?: string;
      };
      if (!res.ok) {
        setPanelError(data.error || 'Unable to load payments.');
      } else {
        setPayments(Array.isArray(data.payments) ? data.payments : []);
      }
    } catch {
      setPanelError('Network error while loading payments.');
    } finally {
      setIsLoadingPayments(false);
    }
  }, [merchantToken, onLogout]);

  useEffect(() => {
    if (!open) return;
    setAuthError(null);
    setPanelError(null);
    setPanelNotice(null);

    if (!merchantToken) {
      fetch('/api/merchant/auth-status')
        .then((res) => (res.ok ? res.json() : null))
        .then((data: { configuredViaEnv?: boolean; claimed?: boolean } | null) => {
          if (data) {
            setAuthStatus({
              configuredViaEnv: Boolean(data.configuredViaEnv),
              claimed: Boolean(data.claimed),
            });
          }
        })
        .catch(() => {
          setAuthStatus({ configuredViaEnv: false, claimed: false });
        });
    } else {
      fetchPayments();
    }

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, merchantToken, fetchPayments, onClose]);

  useEffect(() => {
    if (!open || !merchantToken) return;
    const timer = window.setInterval(fetchPayments, 5000);
    return () => window.clearInterval(timer);
  }, [open, merchantToken, fetchPayments]);

  if (!open) return null;

  const needsInitialClaim =
    authStatus !== null && !authStatus.configuredViaEnv && !authStatus.claimed;

  const handleAuthSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = passcodeInput.trim();
    if (!cleaned) {
      setAuthError('Please enter your merchant passcode.');
      return;
    }

    setAuthError(null);
    setIsSubmittingAuth(true);

    try {
      const endpoint = needsInitialClaim ? '/api/merchant/claim' : '/api/merchant/login';
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ passcode: cleaned }),
      });
      const data = (await res.json().catch(() => ({}))) as {
        token?: string;
        error?: string;
      };

      if (!res.ok || !data.token) {
        setAuthError(data.error || 'Authentication failed.');
        setIsSubmittingAuth(false);
        return;
      }

      setPasscodeInput('');
      setIsSubmittingAuth(false);
      onAuthenticated(data.token);
    } catch {
      setAuthError('Unable to verify passcode right now.');
      setIsSubmittingAuth(false);
    }
  };

  const handleDecision = async (transactionId: string, action: 'approve' | 'reject') => {
    if (!merchantToken) return;
    setActionBusyId(transactionId);
    setPanelError(null);
    setPanelNotice(null);

    try {
      const res = await fetch(`/api/merchant/payments/${action}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${merchantToken}`,
        },
        body: JSON.stringify({ transactionId }),
      });
      const data = (await res.json().catch(() => ({}))) as { error?: string };
      if (!res.ok) {
        setPanelError(data.error || `Could not ${action} Transaction ID.`);
      } else {
        setPanelNotice(
          action === 'approve'
            ? `Approved ${transactionId} — user can now start the eye test.`
            : `Marked ${transactionId} as invalid.`
        );
        await fetchPayments();
      }
    } catch {
      setPanelError('Action failed. Please try again.');
    } finally {
      setActionBusyId(null);
    }
  };

  const handleAddUtrs = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!merchantToken || !utrBulkInput.trim()) return;
    setPanelError(null);
    setPanelNotice(null);
    setIsLoadingPayments(true);

    try {
      const res = await fetch('/api/merchant/payments/add-utrs', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${merchantToken}`,
        },
        body: JSON.stringify({ utrs: utrBulkInput }),
      });
      const data = (await res.json().catch(() => ({}))) as {
        count?: number;
        error?: string;
      };
      if (!res.ok) {
        setPanelError(data.error || 'Could not register Transaction ID(s).');
      } else {
        setUtrBulkInput('');
        setPanelNotice(
          `Added ${data.count ?? 0} verified ₹29 Transaction ID(s) for instant test access.`
        );
        await fetchPayments();
      }
    } catch {
      setPanelError('Unable to add Transaction IDs.');
    } finally {
      setIsLoadingPayments(false);
    }
  };

  const handleSignOut = async () => {
    if (merchantToken) {
      await fetch('/api/merchant/logout', {
        method: 'POST',
        headers: { Authorization: `Bearer ${merchantToken}` },
      }).catch(() => {});
    }
    onLogout();
  };

  const pendingPayments = payments.filter((p) => p.status === 'pending');
  const otherPayments = payments.filter((p) => p.status !== 'pending');

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="eyefy-merchant-title"
      onClick={onClose}
      className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-[560px] bg-[#FAF6F0] text-[#111111] border border-[#D8CEC0] shadow-2xl overflow-hidden my-auto"
      >
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4 bg-[#111111] text-white border-b border-white/10">
          <div>
            <p className="text-[10px] tracking-[0.2em] uppercase text-[#D6C2A0]">
              EYEFY Merchant Control
            </p>
            <h2
              id="eyefy-merchant-title"
              className="font-serif text-[18px] sm:text-[20px] font-normal tracking-wide text-white mt-0.5"
            >
              UPI Payment Verification
            </h2>
          </div>
          <div className="flex items-center gap-2">
            {merchantToken && (
              <button
                type="button"
                onClick={handleSignOut}
                className="inline-flex items-center gap-1.5 px-2.5 py-1.5 text-[10px] tracking-[0.14em] uppercase text-white/80 hover:text-white border border-white/15 hover:border-white/35 transition-colors"
              >
                <LogOut className="w-3.5 h-3.5" strokeWidth={1.6} />
                <span>Sign Out</span>
              </button>
            )}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close merchant verification"
              className="p-1.5 text-white/75 hover:text-white border border-white/15 hover:border-white/35 transition-colors"
            >
              <X className="w-4 h-4" strokeWidth={1.6} />
            </button>
          </div>
        </div>

        {/* Body */}
        {!merchantToken ? (
          <form onSubmit={handleAuthSubmit} noValidate className="p-6 space-y-4">
            <div className="flex items-start gap-3 bg-[#EFE8DE] border border-[#D8CEC0] p-3.5">
              <Lock className="w-4 h-4 text-[#9F8354] shrink-0 mt-0.5" strokeWidth={1.7} />
              <div className="text-[12px] text-[#5C544B] leading-relaxed">
                {needsInitialClaim ? (
                  <>
                    <span className="font-semibold text-[#111111] block mb-0.5">
                      First-Time Setup: Claim Owner Passcode
                    </span>
                    Choose a private passcode (at least 6 characters) to protect ₹29 UPI payment
                    approvals. You can also set{' '}
                    <span className="font-medium text-[#111111]">EYEFY_MERCHANT_PASSCODE</span> in
                    Settings → Secrets anytime.
                  </>
                ) : (
                  <>
                    Enter your merchant verification passcode to approve real ₹29 Transaction IDs
                    received in your UPI app or reject random guesses.
                  </>
                )}
              </div>
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="merchant-passcode-input"
                className="block text-[10px] tracking-[0.16em] uppercase text-[#5C544B] font-medium"
              >
                {needsInitialClaim ? 'Create Merchant Passcode' : 'Merchant Passcode'}
              </label>
              <input
                id="merchant-passcode-input"
                type="password"
                required
                value={passcodeInput}
                onChange={(e) => {
                  setPasscodeInput(e.target.value);
                  if (authError) setAuthError(null);
                }}
                placeholder={
                  needsInitialClaim ? 'Minimum 6 characters' : 'Enter merchant passcode'
                }
                className="w-full px-3 py-2.5 bg-white border border-[#D8CEC0] text-[12px] text-[#111111] focus:outline-none focus:border-[#111111]"
              />
              {authError && (
                <p
                  role="alert"
                  className="flex items-start gap-1.5 text-[11px] font-medium text-[#DC2626] pt-0.5"
                >
                  <AlertCircle className="w-3.5 h-3.5 shrink-0 mt-0.5" strokeWidth={2} />
                  <span>{authError}</span>
                </p>
              )}
            </div>

            <button
              type="submit"
              disabled={isSubmittingAuth}
              className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 bg-[#111111] text-[#F7F1E9] text-[11px] tracking-[0.2em] uppercase hover:bg-[#2A2622] transition-colors disabled:opacity-75"
            >
              {isSubmittingAuth ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin text-[#D6C2A0]" />
                  <span>Verifying...</span>
                </>
              ) : (
                <>
                  <ShieldCheck className="w-4 h-4 text-[#D6C2A0]" strokeWidth={1.7} />
                  <span>{needsInitialClaim ? 'Save Passcode & Open Portal' : 'Unlock Portal'}</span>
                </>
              )}
            </button>
          </form>
        ) : (
          <div className="p-5 sm:p-6 space-y-5 max-h-[75vh] overflow-y-auto">
            {panelError && (
              <div
                role="alert"
                className="flex items-start gap-2 bg-[#FEF2F2] border border-[#FECACA] text-[#B91C1C] px-3.5 py-2.5 text-[12px]"
              >
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                <span>{panelError}</span>
              </div>
            )}
            {panelNotice && (
              <div className="flex items-start gap-2 bg-[#F2F7F2] border border-[#C6DEC6] text-[#1E5631] px-3.5 py-2.5 text-[12px]">
                <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
                <span>{panelNotice}</span>
              </div>
            )}

            {/* Add Real UTRs from FamPay / UPI */}
            <form onSubmit={handleAddUtrs} className="bg-white border border-[#D8CEC0] p-4 space-y-2.5">
              <div className="flex items-center justify-between">
                <label
                  htmlFor="merchant-utr-register"
                  className="text-[10px] tracking-[0.16em] uppercase text-[#5C544B] font-semibold"
                >
                  Register Real ₹29 Transaction ID(s) from UPI App
                </label>
              </div>
              <div className="flex flex-col sm:flex-row gap-2">
                <input
                  id="merchant-utr-register"
                  type="text"
                  value={utrBulkInput}
                  onChange={(e) => setUtrBulkInput(e.target.value)}
                  placeholder="Paste real 12-digit UTR(s), comma separated"
                  className="flex-1 px-3 py-2 bg-[#FAF6F0] border border-[#D8CEC0] text-[12px] text-[#111111] focus:outline-none focus:border-[#111111]"
                />
                <button
                  type="submit"
                  disabled={!utrBulkInput.trim() || isLoadingPayments}
                  className="inline-flex items-center justify-center gap-1.5 px-4 py-2 bg-[#111111] text-[#F7F1E9] text-[10px] tracking-[0.16em] uppercase hover:bg-[#2A2622] disabled:opacity-60 transition-colors"
                >
                  <Plus className="w-3.5 h-3.5 text-[#D6C2A0]" />
                  <span>Pre-Approve</span>
                </button>
              </div>
            </form>

            {/* Pending Queue */}
            <div className="space-y-2.5">
              <div className="flex items-center justify-between">
                <h3 className="text-[11px] tracking-[0.18em] uppercase text-[#111111] font-semibold">
                  Pending Verification ({pendingPayments.length})
                </h3>
                <button
                  type="button"
                  onClick={fetchPayments}
                  disabled={isLoadingPayments}
                  className="inline-flex items-center gap-1 text-[10px] tracking-[0.14em] uppercase text-[#5C544B] hover:text-[#111111]"
                >
                  <RefreshCw className={`w-3 h-3 ${isLoadingPayments ? 'animate-spin' : ''}`} />
                  <span>Refresh</span>
                </button>
              </div>

              {pendingPayments.length === 0 ? (
                <p className="text-[12px] text-[#777067] bg-white border border-[#E5DBCF] px-4 py-3">
                  No pending Transaction IDs waiting right now.
                </p>
              ) : (
                <div className="space-y-2">
                  {pendingPayments.map((item) => (
                    <div
                      key={item.transactionId}
                      className="bg-white border border-[#D8CEC0] px-4 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                    >
                      <div>
                        <p className="text-[13px] font-semibold text-[#111111] tabular-nums">
                          {item.transactionId}
                        </p>
                        <p className="text-[11px] text-[#777067]">
                          ₹{item.amount} · Submitted{' '}
                          {new Date(item.submittedAt).toLocaleTimeString([], {
                            hour: '2-digit',
                            minute: '2-digit',
                          })}
                        </p>
                      </div>
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          disabled={actionBusyId === item.transactionId}
                          onClick={() => handleDecision(item.transactionId, 'approve')}
                          className="inline-flex items-center gap-1 px-3 py-1.5 bg-[#111111] text-[#F7F1E9] text-[10px] tracking-[0.14em] uppercase hover:bg-[#2A2622] disabled:opacity-60"
                        >
                          <Check className="w-3.5 h-3.5 text-[#D6C2A0]" />
                          <span>Approve</span>
                        </button>
                        <button
                          type="button"
                          disabled={actionBusyId === item.transactionId}
                          onClick={() => handleDecision(item.transactionId, 'reject')}
                          className="inline-flex items-center gap-1 px-3 py-1.5 border border-[#DC2626] text-[#DC2626] text-[10px] tracking-[0.14em] uppercase hover:bg-[#FEF2F2] disabled:opacity-60"
                        >
                          <X className="w-3.5 h-3.5" />
                          <span>Reject</span>
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* History */}
            {otherPayments.length > 0 && (
              <div className="space-y-2">
                <h3 className="text-[11px] tracking-[0.18em] uppercase text-[#5C544B] font-medium">
                  Recent Verified &amp; Rejected ({otherPayments.length})
                </h3>
                <div className="divide-y divide-[#E5DBCF] bg-white border border-[#D8CEC0]">
                  {otherPayments.slice(0, 15).map((item) => (
                    <div
                      key={item.transactionId}
                      className="px-4 py-2.5 flex items-center justify-between text-[12px]"
                    >
                      <span className="font-medium text-[#111111] tabular-nums">
                        {item.transactionId}
                      </span>
                      <span
                        className={`text-[10px] tracking-[0.14em] uppercase font-semibold px-2 py-0.5 ${
                          item.status === 'redeemed'
                            ? 'bg-[#EFE8DE] text-[#5C544B]'
                            : item.status === 'approved'
                            ? 'bg-[#ECFDF5] text-[#047857]'
                            : 'bg-[#FEF2F2] text-[#B91C1C]'
                        }`}
                      >
                        {item.status}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
