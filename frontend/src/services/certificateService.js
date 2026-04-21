import api from '../lib/axios'

export const certificateService = {
  getCertificate(courseId) {
    return api.get(`/courses/${courseId}/certificate`).then((r) => r.data)
  },
}
