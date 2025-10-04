import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../../contexts/AuthContext'
import { companyAPI } from '../../utils/api'
import { 
  Briefcase, 
  Users, 
  BarChart3, 
  FileText,
  Plus
} from 'lucide-react'
import toast from 'react-hot-toast'

const CompanyDashboard = () => {
  const { currentUser } = useAuth()
  const [stats, setStats] = useState({
    jobsPosted: 0,
    totalApplications: 0,
    activeJobs: 0
  })
  const [recentJobs, setRecentJobs] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchDashboardData()
  }, [])

  const fetchDashboardData = async () => {
    try {
      setLoading(true)
      
      // Fetch company jobs
      const response = await companyAPI.getJobs()
      const jobs = response.data
      
      // Calculate stats
      const jobsPosted = jobs.length
      const totalApplications = jobs.reduce((total, job) => total + (job.appliedStudents?.length || 0), 0)
      const activeJobs = jobs.filter(job => new Date(job.deadline) > new Date()).length
      
      setStats({ jobsPosted, totalApplications, activeJobs })
      setRecentJobs(jobs.slice(0, 5))
    } catch (error) {
      toast.error('Failed to fetch dashboard data')
      console.error(error)
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#ea580c]"></div>
      </div>
    )
  }

  return (
    <div className="space-y-8">
      {/* Welcome Section */}
      <div className="bg-white rounded-lg shadow p-6">
        <h1 className="text-2xl font-bold text-gray-900">
          Welcome, {currentUser.name}!
        </h1>
        <p className="text-gray-600 mt-2">
          Manage your job postings and track applications from talented students.
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center">
            <div className="p-3 rounded-full bg-[#ffedd5] text-[#ea580c]">
              <Briefcase className="h-6 w-6" />
            </div>
            <div className="ml-4">
              <h2 className="text-2xl font-bold">{stats.jobsPosted}</h2>
              <p className="text-gray-600">Jobs Posted</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center">
            <div className="p-3 rounded-full bg-blue-100 text-blue-600">
              <Users className="h-6 w-6" />
            </div>
            <div className="ml-4">
              <h2 className="text-2xl font-bold">{stats.totalApplications}</h2>
              <p className="text-gray-600">Total Applications</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center">
            <div className="p-3 rounded-full bg-green-100 text-green-600">
              <FileText className="h-6 w-6" />
            </div>
            <div className="ml-4">
              <h2 className="text-2xl font-bold">{stats.activeJobs}</h2>
              <p className="text-gray-600">Active Jobs</p>
            </div>
          </div>
        </div>
      </div>

      {/* Recent Jobs */}
      <div className="bg-white rounded-lg shadow">
        <div className="px-6 py-4 border-b border-gray-200 flex justify-between items-center">
          <h2 className="text-lg font-medium text-gray-900">Recent Job Postings</h2>
          <Link
            to="/company/post-job"
            className="inline-flex items-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-[#ea580c] hover:bg-[#c2410c]"
          >
            <Plus className="h-4 w-4 mr-2" />
            Post New Job
          </Link>
        </div>
        <div className="divide-y divide-gray-200">
          {recentJobs.length > 0 ? (
            recentJobs.map((job, index) => (
              <div key={index} className="px-6 py-4">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-sm font-medium text-gray-900">
                      {job.title}
                    </h3>
                    <p className="text-sm text-gray-600">
                      {job.location} • {job.salary}
                    </p>
                    <p className="text-xs text-gray-500 mt-1">
                      {job.appliedStudents?.length || 0} applications • 
                      Deadline: {new Date(job.deadline).toLocaleDateString()}
                    </p>
                  </div>
                  <div className="flex space-x-2">
                    <Link
                      to={`/company/applicants/${job._id}`}
                      className="inline-flex items-center px-3 py-1 border border-gray-300 rounded-md text-sm font-medium text-gray-700 hover:bg-gray-50"
                    >
                      View Applicants
                    </Link>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="px-6 py-8 text-center">
              <Briefcase className="mx-auto h-12 w-12 text-gray-400" />
              <h3 className="mt-2 text-sm font-medium text-gray-900">No job postings</h3>
              <p className="mt-1 text-sm text-gray-500">
                Get started by posting your first job opportunity.
              </p>
              <div className="mt-6">
                <Link
                  to="/company/post-job"
                  className="inline-flex items-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-[#ea580c] hover:bg-[#c2410c]"
                >
                  <Plus className="h-4 w-4 mr-2" />
                  Post New Job
                </Link>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Link
          to="/company/post-job"
          className="bg-white rounded-lg shadow p-6 hover:shadow-md transition"
        >
          <div className="flex items-center">
            <div className="p-3 rounded-full bg-[#ffedd5] text-[#ea580c]">
              <Plus className="h-6 w-6" />
            </div>
            <div className="ml-4">
              <h3 className="text-lg font-medium">Post New Job</h3>
              <p className="text-gray-600">Create a job posting</p>
            </div>
          </div>
        </Link>

        <Link
          to="/company/jobs"
          className="bg-white rounded-lg shadow p-6 hover:shadow-md transition"
        >
          <div className="flex items-center">
            <div className="p-3 rounded-full bg-blue-100 text-blue-600">
              <Briefcase className="h-6 w-6" />
            </div>
            <div className="ml-4">
              <h3 className="text-lg font-medium">Manage Jobs</h3>
              <p className="text-gray-600">View all job postings</p>
            </div>
          </div>
        </Link>

        <Link
          to="/company/rounds"
          className="bg-white rounded-lg shadow p-6 hover:shadow-md transition"
        >
          <div className="flex items-center">
            <div className="p-3 rounded-full bg-green-100 text-green-600">
              <Users className="h-6 w-6" />
            </div>
            <div className="ml-4">
              <h3 className="text-lg font-medium">Interview Rounds</h3>
              <p className="text-gray-600">Manage interview process</p>
            </div>
          </div>
        </Link>
      </div>
    </div>
  )
}

export default CompanyDashboard