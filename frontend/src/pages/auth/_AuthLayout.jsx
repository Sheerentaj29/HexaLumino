/**
 * Shared mobile-first shell for Register / Login / ForgotPassword / ResetPassword.
 * Max-width 430px, centered, white background, padded.
 */
export default function AuthLayout({ children }) {
  return (
    <div className="min-h-screen bg-offwhite flex items-start justify-center">
      <div className="w-full max-w-[430px] min-h-screen bg-white px-6 pt-8 pb-10 flex flex-col">
        {children}
      </div>
    </div>
  )
}
