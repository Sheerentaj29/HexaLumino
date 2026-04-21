import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import Button from '../../components/ui/Button'
import Input from '../../components/ui/Input'
import { IconEnvelope, IconLock, IconEye, IconEyeOff, IconArrowRight } from '../../components/ui/icons'
import { OrDivider, SocialRow } from './_SocialRow'
import AuthLayout from './_AuthLayout'
import AuthLogo from './_AuthLogo'
import { useAuth } from '../../context/AuthContext'

export default function Login() {
  const navigate = useNavigate()
  const { login } = useAuth()
  const [form, setForm] = useState({ email: '', password: '' })
  const [showPw, setShowPw] = useState(false)
  const [remember, setRemember] = useState(false)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const set = (field) => (e) => setForm((f) => ({ ...f, [field]: e.target.value }))

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)
    try {
      await login(form.email, form.password)
      if (remember) localStorage.setItem('remembered_email', form.email)
      navigate('/home')
    } catch (err) {
      setError(err.response?.data?.detail || 'Invalid email or password.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <AuthLayout>
      <AuthLogo />

      <h1 className="text-2xl font-bold text-navy mb-1">Let&rsquo;s Sign In.!</h1>
      <p className="text-silver text-sm mb-7">Login to Your Account to Continue your Courses</p>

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
          autoComplete="current-password"
        />

        {/* Remember me + Forgot password */}
        <div className="flex items-center justify-between">
          <label className="flex items-center gap-2 cursor-pointer select-none">
            <span
              onClick={() => setRemember((v) => !v)}
              className={[
                'w-5 h-5 rounded flex items-center justify-center border-2 shrink-0 transition-all',
                remember
                  ? 'bg-brand border-brand'
                  : 'bg-white border-border hover:border-brand',
              ].join(' ')}
            >
              {remember && (
                <svg width="11" height="9" viewBox="0 0 11 9" fill="none">
                  <path d="M1 4.5l3 3L10 1" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              )}
            </span>
            <span className="text-silver text-sm">Remember Me</span>
          </label>

          <Link to="/forgot-password" className="text-cta text-sm font-medium hover:underline">
            Forgot Password?
          </Link>
        </div>

        <Button
          type="submit"
          variant="primary"
          fullWidth
          size="lg"
          loading={loading}
          className="rounded-xl mt-1"
          rightIcon={<IconArrowRight />}
        >
          Sign In
        </Button>
      </form>

      <OrDivider />
      <SocialRow />

      <p className="text-center text-sm text-silver mt-8">
        Don&rsquo;t have an Account?{' '}
        <Link to="/register" className="text-cta font-semibold hover:underline">
          SIGN UP
        </Link>
      </p>
    </AuthLayout>
  )
}
