import { useCallback, useEffect, useRef, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import api from '../../lib/axios'
import { useAuth } from '../../context/AuthContext'
import { streakService } from '../../services/streakService'
import Badge from '../../components/ui/Badge'

// ── tiny helpers ──────────────────────────────────────────────────────────────

function formatPrice(p) {
  if (p === 0) return 'Free'
  return `₹${p.toLocaleString('en-IN')}`
}
function fmtStudents(n) {
  if (n >= 1000) return `${(n / 1000).toFixed(1)}k`
  return String(n)
}
function useDebounce(fn, delay) {
  const t = useRef(null)
  return useCallback((...args) => {
    clearTimeout(t.current)
    t.current = setTimeout(() => fn(...args), delay)
  }, [fn, delay])
}

const CATEGORY_COLOR = {
  'Data Science': 'brand', 'Software Development': 'cta',
  'Artificial Intelligence': 'accent', 'Cloud Technology': 'honey',
  'Project Management': 'silver', 'Cybersecurity': 'danger', 'Soft Skills': 'canary',
}

// ── SVG icons ─────────────────────────────────────────────────────────────────

const BellIcon = () => (
  <svg className="w-5 h-5 text-navy" viewBox="0 0 22 22" fill="none" stroke="currentColor" strokeWidth="1.8">
    <path d="M11 2a7 7 0 00-7 7v3l-2 3h18l-2-3V9a7 7 0 00-7-7z" strokeLinejoin="round"/>
    <path d="M9 18a2 2 0 004 0" strokeLinecap="round"/>
  </svg>
)
const SearchIcon = () => (
  <svg className="w-4 h-4 text-silver" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.8">
    <circle cx="9" cy="9" r="6"/><path d="M15 15l3 3" strokeLinecap="round"/>
  </svg>
)
const FilterIcon = () => (
  <svg className="w-4 h-4" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M3 5h14M6 10h8M9 15h2" strokeLinecap="round"/>
  </svg>
)
const BookmarkIcon = () => (
  <svg className="w-4 h-4 text-silver" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.6">
    <path d="M5 2h10a1 1 0 011 1v14l-6-4-6 4V3a1 1 0 011-1z" strokeLinejoin="round"/>
  </svg>
)
const PlayIcon = () => (
  <svg className="w-5 h-5 text-cta" viewBox="0 0 20 20" fill="currentColor">
    <path d="M6 4l12 6-12 6V4z"/>
  </svg>
)
const StarIcon = () => (
  <svg className="w-3 h-3 fill-honey text-honey" viewBox="0 0 12 12">
    <path d="M6 1l1.3 3.6H11l-2.9 2.1 1.1 3.5L6 8.2l-3.2 2 1.1-3.5L1 4.6h3.7z"/>
  </svg>
)

// ── sub-components ────────────────────────────────────────────────────────────

function StreakWidget({ streak }) {
  const navigate = useNavigate()
  if (!streak) return null

  const days = streak.weekly_activity || []
  const todayLabel = ['Sun','Mon','Tue','Wed','Thu','Fri','Sat'][new Date().getDay()]
  // Show at least 1 if user is logged in (backend logs streak on login)
  const displayStreak = streak.current_streak > 0 ? streak.current_streak : 1

  return (
    <button
      onClick={() => navigate('/streaks')}
      className="w-full flex items-center gap-4 bg-surface border border-border rounded-2xl p-4 text-left hover:border-brand transition-colors"
    >
      <div className="flex items-center gap-2 shrink-0">
        <span className="text-2xl">🔥</span>
        <div>
          <p className="text-brand font-bold text-lg leading-none">{displayStreak}</p>
          <p className="text-silver text-xs">day streak</p>
        </div>
      </div>
      <div className="flex gap-1.5 flex-1 justify-end">
        {days.map((d) => {
          const isToday = d.day_label === todayLabel
          const active = d.is_active || isToday
          return (
            <div key={d.day_label} className="flex flex-col items-center gap-1">
              <div className={[
                'w-6 h-6 rounded-full flex items-center justify-center text-[9px] font-semibold',
                active ? 'bg-brand text-white' : 'bg-border text-silver',
              ].join(' ')}>
                {d.day_label[0]}
              </div>
            </div>
          )
        })}
      </div>
    </button>
  )
}

function ContinueCard({ enrollment, course }) {
  if (!course) return null
  return (
    <div className="w-64 shrink-0 bg-white rounded-xl shadow-card p-3 flex gap-3 items-center">
      <div className="w-16 h-16 rounded-lg bg-surface flex items-center justify-center shrink-0 overflow-hidden">
        {course.thumbnail_url
          ? <img src={course.thumbnail_url} className="w-full h-full object-cover" alt="" />
          : <span className="text-2xl opacity-30">📚</span>}
      </div>
      <div className="flex-1 min-w-0">
        <Badge variant={CATEGORY_COLOR[course.category] || 'brand'} size="sm" className="mb-1">
          {course.category}
        </Badge>
        <p className="text-navy text-xs font-semibold line-clamp-2">{course.title}</p>
        <div className="mt-1.5 h-1 bg-border rounded-full overflow-hidden">
          <div className="h-full bg-brand rounded-full" style={{ width: `${enrollment.progress || 10}%` }} />
        </div>
      </div>
      <div className="w-8 h-8 rounded-full bg-cta/10 flex items-center justify-center shrink-0">
        <PlayIcon />
      </div>
    </div>
  )
}

function PopularCourseCard({ course }) {
  const navigate = useNavigate()
  return (
    <button
      onClick={() => navigate(`/courses/${course.id}`)}
      className="w-48 shrink-0 bg-white rounded-2xl shadow-card flex flex-col overflow-hidden text-left hover:shadow-dropdown transition-shadow"
    >
      <div className="relative h-28 bg-darkblue rounded-t-2xl flex items-center justify-center overflow-hidden">
        {course.thumbnail_url
          ? <img src={course.thumbnail_url} className="w-full h-full object-cover" alt="" />
          : <span className="text-4xl opacity-20">📚</span>}
        <span className="absolute top-2 right-2"><BookmarkIcon /></span>
      </div>
      <div className="p-3 flex flex-col gap-1.5">
        <Badge variant={CATEGORY_COLOR[course.category] || 'brand'} size="sm">
          {course.category}
        </Badge>
        <p className="text-navy text-xs font-semibold leading-snug line-clamp-2">{course.title}</p>
        <div className="flex items-center gap-1 text-xs text-silver flex-wrap">
          <span className="font-bold text-brand">{formatPrice(course.price)}</span>
          <span>|</span>
          <StarIcon />
          <span>{course.rating?.toFixed(1)}</span>
          <span>|</span>
          <span>{fmtStudents(course.students_count)} Std</span>
        </div>
      </div>
    </button>
  )
}

const TOP_MENTORS = [
  { name: 'Dr. Priya', initials: 'PR' },
  { name: 'Sonja',     initials: 'SJ' },
  { name: 'Jensen',    initials: 'JN' },
  { name: 'Victoria',  initials: 'VC' },
]

// ── main component ────────────────────────────────────────────────────────────

export default function Home() {
  const { user } = useAuth()
  const [search, setSearch]           = useState('')
  const [searchResults, setSearchRes] = useState(null)   // null = no active search
  const [categories, setCategories]   = useState([])
  const [popular, setPopular]         = useState([])
  const [activeCat, setActiveCat]     = useState('All')
  const [enrollments, setEnrollments] = useState([])
  const [enrolledCourses, setEnrolledCourses] = useState({})
  const [streak, setStreak]           = useState(null)
  const [bannerDot, setBannerDot]     = useState(0)

  // Load static data
  useEffect(() => {
    api.get('/courses/categories').then((r) => setCategories(r.data)).catch(() => {})
    api.get('/courses/popular').then((r) => setPopular(r.data)).catch(() => {})
    if (user) {
      api.get('/courses/my/enrollments').then(async (r) => {
        setEnrollments(r.data)
        // fetch each enrolled course details
        const details = {}
        await Promise.all(r.data.map(async (e) => {
          try {
            const c = await api.get(`/courses/${e.course_id}`)
            details[e.course_id] = c.data
          } catch { /* ignore */ }
        }))
        setEnrolledCourses(details)
      }).catch(() => {})
      streakService.getMyStreaks().then(setStreak).catch(() => {})
    }
  }, [user])

  // Debounced search
  const doSearch = useCallback(async (q) => {
    if (!q.trim()) { setSearchRes(null); return }
    const r = await api.get('/courses/', { params: { search: q } })
    setSearchRes(r.data)
  }, [])
  const debouncedSearch = useDebounce(doSearch, 400)
  const handleSearchChange = (e) => {
    setSearch(e.target.value)
    debouncedSearch(e.target.value)
  }

  // Category filter on popular section
  const filteredPopular = activeCat === 'All'
    ? popular
    : popular.filter((c) => c.category === activeCat)

  const displayCourses = searchResults ?? filteredPopular

  return (
    <div className="max-w-[430px] mx-auto px-4 pt-6 pb-24 flex flex-col gap-6">

      {/* ── Header ── */}
      <div className="flex items-center justify-between">
        <img src="/logo.png" alt="Hexaware Lumino" className="w-10 h-10 object-contain" draggable={false} />
        <div className="flex-1 mx-3">
          <h1 className="text-base font-bold text-navy leading-tight">
            Hi, {user?.full_name?.split(' ')[0] ?? 'there'} 👋
          </h1>
          <p className="text-silver text-xs">What would you like to learn today?</p>
        </div>
        <button className="w-10 h-10 rounded-full bg-surface border border-border flex items-center justify-center hover:border-brand transition-colors shrink-0">
          <BellIcon />
        </button>
      </div>

      {/* ── Search bar ── */}
      <div className="flex gap-2">
        <div className="relative flex-1">
          <span className="absolute left-3 top-1/2 -translate-y-1/2"><SearchIcon /></span>
          <input
            value={search}
            onChange={handleSearchChange}
            placeholder="Search for..."
            className="w-full pl-9 pr-4 py-2.5 rounded-xl border border-border bg-white text-sm text-navy placeholder:text-silver focus:outline-none focus:ring-2 focus:ring-brand/20 focus:border-brand"
          />
        </div>
        <button className="w-10 h-10 rounded-xl bg-brand text-white flex items-center justify-center shadow-sm hover:bg-darkblue transition-colors shrink-0">
          <FilterIcon />
        </button>
      </div>

      {/* ── Promo banner ── */}
      {!searchResults && (
        <div className="relative bg-brand rounded-2xl p-5 text-white overflow-hidden">
          {/* decorative circles */}
          <div className="absolute -right-6 -top-6 w-24 h-24 rounded-full bg-white/10" />
          <div className="absolute -right-2 top-6 w-16 h-16 rounded-full bg-white/5" />
          <span className="inline-block bg-white/20 text-white text-xs font-medium rounded-full px-2.5 py-0.5 mb-2">
            25% OFF*
          </span>
          <h2 className="text-xl font-bold mb-1">Today's Special</h2>
          <p className="text-white/80 text-sm leading-snug">
            Get a Discount for Every Course Order only Valid for Today.!
          </p>
          {/* dot indicators */}
          <div className="flex gap-1.5 mt-4">
            {[0, 1, 2].map((i) => (
              <button
                key={i}
                onClick={() => setBannerDot(i)}
                className={['h-1.5 rounded-full transition-all', i === bannerDot ? 'w-5 bg-white' : 'w-1.5 bg-white/40'].join(' ')}
              />
            ))}
          </div>
        </div>
      )}

      {/* ── Streak widget ── */}
      {!searchResults && streak && <StreakWidget streak={streak} />}

      {/* ── Continue Where You Left ── */}
      {!searchResults && enrollments.length > 0 && (
        <section>
          <h2 className="text-sm font-bold text-navy mb-3">Continue Where You Left</h2>
          <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-hide">
            {enrollments.map((e) => (
              <ContinueCard key={e.id} enrollment={e} course={enrolledCourses[e.course_id]} />
            ))}
          </div>
        </section>
      )}

      {/* ── Categories ── */}
      {!searchResults && (
        <section>
          <div className="flex items-center justify-between mb-2">
            <h2 className="text-sm font-bold text-navy">Categories</h2>
            <Link to="/courses" className="text-cta text-xs font-semibold flex items-center gap-0.5">
              SEE ALL <span className="text-base leading-none">›</span>
            </Link>
          </div>
          <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-hide">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCat(cat === activeCat ? 'All' : cat)}
                className={[
                  'shrink-0 px-4 py-1.5 rounded-full text-xs font-medium transition-all border',
                  activeCat === cat
                    ? 'bg-brand text-white border-brand'
                    : 'bg-surface text-silver border-transparent hover:border-border',
                ].join(' ')}
              >
                {cat}
              </button>
            ))}
          </div>
        </section>
      )}

      {/* ── Popular Courses ── */}
      <section>
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-sm font-bold text-navy">
            {searchResults ? `Results (${searchResults.length})` : 'Polupar Courses'}
          </h2>
          {!searchResults && (
            <Link to="/courses" className="text-cta text-xs font-semibold flex items-center gap-0.5">
              SEE ALL <span className="text-base leading-none">›</span>
            </Link>
          )}
        </div>

        {/* Category filter tabs */}
        {!searchResults && (
          <div className="flex gap-2 overflow-x-auto pb-2 mb-3 scrollbar-hide">
            {['All', ...categories].map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCat(cat)}
                className={[
                  'shrink-0 px-4 py-1.5 rounded-full text-xs font-medium transition-all border',
                  activeCat === cat
                    ? 'bg-brand text-white border-brand'
                    : 'bg-surface text-silver border-transparent hover:border-border',
                ].join(' ')}
              >
                {cat}
              </button>
            ))}
          </div>
        )}

        {searchResults ? (
          // Vertical list for search results
          <div className="flex flex-col gap-3">
            {displayCourses.length === 0
              ? <p className="text-silver text-sm text-center py-8">No courses found.</p>
              : displayCourses.map((course) => (
                <Link key={course.id} to={`/courses/${course.id}`}
                  className="flex gap-3 bg-white rounded-xl shadow-card p-3 items-center hover:shadow-dropdown transition-shadow">
                  <div className="w-16 h-16 rounded-xl bg-darkblue flex items-center justify-center shrink-0 overflow-hidden">
                    {course.thumbnail_url
                      ? <img src={course.thumbnail_url} className="w-full h-full object-cover" alt="" />
                      : <span className="text-2xl opacity-20">📚</span>}
                  </div>
                  <div className="flex-1 min-w-0">
                    <Badge variant={CATEGORY_COLOR[course.category] || 'brand'} size="sm">{course.category}</Badge>
                    <p className="text-navy text-xs font-semibold mt-1 line-clamp-1">{course.title}</p>
                    <div className="flex items-center gap-1 text-xs text-silver mt-1">
                      <span className="font-bold text-brand">{formatPrice(course.price)}</span>
                      <span>|</span><StarIcon /><span>{course.rating?.toFixed(1)}</span>
                      <span>|</span><span>{fmtStudents(course.students_count)} Std</span>
                    </div>
                  </div>
                </Link>
              ))}
          </div>
        ) : (
          // Horizontal scroll for popular
          <div className="flex gap-4 overflow-x-auto pb-2 scrollbar-hide">
            {displayCourses.map((c) => <PopularCourseCard key={c.id} course={c} />)}
          </div>
        )}
      </section>

      {/* ── Top Mentor ── */}
      {!searchResults && (
        <section>
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-sm font-bold text-navy">Top Mentor</h2>
            <button className="text-cta text-xs font-semibold flex items-center gap-0.5">
              SEE ALL <span className="text-base leading-none">›</span>
            </button>
          </div>
          <div className="flex gap-5">
            {TOP_MENTORS.map((m) => (
              <div key={m.name} className="flex flex-col items-center gap-1.5">
                <div className="size-14 rounded-full bg-darkblue flex items-center justify-center">
                  <span className="text-white text-sm font-bold">{m.initials}</span>
                </div>
                <span className="text-xs text-silver text-center">{m.name}</span>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  )
}
