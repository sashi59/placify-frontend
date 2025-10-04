import { useForm } from 'react-hook-form'

const JobForm = ({ onSubmit, loading, initialData }) => {
  const { register, handleSubmit, formState: { errors } } = useForm({
    defaultValues: initialData || {
      title: '',
      description: '',
      requirements: {
        skills: [],
        cgpa: 0,
        branch: []
      },
      salary: '',
      location: '',
      deadline: ''
    }
  })

  const onSubmitForm = (data) => {
    const formattedData = {
      ...data,
      requirements: {
        ...data.requirements,
        cgpa: parseFloat(data.requirements.cgpa),
        skills: data.requirements.skills.split(',').map(skill => skill.trim()).filter(skill => skill),
        branch: data.requirements.branch.split(',').map(branch => branch.trim()).filter(branch => branch)
      }
    }
    onSubmit(formattedData)
  }

  return (
    <form onSubmit={handleSubmit(onSubmitForm)} className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="md:col-span-2">
          <label className="block text-sm font-medium text-gray-700">Job Title</label>
          <input
            type="text"
            {...register('title', { required: 'Job title is required' })}
            className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-[#f97316] focus:border-[#f97316]"
            placeholder="e.g., Full Stack Developer"
          />
          {errors.title && <p className="text-red-500 text-sm mt-1">{errors.title.message}</p>}
        </div>

        <div className="md:col-span-2">
          <label className="block text-sm font-medium text-gray-700">Job Description</label>
          <textarea
            rows={4}
            {...register('description', { required: 'Job description is required' })}
            className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-[#f97316] focus:border-[#f97316]"
            placeholder="Describe the role, responsibilities, and expectations..."
          />
          {errors.description && <p className="text-red-500 text-sm mt-1">{errors.description.message}</p>}
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700">Salary</label>
          <input
            type="text"
            {...register('salary', { required: 'Salary information is required' })}
            className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-[#f97316] focus:border-[#f97316]"
            placeholder="e.g., 10-15 LPA"
          />
          {errors.salary && <p className="text-red-500 text-sm mt-1">{errors.salary.message}</p>}
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700">Location</label>
          <input
            type="text"
            {...register('location', { required: 'Location is required' })}
            className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-[#f97316] focus:border-[#f97316]"
            placeholder="e.g., Bangalore, Remote"
          />
          {errors.location && <p className="text-red-500 text-sm mt-1">{errors.location.message}</p>}
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700">Application Deadline</label>
          <input
            type="date"
            {...register('deadline', { required: 'Deadline is required' })}
            className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-[#f97316] focus:border-[#f97316]"
          />
          {errors.deadline && <p className="text-red-500 text-sm mt-1">{errors.deadline.message}</p>}
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700">Minimum CGPA</label>
          <input
            type="number"
            step="0.1"
            min="0"
            max="10"
            {...register('requirements.cgpa', { 
              required: 'CGPA requirement is required',
              min: { value: 0, message: 'CGPA must be at least 0' },
              max: { value: 10, message: 'CGPA cannot exceed 10' }
            })}
            className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-[#f97316] focus:border-[#f97316]"
          />
          {errors.requirements?.cgpa && <p className="text-red-500 text-sm mt-1">{errors.requirements.cgpa.message}</p>}
        </div>

        <div className="md:col-span-2">
          <label className="block text-sm font-medium text-gray-700">Required Skills (comma separated)</label>
          <input
            type="text"
            {...register('requirements.skills', { required: 'Skills are required' })}
            className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-[#f97316] focus:border-[#f97316]"
            placeholder="e.g., JavaScript, React, Node.js"
          />
          {errors.requirements?.skills && <p className="text-red-500 text-sm mt-1">{errors.requirements.skills.message}</p>}
        </div>

        <div className="md:col-span-2">
          <label className="block text-sm font-medium text-gray-700">Eligible Branches (comma separated)</label>
          <input
            type="text"
            {...register('requirements.branch', { required: 'Eligible branches are required' })}
            className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-[#f97316] focus:border-[#f97316]"
            placeholder="e.g., Computer Science, Information Technology"
          />
          {errors.requirements?.branch && <p className="text-red-500 text-sm mt-1">{errors.requirements.branch.message}</p>}
        </div>
      </div>

      <div className="flex justify-end">
        <button
          type="submit"
          disabled={loading}
          className="px-6 py-2 bg-[#ea580c] text-white rounded-md hover:bg-[#c2410c] disabled:opacity-50"
        >
          {loading ? 'Posting Job...' : 'Post Job'}
        </button>
      </div>
    </form>
  )
}

export default JobForm