import { lazy, Suspense, useState } from 'react'
import Film from './film/Film'

// The 3D book is only needed if the guest taps "browse the invitation book",
// so it is split into its own chunk and loaded on demand.
const BookView = lazy(() => import('./BookView'))

export default function App() {
  const [view, setView] = useState('film') // 'film' | 'book' | 'card'
  if (view === 'book') {
    return (
      <Suspense fallback={<div className="fixed inset-0" style={{ background: '#060c1a' }} />}>
        <BookView onBack={() => setView('card')} />
      </Suspense>
    )
  }
  return <Film key={view} startAtCard={view === 'card'} onBook={() => setView('book')} />
}
