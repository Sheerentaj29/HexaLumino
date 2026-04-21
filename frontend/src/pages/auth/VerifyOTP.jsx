import { useEffect, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Button from '../../components/ui/Button'
import PinInput from '../../components/ui/PinInput'
import { IconArrowLeft, IconArrowRight } from '../../components/ui/icons'
import AuthLayout from './_AuthLayout'
import { authService } from '../../services/authService'

const COUNTDOWN_START = 59

export default function VerifyOTP() {
  const navigate = useNavigate()
  const [pin, setPin] = useState('')
  const [countdown, setCountdown] = useState(COUNTDOWN_START)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const intervalRef = useRef(null)

  const contact = sessionStorage.getItem('reset_contact') || ''
  const method = sessionStorage.getItem('reset_method') || 'email'
  const maskedDisplay =
    method === 'email'
      ? contact.replace(/(.{2})(.+)(@.+)/, '$1***$3')
      : contact.replace(/(\+\d{1,3})\s?\|?\s?(\d{3})(\d{3})(\d{4})/, '$1 | ***-***-$4')

  // Countdown timer
  useEffect(() => {
    intervalRef.current = setInterval(() => {
      setCountdown((c) => {
        if (c <= 1) { clearInterval(intervalRef.current); return 0 }
        return c - 1
      })
    }, 1000)
    return () => clearInterval(intervalRef.current)
  }, [])

  const restartCountdown = () => {
    setCountdown(COUNTDOWN_START)
    clearInterval(intervalRef.current)
    intervalRef.current = setInterval(() => {
      setCountdown((c) => {
        if (c <= 1) { clearInterval(intervalRef.current); return 0 }
        return c - 1
      })
    }, 1000)
  }

  const handleVerify = async () => {
    if (pin.length < 4) { setError('Enter the 4-digit code'); return }
    setError('')
    setLoading(true)
    try {
      const data = await authService.verifyOtp(pin, contact)
      sessionStorage.setItem('reset_token', data.reset_token)
      navigate('/reset-password')
    } catch (err) {
      setError(err.response?.data?.detail || 'Invalid or expired OTP.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <AuthLayout>
      {/* Back */}
      <button
        onClick={() => navigate(-1)}
        className="flex items-center gap-1 text-navy hover:text-brand transition-colors mb-8 -ml-1 self-start"
      >
        <IconArrowLeft />
      </button>

      <h1 className="text-2xl font-bold text-navy mb-1">Forgot Password</h1>
      <p className="text-silver text-sm mb-10">
        Code has been sent to{' '}
        <span className="text-navy font-medium">{maskedDisplay || '(+1) ***-***-529'}</span>
      </p>

      {/* PIN boxes */}
      <div className="flex justify-center mb-8">
        <PinInput
          length={4}
          onChange={setPin}
          error={error}
        />
      </div>

      {/* Resend countdown */}
      <div className="text-center mb-10">
        {countdown > 0 ? (
          <p className="text-silver text-sm">
            Resend Code in{' '}
            <span className="text-navy font-semibold">
              {String(countdown).padStart(2, '0')}s
            </span>
          </p>
        ) : (
          <button
            onClick={restartCountdown}
            className="text-cta text-sm font-semibold hover:underline"
          >
            Resend Code
          </button>
        )}
      </div>

      <Button
        variant="primary"
        fullWidth
        size="lg"
        loading={loading}
        onClick={handleVerify}
        className="rounded-xl"
        rightIcon={<IconArrowRight />}
      >
        Verify
      </Button>
    </AuthLayout>
  )
}
