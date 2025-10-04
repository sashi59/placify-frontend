import { useState } from 'react'
import { useAuth } from '../../contexts/AuthContext'
import { companyAPI } from '../../utils/api'
import JobForm from '../../components/company/JobForm'
import { Briefcase, ArrowLeft } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import toast from 'react-hot-toast'

const PostJob = () => {
  const { currentUser } = useAuth()
  const navigate = useNavigate()
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (jobData) => {
    try {
      setLoading(true)
      await companyAPI.postJob(jobData)
      toast.success('Job posted successfully!')
      navigate('/company/jobs')
    } catch (error) {
      toast.error('Failed to post job')
      console.error(error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="max-w-4xl mx-auto">
      <div className="flex items-center mb-6">
        <button
          onClick={() => navigate('/company/jobs')}
          className="flex items-center text-[#ea580c] hover:text-[#c2410c] mr-4"
        >
          <ArrowLeft className="h-5 w-5 mr-1" />
          Back
        </button>
        <h1 className="text-2xl font-bold text-gray-900">Post New Job</h1>
      </div>

      <div className="bg-white rounded-lg shadow p-6">
        <div className="flex items-center mb-6">
          <div className="p-3 rounded-full bg-[#ffedd5] text-[#ea580c]">
            <Briefcase className="h-6 w-6" />
          </div>
          <div className="ml-4">
            <h2 className="text-lg font-medium text-gray-900">Job Details</h2>
            <p className="text-gray-600">Fill in the details for your new job posting</p>
          </div>
        </div>

        <JobForm onSubmit={handleSubmit} loading={loading} />
      </div>
    </div>
  )
}

export default PostJob