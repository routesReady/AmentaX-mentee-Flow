'use client'
import { useState } from 'react'
import { Screen } from '@/app/page'
import Sidebar from './Sidebar'

interface Props {
  navigate: (s: Screen) => void
}

const notes = [
  { id: 1, title: 'Wave Optics Complete Notes — JEE Advanced Level', author: 'Rahul Sharma', air: 'JEE AIR 47', subject: 'Physics', pages: 24, price: 49, downloads: 2140, rating: 4.9, reviews: 127, img: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=60&h=60&fit=crop', preview: '🌊', badge: 'Best Seller', purchased: false },
  { id: 2, title: 'Organic Chemistry — Reaction Mechanism Shortcuts', author: 'Priya Singh', air: 'JEE AIR 67', subject: 'Chemistry', pages: 18, price: 39, downloads: 1830, rating: 4.8, reviews: 89, img: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=60&h=60&fit=crop', preview: '⚗️', badge: 'Trending', purchased: true },
  { id: 3, title: 'JEE Mathematics — Calculus Formula Book', author: 'Vikram Patel', air: 'JEE AIR 91', subject: 'Mathematics', pages: 32, price: 59, downloads: 3200, rating: 5.0, reviews: 213, img: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=60&h=60&fit=crop', preview: '∫', badge: 'Best Seller', purchased: false },
  { id: 4, title: 'NEET Biology — Revision Flashcards & Mind Maps', author: 'Kavita Nair', air: 'NEET AIR 89', subject: 'Biology', pages: 40, price: 69, downloads: 1560, rating: 4.9, reviews: 104, img: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=60&h=60&fit=crop', preview: '🧬', badge: 'New', purchased: false },
  { id: 5, title: '10 Year JEE PYQ — Physics Analysis & Solutions', author: 'Rahul Sharma', air: 'JEE AIR 47', subject: 'Physics', pages: 80, price: 99, downloads: 4100, rating: 4.9, reviews: 342, img: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=60&h=60&fit=crop', preview: '📊', badge: 'Best Seller', purchased: false },
  { id: 6, title: 'Electrostatics & Magnetism — Concept Summary', author: 'Amit Kumar', air: 'JEE AIR 156', subject: 'Physics', pages: 28, price: 45, downloads: 980, rating: 4.7, reviews: 63, img: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=60&h=60&fit=crop', preview: '⚡', badge: null, purchased: true },
]

const badgeColors: Record<string, string> = {
  'Best Seller': 'bg-orange-100 text-orange-700',
  'Trending': 'bg-blue-100 text-blue-700',
  'New': 'bg-green-100 text-green-700',
}

export default function NotesMarketplace({ navigate }: Props) {
  const [activeSubject, setActiveSubject] = useState('All')
  const [sortBy, setSortBy] = useState('popular')
  const [search, setSearch] = useState('')
  const [cart, setCart] = useState<number[]>([])

  const addToCart = (id: number) => {
    setCart(prev => prev.includes(id) ? prev : [...prev, id])
  }

  const filtered = notes.filter(n => {
    const matchSubject = activeSubject === 'All' || n.subject === activeSubject
    const matchSearch = n.title.toLowerCase().includes(search.toLowerCase()) || n.author.toLowerCase().includes(search.toLowerCase())
    return matchSubject && matchSearch
  })

  return (
    <div className="flex min-h-screen bg-gray-50">
      <Sidebar navigate={navigate} activeScreen="notes" />

      <main className="flex-1 min-w-0">
        <header className="bg-white border-b border-gray-200 px-4 sm:px-8 py-4 sticky top-0 z-30">
          <div className="flex items-center justify-between pl-10 lg:pl-0">
            <div>
              <h1 className="font-heading text-xl font-bold text-gray-900">Notes Marketplace</h1>
              <p className="text-xs text-gray-600">Study materials by verified top rankers</p>
            </div>
            <div className="flex items-center gap-3">
              {cart.length > 0 && (
                <button className="relative bg-blue-600 text-white px-4 py-2 rounded-small text-sm font-semibold hover:bg-blue-700">
                  🛒 Cart ({cart.length})
                </button>
              )}
            </div>
          </div>

          <div className="mt-3 flex flex-col sm:flex-row gap-3 pl-10 lg:pl-0">
            <div className="relative flex-1">
              <svg className="w-5 h-5 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M8 4a4 4 0 100 8 4 4 0 000-8zM2 8a6 6 0 1110.89 3.476l4.817 4.817a1 1 0 01-1.414 1.414l-4.816-4.816A6 6 0 012 8z" clipRule="evenodd" />
              </svg>
              <input
                type="text"
                value={search}
                onChange={e => setSearch(e.target.value)}
                placeholder="Search notes, subjects, authors..."
                className="w-full pl-10 pr-4 py-2.5 border-2 border-gray-200 rounded-small focus:border-blue-600 focus:outline-none text-sm"
              />
            </div>
            <select
              value={sortBy}
              onChange={e => setSortBy(e.target.value)}
              className="border-2 border-gray-200 rounded-small px-3 py-2.5 text-sm focus:border-blue-600 focus:outline-none"
            >
              <option value="popular">Most Popular</option>
              <option value="rating">Highest Rated</option>
              <option value="newest">Newest First</option>
              <option value="price-low">Price: Low to High</option>
            </select>
          </div>
          <div className="mt-3 flex items-center gap-2 flex-wrap pl-10 lg:pl-0">
            {['All', 'Physics', 'Chemistry', 'Mathematics', 'Biology'].map(s => (
              <button
                key={s}
                onClick={() => setActiveSubject(s)}
                className={`px-3 py-1 rounded-small text-xs font-semibold transition-colors ${activeSubject === s ? 'bg-blue-600 text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'}`}
              >
                {s}
              </button>
            ))}
          </div>
        </header>

        <div className="p-4 sm:p-6 lg:p-8">
          {/* My Library */}
          <div className="mb-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-heading text-lg font-bold text-gray-900">📚 My Library</h2>
              <button className="text-sm text-blue-600 font-medium">View All</button>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {notes.filter(n => n.purchased).map(note => (
                <div key={note.id} className="bg-blue-50 border border-blue-200 rounded-large p-4 flex items-center gap-3">
                  <div className="w-10 h-10 bg-blue-600 text-white rounded-large flex items-center justify-center text-lg flex-shrink-0">
                    {note.preview}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="font-semibold text-gray-900 text-sm truncate">{note.title}</div>
                    <div className="text-xs text-gray-600">{note.author} • {note.pages} pages</div>
                  </div>
                  <button className="text-blue-600 text-xs font-semibold whitespace-nowrap">Open</button>
                </div>
              ))}
            </div>
          </div>

          {/* Notes Grid */}
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-heading text-lg font-bold text-gray-900">All Notes ({filtered.length})</h2>
          </div>

          <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6">
            {filtered.map(note => (
              <div key={note.id} className="bg-white rounded-large shadow-custom hover:shadow-custom-hover transition-all">
                {/* Preview Header */}
                <div className="bg-gradient-to-br from-blue-500 to-blue-700 rounded-t-large p-6 relative">
                  <div className="text-5xl text-center">{note.preview}</div>
                  <div className="absolute top-3 left-3 flex gap-2">
                    {note.badge && (
                      <span className={`px-2 py-0.5 rounded text-xs font-bold ${badgeColors[note.badge]}`}>
                        {note.badge}
                      </span>
                    )}
                    {note.purchased && (
                      <span className="bg-green-500 text-white px-2 py-0.5 rounded text-xs font-bold">
                        ✓ Purchased
                      </span>
                    )}
                  </div>
                </div>

                <div className="p-5">
                  <h3 className="font-heading font-bold text-gray-900 text-sm mb-3 leading-snug">{note.title}</h3>

                  <div className="flex items-center gap-2 mb-3">
                    <img src={note.img} alt={note.author} className="w-7 h-7 rounded-full" />
                    <div>
                      <div className="text-xs font-semibold text-gray-900">{note.author}</div>
                      <div className="text-xs text-blue-600">{note.air}</div>
                    </div>
                  </div>

                  <div className="flex items-center gap-1 mb-3 flex-wrap">
                    <span className="bg-gray-100 text-gray-700 px-2 py-0.5 rounded text-xs">{note.subject}</span>
                    <span className="text-xs text-gray-500">{note.pages} pages</span>
                    <span className="text-xs text-gray-500">• {note.downloads.toLocaleString()} downloads</span>
                  </div>

                  <div className="flex items-center gap-1 mb-4">
                    {[...Array(5)].map((_, i) => (
                      <svg key={i} className={`w-3 h-3 ${i < Math.floor(note.rating) ? 'text-yellow-400' : 'text-gray-200'}`} fill="currentColor" viewBox="0 0 20 20">
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                    ))}
                    <span className="text-xs font-semibold text-gray-900 ml-1">{note.rating}</span>
                    <span className="text-xs text-gray-500">({note.reviews})</span>
                  </div>

                  <div className="flex items-center justify-between pt-3 border-t border-gray-100">
                    <div className="font-heading text-xl font-bold text-gray-900">
                      ₹{note.price}
                    </div>
                    {note.purchased ? (
                      <button className="bg-green-600 text-white px-4 py-2 rounded-small text-xs font-semibold">
                        📖 Read Now
                      </button>
                    ) : (
                      <div className="flex gap-2">
                        <button
                          onClick={() => addToCart(note.id)}
                          className={`px-3 py-2 rounded-small text-xs font-semibold border-2 transition-colors ${
                            cart.includes(note.id) ? 'border-blue-600 bg-blue-50 text-blue-600' : 'border-gray-200 text-gray-600 hover:border-blue-400'
                          }`}
                        >
                          {cart.includes(note.id) ? '✓ Added' : '+ Cart'}
                        </button>
                        <button className="bg-blue-600 text-white px-3 py-2 rounded-small text-xs font-semibold hover:bg-blue-700">
                          Buy Now
                        </button>
                      </div>
                    )}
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
