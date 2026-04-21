import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'

export default function AuthSuccess() {
  const navigate = useNavigate()

  useEffect(() => {
    const t = setTimeout(() => navigate('/home', { replace: true }), 3000)
    return () => clearTimeout(t)
  }, [navigate])

  return (
    /* Full-screen overlay */
    <div className="fixed inset-0 bg-navy/80 flex items-center justify-center px-6 z-50">
      {/* Modal card */}
      <div className="w-full max-w-sm bg-white rounded-3xl p-8 flex flex-col items-center text-center shadow-2xl">
        {/* Trophy illustration */}
        <div className="w-28 h-28 rounded-full bg-canary/20 flex items-center justify-center mb-6">
          <div className="w-20 h-20 rounded-full bg-canary/30 flex items-center justify-center">
            <span className="text-5xl" role="img" aria-label="trophy">🏆</span>
          </div>
        </div>

        <h2 className="text-2xl font-bold text-navy mb-3">Congratulations!</h2>
        <p className="text-silver text-sm leading-relaxed mb-8">
          Your Account is Ready. You will be redirected to the Home Page in a Few Seconds.
        </p>

        {/* Spinner */}
        <span className="w-10 h-10 rounded-full border-4 border-brand border-t-transparent animate-spin" />
      </div>
    </div>
  )
}
