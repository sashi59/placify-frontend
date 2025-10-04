

// import axios from 'axios'

// const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000'

// // Create axios instance
// const api = axios.create({
//   baseURL: API_BASE_URL,
//   headers: {
//     'Content-Type': 'application/json',
//   },
// })

// // Add token to requests
// api.interceptors.request.use(
//   (config) => {
//     const token = localStorage.getItem('token')
//     if (token) {
//       config.headers.Authorization = `Bearer ${token}`
//     }
//     return config
//   },
//   (error) => {
//     return Promise.reject(error)
//   }
// )

// // Handle response errors
// api.interceptors.response.use(
//   (response) => response,
//   (error) => {
//     if (error.response?.status === 401) {
//       localStorage.removeItem('token')
//       window.location.href = '/login'
//     }
//     return Promise.reject(error)
//   }
// )

// // Auth API
// export const authAPI = {
//   login: (credentials) => api.post('/auth/login', credentials),
//   register: (userData, role) => api.post(`/auth/register/${role}`, userData),
//   setToken: (token) => {
//     if (token) {
//       api.defaults.headers.common['Authorization'] = `Bearer ${token}`
//     } else {
//       delete api.defaults.headers.common['Authorization']
//     }
//   }
// }

// // Student API
// export const studentAPI = {
//   getProfile: (id) => api.get(`/students/${id}`),
//   updateProfile: (id, data) => api.put(`/students/${id}`, data),
//   applyForJob: (id, jobId) => api.post(`/students/${id}/apply/${jobId}`),
//   getApplications: (id) => api.get(`/students/${id}/applications`),
//   getStatus: (id) => api.get(`/students/${id}/status`),
// }

// // Company API
// export const companyAPI = {
//   postJob: (data) => api.post('/companies/jobs', data),
//   getJobs: () => api.get('/companies/jobs'),
//   getApplicants: (jobId) => api.get(`/companies/jobs/${jobId}/applicants`),
//   createRound: (jobId, data) => api.post(`/companies/jobs/${jobId}/rounds`, data),
//   updateRound: (roundId, data) => api.put(`/companies/rounds/${roundId}`, data),
// }

// // Admin API
// export const adminAPI = {
//   getStudents: () => api.get('/admin/students'),
//   getCompanies: () => api.get('/admin/companies'),
//   deleteStudent: (id) => api.delete(`/admin/students/${id}`),
//   deleteCompany: (id) => api.delete(`/admin/companies/${id}`),
//   getReports: () => api.get('/admin/reports/placements'),
// }

// // Jobs API (New - for students to browse all jobs)
// export const jobsAPI = {
//   getAllJobs: () => api.get('/jobs/all'),
//   getJobById: (id) => api.get(`/jobs/${id}`),
// }

// // Rounds API
// export const roundsAPI = {
//   createRound: (data) => api.post('/rounds', data),
//   getRoundsByJob: (jobId) => api.get(`/rounds/${jobId}`),
//   getStudentRounds: (studentId) => api.get(`/rounds/student/${studentId}`),
//   updateRoundStatus: (roundId, data) => api.put(`/rounds/${roundId}`, data),
// }

// export default api

import axios from 'axios'

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000'

// Create axios instance
const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
})

// Add token to requests
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token')
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }
    return config
  },
  (error) => {
    return Promise.reject(error)
  }
)

// Handle response errors
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token')
      window.location.href = '/login'
    }
    return Promise.reject(error)
  }
)

// Auth API
export const authAPI = {
  login: (credentials) => api.post('/auth/login', credentials),
  register: (userData, role) => api.post(`/auth/register/${role}`, userData),
  setToken: (token) => {
    if (token) {
      api.defaults.headers.common['Authorization'] = `Bearer ${token}`
    } else {
      delete api.defaults.headers.common['Authorization']
    }
  }
}

// Student API
export const studentAPI = {
  getProfile: (id) => api.get(`/students/${id}`),
  updateProfile: (id, data) => api.put(`/students/${id}`, data),
  applyForJob: (id, jobId) => api.post(`/students/${id}/apply/${jobId}`),
  getApplications: (id) => api.get(`/students/${id}/applications`),
  getStatus: (id) => api.get(`/students/${id}/status`),
}

// Company API
export const companyAPI = {
  postJob: (data) => api.post('/companies/jobs', data),
  getJobs: () => api.get('/companies/jobs'),
  getApplicants: (jobId) => api.get(`/companies/jobs/${jobId}/applicants`),
  createRound: (jobId, data) => api.post(`/companies/jobs/${jobId}/rounds`, data),
  updateRound: (roundId, data) => api.put(`/companies/rounds/${roundId}`, data),
  getCompanyProfile: (id) => api.get(`/companies/${id}`),
}

// Admin API
export const adminAPI = {
  getStudents: () => api.get('/admin/students'),
  getCompanies: () => api.get('/admin/companies'),
  deleteStudent: (id) => api.delete(`/admin/students/${id}`),
  deleteCompany: (id) => api.delete(`/admin/companies/${id}`),
  getReports: () => api.get('/admin/reports/placements'),
}

// Jobs API
export const jobsAPI = {
  getAllJobs: () => api.get('/jobs/all'),
  getJobById: (id) => api.get(`/jobs/${id}`),
}

// Rounds API
export const roundsAPI = {
  createRound: (data) => api.post('/rounds', data),
  getRoundsByJob: (jobId) => api.get(`/rounds/${jobId}`),
  getStudentRounds: (studentId) => api.get(`/rounds/student/${studentId}`),
  updateRoundStatus: (roundId, data) => api.put(`/rounds/${roundId}`, data),
}

// Experience API (for sharing round experiences)
// export const experienceAPI = {
//   createExperience: (data) => api.post('/experiences', data),
//   getExperiencesByCompany: (companyId) => api.get(`/experiences/company/${companyId}`),
//   getExperiencesByJob: (jobId) => api.get(`/experiences/job/${jobId}`),
//   upvoteExperience: (experienceId) => api.post(`/experiences/${experienceId}/upvote`),
//   downvoteExperience: (experienceId) => api.post(`/experiences/${experienceId}/downvote`),
// }
// Company Profile API
export const companyProfileAPI = {
  getCompanyProfile: (id) => api.get(`/companies/${id}`),
  updateCompanyProfile: (id, data) => api.put(`/companies/${id}`, data),
}
// Experience API (for sharing round experiences)
export const experienceAPI = {
  createExperience: (data) => api.post('/experiences', data),
  getExperiencesByCompany: (companyId) => api.get(`/experiences/company/${companyId}`),
  getExperiencesByJob: (jobId) => api.get(`/experiences/job/${jobId}`),
  getExperienceStats: (companyId) => api.get(`/experiences/stats/company/${companyId}`),
  upvoteExperience: (experienceId) => api.post(`/experiences/${experienceId}/upvote`),
  downvoteExperience: (experienceId) => api.post(`/experiences/${experienceId}/downvote`),
}

export default api