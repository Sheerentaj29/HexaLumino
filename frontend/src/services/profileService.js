import api from '../lib/axios'

export const profileService = {
  setupProfile(payload) {
    return api.patch('/profile/setup', payload).then((r) => r.data)
  },

  getProfile() {
    return api.get('/profile/').then((r) => r.data)
  },

  updateProfile(payload) {
    return api.put('/profile/', payload).then((r) => r.data)
  },
}
