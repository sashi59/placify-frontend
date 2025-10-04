import { useState } from 'react'
import { useForm } from 'react-hook-form'

const ProfileForm = ({ profile, onSubmit, onCancel }) => {
  const { register, handleSubmit, formState: { errors } } = useForm({
    defaultValues: {
      name: profile.name,
      phone: profile.phone,
      branch: profile.branch,
      cgpa: profile.cgpa,
      skills: profile.skills.join(', '),
      resume: profile.resume
    }
  })
  const [loading, setLoading] = useState(false)

  const onSubmitForm = async (data) => {
    setLoading(true)
    const formattedData = {
      ...data,
      skills: data.skills.split(',').map(skill => skill.trim()).filter(skill => skill),
      cgpa: parseFloat(data.cgpa)
    }
    await onSubmit(formattedData)
    setLoading(false)
  }

  return (
    <form onSubmit={handleSubmit(onSubmitForm)} className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-medium text-gray-700">Name</label>
          <input
            type="text"
            {...register('name', { required: 'Name is required' })}
            className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-[#f97316] focus:border-[#f97316]"
          />
          {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name.message}</p>}
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700">Phone</label>
          <input
            type="tel"
            {...register('phone', { required: 'Phone is required' })}
            className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-[#f97316] focus:border-[#f97316]"
          />
          {errors.phone && <p className="text-red-500 text-sm mt-1">{errors.phone.message}</p>}
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700">Branch</label>
          <select
            {...register('branch', { required: 'Branch is required' })}
            className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-[#f97316] focus:border-[#f97316]"
          >
            <option value="">Select Branch</option>
            <option value="Computer Science">Computer Science</option>
            <option value="Information Technology">Information Technology</option>
            <option value="Electronics">Electronics</option>
            <option value="Mechanical">Mechanical</option>
            <option value="Civil">Civil</option>
            <option value="Electrical">Electrical</option>
          </select>
          {errors.branch && <p className="text-red-500 text-sm mt-1">{errors.branch.message}</p>}
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700">CGPA</label>
          <input
            type="number"
            step="0.01"
            min="0"
            max="10"
            {...register('cgpa', { 
              required: 'CGPA is required',
              min: { value: 0, message: 'CGPA must be at least 0' },
              max: { value: 10, message: 'CGPA cannot exceed 10' }
            })}
            className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-[#f97316] focus:border-[#f97316]"
          />
          {errors.cgpa && <p className="text-red-500 text-sm mt-1">{errors.cgpa.message}</p>}
        </div>

        <div className="md:col-span-2">
          <label className="block text-sm font-medium text-gray-700">Skills (comma separated)</label>
          <input
            type="text"
            {...register('skills', { required: 'Skills are required' })}
            placeholder="JavaScript, React, Node.js, MongoDB"
            className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-[#f97316] focus:border-[#f97316]"
          />
          {errors.skills && <p className="text-red-500 text-sm mt-1">{errors.skills.message}</p>}
        </div>

        <div className="md:col-span-2">
          <label className="block text-sm font-medium text-gray-700">Resume URL</label>
          <input
            type="url"
            {...register('resume')}
            placeholder="https://example.com/resume.pdf"
            className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-[#f97316] focus:border-[#f97316]"
          />
        </div>
      </div>

      <div className="flex justify-end space-x-3">
        <button
          type="button"
          onClick={onCancel}
          className="px-4 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50"
        >
          Cancel
        </button>
        <button
          type="submit"
          disabled={loading}
          className="px-4 py-2 bg-[#ea580c] text-white rounded-md hover:bg-[#c2410c] disabled:opacity-50"
        >
          {loading ? 'Saving...' : 'Save Changes'}
        </button>
      </div>
    </form>
  )
}

export default ProfileForm