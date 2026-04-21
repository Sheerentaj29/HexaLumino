import { useEffect, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { streakService } from '../../services/streakService'
import api from '../../lib/axios'
import Button from '../../components/ui/Button'
import { IconArrowLeft } from '../../components/ui/icons'

// ── helpers ───────────────────────────────────────────────────────────────────

function fmt(d) {
  return new Date(d).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })
}

// ── Log Activity Modal ────────────────────────────────────────────────────────

function LogModal({ enrolledCourses, onClose, onSuccess }) {
  const [minutes, setMinutes] = useState('')
  const [courseId, setCourseId] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [toast, setToast] = useState('')

  const handleLog = async () => {
    if (!minutes || Number(minutes) <= 0) return
    setSubmitting(true)
    try {
      await streakService.logActivity({
        minutes_spent: Number(minutes),
        course_id: courseId ? Number(courseId) : undefined,
      })
      setToast('Streak updated! 🔥')
      setTimeout(() => { onSuccess(); onClose() }, 1200)
    } catch {
      setToast('Failed to log. Try again.')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center">
      <div className="absolute inset-0 bg-navy/50" onClick={onClose} />
      <div className="relative w-full max-w-[430px] bg-white rounded-t-3xl p-6 shadow-2xl">
        <div className="w-10 h-1 bg-border rounded-full mx-auto mb-5" />
        <h3 className="text-navy font-bold text-base mb-4">Log Today's Activity</h3>

        {toast && (
          <div className="mb-3 px-4 py-2 rounded-xl bg-brand/10 text-brand text-sm font-medium text-center">
            {toast}
          </div>
        )}

        <div className="flex flex-col gap-4">
          <div>
            <label className="block text-xs font-medium text-silver mb-1">Minutes Spent</label>
            <input
              type="number"
              min="1"
              value={minutes}
              onChange={(e) => setMinutes(e.target.value)}
              placeholder="e.g. 30"
              className="w-full border border-border rounded-xl px-4 py-2.5 text-sm text-navy focus:outline-none focus:ring-2 focus:ring-brand/20 focus:border-brand"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-silver mb-1">Course (optional)</label>
            <select
              value={courseId}
              onChange={(e) => setCourseId(e.target.value)}
              className="w-full border border-border rounded-xl px-4 py-2.5 text-sm text-navy focus:outline-none focus:ring-2 focus:ring-brand/20 focus:border-brand"
            >
              <option value="">Select a course</option>
              {enrolledCourses.map((c) => (
                <option key={c.id} value={c.id}>{c.title}</option>
              ))}
            </select>
          </div>

          <Button
            variant="primary"
            fullWidth
            size="lg"
            loading={submitting}
            onClick={handleLog}
            className="rounded-xl"
          >
            Log Activity
          </Button>
        </div>
      </div>
    </div>
  )
}

// ── main component ────────────────────────────────────────────────────────────

export default function Streaks() {
  const navigate = useNavigate()
  const [data, setData]                     = useState(null)
  const [loading, setLoading]               = useState(true)
  const [showModal, setShowModal]           = useState(false)
  const [enrolledCourses, setEnrolledCourses] = useState([])

  const load = () => {
    streakService.getMyStreaks().then(setData).finally(() => setLoading(false))
  }

  useEffect(() => {
    load()
    // fetch enrolled courses for the modal selector
    api.get('/courses/my/enrollments').then(async (r) => {
      const details = await Promise.all(
        r.data.map((e) => api.get(`/courses/${e.course_id}`).then((c) => c.data).catch(() => null))
      )
      setEnrolledCourses(details.filter(Boolean))
    }).catch(() => {})
  }, [])

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <span className="size-8 rounded-full border-4 border-brand border-t-transparent animate-spin" />
      </div>
    )
  }

  const weekly = data?.weekly_activity ?? []
  const maxMinutes = Math.max(...weekly.map((d) => d.minutes_spent), 1)

  return (
    <div className="max-w-[430px] mx-auto px-4 pt-6 pb-32 flex flex-col gap-6">

      {/* Header */}
      <div className="flex items-center gap-3">
        <button
          onClick={() => navigate(-1)}
          className="w-9 h-9 rounded-full hover:bg-surface flex items-center justify-center text-navy transition-colors"
        >
          <IconArrowLeft />
        </button>
        <h1 className="text-lg font-bold text-navy flex-1 text-center pr-9">My Streaks</h1>
      </div>

      {/* Stat cards */}
      <div className="grid grid-cols-2 gap-3">
        <div className="bg-brand/8 rounded-2xl p-4 flex flex-col items-center">
          <span className="text-3xl mb-1">🔥</span>
          <span className="text-3xl font-bold text-brand">{data?.current_streak ?? 0}</span>
          <span className="text-silver text-xs mt-0.5">Day Streak</span>
        </div>
        <div className="bg-honey/8 rounded-2xl p-4 flex flex-col items-center">
          <span className="text-3xl mb-1">🏆</span>
          <span className="text-3xl font-bold text-honey">{data?.longest_streak ?? 0}</span>
          <span className="text-silver text-xs mt-0.5">Best Streak</span>
        </div>
      </div>

      {/* Weekly bar chart */}
      <section className="bg-white rounded-2xl border border-border p-4">
        <h2 className="text-sm font-bold text-navy mb-4">This Week</h2>
        <div className="flex gap-2 items-end justify-between h-28">
          {weekly.map((d) => {
            const pct = d.minutes_spent > 0 ? Math.max((d.minutes_spent / maxMinutes) * 100, 8) : 0
            return (
              <div key={d.day_label} className="flex flex-col items-center gap-1 flex-1">
                <span className="text-[9px] text-silver">{d.minutes_spent > 0 ? `${Math.round(d.minutes_spent)}m` : ''}</span>
                <div className="w-full rounded-t-lg overflow-hidden" style={{ height: '72px', display: 'flex', alignItems: 'flex-end' }}>
                  <div
                    className={['w-full rounded-t-lg transition-all duration-500', d.is_active ? 'bg-brand' : 'bg-border/40'].join(' ')}
                    style={{ height: pct > 0 ? `${pct}%` : '4px', minHeight: '4px' }}
                  />
                </div>
                <span className="text-[9px] text-silver">{d.day_label}</span>
                <span className="text-[9px] text-silver">{d.day_number}</span>
              </div>
            )
          })}
        </div>
      </section>

      {/* Activity log */}
      <section>
        <h2 className="text-sm font-bold text-navy mb-3">Recent Activity</h2>
        <div className="flex flex-col gap-2">
          {weekly.map((d) => (
            <div key={d.day_label}
              className="flex items-center justify-between bg-white rounded-xl border border-border px-4 py-3">
              <div>
                <p className="text-navy text-xs font-semibold">{fmt(d.date)}</p>
                <p className="text-silver text-xs">{d.day_label}</p>
              </div>
              {d.is_active ? (
                <div className="text-right">
                  <p className="text-brand text-xs font-bold">{Math.round(d.minutes_spent)} min</p>
                  <p className="text-silver text-xs">Active</p>
                </div>
              ) : (
                <p className="text-silver text-xs">No activity</p>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Fixed bottom CTA */}
      <div className="fixed bottom-20 left-1/2 -translate-x-1/2 w-full max-w-[430px] px-4">
        <Button
          variant="primary"
          fullWidth
          size="lg"
          onClick={() => setShowModal(true)}
          className="rounded-2xl shadow-dropdown"
        >
          Log Today's Activity
        </Button>
      </div>

      {showModal && (
        <LogModal
          enrolledCourses={enrolledCourses}
          onClose={() => setShowModal(false)}
          onSuccess={load}
        />
      )}
    </div>
  )
}
