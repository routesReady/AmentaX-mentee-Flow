'use client'
import { useState } from 'react'
import { Screen } from '@/app/page'
import Sidebar from './Sidebar'

interface Props {
  navigate: (s: Screen) => void
}

const StarIcon = () => (
  <svg className="w-4 h-4 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
  </svg>
)

export default function MentorProfile({ navigate }: Props) {
  const [activeTab, setActiveTab] = useState('about')

  return (
    <div className="flex min-h-screen bg-gray-50">
      <Sidebar navigate={navigate} activeScreen="mentors" />

      <main className="flex-1 min-w-0">
        {/* Back button */}
        <header className="bg-white border-b border-gray-200 px-4 sm:px-8 py-4 sticky top-0 z-30">
          <div className="flex items-center gap-3 pl-10 lg:pl-0">
            <button
              onClick={() => navigate('mentors')}
              className="flex items-center gap-2 text-gray-600 hover:text-blue-600 transition-colors text-sm"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M9.707 16.707a1 1 0 01-1.414 0l-6-6a1 1 0 010-1.414l6-6a1 1 0 011.414 1.414L5.414 9H17a1 1 0 110 2H5.414l4.293 4.293a1 1 0 010 1.414z" clipRule="evenodd" />
              </svg>
              Back to Mentors
            </button>
          </div>
        </header>

        <div className="p-4 sm:p-6 lg:p-8">
          <div className="max-w-4xl mx-auto">
            {/* Hero Section */}
            <div className="bg-white rounded-large shadow-custom overflow-hidden mb-6">
              <div className="relative">
                <img
                  src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=1200&h=300&fit=crop"
                  alt="Cover"
                  className="w-full h-40 sm:h-56 object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/60" />
                <div className="absolute bottom-4 left-6 flex items-end gap-4">
                  <div className="relative">
                    <img
                      src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop"
                      alt="Mentor"
                      className="w-20 h-20 rounded-full border-4 border-white shadow-lg"
                    />
                    <div className="absolute bottom-1 right-1 w-4 h-4 bg-green-500 rounded-full border-2 border-white" />
                  </div>
                  <div className="text-white pb-1">
                    <div className="flex items-center gap-2">
                      <h1 className="font-heading text-xl sm:text-2xl font-bold">Rahul Sharma</h1>
                      <svg className="w-5 h-5 text-blue-400" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                      </svg>
                    </div>
                    <div className="text-yellow-400 font-bold text-sm">JEE AIR 47 • IIT Bombay CSE</div>
                  </div>
                </div>
              </div>

              {/* Stats Row */}
              <div className="p-6">
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div className="flex flex-wrap items-center gap-4 sm:gap-8">
                    <div className="text-center">
                      <div className="font-heading text-2xl font-bold text-gray-900">4.9</div>
                      <div className="flex items-center gap-0.5 justify-center">
                        {[...Array(5)].map((_, i) => <StarIcon key={i} />)}
                      </div>
                      <div className="text-xs text-gray-500 mt-1">127 reviews</div>
                    </div>
                    <div className="text-center">
                      <div className="font-heading text-2xl font-bold text-gray-900">247</div>
                      <div className="text-xs text-gray-500">Sessions</div>
                    </div>
                    <div className="text-center">
                      <div className="font-heading text-2xl font-bold text-gray-900">98%</div>
                      <div className="text-xs text-gray-500">Trust Score</div>
                    </div>
                    <div className="text-center">
                      <div className="font-heading text-2xl font-bold text-gray-900">200+</div>
                      <div className="text-xs text-gray-500">Students</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <button className="border-2 border-gray-300 text-gray-700 px-4 py-2 rounded-small font-semibold hover:border-blue-600 hover:text-blue-600 text-sm">
                      Message
                    </button>
                    <button
                      onClick={() => navigate('booking')}
                      className="bg-blue-600 text-white px-6 py-2 rounded-small font-semibold hover:bg-blue-700 text-sm"
                    >
                      Book Session — ₹499
                    </button>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2 mt-4">
                  {['Physics', 'Mathematics', 'JEE Advanced', 'Problem Solving', 'Optics', 'Calculus'].map(tag => (
                    <span key={tag} className="bg-blue-50 text-blue-700 px-3 py-1 rounded-full text-xs font-medium">{tag}</span>
                  ))}
                </div>
              </div>
            </div>

            {/* Tabs */}
            <div className="bg-white rounded-large shadow-custom mb-6">
              <div className="border-b border-gray-200">
                <div className="flex gap-0 overflow-x-auto">
                  {['about', 'availability', 'reviews', 'notes'].map(tab => (
                    <button
                      key={tab}
                      onClick={() => setActiveTab(tab)}
                      className={`px-5 py-4 text-sm font-semibold capitalize border-b-2 whitespace-nowrap transition-colors ${
                        activeTab === tab ? 'border-blue-600 text-blue-600' : 'border-transparent text-gray-600 hover:text-gray-900'
                      }`}
                    >
                      {tab === 'notes' ? 'Study Notes' : tab.charAt(0).toUpperCase() + tab.slice(1)}
                    </button>
                  ))}
                </div>
              </div>

              <div className="p-6">
                {activeTab === 'about' && (
                  <div>
                    <h2 className="font-heading text-xl font-bold text-gray-900 mb-4">About Rahul</h2>
                    <p className="text-gray-700 leading-relaxed mb-6">
                      I'm Rahul Sharma, a JEE Advanced 2021 topper with AIR 47. Currently in my 3rd year of Computer Science Engineering at IIT Bombay. I've been mentoring JEE aspirants for the past 2 years and have helped over 200 students improve their ranks significantly.
                    </p>
                    <p className="text-gray-700 leading-relaxed mb-6">
                      My teaching approach focuses on building strong conceptual foundations and developing problem-solving intuition. I believe in teaching 'why' before 'how', which makes it easier to tackle unseen problems in the exam.
                    </p>

                    <div className="grid sm:grid-cols-2 gap-6">
                      <div>
                        <h3 className="font-heading font-semibold text-gray-900 mb-3">Expertise</h3>
                        <div className="space-y-2">
                          {[
                            { skill: 'Physics (Mechanics & Optics)', level: 98 },
                            { skill: 'Mathematics (Calculus)', level: 95 },
                            { skill: 'JEE Problem Solving', level: 97 },
                          ].map(s => (
                            <div key={s.skill}>
                              <div className="flex justify-between text-xs mb-1">
                                <span className="text-gray-600">{s.skill}</span>
                                <span className="text-gray-900 font-semibold">{s.level}%</span>
                              </div>
                              <div className="w-full bg-gray-200 rounded-full h-2">
                                <div className="bg-blue-600 h-2 rounded-full" style={{ width: `${s.level}%` }} />
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div>
                        <h3 className="font-heading font-semibold text-gray-900 mb-3">Session Formats</h3>
                        <div className="space-y-3">
                          {[
                            { title: '1:1 Session', desc: '60 min video call', price: '₹499' },
                            { title: 'Doubt Clearing', desc: '30 min focused Q&A', price: '₹249' },
                            { title: 'Mock Test Review', desc: '90 min analysis', price: '₹699' },
                          ].map(f => (
                            <div key={f.title} className="flex items-center justify-between bg-gray-50 rounded-small p-3">
                              <div>
                                <div className="font-semibold text-gray-900 text-sm">{f.title}</div>
                                <div className="text-xs text-gray-600">{f.desc}</div>
                              </div>
                              <div className="text-blue-600 font-bold text-sm">{f.price}</div>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {activeTab === 'availability' && (
                  <div>
                    <h2 className="font-heading text-xl font-bold text-gray-900 mb-4">Book a Session</h2>
                    <div className="grid grid-cols-7 gap-2 mb-6">
                      {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((day, i) => (
                        <div key={day} className="text-center">
                          <div className="text-xs text-gray-500 mb-2">{day}</div>
                          <button className={`w-full py-2 rounded-small text-sm font-semibold ${
                            i === 0 || i === 4 ? 'bg-blue-600 text-white' :
                            i === 6 ? 'bg-gray-100 text-gray-400 cursor-not-allowed' :
                            'bg-gray-100 text-gray-700 hover:bg-blue-50 hover:text-blue-600'
                          }`}>
                            {i + 3}
                          </button>
                        </div>
                      ))}
                    </div>
                    <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
                      {['9:00 AM', '10:00 AM', '11:00 AM', '2:00 PM', '3:00 PM', '4:00 PM', '5:00 PM', '6:00 PM'].map((slot, i) => (
                        <button
                          key={slot}
                          className={`py-2.5 rounded-small text-sm font-semibold border-2 transition-colors ${
                            i === 1 || i === 5 ? 'border-blue-600 bg-blue-50 text-blue-600' :
                            i === 3 || i === 7 ? 'border-gray-200 bg-gray-100 text-gray-400 cursor-not-allowed' :
                            'border-gray-200 text-gray-700 hover:border-blue-400'
                          }`}
                        >
                          {slot}
                        </button>
                      ))}
                    </div>
                    <button
                      onClick={() => navigate('booking')}
                      className="w-full mt-6 bg-blue-600 text-white py-3 rounded-small font-semibold hover:bg-blue-700"
                    >
                      Confirm Booking
                    </button>
                  </div>
                )}

                {activeTab === 'reviews' && (
                  <div>
                    <div className="flex items-center gap-6 mb-8">
                      <div className="text-center">
                        <div className="font-heading text-5xl font-bold text-gray-900">4.9</div>
                        <div className="flex items-center gap-0.5 justify-center my-2">
                          {[...Array(5)].map((_, i) => <StarIcon key={i} />)}
                        </div>
                        <div className="text-sm text-gray-600">127 reviews</div>
                      </div>
                      <div className="flex-1 space-y-2">
                        {[5, 4, 3, 2, 1].map(star => (
                          <div key={star} className="flex items-center gap-2">
                            <span className="text-xs text-gray-600 w-4">{star}</span>
                            <StarIcon />
                            <div className="flex-1 h-2 bg-gray-200 rounded-full">
                              <div className="bg-yellow-400 h-2 rounded-full" style={{ width: star === 5 ? '80%' : star === 4 ? '15%' : '5%' }} />
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="space-y-4">
                      {[
                        { name: 'Arjun Mehta', rank: 'JEE 2023', rating: 5, text: 'Rahul sir is absolutely amazing! His way of explaining Physics concepts is unmatched. I improved my score from 65 to 92 in 3 months!', img: 'https://images.unsplash.com/photo-1463453091185-61582044d556?w=40&h=40&fit=crop' },
                        { name: 'Sneha Reddy', rank: 'JEE 2023', rating: 5, text: 'Best mentor on this platform. Very patient, explains complex topics in simple ways. Highly recommend for Physics.', img: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=40&h=40&fit=crop' },
                        { name: 'Rohan Verma', rank: 'JEE 2024', rating: 4, text: "Great mentor. Helped me understand Optics thoroughly. Wish he had more availability slots.", img: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=40&h=40&fit=crop' },
                      ].map((review) => (
                        <div key={review.name} className="border border-gray-200 rounded-large p-4">
                          <div className="flex items-start gap-3 mb-3">
                            <img src={review.img} alt={review.name} className="w-10 h-10 rounded-full flex-shrink-0" />
                            <div>
                              <div className="font-semibold text-gray-900 text-sm">{review.name}</div>
                              <div className="text-xs text-gray-500">{review.rank}</div>
                              <div className="flex items-center gap-0.5 mt-1">
                                {[...Array(review.rating)].map((_, i) => <StarIcon key={i} />)}
                              </div>
                            </div>
                          </div>
                          <p className="text-sm text-gray-700">{review.text}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {activeTab === 'notes' && (
                  <div>
                    <h2 className="font-heading text-xl font-bold text-gray-900 mb-4">Study Notes by Rahul</h2>
                    <div className="grid sm:grid-cols-2 gap-4">
                      {[
                        { title: 'Physics — Wave Optics Complete Notes', pages: 24, price: 49, downloads: 1240 },
                        { title: 'Mathematics — Calculus Formula Sheet', pages: 8, price: 29, downloads: 892 },
                        { title: 'JEE Physics 10-Year PYQ Analysis', pages: 40, price: 79, downloads: 2100 },
                        { title: 'Mechanics — Rotational Motion Notes', pages: 18, price: 39, downloads: 756 },
                      ].map(note => (
                        <div key={note.title} className="border border-gray-200 rounded-large p-4 hover:shadow-custom transition-shadow">
                          <div className="flex items-start gap-3 mb-3">
                            <div className="w-10 h-10 bg-blue-100 rounded-small flex items-center justify-center text-lg flex-shrink-0">📄</div>
                            <div>
                              <h4 className="font-semibold text-gray-900 text-sm">{note.title}</h4>
                              <div className="text-xs text-gray-500 mt-1">{note.pages} pages • {note.downloads} downloads</div>
                            </div>
                          </div>
                          <div className="flex items-center justify-between">
                            <div className="font-bold text-blue-600">₹{note.price}</div>
                            <button onClick={() => navigate('notes')} className="text-xs text-blue-600 border border-blue-600 px-3 py-1 rounded-small hover:bg-blue-50">
                              Buy Notes
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
