import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import api from '../../lib/axios'
import Badge from '../../components/ui/Badge'
import { IconArrowLeft } from '../../components/ui/icons'

const CATEGORY_COLOR = {
  'Data Science': 'brand', 'Software Development': 'cta',
  'Artificial Intelligence': 'accent', 'Cloud Technology': 'honey',
  'Project Management': 'silver', 'Cybersecurity': 'danger', 'Soft Skills': 'canary',
}

export default function MyCourses() {
  const navigate = useNavigate()
  const [enrollments, setEnrollments] = useState([])
  const [courses, setCourses] = useState({})
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    api.get('/courses/my/enrollments')
      .then(async (r) => {
        setEnrollments(r.data)
        const details = {}
        await Promise.all(
          r.data.map(async (e) => {
            try {
              const c = await api.get(`/courses/${e.course_id}`)
              details[e.course_id] = c.data
            } catch { /* ignore */ }
          })
        )
        setCourses(details)
      })
      .catch(() => {})
      .finally(() => setLoading(false))
  }, [])

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <span className="size-8 rounded-full border-4 border-brand border-t-transparent animate-spin" />
      </div>
    )
  }

  return (
    <div className="max-w-[430px] mx-auto px-4 pt-6 pb-28 flex flex-col gap-5">

      {/* Header */}
      <div className="flex items-center gap-3">
        <button
          onClick={() => navigate(-1)}
          className="w-9 h-9 rounded-full hover:bg-surface flex items-center justify-center text-navy transition-colors"
        >
          <IconArrowLeft />
        </button>
        <h1 className="text-lg font-bold text-navy flex-1 text-center pr-9">My Courses</h1>
      </div>

      {enrollments.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-20 gap-4 text-center">
          <span className="text-5xl">📚</span>
          <p className="text-navy font-semibold">No courses yet</p>
          <p className="text-silver text-sm">Enroll in a course to get started</p>
          <button
            onClick={() => navigate('/courses')}
            className="mt-2 px-6 py-2.5 rounded-xl bg-brand text-white text-sm font-semibold hover:bg-darkblue transition-colors"
          >
            Browse Courses
          </button>
        </div>
      ) : (
        <div className="flex flex-col gap-3">
          {enrollments.map((enrollment) => {
            const course = courses[enrollment.course_id]
            if (!course) return null
            const progress = enrollment.progress ?? 0
            const variant = CATEGORY_COLOR[course.category] || 'brand'

            return (
              <div
                key={enrollment.id}
                className="bg-white rounded-2xl border border-border p-4 flex flex-col gap-3"
              >
                {/* Thumbnail + info */}
                <div className="flex gap-3 items-start">
                  <div className="w-16 h-16 rounded-xl bg-darkblue flex items-center justify-center shrink-0 overflow-hidden">
                    {course.thumbnail_url
                      ? <img src={course.thumbnail_url} className="w-full h-full object-cover" alt="" />
                      : <span className="text-2xl opacity-20">📚</span>}
                  </div>
                  <div className="flex-1 min-w-0">
                    <Badge variant={variant} size="sm" className="mb-1">{course.category}</Badge>
                    <p className="text-navy text-sm font-semibold leading-snug line-clamp-2">{course.title}</p>
                    <p className="text-silver text-xs mt-0.5">{course.duration_hours}h · {course.level}</p>
                  </div>
                </div>

                {/* Progress bar */}
                <div>
                  <div className="flex justify-between items-center mb-1">
                    <span className="text-xs text-silver">Progress</span>
                    <span className="text-xs font-semibold text-brand">{progress}%</span>
                  </div>
                  <div className="h-1.5 bg-border rounded-full overflow-hidden">
                    <div
                      className="h-full bg-brand rounded-full transition-all"
                      style={{ width: `${progress}%` }}
                    />
                  </div>
                </div>

                {/* CTA */}
                <button
                  onClick={() => navigate(`/my-courses/${course.id}/certificate`)}
                  className="w-full py-2.5 rounded-xl bg-brand text-white text-sm font-semibold hover:bg-darkblue transition-colors"
                >
                  View Certificate
                </button>
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}
