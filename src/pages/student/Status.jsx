import { useState, useEffect } from 'react'
import { useAuth } from '../../contexts/AuthContext'
import { studentAPI } from '../../utils/api'
import { Clock, CheckCircle, XCircle, Calendar } from 'lucide-react'
import toast from 'react-hot-toast'

const Status = () => {
  const { currentUser } = useAuth()
  const [statusData, setStatusData] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchStatus()
  }, [])

  const fetchStatus = async () => {
    try {
      const response = await studentAPI.getStatus(currentUser._id)
      setStatusData(response.data)
    } catch (error) {
      toast.error('Failed to fetch status')
      console.error(error)
    } finally {
      setLoading(false)
    }
  }

  const getStatusBadge = (status) => {
    switch (status) {
      case 'Selected':
        return <span className="px-2 py-1 bg-green-100 text-green-800 text-xs rounded-full">Selected</span>
      case 'Rejected':
        return <span className="px-2 py-1 bg-red-100 text-red-800 text-xs rounded-full">Rejected</span>
      case 'Pending':
        return <span className="px-2 py-1 bg-yellow-100 text-yellow-800 text-xs rounded-full">Pending</span>
      default:
        return <span className="px-2 py-1 bg-gray-100 text-gray-800 text-xs rounded-full">Unknown</span>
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
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white rounded-lg shadow p-6">
        <h1 className="text-2xl font-bold text-gray-900">Placement Status</h1>
        <p className="text-gray-600 mt-2">
          Track your placement process and interview rounds
        </p>
      </div>

      {/* Overall Status */}
      <div className="bg-white rounded-lg shadow p-6">
        <h2 className="text-lg font-medium text-gray-900 mb-4">Overall Status</h2>
        <div className="flex items-center">
          <div className={`p-3 rounded-full ${
            statusData.studentStatus === 'Placed' ? 'bg-green-100 text-green-600' :
            statusData.studentStatus === 'In Progress' ? 'bg-blue-100 text-blue-600' :
            'bg-gray-100 text-gray-600'
          }`}>
            {statusData.studentStatus === 'Placed' ? (
              <CheckCircle className="h-6 w-6" />
            ) : statusData.studentStatus === 'In Progress' ? (
              <Clock className="h-6 w-6" />
            ) : (
              <XCircle className="h-6 w-6" />
            )}
          </div>
          <div className="ml-4">
            <p className="text-sm font-medium text-gray-500">Current Status</p>
            <p className="text-lg font-medium text-gray-900 capitalize">
              {statusData.studentStatus?.toLowerCase()}
            </p>
          </div>
        </div>
      </div>

      {/* Interview Rounds */}
      <div className="bg-white rounded-lg shadow">
        <div className="px-6 py-4 border-b border-gray-200">
          <h2 className="text-lg font-medium text-gray-900">Interview Rounds</h2>
        </div>
        <div className="divide-y divide-gray-200">
          {statusData.rounds && statusData.rounds.length > 0 ? (
            statusData.rounds.map((round, index) => (
              <div key={round._id} className="px-6 py-4">
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <h3 className="text-sm font-medium text-gray-900">
                      {round.roundName} - {round.companyId?.name}
                    </h3>
                    <p className="text-sm text-gray-600">
                      {round.jobId?.title}
                    </p>
                    <div className="flex items-center mt-1 text-sm text-gray-500">
                      <Calendar className="h-4 w-4 mr-1" />
                      {new Date(round.date).toLocaleDateString()}
                    </div>
                    {round.feedback && (
                      <p className="text-sm text-gray-600 mt-2">
                        Feedback: {round.feedback}
                      </p>
                    )}
                  </div>
                  <div>
                    {getStatusBadge(round.status)}
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="px-6 py-8 text-center">
              <Clock className="mx-auto h-12 w-12 text-gray-400" />
              <h3 className="mt-2 text-sm font-medium text-gray-900">No interview rounds</h3>
              <p className="mt-1 text-sm text-gray-500">
                You haven't participated in any interview rounds yet.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default Status