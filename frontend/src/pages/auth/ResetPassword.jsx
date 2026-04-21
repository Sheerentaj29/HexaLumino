import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Button from '../../components/ui/Button'
import Input from '../../components/ui/Input'
import { IconLock, IconEye, IconEyeOff, IconArrowLeft, IconArrowRight } from '../../components/ui/icons'
import AuthLayout from './_AuthLayout'
import { authService } from '../../services/authService'

export default function ResetPassword() {
  const navigate = useNavigate()
  const [form, setForm] = useState({ password: '', confirm: '' })
  const [show, setShow] = useState({ password: false, confirm: false })
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const set = (field) => (e) => setForm((f) => ({ ...f, [field]: e.target.value }))
  const toggleShow = (field) => setShow((s) => ({ ...s, [field]: !s[field] }))

  const EyeToggle = ({ field }) => (
    <button
      type="button"
      onClick={() => toggleShow(field)}
      className="text-silver hover:text-navy transition-colors"
      aria-label={show[field] ? 'Hide' : 'Show'}
    >
      {show[field] ? <IconEyeOff /> : <IconEye />}
    </button>
  )

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (form.password !== form.confirm) {
      setError('Passwords do not match')
      return
    }
    if (form.password.length < 8) {
      setError('Password must be at least 8 characters')
      return
    }
    setError('')
    setLoading(true)
    try {
      const resetToken = sessionStorage.getItem('reset_token')
      await authService.resetPassword(form.password, form.confirm, resetToken)
      sessionStorage.removeItem('reset_token')
      sessionStorage.removeItem('reset_contact')
      sessionStorage.removeItem('reset_method')
      navigate('/auth-success')
    } catch (err) {
      setError(err.response?.data?.detail || 'Failed to reset password. Please try again.')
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

      <h1 className="text-2xl font-bold text-navy mb-1">Create New Password</h1>
      <p className="text-silver text-sm mb-8">
        Your new password must be different from previously used passwords.
      </p>

      {error && (
        <div className="mb-4 px-4 py-3 rounded-xl bg-danger/8 border border-danger/20 text-danger text-sm">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <Input
          placeholder="New Password"
          type={show.password ? 'text' : 'password'}
          required
          value={form.password}
          onChange={set('password')}
          leftIcon={<IconLock />}
          rightIcon={<EyeToggle field="password" />}
          autoComplete="new-password"
        />

        <Input
          placeholder="Confirm Password"
          type={show.confirm ? 'text' : 'password'}
          required
          value={form.confirm}
          onChange={set('confirm')}
          leftIcon={<IconLock />}
          rightIcon={<EyeToggle field="confirm" />}
          autoComplete="new-password"
        />

        {/* Password strength hints */}
        <ul className="text-xs text-silver space-y-1 px-1">
          <li className={form.password.length >= 8 ? 'text-brand' : ''}>
            {form.password.length >= 8 ? '✓' : '·'} At least 8 characters
          </li>
          <li className={form.password === form.confirm && form.confirm ? 'text-brand' : ''}>
            {form.password === form.confirm && form.confirm ? '✓' : '·'} Passwords match
          </li>
        </ul>

        <Button
          type="submit"
          variant="primary"
          fullWidth
          size="lg"
          loading={loading}
          className="rounded-xl mt-2"
          rightIcon={<IconArrowRight />}
        >
          Continue
        </Button>
      </form>
    </AuthLayout>
  )
}
