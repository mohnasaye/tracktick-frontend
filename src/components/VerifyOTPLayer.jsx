'use client';
import { Icon } from '@iconify/react/dist/iconify.js';
import Link from 'next/link';
import { useState, useEffect, Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { otpService } from '@/lib/api';
import { useAuth } from '@/hooks/useApi';
import { useCheckout } from '@/hooks/useCheckout';
import { useToast } from '@/contexts/ToastContext';

const VerifyOTPContent = () => {
  const [otp, setOtp] = useState('');
  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);
  const [isResending, setIsResending] = useState(false);
  const [countdown, setCountdown] = useState(0);

  const router = useRouter();
  const searchParams = useSearchParams();
  const { isAuthenticated, loading } = useAuth();
  const { checkout } = useCheckout();
  const { toast } = useToast();

  // Get URL parameters for plan selection
  const planId = searchParams.get('plan');
  const billingCycle = searchParams.get('billing');
  const redirectPath = searchParams.get('redirect') || '/dashboard';

  // Redirect if not authenticated
  useEffect(() => {
    if (!loading && !isAuthenticated) {
      router.push('/sign-in');
    }
  }, [loading, isAuthenticated, router]);

  // Countdown timer for resend OTP
  useEffect(() => {
    if (countdown > 0) {
      const timer = setTimeout(() => setCountdown(countdown - 1), 1000);
      return () => clearTimeout(timer);
    }
  }, [countdown]);

  // Send OTP on component mount
  useEffect(() => {
    if (isAuthenticated) {
      handleSendOTP();
    }
  }, [isAuthenticated]);

  // Show loading while checking authentication
  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="w-8 h-8 border-4 border-green-200 border-t-green-600 rounded-full animate-spin"></div>
      </div>
    );
  }

  // Don't render if not authenticated
  if (!isAuthenticated) {
    return null;
  }

  const handleSendOTP = async () => {
    setIsResending(true);
    setErrors({});

    try {
      await otpService.sendOTP();
      setCountdown(60); // 60 second countdown
      toast.success('OTP sent successfully! Please check your email.');
    } catch (error) {
      setErrors({ resend: error.message });
      toast.error('Failed to send OTP. Please try again.');
    } finally {
      setIsResending(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!otp.trim()) {
      setErrors({ otp: 'OTP is required' });
      return;
    }

    if (otp.length !== 6) {
      setErrors({ otp: 'OTP must be 6 digits' });
      return;
    }

    setIsLoading(true);
    setErrors({});

    try {
      await otpService.verifyOTP(otp);

      toast.success('Email verified successfully!');

      // If user has plan parameters, proceed to checkout after successful verification
      if (planId && billingCycle) {
        await checkout(planId, billingCycle);
      } else {
        router.push(redirectPath);
      }
    } catch (error) {
      setErrors({ submit: error.message });
      toast.error('Invalid OTP. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleOtpChange = (e) => {
    const value = e.target.value.replace(/\D/g, ''); // Only allow digits
    if (value.length <= 6) {
      setOtp(value);
      if (errors.otp) {
        setErrors({ ...errors, otp: '' });
      }
    }
  };

  const handleKeyDown = (e) => {
    // Allow: backspace, delete, tab, escape, enter
    if (
      [8, 9, 27, 13, 46].indexOf(e.keyCode) !== -1 ||
      // Allow: Ctrl+A, Ctrl+C, Ctrl+V, Ctrl+X
      (e.keyCode === 65 && e.ctrlKey === true) ||
      (e.keyCode === 67 && e.ctrlKey === true) ||
      (e.keyCode === 86 && e.ctrlKey === true) ||
      (e.keyCode === 88 && e.ctrlKey === true)
    ) {
      return;
    }
    // Ensure that it is a number and stop the keypress
    if (
      (e.shiftKey || e.keyCode < 48 || e.keyCode > 57) &&
      (e.keyCode < 96 || e.keyCode > 105)
    ) {
      e.preventDefault();
    }
  };

  const handlePaste = (e) => {
    e.preventDefault();
    const paste = (e.clipboardData || window.clipboardData).getData('text');
    const pasteValue = paste.replace(/\D/g, '').slice(0, 6);
    setOtp(pasteValue);
    if (errors.otp) {
      setErrors({ ...errors, otp: '' });
    }
  };

  return (
    <section className="auth bg-base d-flex flex-wrap">
      <div className="auth-left d-lg-block d-none">
        <div className="d-flex align-items-center flex-column h-100 justify-content-center">
          <img src="/assets/images/auth/auth-img.png" alt="" />
        </div>
      </div>
      <div className="auth-right py-2 px-24 d-flex flex-column justify-content-center">
        <div className="max-w-464-px mx-auto w-100">
          <div>
            <Link href="/" className="mb-40 max-w-290-px">
              <img src="/assets/images/logo.png" alt="" />
            </Link>
            <h4 className="mb-12">Verify Your Email</h4>
            <p className="mb-32 text-secondary-light text-lg">
              We've sent a 6-digit verification code to your email address.
              Please enter it below to verify your account.
            </p>
          </div>

          <form onSubmit={handleSubmit}>
            <div className="mb-4">
              <div className="icon-field">
                <span className="icon top-50 translate-middle-y">
                  <Icon icon="material-symbols:verified-user" />
                </span>
                <input
                  type="text"
                  value={otp}
                  onChange={handleOtpChange}
                  onKeyDown={handleKeyDown}
                  onPaste={handlePaste}
                  className={`form-control bg-neutral-50 radius-12 text-center text-lg font-mono ${
                    errors.otp ? 'border-danger' : ''
                  }`}
                  placeholder="Enter 6-digit OTP"
                  maxLength="6"
                  autoComplete="one-time-code"
                  required
                />
              </div>
              {errors.otp && (
                <div className="text-danger text-sm mt-1">{errors.otp}</div>
              )}
            </div>

            {errors.submit && (
              <div className="alert alert-danger text-sm mb-4" role="alert">
                {errors.submit}
              </div>
            )}

            <button
              type="submit"
              disabled={isLoading || otp.length !== 6}
              className="btn font-bold bg-green-600 text-white text-sm btn-sm px-7 py-7 w-100 radius-12 mt-10 hover:!text-green-600 hover:border-green-600 disabled:opacity-50"
            >
              {isLoading ? (
                <>
                  <Icon icon="eos-icons:loading" className="me-2" />
                  Verifying...
                </>
              ) : (
                'Verify Email'
              )}
            </button>
          </form>

          <div className="mt-24 text-center">
            <p className="text-secondary-light text-sm mb-2">
              Didn't receive the code?
            </p>
            {countdown > 0 ? (
              <p className="text-secondary-light text-sm">
                Resend OTP in {countdown} seconds
              </p>
            ) : (
              <button
                type="button"
                onClick={handleSendOTP}
                disabled={isResending}
                className="btn btn-link text-primary-600 fw-semibold text-sm p-0 disabled:opacity-50"
              >
                {isResending ? (
                  <>
                    <Icon icon="eos-icons:loading" className="me-1" />
                    Sending...
                  </>
                ) : (
                  'Resend OTP'
                )}
              </button>
            )}
            {errors.resend && (
              <div className="text-danger text-sm mt-1">{errors.resend}</div>
            )}
          </div>

          <div className="mt-32 text-center text-sm">
            <p className="mb-0">
              Need help?{' '}
              <Link href="/contact" className="text-primary-600 fw-semibold">
                Contact Support
              </Link>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

const VerifyOTPLayer = () => {
  return (
    <Suspense
      fallback={
        <div className="flex items-center justify-center min-h-screen">
          <div className="w-8 h-8 border-4 border-green-200 border-t-green-600 rounded-full animate-spin"></div>
        </div>
      }
    >
      <VerifyOTPContent />
    </Suspense>
  );
};

export default VerifyOTPLayer;
