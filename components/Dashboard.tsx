'use client'
import { Screen } from '@/app/page'
import Sidebar from './Sidebar'

interface Props {
  navigate: (s: Screen) => void
}

export default function Dashboard({ navigate }: Props) {
  return (
    <div className="flex min-h-screen bg-gray-50">
      <Sidebar navigate={navigate} activeScreen="dashboard" />

      <main className="flex-1 min-w-0">
        {/* Header */}
        <header className="bg-white border-b border-gray-200 px-4 sm:px-8 py-4 sticky top-0 z-30">
          <div className="flex items-center justify-between">
            <div className="pl-10 lg:pl-0">
              <h1 className="font-heading text-xl sm:text-2xl font-bold text-gray-900">Welcome back, Sneha! 👋</h1>
              <p className="text-xs sm:text-sm text-gray-600 hidden sm:block">Keep up the great work. You're on track to achieve your goals!</p>
            </div>
            <div className="flex items-center gap-2 sm:gap-4">
              <button className="relative p-2 text-gray-400 hover:text-gray-600">
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M10 2a6 6 0 00-6 6v3.586l-.707.707A1 1 0 004 14h12a1 1 0 00.707-1.707L16 11.586V8a6 6 0 00-6-6zM10 18a3 3 0 01-3-3h6a3 3 0 01-3 3z" />
                </svg>
                <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full" />
              </button>
              <button
                onClick={() => navigate('booking')}
                className="bg-blue-600 text-white px-3 sm:px-4 py-2 rounded-small font-semibold hover:bg-blue-700 text-xs sm:text-sm"
              >
                Book Session
              </button>
            </div>
          </div>
        </header>

        <div className="p-4 sm:p-6 lg:p-8">
          {/* Stats Cards */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            <div className="bg-gradient-to-br from-orange-500 to-red-500 rounded-large p-5 text-white shadow-custom col-span-2 sm:col-span-1">
              <div className="flex items-center justify-between mb-3">
                <div>
                  <div className="text-xs font-medium opacity-90">Study Streak</div>
                  <div className="font-heading text-3xl font-bold mt-1">12</div>
                </div>
                <div className="w-12 h-12 bg-white bg-opacity-20 rounded-full flex items-center justify-center text-2xl">🔥</div>
              </div>
              <div className="text-xs opacity-90">Days in a row! Keep it up!</div>
            </div>

            {[
              { label: 'Study Hours', value: '24.5', sub: '+3.2 hrs this week', color: 'blue', icon: '⏱' },
              { label: 'Sessions', value: '8', sub: 'Completed this month', color: 'purple', icon: '💬' },
              { label: 'Avg. Score', value: '78%', sub: '+12% improvement', color: 'green', icon: '📈' },
            ].map((stat) => (
              <div key={stat.label} className="bg-white rounded-large p-5 shadow-custom border border-gray-100">
                <div className="flex items-center justify-between mb-2">
                  <div className="text-xs font-medium text-gray-600">{stat.label}</div>
                  <span className="text-xl">{stat.icon}</span>
                </div>
                <div className="font-heading text-2xl sm:text-3xl font-bold text-gray-900 mb-1">{stat.value}</div>
                <div className={`text-xs font-medium ${stat.color === 'green' ? 'text-green-600' : 'text-gray-600'}`}>{stat.sub}</div>
              </div>
            ))}
          </div>

          {/* Performance Insights */}
          <div className="bg-white rounded-large shadow-custom p-6 mb-8">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="font-heading text-lg sm:text-xl font-bold text-gray-900">Performance Insights</h2>
                <p className="text-sm text-gray-600">Your progress over the last 30 days</p>
              </div>
              <div className="flex items-center gap-2">
                {['30 Days', '90 Days', 'All Time'].map((t, i) => (
                  <button key={t} className={`px-3 py-1 rounded-small text-xs font-medium ${i === 0 ? 'bg-blue-50 text-blue-600' : 'text-gray-600 hover:bg-gray-50'}`}>{t}</button>
                ))}
              </div>
            </div>

            {/* Bar Chart Visual */}
            <div className="flex items-end gap-2 h-32 mb-4">
              {[40, 55, 48, 70, 65, 78, 72, 85, 80, 90, 88, 95].map((h, i) => (
                <div key={i} className="flex-1 flex flex-col items-center gap-1">
                  <div
                    className="w-full rounded-t bg-blue-600 opacity-80 transition-all hover:opacity-100"
                    style={{ height: `${h}%` }}
                  />
                </div>
              ))}
            </div>
            <div className="flex justify-between text-xs text-gray-400">
              <span>Jan 1</span>
              <span>Jan 10</span>
              <span>Jan 20</span>
              <span>Jan 30</span>
            </div>

            <div className="grid grid-cols-3 gap-4 mt-6 pt-6 border-t border-gray-100">
              {[
                { sub: 'Physics', score: 85, change: '+8%' },
                { sub: 'Chemistry', score: 72, change: '+15%' },
                { sub: 'Mathematics', score: 78, change: '+12%' },
              ].map((s) => (
                <div key={s.sub} className="text-center">
                  <div className="text-xs text-gray-600 mb-1">{s.sub}</div>
                  <div className="font-heading text-xl font-bold text-gray-900">{s.score}%</div>
                  <div className="text-xs text-green-600 font-medium">{s.change}</div>
                  <div className="w-full bg-gray-200 rounded-full h-2 mt-2">
                    <div className="bg-blue-600 h-2 rounded-full" style={{ width: `${s.score}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="grid lg:grid-cols-3 gap-6">
            {/* Upcoming Sessions */}
            <div className="lg:col-span-2 bg-white rounded-large shadow-custom p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="font-heading text-lg font-bold text-gray-900">Upcoming Sessions</h2>
                <button onClick={() => navigate('booking')} className="text-sm text-blue-600 font-medium">View All</button>
              </div>

              <div className="space-y-4">
                {[
                  { mentor: 'Rahul Sharma', subject: 'Physics — Optics', time: 'Today, 4:00 PM', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=48&h=48&fit=crop', urgent: true },
                  { mentor: 'Priya Singh', subject: 'Chemistry — Organic', time: 'Tomorrow, 11:00 AM', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=48&h=48&fit=crop', urgent: false },
                ].map((session) => (
                  <div key={session.mentor} className={`border rounded-large p-4 flex items-center gap-4 ${session.urgent ? 'border-orange-200 bg-orange-50' : 'border-gray-200'}`}>
                    <img src={session.avatar} alt={session.mentor} className="w-12 h-12 rounded-full flex-shrink-0" />
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 flex-wrap">
                        <div className="font-semibold text-gray-900 text-sm">{session.mentor}</div>
                        {session.urgent && <span className="bg-orange-500 text-white text-xs px-2 py-0.5 rounded font-semibold">Today</span>}
                      </div>
                      <div className="text-xs text-gray-600">{session.subject}</div>
                      <div className="text-xs text-gray-500 mt-1">🕐 {session.time}</div>
                    </div>
                    <button
                      onClick={() => navigate('live-session')}
                      className="bg-blue-600 text-white px-3 py-1.5 rounded-small text-xs font-semibold hover:bg-blue-700 whitespace-nowrap"
                    >
                      Join Now
                    </button>
                  </div>
                ))}
              </div>

              <button
                onClick={() => navigate('mentors')}
                className="w-full mt-4 border-2 border-dashed border-gray-300 rounded-large py-4 text-sm text-gray-500 hover:border-blue-400 hover:text-blue-600 transition-colors font-medium"
              >
                + Book New Session
              </button>
            </div>

            {/* Recommended Mentors */}
            <div className="bg-white rounded-large shadow-custom p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="font-heading text-lg font-bold text-gray-900">Recommended</h2>
                <button onClick={() => navigate('mentors')} className="text-sm text-blue-600 font-medium">See All</button>
              </div>

              <div className="space-y-4">
                {[
                  { name: 'Amit Kumar', air: 'JEE AIR 156', rating: '4.8', price: '₹399', img: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=48&h=48&fit=crop' },
                  { name: 'Kavita Nair', air: 'NEET AIR 89', rating: '4.9', price: '₹549', img: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=48&h=48&fit=crop' },
                  { name: 'Vikram Patel', air: 'JEE AIR 91', rating: '5.0', price: '₹599', img: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=48&h=48&fit=crop' },
                ].map((m) => (
                  <div key={m.name} className="flex items-center gap-3">
                    <img src={m.img} alt={m.name} className="w-10 h-10 rounded-full flex-shrink-0" />
                    <div className="flex-1 min-w-0">
                      <div className="font-semibold text-gray-900 text-sm truncate">{m.name}</div>
                      <div className="text-xs text-blue-600">{m.air}</div>
                      <div className="text-xs text-gray-500">⭐ {m.rating} · {m.price}/session</div>
                    </div>
                    <button
                      onClick={() => navigate('mentor-profile')}
                      className="text-xs text-blue-600 font-semibold hover:text-blue-700 whitespace-nowrap"
                    >
                      View
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Recent Activity */}
          <div className="mt-6 bg-white rounded-large shadow-custom p-6">
            <h2 className="font-heading text-lg font-bold text-gray-900 mb-4">Recent Activity</h2>
            <div className="space-y-3">
              {[
                { icon: '📚', text: 'Completed session with Rahul Sharma — Physics Optics', time: '2 hours ago', color: 'blue' },
                { icon: '⭐', text: 'You left a 5-star review for Priya Singh', time: 'Yesterday', color: 'yellow' },
                { icon: '📥', text: 'Downloaded notes — Organic Chemistry shortcuts', time: '2 days ago', color: 'green' },
                { icon: '🎯', text: 'Mock test score: 78% (+12% from last week)', time: '3 days ago', color: 'purple' },
              ].map((a) => (
                <div key={a.text} className="flex items-start gap-3">
                  <span className="text-xl mt-0.5">{a.icon}</span>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm text-gray-700">{a.text}</p>
                    <p className="text-xs text-gray-400 mt-0.5">{a.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
