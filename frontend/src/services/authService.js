import api from '../lib/axios'

export const authService = {
  register(payload) {
    return api.post('/auth/register', payload).then((r) => r.data)
  },

  login(email, password) {
    return api.post('/auth/login', { email, password }).then((r) => r.data)
  },

  forgotPassword(contactMethod, value) {
    const body = contactMethod === 'email' ? { email: value } : { phone: value }
    return api.post('/auth/forgot-password', body).then((r) => r.data)
  },

  verifyOtp(otp_code, email) {
    return api.post('/auth/verify-otp', { otp_code, email }).then((r) => r.data)
  },

  resetPassword(new_password, confirm_password, reset_token) {
    return api
      .post(
        '/auth/reset-password',
        { new_password, confirm_password },
        { headers: { Authorization: `Bearer ${reset_token}` } }
      )
      .then((r) => r.data)
  },
}
