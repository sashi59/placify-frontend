import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../../contexts/AuthContext'
import { 
  Home, 
  User, 
  Briefcase, 
  BarChart3, 
  LogOut,
  Menu,
  X 
} from 'lucide-react'

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false)
  const { currentUser, logout } = useAuth()
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  const getDashboardPath = () => {
    if (!currentUser) return '/login'
    switch (currentUser.role) {
      case 'student': return '/student/dashboard'
      case 'company': return '/company/dashboard'
      case 'admin': return '/admin/dashboard'
      default: return '/login'
    }
  }

  return (
    <nav className="bg-[#ea580c] text-white shadow-lg">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center py-4">
          <Link to={getDashboardPath()} className="flex items-center space-x-2">
            <Briefcase className="h-8 w-8" />
            <span className="text-xl font-bold">Placify</span>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-6">
            {currentUser ? (
              <>
                <Link to={getDashboardPath()} className="hover:text-[#fed7aa] transition">
                  Dashboard
                </Link>
                <div className="relative group">
                  <button className="flex items-center space-x-1 hover:text-[#fed7aa]">
                    <User className="h-5 w-5" />
                    <span>{currentUser.name}</span>
                  </button>
                  <div className="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg py-2 text-gray-800 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all">
                    <button
                      onClick={handleLogout}
                      className="flex items-center w-full px-4 py-2 text-sm hover:bg-[#ffedd5]"
                    >
                      <LogOut className="h-4 w-4 mr-2" />
                      Logout
                    </button>
                  </div>
                </div>
              </>
            ) : (
              <div className="flex items-center space-x-4">
                <Link to="/login" className="hover:text-[#fed7aa] transition">
                  Login
                </Link>
                <Link 
                  to="/register" 
                  className="bg-[#f97316] hover:bg-[#fb923c] px-4 py-2 rounded transition"
                >
                  Register
                </Link>
              </div>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button 
            className="md:hidden"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden pb-4">
            {currentUser ? (
              <div className="flex flex-col space-y-3">
                <Link 
                  to={getDashboardPath()} 
                  className="hover:text-[#fed7aa] transition"
                  onClick={() => setIsOpen(false)}
                >
                  Dashboard
                </Link>
                <button
                  onClick={() => {
                    handleLogout()
                    setIsOpen(false)
                  }}
                  className="flex items-center text-left hover:text-[#fed7aa]"
                >
                  <LogOut className="h-4 w-4 mr-2" />
                  Logout
                </button>
              </div>
            ) : (
              <div className="flex flex-col space-y-3">
                <Link 
                  to="/login" 
                  className="hover:text-[#fed7aa] transition"
                  onClick={() => setIsOpen(false)}
                >
                  Login
                </Link>
                <Link 
                  to="/register" 
                  className="bg-[#f97316] hover:bg-[#fb923c] px-4 py-2 rounded transition text-center"
                  onClick={() => setIsOpen(false)}
                >
                  Register
                </Link>
              </div>
            )}
          </div>
        )}
      </div>
    </nav>
  )
}

export default Navbar