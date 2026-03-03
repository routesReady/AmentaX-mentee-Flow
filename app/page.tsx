'use client'
import { useState } from 'react'
import LandingPage from '@/components/LandingPage'
import AuthPage from '@/components/AuthPage'
import OnboardingPage from '@/components/OnboardingPage'
import Dashboard from '@/components/Dashboard'
import MentorDiscovery from '@/components/MentorDiscovery'
import MentorProfile from '@/components/MentorProfile'
import BookingPayment from '@/components/BookingPayment'
import LiveSession from '@/components/LiveSession'
import PostSessionReview from '@/components/PostSessionReview'
import NotesMarketplace from '@/components/NotesMarketplace'

export type Screen = 
  | 'landing'
  | 'auth'
  | 'onboarding'
  | 'dashboard'
  | 'mentors'
  | 'mentor-profile'
  | 'booking'
  | 'live-session'
  | 'post-review'
  | 'notes'

export default function Home() {
  const [screen, setScreen] = useState<Screen>('landing')

  const navigate = (s: Screen) => setScreen(s)

  return (
    <main>
      {screen === 'landing' && <LandingPage navigate={navigate} />}
      {screen === 'auth' && <AuthPage navigate={navigate} />}
      {screen === 'onboarding' && <OnboardingPage navigate={navigate} />}
      {screen === 'dashboard' && <Dashboard navigate={navigate} />}
      {screen === 'mentors' && <MentorDiscovery navigate={navigate} />}
      {screen === 'mentor-profile' && <MentorProfile navigate={navigate} />}
      {screen === 'booking' && <BookingPayment navigate={navigate} />}
      {screen === 'live-session' && <LiveSession navigate={navigate} />}
      {screen === 'post-review' && <PostSessionReview navigate={navigate} />}
      {screen === 'notes' && <NotesMarketplace navigate={navigate} />}
    </main>
  )
}
