'use client'
import { useState } from 'react'
import { Screen } from '@/app/page'
import Sidebar from './Sidebar'

interface Props {
  navigate: (s: Screen) => void
}

export default function PostSessionReview({ navigate }: Props) {
  const [rating, setRating] = useState(5)
  const [hoverRating, setHoverRating] = useState(0)
  const [feedback, setFeedback] = useState('')
  const [tags, setTags] = useState<string[]>(['Clear Explanation'])
  const [submitted, setSubmitted] = useState(false)

  const feedbackTags = ['Clear Explanation', 'Very Helpful', 'Great Examples', 'Patient Teacher', 'Well Prepared', 'Engaging Style', 'On Time', 'Needs Improvement']

  const toggleTag = (tag: string) => {
    setTags(prev => prev.includes(tag) ? prev.filter(t => t !== tag) : [...prev, tag])
  }

  if (submitted) {
    return (
      <div className="flex min-h-screen bg-gray-50">
        <Sidebar navigate={navigate} activeScreen="post-review" />
        <main className="flex-1 flex items-center justify-center p-8">
          <div className="bg-white rounded-large shadow-custom p-8 max-w-md w-full text-center">
            <div className="text-5xl mb-4">🎉</div>
            <h2 className="font-heading text-2xl font-bold text-gray-900 mb-2">Thanks for your feedback!</h2>
            <p className="text-gray-600 mb-6">Your review helps other students find great mentors.</p>
            <div className="flex flex-col gap-3">
              <button onClick={() => navigate('dashboard')} className="bg-blue-600 text-white py-3 rounded-small font-semibold hover:bg-blue-700">
                Back to Dashboard
              </button>
              <button onClick={() => navigate('mentors')} className="text-blue-600 font-medium text-sm">
                Book Another Session
              </button>
            </div>
          </div>
        </main>
      </div>
    )
  }

  return (
    <div className="flex min-h-screen bg-gray-50">
      <Sidebar navigate={navigate} activeScreen="post-review" />

      <main className="flex-1 min-w-0">
        <header className="bg-white border-b border-gray-200 px-4 sm:px-8 py-4 sticky top-0 z-30">
          <div className="pl-10 lg:pl-0">
            <h1 className="font-heading text-xl font-bold text-gray-900">Session Complete 🎯</h1>
            <p className="text-sm text-gray-600">Great session! Share your experience with the community.</p>
          </div>
        </header>

        <div className="p-4 sm:p-6 lg:p-8">
          <div className="max-w-4xl mx-auto grid lg:grid-cols-3 gap-6">
            {/* Review Form */}
            <div className="lg:col-span-2 space-y-6">
              {/* Session Summary */}
              <div className="bg-white rounded-large shadow-custom p-6">
                <h2 className="font-heading text-lg font-bold text-gray-900 mb-4">Session Summary</h2>
                <div className="flex items-center gap-4 mb-4">
                  <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=60&h=60&fit=crop" alt="Mentor" className="w-14 h-14 rounded-full" />
                  <div>
                    <div className="font-heading font-bold text-gray-900">Rahul Sharma</div>
                    <div className="text-sm text-blue-600 font-semibold">JEE AIR 47 • Physics Session</div>
                    <div className="text-xs text-gray-500 mt-1">Today, 4:00 PM – 5:00 PM • 60 minutes</div>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-4 text-center">
                  {[
                    { label: 'Duration', value: '58 min' },
                    { label: 'Topics Covered', value: '3' },
                    { label: 'Notes Saved', value: '12' },
                  ].map(s => (
                    <div key={s.label} className="bg-gray-50 rounded-large py-3">
                      <div className="font-heading text-lg font-bold text-gray-900">{s.value}</div>
                      <div className="text-xs text-gray-600">{s.label}</div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Rating */}
              <div className="bg-white rounded-large shadow-custom p-6">
                <h2 className="font-heading text-lg font-bold text-gray-900 mb-6">Rate Your Session</h2>
                
                <div className="text-center mb-6">
                  <div className="flex items-center justify-center gap-2 mb-3">
                    {[1, 2, 3, 4, 5].map(star => (
                      <button
                        key={star}
                        onMouseEnter={() => setHoverRating(star)}
                        onMouseLeave={() => setHoverRating(0)}
                        onClick={() => setRating(star)}
                        className="transition-transform hover:scale-110"
                      >
                        <svg className={`w-10 h-10 ${star <= (hoverRating || rating) ? 'text-yellow-400' : 'text-gray-200'}`} fill="currentColor" viewBox="0 0 20 20">
                          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                        </svg>
                      </button>
                    ))}
                  </div>
                  <div className="text-lg font-semibold text-gray-900">
                    {rating === 5 ? 'Excellent!' : rating === 4 ? 'Very Good' : rating === 3 ? 'Good' : rating === 2 ? 'Fair' : 'Poor'}
                  </div>
                </div>

                {/* Quick Tags */}
                <div className="mb-4">
                  <div className="text-sm font-medium text-gray-700 mb-3">What made this session great?</div>
                  <div className="flex flex-wrap gap-2">
                    {feedbackTags.map(tag => (
                      <button
                        key={tag}
                        onClick={() => toggleTag(tag)}
                        className={`px-3 py-1.5 rounded-small text-xs font-semibold border-2 transition-colors ${
                          tags.includes(tag) ? 'border-blue-600 bg-blue-50 text-blue-600' : 'border-gray-200 text-gray-600 hover:border-gray-300'
                        }`}
                      >
                        {tag}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Written Feedback */}
                <div>
                  <label className="text-sm font-medium text-gray-700 block mb-2">Written Review (optional)</label>
                  <textarea
                    value={feedback}
                    onChange={e => setFeedback(e.target.value)}
                    placeholder="Share your experience to help other students..."
                    className="w-full border-2 border-gray-200 rounded-small px-4 py-3 text-sm focus:border-blue-600 focus:outline-none resize-none"
                    rows={4}
                  />
                </div>

                <button
                  onClick={() => setSubmitted(true)}
                  className="w-full mt-4 bg-blue-600 text-white py-3 rounded-small font-semibold hover:bg-blue-700"
                >
                  Submit Review
                </button>
              </div>

              {/* AI Session Notes */}
              <div className="bg-white rounded-large shadow-custom p-6">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="font-heading text-lg font-bold text-gray-900">AI Session Notes</h2>
                  <button className="text-sm text-blue-600 font-medium border border-blue-600 px-3 py-1 rounded-small hover:bg-blue-50">
                    Download PDF
                  </button>
                </div>
                <div className="bg-blue-50 border border-blue-200 rounded-large p-4 mb-4">
                  <div className="text-xs text-blue-600 font-semibold mb-2">🤖 AI Generated — Wave Optics Session</div>
                  <div className="space-y-2 text-sm text-gray-700">
                    <div className="flex gap-2"><span>•</span><span>Path difference = dsinθ ≈ dθ for small angles</span></div>
                    <div className="flex gap-2"><span>•</span><span>Constructive interference: Δ = nλ (n = 0, ±1, ±2...)</span></div>
                    <div className="flex gap-2"><span>•</span><span>Destructive interference: Δ = (2n+1)λ/2</span></div>
                    <div className="flex gap-2"><span>•</span><span>Fringe width β = λD/d — memorize this formula!</span></div>
                    <div className="flex gap-2"><span>•</span><span>Intensity pattern: I = 4I₀cos²(δ/2)</span></div>
                  </div>
                </div>
                <div className="text-xs text-gray-500">These notes were auto-generated from your session. Review and edit as needed.</div>
              </div>
            </div>

            {/* Sidebar Actions */}
            <div className="space-y-4">
              {/* Progress Update */}
              <div className="bg-white rounded-large shadow-custom p-6">
                <h3 className="font-heading font-bold text-gray-900 mb-4">Your Progress</h3>
                <div className="space-y-3">
                  {[
                    { subject: 'Physics', before: 73, after: 81 },
                    { subject: 'Wave Optics', before: 60, after: 78 },
                  ].map(p => (
                    <div key={p.subject}>
                      <div className="flex justify-between text-xs mb-1">
                        <span className="text-gray-600">{p.subject}</span>
                        <span className="text-green-600 font-semibold">+{p.after - p.before}%</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="flex-1 h-2 bg-gray-200 rounded-full">
                          <div className="bg-blue-600 h-2 rounded-full transition-all" style={{ width: `${p.after}%` }} />
                        </div>
                        <span className="text-xs font-semibold text-gray-900">{p.after}%</span>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="mt-4 pt-4 border-t border-gray-100 text-center">
                  <div className="font-heading text-2xl font-bold text-gray-900">13</div>
                  <div className="text-xs text-gray-600">Day streak maintained 🔥</div>
                </div>
              </div>

              {/* Next Steps */}
              <div className="bg-white rounded-large shadow-custom p-6">
                <h3 className="font-heading font-bold text-gray-900 mb-4">Recommended Next Steps</h3>
                <div className="space-y-3">
                  <button
                    onClick={() => navigate('booking')}
                    className="w-full bg-blue-600 text-white py-2.5 rounded-small text-sm font-semibold hover:bg-blue-700"
                  >
                    📅 Book Next Session
                  </button>
                  <button
                    onClick={() => navigate('notes')}
                    className="w-full border-2 border-gray-200 text-gray-700 py-2.5 rounded-small text-sm font-semibold hover:border-blue-400"
                  >
                    📚 Browse Related Notes
                  </button>
                  <button className="w-full border-2 border-gray-200 text-gray-700 py-2.5 rounded-small text-sm font-semibold hover:border-blue-400">
                    🧪 Take Practice Test
                  </button>
                </div>
              </div>

              {/* Homework */}
              <div className="bg-white rounded-large shadow-custom p-6">
                <h3 className="font-heading font-bold text-gray-900 mb-3">Homework from Mentor</h3>
                <div className="space-y-2">
                  {[
                    'Solve 10 problems on path difference',
                    'Revise Huygens Principle',
                    'Attempt JEE 2019 Wave Optics set',
                  ].map((hw, i) => (
                    <div key={i} className="flex items-start gap-2">
                      <input type="checkbox" className="mt-0.5 w-4 h-4 text-blue-600 rounded" />
                      <span className="text-sm text-gray-700">{hw}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
