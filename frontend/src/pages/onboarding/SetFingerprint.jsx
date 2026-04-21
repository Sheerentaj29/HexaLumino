import { useNavigate } from 'react-router-dom'
import Button from '../../components/ui/Button'
import { IconArrowRight } from '../../components/ui/icons'
import OnboardingLayout from './_OnboardingLayout'

// Detailed fingerprint SVG — concentric arc swirls
const FingerprintSVG = () => (
  <svg
    viewBox="0 0 120 120"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.8"
    strokeLinecap="round"
    className="w-28 h-28 text-cta"
  >
    {/* Core loop */}
    <path d="M60 52 C60 46 66 42 72 45 C80 49 80 60 72 66 C64 72 52 68 50 58 C48 46 56 36 68 34 C82 32 94 44 92 60 C90 76 76 88 60 88 C42 88 28 74 28 58 C28 40 42 26 60 26 C80 26 96 42 94 62" />
    {/* Middle ring */}
    <path d="M60 38 C72 38 82 48 80 62 C78 74 66 82 54 78 C42 74 36 62 40 50 C44 38 56 32 68 36" />
    {/* Outer arc 1 */}
    <path d="M40 28 C22 38 16 58 22 76 C28 92 46 102 64 100 C84 98 98 82 98 62" />
    {/* Outer arc 2 */}
    <path d="M32 20 C10 32 4 60 12 84 C20 104 44 116 68 114 C94 112 110 90 110 66" />
    {/* Bottom drip */}
    <path d="M60 88 C60 96 56 104 52 108" />
    <path d="M54 78 C50 88 44 96 40 102" />
  </svg>
)

// Corner bracket marks for the scanner frame
const ScannerCorners = () => (
  <>
    {/* top-left */}
    <span className="absolute top-0 left-0 w-8 h-8 border-t-2 border-l-2 border-border rounded-tl-2xl" />
    {/* top-right */}
    <span className="absolute top-0 right-0 w-8 h-8 border-t-2 border-r-2 border-border rounded-tr-2xl" />
    {/* bottom-left */}
    <span className="absolute bottom-0 left-0 w-8 h-8 border-b-2 border-l-2 border-border rounded-bl-2xl" />
    {/* bottom-right */}
    <span className="absolute bottom-0 right-0 w-8 h-8 border-b-2 border-r-2 border-border rounded-br-2xl" />
  </>
)

export default function SetFingerprint() {
  const navigate = useNavigate()

  return (
    <OnboardingLayout title="Set Your Fingerprint">
      {/* Subtitle */}
      <p className="text-center text-silver text-sm mb-12 px-4">
        Add a Fingerprint to make your Account more Secure
      </p>

      {/* Scanner box */}
      <div className="flex justify-center mb-6">
        <div className="relative w-52 h-52 flex items-center justify-center">
          {/* Dashed outer border */}
          <div className="absolute inset-0 rounded-3xl border-2 border-dashed border-border" />
          {/* Corner accents */}
          <ScannerCorners />
          {/* Fingerprint icon — pulsing */}
          <div className="animate-pulse">
            <FingerprintSVG />
          </div>
        </div>
      </div>

      {/* Helper text */}
      <p className="text-center text-silver text-sm px-8 mb-12 leading-relaxed">
        Please Put Your Finger on the Fingerprint Scanner to get Started.
      </p>

      {/* Spacer */}
      <div className="flex-1" />

      {/* Skip + Continue */}
      <div className="flex gap-3">
        <Button
          variant="outline"
          size="lg"
          className="flex-1 rounded-xl"
          onClick={() => navigate('/congratulations')}
        >
          Skip
        </Button>
        <Button
          variant="primary"
          size="lg"
          className="flex-1 rounded-xl"
          onClick={() => navigate('/congratulations')}
          rightIcon={<IconArrowRight />}
        >
          Continue
        </Button>
      </div>
    </OnboardingLayout>
  )
}
