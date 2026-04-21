import { NavLink } from 'react-router-dom'

const HomeIcon = ({ active }) => (
  <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={active ? 2.2 : 1.8}>
    <path d="M3 12L12 3l9 9" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M9 21V12h6v9" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M3 12v9h18V12" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
)

const CoursesIcon = ({ active }) => (
  <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={active ? 2.2 : 1.8}>
    <path d="M2 7l10-4 10 4-10 4L2 7z" strokeLinejoin="round" />
    <path d="M6 9.5v6c0 1.1 2.686 2 6 2s6-.9 6-2v-6" strokeLinecap="round" />
    <path d="M22 7v6" strokeLinecap="round" />
  </svg>
)

const StreaksIcon = ({ active }) => (
  <svg className="w-6 h-6" viewBox="0 0 24 24" fill={active ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth={active ? 0 : 1.8}>
    <path d="M12 2C12 2 7 8 7 13a5 5 0 0010 0c0-2-1-4-2-5.5C14 9 13 10.5 13 12a1 1 0 01-2 0c0-3 1-5 1-10z" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
)

const ProfileIcon = ({ active }) => (
  <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={active ? 2.2 : 1.8}>
    <circle cx="12" cy="8" r="4" />
    <path d="M4 20c0-4 3.582-7 8-7s8 3 8 7" strokeLinecap="round" />
  </svg>
)

const TABS = [
  { to: '/home',    label: 'Home',    Icon: HomeIcon },
  { to: '/courses', label: 'Courses', Icon: CoursesIcon },
  { to: '/streaks', label: 'Streaks', Icon: StreaksIcon },
  { to: '/profile', label: 'Profile', Icon: ProfileIcon },
]

export default function BottomNav() {
  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 bg-white border-t border-border">
      <div className="max-w-[430px] mx-auto flex items-stretch">
        {TABS.map(({ to, label, Icon }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) =>
              [
                'flex-1 flex flex-col items-center justify-center gap-0.5 py-3 transition-colors',
                isActive ? 'text-brand' : 'text-silver',
              ].join(' ')
            }
          >
            {({ isActive }) => (
              <>
                <Icon active={isActive} />
                <span className="text-[10px] font-medium">{label}</span>
              </>
            )}
          </NavLink>
        ))}
      </div>
    </nav>
  )
}
