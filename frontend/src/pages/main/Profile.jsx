import { useEffect, useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import { streakService } from '../../services/streakService'
import api from '../../lib/axios'
import Badge from '../../components/ui/Badge'

const CATEGORY_COLOR = {
  'Data Science': 'brand', 'Software Development': 'cta',
  'Artificial Intelligence': 'accent', 'Cloud Technology': 'honey',
  'Project Management': 'silver', 'Cybersecurity': 'danger', 'Soft Skills': 'canary',
}

function initials(name) {
  if (!name) return '?'
  return name.split(' ').map((w) => w[0]).slice(0, 2).join('').toUpperCase()
}

const ChevronRight = () => (
  <svg className="w-4 h-4 text-silver" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M8 5l5 5-5 5" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
)

export default function Profile() {
  const navigate = useNavigate()
  const { user, logout } = useAuth()

  const [streak, setStreak]           = useState(null)
  const [enrollments, setEnrollments] = useState([])
  const [courses, setCourses]         = useState({})

  useEffect(() => {
    streakService.getMyStreaks().then(setStreak).catch(() => {})
    api.get('/courses/my/enrollments').then(async (r) => {
      setEnrollments(r.data)
      const details = {}
      await Promise.all(
        r.data.slice(0, 3).map(async (e) => {
          try {
            const c = await api.get(`/courses/${e.course_id}`)
            details[e.course_id] = c.data
          } catch { /* ignore */ }
        })
      )
      setCourses(details)
    }).catch(() => {})
  }, [])

  const handleLogout = () => {
    logout()
    navigate('/lets-you-in')
  }

  const interests = Array.isArray(user?.interests) ? user.interests : []

  return (
    <div className="max-w-[430px] mx-auto px-4 pt-6 pb-28 flex flex-col gap-5">

      {/* ── Logo header ── */}
      <div className="flex items-center gap-2 mb-1">
        <img src="/logo.png" alt="Hexaware Lumino" className="w-9 h-9 object-contain" draggable={false} />
        <span className="text-navy font-bold text-base">Hexaware Lumino</span>
      </div>

      {/* ── Section 1: Profile Header ── */}
      <div className="bg-white rounded-2xl border border-border p-5 flex flex-col items-center text-center gap-3">
        <div className="w-20 h-20 rounded-full bg-brand flex items-center justify-center shadow-card">
          <span className="text-white text-2xl font-bold">{initials(user?.full_name)}</span>
        </div>
        <div>
          <h2 className="text-navy text-xl font-bold">{user?.full_name}</h2>
          <p className="text-silver text-sm mt-0.5">{user?.email}</p>
          {(user?.college_name || user?.year_of_study) && (
            <p className="text-silver text-sm mt-0.5">
              {[user.college_name, user.year_of_study].filter(Boolean).join(' · ')}
            </p>
          )}
        </div>
        <button
          onClick={() => navigate('/fill-profile')}
          className="px-5 py-2 rounded-xl border border-border text-navy text-sm font-medium hover:border-brand hover:text-brand transition-colors"
        >
          Edit Profile
        </button>
      </div>

      {/* ── Section 2: Streak Stats ── */}
      <div className="grid grid-cols-3 gap-3">
        <div className="bg-brand/8 rounded-2xl p-3 flex flex-col items-center gap-1">
          <span className="text-xl">🔥</span>
          <span className="text-xl font-bold text-brand">{streak?.current_streak ?? 0}</span>
          <span className="text-silver text-[10px] text-center leading-tight">Day Streak</span>
        </div>
        <div className="bg-honey/8 rounded-2xl p-3 flex flex-col items-center gap-1">
          <span className="text-xl">🏆</span>
          <span className="text-xl font-bold text-honey">{streak?.longest_streak ?? 0}</span>
          <span className="text-silver text-[10px] text-center leading-tight">Best Streak</span>
        </div>
        <div className="bg-cta/8 rounded-2xl p-3 flex flex-col items-center gap-1">
          <span className="text-xl">📚</span>
          <span className="text-xl font-bold text-cta">{enrollments.length}</span>
          <span className="text-silver text-[10px] text-center leading-tight">Courses</span>
        </div>
      </div>

      {/* ── Section 3: Areas of Interest ── */}
      {interests.length > 0 && (
        <div className="bg-white rounded-2xl border border-border p-4">
          <h3 className="text-sm font-bold text-navy mb-3">Areas of Interest</h3>
          <div className="flex flex-wrap gap-2">
            {interests.map((interest) => (
              <span
                key={interest}
                className="px-3 py-1.5 rounded-full bg-brand/10 text-brand text-xs font-medium"
              >
                {interest}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* ── Section 4: My Courses ── */}
      {enrollments.length > 0 && (
        <div className="bg-white rounded-2xl border border-border p-4">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-sm font-bold text-navy">My Courses</h3>
            <Link to="/my-courses" className="text-cta text-xs font-semibold hover:underline">
              See All
            </Link>
          </div>
          <div className="flex flex-col gap-2">
            {enrollments.slice(0, 3).map((enrollment) => {
              const course = courses[enrollment.course_id]
              if (!course) return null
              return (
                <div
                  key={enrollment.id}
                  className="flex items-center gap-3 py-2 border-b border-border last:border-0"
                >
                  <Badge variant={CATEGORY_COLOR[course.category] || 'brand'} size="sm">
                    {course.category}
                  </Badge>
                  <p className="flex-1 text-navy text-xs font-medium line-clamp-1">{course.title}</p>
                  <button
                    onClick={() => navigate(`/my-courses/${course.id}/certificate`)}
                    className="text-cta text-xs font-semibold shrink-0 hover:underline"
                  >
                    Certificate
                  </button>
                </div>
              )
            })}
          </div>
        </div>
      )}

      {/* ── Section 5: Account Actions ── */}
      <div className="bg-white rounded-2xl border border-border overflow-hidden">
        <button
          onClick={() => navigate('/fill-profile')}
          className="w-full flex items-center justify-between px-5 py-4 hover:bg-surface transition-colors border-b border-border"
        >
          <div className="flex items-center gap-3">
            <span className="w-8 h-8 rounded-full bg-brand/10 flex items-center justify-center">
              <svg className="w-4 h-4 text-brand" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.6">
                <circle cx="10" cy="7" r="4"/>
                <path d="M3 18c0-3.866 3.134-7 7-7s7 3.134 7 7" strokeLinecap="round"/>
              </svg>
            </span>
            <span className="text-navy text-sm font-medium">Edit Profile</span>
          </div>
          <ChevronRight />
        </button>

        <button
          onClick={() => navigate('/forgot-password')}
          className="w-full flex items-center justify-between px-5 py-4 hover:bg-surface transition-colors border-b border-border"
        >
          <div className="flex items-center gap-3">
            <span className="w-8 h-8 rounded-full bg-cta/10 flex items-center justify-center">
              <svg className="w-4 h-4 text-cta" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.6">
                <rect x="4" y="9" width="12" height="9" rx="2"/>
                <path d="M7 9V6a3 3 0 016 0v3" strokeLinecap="round"/>
                <circle cx="10" cy="13.5" r="1.2" fill="currentColor" stroke="none"/>
              </svg>
            </span>
            <span className="text-navy text-sm font-medium">Change Password</span>
          </div>
          <ChevronRight />
        </button>

        <button
          onClick={handleLogout}
          className="w-full flex items-center justify-between px-5 py-4 hover:bg-danger/5 transition-colors"
        >
          <div className="flex items-center gap-3">
            <span className="w-8 h-8 rounded-full bg-danger/10 flex items-center justify-center">
              <svg className="w-4 h-4 text-danger" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.6">
                <path d="M13 15l4-5-4-5" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M17 10H7" strokeLinecap="round"/>
                <path d="M7 3H4a1 1 0 00-1 1v12a1 1 0 001 1h3" strokeLinecap="round"/>
              </svg>
            </span>
            <span className="text-danger text-sm font-medium">Logout</span>
          </div>
          <ChevronRight />
        </button>
      </div>

    </div>
  )
}
