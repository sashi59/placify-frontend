// import { useState, useEffect } from 'react'
// import { X, Star, ThumbsUp, ThumbsDown, Filter } from 'lucide-react'
// import { experienceAPI, companyAPI } from '../../utils/api'
// import toast from 'react-hot-toast'

// const CompanyExperiencesModal = ({ job, onClose }) => {
//   const [experiences, setExperiences] = useState([])
//   const [company, setCompany] = useState(null)
//   const [loading, setLoading] = useState(true)
//   const [filter, setFilter] = useState('All')
//   const [stats, setStats] = useState({
//     totalExperiences: 0,
//     averageRating: 0,
//     roundDistribution: {}
//   })

//   useEffect(() => {
//     fetchData()
//   }, [job])

//   const fetchData = async () => {
//     try {
//       setLoading(true)
      
//       // Fetch company details
//       const companyResponse = await companyAPI.getCompanyProfile(job.companyId?._id || job.companyId)
//       setCompany(companyResponse.data)
      
//       // Fetch experiences
//       const experiencesResponse = await experienceAPI.getExperiencesByCompany(job.companyId?._id || job.companyId)
//       const experiencesData = experiencesResponse.data
//       setExperiences(experiencesData)

//       // Calculate stats
//       const total = experiencesData.length
//       const avgRating = total > 0 
//         ? experiencesData.reduce((sum, exp) => sum + exp.rating, 0) / total 
//         : 0
      
//       const roundDist = experiencesData.reduce((acc, exp) => {
//         acc[exp.roundType] = (acc[exp.roundType] || 0) + 1
//         return acc
//       }, {})

//       setStats({
//         totalExperiences: total,
//         averageRating: avgRating,
//         roundDistribution: roundDist
//       })
//     } catch (error) {
//       toast.error('Failed to load experiences')
//       console.error(error)
//     } finally {
//       setLoading(false)
//     }
//   }

//   const handleVote = async (experienceId, type) => {
//     try {
//       if (type === 'upvote') {
//         await experienceAPI.upvoteExperience(experienceId)
//       } else {
//         await experienceAPI.downvoteExperience(experienceId)
//       }
//       // Refresh experiences to get updated votes
//       fetchData()
//     } catch (error) {
//       toast.error('Failed to vote')
//       console.error(error)
//     }
//   }

//   const filteredExperiences = filter === 'All' 
//     ? experiences 
//     : experiences.filter(exp => exp.roundType === filter)

//   const getDifficultyColor = (difficulty) => {
//     switch (difficulty) {
//       case 'Easy': return 'text-green-600 bg-green-100'
//       case 'Medium': return 'text-yellow-600 bg-yellow-100'
//       case 'Hard': return 'text-red-600 bg-red-100'
//       default: return 'text-gray-600 bg-gray-100'
//     }
//   }

//   if (loading) {
//     return (
//       <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
//         <div className="bg-white rounded-lg p-8">
//           <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
//         </div>
//       </div>
//     )
//   }

//   return (
//     <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
//       <div className="bg-white rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto">
//         <div className="flex items-center justify-between p-6 border-b">
//           <div>
//             <h2 className="text-xl font-semibold">Interview Experiences</h2>
//             <p className="text-gray-600">{job.title} - {company?.name}</p>
//           </div>
//           <button onClick={onClose} className="text-gray-500 hover:text-gray-700">
//             <X className="h-6 w-6" />
//           </button>
//         </div>

//         {/* Company Stats */}
//         <div className="p-6 bg-gray-50 border-b">
//           <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
//             <div className="text-center">
//               <div className="text-2xl font-bold text-primary-600">{stats.totalExperiences}</div>
//               <div className="text-sm text-gray-600">Total Experiences</div>
//             </div>
//             <div className="text-center">
//               <div className="text-2xl font-bold text-primary-600">
//                 {stats.averageRating.toFixed(1)}
//               </div>
//               <div className="text-sm text-gray-600">Average Rating</div>
//             </div>
//             <div className="text-center">
//               <div className="text-2xl font-bold text-primary-600">
//                 {company?.avgPackage || 'N/A'}
//               </div>
//               <div className="text-sm text-gray-600">Average Package</div>
//             </div>
//           </div>

//           {/* Round Distribution */}
//           <div className="mt-4">
//             <h3 className="text-sm font-medium text-gray-700 mb-2">Round Distribution</h3>
//             <div className="flex flex-wrap gap-2">
//               {Object.entries(stats.roundDistribution).map(([round, count]) => (
//                 <span key={round} className="px-3 py-1 bg-primary-100 text-primary-800 text-sm rounded-full">
//                   {round}: {count}
//                 </span>
//               ))}
//             </div>
//           </div>
//         </div>

//         {/* Filters */}
//         <div className="p-4 border-b">
//           <div className="flex items-center space-x-2">
//             <Filter className="h-4 w-4 text-gray-400" />
//             <span className="text-sm font-medium text-gray-700">Filter by:</span>
//             {['All', 'Technical', 'HR', 'Aptitude', 'Group Discussion'].map((type) => (
//               <button
//                 key={type}
//                 onClick={() => setFilter(type)}
//                 className={`px-3 py-1 rounded-full text-sm ${
//                   filter === type
//                     ? 'bg-primary-600 text-white'
//                     : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
//                 }`}
//               >
//                 {type}
//               </button>
//             ))}
//           </div>
//         </div>

//         {/* Experiences List */}
//         <div className="p-6 space-y-6">
//           {filteredExperiences.length > 0 ? (
//             filteredExperiences.map((experience) => (
//               <div key={experience._id} className="border rounded-lg p-4">
//                 <div className="flex items-start justify-between mb-3">
//                   <div>
//                     <h3 className="font-semibold text-gray-900">{experience.roundType} Round</h3>
//                     <div className="flex items-center space-x-4 mt-1">
//                       <div className="flex items-center">
//                         {[1, 2, 3, 4, 5].map((star) => (
//                           <Star
//                             key={star}
//                             className={`h-4 w-4 ${
//                               star <= experience.rating
//                                 ? 'text-yellow-400 fill-current'
//                                 : 'text-gray-300'
//                             }`}
//                           />
//                         ))}
//                       </div>
//                       <span className={`px-2 py-1 text-xs rounded-full ${getDifficultyColor(experience.difficulty)}`}>
//                         {experience.difficulty}
//                       </span>
//                     </div>
//                   </div>
//                   <div className="flex items-center space-x-2">
//                     <button
//                       onClick={() => handleVote(experience._id, 'upvote')}
//                       className="flex items-center space-x-1 text-green-600 hover:text-green-700"
//                     >
//                       <ThumbsUp className="h-4 w-4" />
//                       <span>{experience.upvotes || 0}</span>
//                     </button>
//                     <button
//                       onClick={() => handleVote(experience._id, 'downvote')}
//                       className="flex items-center space-x-1 text-red-600 hover:text-red-700"
//                     >
//                       <ThumbsDown className="h-4 w-4" />
//                       <span>{experience.downvotes || 0}</span>
//                     </button>
//                   </div>
//                 </div>

//                 {/* Questions */}
//                 {experience.questions && experience.questions.length > 0 && (
//                   <div className="mb-3">
//                     <h4 className="text-sm font-medium text-gray-700 mb-2">Questions Asked:</h4>
//                     <ul className="list-disc list-inside space-y-1 text-sm text-gray-600">
//                       {experience.questions.map((question, idx) => (
//                         <li key={idx}>{question}</li>
//                       ))}
//                     </ul>
//                   </div>
//                 )}

//                 {/* Topics */}
//                 {experience.topics && experience.topics.length > 0 && (
//                   <div className="mb-3">
//                     <h4 className="text-sm font-medium text-gray-700 mb-2">Topics Covered:</h4>
//                     <div className="flex flex-wrap gap-2">
//                       {experience.topics.map((topic, idx) => (
//                         <span
//                           key={idx}
//                           className="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded-full"
//                         >
//                           {topic}
//                         </span>
//                       ))}
//                     </div>
//                   </div>
//                 )}

//                 {/* Feedback */}
//                 {experience.feedback && (
//                   <div>
//                     <h4 className="text-sm font-medium text-gray-700 mb-2">Feedback & Tips:</h4>
//                     <p className="text-sm text-gray-600">{experience.feedback}</p>
//                   </div>
//                 )}
//               </div>
//             ))
//           ) : (
//             <div className="text-center py-8 text-gray-500">
//               No experiences shared yet for this company.
//             </div>
//           )}
//         </div>
//       </div>
//     </div>
//   )
// }

// export default CompanyExperiencesModal

import { useState, useEffect } from 'react'
import { X, Star, ThumbsUp, ThumbsDown, Filter, TrendingUp, Users } from 'lucide-react'
import { experienceAPI, companyProfileAPI } from '../../utils/api'
import toast from 'react-hot-toast'

const CompanyExperiencesModal = ({ job, onClose }) => {
  const [experiences, setExperiences] = useState([])
  const [company, setCompany] = useState(null)
  const [loading, setLoading] = useState(true)
  const [filter, setFilter] = useState('All')
  const [stats, setStats] = useState({
    totalExperiences: 0,
    averageRating: 0,
    roundDistribution: {},
    difficultyDistribution: {}
  })

  useEffect(() => {
    fetchData()
  }, [job])

  const fetchData = async () => {
    try {
      setLoading(true)
      
      // Fetch company details
      if (job.companyId?._id || job.companyId) {
        const companyResponse = await companyProfileAPI.getCompanyProfile(job.companyId?._id || job.companyId)
        setCompany(companyResponse.data)
      }
      
      // Fetch experiences and stats
      const companyId = job.companyId?._id || job.companyId
      if (companyId) {
        const [experiencesResponse, statsResponse] = await Promise.all([
          experienceAPI.getExperiencesByCompany(companyId),
          experienceAPI.getExperienceStats(companyId)
        ])
        
        setExperiences(experiencesResponse.data)
        setStats(statsResponse.data)
      }
    } catch (error) {
      console.error('Error fetching data:', error)
      // Use mock data for demo
      setExperiences(getMockExperiences())
      setStats(getMockStats())
      setCompany(getMockCompany())
      toast.error('Using demo data - backend endpoints not available')
    } finally {
      setLoading(false)
    }
  }

  const handleVote = async (experienceId, type) => {
    try {
      if (type === 'upvote') {
        await experienceAPI.upvoteExperience(experienceId)
      } else {
        await experienceAPI.downvoteExperience(experienceId)
      }
      // Refresh experiences to get updated votes
      fetchData()
    } catch (error) {
      toast.error('Failed to vote')
      console.error(error)
    }
  }

  const filteredExperiences = filter === 'All' 
    ? experiences 
    : experiences.filter(exp => exp.roundType === filter)

  const getDifficultyColor = (difficulty) => {
    switch (difficulty) {
      case 'Easy': return 'text-green-600 bg-green-100'
      case 'Medium': return 'text-yellow-600 bg-yellow-100'
      case 'Hard': return 'text-red-600 bg-red-100'
      default: return 'text-gray-600 bg-gray-100'
    }
  }

  // Mock data for demo
  const getMockExperiences = () => [
    {
      _id: '1',
      roundType: 'Technical',
      questions: [
        "Reverse a linked list",
        "Find the longest substring without repeating characters",
        "Design a parking lot system"
      ],
      topics: ['Data Structures', 'Algorithms', 'System Design'],
      difficulty: 'Medium',
      rating: 4,
      feedback: 'The interview was challenging but fair. Focus on data structures and system design.',
      upvotes: 12,
      downvotes: 2,
      userId: { name: 'John Doe', branch: 'Computer Science' },
      createdAt: '2023-10-15'
    },
    {
      _id: '2',
      roundType: 'HR',
      questions: [
        "Tell me about yourself",
        "Why do you want to work here?",
        "Where do you see yourself in 5 years?"
      ],
      topics: ['Behavioral', 'Career Goals', 'Company Culture'],
      difficulty: 'Easy',
      rating: 5,
      feedback: 'Very friendly interview. They focus on cultural fit and long-term goals.',
      upvotes: 8,
      downvotes: 1,
      userId: { name: 'Jane Smith', branch: 'Information Technology' },
      createdAt: '2023-10-10'
    }
  ]

  const getMockStats = () => ({
    totalExperiences: 15,
    averageRating: 4.2,
    roundDistribution: {
      'Technical': 8,
      'HR': 4,
      'Aptitude': 3
    },
    difficultyDistribution: {
      'Easy': 5,
      'Medium': 8,
      'Hard': 2
    }
  })

  const getMockCompany = () => ({
    name: job.companyId?.name || 'Tech Company',
    description: 'Leading technology company specializing in innovative solutions',
    avgPackage: '15-20 LPA',
    trendData: 85,
    hiringProcess: '3 rounds: Aptitude, Technical, HR',
    focusTopics: ['Data Structures', 'Algorithms', 'System Design', 'OOP']
  })

  if (loading) {
    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
        <div className="bg-white rounded-lg p-8">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
        </div>
      </div>
    )
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between p-6 border-b">
          <div>
            <h2 className="text-xl font-semibold">Interview Experiences & Company Insights</h2>
            <p className="text-gray-600">{job.title} - {company?.name}</p>
          </div>
          <button onClick={onClose} className="text-gray-500 hover:text-gray-700">
            <X className="h-6 w-6" />
          </button>
        </div>

        {/* Company Overview */}
        <div className="p-6 bg-primary-50 border-b">
          <h3 className="text-lg font-semibold text-gray-900 mb-3">Company Overview</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <p className="text-gray-700 mb-3">{company?.description}</p>
              <div className="space-y-2">
                <div className="flex items-center text-sm text-gray-600">
                  <TrendingUp className="h-4 w-4 mr-2" />
                  <span>Trend Score: {company?.trendData || 'N/A'}/100</span>
                </div>
                <div className="flex items-center text-sm text-gray-600">
                  <Users className="h-4 w-4 mr-2" />
                  <span>Average Package: {company?.avgPackage || 'N/A'}</span>
                </div>
              </div>
            </div>
            <div>
              <h4 className="font-medium text-gray-900 mb-2">Hiring Process</h4>
              <p className="text-sm text-gray-700 mb-3">{company?.hiringProcess || 'Typically 2-3 rounds including technical and HR interviews'}</p>
              
              <h4 className="font-medium text-gray-900 mb-2">Focus Areas</h4>
              <div className="flex flex-wrap gap-2">
                {(company?.focusTopics || ['Data Structures', 'Algorithms', 'System Design']).map((topic, index) => (
                  <span key={index} className="px-2 py-1 bg-primary-100 text-primary-800 text-xs rounded-full">
                    {topic}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Statistics */}
        <div className="p-6 bg-gray-50 border-b">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Interview Statistics</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="text-center">
              <div className="text-2xl font-bold text-primary-600">{stats.totalExperiences}</div>
              <div className="text-sm text-gray-600">Total Experiences</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-primary-600">
                {stats.averageRating.toFixed(1)}
              </div>
              <div className="text-sm text-gray-600">Average Rating</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-primary-600">
                {company?.avgPackage || 'N/A'}
              </div>
              <div className="text-sm text-gray-600">Avg Package</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-primary-600">
                {stats.difficultyDistribution?.Medium || 0}
              </div>
              <div className="text-sm text-gray-600">Medium Difficulty</div>
            </div>
          </div>

          {/* Round Distribution */}
          <div className="mt-6">
            <h4 className="text-sm font-medium text-gray-700 mb-3">Round Distribution</h4>
            <div className="flex flex-wrap gap-3">
              {Object.entries(stats.roundDistribution).map(([round, count]) => (
                <div key={round} className="flex items-center">
                  <span className="px-3 py-1 bg-primary-100 text-primary-800 text-sm rounded-full">
                    {round}: {count}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Filters */}
        <div className="p-4 border-b">
          <div className="flex items-center space-x-2">
            <Filter className="h-4 w-4 text-gray-400" />
            <span className="text-sm font-medium text-gray-700">Filter by Round:</span>
            {['All', 'Technical', 'HR', 'Aptitude', 'Group Discussion'].map((type) => (
              <button
                key={type}
                onClick={() => setFilter(type)}
                className={`px-3 py-1 rounded-full text-sm ${
                  filter === type
                    ? 'bg-primary-600 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {type}
              </button>
            ))}
          </div>
        </div>

        {/* Experiences List */}
        <div className="p-6 space-y-6">
          {filteredExperiences.length > 0 ? (
            filteredExperiences.map((experience) => (
              <div key={experience._id} className="border rounded-lg p-4 hover:shadow-md transition-shadow">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <h3 className="font-semibold text-gray-900">{experience.roundType} Round</h3>
                    <div className="flex items-center space-x-4 mt-1">
                      <div className="flex items-center">
                        {[1, 2, 3, 4, 5].map((star) => (
                          <Star
                            key={star}
                            className={`h-4 w-4 ${
                              star <= experience.rating
                                ? 'text-yellow-400 fill-current'
                                : 'text-gray-300'
                            }`}
                          />
                        ))}
                      </div>
                      <span className={`px-2 py-1 text-xs rounded-full ${getDifficultyColor(experience.difficulty)}`}>
                        {experience.difficulty}
                      </span>
                      <span className="text-xs text-gray-500">
                        by {experience.userId?.name} • {experience.userId?.branch}
                      </span>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <button
                      onClick={() => handleVote(experience._id, 'upvote')}
                      className="flex items-center space-x-1 text-green-600 hover:text-green-700"
                    >
                      <ThumbsUp className="h-4 w-4" />
                      <span>{experience.upvotes || 0}</span>
                    </button>
                    <button
                      onClick={() => handleVote(experience._id, 'downvote')}
                      className="flex items-center space-x-1 text-red-600 hover:text-red-700"
                    >
                      <ThumbsDown className="h-4 w-4" />
                      <span>{experience.downvotes || 0}</span>
                    </button>
                  </div>
                </div>

                {/* Questions */}
                {experience.questions && experience.questions.length > 0 && (
                  <div className="mb-3">
                    <h4 className="text-sm font-medium text-gray-700 mb-2">Questions Asked:</h4>
                    <ul className="list-disc list-inside space-y-1 text-sm text-gray-600">
                      {experience.questions.map((question, idx) => (
                        <li key={idx}>{question}</li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Topics */}
                {experience.topics && experience.topics.length > 0 && (
                  <div className="mb-3">
                    <h4 className="text-sm font-medium text-gray-700 mb-2">Topics Covered:</h4>
                    <div className="flex flex-wrap gap-2">
                      {experience.topics.map((topic, idx) => (
                        <span
                          key={idx}
                          className="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded-full"
                        >
                          {topic}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {/* Feedback */}
                {experience.feedback && (
                  <div>
                    <h4 className="text-sm font-medium text-gray-700 mb-2">Feedback & Tips:</h4>
                    <p className="text-sm text-gray-600">{experience.feedback}</p>
                  </div>
                )}
              </div>
            ))
          ) : (
            <div className="text-center py-8 text-gray-500">
              No experiences shared yet for {filter === 'All' ? 'this company' : filter + ' rounds'}.
              <p className="text-sm mt-2">Be the first to share your interview experience!</p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default CompanyExperiencesModal