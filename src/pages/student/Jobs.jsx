// // // import { useState, useEffect } from 'react'
// // // import { useAuth } from '../../contexts/AuthContext'
// // // import { studentAPI, roundsAPI } from '../../utils/api'
// // // import JobCard from '../../components/student/JobCard'
// // // import { Briefcase, Search, Filter } from 'lucide-react'
// // // import toast from 'react-hot-toast'

// // // const Jobs = () => {
// // //   const { currentUser } = useAuth()
// // //   const [jobs, setJobs] = useState([])
// // //   const [filteredJobs, setFilteredJobs] = useState([])
// // //   const [loading, setLoading] = useState(true)
// // //   const [searchTerm, setSearchTerm] = useState('')
// // //   const [filters, setFilters] = useState({
// // //     branch: '',
// // //     minCgpa: '',
// // //     skills: ''
// // //   })

// // //   useEffect(() => {
// // //     fetchJobs()
// // //   }, [])

// // //   useEffect(() => {
// // //     filterJobs()
// // //   }, [jobs, searchTerm, filters])

// // //   const fetchJobs = async () => {
// // //     try {
// // //       // In a real app, you would have an API endpoint to fetch all jobs
// // //       // For now, we'll simulate this with mock data or by fetching from company API
// // //       const response = await roundsAPI.getRoundsByJob('all') // This would be a custom endpoint
// // //       setJobs(response.data)
// // //     } catch (error) {
// // //       toast.error('Failed to fetch jobs')
// // //       console.error(error)
// // //     } finally {
// // //       setLoading(false)
// // //     }
// // //   }
// // import { useState, useEffect } from 'react'
// // import { useAuth } from '../../contexts/AuthContext'
// // import { jobsAPI, studentAPI } from '../../utils/api'
// // import JobCard from '../../components/student/JobCard'
// // import { Briefcase, Search, Filter } from 'lucide-react'
// // import toast from 'react-hot-toast'

// // const Jobs = () => {
// //   const { currentUser } = useAuth()
// //   const [jobs, setJobs] = useState([])
// //   const [filteredJobs, setFilteredJobs] = useState([])
// //   const [loading, setLoading] = useState(true)
// //   const [searchTerm, setSearchTerm] = useState('')
// //   const [filters, setFilters] = useState({
// //     branch: '',
// //     minCgpa: '',
// //     skills: ''
// //   })

// //   useEffect(() => {
// //     fetchJobs()
// //   }, [])

// //   useEffect(() => {
// //     filterJobs()
// //   }, [jobs, searchTerm, filters])

// //   const fetchJobs = async () => {
// //     try {
// //       setLoading(true)
// //       const response = await jobsAPI.getAllJobs()
// //       setJobs(response.data)
// //     } catch (error) {
// //       toast.error('Failed to fetch jobs')
// //       console.error(error)
// //     } finally {
// //       setLoading(false)
// //     }
// //   }

// //   // ... rest of the code (filterJobs, handleApply, etc.)

// //   const filterJobs = () => {
// //     let result = jobs

// //     // Apply search filter
// //     if (searchTerm) {
// //       result = result.filter(job =>
// //         job.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
// //         job.companyId?.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
// //         job.description.toLowerCase().includes(searchTerm.toLowerCase())
// //       )
// //     }

// //     // Apply branch filter
// //     if (filters.branch) {
// //       result = result.filter(job =>
// //         job.requirements.branch.includes(filters.branch)
// //       )
// //     }

// //     // Apply CGPA filter
// //     if (filters.minCgpa) {
// //       const minCgpa = parseFloat(filters.minCgpa)
// //       result = result.filter(job =>
// //         job.requirements.cgpa <= minCgpa
// //       )
// //     }

// //     // Apply skills filter
// //     if (filters.skills) {
// //       const skillsArray = filters.skills.split(',').map(skill => skill.trim().toLowerCase())
// //       result = result.filter(job =>
// //         skillsArray.some(skill =>
// //           job.requirements.skills.some(jobSkill =>
// //             jobSkill.toLowerCase().includes(skill)
// //           )
// //         )
// //       )
// //     }

// //     setFilteredJobs(result)
// //   }

// //   const handleApply = async (jobId) => {
// //     try {
// //       await studentAPI.applyForJob(currentUser._id, jobId)
// //       toast.success('Application submitted successfully!')
// //       // Refresh jobs to update application status
// //       fetchJobs()
// //     } catch (error) {
// //       toast.error(error.response?.data?.message || 'Failed to apply for job')
// //     }
// //   }

// //   if (loading) {
// //     return (
// //       <div className="flex justify-center items-center h-64">
// //         <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#ea580c]"></div>
// //       </div>
// //     )
// //   }

// //   return (
// //     <div className="space-y-6">
// //       {/* Header */}
// //       <div className="bg-white rounded-lg shadow p-6">
// //         <h1 className="text-2xl font-bold text-gray-900">Job Opportunities</h1>
// //         <p className="text-gray-600 mt-2">
// //           Browse and apply for exciting job opportunities from top companies.
// //         </p>
// //       </div>

// //       {/* Search and Filters */}
// //       <div className="bg-white rounded-lg shadow p-6">
// //         <div className="flex flex-col md:flex-row gap-4">
// //           <div className="flex-1 relative">
// //             <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
// //               <Search className="h-5 w-5 text-gray-400" />
// //             </div>
// //             <input
// //               type="text"
// //               placeholder="Search jobs by title, company, or description..."
// //               value={searchTerm}
// //               onChange={(e) => setSearchTerm(e.target.value)}
// //               className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-[#f97316] focus:border-[#f97316]"
// //             />
// //           </div>
          
// //           <div className="flex items-center space-x-2">
// //             <Filter className="h-5 w-5 text-gray-400" />
// //             <span className="text-sm text-gray-600">Filters:</span>
// //           </div>
// //         </div>

// //         <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">
// //           <div>
// //             <label className="block text-sm font-medium text-gray-700">Branch</label>
// //             <select
// //               value={filters.branch}
// //               onChange={(e) => setFilters({ ...filters, branch: e.target.value })}
// //               className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-[#f97316] focus:border-[#f97316]"
// //             >
// //               <option value="">All Branches</option>
// //               <option value="Computer Science">Computer Science</option>
// //               <option value="Information Technology">Information Technology</option>
// //               <option value="Electronics">Electronics</option>
// //               <option value="Mechanical">Mechanical</option>
// //               <option value="Civil">Civil</option>
// //               <option value="Electrical">Electrical</option>
// //             </select>
// //           </div>

// //           <div>
// //             <label className="block text-sm font-medium text-gray-700">Min CGPA</label>
// //             <input
// //               type="number"
// //               step="0.1"
// //               min="0"
// //               max="10"
// //               value={filters.minCgpa}
// //               onChange={(e) => setFilters({ ...filters, minCgpa: e.target.value })}
// //               className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-[#f97316] focus:border-[#f97316]"
// //             />
// //           </div>

// //           <div>
// //             <label className="block text-sm font-medium text-gray-700">Skills</label>
// //             <input
// //               type="text"
// //               placeholder="JavaScript, React, Node.js"
// //               value={filters.skills}
// //               onChange={(e) => setFilters({ ...filters, skills: e.target.value })}
// //               className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-[#f97316] focus:border-[#f97316]"
// //             />
// //           </div>
// //         </div>
// //       </div>

// //       {/* Jobs List */}
// //       <div className="space-y-4">
// //         {filteredJobs.length > 0 ? (
// //           filteredJobs.map((job) => (
// //             <JobCard
// //               key={job._id}
// //               job={job}
// //               onApply={handleApply}
// //               studentId={currentUser._id}
// //             />
// //           ))
// //         ) : (
// //           <div className="bg-white rounded-lg shadow p-8 text-center">
// //             <Briefcase className="mx-auto h-12 w-12 text-gray-400" />
// //             <h3 className="mt-2 text-sm font-medium text-gray-900">No jobs found</h3>
// //             <p className="mt-1 text-sm text-gray-500">
// //               Try adjusting your search or filter criteria.
// //             </p>
// //           </div>
// //         )}
// //       </div>
// //     </div>
// //   )
// // }

// // export default Jobs

// import { useState, useEffect } from 'react'
// import { useAuth } from '../../contexts/AuthContext'
// import { jobsAPI, studentAPI } from '../../utils/api'
// import JobCard from '../../components/student/JobCard'
// import { Briefcase, Search, Filter } from 'lucide-react'
// import toast from 'react-hot-toast'

// const Jobs = () => {
//   const { currentUser } = useAuth()
//   const [jobs, setJobs] = useState([])
//   const [filteredJobs, setFilteredJobs] = useState([])
//   const [loading, setLoading] = useState(true)
//   const [searchTerm, setSearchTerm] = useState('')
//   const [filters, setFilters] = useState({
//     branch: '',
//     minCgpa: '',
//     skills: ''
//   })

//   useEffect(() => {
//     fetchJobs()
//   }, [])

//   useEffect(() => {
//     filterJobs()
//   }, [jobs, searchTerm, filters])

//   const fetchJobs = async () => {
//     try {
//       setLoading(true)
//       // Use the new jobsAPI to get all jobs
//       const response = await jobsAPI.getAllJobs()
//       setJobs(response.data)
//     } catch (error) {
//       console.error('Error fetching jobs:', error)
//       // If the endpoint doesn't exist, use mock data for demo
//       setJobs(getMockJobs())
//       toast.error('Using demo data - backend endpoint not available')
//     } finally {
//       setLoading(false)
//     }
//   }

//   const filterJobs = () => {
//     let result = jobs

//     // Apply search filter
//     if (searchTerm) {
//       result = result.filter(job =>
//         job.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
//         job.companyId?.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
//         job.description.toLowerCase().includes(searchTerm.toLowerCase())
//       )
//     }

//     // Apply branch filter
//     if (filters.branch) {
//       result = result.filter(job =>
//         job.requirements?.branch?.includes(filters.branch)
//       )
//     }

//     // Apply CGPA filter
//     if (filters.minCgpa) {
//       const minCgpa = parseFloat(filters.minCgpa)
//       result = result.filter(job =>
//         !job.requirements?.cgpa || job.requirements.cgpa <= minCgpa
//       )
//     }

//     // Apply skills filter
//     if (filters.skills) {
//       const skillsArray = filters.skills.split(',').map(skill => skill.trim().toLowerCase())
//       result = result.filter(job =>
//         skillsArray.some(skill =>
//           job.requirements?.skills?.some(jobSkill =>
//             jobSkill.toLowerCase().includes(skill)
//           )
//         )
//       )
//     }

//     setFilteredJobs(result)
//   }

//   const handleApply = async (jobId) => {
//     try {
//       await studentAPI.applyForJob(currentUser._id, jobId)
//       toast.success('Application submitted successfully!')
//       // Refresh jobs to update application status
//       fetchJobs()
//     } catch (error) {
//       toast.error(error.response?.data?.message || 'Failed to apply for job')
//     }
//   }

//   // Mock data for demo purposes
//   const getMockJobs = () => [
//     {
//       _id: '1',
//       title: 'Full Stack Developer',
//       companyId: {
//         name: 'Tech Solutions Inc.',
//         logo: ''
//       },
//       description: 'We are looking for a skilled Full Stack Developer to join our team. You will be responsible for developing and maintaining web applications using modern technologies.',
//       requirements: {
//         skills: ['JavaScript', 'React', 'Node.js', 'MongoDB'],
//         cgpa: 7.5,
//         branch: ['Computer Science', 'Information Technology']
//       },
//       salary: '12-15 LPA',
//       location: 'Bangalore',
//       deadline: '2023-12-31',
//       appliedStudents: []
//     },
//     {
//       _id: '2',
//       title: 'Data Scientist',
//       companyId: {
//         name: 'Data Analytics Pro',
//         logo: ''
//       },
//       description: 'We are seeking a Data Scientist to analyze large amounts of raw information to find patterns and build data products to extract valuable business insights.',
//       requirements: {
//         skills: ['Python', 'Machine Learning', 'SQL', 'Statistics'],
//         cgpa: 8.0,
//         branch: ['Computer Science', 'Information Technology', 'Mathematics']
//       },
//       salary: '15-18 LPA',
//       location: 'Mumbai',
//       deadline: '2024-01-15',
//       appliedStudents: []
//     }
//   ]

//   if (loading) {
//     return (
//       <div className="flex justify-center items-center h-64">
//         <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#ea580c]"></div>
//       </div>
//     )
//   }

//   return (
//     <div className="space-y-6">
//       {/* Header */}
//       <div className="bg-white rounded-lg shadow p-6">
//         <h1 className="text-2xl font-bold text-gray-900">Job Opportunities</h1>
//         <p className="text-gray-600 mt-2">
//           Browse and apply for exciting job opportunities from top companies.
//         </p>
//       </div>

//       {/* Search and Filters */}
//       <div className="bg-white rounded-lg shadow p-6">
//         <div className="flex flex-col md:flex-row gap-4">
//           <div className="flex-1 relative">
//             <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
//               <Search className="h-5 w-5 text-gray-400" />
//             </div>
//             <input
//               type="text"
//               placeholder="Search jobs by title, company, or description..."
//               value={searchTerm}
//               onChange={(e) => setSearchTerm(e.target.value)}
//               className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-[#f97316] focus:border-[#f97316]"
//             />
//           </div>
          
//           <div className="flex items-center space-x-2">
//             <Filter className="h-5 w-5 text-gray-400" />
//             <span className="text-sm text-gray-600">Filters:</span>
//           </div>
//         </div>

//         <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">
//           <div>
//             <label className="block text-sm font-medium text-gray-700">Branch</label>
//             <select
//               value={filters.branch}
//               onChange={(e) => setFilters({ ...filters, branch: e.target.value })}
//               className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-[#f97316] focus:border-[#f97316]"
//             >
//               <option value="">All Branches</option>
//               <option value="Computer Science">Computer Science</option>
//               <option value="Information Technology">Information Technology</option>
//               <option value="Electronics">Electronics</option>
//               <option value="Mechanical">Mechanical</option>
//               <option value="Civil">Civil</option>
//               <option value="Electrical">Electrical</option>
//             </select>
//           </div>

//           <div>
//             <label className="block text-sm font-medium text-gray-700">Min CGPA</label>
//             <input
//               type="number"
//               step="0.1"
//               min="0"
//               max="10"
//               value={filters.minCgpa}
//               onChange={(e) => setFilters({ ...filters, minCgpa: e.target.value })}
//               className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-[#f97316] focus:border-[#f97316]"
//               placeholder="0.0"
//             />
//           </div>

//           <div>
//             <label className="block text-sm font-medium text-gray-700">Skills</label>
//             <input
//               type="text"
//               placeholder="JavaScript, React, Node.js"
//               value={filters.skills}
//               onChange={(e) => setFilters({ ...filters, skills: e.target.value })}
//               className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-[#f97316] focus:border-[#f97316]"
//             />
//           </div>
//         </div>
//       </div>

//       {/* Jobs List */}
//       <div className="space-y-4">
//         {filteredJobs.length > 0 ? (
//           filteredJobs.map((job) => (
//             <JobCard
//               key={job._id}
//               job={job}
//               onApply={handleApply}
//               studentId={currentUser._id}
//             />
//           ))
//         ) : (
//           <div className="bg-white rounded-lg shadow p-8 text-center">
//             <Briefcase className="mx-auto h-12 w-12 text-gray-400" />
//             <h3 className="mt-2 text-sm font-medium text-gray-900">No jobs found</h3>
//             <p className="mt-1 text-sm text-gray-500">
//               Try adjusting your search or filter criteria.
//             </p>
//           </div>
//         )}
//       </div>
//     </div>
//   )
// }

// export default Jobs

import { useState, useEffect } from 'react'
import { useAuth } from '../../contexts/AuthContext'
import { jobsAPI, studentAPI } from '../../utils/api'
import JobCard from '../../components/student/JobCard'
import CompanyExperiencesModal from '../../components/student/CompanyExperiencesModal'
import { Briefcase, Search, Filter, TrendingUp } from 'lucide-react'
import toast from 'react-hot-toast'

const Jobs = () => {
  const { currentUser } = useAuth()
  const [jobs, setJobs] = useState([])
  const [filteredJobs, setFilteredJobs] = useState([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedJob, setSelectedJob] = useState(null)
  const [showExperiencesModal, setShowExperiencesModal] = useState(false)
  const [filters, setFilters] = useState({
    branch: '',
    minCgpa: '',
    skills: ''
  })

  useEffect(() => {
    fetchJobs()
  }, [])

  useEffect(() => {
    filterJobs()
  }, [jobs, searchTerm, filters])

  const fetchJobs = async () => {
    try {
      setLoading(true)
      const response = await jobsAPI.getAllJobs()
      setJobs(response.data)
    } catch (error) {
      console.error('Error fetching jobs:', error)
      setJobs(getMockJobs())
      toast.error('Using demo data - backend endpoint not available')
    } finally {
      setLoading(false)
    }
  }

  const filterJobs = () => {
    let result = jobs

    // Apply search filter
    if (searchTerm) {
      result = result.filter(job =>
        job.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        job.companyId?.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        job.description.toLowerCase().includes(searchTerm.toLowerCase())
      )
    }

    // Apply branch filter
    if (filters.branch) {
      result = result.filter(job =>
        job.requirements?.branch?.includes(filters.branch)
      )
    }

    // Apply CGPA filter
    if (filters.minCgpa) {
      const minCgpa = parseFloat(filters.minCgpa)
      result = result.filter(job =>
        !job.requirements?.cgpa || job.requirements.cgpa <= minCgpa
      )
    }

    // Apply skills filter
    if (filters.skills) {
      const skillsArray = filters.skills.split(',').map(skill => skill.trim().toLowerCase())
      result = result.filter(job =>
        skillsArray.some(skill =>
          job.requirements?.skills?.some(jobSkill =>
            jobSkill.toLowerCase().includes(skill)
          )
        )
      )
    }

    setFilteredJobs(result)
  }

  const handleApply = async (jobId) => {
    try {
      await studentAPI.applyForJob(currentUser._id, jobId)
      toast.success('Application submitted successfully!')
      fetchJobs()
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to apply for job')
    }
  }

  const handleViewExperiences = (job) => {
    setSelectedJob(job)
    setShowExperiencesModal(true)
  }

  // Mock data for demo purposes
  const getMockJobs = () => [
    {
      _id: '1',
      title: 'Full Stack Developer',
      companyId: {
        _id: 'comp1',
        name: 'Tech Solutions Inc.',
        logo: '',
        description: 'Leading technology company specializing in web development',
        avgPackage: '15 LPA',
        trendData: 'Growing rapidly'
      },
      description: 'We are looking for a skilled Full Stack Developer to join our team.',
      requirements: {
        skills: ['JavaScript', 'React', 'Node.js', 'MongoDB'],
        cgpa: 7.5,
        branch: ['Computer Science', 'Information Technology']
      },
      salary: '12-15 LPA',
      location: 'Bangalore',
      deadline: '2023-12-31',
      appliedStudents: []
    }
  ]

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white rounded-lg shadow p-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Job Opportunities</h1>
            <p className="text-gray-600 mt-2">
              Browse and apply for exciting job opportunities from top companies.
            </p>
          </div>
          <div className="flex items-center text-sm text-primary-600">
            <TrendingUp className="h-5 w-5 mr-1" />
            <span>View company trends and interview experiences</span>
          </div>
        </div>
      </div>

      {/* Search and Filters */}
      <div className="bg-white rounded-lg shadow p-6">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex-1 relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Search className="h-5 w-5 text-gray-400" />
            </div>
            <input
              type="text"
              placeholder="Search jobs by title, company, or description..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-primary-500 focus:border-primary-500"
            />
          </div>
          
          <div className="flex items-center space-x-2">
            <Filter className="h-5 w-5 text-gray-400" />
            <span className="text-sm text-gray-600">Filters:</span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">
          <div>
            <label className="block text-sm font-medium text-gray-700">Branch</label>
            <select
              value={filters.branch}
              onChange={(e) => setFilters({ ...filters, branch: e.target.value })}
              className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-primary-500 focus:border-primary-500"
            >
              <option value="">All Branches</option>
              <option value="Computer Science">Computer Science</option>
              <option value="Information Technology">Information Technology</option>
              <option value="Electronics">Electronics</option>
              <option value="Mechanical">Mechanical</option>
              <option value="Civil">Civil</option>
              <option value="Electrical">Electrical</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">Min CGPA</label>
            <input
              type="number"
              step="0.1"
              min="0"
              max="10"
              value={filters.minCgpa}
              onChange={(e) => setFilters({ ...filters, minCgpa: e.target.value })}
              className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-primary-500 focus:border-primary-500"
              placeholder="0.0"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">Skills</label>
            <input
              type="text"
              placeholder="JavaScript, React, Node.js"
              value={filters.skills}
              onChange={(e) => setFilters({ ...filters, skills: e.target.value })}
              className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-primary-500 focus:border-primary-500"
            />
          </div>
        </div>
      </div>

      {/* Jobs List */}
      <div className="space-y-4">
        {filteredJobs.length > 0 ? (
          filteredJobs.map((job) => (
            <JobCard
              key={job._id}
              job={job}
              onApply={handleApply}
              onViewExperiences={handleViewExperiences}
              studentId={currentUser._id}
            />
          ))
        ) : (
          <div className="bg-white rounded-lg shadow p-8 text-center">
            <Briefcase className="mx-auto h-12 w-12 text-gray-400" />
            <h3 className="mt-2 text-sm font-medium text-gray-900">No jobs found</h3>
            <p className="mt-1 text-sm text-gray-500">
              Try adjusting your search or filter criteria.
            </p>
          </div>
        )}
      </div>

      {/* Experiences Modal */}
      {showExperiencesModal && selectedJob && (
        <CompanyExperiencesModal
          job={selectedJob}
          onClose={() => {
            setShowExperiencesModal(false)
            setSelectedJob(null)
          }}
        />
      )}
    </div>
  )
}

export default Jobs