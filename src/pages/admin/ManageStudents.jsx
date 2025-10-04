import { useState, useEffect } from 'react'
import { useAuth } from '../../contexts/AuthContext'
import { adminAPI } from '../../utils/api'
import StudentTable from '../../components/admin/StudentTable'
import { Users, Plus, Download } from 'lucide-react'
import toast from 'react-hot-toast'

const ManageStudents = () => {
  const [students, setStudents] = useState([])
  const [loading, setLoading] = useState(true)
  const [filter, setFilter] = useState('all')

  useEffect(() => {
    fetchStudents()
  }, [])

  const fetchStudents = async () => {
    try {
      const response = await adminAPI.getStudents()
      setStudents(response.data)
    } catch (error) {
      toast.error('Failed to fetch students')
      console.error(error)
    } finally {
      setLoading(false)
    }
  }

  const handleDelete = async (studentId) => {
    if (!window.confirm('Are you sure you want to delete this student?')) return

    try {
      await adminAPI.deleteStudent(studentId)
      toast.success('Student deleted successfully')
      fetchStudents() // Refresh the list
    } catch (error) {
      toast.error('Failed to delete student')
      console.error(error)
    }
  }

  const filteredStudents = students.filter(student => {
    if (filter === 'all') return true
    return student.status === filter
  })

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
          <div className="flex items-center">
            <div className="p-3 rounded-full bg-[#ffedd5] text-[#ea580c]">
              <Users className="h-6 w-6" />
            </div>
            <div className="ml-4">
              <h1 className="text-2xl font-bold text-gray-900">Manage Students</h1>
              <p className="text-gray-600">View and manage all student accounts</p>
            </div>
          </div>
          <button className="flex items-center px-4 py-2 bg-[#ea580c] text-white rounded-md hover:bg-[#c2410c]">
            <Download className="h-4 w-4 mr-2" />
            Export
          </button>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-lg shadow p-6">
        <div className="flex items-center space-x-4">
          <span className="text-sm font-medium text-gray-700">Filter by status:</span>
          <div className="flex space-x-2">
            {['all', 'Placed', 'Not Placed', 'In Progress'].map((status) => (
              <button
                key={status}
                onClick={() => setFilter(status)}
                className={`px-3 py-1 rounded-full text-sm ${
                  filter === status
                    ? 'bg-[#ea580c] text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {status}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Students Table */}
      <div className="bg-white rounded-lg shadow overflow-hidden">
        <StudentTable 
          students={filteredStudents} 
          onDelete={handleDelete}
        />
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center">
            <div className="p-3 rounded-full bg-[#ffedd5] text-[#ea580c]">
              <Users className="h-6 w-6" />
            </div>
            <div className="ml-4">
              <h2 className="text-2xl font-bold">{students.length}</h2>
              <p className="text-gray-600">Total Students</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center">
            <div className="p-3 rounded-full bg-green-100 text-green-600">
              <Users className="h-6 w-6" />
            </div>
            <div className="ml-4">
              <h2 className="text-2xl font-bold">
                {students.filter(s => s.status === 'Placed').length}
              </h2>
              <p className="text-gray-600">Placed Students</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center">
            <div className="p-3 rounded-full bg-blue-100 text-blue-600">
              <Users className="h-6 w-6" />
            </div>
            <div className="ml-4">
              <h2 className="text-2xl font-bold">
                {students.filter(s => s.status === 'In Progress').length}
              </h2>
              <p className="text-gray-600">In Progress</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ManageStudents