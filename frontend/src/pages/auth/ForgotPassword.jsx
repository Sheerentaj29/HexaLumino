import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Button from '../../components/ui/Button'
import { IconArrowLeft, IconEnvelope, IconPhone, IconArrowRight } from '../../components/ui/icons'
import AuthLayout from './_AuthLayout'
import { authService } from '../../services/authService'

const DEMO_EMAIL = 'p*****@gmail.com'
const DEMO_PHONE = '+1 | ***-***-5529'

export default function ForgotPassword() {
  const navigate = useNavigate()
  const [selected, setSelected] = useState('email')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleContinue = async () => {
    setError('')
    setLoading(true)
    try {
      await authService.forgotPassword(
        selected,
        selected === 'email' ? 'priya@hexaware.com' : '+15005550010'
      )
      // Store contact method so VerifyOTP can show the right masked value
      sessionStorage.setItem('reset_method', selected)
      sessionStorage.setItem('reset_contact', selected === 'email' ? 'priya@hexaware.com' : '+15005550010')
      navigate('/verify-otp')
    } catch (err) {
      setError(err.response?.data?.detail || 'Something went wrong. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  const ContactCard = ({ type, icon: Icon, label, masked }) => {
    const active = selected === type
    return (
      <button
        type="button"
        onClick={() => setSelected(type)}
        className={[
          'w-full flex items-center gap-4 px-4 py-4 rounded-2xl border-2 transition-all text-left',
          active
            ? 'border-brand bg-brand/5'
            : 'border-border bg-white hover:border-brand/40',
        ].join(' ')}
      >
        {/* Radio ring */}
        <span
          className={[
            'w-5 h-5 rounded-full border-2 flex items-center justify-center shrink-0 transition-all',
            active ? 'border-brand' : 'border-border',
          ].join(' ')}
        >
          {active && <span className="w-2.5 h-2.5 rounded-full bg-brand" />}
        </span>

        {/* Icon bubble */}
        <span
          className={[
            'w-10 h-10 rounded-xl flex items-center justify-center shrink-0',
            active ? 'bg-brand/10 text-brand' : 'bg-surface text-silver',
          ].join(' ')}
        >
          <Icon className="w-5 h-5" />
        </span>

        {/* Text */}
        <div>
          <p className={['text-sm font-semibold', active ? 'text-navy' : 'text-silver'].join(' ')}>
            {masked}
          </p>
          <p className="text-xs text-silver mt-0.5">{label}</p>
        </div>
      </button>
    )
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
      <p className="text-silver text-sm mb-8">
        Select which contact detail should we use to reset your password.
      </p>

      {error && (
        <div className="mb-4 px-4 py-3 rounded-xl bg-danger/8 border border-danger/20 text-danger text-sm">
          {error}
        </div>
      )}

      <div className="flex flex-col gap-4 mb-10">
        <ContactCard
          type="email"
          icon={IconEnvelope}
          label="Via Email"
          masked={DEMO_EMAIL}
        />
        <ContactCard
          type="sms"
          icon={IconPhone}
          label="Via SMS"
          masked={DEMO_PHONE}
        />
      </div>

      <Button
        variant="primary"
        fullWidth
        size="lg"
        loading={loading}
        onClick={handleContinue}
        className="rounded-xl"
        rightIcon={<IconArrowRight />}
      >
        Continue
      </Button>
    </AuthLayout>
  )
}
