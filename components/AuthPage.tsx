'use client'
import { useState } from 'react'
import { Screen } from '@/app/page'

interface Props {
  navigate: (s: Screen) => void
}

export default function AuthPage({ navigate }: Props) {
  const [mode, setMode] = useState<'signup' | 'signin'>('signup')
  const [phone, setPhone] = useState('')
  const [otpSent, setOtpSent] = useState(false)
  const [otp, setOtp] = useState(['', '', '', '', '', ''])

  const handleSendOtp = () => {
    if (phone.length >= 10) setOtpSent(true)
  }

  const handleOtpChange = (index: number, value: string) => {
    if (value.length <= 1 && /^\d*$/.test(value)) {
      const newOtp = [...otp]
      newOtp[index] = value
      setOtp(newOtp)
      if (value && index < 5) {
        const next = document.getElementById(`otp-${index + 1}`)
        next?.focus()
      }
    }
  }

  const handleVerify = () => {
    navigate('onboarding')
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Navbar */}
      <nav className="sticky top-0 z-50 bg-white border-b border-gray-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <button onClick={() => navigate('landing')} className="flex items-center gap-2">
              <div className="w-8 h-8 bg-blue-600 rounded-small flex items-center justify-center">
                <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M10.394 2.08a1 1 0 00-.788 0l-7 3a1 1 0 000 1.84L5.25 8.051a.999.999 0 01.356-.257l4-1.714a1 1 0 11.788 1.838L7.667 9.088l1.94.831a1 1 0 00.787 0l7-3a1 1 0 000-1.838l-7-3z"/>
                </svg>
              </div>
              <span className="font-heading font-bold text-xl text-gray-900">AmentaX</span>
            </button>
            <button onClick={() => navigate('landing')} className="text-gray-600 hover:text-blue-600 font-medium text-sm">
              ← Back to Home
            </button>
          </div>
        </div>
      </nav>

      {/* Progress Indicator */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 sm:gap-4">
              {[
                { num: 1, label: 'Sign Up', active: true, done: false },
                { num: 2, label: 'Profile', active: false, done: false },
                { num: 3, label: 'Explore', active: false, done: false },
              ].map((step, i) => (
                <div key={step.num} className="flex items-center gap-2 sm:gap-3">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold ${
                    step.active ? 'bg-blue-600 text-white' : 'bg-gray-200 text-gray-500'
                  }`}>
                    {step.num}
                  </div>
                  <span className={`text-sm font-medium hidden sm:block ${step.active ? 'text-blue-600' : 'text-gray-500'}`}>
                    {step.label}
                  </span>
                  {i < 2 && <div className="w-8 sm:w-12 h-0.5 bg-gray-300" />}
                </div>
              ))}
            </div>
            <span className="text-sm text-gray-500">Step 1 of 3</span>
          </div>
        </div>
      </div>

      {/* Auth Content */}
      <div className="py-12 px-4">
        <div className="max-w-md mx-auto">
          {/* Trust Badge */}
          <div className="bg-blue-50 border border-blue-200 rounded-large p-4 mb-8">
            <div className="flex items-center gap-3">
              <svg className="w-6 h-6 text-blue-600 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M2.166 4.999A11.954 11.954 0 0010 1.944 11.954 11.954 0 0017.834 5c.11.65.166 1.32.166 2.001 0 5.225-3.34 9.67-8 11.317C5.34 16.67 2 12.225 2 7c0-.682.057-1.35.166-2.001zm11.541 3.708a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
              <div>
                <div className="font-semibold text-blue-900 text-sm">Secure & Private</div>
                <div className="text-blue-700 text-xs">Your data is encrypted and never shared</div>
              </div>
            </div>
          </div>

          {/* Main Auth Card */}
          <div className="bg-white rounded-large shadow-custom p-6 sm:p-8">
            <div className="text-center mb-8">
              <h1 className="font-heading text-2xl sm:text-3xl font-bold text-gray-900 mb-2">
                {mode === 'signup' ? 'Get Started for ₹49' : 'Welcome Back'}
              </h1>
              <p className="text-gray-600 text-sm">
                {mode === 'signup' ? 'Create your account to connect with top rankers' : 'Sign in to continue your learning journey'}
              </p>
            </div>

            {!otpSent ? (
              <>
                {/* Google Login */}
                <div className="mb-6">
                  <button className="w-full flex items-center justify-center gap-3 bg-white border-2 border-gray-300 rounded-small px-4 py-3 font-semibold text-gray-700 hover:border-blue-600 hover:bg-blue-50 transition-all shadow-sm text-sm">
                    <svg className="w-5 h-5" viewBox="0 0 24 24">
                      <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                      <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                      <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
                      <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
                    </svg>
                    Continue with Google
                  </button>
                </div>

                <div className="relative mb-6">
                  <div className="absolute inset-0 flex items-center">
                    <div className="w-full border-t border-gray-300" />
                  </div>
                  <div className="relative flex justify-center text-sm">
                    <span className="px-4 bg-white text-gray-500">Or continue with phone</span>
                  </div>
                </div>

                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Phone Number</label>
                    <div className="flex gap-2">
                      <select className="w-20 px-2 py-3 border-2 border-gray-300 rounded-small focus:border-blue-600 focus:outline-none text-sm">
                        <option>+91</option>
                        <option>+1</option>
                        <option>+44</option>
                      </select>
                      <input
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="Enter your phone number"
                        className="flex-1 px-4 py-3 border-2 border-gray-300 rounded-small focus:border-blue-600 focus:outline-none transition-colors text-sm"
                        maxLength={10}
                      />
                    </div>
                    <p className="text-xs text-gray-500 mt-2">We'll send you a verification code via SMS</p>
                  </div>

                  <div className="flex items-start gap-3">
                    <input type="checkbox" id="terms" className="mt-1 w-4 h-4 text-blue-600 border-gray-300 rounded" />
                    <label htmlFor="terms" className="text-sm text-gray-600">
                      I agree to the <a href="#" className="text-blue-600 hover:text-blue-700 font-medium">Terms of Service</a> and{' '}
                      <a href="#" className="text-blue-600 hover:text-blue-700 font-medium">Privacy Policy</a>
                    </label>
                  </div>

                  <button
                    onClick={handleSendOtp}
                    className="w-full bg-blue-600 text-white px-6 py-3 rounded-small font-semibold hover:bg-blue-700 transition-colors shadow-custom"
                  >
                    Send Verification Code
                  </button>
                </div>
              </>
            ) : (
              <div className="space-y-6">
                <div className="text-center">
                  <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <svg className="w-8 h-8 text-blue-600" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
                    </svg>
                  </div>
                  <h2 className="font-heading text-xl font-bold text-gray-900 mb-2">Enter Verification Code</h2>
                  <p className="text-gray-600 text-sm">Code sent to +91 {phone}</p>
                </div>

                <div className="flex justify-center gap-2">
                  {otp.map((digit, i) => (
                    <input
                      key={i}
                      id={`otp-${i}`}
                      type="text"
                      value={digit}
                      onChange={(e) => handleOtpChange(i, e.target.value)}
                      className="w-10 h-12 text-center text-lg font-bold border-2 border-gray-300 rounded-small focus:border-blue-600 focus:outline-none"
                      maxLength={1}
                    />
                  ))}
                </div>

                <button
                  onClick={handleVerify}
                  className="w-full bg-blue-600 text-white px-6 py-3 rounded-small font-semibold hover:bg-blue-700 transition-colors shadow-custom"
                >
                  Verify & Continue
                </button>

                <div className="text-center text-sm text-gray-600">
                  Didn't receive? <button className="text-blue-600 font-semibold">Resend Code</button>
                </div>
              </div>
            )}

            <div className="text-center mt-6">
              <p className="text-sm text-gray-600">
                {mode === 'signup' ? (
                  <>Already have an account? <button onClick={() => setMode('signin')} className="text-blue-600 hover:text-blue-700 font-semibold">Sign In</button></>
                ) : (
                  <>Don't have an account? <button onClick={() => setMode('signup')} className="text-blue-600 hover:text-blue-700 font-semibold">Sign Up</button></>
                )}
              </p>
            </div>
          </div>

          {/* Trust Badges */}
          <div className="mt-8 grid grid-cols-3 gap-4 text-center">
            {[
              { icon: '🔒', title: 'Secure Login', sub: 'Bank-grade encryption' },
              { icon: '📱', title: 'OTP Auto-Detect', sub: 'Instant verification' },
              { icon: '✅', title: 'No Spam', sub: 'We respect privacy' },
            ].map((badge) => (
              <div key={badge.title}>
                <div className="text-2xl mb-2">{badge.icon}</div>
                <div className="text-xs font-semibold text-gray-900">{badge.title}</div>
                <div className="text-xs text-gray-500">{badge.sub}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
