import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../../contexts/AuthContext'
import { studentAPI } from '../../utils/api'
import { 
  Briefcase, 
  FileText, 
  BarChart3, 
  User,
  Calendar,
  CheckCircle,
  Clock,
  XCircle
} from 'lucide-react'
import toast from 'react-hot-toast'

const StudentDashboard = () => {
  const { currentUser } = useAuth()
  const [stats, setStats] = useState({
    applied: 0,
    interviews: 0,
    selected: 0
  })
  const [recentApplications, setRecentApplications] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchDashboardData()
  }, [])

  const fetchDashboardData = async () => {
    try {
      setLoading(true)
      // Fetch applications
      const applicationsResponse = await studentAPI.getApplications(currentUser._id)
      const applications = applicationsResponse.data
      
      // Fetch status
      const statusResponse = await studentAPI.getStatus(currentUser._id)
      const statusData = statusResponse.data
      
      // Calculate stats
      const applied = applications.length
      const interviews = statusData.rounds?.length || 0
      const selected = currentUser.status === 'Placed' ? 1 : 0
      
      setStats({ applied, interviews, selected })
      setRecentApplications(applications.slice(0, 5))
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
          Welcome back, {currentUser.name}!
        </h1>
        <p className="text-gray-600 mt-2">
          Here's your placement dashboard. Keep track of your applications and interview status.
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
              <h2 className="text-2xl font-bold">{stats.applied}</h2>
              <p className="text-gray-600">Applications</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center">
            <div className="p-3 rounded-full bg-blue-100 text-blue-600">
              <Calendar className="h-6 w-6" />
            </div>
            <div className="ml-4">
              <h2 className="text-2xl font-bold">{stats.interviews}</h2>
              <p className="text-gray-600">Interviews</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center">
            <div className="p-3 rounded-full bg-green-100 text-green-600">
              <CheckCircle className="h-6 w-6" />
            </div>
            <div className="ml-4">
              <h2 className="text-2xl font-bold">{stats.selected}</h2>
              <p className="text-gray-600">Selections</p>
            </div>
          </div>
        </div>
      </div>

      {/* Recent Applications */}
      <div className="bg-white rounded-lg shadow">
        <div className="px-6 py-4 border-b border-gray-200">
          <h2 className="text-lg font-medium text-gray-900">Recent Applications</h2>
        </div>
        <div className="divide-y divide-gray-200">
          {recentApplications.length > 0 ? (
            recentApplications.map((application, index) => (
              <div key={index} className="px-6 py-4">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-sm font-medium text-gray-900">
                      {application.title}
                    </h3>
                    <p className="text-sm text-gray-600">
                      {application.companyId?.name}
                    </p>
                  </div>
                  <div className="flex items-center">
                    {application.status === 'Selected' ? (
                      <CheckCircle className="h-5 w-5 text-green-600" />
                    ) : application.status === 'Rejected' ? (
                      <XCircle className="h-5 w-5 text-red-600" />
                    ) : (
                      <Clock className="h-5 w-5 text-yellow-600" />
                    )}
                    <span className="ml-2 text-sm text-gray-600 capitalize">
                      {application.status?.toLowerCase() || 'Pending'}
                    </span>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="px-6 py-8 text-center">
              <Briefcase className="mx-auto h-12 w-12 text-gray-400" />
              <h3 className="mt-2 text-sm font-medium text-gray-900">No applications</h3>
              <p className="mt-1 text-sm text-gray-500">
                Get started by applying to job opportunities.
              </p>
              <div className="mt-6">
                <Link
                  to="/student/jobs"
                  className="inline-flex items-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-[#ea580c] hover:bg-[#c2410c]"
                >
                  Browse Jobs
                </Link>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Link
          to="/student/jobs"
          className="bg-white rounded-lg shadow p-6 hover:shadow-md transition"
        >
          <div className="flex items-center">
            <div className="p-3 rounded-full bg-[#ffedd5] text-[#ea580c]">
              <Briefcase className="h-6 w-6" />
            </div>
            <div className="ml-4">
              <h3 className="text-lg font-medium">Browse Jobs</h3>
              <p className="text-gray-600">Find new opportunities</p>
            </div>
          </div>
        </Link>

        <Link
          to="/student/applications"
          className="bg-white rounded-lg shadow p-6 hover:shadow-md transition"
        >
          <div className="flex items-center">
            <div className="p-3 rounded-full bg-blue-100 text-blue-600">
              <FileText className="h-6 w-6" />
            </div>
            <div className="ml-4">
              <h3 className="text-lg font-medium">My Applications</h3>
              <p className="text-gray-600">View all applications</p>
            </div>
          </div>
        </Link>

        <Link
          to="/student/profile"
          className="bg-white rounded-lg shadow p-6 hover:shadow-md transition"
        >
          <div className="flex items-center">
            <div className="p-3 rounded-full bg-green-100 text-green-600">
              <User className="h-6 w-6" />
            </div>
            <div className="ml-4">
              <h3 className="text-lg font-medium">Profile</h3>
              <p className="text-gray-600">Update your information</p>
            </div>
          </div>
        </Link>
      </div>
    </div>
  )
}

export default StudentDashboard