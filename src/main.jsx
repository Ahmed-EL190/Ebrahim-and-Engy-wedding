import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { LazyMotion, MotionConfig } from 'framer-motion'
// Only the subsets / weights that are actually used (Arabic + Latin).
import '@fontsource/amiri/arabic-400.css'
import '@fontsource/amiri/arabic-700.css'
import '@fontsource/amiri/latin-400.css'
import '@fontsource/amiri/latin-700.css'
import '@fontsource/aref-ruqaa/arabic-700.css'
import '@fontsource/great-vibes/latin-400.css'
import '@fontsource/cormorant-garamond/latin-300.css'
import '@fontsource/cormorant-garamond/latin-400.css'
import '@fontsource/cormorant-garamond/latin-400-italic.css'
import '@fontsource/cormorant-garamond/latin-500.css'
import '@fontsource/cormorant-garamond/latin-600.css'
import './index.css'
import App from './App.jsx'

// Animation features load asynchronously so first paint is not blocked by them.
const features = () => import('./motionFeatures.js').then((m) => m.default)

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <LazyMotion features={features} strict>
      <MotionConfig reducedMotion="user">
        <App />
      </MotionConfig>
    </LazyMotion>
  </StrictMode>,
)
