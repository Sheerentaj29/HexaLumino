import { useGoogleLogin } from '@react-oauth/google'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import Button from '../../components/ui/Button'

const GoogleIcon = () => (
  <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
    <path d="M19.6 10.23c0-.68-.06-1.36-.18-2H10v3.79h5.39a4.61 4.61 0 01-2 3.03v2.5h3.23c1.89-1.74 2.98-4.3 2.98-7.32z" fill="#4285F4" />
    <path d="M10 20c2.7 0 4.96-.9 6.62-2.44l-3.23-2.5c-.9.6-2.04.96-3.39.96-2.6 0-4.8-1.76-5.59-4.12H1.07v2.58A10 10 0 0010 20z" fill="#34A853" />
    <path d="M4.41 11.9A6 6 0 014.1 10c0-.66.11-1.3.31-1.9V5.52H1.07A10 10 0 000 10c0 1.61.39 3.14 1.07 4.48l3.34-2.58z" fill="#FBBC05" />
    <path d="M10 3.96c1.47 0 2.79.5 3.83 1.5l2.86-2.86C14.96.9 12.7 0 10 0A10 10 0 001.07 5.52l3.34 2.58C5.2 5.72 7.4 3.96 10 3.96z" fill="#EA4335" />
  </svg>
)

const AppleIcon = () => (
  <svg width="20" height="20" viewBox="0 0 20 20" fill="currentColor">
    <path d="M14.94 10.54c-.02-2.1 1.72-3.12 1.8-3.17a3.9 3.9 0 00-3.08-1.67c-1.3-.13-2.56.77-3.22.77-.67 0-1.68-.75-2.77-.73-1.42.02-2.74.83-3.47 2.1-1.49 2.58-.38 6.38 1.06 8.47.71 1.02 1.55 2.16 2.65 2.12 1.07-.04 1.47-.69 2.76-.69 1.28 0 1.65.69 2.77.67 1.14-.02 1.87-1.03 2.57-2.06.51-.73.9-1.55 1.13-2.4a3.76 3.76 0 01-2.2-3.41zM12.76 4.22a3.74 3.74 0 00.86-2.7A3.82 3.82 0 0011.14 2.6a3.57 3.57 0 00-.89 2.59 3.16 3.16 0 002.51-.97z" />
  </svg>
)

export default function AuthGateway() {
  const navigate = useNavigate()
  const { googleLogin } = useAuth()

  const handleGoogleSuccess = async (tokenResponse) => {
    try {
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
    <div className="flex flex-col items-center justify-center min-h-screen bg-white px-6">
      <div className="w-full max-w-sm">
        {/* Heading */}
        <div className="text-center mb-10">
          <h1 className="text-3xl font-bold text-navy">Let&rsquo;s you in</h1>
        </div>

        {/* Social sign-in options */}
        <div className="flex flex-col gap-3 mb-6">
          <button
            onClick={() => login()}
            className="w-full flex items-center justify-center gap-3 px-5 py-3.5 rounded-xl border border-border bg-white text-navy text-sm font-medium hover:bg-surface hover:border-brand transition-all"
          >
            <GoogleIcon />
            Continue with Google
          </button>
          <button className="w-full flex items-center justify-center gap-3 px-5 py-3.5 rounded-xl border border-border bg-white text-navy text-sm font-medium hover:bg-surface hover:border-brand transition-all">
            <AppleIcon />
            Continue with Apple
          </button>
        </div>

        {/* OR divider */}
        <div className="flex items-center gap-3 mb-6">
          <div className="flex-1 h-px bg-border" />
          <span className="text-silver text-xs font-medium">( Or )</span>
          <div className="flex-1 h-px bg-border" />
        </div>

        {/* Sign in with account */}
        <Button
          variant="primary"
          fullWidth
          size="lg"
          className="rounded-xl"
          onClick={() => navigate('/login')}
          rightIcon={
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
              <path d="M3 9h12M10 4l5 5-5 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          }
        >
          Sign In with Your Account
        </Button>

        {/* Register link */}
        <p className="text-center text-sm text-silver mt-8">
          Don&rsquo;t have an Account?{' '}
          <Link to="/register" className="text-cta font-semibold hover:underline">
            SIGN UP
          </Link>
        </p>
      </div>
    </div>
  )
}
