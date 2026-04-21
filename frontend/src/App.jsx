import { BrowserRouter, Routes, Route, Outlet } from 'react-router-dom'
import { AuthProvider } from './context/AuthContext'
import BottomNav from './components/BottomNav'
import PrivateRoute from './components/PrivateRoute'

// ── Auth screens (no navbar) ──────────────────────────────────────────────────
import SplashScreen    from './pages/auth/SplashScreen'
import Onboarding      from './pages/auth/Onboarding'
import AuthGateway     from './pages/auth/AuthGateway'
import Register        from './pages/auth/Register'
import Login           from './pages/auth/Login'
import ForgotPassword  from './pages/auth/ForgotPassword'
import VerifyOTP       from './pages/auth/VerifyOTP'
import VerifyEmailOTP  from './pages/auth/VerifyEmailOTP'
import ResetPassword   from './pages/auth/ResetPassword'
import AuthSuccess     from './pages/auth/AuthSuccess'

// ── Onboarding screens (no navbar, protected) ─────────────────────────────────
import FillProfile     from './pages/onboarding/FillProfile'
import CreatePin       from './pages/onboarding/CreatePin'
import SetFingerprint  from './pages/onboarding/SetFingerprint'
import Congratulations from './pages/onboarding/Congratulations'

// ── Main app screens (inside AppShell with BottomNav) ─────────────────────────
import Home        from './pages/main/Home'
import Streaks     from './pages/main/Streaks'
import Certificate from './pages/main/Certificate'
import MyCourses   from './pages/main/MyCourses'
import Profile     from './pages/main/Profile'
import Courses     from './pages/Courses'
import CourseDetail from './pages/CourseDetail'
import NotFound    from './pages/NotFound'

function AppShell() {
  return (
    <div className="min-h-screen bg-offwhite">
      <main className="pb-20"><Outlet /></main>
      <BottomNav />
    </div>
  )
}

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          {/* ── Public auth flows — full screen, no nav ── */}
          <Route path="/"                   element={<SplashScreen />} />
          <Route path="/onboarding"         element={<Onboarding />} />
          <Route path="/lets-you-in"        element={<AuthGateway />} />
          <Route path="/register"           element={<Register />} />
          <Route path="/login"              element={<Login />} />
          <Route path="/forgot-password"    element={<ForgotPassword />} />
          <Route path="/verify-otp"         element={<VerifyOTP />} />
          <Route path="/verify-email-otp"   element={<VerifyEmailOTP />} />
          <Route path="/reset-password"     element={<ResetPassword />} />
          <Route path="/auth-success"       element={<AuthSuccess />} />

          {/* ── Protected onboarding flows — full screen, no nav ── */}
          <Route element={<PrivateRoute />}>
            <Route path="/fill-profile"    element={<FillProfile />} />
            <Route path="/create-pin"      element={<CreatePin />} />
            <Route path="/set-fingerprint" element={<SetFingerprint />} />
            <Route path="/congratulations" element={<Congratulations />} />
          </Route>

          {/* ── App shell — has BottomNav ── */}
          <Route element={<AppShell />}>
            <Route path="/courses"     element={<Courses />} />
            <Route path="/courses/:id" element={<CourseDetail />} />

            {/* Protected app pages */}
            <Route element={<PrivateRoute />}>
              <Route path="/home"                       element={<Home />} />
              <Route path="/streaks"                    element={<Streaks />} />
              <Route path="/my-courses"                 element={<MyCourses />} />
              <Route path="/my-courses/:id/certificate" element={<Certificate />} />
              <Route path="/profile"                    element={<Profile />} />
            </Route>
          </Route>

          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  )
}
