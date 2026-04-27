import { useState, useRef, useEffect } from 'react';
import type { KeyboardEvent, ClipboardEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { ShieldCheck, Mail, RefreshCw, AlertCircle, CheckCircle2, Lock, ArrowLeft } from 'lucide-react';
import { cn } from '../../shared/utils/cn';

const OTP_LENGTH = 6;

export const OtpVerificationPage = () => {
  const navigate = useNavigate();
  const [otp, setOtp] = useState<string[]>(Array(OTP_LENGTH).fill(''));
  const [isVerifying, setIsVerifying] = useState(false);
  const [isError, setIsError] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [resendCooldown, setResendCooldown] = useState(59);
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

  // Countdown timer for resend
  useEffect(() => {
    if (resendCooldown <= 0) return;
    const timer = setInterval(() => setResendCooldown((c) => c - 1), 1000);
    return () => clearInterval(timer);
  }, [resendCooldown]);

  const handleChange = (index: number, value: string) => {
    if (!/^\d*$/.test(value)) return; // digits only
    const newOtp = [...otp];
    newOtp[index] = value.slice(-1); // keep last char
    setOtp(newOtp);
    setIsError(false);

    if (value && index < OTP_LENGTH - 1) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (index: number, e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Backspace' && !otp[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
    if (e.key === 'ArrowLeft' && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
    if (e.key === 'ArrowRight' && index < OTP_LENGTH - 1) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handlePaste = (e: ClipboardEvent<HTMLInputElement>) => {
    e.preventDefault();
    const pasted = e.clipboardData.getData('text').replace(/\D/g, '').slice(0, OTP_LENGTH);
    if (!pasted) return;
    const newOtp = Array(OTP_LENGTH).fill('');
    pasted.split('').forEach((ch, i) => { newOtp[i] = ch; });
    setOtp(newOtp);
    const focusIdx = Math.min(pasted.length, OTP_LENGTH - 1);
    inputRefs.current[focusIdx]?.focus();
  };

  const handleVerify = async () => {
    const code = otp.join('');
    if (code.length < OTP_LENGTH) return;
    setIsVerifying(true);
    setIsError(false);

    // Simulate API call
    await new Promise((r) => setTimeout(r, 1500));

    // Mock: treat "000000" as invalid, anything else succeeds
    if (code === '000000') {
      setIsError(true);
      setIsVerifying(false);
      setOtp(Array(OTP_LENGTH).fill(''));
      inputRefs.current[0]?.focus();
    } else {
      setIsSuccess(true);
      setIsVerifying(false);
      setTimeout(() => navigate('/signatory/landing/123'), 1200);
    }
  };

  const handleResend = () => {
    if (resendCooldown > 0) return;
    setResendCooldown(59);
    setOtp(Array(OTP_LENGTH).fill(''));
    setIsError(false);
    inputRefs.current[0]?.focus();
  };

  const isFilled = otp.every((d) => d !== '');

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50/30 to-slate-100 flex items-center justify-center p-4">
      {/* Subtle background grid */}
      <div
        className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage: 'linear-gradient(#0F172A 1px, transparent 1px), linear-gradient(90deg, #0F172A 1px, transparent 1px)',
          backgroundSize: '60px 60px',
        }}
      />

      <div className="relative w-full max-w-md">
        {/* Back button */}
        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-sm font-bold text-gray-400 hover:text-truemark-navy transition-colors mb-8 group"
        >
          <ArrowLeft size={16} className="group-hover:-translate-x-0.5 transition-transform" />
          Back
        </button>

        <div className="bg-white rounded-3xl shadow-2xl shadow-truemark-navy/10 border border-gray-100 overflow-hidden">
          {/* Top accent bar */}
          <div className="h-1.5 bg-gradient-to-r from-truemark-navy via-truemark-blue to-truemark-gold" />

          <div className="p-10">
            {/* Icon */}
            <div className="flex justify-center mb-8">
              <div
                className={cn(
                  'w-20 h-20 rounded-2xl flex items-center justify-center shadow-lg transition-all duration-500',
                  isSuccess
                    ? 'bg-emerald-100 text-emerald-600 shadow-emerald-200'
                    : isError
                    ? 'bg-red-50 text-red-500 shadow-red-100'
                    : 'bg-truemark-blue/10 text-truemark-blue shadow-truemark-blue/10'
                )}
              >
                {isSuccess ? (
                  <CheckCircle2 size={40} className="animate-in zoom-in duration-300" />
                ) : isError ? (
                  <AlertCircle size={40} className="animate-in zoom-in duration-300" />
                ) : (
                  <ShieldCheck size={40} />
                )}
              </div>
            </div>

            {/* Heading */}
            <div className="text-center mb-8">
              <h1 className="text-2xl font-black text-truemark-navy mb-2">
                {isSuccess ? 'Identity Verified!' : 'Verify Your Identity'}
              </h1>
              <p className="text-sm font-medium text-gray-500 leading-relaxed">
                {isSuccess ? (
                  'Redirecting you to your document…'
                ) : (
                  <>
                    We've sent a 6-digit code to{' '}
                    <span className="font-bold text-truemark-navy">j***@example.com</span>.
                    <br />
                    Enter it below to access your document.
                  </>
                )}
              </p>
            </div>

            {/* Email badge */}
            {!isSuccess && (
              <div className="flex items-center justify-center gap-2 bg-blue-50 border border-blue-100 px-4 py-2.5 rounded-xl mb-8">
                <Mail size={16} className="text-truemark-blue shrink-0" />
                <span className="text-xs font-bold text-truemark-blue">Code sent to your registered email</span>
              </div>
            )}

            {/* OTP Inputs */}
            {!isSuccess && (
              <div className="mb-6">
                <div className="flex gap-3 justify-center mb-4">
                  {otp.map((digit, i) => (
                    <input
                      key={i}
                      ref={(el) => { inputRefs.current[i] = el; }}
                      type="text"
                      inputMode="numeric"
                      maxLength={1}
                      value={digit}
                      onChange={(e) => handleChange(i, e.target.value)}
                      onKeyDown={(e) => handleKeyDown(i, e)}
                      onPaste={handlePaste}
                      className={cn(
                        'w-12 h-14 text-center text-xl font-black rounded-xl border-2 outline-none transition-all duration-200 select-none',
                        isError
                          ? 'border-red-400 bg-red-50 text-red-700 animate-[shake_0.3s_ease]'
                          : digit
                          ? 'border-truemark-blue bg-truemark-blue/5 text-truemark-navy shadow-sm shadow-truemark-blue/10'
                          : 'border-gray-200 text-truemark-navy focus:border-truemark-blue focus:bg-truemark-blue/5 focus:shadow-sm focus:shadow-truemark-blue/10'
                      )}
                    />
                  ))}
                </div>

                {/* Error message */}
                {isError && (
                  <div className="flex items-center justify-center gap-2 text-red-600 text-sm font-bold animate-in fade-in slide-in-from-top-1 duration-200">
                    <AlertCircle size={14} />
                    Incorrect code. Please try again.
                  </div>
                )}
              </div>
            )}

            {/* Verify button */}
            {!isSuccess && (
              <button
                onClick={handleVerify}
                disabled={!isFilled || isVerifying}
                className={cn(
                  'w-full py-4 rounded-xl font-black text-lg transition-all duration-200 flex items-center justify-center gap-3 mb-6',
                  isFilled && !isVerifying
                    ? 'bg-truemark-navy text-white shadow-lg shadow-truemark-navy/20 hover:-translate-y-0.5 hover:shadow-xl active:translate-y-0'
                    : 'bg-gray-100 text-gray-400 cursor-not-allowed'
                )}
              >
                {isVerifying ? (
                  <>
                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    Verifying…
                  </>
                ) : (
                  <>
                    <Lock size={18} />
                    Verify & Continue
                  </>
                )}
              </button>
            )}

            {/* Resend */}
            {!isSuccess && (
              <div className="text-center">
                <span className="text-sm font-medium text-gray-400">Didn't receive a code? </span>
                <button
                  onClick={handleResend}
                  disabled={resendCooldown > 0}
                  className={cn(
                    'text-sm font-black transition-colors inline-flex items-center gap-1',
                    resendCooldown > 0
                      ? 'text-gray-300 cursor-not-allowed'
                      : 'text-truemark-blue hover:text-truemark-navy'
                  )}
                >
                  <RefreshCw size={13} className={cn(resendCooldown > 0 && 'opacity-50')} />
                  {resendCooldown > 0 ? `Resend in ${resendCooldown}s` : 'Resend Code'}
                </button>
              </div>
            )}
          </div>

          {/* Footer */}
          <div className="px-10 pb-8 pt-2 flex items-center justify-center gap-2 text-xs font-bold text-gray-300">
            <ShieldCheck size={14} className="text-emerald-400" />
            Secured & encrypted by TrueMark
          </div>
        </div>
      </div>
    </div>
  );
};
