import { useGoogleLogin } from '@react-oauth/google'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import { GoogleIcon, AppleIcon } from '../../components/ui/icons'

export function OrDivider() {
  return (
    <div className="flex items-center gap-3 my-5">
      <div className="flex-1 h-px bg-border" />
      <span className="text-silver text-xs font-medium">Or Continue With</span>
      <div className="flex-1 h-px bg-border" />
    </div>
  )
}

export function SocialRow() {
  const navigate = useNavigate()
  const { googleLogin } = useAuth()

  const handleGoogleSuccess = async (tokenResponse) => {
    try {
      // Send the access token to backend for verification/user creation
      await googleLogin({ credential: tokenResponse.access_token })
      navigate('/home')
    } catch {
      alert('Google login failed. Please ensure the backend is configured with your Client ID.')
    }
  }

  const login = useGoogleLogin({
    onSuccess: handleGoogleSuccess,
    onError: () => alert('Google Selection Failed'),
  })

  return (
    <div className="flex justify-center gap-4">
      <button
        type="button"
        onClick={() => login()}
        className="w-12 h-12 rounded-full border border-border bg-white flex items-center justify-center hover:bg-surface hover:border-brand transition-all shadow-sm"
        aria-label="Continue with Google"
      >
        <GoogleIcon />
      </button>
      <button
        type="button"
        className="w-12 h-12 rounded-full border border-border bg-white flex items-center justify-center hover:bg-surface hover:border-brand transition-all shadow-sm"
        aria-label="Continue with Apple"
      >
        <AppleIcon className="w-5 h-5 text-navy" />
      </button>
    </div>
  )
}
