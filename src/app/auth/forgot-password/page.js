'use client';
import { useState } from 'react';
import Link from 'next/link';
import { FaArrowLeft, FaPlay, FaEnvelope, FaCheckCircle } from 'react-icons/fa';
import Button from '@/app/components/ui/Button';

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);
  const [emailSent, setEmailSent] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    // Basic email validation
    if (!email) {
      setError('Please enter your email address');
      setLoading(false);
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setError('Please enter a valid email address');
      setLoading(false);
      return;
    }

    try {
      // Mock API call - replace with actual API
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // Simulate successful email send
      setEmailSent(true);
      setSuccess(true);
    } catch (err) {
      setError(err.message || 'Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleResendEmail = async () => {
    setLoading(true);
    setError('');
    
    try {
      // Mock resend API call
      await new Promise(resolve => setTimeout(resolve, 1500));
      setError('');
      // Show success message briefly
      setSuccess(true);
      setTimeout(() => setSuccess(false), 3000);
    } catch (err) {
      setError('Failed to resend email. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-900 flex items-center justify-center p-4">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.1'%3E%3Ccircle cx='30' cy='30' r='2'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }} />
      </div>

      <div className="w-full max-w-md relative">
        {/* Back Button */}
        <Link 
          href="/auth/login" 
          className="inline-flex items-center text-gray-400 hover:text-white transition-colors mb-8 group"
        >
          <FaArrowLeft className="mr-2 transition-transform group-hover:-translate-x-1" />
          Back to Login
        </Link>

        {/* Forgot Password Card */}
        <div className="bg-gray-800/90 backdrop-blur-sm border border-gray-700 rounded-2xl p-8 shadow-2xl">
          {!emailSent ? (
            // Email Input Form
            <>
              {/* Logo */}
              <div className="text-center mb-8">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-red-600 rounded-full mb-4">
                  <FaPlay className="text-white text-xl ml-1" />
                </div>
                <h1 className="text-3xl font-bold text-white mb-2">Forgot Password?</h1>
                <p className="text-gray-400 text-center">
                  Don't worry! Enter your email address and we'll send you a link to reset your password.
                </p>
              </div>

              {/* Error Message */}
              {error && (
                <div className="bg-red-600/20 border border-red-600/50 text-red-400 px-4 py-3 rounded-lg mb-6 animate-shake">
                  <div className="flex items-center">
                    <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    {error}
                  </div>
                </div>
              )}

              {/* Success Message */}
              {success && !emailSent && (
                <div className="bg-green-600/20 border border-green-600/50 text-green-400 px-4 py-3 rounded-lg mb-6">
                  <div className="flex items-center">
                    <FaCheckCircle className="mr-2" />
                    Email sent successfully!
                  </div>
                </div>
              )}

              {/* Form */}
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Email Field */}
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-300 mb-2">
                    Email Address
                  </label>
                  <div className="relative">
                    <input
                      type="email"
                      id="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                      className="w-full px-4 py-3 pl-12 bg-gray-700 border border-gray-600 text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent transition-all duration-200"
                      placeholder="Enter your email address"
                    />
                    <FaEnvelope className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" />
                  </div>
                </div>

                {/* Submit Button */}
                <Button
                  type="submit"
                  variant="primary"
                  size="lg"
                  disabled={loading}
                  className="w-full relative overflow-hidden"
                >
                  {loading ? (
                    <div className="flex items-center justify-center">
                      <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin mr-2"></div>
                      Sending Reset Link...
                    </div>
                  ) : (
                    <div className="flex items-center justify-center">
                      <FaEnvelope className="mr-2" />
                      Send Reset Link
                    </div>
                  )}
                </Button>
              </form>

              {/* Back to Login */}
              <div className="mt-8 text-center">
                <p className="text-gray-400">
                  Remember your password?{' '}
                  <Link href="/auth/login" className="text-red-400 hover:text-red-300 font-medium transition-colors">
                    Sign in here
                  </Link>
                </p>
              </div>
            </>
          ) : (
            // Success State
            <div className="text-center">
              {/* Success Icon */}
              <div className="inline-flex items-center justify-center w-20 h-20 bg-green-600 rounded-full mb-6">
                <FaCheckCircle className="text-white text-3xl" />
              </div>

              {/* Success Message */}
              <h1 className="text-3xl font-bold text-white mb-4">Check Your Email</h1>
              <p className="text-gray-400 mb-6 leading-relaxed">
                We've sent a password reset link to <br />
                <span className="text-white font-medium">{email}</span>
              </p>

              {/* Instructions */}
              <div className="bg-gray-700/50 rounded-lg p-6 mb-8 text-left">
                <h3 className="text-white font-semibold mb-3">What's next?</h3>
                <ul className="space-y-2 text-gray-300 text-sm">
                  <li className="flex items-start">
                    <span className="text-red-400 mr-2 mt-1">•</span>
                    Check your email inbox (and spam folder)
                  </li>
                  <li className="flex items-start">
                    <span className="text-red-400 mr-2 mt-1">•</span>
                    Click the reset link in the email
                  </li>
                  <li className="flex items-start">
                    <span className="text-red-400 mr-2 mt-1">•</span>
                    Create a new password
                  </li>
                  <li className="flex items-start">
                    <span className="text-red-400 mr-2 mt-1">•</span>
                    Sign in with your new password
                  </li>
                </ul>
              </div>

              {/* Resend Email Button */}
              <Button
                onClick={handleResendEmail}
                variant="outline"
                size="md"
                disabled={loading}
                className="w-full mb-4"
              >
                {loading ? (
                  <div className="flex items-center justify-center">
                    <div className="w-4 h-4 border-2 border-red-400/30 border-t-red-400 rounded-full animate-spin mr-2"></div>
                    Resending...
                  </div>
                ) : (
                  'Resend Email'
                )}
              </Button>

              {/* Back to Login */}
              <Link 
                href="/auth/login" 
                className="block text-gray-400 hover:text-white transition-colors"
              >
                Back to Login
              </Link>
            </div>
          )}

          {/* Help Section */}
          {!emailSent && (
            <div className="mt-8 pt-6 border-t border-gray-700">
              <h3 className="text-white font-medium mb-3">Need help?</h3>
              <div className="space-y-2 text-sm text-gray-400">
                <p>• Make sure you enter the email associated with your account</p>
                <p>• Check your spam folder if you don't receive the email</p>
                <p>• Contact support if you continue having issues</p>
              </div>
              
              <div className="mt-4">
                <Link 
                  href="/support" 
                  className="text-red-400 hover:text-red-300 text-sm transition-colors"
                >
                  Contact Support →
                </Link>
              </div>
            </div>
          )}
        </div>

        {/* Additional Help */}
        {emailSent && (
          <div className="mt-6 text-center">
            <p className="text-gray-500 text-sm">
              Didn't receive the email? Check your spam folder or{' '}
              <Link href="/support" className="text-red-400 hover:text-red-300">
                contact support
              </Link>
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
