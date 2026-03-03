'use client'
import { useState } from 'react'
import { Screen } from '@/app/page'

interface Props {
  navigate: (s: Screen) => void
}

export default function OnboardingPage({ navigate }: Props) {
  const [exam, setExam] = useState<'jee' | 'neet'>('jee')
  const [year, setYear] = useState('2025')
  const [subjects, setSubjects] = useState<string[]>(['Physics'])
  const [goals, setGoals] = useState<string[]>(['Top 1000 rank'])

  const toggleSubject = (s: string) => {
    setSubjects(prev => prev.includes(s) ? prev.filter(x => x !== s) : [...prev, s])
  }
  const toggleGoal = (g: string) => {
    setGoals(prev => prev.includes(g) ? prev.filter(x => x !== g) : prev.length < 3 ? [...prev, g] : prev)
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
            <button onClick={() => navigate('landing')} className="text-gray-600 hover:text-blue-600 font-medium text-sm">Back to Home</button>
          </div>
        </div>
      </nav>

      {/* Progress */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 sm:gap-4">
              {[
                { num: 1, label: 'Sign Up', done: true },
                { num: 2, label: 'Profile', active: true },
                { num: 3, label: 'Explore', active: false },
              ].map((step, i) => (
                <div key={step.num} className="flex items-center gap-2 sm:gap-3">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold ${
                    step.done ? 'bg-green-500 text-white' : (step as any).active ? 'bg-blue-600 text-white' : 'bg-gray-200 text-gray-500'
                  }`}>
                    {step.done ? '✓' : step.num}
                  </div>
                  <span className={`text-sm font-medium hidden sm:block ${(step as any).active ? 'text-blue-600' : step.done ? 'text-gray-500' : 'text-gray-400'}`}>
                    {step.label}
                  </span>
                  {i < 2 && <div className={`w-8 sm:w-12 h-0.5 ${step.done ? 'bg-blue-600' : 'bg-gray-300'}`} />}
                </div>
              ))}
            </div>
            <span className="text-sm text-gray-500">Step 2 of 3</span>
          </div>
        </div>
      </div>

      {/* Onboarding Form */}
      <div className="py-12 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-8">
            <h1 className="font-heading text-3xl sm:text-4xl font-bold text-gray-900 mb-3">Let's Personalize Your Experience</h1>
            <p className="text-lg text-gray-600">Answer a few questions to help us match you with the perfect mentors</p>
          </div>

          <div className="bg-white rounded-large shadow-custom p-6 sm:p-8 mb-8">
            {/* Step 1: Exam Type */}
            <div className="mb-10">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-semibold">1</div>
                <div>
                  <h2 className="font-heading text-xl font-semibold text-gray-900">Which exam are you preparing for?</h2>
                  <p className="text-sm text-gray-600">Select your target exam</p>
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-4 ml-0 sm:ml-13">
                {[
                  { id: 'jee', title: 'JEE (Main + Advanced)', desc: 'For engineering aspirants targeting IITs & NITs', emoji: '🎓' },
                  { id: 'neet', title: 'NEET', desc: 'For medical aspirants targeting AIIMS & top colleges', emoji: '🏥' },
                ].map((e) => (
                  <button
                    key={e.id}
                    onClick={() => setExam(e.id as 'jee' | 'neet')}
                    className={`border-2 rounded-large p-6 text-left transition-all ${
                      exam === e.id
                        ? 'border-blue-600 bg-blue-50'
                        : 'border-gray-300 bg-white hover:border-blue-400 hover:bg-blue-50'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-3">
                      <div className="text-3xl">{e.emoji}</div>
                      <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${
                        exam === e.id ? 'border-blue-600 bg-blue-600' : 'border-gray-300'
                      }`}>
                        {exam === e.id && <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" /></svg>}
                      </div>
                    </div>
                    <h3 className="font-heading text-lg font-semibold text-gray-900 mb-1">{e.title}</h3>
                    <p className="text-sm text-gray-600">{e.desc}</p>
                  </button>
                ))}
              </div>
            </div>

            {/* Step 2: Target Year */}
            <div className="mb-10">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-semibold">2</div>
                <div>
                  <h2 className="font-heading text-xl font-semibold text-gray-900">When is your exam?</h2>
                  <p className="text-sm text-gray-600">Select your target year</p>
                </div>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {['2024', '2025', '2026', '2027'].map((y) => (
                  <button
                    key={y}
                    onClick={() => setYear(y)}
                    className={`border-2 rounded-small px-4 py-3 font-semibold transition-colors ${
                      year === y ? 'border-blue-600 bg-blue-50 text-blue-600' : 'border-gray-300 bg-white text-gray-700 hover:border-blue-400'
                    }`}
                  >
                    {y}
                  </button>
                ))}
              </div>
            </div>

            {/* Step 3: Weak Subjects */}
            <div className="mb-10">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-semibold">3</div>
                <div>
                  <h2 className="font-heading text-xl font-semibold text-gray-900">Which subjects need improvement?</h2>
                  <p className="text-sm text-gray-600">Select all that apply</p>
                </div>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {['Physics', 'Chemistry', 'Mathematics', 'Biology', 'Organic Chem', 'Calculus'].map((s) => (
                  <button
                    key={s}
                    onClick={() => toggleSubject(s)}
                    className={`border-2 rounded-small px-4 py-3 font-semibold flex items-center justify-between transition-colors ${
                      subjects.includes(s) ? 'border-blue-600 bg-blue-50 text-blue-600' : 'border-gray-300 bg-white text-gray-700 hover:border-blue-400'
                    }`}
                  >
                    <span className="text-sm">{s}</span>
                    {subjects.includes(s) && (
                      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                    )}
                  </button>
                ))}
              </div>
            </div>

            {/* Step 4: Goals */}
            <div className="mb-8">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-semibold">4</div>
                <div>
                  <h2 className="font-heading text-xl font-semibold text-gray-900">What are your primary goals?</h2>
                  <p className="text-sm text-gray-600">Select up to 3 goals</p>
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-3">
                {[
                  { id: 'Top 1000 rank', label: 'Top 1000 rank', desc: 'Crack JEE/NEET with a top rank', emoji: '🏆' },
                  { id: 'Concept clarity', label: 'Concept clarity', desc: 'Build strong fundamentals', emoji: '💡' },
                  { id: 'Problem solving speed', label: 'Problem solving', desc: 'Solve faster & more accurately', emoji: '⚡' },
                  { id: 'Mock test strategies', label: 'Mock test strategy', desc: 'Ace practice tests effectively', emoji: '📝' },
                  { id: 'Time management', label: 'Time management', desc: 'Optimize your study schedule', emoji: '⏰' },
                  { id: 'Revision techniques', label: 'Revision techniques', desc: 'Retain information better', emoji: '🔄' },
                ].map((g) => (
                  <button
                    key={g.id}
                    onClick={() => toggleGoal(g.id)}
                    className={`border-2 rounded-large p-4 text-left transition-all ${
                      goals.includes(g.id) ? 'border-blue-600 bg-blue-50' : 'border-gray-200 bg-white hover:border-blue-400'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <span className="text-2xl">{g.emoji}</span>
                      <div>
                        <div className="font-semibold text-gray-900 text-sm">{g.label}</div>
                        <div className="text-xs text-gray-600">{g.desc}</div>
                      </div>
                      {goals.includes(g.id) && (
                        <div className="ml-auto w-5 h-5 bg-blue-600 rounded-full flex items-center justify-center flex-shrink-0">
                          <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                          </svg>
                        </div>
                      )}
                    </div>
                  </button>
                ))}
              </div>
            </div>

            <button
              onClick={() => navigate('dashboard')}
              className="w-full bg-blue-600 text-white px-8 py-4 rounded-small font-semibold text-lg hover:bg-blue-700 transition-colors shadow-custom"
            >
              Find My Perfect Mentors →
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
