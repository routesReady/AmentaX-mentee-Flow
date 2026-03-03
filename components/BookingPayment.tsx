'use client'
import { useState } from 'react'
import { Screen } from '@/app/page'
import Sidebar from './Sidebar'

interface Props {
  navigate: (s: Screen) => void
}

export default function BookingPayment({ navigate }: Props) {
  const [selectedSlot, setSelectedSlot] = useState<string | null>('10:00 AM')
  const [selectedDate, setSelectedDate] = useState(1)
  const [paymentMethod, setPaymentMethod] = useState<'upi' | 'card' | 'netbanking'>('upi')
  const [upiId, setUpiId] = useState('')
  const [step, setStep] = useState<'booking' | 'payment' | 'confirm'>('booking')

  const days = [
    { day: 'Mon', date: 3 },
    { day: 'Tue', date: 4 },
    { day: 'Wed', date: 5 },
    { day: 'Thu', date: 6 },
    { day: 'Fri', date: 7 },
    { day: 'Sat', date: 8 },
    { day: 'Sun', date: 9, disabled: true },
  ]

  const slots = ['9:00 AM', '10:00 AM', '11:00 AM', '2:00 PM', '3:00 PM', '4:00 PM', '5:00 PM']
  const unavailable = ['11:00 AM', '3:00 PM']

  if (step === 'confirm') {
    return (
      <div className="flex min-h-screen bg-gray-50">
        <Sidebar navigate={navigate} activeScreen="booking" />
        <main className="flex-1 min-w-0 flex items-center justify-center p-8">
          <div className="bg-white rounded-large shadow-custom p-8 max-w-md w-full text-center">
            <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <svg className="w-10 h-10 text-green-600" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
              </svg>
            </div>
            <h2 className="font-heading text-2xl font-bold text-gray-900 mb-2">Booking Confirmed! 🎉</h2>
            <p className="text-gray-600 mb-6">Your session with Rahul Sharma has been booked for Monday, March 3 at 10:00 AM</p>
            <div className="bg-blue-50 rounded-large p-4 mb-6 text-left">
              <div className="text-sm space-y-2">
                <div className="flex justify-between"><span className="text-gray-600">Session ID</span><span className="font-semibold">#AX-24819</span></div>
                <div className="flex justify-between"><span className="text-gray-600">Amount Paid</span><span className="font-semibold text-green-600">₹499</span></div>
                <div className="flex justify-between"><span className="text-gray-600">Duration</span><span className="font-semibold">60 minutes</span></div>
              </div>
            </div>
            <button onClick={() => navigate('live-session')} className="w-full bg-blue-600 text-white py-3 rounded-small font-semibold hover:bg-blue-700 mb-3">
              Join Session
            </button>
            <button onClick={() => navigate('dashboard')} className="w-full text-gray-600 hover:text-blue-600 font-medium text-sm">
              Back to Dashboard
            </button>
          </div>
        </main>
      </div>
    )
  }

  return (
    <div className="flex min-h-screen bg-gray-50">
      <Sidebar navigate={navigate} activeScreen="booking" />

      <main className="flex-1 min-w-0">
        <header className="bg-white border-b border-gray-200 px-4 sm:px-8 py-4 sticky top-0 z-30">
          <div className="flex items-center gap-3 pl-10 lg:pl-0">
            <button onClick={() => navigate('mentor-profile')} className="flex items-center gap-2 text-gray-600 hover:text-blue-600 text-sm">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M9.707 16.707a1 1 0 01-1.414 0l-6-6a1 1 0 010-1.414l6-6a1 1 0 011.414 1.414L5.414 9H17a1 1 0 110 2H5.414l4.293 4.293a1 1 0 010 1.414z" clipRule="evenodd" />
              </svg>
              {step === 'payment' ? 'Back to Booking' : 'Back to Profile'}
            </button>
            {step === 'payment' && (
              <button onClick={() => setStep('booking')} className="text-blue-600 text-sm font-medium">← Select Slot</button>
            )}
          </div>
        </header>

        <div className="p-4 sm:p-6 lg:p-8">
          <div className="max-w-4xl mx-auto grid lg:grid-cols-3 gap-6">
            {/* Main Content */}
            <div className="lg:col-span-2">
              {step === 'booking' ? (
                <div className="bg-white rounded-large shadow-custom p-6">
                  <h2 className="font-heading text-xl font-bold text-gray-900 mb-6">Select Date & Time</h2>

                  {/* Date Selection */}
                  <div className="mb-6">
                    <h3 className="font-semibold text-gray-900 mb-3 text-sm">Choose Date</h3>
                    <div className="grid grid-cols-7 gap-2">
                      {days.map(({ day, date, disabled }) => (
                        <button
                          key={date}
                          disabled={disabled}
                          onClick={() => !disabled && setSelectedDate(date)}
                          className={`py-2 rounded-small text-center transition-colors ${
                            disabled ? 'bg-gray-100 text-gray-400 cursor-not-allowed' :
                            selectedDate === date ? 'bg-blue-600 text-white' :
                            'bg-gray-100 text-gray-700 hover:bg-blue-50 hover:text-blue-600'
                          }`}
                        >
                          <div className="text-xs">{day}</div>
                          <div className="font-semibold text-sm">{date}</div>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Time Selection */}
                  <div className="mb-6">
                    <h3 className="font-semibold text-gray-900 mb-3 text-sm">Choose Time</h3>
                    <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
                      {slots.map(slot => (
                        <button
                          key={slot}
                          disabled={unavailable.includes(slot)}
                          onClick={() => !unavailable.includes(slot) && setSelectedSlot(slot)}
                          className={`py-2.5 rounded-small text-sm font-semibold border-2 transition-colors ${
                            unavailable.includes(slot) ? 'border-gray-200 bg-gray-100 text-gray-400 cursor-not-allowed' :
                            selectedSlot === slot ? 'border-blue-600 bg-blue-50 text-blue-600' :
                            'border-gray-200 text-gray-700 hover:border-blue-400'
                          }`}
                        >
                          {slot}
                        </button>
                      ))}
                    </div>
                    <p className="text-xs text-gray-500 mt-2">All times in IST</p>
                  </div>

                  {/* Session Type */}
                  <div className="mb-6">
                    <h3 className="font-semibold text-gray-900 mb-3 text-sm">Session Type</h3>
                    <div className="space-y-2">
                      {[
                        { title: '1:1 Session', desc: '60 min video call', price: 499, selected: true },
                        { title: 'Doubt Clearing', desc: '30 min focused Q&A', price: 249, selected: false },
                        { title: 'Mock Test Review', desc: '90 min analysis', price: 699, selected: false },
                      ].map(s => (
                        <div key={s.title} className={`flex items-center justify-between border-2 rounded-large p-4 cursor-pointer ${s.selected ? 'border-blue-600 bg-blue-50' : 'border-gray-200 hover:border-gray-300'}`}>
                          <div className="flex items-center gap-3">
                            <div className={`w-4 h-4 rounded-full border-2 ${s.selected ? 'border-blue-600 bg-blue-600' : 'border-gray-300'}`}>
                              {s.selected && <div className="w-2 h-2 bg-white rounded-full m-auto mt-0.5" />}
                            </div>
                            <div>
                              <div className="font-semibold text-gray-900 text-sm">{s.title}</div>
                              <div className="text-xs text-gray-600">{s.desc}</div>
                            </div>
                          </div>
                          <div className="font-bold text-gray-900">₹{s.price}</div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <button
                    onClick={() => setStep('payment')}
                    className="w-full bg-blue-600 text-white py-3 rounded-small font-semibold hover:bg-blue-700"
                  >
                    Continue to Payment
                  </button>
                </div>
              ) : (
                <div className="bg-white rounded-large shadow-custom p-6">
                  <h2 className="font-heading text-xl font-bold text-gray-900 mb-6">Payment</h2>

                  {/* Payment Methods */}
                  <div className="flex gap-3 mb-6">
                    {[
                      { id: 'upi', label: 'UPI' },
                      { id: 'card', label: 'Card' },
                      { id: 'netbanking', label: 'Net Banking' },
                    ].map(m => (
                      <button
                        key={m.id}
                        onClick={() => setPaymentMethod(m.id as typeof paymentMethod)}
                        className={`flex-1 py-2.5 rounded-small text-sm font-semibold border-2 transition-colors ${
                          paymentMethod === m.id ? 'border-blue-600 bg-blue-50 text-blue-600' : 'border-gray-200 text-gray-700 hover:border-gray-300'
                        }`}
                      >
                        {m.label}
                      </button>
                    ))}
                  </div>

                  {paymentMethod === 'upi' && (
                    <div className="space-y-4">
                      <div>
                        <label className="text-sm font-medium text-gray-700 block mb-2">UPI ID</label>
                        <input
                          type="text"
                          value={upiId}
                          onChange={e => setUpiId(e.target.value)}
                          placeholder="yourname@upi"
                          className="w-full px-4 py-3 border-2 border-gray-200 rounded-small focus:border-blue-600 focus:outline-none text-sm"
                        />
                      </div>
                      <div className="text-sm text-gray-600">Or pay via QR code:</div>
                      <div className="bg-gray-50 rounded-large p-6 flex items-center justify-center">
                        <div className="w-32 h-32 bg-gray-200 rounded-large flex items-center justify-center text-gray-400 text-xs">
                          QR Code
                        </div>
                      </div>
                    </div>
                  )}

                  {paymentMethod === 'card' && (
                    <div className="space-y-4">
                      <div>
                        <label className="text-sm font-medium text-gray-700 block mb-2">Card Number</label>
                        <input type="text" placeholder="1234 5678 9012 3456" className="w-full px-4 py-3 border-2 border-gray-200 rounded-small focus:border-blue-600 focus:outline-none text-sm" />
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className="text-sm font-medium text-gray-700 block mb-2">Expiry</label>
                          <input type="text" placeholder="MM/YY" className="w-full px-4 py-3 border-2 border-gray-200 rounded-small focus:border-blue-600 focus:outline-none text-sm" />
                        </div>
                        <div>
                          <label className="text-sm font-medium text-gray-700 block mb-2">CVV</label>
                          <input type="text" placeholder="***" className="w-full px-4 py-3 border-2 border-gray-200 rounded-small focus:border-blue-600 focus:outline-none text-sm" />
                        </div>
                      </div>
                    </div>
                  )}

                  {paymentMethod === 'netbanking' && (
                    <div>
                      <label className="text-sm font-medium text-gray-700 block mb-2">Select Bank</label>
                      <select className="w-full px-4 py-3 border-2 border-gray-200 rounded-small focus:border-blue-600 focus:outline-none text-sm">
                        <option>State Bank of India</option>
                        <option>HDFC Bank</option>
                        <option>ICICI Bank</option>
                        <option>Axis Bank</option>
                        <option>Kotak Mahindra Bank</option>
                      </select>
                    </div>
                  )}

                  <button
                    onClick={() => setStep('confirm')}
                    className="w-full mt-6 bg-green-600 text-white py-3.5 rounded-small font-semibold hover:bg-green-700 flex items-center justify-center gap-2"
                  >
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M2.166 4.999A11.954 11.954 0 0010 1.944 11.954 11.954 0 0017.834 5c.11.65.166 1.32.166 2.001 0 5.225-3.34 9.67-8 11.317C5.34 16.67 2 12.225 2 7c0-.682.057-1.35.166-2.001zm11.541 3.708a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                    Pay ₹499 Securely
                  </button>
                  <p className="text-xs text-center text-gray-500 mt-3">256-bit SSL encryption • Your data is safe</p>
                </div>
              )}
            </div>

            {/* Summary Card */}
            <div className="lg:col-span-1">
              <div className="bg-white rounded-large shadow-custom p-6 sticky top-24">
                <h3 className="font-heading text-lg font-bold text-gray-900 mb-4">Booking Summary</h3>
                <div className="flex items-center gap-3 mb-4 pb-4 border-b border-gray-100">
                  <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=60&h=60&fit=crop" alt="Mentor" className="w-14 h-14 rounded-full" />
                  <div>
                    <div className="font-semibold text-gray-900 text-sm">Rahul Sharma</div>
                    <div className="text-xs text-blue-600 font-semibold">JEE AIR 47 • IIT Bombay</div>
                    <div className="flex items-center gap-1 mt-1">
                      <svg className="w-3 h-3 text-yellow-400" fill="currentColor" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" /></svg>
                      <span className="text-xs font-semibold">4.9 (127)</span>
                    </div>
                  </div>
                </div>

                <div className="space-y-3 mb-4 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-600">📅 Date</span>
                    <span className="font-medium">Mon, Mar {selectedDate}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">🕐 Time</span>
                    <span className="font-medium">{selectedSlot}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">⏱ Duration</span>
                    <span className="font-medium">60 minutes</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">📚 Session</span>
                    <span className="font-medium">1:1 Session</span>
                  </div>
                </div>

                <div className="border-t border-gray-100 pt-4 space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Session Fee</span>
                    <span>₹499</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Platform Fee</span>
                    <span>₹0</span>
                  </div>
                  <div className="flex justify-between text-green-600">
                    <span>Trial Discount</span>
                    <span>-₹0</span>
                  </div>
                  <div className="flex justify-between font-bold text-gray-900 text-base pt-2 border-t border-gray-100">
                    <span>Total</span>
                    <span>₹499</span>
                  </div>
                </div>

                <div className="mt-4 bg-green-50 border border-green-200 rounded-small p-3 text-xs text-green-700">
                  ✅ 100% money-back guarantee if not satisfied
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
