import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../../contexts/AuthContext'
import { companyAPI } from '../../utils/api'
import { Briefcase, Plus, Users, Calendar, MapPin, DollarSign } from 'lucide-react'
import toast from 'react-hot-toast'

const CompanyJobs = () => {
  const { currentUser } = useAuth()
  const [jobs, setJobs] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchJobs()
  }, [])

  const fetchJobs = async () => {
    try {
      const response = await companyAPI.getJobs()
      setJobs(response.data)
    } catch (error) {
      toast.error('Failed to fetch jobs')
      console.error(error)
    } finally {
      setLoading(false)
    }
  }

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString()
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
          <div className="flex items-center">
            <div className="p-3 rounded-full bg-[#ffedd5] text-[#ea580c]">
              <Briefcase className="h-6 w-6" />
            </div>
            <div className="ml-4">
              <h1 className="text-2xl font-bold text-gray-900">Job Postings</h1>
              <p className="text-gray-600 mt-2">
                Manage your job postings and view applications
              </p>
            </div>
          </div>
          <Link
            to="/company/post-job"
            className="flex items-center px-4 py-2 bg-[#ea580c] text-white rounded-md hover:bg-[#c2410c]"
          >
            <Plus className="h-4 w-4 mr-2" />
            Post New Job
          </Link>
        </div>
      </div>

      {/* Jobs Grid */}
      <div className="grid grid-cols-1 gap-6">
        {jobs.length > 0 ? (
          jobs.map((job) => (
            <div key={job._id} className="bg-white rounded-lg shadow p-6">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <h3 className="text-lg font-medium text-gray-900">{job.title}</h3>
                  <p className="text-gray-600 mt-1">{job.description}</p>
                  
                  <div className="mt-4 grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="flex items-center text-sm text-gray-500">
                      <MapPin className="h-4 w-4 mr-1" />
                      {job.location}
                    </div>
                    <div className="flex items-center text-sm text-gray-500">
                      <DollarSign className="h-4 w-4 mr-1" />
                      {job.salary}
                    </div>
                    <div className="flex items-center text-sm text-gray-500">
                      <Calendar className="h-4 w-4 mr-1" />
                      Deadline: {formatDate(job.deadline)}
                    </div>
                  </div>

                  <div className="mt-4">
                    <h4 className="text-sm font-medium text-gray-700">Requirements</h4>
                    <div className="mt-2 flex flex-wrap gap-2">
                      {job.requirements.skills.map((skill, index) => (
                        <span
                          key={index}
                          className="px-2 py-1 bg-[#ffedd5] text-[#9a3412] text-xs rounded-full"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                    <p className="text-sm text-gray-600 mt-2">
                      CGPA: {job.requirements.cgpa}+ | Branches: {job.requirements.branch.join(', ')}
                    </p>
                  </div>
                </div>
                
                <div className="ml-6 flex flex-col items-end space-y-3">
                  <div className="flex items-center text-sm text-gray-500">
                    <Users className="h-4 w-4 mr-1" />
                    {job.appliedStudents?.length || 0} applicants
                  </div>
                  <Link
                    to={`/company/applicants/${job._id}`}
                    className="inline-flex items-center px-3 py-2 border border-transparent text-sm leading-4 font-medium rounded-md text-white bg-[#ea580c] hover:bg-[#c2410c]"
                  >
                    View Applicants
                  </Link>
                </div>
              </div>
            </div>
          ))
        ) : (
          <div className="bg-white rounded-lg shadow p-8 text-center">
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
  )
}

export default CompanyJobs