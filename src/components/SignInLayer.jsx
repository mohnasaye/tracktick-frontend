'use client';
import {Icon} from '@iconify/react/dist/iconify.js';
import Link from 'next/link';
import {useState, useEffect, Suspense} from 'react';
import {useRouter, useSearchParams} from 'next/navigation';
import {authService} from '@/lib/api';
import {useAuth} from '@/hooks/useApi';
import {useCheckout} from '@/hooks/useCheckout';
import {useToast} from '@/contexts/ToastContext';

const SignInContent = () => {
  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });
  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);

  const router = useRouter();
  const searchParams = useSearchParams();
  const {isAuthenticated, loading} = useAuth();
  const {checkout} = useCheckout();
  const {toast} = useToast();

  // Get URL parameters for plan selection
  const planId = searchParams.get('plan');
  const billingCycle = searchParams.get('billing');
  const redirectPath = searchParams.get('redirect') || '/dashboard';

  // Redirect authenticated users
  useEffect(() => {
    if (!loading && isAuthenticated) {
      // If user is already authenticated and has plan parameters, proceed to checkout
      if (planId && billingCycle) {
        checkout(planId, billingCycle);
      } else {
        router.push(redirectPath);
      }
    }
  }, [loading, isAuthenticated, router, planId, billingCycle, redirectPath, checkout]);

  // Show loading while checking authentication
  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="w-8 h-8 border-4 border-green-200 border-t-green-600 rounded-full animate-spin"></div>
      </div>
    );
  }

  // Don't render sign-in form if user is authenticated
  if (isAuthenticated) {
    return null;
  }

  const handleInputChange = (e) => {
    const {name, value} = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    if (errors[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: '',
      }));
    }
  };

  const validateForm = () => {
    const newErrors = {};

    // Email validation
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }

    // Password validation
    if (!formData.password) {
      newErrors.password = 'Password is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    setIsLoading(true);
    try {
      const credentials = {
        email: formData.email.trim(),
        password: formData.password,
        remember: rememberMe,
      };

      const response = await authService.login(credentials);

      if (response.error === false && response.data) {
        toast.success('Login successful! Welcome back.');

        // If user has plan parameters, proceed to checkout
        if (planId && billingCycle) {
          await checkout(planId, billingCycle);
        } else {
          router.push(redirectPath);
        }
      } else {
        throw new Error(response.message || 'Login failed');
      }
    } catch (error) {
      setErrors({submit: error.message});
    } finally {
      setIsLoading(false);
    }
  };
  return (
    <section className="auth bg-base d-flex flex-wrap">
      <div className="auth-left d-lg-block d-none">
        <div className="d-flex align-items-center flex-column h-100 justify-content-center">
          <img src="assets/images/auth/auth-img.png" alt="" />
        </div>
      </div>
      <div className="auth-right py-2 px-24 d-flex flex-column justify-content-center">
        <div className="max-w-464-px mx-auto w-100">
          <div>
            <Link href="/" className="mb-40 max-w-290-px">
              <img src="assets/images/logo.png" alt="" />
            </Link>
            <h4 className="mb-12">Sign In to your Account</h4>
            <p className="mb-32 text-secondary-light text-lg">Welcome back! please enter your detail</p>
          </div>{' '}
          <form onSubmit={handleSubmit}>
            <div className="icon-field mb-4">
              <span className="icon top-50 translate-middle-y">
                <Icon icon="mage:email" />
              </span>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                className={`form-control bg-neutral-50 radius-12 ${errors.email ? 'border-danger' : ''}`}
                placeholder="Email"
                required
              />
              {errors.email && <div className="text-danger text-sm mt-1">{errors.email}</div>}
            </div>
            <div className="position-relative mb-4">
              <div className="icon-field">
                <span className="icon top-50 translate-middle-y">
                  <Icon icon="solar:lock-password-outline" />
                </span>
                <input
                  type={showPassword ? 'text' : 'password'}
                  name="password"
                  value={formData.password}
                  onChange={handleInputChange}
                  className={`form-control bg-neutral-50 radius-12 ${errors.password ? 'border-danger' : ''}`}
                  id="your-password"
                  placeholder="Password"
                  required
                />
              </div>
              <span
                className="toggle-password cursor-pointer position-absolute end-0 top-50 translate-middle-y me-3 text-secondary-light d-flex align-items-center justify-content-center"
                onClick={() => setShowPassword((prev) => !prev)}
                style={{width: '24px', height: '24px'}}>
                <Icon icon={showPassword ? 'ri:eye-off-line' : 'ri:eye-line'} className="fs-5" />
              </span>
              {errors.password && <div className="text-danger text-sm mt-1">{errors.password}</div>}
            </div>
            <div className="mb-4">
              <div className="d-flex justify-content-between gap-2">
                <div className="form-check style-check d-flex align-items-center">
                  {' '}
                  <input
                    className="form-check-input border border-neutral-300"
                    type="checkbox"
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                    id="remember"
                  />
                  <label className="form-check-label" htmlFor="remember">
                    Remember Me
                  </label>
                </div>
                <Link href="/forgot-password" className="text-primary-600 fw-medium">
                  Forgot Password?
                </Link>
              </div>
            </div>
            {errors.submit && (
              <div className="alert alert-danger text-sm" role="alert">
                {errors.submit}
              </div>
            )}
            <button
              type="submit"
              disabled={isLoading}
              className="btn font-bold bg-green-600 text-white text-sm btn-sm px-7 py-7 w-100 radius-12 mt-10 hover:!text-green-600 hover:border-green-600 disabled:opacity-50">
              {isLoading ? (
                <>
                  <Icon icon="eos-icons:loading" className="me-2" />
                  Signing In...
                </>
              ) : (
                'Sign In'
              )}
            </button>{' '}
            <div className="mt-32 text-center text-sm">
              <p className="mb-0">
                Don’t have an account?{' '}
                <Link href="/sign-up" className="text-primary-600 fw-semibold">
                  Sign Up
                </Link>
              </p>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
};

const SignInLayer = () => {
  return (
    <Suspense
      fallback={
        <div className="flex items-center justify-center min-h-screen">
          <div className="w-8 h-8 border-4 border-green-200 border-t-green-600 rounded-full animate-spin"></div>
        </div>
      }>
      <SignInContent />
    </Suspense>
  );
};

export default SignInLayer;
