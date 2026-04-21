import api from '../lib/axios'

export const streakService = {
  getMyStreaks() {
    return api.get('/streaks/me').then((r) => r.data)
  },

  logActivity(payload) {
    // payload: { minutes_spent, course_id?, activity_date? }
    return api.post('/streaks/log-activity', payload).then((r) => r.data)
  },
}
