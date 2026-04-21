import { useRef, useState } from 'react'

export default function PinInput({ length = 4, onChange, error }) {
  const [values, setValues] = useState(Array(length).fill(''))
  const inputs = useRef([])

  const focusNext = (i) => inputs.current[i + 1]?.focus()
  const focusPrev = (i) => inputs.current[i - 1]?.focus()

  const handleChange = (e, i) => {
    const char = e.target.value.replace(/\D/g, '').slice(-1)
    const next = [...values]
    next[i] = char
    setValues(next)
    onChange?.(next.join(''))
    if (char) focusNext(i)
  }

  const handleKeyDown = (e, i) => {
    if (e.key === 'Backspace') {
      if (values[i]) {
        const next = [...values]
        next[i] = ''
        setValues(next)
        onChange?.(next.join(''))
      } else {
        focusPrev(i)
      }
    } else if (e.key === 'ArrowLeft') {
      focusPrev(i)
    } else if (e.key === 'ArrowRight') {
      focusNext(i)
    }
  }

  const handlePaste = (e) => {
    e.preventDefault()
    const pasted = e.clipboardData.getData('text').replace(/\D/g, '').slice(0, length)
    const next = [...values]
    pasted.split('').forEach((char, i) => { next[i] = char })
    setValues(next)
    onChange?.(next.join(''))
    inputs.current[Math.min(pasted.length, length - 1)]?.focus()
  }

  const borderClass = error
    ? 'border-danger focus:ring-danger/30 focus:border-danger'
    : 'border-border focus:ring-brand/20 focus:border-brand'

  return (
    <div className="flex flex-col items-start gap-1.5">
      <div className="flex gap-3">
        {values.map((val, i) => (
          <input
            key={i}
            ref={(el) => (inputs.current[i] = el)}
            type="text"
            inputMode="numeric"
            maxLength={1}
            value={val}
            onChange={(e) => handleChange(e, i)}
            onKeyDown={(e) => handleKeyDown(e, i)}
            onPaste={handlePaste}
            className={[
              'size-13 rounded-xl border bg-white text-center text-xl font-bold text-navy',
              'outline-none transition-all duration-150 focus:ring-2 caret-transparent',
              borderClass,
              val ? 'border-brand' : '',
            ]
              .filter(Boolean)
              .join(' ')}
          />
        ))}
      </div>
      {error && <p className="text-xs text-danger">{error}</p>}
    </div>
  )
}
