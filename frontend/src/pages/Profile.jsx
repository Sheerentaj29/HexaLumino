import { useState } from 'react'
import api from '../lib/axios'
import { useAuth } from '../context/AuthContext'

export default function Profile() {
  const { user, login } = useAuth()
  const [form, setForm] = useState({ full_name: user?.full_name || '', password: '' })
  const [message, setMessage] = useState('')

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const handleSubmit = async (e) => {
    e.preventDefault()
    const payload = {}
    if (form.full_name !== user.full_name) payload.full_name = form.full_name
    if (form.password) payload.password = form.password
    try {
      await api.put('/profile/', payload)
      setMessage('Profile updated successfully.')
    } catch {
      setMessage('Update failed.')
    }
  }

  return (
    <div className="max-w-lg mx-auto px-4 py-10">
      <h1 className="text-3xl font-bold text-gray-800 mb-6">My Profile</h1>
      <div className="bg-white shadow rounded-xl p-6 mb-6">
        <p className="text-sm text-gray-500">Email</p>
        <p className="font-medium text-gray-800">{user?.email}</p>
      </div>
      <form onSubmit={handleSubmit} className="bg-white shadow rounded-xl p-6 space-y-4">
        <h2 className="font-semibold text-gray-700">Edit Profile</h2>
        {message && <p className="text-indigo-600 text-sm">{message}</p>}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
          <input name="full_name" value={form.full_name} onChange={handleChange}
            className="w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500" />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">New Password</label>
          <input name="password" type="password" placeholder="Leave blank to keep current" value={form.password} onChange={handleChange}
            className="w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500" />
        </div>
        <button type="submit" className="bg-indigo-600 text-white px-6 py-2 rounded-lg hover:bg-indigo-700 transition text-sm font-medium">
          Save Changes
        </button>
      </form>
    </div>
  )
}
