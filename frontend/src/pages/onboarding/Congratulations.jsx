import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'

// Scattered confetti dots around the avatar
const confetti = [
  { color: 'bg-brand',   top: '-8px',  left: '8px',   size: 'w-3 h-3'   },
  { color: 'bg-honey',   top: '4px',   right: '-10px', size: 'w-2 h-2'  },
  { color: 'bg-cta',     top: '-10px', right: '20px',  size: 'w-2.5 h-2.5' },
  { color: 'bg-accent',  bottom: '0',  left: '-8px',   size: 'w-2 h-2'  },
  { color: 'bg-canary',  bottom: '8px',right: '-6px',  size: 'w-3 h-3'  },
  { color: 'bg-danger',  top: '20px',  left: '-12px',  size: 'w-2 h-2'  },
  { color: 'bg-brand',   bottom: '-4px', left: '28px', size: 'w-2 h-2'  },
  { color: 'bg-honey',   top: '0',     right: '4px',   size: 'w-1.5 h-1.5' },
]

export default function Congratulations() {
  const navigate = useNavigate()

  useEffect(() => {
    const t = setTimeout(() => navigate('/home', { replace: true }), 3000)
    return () => clearTimeout(t)
  }, [navigate])

  return (
    <div className="fixed inset-0 bg-darkblue/70 flex items-center justify-center px-6 z-50">
      <div className="w-full max-w-sm bg-white rounded-3xl p-8 flex flex-col items-center text-center shadow-dropdown">

        {/* Avatar with confetti */}
        <div className="relative mb-6">
          {confetti.map((dot, i) => (
            <span
              key={i}
              className={['absolute rounded-full', dot.color, dot.size].join(' ')}
              style={{
                top: dot.top,
                bottom: dot.bottom,
                left: dot.left,
                right: dot.right,
              }}
            />
          ))}

          {/* Yellow circle avatar */}
          <div className="size-24 rounded-full bg-canary/20 flex items-center justify-center">
            <div className="size-16 rounded-full bg-canary/30 flex items-center justify-center">
              <span className="text-4xl" role="img" aria-label="celebration">🎉</span>
            </div>
          </div>
        </div>

        <h2 className="text-2xl font-bold text-navy mb-3">Congratulations!</h2>
        <p className="text-silver text-sm leading-relaxed mb-8">
          Your Account is Ready to Use. You will be redirected to the Home Page in a Few Seconds.
        </p>

        {/* Spinner */}
        <span className="size-8 rounded-full border-4 border-brand border-t-transparent animate-spin" />
      </div>
    </div>
  )
}
