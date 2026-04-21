import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import Button from '../../components/ui/Button'
import Input from '../../components/ui/Input'
import { IconEnvelope, IconLock, IconEye, IconEyeOff, IconArrowRight } from '../../components/ui/icons'
import { OrDivider, SocialRow } from './_SocialRow'
import AuthLayout from './_AuthLayout'
import AuthLogo from './_AuthLogo'
import { useAuth } from '../../context/AuthContext'

export default function Register() {
  const navigate = useNavigate()
  const { register } = useAuth()
  const [form, setForm] = useState({ email: '', password: '' })
  const [showPw, setShowPw] = useState(false)
  const [agreed, setAgreed] = useState(false)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const set = (field) => (e) => setForm((f) => ({ ...f, [field]: e.target.value }))

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!agreed) { setError('Please agree to Terms & Conditions'); return }
    setError('')
    setLoading(true)
    try {
      await register({
        email: form.email,
        password: form.password,
        full_name: form.email.split('@')[0],
      })
      // Store email so VerifyEmailOTP can use it
      sessionStorage.setItem('signup_email', form.email)
      navigate('/verify-email-otp')
    } catch (err) {
      const detail = err.response?.data?.detail
      const msg = Array.isArray(detail)
        ? detail.map((d) => d.msg).join(', ')
        : detail || 'Registration failed. Please try again.'
      setError(msg)
    } finally {
      setLoading(false)
    }
  }

  return (
    <AuthLayout>
      <AuthLogo />

      <h1 className="text-2xl font-bold text-navy mb-1">Getting Started.!</h1>
      <p className="text-silver text-sm mb-7">Create an Account to Continue your Courses</p>

      {error && (
        <div className="mb-4 px-4 py-3 rounded-xl bg-danger/8 border border-danger/20 text-danger text-sm">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <Input
          label=""
          placeholder="Email"
          type="email"
          required
          value={form.email}
          onChange={set('email')}
          leftIcon={<IconEnvelope />}
          autoComplete="email"
        />

        <Input
          label=""
          placeholder="Password"
          type={showPw ? 'text' : 'password'}
          required
          value={form.password}
          onChange={set('password')}
          leftIcon={<IconLock />}
          rightIcon={
            <button
              type="button"
              onClick={() => setShowPw((v) => !v)}
              className="text-silver hover:text-navy transition-colors"
              aria-label={showPw ? 'Hide password' : 'Show password'}
            >
              {showPw ? <IconEyeOff /> : <IconEye />}
            </button>
          }
          autoComplete="new-password"
        />

        {/* Terms checkbox */}
        <label className="flex items-center gap-3 cursor-pointer select-none">
          <span
            onClick={() => setAgreed((v) => !v)}
            className={[
              'w-5 h-5 rounded flex items-center justify-center border-2 shrink-0 transition-all',
              agreed
                ? 'bg-brand border-brand'
                : 'bg-white border-border hover:border-brand',
            ].join(' ')}
          >
            {agreed && (
              <svg width="11" height="9" viewBox="0 0 11 9" fill="none">
                <path d="M1 4.5l3 3L10 1" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            )}
          </span>
          <span className="text-silver text-sm">Agree to Terms &amp; Conditions</span>
        </label>

        <Button
          type="submit"
          variant="primary"
          fullWidth
          size="lg"
          loading={loading}
          className="rounded-xl mt-1"
          rightIcon={<IconArrowRight />}
        >
          Sign Up
        </Button>
      </form>

      <OrDivider />
      <SocialRow />

      <p className="text-center text-sm text-silver mt-8">
        Already have an Account?{' '}
        <Link to="/login" className="text-cta font-semibold hover:underline">
          SIGN IN
        </Link>
      </p>
    </AuthLayout>
  )
}
