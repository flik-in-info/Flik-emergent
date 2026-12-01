import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { Lock, ArrowRight, X, AlertCircle, ShieldAlert, Clock, Loader2 } from 'lucide-react';
import {
  isAdminAuthenticated,
  setAdminAuthenticated,
  verifyAdminPasscode,
  getAdminGateState,
} from '../utils/security';

export { isAdminAuthenticated, setAdminAuthenticated };

export default function AdminAuthModal({ isOpen, onClose }) {
  const [passcode, setPasscode] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [lockout, setLockout] = useState({ isLocked: false, remainingSeconds: 0, attemptsLeft: 5 });
  const inputRef = useRef(null);
  const navigate = useNavigate();

  // Sync lockout state & run active countdown timer if locked
  useEffect(() => {
    const updateGate = () => {
      const state = getAdminGateState();
      setLockout(state);
      if (state.isLocked) {
        setErrorMsg(`Too many failed attempts. Locked for ${Math.floor(state.remainingSeconds / 60)}m ${state.remainingSeconds % 60}s.`);
      }
    };

    updateGate();
    const timer = setInterval(() => {
      const state = getAdminGateState();
      setLockout(state);
      if (state.isLocked) {
        setErrorMsg(`Too many failed attempts. Locked for ${Math.floor(state.remainingSeconds / 60)}m ${state.remainingSeconds % 60}s.`);
      } else if (errorMsg && errorMsg.includes('Locked for')) {
        setErrorMsg('');
      }
    }, 1000);

    return () => clearInterval(timer);
  }, [errorMsg]);

  useEffect(() => {
    if (isOpen) {
      setPasscode('');
      setErrorMsg('');
      const state = getAdminGateState();
      setLockout(state);
      setTimeout(() => {
        if (!state.isLocked) {
          inputRef.current?.focus();
        }
      }, 100);
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const handleSubmit = async (e) => {
    e?.preventDefault();
    if (lockout.isLocked || isSubmitting) return;

    if (!passcode.trim()) {
      setErrorMsg('Please enter the passcode.');
      return;
    }

    setIsSubmitting(true);
    setErrorMsg('');

    try {
      const result = await verifyAdminPasscode(passcode);
      if (result.success) {
        onClose();
        navigate('/pulse');
      } else if (result.isLocked) {
        setLockout({ isLocked: true, remainingSeconds: result.remainingSeconds, attemptsLeft: 0 });
        setErrorMsg(`Too many failed attempts. Locked for ${Math.floor(result.remainingSeconds / 60)}m ${result.remainingSeconds % 60}s.`);
        setPasscode('');
      } else {
        setLockout((prev) => ({ ...prev, attemptsLeft: result.attemptsLeft }));
        setErrorMsg(
          result.attemptsLeft <= 2
            ? `Incorrect passcode. Warning: ${result.attemptsLeft} attempt${result.attemptsLeft === 1 ? '' : 's'} remaining.`
            : `Incorrect passcode. ${result.attemptsLeft} attempts remaining.`
        );
        setPasscode('');
        inputRef.current?.focus();
      }
    } catch (err) {
      setErrorMsg('Verification error. Please retry.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
      <div
        className="relative w-full max-w-sm p-6 sm:p-8 rounded-2xl bg-white border border-black/15 shadow-2xl text-[#0A0B0A]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 text-neutral-400 hover:text-[#0A0B0A] transition-colors"
          aria-label="Close"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Header Icon */}
        <div
          className={`w-12 h-12 rounded-xl flex items-center justify-center mb-5 mx-auto transition-colors ${
            lockout.isLocked
              ? 'bg-rose-50 border border-rose-200 text-rose-600'
              : 'bg-[#22E55A]/15 border border-[#22E55A]/40 text-[#18A844]'
          }`}
        >
          {lockout.isLocked ? <ShieldAlert className="w-5 h-5" /> : <Lock className="w-5 h-5" />}
        </div>

        <div className="text-center mb-6">
          <h3 className="text-lg font-medium text-[#0A0B0A] tracking-tight">Admin Gateway</h3>
          <p className="text-xs text-neutral-600 mt-1">
            {lockout.isLocked
              ? 'Brute-force protection activated. Gateway temporarily locked.'
              : 'Enter cryptographically authenticated passcode to access telemetry.'}
          </p>
        </div>

        {/* Passcode Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <div className="relative">
              <input
                ref={inputRef}
                type="password"
                inputMode="numeric"
                maxLength={8}
                autoComplete="new-password"
                autoCorrect="off"
                autoCapitalize="off"
                spellCheck="false"
                disabled={lockout.isLocked || isSubmitting}
                value={passcode}
                onChange={(e) => {
                  setPasscode(e.target.value);
                  if (errorMsg) setErrorMsg('');
                }}
                placeholder={lockout.isLocked ? 'Locked' : 'Passcode'}
                className={`w-full px-4 py-3 text-center text-xl tracking-[0.5em] font-mono rounded-xl border text-[#0A0B0A] placeholder:text-neutral-400 focus:outline-none transition-colors ${
                  lockout.isLocked
                    ? 'border-rose-300 bg-rose-50 text-rose-700 cursor-not-allowed opacity-75'
                    : errorMsg
                    ? 'border-rose-400 bg-rose-50 focus:border-rose-500'
                    : 'bg-neutral-50 border-black/15 focus:border-[#18A844] focus:bg-white'
                }`}
              />
            </div>

            {errorMsg && (
              <div
                className={`flex items-center justify-center gap-1.5 text-xs mt-2 font-mono text-center px-2 ${
                  lockout.isLocked ? 'text-rose-600 font-semibold' : 'text-rose-600'
                }`}
              >
                {lockout.isLocked ? <Clock className="w-3.5 h-3.5 flex-shrink-0" /> : <AlertCircle className="w-3.5 h-3.5 flex-shrink-0" />}
                <span>{errorMsg}</span>
              </div>
            )}
          </div>

          <button
            type="submit"
            disabled={lockout.isLocked || isSubmitting}
            className={`w-full min-h-[44px] py-3 rounded-xl font-semibold text-sm transition-colors duration-200 flex items-center justify-center gap-2 ${
              lockout.isLocked || isSubmitting
                ? 'bg-neutral-100 text-neutral-400 cursor-not-allowed'
                : 'bg-[#22E55A] hover:bg-[#1FD452] text-[#0A0B0A]'
            }`}
          >
            {isSubmitting ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>Verifying SHA-256…</span>
              </>
            ) : lockout.isLocked ? (
              <>
                <Clock className="w-4 h-4" />
                <span>Locked ({lockout.remainingSeconds}s)</span>
              </>
            ) : (
              <>
                <span>Unlock Dashboard</span>
                <ArrowRight className="w-4 h-4" />
              </>
            )}
          </button>
        </form>

        <div className="mt-6 pt-4 border-t border-black/10 text-center">
          <span className="text-[10px] font-mono text-neutral-500 tracking-wider uppercase">
            Flik Enterprise Cryptographic Shield — 256-Bit
          </span>
        </div>
      </div>
    </div>
  );
}
