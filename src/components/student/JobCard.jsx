// // import { useState } from 'react'
// // import { MapPin, DollarSign, Calendar, Clock, CheckCircle } from 'lucide-react'

// // const JobCard = ({ job, onApply, studentId }) => {
// //   const [applying, setApplying] = useState(false)
// //   const hasApplied = job.appliedStudents?.includes(studentId)
// //   const isEligible = checkEligibility(job)

// //   const handleApply = async () => {
// //     setApplying(true)
// //     await onApply(job._id)
// //     setApplying(false)
// //   }

// //   function checkEligibility(job) {
// //     // In a real app, you would check against the student's actual profile
// //     // For now, we'll assume eligibility based on some criteria
// //     return true
// //   }

// //   return (
// //     <div className="bg-white rounded-lg shadow p-6">
// //       <div className="flex justify-between items-start">
// //         <div className="flex-1">
// //           <h3 className="text-lg font-medium text-gray-900">{job.title}</h3>
// //           <p className="text-sm text-gray-600">{job.companyId?.name}</p>
          
// //           <div className="mt-3 space-y-2">
// //             <div className="flex items-center text-sm text-gray-600">
// //               <MapPin className="h-4 w-4 mr-1" />
// //               {job.location}
// //             </div>
// //             <div className="flex items-center text-sm text-gray-600">
// //               <DollarSign className="h-4 w-4 mr-1" />
// //               {job.salary}
// //             </div>
// //             <div className="flex items-center text-sm text-gray-600">
// //               <Calendar className="h-4 w-4 mr-1" />
// //               Apply by: {new Date(job.deadline).toLocaleDateString()}
// //             </div>
// //           </div>

// //           <div className="mt-3">
// //             <p className="text-sm text-gray-600 line-clamp-2">{job.description}</p>
// //           </div>

// //           <div className="mt-3 flex flex-wrap gap-2">
// //             {job.requirements.skills.map((skill, index) => (
// //               <span
// //                 key={index}
// //                 className="px-2 py-1 bg-[#ffedd5] text-[#9a3412] text-xs rounded-full"
// //               >
// //                 {skill}
// //               </span>
// //             ))}
// //           </div>

// //           <div className="mt-3 text-sm text-gray-600">
// //             Requirements: CGPA ≥ {job.requirements.cgpa}, {job.requirements.branch.join(', ')}
// //           </div>
// //         </div>

// //         <div className="ml-4 flex flex-col items-end">
// //           {hasApplied ? (
// //             <div className="flex items-center text-green-600">
// //               <CheckCircle className="h-5 w-5 mr-1" />
// //               Applied
// //             </div>
// //           ) : (
// //             <button
// //               onClick={handleApply}
// //               disabled={applying || !isEligible}
// //               className={`px-4 py-2 rounded-md text-sm font-medium ${
// //                 isEligible
// //                   ? 'bg-[#ea580c] text-white hover:bg-[#c2410c]'
// //                   : 'bg-gray-300 text-gray-500 cursor-not-allowed'
// //               }`}
// //             >
// //               {applying ? 'Applying...' : 'Apply Now'}
// //             </button>
// //           )}
          
// //           {!isEligible && (
// //             <p className="text-xs text-red-500 mt-2 text-right">
// //               You don't meet the eligibility criteria
// //             </p>
// //           )}
// //         </div>
// //       </div>
// //     </div>
// //   )
// // }

// // export default JobCard

// import { useState } from 'react'
// import { MapPin, DollarSign, Calendar, CheckCircle } from 'lucide-react'

// const JobCard = ({ job, onApply, studentId }) => {
//   const [applying, setApplying] = useState(false)
//   const hasApplied = job.appliedStudents?.includes(studentId)

//   const handleApply = async () => {
//     setApplying(true)
//     await onApply(job._id)
//     setApplying(false)
//   }

//   const isEligible = () => {
//     // Basic eligibility check - in real app, check student's actual profile
//     return true
//   }

//   return (
//     <div className="bg-white rounded-lg shadow p-6 hover:shadow-md transition-shadow">
//       <div className="flex justify-between items-start">
//         <div className="flex-1">
//           <div className="flex items-start justify-between">
//             <div>
//               <h3 className="text-lg font-semibold text-gray-900">{job.title}</h3>
//               <p className="text-sm text-gray-600 mt-1">{job.companyId?.name}</p>
//             </div>
//             {hasApplied && (
//               <div className="flex items-center text-green-600">
//                 <CheckCircle className="h-5 w-5 mr-1" />
//                 <span className="text-sm font-medium">Applied</span>
//               </div>
//             )}
//           </div>
          
//           <div className="mt-3 space-y-2">
//             <div className="flex items-center text-sm text-gray-600">
//               <MapPin className="h-4 w-4 mr-1 flex-shrink-0" />
//               <span>{job.location}</span>
//             </div>
//             <div className="flex items-center text-sm text-gray-600">
//               <DollarSign className="h-4 w-4 mr-1 flex-shrink-0" />
//               <span>{job.salary}</span>
//             </div>
//             <div className="flex items-center text-sm text-gray-600">
//               <Calendar className="h-4 w-4 mr-1 flex-shrink-0" />
//               <span>Apply by: {new Date(job.deadline).toLocaleDateString()}</span>
//             </div>
//           </div>

//           <div className="mt-3">
//             <p className="text-sm text-gray-600 line-clamp-2">{job.description}</p>
//           </div>

//           {job.requirements?.skills && (
//             <div className="mt-3 flex flex-wrap gap-2">
//               {job.requirements.skills.map((skill, index) => (
//                 <span
//                   key={index}
//                   className="px-2 py-1 bg-[#ffedd5] text-[#9a3412] text-xs rounded-full"
//                 >
//                   {skill}
//                 </span>
//               ))}
//             </div>
//           )}

//           <div className="mt-3 text-sm text-gray-600">
//             {job.requirements?.cgpa && (
//               <span>CGPA ≥ {job.requirements.cgpa}</span>
//             )}
//             {job.requirements?.branch && (
//               <span> • Branches: {Array.isArray(job.requirements.branch) ? job.requirements.branch.join(', ') : job.requirements.branch}</span>
//             )}
//           </div>
//         </div>

//         <div className="ml-4 flex flex-col items-end">
//           {!hasApplied && (
//             <button
//               onClick={handleApply}
//               disabled={applying || !isEligible()}
//               className={`px-4 py-2 rounded-md text-sm font-medium ${
//                 isEligible()
//                   ? 'bg-primary-600 text-white hover:bg-[#c2410c] focus:outline-none focus:ring-2 focus:ring-[#f97316] focus:ring-offset-2'
//                   : 'bg-gray-300 text-gray-500 cursor-not-allowed'
//               }`}
//             >
//               {applying ? 'Applying...' : 'Apply Now'}
//             </button>
//           )}
          
//           {!isEligible() && (
//             <p className="text-xs text-red-500 mt-2 text-right max-w-[120px]">
//               You don't meet the eligibility criteria
//             </p>
//           )}
//         </div>
//       </div>
//     </div>
//   )
// }

// export default JobCard

import { useState } from 'react'
import { MapPin, DollarSign, Calendar, CheckCircle, Users, Star, MessageCircle } from 'lucide-react'
import ExperienceModal from './ExperienceModal'

const JobCard = ({ job, onApply, studentId, onViewExperiences }) => {
  const [applying, setApplying] = useState(false)
  const [showExperienceModal, setShowExperienceModal] = useState(false)
  const hasApplied = job.appliedStudents?.includes(studentId)

  const handleApply = async () => {
    setApplying(true)
    await onApply(job._id)
    setApplying(false)
  }

  const isEligible = () => {
    // Basic eligibility check - in real app, check student's actual profile
    return true
  }

  return (
    <>
      <div className="bg-white rounded-lg shadow p-6 hover:shadow-md transition-shadow">
        <div className="flex justify-between items-start">
          <div className="flex-1">
            <div className="flex items-start justify-between">
              <div>
                <h3 className="text-lg font-semibold text-gray-900">{job.title}</h3>
                <p className="text-sm text-gray-600 mt-1">{job.companyId?.name}</p>
              </div>
              {hasApplied && (
                <div className="flex items-center text-green-600">
                  <CheckCircle className="h-5 w-5 mr-1" />
                  <span className="text-sm font-medium">Applied</span>
                </div>
              )}
            </div>
            
            <div className="mt-3 space-y-2">
              <div className="flex items-center text-sm text-gray-600">
                <MapPin className="h-4 w-4 mr-1 flex-shrink-0" />
                <span>{job.location}</span>
              </div>
              <div className="flex items-center text-sm text-gray-600">
                <DollarSign className="h-4 w-4 mr-1 flex-shrink-0" />
                <span>{job.salary}</span>
              </div>
              <div className="flex items-center text-sm text-gray-600">
                <Calendar className="h-4 w-4 mr-1 flex-shrink-0" />
                <span>Apply by: {new Date(job.deadline).toLocaleDateString()}</span>
              </div>
            </div>

            <div className="mt-3">
              <p className="text-sm text-gray-600 line-clamp-2">{job.description}</p>
            </div>

            {job.requirements?.skills && (
              <div className="mt-3 flex flex-wrap gap-2">
                {job.requirements.skills.map((skill, index) => (
                  <span
                    key={index}
                    className="px-2 py-1 bg-primary-100 text-primary-800 text-xs rounded-full"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            )}

            <div className="mt-3 text-sm text-gray-600">
              {job.requirements?.cgpa && (
                <span>CGPA ≥ {job.requirements.cgpa}</span>
              )}
              {job.requirements?.branch && (
                <span> • Branches: {Array.isArray(job.requirements.branch) ? job.requirements.branch.join(', ') : job.requirements.branch}</span>
              )}
            </div>

            {/* Experience Section */}
            <div className="mt-4 flex items-center justify-between">
              <button
                onClick={() => onViewExperiences(job)}
                className="flex items-center text-primary-600 hover:text-primary-700 text-sm"
              >
                <MessageCircle className="h-4 w-4 mr-1" />
                View Student Experiences
              </button>
              
              <div className="flex items-center text-sm text-gray-500">
                <Users className="h-4 w-4 mr-1" />
                {job.appliedStudents?.length || 0} applicants
              </div>
            </div>
          </div>

          <div className="ml-4 flex flex-col items-end space-y-2">
            {!hasApplied && (
              <button
                onClick={handleApply}
                disabled={applying || !isEligible()}
                className={`px-4 py-2 rounded-md text-sm font-medium ${
                  isEligible()
                    ? 'bg-primary-600 text-white hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2'
                    : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                }`}
              >
                {applying ? 'Applying...' : 'Apply Now'}
              </button>
            )}
            
            {hasApplied && (
              <button
                onClick={() => setShowExperienceModal(true)}
                className="px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 text-sm"
              >
                Share Experience
              </button>
            )}
            
            {!isEligible() && (
              <p className="text-xs text-red-500 mt-2 text-right max-w-[120px]">
                You don't meet the eligibility criteria
              </p>
            )}
          </div>
        </div>
      </div>

      {/* Experience Modal */}
      {showExperienceModal && (
        <ExperienceModal
          job={job}
          onClose={() => setShowExperienceModal(false)}
          studentId={studentId}
        />
      )}
    </>
  )
}

export default JobCard