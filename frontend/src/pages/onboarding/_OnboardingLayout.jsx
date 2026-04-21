import { useNavigate } from 'react-router-dom'
import { IconArrowLeft } from '../../components/ui/icons'

export default function OnboardingLayout({ title, children, onBack }) {
  const navigate = useNavigate()

  return (
    <div className="min-h-screen bg-offwhite flex items-start justify-center">
      <div className="w-full max-w-[430px] min-h-screen bg-white px-6 pt-8 pb-10 flex flex-col">
        {/* Header */}
        <div className="flex flex-col mb-6">
          <div className="flex items-center justify-between mb-4">
            <button
              onClick={onBack ?? (() => navigate(-1))}
              className="flex items-center justify-center w-9 h-9 rounded-full hover:bg-surface text-navy transition-colors"
              aria-label="Go back"
            >
              <IconArrowLeft />
            </button>
            <img src="/logo.png" alt="Hexaware Lumino" className="w-9 h-9 object-contain" draggable={false} />
          </div>
          <h1 className="text-lg font-bold text-navy text-center">{title}</h1>
        </div>
        {children}
      </div>
    </div>
  )
}
