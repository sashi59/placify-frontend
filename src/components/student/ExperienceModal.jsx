import { useState } from 'react'
import { X, Star, ThumbsUp, ThumbsDown } from 'lucide-react'
import { experienceAPI } from '../../utils/api'
import toast from 'react-hot-toast'

const ExperienceModal = ({ job, onClose, studentId }) => {
  const [formData, setFormData] = useState({
    roundType: 'Technical',
    questions: '',
    topics: '',
    difficulty: 'Medium',
    rating: 5,
    feedback: ''
  })
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)

    try {
      const experienceData = {
        userId: studentId,
        companyId: job.companyId?._id || job.companyId,
        jobId: job._id,
        roundType: formData.roundType,
        questions: formData.questions.split('\n').filter(q => q.trim()),
        topics: formData.topics.split(',').map(t => t.trim()),
        difficulty: formData.difficulty,
        rating: formData.rating,
        feedback: formData.feedback
      }

      await experienceAPI.createExperience(experienceData)
      toast.success('Experience shared successfully!')
      onClose()
    } catch (error) {
      toast.error('Failed to share experience')
      console.error(error)
    } finally {
      setLoading(false)
    }
  }

  const handleChange = (e) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }))
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between p-6 border-b">
          <h2 className="text-xl font-semibold">Share Your Interview Experience</h2>
          <button onClick={onClose} className="text-gray-500 hover:text-gray-700">
            <X className="h-6 w-6" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          <div>
            <h3 className="text-lg font-medium text-gray-900 mb-2">
              {job.title} - {job.companyId?.name}
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Round Type
              </label>
              <select
                name="roundType"
                value={formData.roundType}
                onChange={handleChange}
                className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-primary-500 focus:border-primary-500"
                required
              >
                <option value="Aptitude">Aptitude Test</option>
                <option value="Technical">Technical Interview</option>
                <option value="HR">HR Interview</option>
                <option value="Group Discussion">Group Discussion</option>
                <option value="Presentation">Presentation</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Difficulty Level
              </label>
              <select
                name="difficulty"
                value={formData.difficulty}
                onChange={handleChange}
                className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-primary-500 focus:border-primary-500"
                required
              >
                <option value="Easy">Easy</option>
                <option value="Medium">Medium</option>
                <option value="Hard">Hard</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Rating
            </label>
            <div className="flex items-center space-x-1">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  type="button"
                  onClick={() => setFormData(prev => ({ ...prev, rating: star }))}
                  className="text-2xl focus:outline-none"
                >
                  <Star
                    className={`h-6 w-6 ${
                      star <= formData.rating
                        ? 'text-yellow-400 fill-current'
                        : 'text-gray-300'
                    }`}
                  />
                </button>
              ))}
              <span className="ml-2 text-sm text-gray-600">{formData.rating}/5</span>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Questions Asked (one per line)
            </label>
            <textarea
              name="questions"
              value={formData.questions}
              onChange={handleChange}
              rows={4}
              placeholder="What programming questions were you asked?
Describe the system design question...
What behavioral questions came up?"
              className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-primary-500 focus:border-primary-500"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Topics Covered (comma separated)
            </label>
            <input
              type="text"
              name="topics"
              value={formData.topics}
              onChange={handleChange}
              placeholder="Data Structures, Algorithms, System Design, OOP"
              className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-primary-500 focus:border-primary-500"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Additional Feedback & Tips
            </label>
            <textarea
              name="feedback"
              value={formData.feedback}
              onChange={handleChange}
              rows={3}
              placeholder="Share your overall experience, preparation tips, interview environment, etc."
              className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-primary-500 focus:border-primary-500"
            />
          </div>

          <div className="flex justify-end space-x-3 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading}
              className="px-4 py-2 bg-primary-600 text-white rounded-md hover:bg-primary-700 disabled:opacity-50"
            >
              {loading ? 'Sharing...' : 'Share Experience'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default ExperienceModal