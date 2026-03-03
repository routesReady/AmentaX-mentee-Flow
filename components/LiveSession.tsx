'use client'
import { useState } from 'react'
import { Screen } from '@/app/page'

interface Props {
  navigate: (s: Screen) => void
}

export default function LiveSession({ navigate }: Props) {
  const [micOn, setMicOn] = useState(true)
  const [camOn, setCamOn] = useState(true)
  const [chatOpen, setChatOpen] = useState(true)
  const [message, setMessage] = useState('')

  const messages = [
    { sender: 'Rahul Sharma', text: "Let's start with wave optics today. Do you have any doubts from last time?", time: '4:02 PM', self: false },
    { sender: 'You', text: 'Yes sir, I was confused about the double-slit experiment derivation', time: '4:03 PM', self: true },
    { sender: 'Rahul Sharma', text: "Perfect! Let me explain the path difference concept first. Share my screen.", time: '4:03 PM', self: false },
    { sender: 'You', text: 'Okay sir, I can see your screen now', time: '4:05 PM', self: true },
    { sender: 'AI Notes', text: '📝 Key concept captured: Path difference = dsinθ ≈ dθ for small angles', time: '4:06 PM', self: false, isAI: true },
  ]

  return (
    <div className="flex flex-col h-screen max-h-screen overflow-hidden bg-gray-900">
      {/* Top Bar */}
      <header className="bg-gray-800 border-b border-gray-700 px-4 sm:px-6 py-3 flex items-center justify-between flex-shrink-0">
        <div className="flex items-center gap-3 sm:gap-4">
          <div className="flex items-center gap-2 text-white font-heading font-bold text-lg">
            <div className="w-7 h-7 bg-blue-600 rounded flex items-center justify-center text-sm">A</div>
            AmentaX
          </div>
          <div className="flex items-center gap-2 bg-red-600 px-2 sm:px-3 py-1.5 rounded-small">
            <div className="w-2 h-2 bg-white rounded-full animate-pulse" />
            <span className="text-sm font-semibold text-white hidden sm:block">Recording</span>
          </div>
          <div className="flex items-center gap-2 text-gray-300 text-sm">
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd" />
            </svg>
            <span className="font-semibold">42:18</span>
          </div>
        </div>

        <div className="flex items-center gap-2 sm:gap-3">
          <button className="hidden sm:flex items-center gap-2 bg-gray-700 hover:bg-gray-600 px-3 py-2 rounded-small text-xs font-medium text-white transition-colors">
            👁 Distraction-Free
          </button>
          <button className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 px-3 py-2 rounded-small text-xs font-semibold text-white transition-colors">
            🤖 AI Notes Active
          </button>
          <button
            onClick={() => navigate('post-review')}
            className="bg-red-600 hover:bg-red-700 px-3 sm:px-5 py-2 rounded-small text-sm font-semibold text-white transition-colors"
          >
            End Session
          </button>
        </div>
      </header>

      {/* Session Body */}
      <div className="flex flex-1 overflow-hidden">
        {/* Video Area */}
        <main className="flex-1 bg-gray-900 p-3 sm:p-4 flex flex-col gap-3 overflow-hidden">
          {/* Main Video */}
          <div className="flex-1 relative bg-gray-800 rounded-large overflow-hidden min-h-0">
            <img
              src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=1200&h=800&fit=crop"
              alt="Mentor"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-gray-900/60 to-transparent" />

            {/* Mentor name overlay */}
            <div className="absolute bottom-4 left-4 bg-gray-900/80 px-3 py-2 rounded-small flex items-center gap-2">
              <div className="w-2 h-2 bg-green-500 rounded-full" />
              <div>
                <div className="font-semibold text-white text-sm">Rahul Sharma</div>
                <div className="text-xs text-gray-300">JEE AIR 47 • Mentor</div>
              </div>
            </div>

            {/* Screen share indicator */}
            <div className="absolute top-4 right-4 bg-blue-600/90 px-3 py-1.5 rounded-small text-xs text-white font-semibold">
              📺 Screen Sharing Active
            </div>
          </div>

          {/* Thumbnails */}
          <div className="flex gap-3 flex-shrink-0">
            {/* Self video */}
            <div className="relative w-40 h-28 bg-gray-700 rounded-large overflow-hidden flex-shrink-0">
              <img
                src="https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&h=120&fit=crop"
                alt="You"
                className="w-full h-full object-cover"
              />
              {!camOn && <div className="absolute inset-0 bg-gray-900 flex items-center justify-center text-2xl">👤</div>}
              <div className="absolute bottom-2 left-2 bg-gray-900/80 px-2 py-0.5 rounded text-xs text-white">You</div>
            </div>

            {/* Controls */}
            <div className="flex items-center gap-3 flex-1">
              <button
                onClick={() => setMicOn(!micOn)}
                className={`flex flex-col items-center gap-1 px-4 py-2 rounded-small transition-colors ${micOn ? 'bg-gray-700 hover:bg-gray-600 text-white' : 'bg-red-600 hover:bg-red-700 text-white'}`}
              >
                <span className="text-xl">{micOn ? '🎤' : '🔇'}</span>
                <span className="text-xs">{micOn ? 'Mute' : 'Unmute'}</span>
              </button>
              <button
                onClick={() => setCamOn(!camOn)}
                className={`flex flex-col items-center gap-1 px-4 py-2 rounded-small transition-colors ${camOn ? 'bg-gray-700 hover:bg-gray-600 text-white' : 'bg-red-600 hover:bg-red-700 text-white'}`}
              >
                <span className="text-xl">{camOn ? '📹' : '📷'}</span>
                <span className="text-xs">{camOn ? 'Stop Video' : 'Start Video'}</span>
              </button>
              <button className="flex flex-col items-center gap-1 px-4 py-2 rounded-small bg-gray-700 hover:bg-gray-600 text-white transition-colors">
                <span className="text-xl">🖥</span>
                <span className="text-xs">Share Screen</span>
              </button>
              <button className="flex flex-col items-center gap-1 px-4 py-2 rounded-small bg-gray-700 hover:bg-gray-600 text-white transition-colors">
                <span className="text-xl">✏️</span>
                <span className="text-xs">Whiteboard</span>
              </button>
              <button
                onClick={() => setChatOpen(!chatOpen)}
                className="flex flex-col items-center gap-1 px-4 py-2 rounded-small bg-gray-700 hover:bg-gray-600 text-white transition-colors lg:hidden"
              >
                <span className="text-xl">💬</span>
                <span className="text-xs">Chat</span>
              </button>
            </div>
          </div>
        </main>

        {/* Chat Panel */}
        <aside className={`${chatOpen ? 'flex' : 'hidden'} lg:flex flex-col w-72 lg:w-80 bg-gray-800 border-l border-gray-700 flex-shrink-0`}>
          {/* Tabs */}
          <div className="flex border-b border-gray-700">
            {['Chat', 'AI Notes', 'Resources'].map((tab, i) => (
              <button
                key={tab}
                className={`flex-1 py-3 text-xs font-semibold transition-colors ${i === 0 ? 'text-blue-400 border-b-2 border-blue-400' : 'text-gray-400 hover:text-gray-200'}`}
              >
                {tab}
              </button>
            ))}
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-3 space-y-3">
            {messages.map((msg, i) => (
              <div key={i} className={`flex ${msg.self ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[85%] rounded-large px-3 py-2 ${
                  msg.isAI ? 'bg-blue-900/50 border border-blue-600/30' :
                  msg.self ? 'bg-blue-600 text-white' : 'bg-gray-700 text-gray-100'
                }`}>
                  {!msg.self && (
                    <div className={`text-xs font-semibold mb-1 ${msg.isAI ? 'text-blue-400' : 'text-gray-300'}`}>
                      {msg.sender}
                    </div>
                  )}
                  <p className="text-xs leading-relaxed">{msg.text}</p>
                  <div className={`text-xs mt-1 ${msg.self ? 'text-blue-200' : 'text-gray-500'}`}>{msg.time}</div>
                </div>
              </div>
            ))}
          </div>

          {/* Input */}
          <div className="p-3 border-t border-gray-700">
            <div className="flex items-center gap-2">
              <input
                type="text"
                value={message}
                onChange={e => setMessage(e.target.value)}
                placeholder="Type a message..."
                className="flex-1 bg-gray-700 border border-gray-600 rounded-small px-3 py-2 text-xs text-white placeholder-gray-400 focus:outline-none focus:border-blue-500"
              />
              <button className="bg-blue-600 hover:bg-blue-700 text-white p-2 rounded-small transition-colors">
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M10.894 2.553a1 1 0 00-1.788 0l-7 14a1 1 0 001.169 1.409l5-1.429A1 1 0 009 15.571V11a1 1 0 112 0v4.571a1 1 0 00.725.962l5 1.428a1 1 0 001.17-1.408l-7-14z" />
                </svg>
              </button>
            </div>
          </div>
        </aside>
      </div>
    </div>
  )
}
