'use client';
import { Icon } from '@iconify/react/dist/iconify.js';
import Link from 'next/link';
import { useState, useEffect, Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { authService, otpService } from '@/lib/api';
import { useCountries } from '@/hooks/useCountries';
import { useAuth } from '@/hooks/useApi';
import { useCheckout } from '@/hooks/useCheckout';

const SignUpContent = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    countryId: '',
  });
  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [agreedToTerms, setAgreedToTerms] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);

  const router = useRouter();
  const searchParams = useSearchParams();
  const { isAuthenticated, loading } = useAuth();
  const { checkout } = useCheckout();

  // Fetch countries
  const {
    countries,
    loading: loadingCountries,
    error: countriesError,
  } = useCountries();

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
  }, [
    loading,
    isAuthenticated,
    router,
    planId,
    billingCycle,
    redirectPath,
    checkout,
  ]);

  // Show loading while checking authentication
  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="w-8 h-8 border-4 border-green-200 border-t-green-600 rounded-full animate-spin"></div>
      </div>
    );
  }

  // Don't render sign-up form if user is authenticated
  if (isAuthenticated) {
    return null;
  }

  const handleInputChange = (e) => {
    const { name, value } = e.target;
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

    // Name validation
    if (!formData.name.trim()) {
      newErrors.name = 'Name is required';
    } else if (formData.name.trim().length < 2) {
      newErrors.name = 'Name must be at least 2 characters';
    }

    // Email validation
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }

    // Password validation
    if (!formData.password) {
      newErrors.password = 'Password is required';
    } else if (formData.password.length < 8) {
      newErrors.password = 'Password must be at least 8 characters';
    } else if (!/(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/.test(formData.password)) {
      newErrors.password =
        'Password must contain uppercase, lowercase, and number';
    } // Confirm password validation
    if (!formData.confirmPassword) {
      newErrors.confirmPassword = 'Please confirm your password';
    } else if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match';
    }

    // Country validation
    if (!formData.countryId) {
      newErrors.countryId = 'Please select your country';
    }

    // Terms agreement validation
    if (!agreedToTerms) {
      newErrors.terms = 'You must agree to the Terms & Conditions';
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
      const userData = {
        name: formData.name.trim(),
        email: formData.email.trim(),
        password: formData.password,
        password_confirmation: formData.confirmPassword,
        country_id: formData.countryId,
        role: 'user',
      };

      await authService.register(userData);

      // Send OTP after successful registration
      await otpService.sendOTP();

      // Redirect to OTP verification page with plan parameters
      const verifyUrl = new URL('/verify-email', window.location.origin);
      if (planId) verifyUrl.searchParams.set('plan', planId);
      if (billingCycle) verifyUrl.searchParams.set('billing', billingCycle);
      if (redirectPath) verifyUrl.searchParams.set('redirect', redirectPath);

      router.push(verifyUrl.pathname + verifyUrl.search);

      setFormData({
        name: '',
        email: '',
        password: '',
        confirmPassword: '',
        countryId: '',
      });
    } catch (error) {
      setErrors({ submit: error.message });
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
            <h4 className="mb-12">Sign Up to your Account</h4>
            <p className="mb-32 text-secondary-light text-lg">
              Welcome back! please enter your detail
            </p>
          </div>{' '}
          <form onSubmit={handleSubmit}>
            <div className="icon-field mb-4">
              <span className="icon top-50 translate-middle-y">
                <Icon icon="f7:person" />
              </span>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                className={`form-control bg-neutral-50 radius-12 ${
                  errors.name ? 'border-danger' : ''
                }`}
                placeholder="Full Name"
                required
              />
              {errors.name && (
                <div className="text-danger text-sm mt-1">{errors.name}</div>
              )}
            </div>
            <div className="icon-field mb-4">
              <span className="icon top-50 translate-middle-y">
                <Icon icon="mage:email" />
              </span>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                className={`form-control bg-neutral-50 radius-12 ${
                  errors.email ? 'border-danger' : ''
                }`}
                placeholder="Email Address"
                required
              />{' '}
              {errors.email && (
                <div className="text-danger text-sm mt-1">{errors.email}</div>
              )}
            </div>
            <div className="icon-field mb-4">
              <span className="icon top-50 translate-middle-y">
                <Icon icon="material-symbols:flag" />
              </span>
              <select
                name="countryId"
                value={formData.countryId}
                onChange={handleInputChange}
                className={`form-control bg-neutral-50 radius-12 ${
                  errors.countryId ? 'border-danger' : ''
                }`}
                required
                disabled={loadingCountries}
              >
                <option value="">
                  {loadingCountries
                    ? 'Loading countries...'
                    : 'Select your country'}
                </option>
                {countries.map((country) => (
                  <option key={country.id} value={country.id}>
                    {country.english_name}
                  </option>
                ))}
              </select>
              {errors.countryId && (
                <div className="text-danger text-sm mt-1">
                  {errors.countryId}
                </div>
              )}
              {countriesError && (
                <div className="text-warning text-sm mt-1">
                  Failed to load countries: {countriesError}
                </div>
              )}
            </div>
            <div className="mb-4">
              <div className="position-relative">
                <div className="icon-field">
                  <span className="icon top-50 translate-middle-y">
                    <Icon icon="solar:lock-password-outline" />
                  </span>
                  <input
                    type={showPassword ? 'text' : 'password'}
                    name="password"
                    value={formData.password}
                    onChange={handleInputChange}
                    className={`form-control bg-neutral-50 radius-12 ${
                      errors.password ? 'border-danger' : ''
                    }`}
                    placeholder="Password"
                    required
                  />
                </div>{' '}
                <span
                  className="toggle-password cursor-pointer position-absolute end-0 top-50 translate-middle-y me-3 text-secondary-light d-flex align-items-center justify-content-center"
                  onClick={() => setShowPassword((prev) => !prev)}
                  style={{ width: '24px', height: '24px' }}
                >
                  <Icon
                    icon={showPassword ? 'ri:eye-off-line' : 'ri:eye-line'}
                    className="fs-5"
                  />
                </span>
              </div>
              {errors.password && (
                <div className="text-danger text-sm mt-1">
                  {errors.password}
                </div>
              )}
              <span className="mt-2 text-sm text-secondary-light d-block">
                Password must contain uppercase, lowercase, number and be 8+
                characters
              </span>
            </div>
            <div className="mb-4">
              <div className="position-relative">
                <div className="icon-field">
                  <span className="icon top-50 translate-middle-y">
                    <Icon icon="solar:lock-password-outline" />
                  </span>
                  <input
                    type={showConfirmPassword ? 'text' : 'password'}
                    name="confirmPassword"
                    value={formData.confirmPassword}
                    onChange={handleInputChange}
                    className={`form-control bg-neutral-50 radius-12 ${
                      errors.confirmPassword ? 'border-danger' : ''
                    }`}
                    placeholder="Confirm Password"
                    required
                  />
                </div>{' '}
                <span
                  className="toggle-password cursor-pointer position-absolute end-0 top-50 translate-middle-y me-3 text-secondary-light d-flex align-items-center justify-content-center"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  style={{ width: '24px', height: '24px' }}
                >
                  <Icon
                    icon={
                      showConfirmPassword ? 'ri:eye-off-line' : 'ri:eye-line'
                    }
                    className="fs-5"
                  />
                </span>
              </div>
              {errors.confirmPassword && (
                <div className="text-danger text-sm mt-1">
                  {errors.confirmPassword}
                </div>
              )}
            </div>{' '}
            <div className="mb-4">
              <div className="d-flex justify-content-between gap-2">
                <div className="form-check style-check d-flex align-items-start">
                  <input
                    className={`form-check-input border border-neutral-300 mt-4 ${
                      errors.terms ? 'border-danger' : ''
                    }`}
                    type="checkbox"
                    checked={agreedToTerms}
                    onChange={(e) => setAgreedToTerms(e.target.checked)}
                    id="condition"
                  />
                  <label
                    className="form-check-label text-sm"
                    htmlFor="condition"
                  >
                    By creating an account means you agree to the
                    <Link
                      href="/terms"
                      className="text-primary-600 fw-semibold"
                    >
                      Terms &amp; Conditions
                    </Link>{' '}
                    and our
                    <Link
                      href="/privacy"
                      className="text-primary-600 fw-semibold"
                    >
                      Privacy Policy
                    </Link>
                  </label>
                </div>
              </div>
              {errors.terms && (
                <div className="text-danger text-sm mt-1">{errors.terms}</div>
              )}
            </div>
            {/* Remember Me Checkbox */}
            <div className="mb-4">
              <div className="form-check style-check d-flex align-items-center">
                <input
                  className="form-check-input border border-neutral-300"
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  id="remember"
                />
                <label
                  className="form-check-label text-sm ms-2"
                  htmlFor="remember"
                >
                  Remember Me
                </label>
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
              className="btn font-bold bg-green-600 text-white text-sm btn-sm px-7 py-7 w-100 radius-12 mt-10 hover:!text-green-600 hover:border-green-600 disabled:opacity-50"
            >
              {isLoading ? (
                <>
                  <Icon icon="eos-icons:loading" className="me-2" />
                  Creating Account...
                </>
              ) : (
                'Sign Up'
              )}
            </button>
            <div className="mt-12 center-border-horizontal text-center">
              <span className="bg-base z-1 px-4 py-4">Or sign up with</span>
            </div>{' '}
            <div className="mt-13 d-flex align-items-center gap-3">
              <button
                type="button"
                disabled={isLoading}
                className="w-full fw-semibold text-primary-light py-6 px-24 border radius-12 text-md d-flex align-items-center justify-content-center gap-2 line-height-1 bg-hover-primary-50 disabled:opacity-50"
                onClick={() => {
                  // Handle Google signup
                  console.log('Google signup clicked');
                }}
              >
                <Icon
                  icon="logos:google-icon"
                  className="text-primary-600 text-xl line-height-1"
                />
                Sign up with Google
              </button>
            </div>
            <div className="mt-32 text-center text-sm">
              <p className="mb-0">
                Already have an account?{' '}
                <Link href="/sign-in" className="text-primary-600 fw-semibold">
                  Sign In
                </Link>
              </p>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
};

const SignUpLayer = () => {
  return (
    <Suspense
      fallback={
        <div className="flex items-center justify-center min-h-screen">
          <div className="w-8 h-8 border-4 border-green-200 border-t-green-600 rounded-full animate-spin"></div>
        </div>
      }
    >
      <SignUpContent />
    </Suspense>
  );
};

export default SignUpLayer;
