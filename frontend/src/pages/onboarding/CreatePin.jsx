import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Button from '../../components/ui/Button'
import { IconArrowRight } from '../../components/ui/icons'
import OnboardingLayout from './_OnboardingLayout'

const PIN_LENGTH = 4

// Numpad layout — null = disabled placeholder, 'del' = backspace
const NUMPAD = [
  ['1', '2', '3'],
  ['4', '5', '6'],
  ['7', '8', '9'],
  [null, '0', 'del'],
]

const BackspaceIcon = () => (
  <svg className="w-5 h-5" viewBox="0 0 22 22" fill="none" stroke="currentColor" strokeWidth="1.8">
    <path d="M9 4H18a2 2 0 012 2v10a2 2 0 01-2 2H9l-6-7 6-7z" strokeLinejoin="round" />
    <path d="M13 9l4 4M17 9l-4 4" strokeLinecap="round" />
  </svg>
)

export default function CreatePin() {
  const navigate = useNavigate()
  const [pin, setPin] = useState([])

  const handleKey = (key) => {
    if (key === 'del') {
      setPin((p) => p.slice(0, -1))
    } else if (pin.length < PIN_LENGTH) {
      setPin((p) => [...p, key])
    }
  }

  const handleContinue = () => {
    sessionStorage.setItem('setup_pin', pin.join(''))
    navigate('/set-fingerprint')
  }

  return (
    <OnboardingLayout title="Create New Pin">
      {/* Subtitle */}
      <p className="text-center text-silver text-sm mb-10 px-6">
        Add a Pin Number to Make Your Account more Secure
      </p>

      {/* PIN display boxes — readOnly, driven by numpad */}
      <div className="flex justify-center gap-3 mb-10">
        {Array.from({ length: PIN_LENGTH }).map((_, i) => {
          const filled = i < pin.length
          return (
            <div
              key={i}
              className={[
                'size-14 rounded-xl border-2 flex items-center justify-center transition-all duration-150',
                filled ? 'border-brand bg-brand/5' : 'border-border bg-white',
              ].join(' ')}
            >
              {filled && (
                <span className="w-3 h-3 rounded-full bg-brand" />
              )}
            </div>
          )
        })}
      </div>

      {/* Custom numpad */}
      <div className="grid grid-cols-3 gap-3 mb-10">
        {NUMPAD.flat().map((key, idx) => {
          if (key === null) {
            return <div key={idx} />
          }
          if (key === 'del') {
            return (
              <button
                key={idx}
                type="button"
                onClick={() => handleKey('del')}
                className="h-14 rounded-xl bg-surface hover:bg-border/70 active:scale-95 flex items-center justify-center text-navy transition-all"
                aria-label="Backspace"
              >
                <BackspaceIcon />
              </button>
            )
          }
          return (
            <button
              key={idx}
              type="button"
              onClick={() => handleKey(key)}
              className="h-14 rounded-xl bg-surface hover:bg-border/70 active:scale-95 text-navy text-xl font-semibold transition-all"
            >
              {key}
            </button>
          )
        })}
      </div>

      <Button
        variant="primary"
        fullWidth
        size="lg"
        disabled={pin.length < PIN_LENGTH}
        onClick={handleContinue}
        className="rounded-xl"
        rightIcon={<IconArrowRight />}
      >
        Continue
      </Button>
    </OnboardingLayout>
  )
}
