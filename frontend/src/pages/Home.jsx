import { Link } from 'react-router-dom'

export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[80vh] text-center px-4">
      <h1 className="text-5xl font-bold text-indigo-700 mb-4">Welcome to Lumino</h1>
      <p className="text-gray-600 text-lg mb-8 max-w-xl">
        A modern learning platform by Hexaware. Explore courses, track your progress, and grow your skills.
      </p>
      <div className="flex gap-4">
        <Link to="/courses" className="bg-indigo-600 text-white px-6 py-3 rounded-lg hover:bg-indigo-700 transition">
          Browse Courses
        </Link>
        <Link to="/register" className="border border-indigo-600 text-indigo-600 px-6 py-3 rounded-lg hover:bg-indigo-50 transition">
          Get Started
        </Link>
      </div>
    </div>
  )
}
