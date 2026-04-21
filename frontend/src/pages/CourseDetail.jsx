import { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import api from '../lib/axios'
import { useAuth } from '../context/AuthContext'
import Badge from '../components/ui/Badge'
import Button from '../components/ui/Button'

const CATEGORY_VARIANT = {
  'Data Science':            'brand',
  'Software Development':    'cta',
  'Artificial Intelligence': 'accent',
  'Cloud Technology':        'honey',
  'Project Management':      'silver',
  'Cybersecurity':           'danger',
  'Soft Skills':             'canary',
}

const StarIcon = ({ filled = true }) => (
  <svg
    className={['w-4 h-4', filled ? 'text-honey fill-honey' : 'text-border fill-border'].join(' ')}
    viewBox="0 0 16 16"
  >
    <path d="M8 1l1.8 4.9H15l-4.2 3 1.6 5L8 11 3.6 14l1.6-5L1 6h5.2z" />
  </svg>
)

function StarRow({ rating }) {
  return (
    <div className="flex items-center gap-1">
      {[1, 2, 3, 4, 5].map((i) => (
        <StarIcon key={i} filled={i <= Math.round(rating)} />
      ))}
      <span className="ml-1 text-sm font-semibold text-navy">{rating?.toFixed(1)}</span>
    </div>
  )
}

function StatPill({ label, value }) {
  return (
    <div className="flex flex-col items-center px-5 py-3 bg-surface rounded-xl">
      <span className="text-base font-bold text-navy">{value}</span>
      <span className="text-xs text-silver mt-0.5">{label}</span>
    </div>
  )
}

function formatPrice(price) {
  if (price === 0) return 'Free'
  return `₹${price.toLocaleString('en-IN')}`
}

function formatStudents(n) {
  if (n >= 1000) return `${(n / 1000).toFixed(n % 1000 === 0 ? 0 : 1)}k`
  return String(n)
}

export default function CourseDetail() {
  const { id } = useParams()
  const { user } = useAuth()
  const navigate = useNavigate()
  const [course, setCourse] = useState(null)
  const [enrolling, setEnrolling] = useState(false)
  const [enrolled, setEnrolled] = useState(false)
  const [message, setMessage] = useState('')

  useEffect(() => {
    api.get(`/courses/${id}`).then((res) => setCourse(res.data))
  }, [id])

  const handleEnroll = async () => {
    if (!user) return navigate('/login')
    setEnrolling(true)
    try {
      await api.post(`/courses/${id}/enroll`)
      setEnrolled(true)
      setMessage('Successfully enrolled!')
    } catch (err) {
      setMessage(err.response?.data?.detail || 'Enrollment failed.')
    } finally {
      setEnrolling(false)
    }
  }

  if (!course) {
    return (
      <div className="flex items-center justify-center py-32">
        <span className="size-8 rounded-full border-4 border-brand border-t-transparent animate-spin" />
      </div>
    )
  }

  return (
    <div className="max-w-3xl mx-auto px-4 py-10">
      {/* Thumbnail */}
      {course.thumbnail_url ? (
        <img
          src={course.thumbnail_url}
          alt={course.title}
          className="w-full h-56 object-cover rounded-2xl mb-6"
        />
      ) : (
        <div className="w-full h-56 rounded-2xl bg-gradient-to-br from-brand/10 to-cta/10 flex items-center justify-center mb-6">
          <span className="text-7xl opacity-30">📚</span>
        </div>
      )}

      {/* Category */}
      <Badge variant={CATEGORY_VARIANT[course.category] || 'brand'} className="mb-3">
        {course.category || 'General'}
      </Badge>

      {/* Title */}
      <h1 className="text-2xl font-bold text-navy mt-2 mb-3 leading-snug">
        {course.title}
      </h1>

      {/* Rating row */}
      <div className="flex items-center gap-3 mb-5">
        <StarRow rating={course.rating} />
        <span className="text-silver text-sm">
          ({formatStudents(course.students_count)} students)
        </span>
      </div>

      {/* Stats pills */}
      <div className="flex gap-3 mb-6 flex-wrap">
        <StatPill label="Level" value={course.level.charAt(0).toUpperCase() + course.level.slice(1)} />
        <StatPill label="Duration" value={`${course.duration_hours}h`} />
        <StatPill label="Students" value={formatStudents(course.students_count)} />
        <StatPill label="Rating" value={`${course.rating?.toFixed(1)} ★`} />
      </div>

      {/* Description */}
      <h2 className="text-base font-semibold text-navy mb-2">About this course</h2>
      <p className="text-silver text-sm leading-relaxed mb-8">{course.description}</p>

      {/* Enroll bar */}
      <div className="flex items-center gap-4 p-4 bg-surface rounded-2xl border border-border">
        <div className="flex-1">
          <p className="text-2xl font-bold text-brand">{formatPrice(course.price)}</p>
          {course.price > 0 && (
            <p className="text-xs text-silver mt-0.5">One-time payment · Lifetime access</p>
          )}
        </div>
        <Button
          variant={enrolled ? 'outline' : 'primary'}
          size="lg"
          loading={enrolling}
          disabled={enrolled}
          onClick={handleEnroll}
          className="rounded-xl shrink-0"
        >
          {enrolled ? 'Enrolled ✓' : 'Enroll Now'}
        </Button>
      </div>

      {message && !enrolled && (
        <p className="mt-3 text-sm text-danger">{message}</p>
      )}
    </div>
  )
}
