import { Corners } from '../components/Ornaments'

export function PaperFrame({ children, className = '', dir = 'rtl' }) {
  return (
    <div className="paper absolute inset-0">
      <div className="absolute rounded-[0.2em]" style={{ inset: '3.2%', border: '0.09em solid #c49b4f' }} />
      <div className="absolute" style={{ inset: '4.6%', border: '0.04em solid #d4b06a' }} />
      <Corners dark size="20%" inset="2.4%" />
      <div dir={dir} className={`font-ar absolute flex flex-col items-center text-center ${className}`} style={{ inset: '9% 10%' }}>
        {children}
      </div>
    </div>
  )
}

export function NavyFrame({ children, className = '' }) {
  return (
    <div className="navy-page absolute inset-0 text-ivory-100">
      <div className="absolute" style={{ inset: '3.2%', border: '0.09em solid #c49b4f' }} />
      <div className="absolute" style={{ inset: '4.6%', border: '0.04em solid rgba(212,176,106,.6)' }} />
      <Corners size="20%" inset="2.4%" />
      <div dir="rtl" className={`font-ar absolute flex flex-col items-center text-center ${className}`} style={{ inset: '9% 9%' }}>
        {children}
      </div>
    </div>
  )
}
