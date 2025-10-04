import { createContext, useContext, useState, useEffect } from 'react'
import { authAPI } from '../utils/api'

const AuthContext = createContext()

export const useAuth = () => {
  return useContext(AuthContext)
}

export const AuthProvider = ({ children }) => {
  const [currentUser, setCurrentUser] = useState(null)
  const [loading, setLoading] = useState(true)
  const [token, setToken] = useState(localStorage.getItem('token'))

  useEffect(() => {
    if (token) {
      authAPI.setToken(token)
      // Fetch user profile
      fetchProfile()
    } else {
      setLoading(false)
    }
  }, [token])

  const fetchProfile = async () => {
    try {
      // This would be implemented based on your API
      // For now, we'll use a mock user based on the token
      const decodedToken = JSON.parse(atob(token.split('.')[1]))
      setCurrentUser({
        _id: decodedToken.id,
        name: decodedToken.name || 'User',
        email: decodedToken.email,
        role: decodedToken.role
      })
    } catch (error) {
      console.error('Failed to fetch profile:', error)
      logout()
    } finally {
      setLoading(false)
    }
  }

  const login = async (email, password, role) => {
    try {
      const response = await authAPI.login({ email, password, role })
      const { token: newToken, user } = response.data
      
      setToken(newToken)
      localStorage.setItem('token', newToken)
      setCurrentUser(user)
      
      return { success: true }
    } catch (error) {
      return { 
        success: false, 
        message: error.response?.data?.message || 'Login failed' 
      }
    }
  }

  const register = async (userData, role) => {
    try {
      const response = await authAPI.register(userData, role)
      const { token: newToken, user } = response.data
      
      setToken(newToken)
      localStorage.setItem('token', newToken)
      setCurrentUser(user)
      
      return { success: true }
    } catch (error) {
      return { 
        success: false, 
        message: error.response?.data?.message || 'Registration failed' 
      }
    }
  }

  const logout = () => {
    setToken(null)
    setCurrentUser(null)
    localStorage.removeItem('token')
    authAPI.setToken(null)
  }

  const value = {
    currentUser,
    token,
    login,
    register,
    logout,
    loading
  }

  return (
    <AuthContext.Provider value={value}>
      {!loading && children}
    </AuthContext.Provider>
  )
}