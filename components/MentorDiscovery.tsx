'use client'
import { useState } from 'react'
import { Screen } from '@/app/page'
import Sidebar from './Sidebar'

interface Props {
  navigate: (s: Screen) => void
}

const mentors = [
  { name: 'Rahul Sharma', air: 'JEE AIR 47', college: 'IIT Bombay', subjects: ['Physics', 'Mathematics'], rating: 4.9, reviews: 127, sessions: 247, trust: 98, price: 499, available: true, tier: 'GOLD', img: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=200&fit=crop', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=60&h=60&fit=crop', desc: 'Expert in problem-solving speed and conceptual clarity. Helped 200+ students improve their scores.' },
  { name: 'Amit Kumar', air: 'JEE AIR 156', college: 'IIT Delhi', subjects: ['Mathematics', 'Chemistry'], rating: 4.8, reviews: 89, sessions: 156, trust: 95, price: 399, available: false, nextSlot: '4 PM Today', tier: 'SILVER', img: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=200&fit=crop', avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=60&h=60&fit=crop', desc: 'Specializes in advanced problem-solving techniques and time management strategies.' },
  { name: 'Priya Singh', air: 'JEE AIR 67', college: 'IIT Madras', subjects: ['Physics', 'Chemistry'], rating: 5.0, reviews: 142, sessions: 312, trust: 99, price: 549, available: true, tier: 'GOLD', img: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=200&fit=crop', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=60&h=60&fit=crop', desc: 'Physics expert with focus on concept building and application-based learning.' },
  { name: 'Vikram Patel', air: 'JEE AIR 91', college: 'IIT Kanpur', subjects: ['Mathematics'], rating: 4.8, reviews: 76, sessions: 198, trust: 97, price: 449, available: false, nextSlot: 'Tomorrow 10 AM', tier: 'SILVER', img: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=200&fit=crop', avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=60&h=60&fit=crop', desc: 'Masters in JEE Math with a special focus on calculus and coordinate geometry.' },
  { name: 'Kavita Nair', air: 'NEET AIR 89', college: 'AIIMS Delhi', subjects: ['Biology', 'Chemistry'], rating: 4.9, reviews: 104, sessions: 221, trust: 98, price: 499, available: true, tier: 'GOLD', img: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=200&fit=crop', avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=60&h=60&fit=crop', desc: 'NEET specialist with expertise in Biology and organic chemistry shortcuts.' },
  { name: 'Rohit Jain', air: 'JEE AIR 234', college: 'IIT Roorkee', subjects: ['Chemistry'], rating: 4.7, reviews: 63, sessions: 120, trust: 93, price: 349, available: true, tier: 'BRONZE', img: 'https://images.unsplash.com/photo-1463453091185-61582044d556?w=400&h=200&fit=crop', avatar: 'https://images.unsplash.com/photo-1463453091185-61582044d556?w=60&h=60&fit=crop', desc: 'Chemistry specialist focusing on reaction mechanisms and organic synthesis.' },
]

const tierBorder: Record<string, string> = {
  GOLD: 'border-yellow-400',
  SILVER: 'border-gray-400',
  BRONZE: 'border-amber-600',
}
const tierBadge: Record<string, string> = {
  GOLD: 'from-yellow-400 to-yellow-600',
  SILVER: 'from-gray-400 to-gray-600',
  BRONZE: 'from-amber-600 to-amber-800',
}

export default function MentorDiscovery({ navigate }: Props) {
  const [searchQuery, setSearchQuery] = useState('')
  const [activeRank, setActiveRank] = useState('All')
  const [activeSubject, setActiveSubject] = useState('All')

  const filtered = mentors.filter((m) => {
    const matchSearch = m.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      m.air.toLowerCase().includes(searchQuery.toLowerCase()) ||
      m.subjects.some(s => s.toLowerCase().includes(searchQuery.toLowerCase()))
    const matchSubject = activeSubject === 'All' || m.subjects.includes(activeSubject)
    return matchSearch && matchSubject
  })

  return (
    <div className="flex min-h-screen bg-gray-50">
      <Sidebar navigate={navigate} activeScreen="mentors" />

      <main className="flex-1 min-w-0">
        {/* Search & Filter Header */}
        <header className="bg-white border-b border-gray-200 px-4 sm:px-8 py-4 sticky top-0 z-30">
          <div className="flex items-center gap-3 pl-10 lg:pl-0">
            <div className="flex-1 relative">
              <svg className="w-5 h-5 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M8 4a4 4 0 100 8 4 4 0 000-8zM2 8a6 6 0 1110.89 3.476l4.817 4.817a1 1 0 01-1.414 1.414l-4.816-4.816A6 6 0 012 8z" clipRule="evenodd" />
              </svg>
              <input
                type="text"
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                placeholder="Search mentors by name, rank, subject..."
                className="w-full pl-10 pr-4 py-2.5 border-2 border-gray-200 rounded-small focus:border-blue-600 focus:outline-none text-sm"
              />
            </div>
            <select className="border-2 border-gray-200 rounded-small px-3 py-2.5 text-sm focus:border-blue-600 focus:outline-none">
              <option>Highest Rated</option>
              <option>Lowest Price</option>
              <option>Most Sessions</option>
            </select>
          </div>

          {/* Filters */}
          <div className="mt-3 flex items-center gap-2 flex-wrap pl-10 lg:pl-0">
            <span className="text-xs text-gray-600 font-medium">Rank:</span>
            {['All', 'AIR 1-100', 'AIR 101-500', 'AIR 501-1000'].map(r => (
              <button
                key={r}
                onClick={() => setActiveRank(r)}
                className={`px-3 py-1 rounded-small text-xs font-semibold transition-colors ${
                  activeRank === r ? 'bg-blue-600 text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {r}
              </button>
            ))}
            <span className="text-xs text-gray-600 font-medium ml-2">Subject:</span>
            {['All', 'Physics', 'Chemistry', 'Mathematics', 'Biology'].map(s => (
              <button
                key={s}
                onClick={() => setActiveSubject(s)}
                className={`px-3 py-1 rounded-small text-xs font-semibold transition-colors ${
                  activeSubject === s ? 'bg-blue-600 text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {s}
              </button>
            ))}
          </div>
        </header>

        {/* Mentor Grid */}
        <div className="p-4 sm:p-6 lg:p-8">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="font-heading text-xl font-bold text-gray-900">{filtered.length} Mentors Found</h2>
              <p className="text-sm text-gray-600">Showing verified rankers matching your criteria</p>
            </div>
          </div>

          <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6">
            {filtered.map((mentor) => (
              <div
                key={mentor.name}
                className={`bg-white rounded-large shadow-custom hover:shadow-custom-hover transition-all cursor-pointer border-2 ${tierBorder[mentor.tier]}`}
                onClick={() => navigate('mentor-profile')}
              >
                <div className="relative">
                  <div className={`absolute top-3 left-3 bg-gradient-to-r ${tierBadge[mentor.tier]} text-white px-2 py-1 rounded-small text-xs font-bold flex items-center gap-1 z-10`}>
                    ⭐ {mentor.tier}
                  </div>
                  <div className={`absolute top-3 right-3 text-white px-2 py-1 rounded-small text-xs font-semibold flex items-center gap-1 z-10 ${mentor.available ? 'bg-green-500' : 'bg-yellow-500'}`}>
                    <div className="w-1.5 h-1.5 bg-white rounded-full" />
                    {mentor.available ? 'Available Now' : mentor.nextSlot}
                  </div>
                  <img src={mentor.img} alt={mentor.name} className="w-full h-44 object-cover rounded-t-large" />
                </div>

                <div className="p-5">
                  <div className="flex items-center gap-3 mb-3">
                    <img src={mentor.avatar} alt={mentor.name} className={`w-14 h-14 rounded-full border-2 ${tierBorder[mentor.tier]}`} />
                    <div>
                      <div className="flex items-center gap-1">
                        <h3 className="font-heading font-bold text-gray-900 text-sm">{mentor.name}</h3>
                        <svg className="w-4 h-4 text-blue-600" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                        </svg>
                      </div>
                      <div className="text-xs text-yellow-600 font-bold">{mentor.air} • {mentor.college}</div>
                    </div>
                  </div>

                  <div className="flex items-center gap-1 flex-wrap mb-3">
                    {mentor.subjects.map(s => (
                      <span key={s} className="bg-blue-50 text-blue-700 px-2 py-0.5 rounded text-xs font-semibold">{s}</span>
                    ))}
                  </div>

                  <p className="text-xs text-gray-600 mb-3 line-clamp-2">{mentor.desc}</p>

                  <div className="flex items-center justify-between mb-3 text-xs">
                    <div className="flex items-center gap-1">
                      <svg className="w-3 h-3 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                      <span className="font-bold text-gray-900">{mentor.rating}</span>
                      <span className="text-gray-500">({mentor.reviews})</span>
                    </div>
                    <span className="text-gray-600">{mentor.sessions} sessions</span>
                  </div>

                  <div className="flex items-center gap-2 mb-4">
                    <div className="bg-green-50 text-green-700 px-2 py-0.5 rounded text-xs font-semibold">
                      {mentor.trust}% Trust Score
                    </div>
                  </div>

                  <div className="border-t border-gray-100 pt-4 flex items-center justify-between">
                    <div>
                      <div className="text-xs text-gray-500">Starting from</div>
                      <div className="font-heading text-lg font-bold text-gray-900">₹{mentor.price}<span className="text-xs text-gray-500 font-normal">/session</span></div>
                    </div>
                    <button
                      onClick={(e) => { e.stopPropagation(); navigate('booking') }}
                      className="bg-blue-600 text-white px-4 py-2 rounded-small font-semibold hover:bg-blue-700 text-xs"
                    >
                      Book Now
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  )
}
