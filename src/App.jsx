// import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
// import { Toaster } from 'react-hot-toast'
// import { AuthProvider } from './contexts/AuthContext'
// import ProtectedRoute from './components/common/ProtectedRoute'
// import Navbar from './components/layout/Navbar'
// import Footer from './components/layout/Footer'
// import './App.css'
// // Auth Pages
// import Login from './pages/auth/Login'
// import Register from './pages/auth/Register'

// // Student Pages
// import StudentDashboard from './pages/student/Dashboard'
// import StudentProfile from './pages/student/Profile'
// import Jobs from './pages/student/Jobs'
// import Applications from './pages/student/Applications'
// import Status from './pages/student/Status'

// // Company Pages
// import CompanyDashboard from './pages/company/Dashboard'
// import PostJob from './pages/company/PostJob'
// import CompanyJobs from './pages/company/Jobs'
// import Applicants from './pages/company/Applicants'
// import CompanyRounds from './pages/company/Rounds'

// // Admin Pages
// import AdminDashboard from './pages/admin/Dashboard'
// import ManageStudents from './pages/admin/ManageStudents'
// import ManageCompanies from './pages/admin/ManageCompanies'
// import Reports from './pages/admin/Reports'

// function App() {
//   return (
//     <AuthProvider>
//       <Router>
//         <div className="min-h-screen bg-gray-50 flex flex-col">
//           <Navbar />
//           <main className="flex-1 container mx-auto px-4 py-8">
//             <Routes>
//               {/* Auth Routes */}
//               <Route path="/login" element={<Login />} />
//               <Route path="/register" element={<Register />} />
              
//               {/* Student Routes */}
//               <Route path="/student/dashboard" element={
//                 <ProtectedRoute allowedRoles={['student']}>
//                   <StudentDashboard />
//                 </ProtectedRoute>
//               } />
//               <Route path="/student/profile" element={
//                 <ProtectedRoute allowedRoles={['student']}>
//                   <StudentProfile />
//                 </ProtectedRoute>
//               } />
//               <Route path="/student/jobs" element={
//                 <ProtectedRoute allowedRoles={['student']}>
//                   <Jobs />
//                 </ProtectedRoute>
//               } />
//               <Route path="/student/applications" element={
//                 <ProtectedRoute allowedRoles={['student']}>
//                   <Applications />
//                 </ProtectedRoute>
//               } />
//               <Route path="/student/status" element={
//                 <ProtectedRoute allowedRoles={['student']}>
//                   <Status />
//                 </ProtectedRoute>
//               } />
              
//               {/* Company Routes */}
//               <Route path="/company/dashboard" element={
//                 <ProtectedRoute allowedRoles={['company']}>
//                   <CompanyDashboard />
//                 </ProtectedRoute>
//               } />
//               <Route path="/company/post-job" element={
//                 <ProtectedRoute allowedRoles={['company']}>
//                   <PostJob />
//                 </ProtectedRoute>
//               } />
//               <Route path="/company/jobs" element={
//                 <ProtectedRoute allowedRoles={['company']}>
//                   <CompanyJobs />
//                 </ProtectedRoute>
//               } />
//               <Route path="/company/applicants/:jobId" element={
//                 <ProtectedRoute allowedRoles={['company']}>
//                   <Applicants />
//                 </ProtectedRoute>
//               } />
//               <Route path="/company/rounds" element={
//                 <ProtectedRoute allowedRoles={['company']}>
//                   <CompanyRounds />
//                 </ProtectedRoute>
//               } />
              
//               {/* Admin Routes */}
//               <Route path="/admin/dashboard" element={
//                 <ProtectedRoute allowedRoles={['admin']}>
//                   <AdminDashboard />
//                 </ProtectedRoute>
//               } />
//               <Route path="/admin/students" element={
//                 <ProtectedRoute allowedRoles={['admin']}>
//                   <ManageStudents />
//                 </ProtectedRoute>
//               } />
//               <Route path="/admin/companies" element={
//                 <ProtectedRoute allowedRoles={['admin']}>
//                   <ManageCompanies />
//                 </ProtectedRoute>
//               } />
//               <Route path="/admin/reports" element={
//                 <ProtectedRoute allowedRoles={['admin']}>
//                   <Reports />
//                 </ProtectedRoute>
//               } />
              
//               {/* Default Route */}
//               <Route path="/" element={<Login />} />
//             </Routes>
//           </main>
//           <Footer />
//           <Toaster position="top-right" />
//         </div>
//       </Router>
//     </AuthProvider>
//   )
// }

// export default App

import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { Toaster } from 'react-hot-toast'
import { AuthProvider } from './contexts/AuthContext'
import ProtectedRoute from './components/common/ProtectedRoute'
import Navbar from './components/layout/Navbar'
import Footer from './components/layout/Footer'

// Auth Pages
import Login from './pages/auth/Login'
import Register from './pages/auth/Register'

// Student Pages
import StudentDashboard from './pages/student/Dashboard'
import StudentProfile from './pages/student/Profile'
import Jobs from './pages/student/Jobs'
import Applications from './pages/student/Applications'
import Status from './pages/student/Status'

// Company Pages
import CompanyDashboard from './pages/company/Dashboard'
import PostJob from './pages/company/PostJob'
import CompanyJobs from './pages/company/Jobs'
import Applicants from './pages/company/Applicants'
import CompanyRounds from './pages/company/Rounds'

// Admin Pages
import AdminDashboard from './pages/admin/Dashboard'
import ManageStudents from './pages/admin/ManageStudents'
import ManageCompanies from './pages/admin/ManageCompanies'
import Reports from './pages/admin/Reports'

// Common Pages
import NotFound from './pages/NotFound'

function App() {
  return (
    <AuthProvider>
      <Router>
        <div className="min-h-screen bg-gray-50 flex flex-col">
          <Navbar />
          <main className="flex-1 container mx-auto px-4 py-8">
            <Routes>
              {/* Auth Routes */}
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />
              
              {/* Student Routes */}
              <Route path="/student/dashboard" element={
                <ProtectedRoute allowedRoles={['student']}>
                  <StudentDashboard />
                </ProtectedRoute>
              } />
              <Route path="/student/profile" element={
                <ProtectedRoute allowedRoles={['student']}>
                  <StudentProfile />
                </ProtectedRoute>
              } />
              <Route path="/student/jobs" element={
                <ProtectedRoute allowedRoles={['student']}>
                  <Jobs />
                </ProtectedRoute>
              } />
              <Route path="/student/applications" element={
                <ProtectedRoute allowedRoles={['student']}>
                  <Applications />
                </ProtectedRoute>
              } />
              <Route path="/student/status" element={
                <ProtectedRoute allowedRoles={['student']}>
                  <Status />
                </ProtectedRoute>
              } />
              
              {/* Company Routes */}
              <Route path="/company/dashboard" element={
                <ProtectedRoute allowedRoles={['company']}>
                  <CompanyDashboard />
                </ProtectedRoute>
              } />
              <Route path="/company/post-job" element={
                <ProtectedRoute allowedRoles={['company']}>
                  <PostJob />
                </ProtectedRoute>
              } />
              <Route path="/company/jobs" element={
                <ProtectedRoute allowedRoles={['company']}>
                  <CompanyJobs />
                </ProtectedRoute>
              } />
              <Route path="/company/applicants/:jobId" element={
                <ProtectedRoute allowedRoles={['company']}>
                  <Applicants />
                </ProtectedRoute>
              } />
              <Route path="/company/rounds" element={
                <ProtectedRoute allowedRoles={['company']}>
                  <CompanyRounds />
                </ProtectedRoute>
              } />
              
              {/* Admin Routes */}
              <Route path="/admin/dashboard" element={
                <ProtectedRoute allowedRoles={['admin']}>
                  <AdminDashboard />
                </ProtectedRoute>
              } />
              <Route path="/admin/students" element={
                <ProtectedRoute allowedRoles={['admin']}>
                  <ManageStudents />
                </ProtectedRoute>
              } />
              <Route path="/admin/companies" element={
                <ProtectedRoute allowedRoles={['admin']}>
                  <ManageCompanies />
                </ProtectedRoute>
              } />
              <Route path="/admin/reports" element={
                <ProtectedRoute allowedRoles={['admin']}>
                  <Reports />
                </ProtectedRoute>
              } />
              
              {/* Default Route */}
              <Route path="/" element={<Login />} />
              
              {/* 404 Route */}
              <Route path="*" element={<NotFound />} />
            </Routes>
          </main>
          <Footer />
          <Toaster 
            position="top-right"
            toastOptions={{
              duration: 4000,
              style: {
                background: '#363636',
                color: '#fff',
              },
              success: {
                duration: 3000,
                theme: {
                  primary: '#4ade80',
                  secondary: '#000',
                },
              },
            }}
          />
        </div>
      </Router>
    </AuthProvider>
  )
}

export default App