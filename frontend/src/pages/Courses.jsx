import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import api from '../lib/axios'
import Badge from '../components/ui/Badge'

const CATEGORY_VARIANT = {
  'Data Science':          'brand',
  'Software Development':  'cta',
  'Artificial Intelligence': 'accent',
  'Cloud Technology':      'honey',
  'Project Management':    'silver',
  'Cybersecurity':         'danger',
  'Soft Skills':           'canary',
}

const StarIcon = () => (
  <svg className="w-3.5 h-3.5 text-honey fill-honey" viewBox="0 0 16 16">
    <path d="M8 1l1.8 4.9H15l-4.2 3 1.6 5L8 11 3.6 14l1.6-5L1 6h5.2z" />
  </svg>
)

function formatStudents(n) {
  if (n >= 1000) return `${(n / 1000).toFixed(n % 1000 === 0 ? 0 : 1)}k`
  return String(n)
}

function formatPrice(price) {
  if (price === 0) return 'Free'
  return `₹${price.toLocaleString('en-IN')}`
}

export default function Courses() {
  const [courses, setCourses] = useState([])
  const [loading, setLoading] = useState(true)
  const [activeCategory, setActiveCategory] = useState('All')

  useEffect(() => {
    api.get('/courses/')
      .then((res) => setCourses(res.data))
      .finally(() => setLoading(false))
  }, [])

  const categories = ['All', ...Array.from(new Set(courses.map((c) => c.category).filter(Boolean)))]
  const filtered = activeCategory === 'All'
    ? courses
    : courses.filter((c) => c.category === activeCategory)

  if (loading) {
    return (
      <div className="flex items-center justify-center py-32">
        <span className="size-8 rounded-full border-4 border-brand border-t-transparent animate-spin" />
      </div>
    )
  }

  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <h1 className="text-3xl font-bold text-navy mb-2">All Courses</h1>
      <p className="text-silver text-sm mb-6">{courses.length} courses available</p>

      {/* Category filter tabs */}
      <div className="flex gap-2 flex-wrap mb-8">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={[
              'px-4 py-1.5 rounded-full text-sm font-medium transition-all border',
              activeCategory === cat
                ? 'bg-brand text-white border-brand'
                : 'bg-white text-silver border-border hover:border-brand hover:text-brand',
            ].join(' ')}
          >
            {cat}
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <p className="text-silver text-center py-20">No courses in this category yet.</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.map((course) => (
            <Link
              key={course.id}
              to={`/courses/${course.id}`}
              className="bg-white rounded-2xl border border-border shadow-card hover:shadow-dropdown hover:-translate-y-0.5 transition-all duration-200 flex flex-col overflow-hidden"
            >
              {/* Thumbnail or colored placeholder */}
              {course.thumbnail_url ? (
                <img
                  src={course.thumbnail_url}
                  alt={course.title}
                  className="h-40 w-full object-cover"
                />
              ) : (
                <div className="h-40 w-full bg-gradient-to-br from-brand/10 to-cta/10 flex items-center justify-center">
                  <span className="text-4xl opacity-40">📚</span>
                </div>
              )}

              <div className="p-4 flex flex-col gap-2 flex-1">
                {/* Category badge */}
                <Badge
                  variant={CATEGORY_VARIANT[course.category] || 'brand'}
                  size="sm"
                >
                  {course.category || 'General'}
                </Badge>

                {/* Title */}
                <h3 className="font-semibold text-navy text-sm leading-snug line-clamp-2">
                  {course.title}
                </h3>

                {/* Description */}
                <p className="text-silver text-xs leading-relaxed line-clamp-2">
                  {course.description}
                </p>

                {/* Stats row */}
                <div className="flex items-center gap-3 text-xs text-silver mt-auto pt-2">
                  <span className="flex items-center gap-0.5">
                    <StarIcon />
                    <span className="font-semibold text-navy">{course.rating?.toFixed(1)}</span>
                  </span>
                  <span>·</span>
                  <span>{formatStudents(course.students_count)} students</span>
                  <span>·</span>
                  <span className="capitalize">{course.level}</span>
                </div>

                {/* Price + duration */}
                <div className="flex items-center justify-between pt-2 border-t border-border mt-1">
                  <span className="font-bold text-brand text-sm">
                    {formatPrice(course.price)}
                  </span>
                  <span className="text-xs text-silver">{course.duration_hours}h</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  )
}
