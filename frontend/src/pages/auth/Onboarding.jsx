import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Button from '../../components/ui/Button'

const slides = [
  {
    title: 'Online Learning',
    subtitle: 'We Provide Classes Online and Pre Recorded Lectures for you!',
    illustration: (
      <div className="w-full h-64 rounded-2xl bg-surface flex items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <div className="w-24 h-24 rounded-2xl bg-brand/10 flex items-center justify-center">
            <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
              <rect x="4" y="8" width="40" height="26" rx="4" fill="#3C2CDA" fillOpacity="0.15" stroke="#3C2CDA" strokeWidth="2" />
              <rect x="8" y="12" width="32" height="18" rx="2" fill="#3C2CDA" fillOpacity="0.08" />
              <rect x="18" y="34" width="12" height="4" fill="#3C2CDA" fillOpacity="0.3" />
              <rect x="12" y="38" width="24" height="2" rx="1" fill="#3C2CDA" fillOpacity="0.2" />
              <circle cx="24" cy="21" r="5" fill="#3C2CDA" fillOpacity="0.6" />
              <path d="M22 21l2 2 4-4" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
          <div className="flex gap-2">
            {[1, 2, 3].map((i) => (
              <div key={i} className="w-10 h-10 rounded-xl bg-brand/10 flex items-center justify-center">
                <div className="w-5 h-5 rounded bg-brand/30" />
              </div>
            ))}
          </div>
        </div>
      </div>
    ),
  },
  {
    title: 'Learn from Anytime',
    subtitle: 'Booked or Save the Lectures for Future whenever you want.',
    illustration: (
      <div className="w-full h-64 rounded-2xl bg-surface flex items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <div className="w-24 h-24 rounded-full bg-cta/10 flex items-center justify-center">
            <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
              <circle cx="24" cy="24" r="16" stroke="#1D86FF" strokeWidth="2" fill="#1D86FF" fillOpacity="0.08" />
              <path d="M24 14v10l6 4" stroke="#1D86FF" strokeWidth="2" strokeLinecap="round" />
              <circle cx="24" cy="24" r="2" fill="#1D86FF" />
            </svg>
          </div>
          <div className="w-48 h-2 rounded-full bg-border overflow-hidden">
            <div className="w-3/5 h-full rounded-full bg-cta" />
          </div>
          <div className="flex gap-3">
            <div className="w-8 h-8 rounded-full bg-cta/20 flex items-center justify-center">
              <div className="w-0 h-0 border-t-4 border-b-4 border-l-6 border-t-transparent border-b-transparent border-l-cta ml-0.5" />
            </div>
          </div>
        </div>
      </div>
    ),
  },
  {
    title: 'Get Online Certificate',
    subtitle: 'Analyse your scores and Track your results with ease.',
    illustration: (
      <div className="w-full h-64 rounded-2xl bg-surface flex items-center justify-center">
        <div className="flex flex-col items-center gap-3">
          <div className="w-32 h-20 rounded-xl border-2 border-honey bg-honey/10 flex flex-col items-center justify-center gap-1 shadow-sm">
            <div className="w-16 h-1.5 rounded bg-honey/60" />
            <div className="w-10 h-1.5 rounded bg-honey/40" />
            <div className="w-8 h-8 rounded-full bg-canary/40 flex items-center justify-center mt-1">
              <span className="text-lg">🏆</span>
            </div>
          </div>
          <div className="flex gap-1">
            {[1, 2, 3, 4, 5].map((i) => (
              <svg key={i} width="14" height="14" viewBox="0 0 14 14" fill={i <= 4 ? '#EA9D00' : '#CBD0E5'}>
                <path d="M7 1l1.5 4H13l-3.5 2.5L11 12 7 9l-4 3 1.5-4.5L1 5h4.5z" />
              </svg>
            ))}
          </div>
        </div>
      </div>
    ),
  },
]

const ArrowRight = () => (
  <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
    <path d="M4 10h12M11 5l5 5-5 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
)

export default function Onboarding() {
  const [current, setCurrent] = useState(0)
  const navigate = useNavigate()
  const isLast = current === slides.length - 1

  const goNext = () => {
    if (isLast) navigate('/lets-you-in')
    else setCurrent((c) => c + 1)
  }

  return (
    <div className="flex flex-col min-h-screen bg-white px-6 pt-6 pb-10">
      {/* Logo + Skip row */}
      <div className="flex items-center justify-between mb-6">
        <img src="/logo.png" alt="Hexaware Lumino" className="w-10 h-10 object-contain" draggable={false} />
        <button
          onClick={() => navigate('/lets-you-in')}
          className="text-silver text-sm font-medium hover:text-navy transition-colors"
        >
          Skip
        </button>
      </div>

      {/* Slide content */}
      <div className="flex-1 flex flex-col">
        <div className="transition-all duration-300">
          {slides[current].illustration}
        </div>

        <div className="mt-8 text-center">
          <h2 className="text-2xl font-bold text-navy mb-2">
            {slides[current].title}
          </h2>
          <p className="text-silver text-sm leading-relaxed px-4">
            {slides[current].subtitle}
          </p>
        </div>
      </div>

      {/* Bottom controls */}
      <div className="flex items-center justify-between mt-10">
        {/* Dot indicators */}
        <div className="flex gap-2 items-center">
          {slides.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrent(i)}
              className={[
                'h-2 rounded-full transition-all duration-300',
                i === current ? 'bg-brand w-6' : 'bg-border w-2',
              ].join(' ')}
            />
          ))}
        </div>

        {/* Next / Get Started */}
        {isLast ? (
          <Button
            variant="primary"
            size="lg"
            rightIcon={<ArrowRight />}
            onClick={goNext}
            className="rounded-xl"
          >
            Get Started
          </Button>
        ) : (
          <button
            onClick={goNext}
            className="w-12 h-12 rounded-full bg-brand text-white flex items-center justify-center shadow-md hover:bg-darkblue transition-colors"
          >
            <ArrowRight />
          </button>
        )}
      </div>
    </div>
  )
}
