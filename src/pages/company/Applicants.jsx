import { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { useAuth } from '../../contexts/AuthContext'
import { companyAPI } from '../../utils/api'
import { User, Mail, Phone, Download, ArrowLeft } from 'lucide-react'
import toast from 'react-hot-toast'

const Applicants = () => {
  const { jobId } = useParams()
  const { currentUser } = useAuth()
  const [applicants, setApplicants] = useState([])
  const [job, setJob] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchApplicants()
  }, [jobId])

  const fetchApplicants = async () => {
    try {
      const response = await companyAPI.getApplicants(jobId)
      setApplicants(response.data)
      
      // In a real app, you might fetch job details separately
      setJob({
        title: "Job Title", // This would come from API
        company: currentUser.name
      })
    } catch (error) {
      toast.error('Failed to fetch applicants')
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
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white rounded-lg shadow p-6">
        <div className="flex items-center">
          <Link
            to="/company/jobs"
            className="flex items-center text-[#ea580c] hover:text-[#c2410c] mr-4"
          >
            <ArrowLeft className="h-5 w-5 mr-1" />
            Back
          </Link>
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Applicants</h1>
            <p className="text-gray-600 mt-2">
              View applicants for {job?.title}
            </p>
          </div>
        </div>
      </div>

      {/* Applicants List */}
      <div className="bg-white rounded-lg shadow overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-200">
          <h2 className="text-lg font-medium text-gray-900">
            {applicants.length} Applicants
          </h2>
        </div>
        <div className="divide-y divide-gray-200">
          {applicants.length > 0 ? (
            applicants.map((applicant) => (
              <div key={applicant._id} className="px-6 py-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center">
                    <div className="flex-shrink-0 h-12 w-12">
                      <div className="h-12 w-12 rounded-full bg-[#ffedd5] flex items-center justify-center">
                        <User className="h-6 w-6 text-[#ea580c]" />
                      </div>
                    </div>
                    <div className="ml-4">
                      <h3 className="text-sm font-medium text-gray-900">
                        {applicant.name}
                      </h3>
                      <div className="flex items-center text-sm text-gray-500">
                        <Mail className="h-4 w-4 mr-1" />
                        {applicant.email}
                      </div>
                      <div className="flex items-center text-sm text-gray-500 mt-1">
                        <Phone className="h-4 w-4 mr-1" />
                        {applicant.phone}
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center space-x-4">
                    <div>
                      <p className="text-sm text-gray-900">{applicant.branch}</p>
                      <p className="text-sm text-gray-500">CGPA: {applicant.cgpa}</p>
                    </div>
                    {applicant.resume && (
                      <a
                        href={applicant.resume}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center px-3 py-2 bg-[#ea580c] text-white rounded-md hover:bg-[#c2410c]"
                      >
                        <Download className="h-4 w-4 mr-1" />
                        Resume
                      </a>
                    )}
                  </div>
                </div>
                <div className="mt-4">
                  <h4 className="text-sm font-medium text-gray-700">Skills</h4>
                  <div className="flex flex-wrap gap-2 mt-2">
                    {applicant.skills.map((skill, index) => (
                      <span
                        key={index}
                        className="px-2 py-1 bg-[#ffedd5] text-[#9a3412] text-xs rounded-full"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="px-6 py-8 text-center">
              <User className="mx-auto h-12 w-12 text-gray-400" />
              <h3 className="mt-2 text-sm font-medium text-gray-900">No applicants</h3>
              <p className="mt-1 text-sm text-gray-500">
                No one has applied to this job yet.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default Applicants