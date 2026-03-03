'use client'
import { Screen } from '@/app/page'

interface Props {
  navigate: (s: Screen) => void
}

const StarIcon = () => (
  <svg className="w-4 h-4 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
  </svg>
)

const VerifiedIcon = () => (
  <svg className="w-4 h-4 text-blue-600" fill="currentColor" viewBox="0 0 20 20">
    <path fillRule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
  </svg>
)

const CheckIcon = () => (
  <svg className="w-5 h-5 text-green-500" fill="currentColor" viewBox="0 0 20 20">
    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
  </svg>
)

export default function LandingPage({ navigate }: Props) {
  return (
    <div className="min-h-screen bg-white pb-20">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-white border-b border-gray-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-blue-600 rounded-small flex items-center justify-center">
                <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M10.394 2.08a1 1 0 00-.788 0l-7 3a1 1 0 000 1.84L5.25 8.051a.999.999 0 01.356-.257l4-1.714a1 1 0 11.788 1.838L7.667 9.088l1.94.831a1 1 0 00.787 0l7-3a1 1 0 000-1.838l-7-3z"/>
                </svg>
              </div>
              <span className="font-heading font-bold text-xl text-gray-900">AmentaX</span>
            </div>
            <div className="hidden md:flex items-center space-x-8">
              <a href="#mentors" className="text-gray-700 hover:text-blue-600 font-medium transition-colors text-sm">Find Mentors</a>
              <a href="#how-it-works" className="text-gray-700 hover:text-blue-600 font-medium transition-colors text-sm">How It Works</a>
              <a href="#testimonials" className="text-gray-700 hover:text-blue-600 font-medium transition-colors text-sm">Success Stories</a>
              <a href="#faq" className="text-gray-700 hover:text-blue-600 font-medium transition-colors text-sm">FAQ</a>
            </div>
            <div className="flex items-center space-x-3">
              <button
                onClick={() => navigate('auth')}
                className="hidden md:block text-gray-700 hover:text-blue-600 font-medium transition-colors text-sm"
              >
                Sign In
              </button>
              <button
                onClick={() => navigate('auth')}
                className="bg-blue-600 text-white px-5 py-2 rounded-small font-semibold hover:bg-blue-700 transition-colors shadow-custom text-sm"
              >
                Get Started
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Trial Banner */}
      <div className="bg-gradient-to-r from-blue-600 to-blue-700 text-white py-3">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row items-center justify-center gap-2 text-center">
            <div className="flex items-center gap-2">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                <path d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-11a1 1 0 10-2 0v3.586L7.707 9.293a1 1 0 00-1.414 1.414l3 3a1 1 0 001.414 0l3-3a1 1 0 00-1.414-1.414L11 10.586V7z" />
              </svg>
              <span className="font-semibold">Limited Time Offer: Try for ₹49</span>
            </div>
            <span className="text-blue-100 hidden sm:block">|</span>
            <span className="text-sm text-blue-100">Get access to verified JEE/NEET rankers • Only 47 spots left today</span>
          </div>
        </div>
      </div>

      {/* Hero Section */}
      <section className="relative bg-gradient-to-b from-blue-50 to-white py-16 sm:py-20 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="text-center lg:text-left">
              <div className="inline-flex items-center gap-2 bg-blue-100 text-blue-700 px-4 py-2 rounded-small mb-6">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                <span className="font-semibold text-sm">100% Verified Rankers</span>
              </div>

              <h1 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 mb-6 leading-tight">
                Learn from <span className="text-blue-600">Top Rankers</span> Who Cracked JEE & NEET
              </h1>

              <p className="text-lg sm:text-xl text-gray-600 mb-8 leading-relaxed">
                Connect with verified mentors who scored AIR 1-500. Get personalized guidance, proven strategies, and insider tips to ace your exam.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 mb-8">
                <button
                  onClick={() => navigate('auth')}
                  className="bg-blue-600 text-white px-8 py-4 rounded-small font-semibold text-lg hover:bg-blue-700 transition-colors shadow-custom"
                >
                  Find Your Mentor — ₹49
                </button>
                <button className="bg-white text-gray-700 px-8 py-4 rounded-small font-semibold text-lg border-2 border-gray-300 hover:border-blue-600 hover:text-blue-600 transition-colors">
                  Watch Demo
                </button>
              </div>

              <div className="flex flex-wrap items-center gap-6 text-sm text-gray-600 justify-center lg:justify-start">
                {['No credit card required', 'Cancel anytime', 'Instant access'].map(item => (
                  <div key={item} className="flex items-center gap-2">
                    <CheckIcon />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative">
              <div className="bg-white rounded-large shadow-custom p-6 max-w-md mx-auto">
                <div className="flex items-center gap-4 mb-4">
                  <img
                    src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80&h=80&fit=crop"
                    alt="Mentor"
                    className="w-16 h-16 rounded-full"
                  />
                  <div>
                    <h3 className="font-heading font-semibold text-lg text-gray-900">Rahul Sharma</h3>
                    <div className="flex items-center gap-2">
                      <span className="text-sm text-gray-600">JEE AIR 47</span>
                      <VerifiedIcon />
                    </div>
                  </div>
                </div>
                <p className="text-gray-600 text-sm mb-4">"I help students master Physics concepts and problem-solving strategies that got me into IIT Bombay."</p>
                <div className="flex items-center justify-between text-sm">
                  <div className="flex items-center gap-1">
                    <StarIcon />
                    <span className="font-semibold text-gray-900">4.9</span>
                    <span className="text-gray-500">(127 reviews)</span>
                  </div>
                  <span className="text-blue-600 font-semibold">₹499/session</span>
                </div>
              </div>
              <div className="absolute -bottom-4 -right-4 bg-green-500 text-white px-4 py-2 rounded-small shadow-custom">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-white rounded-full animate-pulse" />
                  <span className="font-semibold text-sm">23 students learning now</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Statistics */}
      <section className="bg-white py-12 border-y border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { value: '500+', label: 'Verified Mentors' },
              { value: '100%', label: 'Verified Rankers' },
              { value: '10K+', label: 'Students Helped' },
              { value: '4.8★', label: 'Average Rating' },
            ].map(stat => (
              <div key={stat.label}>
                <div className="font-heading text-3xl lg:text-4xl font-bold text-blue-600 mb-2">{stat.value}</div>
                <div className="text-gray-600 text-sm">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Rank-Based Filtering Highlight */}
      <section id="mentors" className="bg-gradient-to-b from-white to-blue-50 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="font-heading text-3xl sm:text-4xl font-bold text-gray-900 mb-4">Find Mentors by Their Rank</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">Filter mentors based on their actual AIR rank. Learn from those who achieved what you're aiming for.</p>
          </div>

          <div className="bg-white rounded-large shadow-custom p-6 max-w-4xl mx-auto">
            <div className="flex flex-wrap gap-3 mb-6">
              {['AIR 1-100', 'AIR 101-500', 'AIR 501-1000', 'Top 5000'].map((filter, i) => (
                <button
                  key={filter}
                  className={`px-4 py-2 rounded-small font-semibold text-sm transition-colors ${
                    i === 0 ? 'bg-blue-600 text-white hover:bg-blue-700' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  {filter}
                </button>
              ))}
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {[
                { name: 'Amit Kumar', air: 'AIR 23', img: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=60&h=60&fit=crop', rating: '4.9', reviews: 89 },
                { name: 'Priya Singh', air: 'AIR 67', img: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=60&h=60&fit=crop', rating: '5.0', reviews: 142 },
                { name: 'Vikram Patel', air: 'AIR 91', img: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=60&h=60&fit=crop', rating: '4.8', reviews: 76 },
              ].map((mentor) => (
                <button
                  key={mentor.name}
                  onClick={() => navigate('mentor-profile')}
                  className="border border-gray-200 rounded-large p-4 hover:border-blue-600 hover:shadow-custom transition-all cursor-pointer text-left w-full"
                >
                  <div className="flex items-center gap-3 mb-3">
                    <img src={mentor.img} alt="Mentor" className="w-12 h-12 rounded-full" />
                    <div>
                      <h4 className="font-heading font-semibold text-gray-900 text-sm">{mentor.name}</h4>
                      <div className="flex items-center gap-1">
                        <span className="text-sm text-blue-600 font-semibold">{mentor.air}</span>
                        <VerifiedIcon />
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-1 text-sm text-gray-600">
                    <StarIcon />
                    <span className="font-semibold">{mentor.rating}</span>
                    <span className="text-gray-500">({mentor.reviews})</span>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section id="testimonials" className="bg-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="font-heading text-3xl sm:text-4xl font-bold text-gray-900 mb-4">Success Stories from Students Like You</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">See how our mentors helped students achieve their dream ranks</p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              { text: 'My mentor helped me improve my Physics score from 60 to 95 in just 3 months. The personalized strategies were game-changing!', name: 'Sneha Reddy', rank: 'JEE 2023 • AIR 1247', img: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=48&h=48&fit=crop' },
              { text: "Learning from someone who actually cracked JEE with AIR 47 made all the difference. Real insights, not just theory!", name: 'Arjun Mehta', rank: 'JEE 2023 • AIR 892', img: 'https://images.unsplash.com/photo-1463453091185-61582044d556?w=48&h=48&fit=crop' },
              { text: "Best investment I made for my NEET prep. My mentor's Chemistry shortcuts saved me hours during the exam!", name: 'Kavya Iyer', rank: 'NEET 2023 • AIR 567', img: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=48&h=48&fit=crop' },
            ].map((t) => (
              <div key={t.name} className="bg-white border border-gray-200 rounded-large p-6 shadow-custom hover:shadow-custom-hover transition-shadow">
                <div className="flex items-center gap-0.5 mb-4">
                  {[...Array(5)].map((_, i) => <StarIcon key={i} />)}
                </div>
                <p className="text-gray-700 mb-4 text-sm leading-relaxed">{t.text}</p>
                <div className="flex items-center gap-3">
                  <img src={t.img} alt={t.name} className="w-10 h-10 rounded-full" />
                  <div>
                    <div className="font-semibold text-gray-900 text-sm">{t.name}</div>
                    <div className="text-xs text-gray-600">{t.rank}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="bg-gray-50 py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="font-heading text-3xl sm:text-4xl font-bold text-gray-900 mb-4">Frequently Asked Questions</h2>
            <p className="text-lg text-gray-600">Everything you need to know about our mentorship platform</p>
          </div>

          <div className="space-y-4">
            {[
              { q: 'How are mentors verified?', a: 'Every mentor submits their rank card, admit card, and college ID. Our team manually verifies each document before approval. We maintain 100% verification standards.' },
              { q: "What's included in the ₹49 trial?", a: 'You get 7 days of unlimited access to browse all mentors, book one 30-minute session, and access our study resources library. No credit card required to start.' },
              { q: 'Can I choose mentors by their rank?', a: 'Yes! Our advanced filters let you search by AIR rank ranges (1-100, 101-500, etc.), subject expertise, college, and availability.' },
              { q: 'How do sessions work?', a: "Book sessions directly through mentor profiles. Sessions are conducted via video call with screen sharing. You'll receive session notes and recordings after each call." },
              { q: "What if I'm not satisfied?", a: "We offer a 100% money-back guarantee within 7 days if you're not satisfied with your first session. Your success is our priority." },
            ].map((faq) => (
              <div key={faq.q} className="bg-white rounded-large shadow-custom p-6">
                <h3 className="font-heading text-lg font-semibold text-gray-900 mb-2">{faq.q}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-300 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="col-span-2 md:col-span-1">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 bg-blue-600 rounded-small flex items-center justify-center">
                  <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M10.394 2.08a1 1 0 00-.788 0l-7 3a1 1 0 000 1.84L5.25 8.051a.999.999 0 01.356-.257l4-1.714a1 1 0 11.788 1.838L7.667 9.088l1.94.831a1 1 0 00.787 0l7-3a1 1 0 000-1.838l-7-3z"/>
                  </svg>
                </div>
                <span className="font-heading font-bold text-lg text-white">AmentaX</span>
              </div>
              <p className="text-sm text-gray-400">Connecting aspirants with verified JEE & NEET rankers for personalized mentorship.</p>
            </div>
            {[
              { title: 'Platform', links: ['Find Mentors', 'Become a Mentor', 'How It Works', 'Pricing'] },
              { title: 'Resources', links: ['Success Stories', 'Study Materials', 'Blog', 'FAQ'] },
              { title: 'Company', links: ['About Us', 'Contact', 'Privacy Policy', 'Terms of Service'] },
            ].map(col => (
              <div key={col.title}>
                <h4 className="font-heading font-semibold text-white mb-4 text-sm">{col.title}</h4>
                <ul className="space-y-2">
                  {col.links.map(link => (
                    <li key={link}><a href="#" className="text-sm text-gray-400 hover:text-white transition-colors">{link}</a></li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-sm text-gray-400">
            © 2024 AmentaX. All rights reserved.
          </div>
        </div>
      </footer>

      {/* Sticky CTA */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 shadow-custom z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
            <div className="text-center sm:text-left">
              <div className="font-heading text-base font-bold text-gray-900">Start Your Journey Today</div>
              <div className="text-xs text-gray-600">Join 10,000+ students learning from top rankers • Only 47 spots left</div>
            </div>
            <div className="flex items-center gap-4">
              <div className="text-right hidden sm:block">
                <div className="text-2xl font-bold text-blue-600">₹49</div>
                <div className="text-xs text-gray-500 line-through">₹999</div>
              </div>
              <button
                onClick={() => navigate('auth')}
                className="bg-blue-600 text-white px-6 py-2.5 rounded-small font-semibold hover:bg-blue-700 transition-colors shadow-custom whitespace-nowrap text-sm"
              >
                Get Started Now
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
