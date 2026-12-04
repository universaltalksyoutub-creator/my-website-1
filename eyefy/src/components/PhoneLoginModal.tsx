import React, { useEffect, useState } from 'react';
import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  Loader2,
  LogOut,
  Phone,
  ShieldCheck,
  X,
} from 'lucide-react';

interface PhoneLoginModalProps {
  open: boolean;
  authenticatedPhone: string | null;
  authToken: string | null;
  onClose: () => void;
  onAuthenticated: (phone: string, token: string) => void;
  onLogout: () => void;
}

export const PhoneLoginModal: React.FC<PhoneLoginModalProps> = ({
  open,
  authenticatedPhone,
  authToken,
  onClose,
  onAuthenticated,
  onLogout,
}) => {
  const [step, setStep] = useState<'phone' | 'otp'>('phone');
  const [phoneInput, setPhoneInput] = useState('');
  const [normalizedPhone, setNormalizedPhone] = useState('');
  const [otpInput, setOtpInput] = useState('');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [statusMsg, setStatusMsg] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [cooldownSec, setCooldownSec] = useState(0);

  useEffect(() => {
    if (!open) return;
    setErrorMsg(null);
    setStatusMsg(null);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  useEffect(() => {
    if (cooldownSec <= 0) return;
    const t = window.setTimeout(() => setCooldownSec((prev) => Math.max(0, prev - 1)), 1000);
    return () => window.clearTimeout(t);
  }, [cooldownSec]);

  if (!open) return null;

  const handleSendOtp = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    const cleaned = phoneInput.trim();
    if (!cleaned) {
      setErrorMsg('Please enter your phone number.');
      return;
    }

    setErrorMsg(null);
    setStatusMsg(null);
    setIsSubmitting(true);

    try {
      const resp = await fetch('/api/auth/send-otp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ phone: cleaned }),
      });
      const data = (await resp.json().catch(() => ({}))) as {
        status?: string;
        phone?: string;
        error?: string;
      };

      if (!resp.ok || data.status !== 'sent' || !data.phone) {
        setErrorMsg(data.error || 'Could not send OTP. Please check your phone number.');
        setIsSubmitting(false);
        return;
      }

      setNormalizedPhone(data.phone);
      setOtpInput('');
      setStep('otp');
      setCooldownSec(30);
      setStatusMsg(`Verification code sent to ${data.phone}.`);
      setIsSubmitting(false);
    } catch {
      setErrorMsg('Unable to reach the verification service. Please try again.');
      setIsSubmitting(false);
    }
  };

  const handleVerifyOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    const cleanedOtp = otpInput.replace(/\D/g, '').trim();
    if (!/^\d{6}$/.test(cleanedOtp)) {
      setErrorMsg('Please enter the 6-digit OTP sent to your number.');
      return;
    }

    setErrorMsg(null);
    setIsSubmitting(true);

    try {
      const resp = await fetch('/api/auth/verify-otp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ phone: normalizedPhone || phoneInput, otp: cleanedOtp }),
      });
      const data = (await resp.json().catch(() => ({}))) as {
        status?: string;
        phone?: string;
        token?: string;
        error?: string;
      };

      if (!resp.ok || data.status !== 'authenticated' || !data.token || !data.phone) {
        setErrorMsg(data.error || 'Invalid or expired OTP.');
        setIsSubmitting(false);
        return;
      }

      setIsSubmitting(false);
      onAuthenticated(data.phone, data.token);
      setStep('phone');
      setPhoneInput('');
      setOtpInput('');
      onClose();
    } catch {
      setErrorMsg('Unable to verify OTP right now. Please try again.');
      setIsSubmitting(false);
    }
  };

  const handleSignOut = async () => {
    try {
      if (authToken) {
        await fetch('/api/auth/logout', {
          method: 'POST',
          headers: { Authorization: `Bearer ${authToken}` },
        });
      }
    } catch {
      // Clear client session state even if network fails
    }
    onLogout();
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="eyefy-login-title"
      onClick={onClose}
      className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-[420px] bg-[#FAF6F0] text-[#111111] border border-[#D8CEC0] shadow-2xl overflow-hidden my-auto"
      >
        {/* Top Modal Header */}
        <div className="flex items-center justify-between px-5 py-4 bg-[#111111] text-white border-b border-white/10">
          <div>
            <p className="text-[10px] tracking-[0.2em] uppercase text-[#D6C2A0]">
              EYEFY Member Access
            </p>
            <h2
              id="eyefy-login-title"
              className="font-serif text-[18px] sm:text-[20px] font-normal tracking-wide text-white mt-0.5"
            >
              {authenticatedPhone ? 'Signed-In Account' : 'Phone Number Log In'}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close login modal"
            className="p-1.5 text-white/75 hover:text-white border border-white/15 hover:border-white/35 transition-colors"
          >
            <X className="w-4 h-4" strokeWidth={1.6} />
          </button>
        </div>

        {/* Body */}
        {authenticatedPhone ? (
          <div className="p-6 space-y-5 text-center">
            <div className="w-12 h-12 mx-auto border border-[#B69A68] bg-white flex items-center justify-center">
              <CheckCircle2 className="w-6 h-6 text-[#9F8354]" strokeWidth={1.6} />
            </div>
            <div className="space-y-1">
              <p className="text-[10px] tracking-[0.18em] uppercase text-[#777067]">
                Verified Phone Session
              </p>
              <p className="text-[16px] font-medium text-[#111111] tabular-nums">
                {authenticatedPhone}
              </p>
            </div>
            <button
              type="button"
              onClick={handleSignOut}
              className="w-full inline-flex items-center justify-center gap-2 px-6 py-3 bg-[#111111] text-[#F7F1E9] text-[11px] tracking-[0.2em] uppercase hover:bg-[#2A2622] transition-colors"
            >
              <LogOut className="w-3.5 h-3.5 text-[#D6C2A0]" strokeWidth={1.6} />
              <span>Log Out</span>
            </button>
          </div>
        ) : step === 'phone' ? (
          <form onSubmit={handleSendOtp} noValidate className="p-5 sm:p-6 space-y-4">
            <p className="text-[12px] leading-relaxed text-[#5C544B]">
              Enter your mobile number below. We will send a 6-digit verification OTP to your
              number.
            </p>

            <div className="space-y-1.5">
              <label
                htmlFor="login-phone-input"
                className="block text-[10px] tracking-[0.16em] uppercase text-[#5C544B] font-medium"
              >
                Mobile Number <span className="text-[#DC2626]">*</span>
              </label>
              <div className="relative">
                <Phone
                  className="w-4 h-4 text-[#9F8354] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                  strokeWidth={1.6}
                />
                <input
                  id="login-phone-input"
                  type="tel"
                  required
                  autoComplete="tel"
                  value={phoneInput}
                  onChange={(e) => {
                    setPhoneInput(e.target.value);
                    if (errorMsg) setErrorMsg(null);
                  }}
                  placeholder="Enter 10-digit number or +country code"
                  className={`w-full pl-9 pr-3 py-2.5 bg-white border text-[13px] text-[#111111] placeholder:text-[#9A9186] focus:outline-none transition-colors ${
                    errorMsg
                      ? 'border-[#DC2626] focus:border-[#DC2626]'
                      : 'border-[#D8CEC0] focus:border-[#111111]'
                  }`}
                />
              </div>
              {errorMsg && (
                <p
                  role="alert"
                  className="flex items-start gap-1.5 text-[11px] font-medium text-[#DC2626] pt-0.5"
                >
                  <AlertCircle className="w-3.5 h-3.5 shrink-0 mt-0.5" strokeWidth={2} />
                  <span>{errorMsg}</span>
                </p>
              )}
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full inline-flex items-center justify-center gap-2.5 px-6 py-3 bg-[#111111] text-[#F7F1E9] text-[11px] tracking-[0.2em] uppercase hover:bg-[#2A2622] disabled:opacity-75 transition-colors shadow-sm"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin text-[#D6C2A0]" strokeWidth={1.8} />
                  <span>Sending OTP...</span>
                </>
              ) : (
                <>
                  <span>Send OTP</span>
                  <ArrowRight className="w-3.5 h-3.5 text-[#D6C2A0]" strokeWidth={1.6} />
                </>
              )}
            </button>

            <div className="flex items-center justify-center gap-1.5 text-[10px] text-[#777067] pt-0.5">
              <ShieldCheck className="w-3.5 h-3.5 text-[#9F8354]" strokeWidth={1.6} />
              <span>One-time password verification via SMS</span>
            </div>
          </form>
        ) : (
          <form onSubmit={handleVerifyOtp} noValidate className="p-5 sm:p-6 space-y-4">
            <div className="flex items-center justify-between text-[11px] text-[#5C544B] bg-[#EFE8DE] px-3 py-2 border border-[#D8CEC0]">
              <span>
                Sent to <strong className="text-[#111111] tabular-nums">{normalizedPhone}</strong>
              </span>
              <button
                type="button"
                onClick={() => {
                  setStep('phone');
                  setErrorMsg(null);
                  setStatusMsg(null);
                }}
                className="text-[10px] tracking-[0.14em] uppercase text-[#9F8354] hover:text-[#111111] underline underline-offset-4"
              >
                Change
              </button>
            </div>

            {statusMsg && !errorMsg && (
              <p className="text-[11px] text-[#5C544B]">{statusMsg}</p>
            )}

            <div className="space-y-1.5">
              <label
                htmlFor="login-otp-input"
                className="block text-[10px] tracking-[0.16em] uppercase text-[#5C544B] font-medium"
              >
                Enter 6-Digit OTP <span className="text-[#DC2626]">*</span>
              </label>
              <input
                id="login-otp-input"
                type="text"
                inputMode="numeric"
                autoComplete="one-time-code"
                maxLength={6}
                required
                value={otpInput}
                onChange={(e) => {
                  setOtpInput(e.target.value.replace(/\D/g, '').slice(0, 6));
                  if (errorMsg) setErrorMsg(null);
                }}
                placeholder="Enter 6-digit OTP"
                className={`w-full px-3 py-2.5 bg-white border text-[15px] tracking-[0.35em] text-center font-mono text-[#111111] placeholder:text-[12px] placeholder:tracking-normal placeholder:font-sans placeholder:text-[#9A9186] focus:outline-none transition-colors ${
                  errorMsg
                    ? 'border-[#DC2626] focus:border-[#DC2626]'
                    : 'border-[#D8CEC0] focus:border-[#111111]'
                }`}
              />
              {errorMsg && (
                <p
                  role="alert"
                  className="flex items-start gap-1.5 text-[11px] font-medium text-[#DC2626] pt-0.5"
                >
                  <AlertCircle className="w-3.5 h-3.5 shrink-0 mt-0.5" strokeWidth={2} />
                  <span>{errorMsg}</span>
                </p>
              )}
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full inline-flex items-center justify-center gap-2.5 px-6 py-3 bg-[#111111] text-[#F7F1E9] text-[11px] tracking-[0.2em] uppercase hover:bg-[#2A2622] disabled:opacity-75 transition-colors shadow-sm"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin text-[#D6C2A0]" strokeWidth={1.8} />
                  <span>Verifying OTP...</span>
                </>
              ) : (
                <>
                  <span>Verify &amp; Log In</span>
                  <ArrowRight className="w-3.5 h-3.5 text-[#D6C2A0]" strokeWidth={1.6} />
                </>
              )}
            </button>

            <div className="flex items-center justify-between text-[11px] pt-1">
              <span className="text-[#777067]">Didn&apos;t receive the code?</span>
              <button
                type="button"
                disabled={cooldownSec > 0 || isSubmitting}
                onClick={() => handleSendOtp()}
                className="text-[10px] tracking-[0.16em] uppercase text-[#9F8354] hover:text-[#111111] disabled:text-[#9A9186] disabled:cursor-not-allowed transition-colors"
              >
                {cooldownSec > 0 ? `Resend in ${cooldownSec}s` : 'Resend OTP'}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};
