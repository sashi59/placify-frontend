import { useState, useEffect } from 'react'
import { useAuth } from '../../contexts/AuthContext'
import { companyAPI, roundsAPI } from '../../utils/api'
import { Calendar, User, Plus, ArrowLeft } from 'lucide-react'
import { Link } from 'react-router-dom'
import toast from 'react-hot-toast'

const CompanyRounds = () => {
  const { currentUser } = useAuth()
  const [rounds, setRounds] = useState([])
  const [jobs, setJobs] = useState([])
  const [showForm, setShowForm] = useState(false)
  const [loading, setLoading] = useState(true)
  const [formData, setFormData] = useState({
    jobId: '',
    studentId: '',
    roundName: '',
    description: '',
    date: ''
  })

  useEffect(() => {
    fetchData()
  }, [])

  const fetchData = async () => {
    try {
      // Fetch company jobs
      const jobsResponse = await companyAPI.getJobs()
      setJobs(jobsResponse.data)
      
      // Fetch rounds (this would be a custom endpoint in a real app)
      // For now, we'll use mock data
      setRounds([])
    } catch (error) {
      toast.error('Failed to fetch data')
      console.error(error)
    } finally {
      setLoading(false)
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      await companyAPI.createRound(formData.jobId, formData)
      toast.success('Round created successfully')
      setShowForm(false)
      setFormData({
        jobId: '',
        studentId: '',
        roundName: '',
        description: '',
        date: ''
      })
      fetchData()
    } catch (error) {
      toast.error('Failed to create round')
      console.error(error)
    }
  }

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#ea580c]"></div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white rounded-lg shadow p-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Interview Rounds</h1>
            <p className="text-gray-600 mt-2">
              Manage interview rounds for your job postings
            </p>
          </div>
          <button
            onClick={() => setShowForm(true)}
            className="flex items-center px-4 py-2 bg-[#ea580c] text-white rounded-md hover:bg-[#c2410c]"
          >
            <Plus className="h-4 w-4 mr-2" />
            New Round
          </button>
        </div>
      </div>

      {/* Create Round Form */}
      {showForm && (
        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-lg font-medium text-gray-900 mb-4">Create New Round</h2>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700">Job</label>
                <select
                  name="jobId"
                  value={formData.jobId}
                  onChange={handleInputChange}
                  className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-[#f97316] focus:border-[#f97316]"
                  required
                >
                  <option value="">Select Job</option>
                  {jobs.map(job => (
                    <option key={job._id} value={job._id}>
                      {job.title}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Student ID</label>
                <input
                  type="text"
                  name="studentId"
                  value={formData.studentId}
                  onChange={handleInputChange}
                  className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-[#f97316] focus:border-[#f97316]"
                  placeholder="Enter student ID"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Round Name</label>
                <select
                  name="roundName"
                  value={formData.roundName}
                  onChange={handleInputChange}
                  className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-[#f97316] focus:border-[#f97316]"
                  required
                >
                  <option value="">Select Round Type</option>
                  <option value="Aptitude">Aptitude Test</option>
                  <option value="Technical">Technical Interview</option>
                  <option value="HR">HR Interview</option>
                  <option value="Group Discussion">Group Discussion</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Date</label>
                <input
                  type="datetime-local"
                  name="date"
                  value={formData.date}
                  onChange={handleInputChange}
                  className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-[#f97316] focus:border-[#f97316]"
                  required
                />
              </div>
              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-700">Description</label>
                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleInputChange}
                  rows={3}
                  className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-[#f97316] focus:border-[#f97316]"
                  placeholder="Describe the round details..."
                ></textarea>
              </div>
            </div>
            <div className="flex justify-end space-x-3">
              <button
                type="button"
                onClick={() => setShowForm(false)}
                className="px-4 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-4 py-2 bg-[#ea580c] text-white rounded-md hover:bg-[#c2410c]"
              >
                Create Round
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Rounds List */}
      <div className="bg-white rounded-lg shadow">
        <div className="px-6 py-4 border-b border-gray-200">
          <h2 className="text-lg font-medium text-gray-900">Scheduled Rounds</h2>
        </div>
        <div className="divide-y divide-gray-200">
          {rounds.length > 0 ? (
            rounds.map((round) => (
              <div key={round._id} className="px-6 py-4">
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <h3 className="text-sm font-medium text-gray-900">
                      {round.roundName}
                    </h3>
                    <p className="text-sm text-gray-600">
                      {round.jobId?.title} - {round.studentId?.name}
                    </p>
                    <div className="flex items-center mt-1 text-sm text-gray-500">
                      <Calendar className="h-4 w-4 mr-1" />
                      {new Date(round.date).toLocaleDateString()} at {new Date(round.date).toLocaleTimeString()}
                    </div>
                    {round.description && (
                      <p className="text-sm text-gray-600 mt-2">
                        {round.description}
                      </p>
                    )}
                  </div>
                  <div className="flex items-center space-x-2">
                    <span className={`px-2 py-1 text-xs font-medium rounded-full ${
                      round.status === 'Selected' ? 'bg-green-100 text-green-800' :
                      round.status === 'Rejected' ? 'bg-red-100 text-red-800' :
                      'bg-yellow-100 text-yellow-800'
                    }`}>
                      {round.status || 'Pending'}
                    </span>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="px-6 py-8 text-center">
              <Calendar className="mx-auto h-12 w-12 text-gray-400" />
              <h3 className="mt-2 text-sm font-medium text-gray-900">No rounds scheduled</h3>
              <p className="mt-1 text-sm text-gray-500">
                Get started by creating your first interview round.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default CompanyRounds