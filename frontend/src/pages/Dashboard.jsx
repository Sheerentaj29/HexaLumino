import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import api from '../lib/axios'
import { useAuth } from '../context/AuthContext'

export default function Dashboard() {
  const { user } = useAuth()
  const [enrollments, setEnrollments] = useState([])

  useEffect(() => {
    api.get('/courses/my/enrollments').then((res) => setEnrollments(res.data))
  }, [])

  return (
    <div className="max-w-4xl mx-auto px-4 py-10">
      <h1 className="text-3xl font-bold text-gray-800 mb-2">Welcome, {user?.full_name}!</h1>
      <p className="text-gray-500 mb-8">Role: <span className="capitalize font-medium text-indigo-600">{user?.role}</span></p>

      <h2 className="text-xl font-semibold text-gray-700 mb-4">My Enrollments</h2>
      {enrollments.length === 0 ? (
        <div className="bg-gray-50 rounded-xl p-8 text-center text-gray-500">
          <p className="mb-4">You haven&apos;t enrolled in any courses yet.</p>
          <Link to="/courses" className="text-indigo-600 hover:underline font-medium">Browse Courses</Link>
        </div>
      ) : (
        <div className="space-y-3">
          {enrollments.map((e) => (
            <div key={e.id} className="bg-white shadow rounded-lg p-4 flex items-center justify-between">
              <div>
                <p className="font-medium text-gray-800">Course #{e.course_id}</p>
                <p className="text-sm text-gray-500">Progress: {e.progress}%</p>
              </div>
              <Link to={`/courses/${e.course_id}`}
                className="text-indigo-600 text-sm hover:underline">View</Link>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
