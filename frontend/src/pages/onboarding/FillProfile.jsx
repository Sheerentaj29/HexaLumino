import { useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Button from '../../components/ui/Button'
import Input from '../../components/ui/Input'
import { IconEnvelope, IconArrowRight } from '../../components/ui/icons'
import OnboardingLayout from './_OnboardingLayout'
import { profileService } from '../../services/profileService'

// ── inline SVGs ──────────────────────────────────────────────────────────────

const IconCalendar = () => (
  <svg className="w-4 h-4" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.6">
    <rect x="2" y="4" width="16" height="14" rx="2" />
    <path d="M6 2v4M14 2v4M2 9h16" strokeLinecap="round" />
  </svg>
)

const IconChevronDown = () => (
  <svg className="w-4 h-4" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M5 8l5 5 5-5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
)

const IconPencil = () => (
  <svg className="w-3.5 h-3.5" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.8">
    <path d="M11 2l3 3-8 8H3v-3l8-8z" strokeLinejoin="round" />
  </svg>
)

const PersonSilhouette = () => (
  <svg viewBox="0 0 80 80" fill="none" className="w-16 h-16 text-silver/60">
    <circle cx="40" cy="28" r="14" fill="currentColor" />
    <path d="M12 72c0-15.464 12.536-28 28-28s28 12.536 28 28" fill="currentColor" />
  </svg>
)

// ── constants ─────────────────────────────────────────────────────────────────

const GENDERS = ['Male', 'Female', 'Prefer not to say']
const GENDER_VALUES = { Male: 'male', Female: 'female', 'Prefer not to say': 'prefer_not_to_say' }

const INTEREST_OPTIONS = [
  'Data Science',
  'Software Development',
  'AI',
  'Cloud Technology',
  'Cybersecurity',
  'Project Management',
  'Soft Skills',
]

const YEAR_OPTIONS = ['1st', '2nd', '3rd', '4th', 'Working Professional']

// ── component ─────────────────────────────────────────────────────────────────

export default function FillProfile() {
  const navigate = useNavigate()
  const fileRef = useRef(null)

  const [avatar, setAvatar] = useState(null)
  const [form, setForm] = useState({
    full_name: '',
    nick_name: '',
    date_of_birth: '',
    email: '',
    phone: '',
    gender: '',
    college_name: '',
    year_of_study: '',
  })
  const [selectedInterests, setSelectedInterests] = useState([])
  const [genderOpen, setGenderOpen] = useState(false)
  const [yearOpen, setYearOpen] = useState(false)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const set = (field) => (e) => setForm((f) => ({ ...f, [field]: e.target.value }))

  const handleAvatar = (e) => {
    const file = e.target.files?.[0]
    if (file) setAvatar(URL.createObjectURL(file))
  }

  const toggleInterest = (interest) => {
    setSelectedInterests((prev) =>
      prev.includes(interest)
        ? prev.filter((i) => i !== interest)
        : [...prev, interest]
    )
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)
    try {
      const payload = {
        full_name: form.full_name,
        ...(form.nick_name && { nick_name: form.nick_name }),
        ...(form.date_of_birth && { date_of_birth: form.date_of_birth }),
        ...(form.phone && { phone: form.phone }),
        ...(form.gender && { gender: GENDER_VALUES[form.gender] }),
        ...(form.college_name && { college_name: form.college_name }),
        ...(form.year_of_study && { year_of_study: form.year_of_study }),
        ...(selectedInterests.length > 0 && { interests: selectedInterests }),
      }
      await profileService.setupProfile(payload)
      navigate('/create-pin')
    } catch (err) {
      const detail = err.response?.data?.detail
      setError(
        Array.isArray(detail)
          ? detail.map((d) => d.msg).join(', ')
          : detail || 'Failed to save profile. Please try again.'
      )
    } finally {
      setLoading(false)
    }
  }

  return (
    <OnboardingLayout title="Fill Your Profile">
      <form onSubmit={handleSubmit} className="flex flex-col gap-4 flex-1">

        {/* Avatar */}
        <div className="flex justify-center mb-2">
          <div className="relative">
            <div className="size-24 rounded-full border-2 border-border bg-surface flex items-center justify-center overflow-hidden">
              {avatar
                ? <img src={avatar} alt="avatar" className="w-full h-full object-cover" />
                : <PersonSilhouette />
              }
            </div>
            <button
              type="button"
              onClick={() => fileRef.current?.click()}
              className="absolute bottom-0 right-0 w-7 h-7 rounded-full bg-brand text-white flex items-center justify-center shadow-md hover:bg-darkblue transition-colors"
              aria-label="Change avatar"
            >
              <IconPencil />
            </button>
            <input
              ref={fileRef}
              type="file"
              accept="image/*"
              className="hidden"
              onChange={handleAvatar}
            />
          </div>
        </div>

        {error && (
          <div className="px-4 py-3 rounded-xl bg-danger/8 border border-danger/20 text-danger text-sm">
            {error}
          </div>
        )}

        {/* Full Name */}
        <Input
          placeholder="Full Name"
          required
          value={form.full_name}
          onChange={set('full_name')}
          autoComplete="name"
        />

        {/* Nick Name */}
        <Input
          placeholder="Nick Name"
          value={form.nick_name}
          onChange={set('nick_name')}
        />

        {/* Date of Birth */}
        <Input
          placeholder="Date of Birth"
          type="date"
          value={form.date_of_birth}
          onChange={set('date_of_birth')}
          leftIcon={<IconCalendar />}
        />

        {/* Email */}
        <Input
          placeholder="Email"
          type="email"
          value={form.email}
          onChange={set('email')}
          leftIcon={<IconEnvelope />}
          autoComplete="email"
        />

        {/* Phone — flag selector + input */}
        <div className="flex gap-2 items-start">
          <div className="flex items-center gap-1.5 h-[42px] px-3 rounded-lg border border-border bg-white text-sm text-navy font-medium shrink-0 select-none">
            <span className="text-base">🇮🇳</span>
            <span className="text-silver">+91</span>
          </div>
          <Input
            placeholder="Phone number"
            type="tel"
            value={form.phone}
            onChange={set('phone')}
            className="flex-1"
            autoComplete="tel"
          />
        </div>

        {/* Gender custom select */}
        <div className="relative">
          <button
            type="button"
            onClick={() => { setGenderOpen((o) => !o); setYearOpen(false) }}
            className={[
              'w-full flex items-center justify-between px-3.5 py-2.5 rounded-lg border text-sm transition-all',
              genderOpen ? 'border-brand ring-2 ring-brand/20' : 'border-border',
              form.gender ? 'text-navy' : 'text-silver',
            ].join(' ')}
          >
            <span>{form.gender || 'Gender'}</span>
            <span className={['text-silver transition-transform duration-150', genderOpen ? 'rotate-180' : ''].join(' ')}>
              <IconChevronDown />
            </span>
          </button>
          {genderOpen && (
            <div className="absolute z-20 top-full left-0 right-0 mt-1 bg-white border border-border rounded-xl shadow-dropdown overflow-hidden">
              {GENDERS.map((g) => (
                <button
                  key={g}
                  type="button"
                  onClick={() => { setForm((f) => ({ ...f, gender: g })); setGenderOpen(false) }}
                  className={[
                    'w-full text-left px-4 py-3 text-sm transition-colors',
                    form.gender === g ? 'bg-brand/8 text-brand font-semibold' : 'text-navy hover:bg-surface',
                  ].join(' ')}
                >
                  {g}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* College / University */}
        <Input
          placeholder="College / University Name"
          value={form.college_name}
          onChange={set('college_name')}
        />

        {/* Year of Study */}
        <div className="relative">
          <button
            type="button"
            onClick={() => { setYearOpen((o) => !o); setGenderOpen(false) }}
            className={[
              'w-full flex items-center justify-between px-3.5 py-2.5 rounded-lg border text-sm transition-all',
              yearOpen ? 'border-brand ring-2 ring-brand/20' : 'border-border',
              form.year_of_study ? 'text-navy' : 'text-silver',
            ].join(' ')}
          >
            <span>{form.year_of_study || 'Year of Study'}</span>
            <span className={['text-silver transition-transform duration-150', yearOpen ? 'rotate-180' : ''].join(' ')}>
              <IconChevronDown />
            </span>
          </button>
          {yearOpen && (
            <div className="absolute z-20 top-full left-0 right-0 mt-1 bg-white border border-border rounded-xl shadow-dropdown overflow-hidden">
              {YEAR_OPTIONS.map((y) => (
                <button
                  key={y}
                  type="button"
                  onClick={() => { setForm((f) => ({ ...f, year_of_study: y })); setYearOpen(false) }}
                  className={[
                    'w-full text-left px-4 py-3 text-sm transition-colors',
                    form.year_of_study === y ? 'bg-brand/8 text-brand font-semibold' : 'text-navy hover:bg-surface',
                  ].join(' ')}
                >
                  {y}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Area of Interest — multi-select chips */}
        <div>
          <p className="text-xs font-medium text-silver mb-2">Area of Interest</p>
          <div className="flex flex-wrap gap-2">
            {INTEREST_OPTIONS.map((interest) => {
              const selected = selectedInterests.includes(interest)
              return (
                <button
                  key={interest}
                  type="button"
                  onClick={() => toggleInterest(interest)}
                  className={[
                    'px-3 py-1.5 rounded-full text-xs font-medium transition-all border',
                    selected
                      ? 'bg-brand text-white border-brand'
                      : 'bg-surface text-silver border-transparent hover:border-border',
                  ].join(' ')}
                >
                  {interest}
                </button>
              )
            })}
          </div>
        </div>

        <div className="flex-1" />

        <Button
          type="submit"
          variant="primary"
          fullWidth
          size="lg"
          loading={loading}
          className="rounded-xl"
          rightIcon={<IconArrowRight />}
        >
          Continue
        </Button>
      </form>
    </OnboardingLayout>
  )
}
