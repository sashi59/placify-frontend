import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../../contexts/AuthContext'
import { adminAPI } from '../../utils/api'
import { 
  Users, 
  Building, 
  BarChart3, 
  TrendingUp,
  UserCheck,
  UserX
} from 'lucide-react'
import toast from 'react-hot-toast'

const AdminDashboard = () => {
  const [stats, setStats] = useState({
    totalStudents: 0,
    placedStudents: 0,
    totalCompanies: 0,
    placementRate: 0
  })
  const [recentActivity, setRecentActivity] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchDashboardData()
  }, [])

  const fetchDashboardData = async () => {
    try {
      setLoading(true)
      
      // Fetch students
      const studentsResponse = await adminAPI.getStudents()
      const students = studentsResponse.data
      
      // Fetch companies
      const companiesResponse = await adminAPI.getCompanies()
      const companies = companiesResponse.data
      
      // Fetch reports
      const reportsResponse = await adminAPI.getReports()
      const reports = reportsResponse.data
      
      // Calculate stats
      const totalStudents = students.length
      const placedStudents = students.filter(s => s.status === 'Placed').length
      const totalCompanies = companies.length
      const placementRate = totalStudents > 0 ? (placedStudents / totalStudents) * 100 : 0
      
      setStats({
        totalStudents,
        placedStudents,
        totalCompanies,
        placementRate: Math.round(placementRate)
      })
      
      // Generate recent activity (this would come from API in a real app)
      setRecentActivity([
        { type: 'student', action: 'registered', name: 'Rahul Sharma', time: '2 hours ago' },
        { type: 'company', action: 'registered', name: 'Tech Solutions', time: '4 hours ago' },
        { type: 'placement', action: 'completed', name: 'Amit Kumar → Tech Solutions', time: '1 day ago' },
        { type: 'job', action: 'posted', name: 'Frontend Developer', time: '1 day ago' },
      ])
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
      {/* Header */}
      <div className="bg-white rounded-lg shadow p-6">
        <h1 className="text-2xl font-bold text-gray-900">
          Admin Dashboard
        </h1>
        <p className="text-gray-600 mt-2">
          Manage students, companies, and track placement statistics.
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center">
            <div className="p-3 rounded-full bg-[#ffedd5] text-[#ea580c]">
              <Users className="h-6 w-6" />
            </div>
            <div className="ml-4">
              <h2 className="text-2xl font-bold">{stats.totalStudents}</h2>
              <p className="text-gray-600">Total Students</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center">
            <div className="p-3 rounded-full bg-green-100 text-green-600">
              <UserCheck className="h-6 w-6" />
            </div>
            <div className="ml-4">
              <h2 className="text-2xl font-bold">{stats.placedStudents}</h2>
              <p className="text-gray-600">Placed Students</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center">
            <div className="p-3 rounded-full bg-blue-100 text-blue-600">
              <Building className="h-6 w-6" />
            </div>
            <div className="ml-4">
              <h2 className="text-2xl font-bold">{stats.totalCompanies}</h2>
              <p className="text-gray-600">Companies</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center">
            <div className="p-3 rounded-full bg-purple-100 text-purple-600">
              <TrendingUp className="h-6 w-6" />
            </div>
            <div className="ml-4">
              <h2 className="text-2xl font-bold">{stats.placementRate}%</h2>
              <p className="text-gray-600">Placement Rate</p>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Recent Activity */}
        <div className="bg-white rounded-lg shadow">
          <div className="px-6 py-4 border-b border-gray-200">
            <h2 className="text-lg font-medium text-gray-900">Recent Activity</h2>
          </div>
          <div className="divide-y divide-gray-200">
            {recentActivity.map((activity, index) => (
              <div key={index} className="px-6 py-4">
                <div className="flex items-center">
                  <div className={`p-2 rounded-full ${
                    activity.type === 'student' ? 'bg-blue-100 text-blue-600' :
                    activity.type === 'company' ? 'bg-green-100 text-green-600' :
                    activity.type === 'placement' ? 'bg-purple-100 text-purple-600' :
                    'bg-[#ffedd5] text-[#ea580c]'
                  }`}>
                    {activity.type === 'student' && <Users className="h-4 w-4" />}
                    {activity.type === 'company' && <Building className="h-4 w-4" />}
                    {activity.type === 'placement' && <UserCheck className="h-4 w-4" />}
                    {activity.type === 'job' && <BarChart3 className="h-4 w-4" />}
                  </div>
                  <div className="ml-4">
                    <p className="text-sm font-medium text-gray-900">
                      {activity.name}
                    </p>
                    <p className="text-sm text-gray-600 capitalize">
                      {activity.action} • {activity.time}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Quick Actions */}
        <div className="space-y-6">
          <div className="bg-white rounded-lg shadow p-6">
            <h2 className="text-lg font-medium text-gray-900 mb-4">Quick Actions</h2>
            <div className="grid grid-cols-1 gap-4">
              <Link
                to="/admin/students"
                className="flex items-center p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition"
              >
                <Users className="h-5 w-5 text-[#ea580c] mr-3" />
                <span>Manage Students</span>
              </Link>
              <Link
                to="/admin/companies"
                className="flex items-center p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition"
              >
                <Building className="h-5 w-5 text-[#ea580c] mr-3" />
                <span>Manage Companies</span>
              </Link>
              <Link
                to="/admin/reports"
                className="flex items-center p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition"
              >
                <BarChart3 className="h-5 w-5 text-[#ea580c] mr-3" />
                <span>View Reports</span>
              </Link>
            </div>
          </div>

          {/* Placement Status */}
          <div className="bg-white rounded-lg shadow p-6">
            <h2 className="text-lg font-medium text-gray-900 mb-4">Placement Status</h2>
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-sm font-medium text-gray-900">Placed</span>
                <span className="text-sm text-gray-600">{stats.placedStudents} students</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm font-medium text-gray-900">Not Placed</span>
                <span className="text-sm text-gray-600">{stats.totalStudents - stats.placedStudents} students</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div 
                  className="bg-[#ea580c] h-2 rounded-full" 
                  style={{ width: `${stats.placementRate}%` }}
                ></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default AdminDashboard