'use client'

import { useState, useEffect, useRef } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { Heart, MessageCircle, MapPin, ArrowLeft, UserPlus, LogOut, User, Settings, ChevronDown } from 'lucide-react'
import { dummyUsers } from '@/lib/dummyData'
import { getGuestId, isGuestUser, isUserLoggedIn, getCurrentUser, logoutUser } from '@/lib/utils'
import { User as UserType } from '@/lib/types'

export default function DiscoverPage() {
  const router = useRouter()
  const [currentUser, setCurrentUser] = useState<string>('')
  const [users, setUsers] = useState<UserType[]>(dummyUsers)
  const [isLoggedIn, setIsLoggedIn] = useState<boolean>(false)
  const [loggedInUser, setLoggedInUser] = useState<any>(null)
  const [showProfileDropdown, setShowProfileDropdown] = useState(false)
  const [showProfileModal, setShowProfileModal] = useState(false)
  const [showPasswordModal, setShowPasswordModal] = useState(false)
  const [passwordForm, setPasswordForm] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: ''
  })
  const [passwordErrors, setPasswordErrors] = useState<Record<string, string>>({})
  const [isChangingPassword, setIsChangingPassword] = useState(false)
  const [passwordSuccess, setPasswordSuccess] = useState(false)
  const [profileForm, setProfileForm] = useState({
    name: '',
    age: '',
    bio: '',
    location: ''
  })
  const [profileErrors, setProfileErrors] = useState<Record<string, string>>({})
  const [isUpdatingProfile, setIsUpdatingProfile] = useState(false)
  const [profileSuccess, setProfileSuccess] = useState(false)
  const dropdownRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const guestId = getGuestId()
    setCurrentUser(guestId)
    
    // Check if user is logged in
    const loggedIn = isUserLoggedIn()
    setIsLoggedIn(loggedIn)
    
    if (loggedIn) {
      const user = getCurrentUser()
      setLoggedInUser(user)
    }
  }, [])

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setShowProfileDropdown(false)
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
    }
  }, [])

  const handleStartChat = (user: UserType) => {
    // Navigate to chat with the selected user
    router.push(`/chat/${user.id}`)
  }

  const handleSignUp = () => {
    router.push('/signup')
  }

  const handleLogout = () => {
    logoutUser()
    setIsLoggedIn(false)
    setLoggedInUser(null)
    // Clear guest ID and redirect to home
    localStorage.removeItem('guestId')
    router.push('/')
  }

  const handleProfileClick = () => {
    if (isLoggedIn) {
      // Initialize form with current user data
      setProfileForm({
        name: loggedInUser?.name || '',
        age: loggedInUser?.age?.toString() || '',
        bio: loggedInUser?.bio || '',
        location: loggedInUser?.location || ''
      })
      setShowProfileModal(true)
      setShowProfileDropdown(false)
    }
  }

  const handleSettingsClick = () => {
    if (isLoggedIn) {
      setShowPasswordModal(true)
      setShowProfileDropdown(false)
    }
  }

  const handlePasswordInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    setPasswordForm(prev => ({
      ...prev,
      [name]: value
    }))
    
    // Clear error when user starts typing
    if (passwordErrors[name]) {
      setPasswordErrors(prev => ({
        ...prev,
        [name]: ''
      }))
    }
  }

  const validatePasswordForm = () => {
    const newErrors: Record<string, string> = {}

    if (!passwordForm.currentPassword.trim()) {
      newErrors.currentPassword = 'Current password is required'
    }

    if (!passwordForm.newPassword.trim()) {
      newErrors.newPassword = 'New password is required'
    } else if (passwordForm.newPassword.length < 6) {
      newErrors.newPassword = 'New password must be at least 6 characters'
    }

    if (!passwordForm.confirmPassword.trim()) {
      newErrors.confirmPassword = 'Please confirm your new password'
    } else if (passwordForm.newPassword !== passwordForm.confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match'
    }

    if (passwordForm.currentPassword === passwordForm.newPassword) {
      newErrors.newPassword = 'New password must be different from current password'
    }

    setPasswordErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handlePasswordChange = async () => {
    if (!validatePasswordForm()) return

    setIsChangingPassword(true)
    setPasswordErrors({})

    try {
      // Simulate API call - replace with actual API call
      await new Promise(resolve => setTimeout(resolve, 2000))
      
      // Simulate different scenarios
      const random = Math.random()
      if (random < 0.3) {
        // Simulate current password error
        setPasswordErrors({ currentPassword: 'Current password is incorrect' })
        setIsChangingPassword(false)
        return
      }
      
      // Success
      setPasswordSuccess(true)
      setIsChangingPassword(false)
      
      // Reset form after success
      setTimeout(() => {
        setPasswordForm({
          currentPassword: '',
          newPassword: '',
          confirmPassword: ''
        })
        setPasswordSuccess(false)
        setShowPasswordModal(false)
      }, 2000)
      
    } catch (error) {
      setPasswordErrors({ submit: 'Failed to change password. Please try again.' })
      setIsChangingPassword(false)
    }
  }

  const handleProfileInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setProfileForm(prev => ({
      ...prev,
      [name]: value
    }))
    
    // Clear error when user starts typing
    if (profileErrors[name]) {
      setProfileErrors(prev => ({
        ...prev,
        [name]: ''
      }))
    }
  }

  const validateProfileForm = () => {
    const newErrors: Record<string, string> = {}

    if (!profileForm.name.trim()) {
      newErrors.name = 'Name is required'
    } else if (profileForm.name.trim().length < 2) {
      newErrors.name = 'Name must be at least 2 characters'
    }

    if (!profileForm.age.trim()) {
      newErrors.age = 'Age is required'
    } else {
      const age = parseInt(profileForm.age)
      if (isNaN(age) || age < 18 || age > 100) {
        newErrors.age = 'Age must be between 18 and 100'
      }
    }

    if (!profileForm.bio.trim()) {
      newErrors.bio = 'Bio is required'
    } else if (profileForm.bio.trim().length < 10) {
      newErrors.bio = 'Bio must be at least 10 characters'
    }

    if (!profileForm.location.trim()) {
      newErrors.location = 'Location is required'
    }

    setProfileErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleProfileUpdate = async () => {
    if (!validateProfileForm()) return

    setIsUpdatingProfile(true)
    setProfileErrors({})

    try {
      // Simulate API call - replace with actual API call
      await new Promise(resolve => setTimeout(resolve, 2000))
      
      // Success
      setProfileSuccess(true)
      setIsUpdatingProfile(false)
      
      // Update local user data
      const updatedUser = {
        ...loggedInUser,
        name: profileForm.name.trim(),
        age: parseInt(profileForm.age),
        bio: profileForm.bio.trim(),
        location: profileForm.location.trim()
      }
      setLoggedInUser(updatedUser)
      localStorage.setItem('user', JSON.stringify(updatedUser))
      
      // Reset form after success
      setTimeout(() => {
        setProfileSuccess(false)
        setShowProfileModal(false)
      }, 2000)
      
    } catch (error) {
      setProfileErrors({ submit: 'Failed to update profile. Please try again.' })
      setIsUpdatingProfile(false)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-romantic">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-sm border-b border-white/30 sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <button 
                onClick={() => router.push('/')}
                className="p-2 hover:bg-white/50 rounded-full transition-colors"
              >
                <ArrowLeft className="w-6 h-6 text-gray-600" />
              </button>
              <div className="flex items-center gap-2">
                <Heart className="w-6 h-6 text-love-500" />
                <h1 className="text-2xl font-bold text-gradient">Discover</h1>
              </div>
            </div>
            
            {/* Profile Dropdown */}
            <div className="relative" ref={dropdownRef}>
              <button
                onClick={() => setShowProfileDropdown(!showProfileDropdown)}
                className="flex items-center gap-2 p-2 rounded-full hover:bg-white/50 transition-colors"
              >
                {isLoggedIn ? (
                  // Logged in user - show first letter of name
                  <div className="w-10 h-10 bg-gradient-to-br from-love-400 to-romantic-500 rounded-full flex items-center justify-center text-white font-bold text-lg">
                    {loggedInUser?.name?.charAt(0)?.toUpperCase() || 'U'}
                  </div>
                ) : (
                  // Guest user - show guest icon
                  <div className="w-10 h-10 bg-gradient-to-br from-gray-400 to-gray-600 rounded-full flex items-center justify-center text-white">
                    <User className="w-5 h-5" />
                  </div>
                )}
                <ChevronDown className="w-4 h-4 text-gray-600" />
              </button>

              {/* Dropdown Menu */}
              {showProfileDropdown && (
                <div className="absolute right-0 top-full mt-2 w-64 bg-white rounded-xl shadow-lg border border-gray-200 py-2 z-50">
                  {isLoggedIn ? (
                    // Logged in user menu
                    <>
                      <div className="px-4 py-3 border-b border-gray-100">
                        <div className="flex items-center gap-3">
                          <div className="w-12 h-12 bg-gradient-to-br from-love-400 to-romantic-500 rounded-full flex items-center justify-center text-white font-bold text-xl flex-shrink-0">
                            {loggedInUser?.name?.charAt(0)?.toUpperCase() || 'U'}
                          </div>
                          <div className="min-w-0 flex-1">
                            <p className="font-semibold text-gray-800 truncate">{loggedInUser?.name || 'User'}</p>
                            <p className="text-sm text-gray-500 truncate" title={loggedInUser?.email}>{loggedInUser?.email}</p>
                          </div>
                        </div>
                      </div>
                      <button 
                        onClick={handleSettingsClick}
                        className="w-full px-4 py-3 text-left hover:bg-gray-50 flex items-center gap-3"
                      >
                        <Settings className="w-5 h-5 text-gray-500" />
                        <span>Settings</span>
                      </button>
                      <button 
                        onClick={handleProfileClick}
                        className="w-full px-4 py-3 text-left hover:bg-gray-50 flex items-center gap-3"
                      >
                        <User className="w-5 h-5 text-gray-500" />
                        <span>Profile</span>
                      </button>
                      <div className="border-t border-gray-100 my-2"></div>
                      <button 
                        onClick={handleLogout}
                        className="w-full px-4 py-3 text-left hover:bg-red-50 flex items-center gap-3 text-red-600"
                      >
                        <LogOut className="w-5 h-5" />
                        <span>Logout</span>
                      </button>
                    </>
                  ) : (
                    // Guest user menu
                    <>
                      <div className="px-4 py-3 border-b border-gray-100">
                        <div className="flex items-center gap-3">
                          <div className="w-12 h-12 bg-gradient-to-br from-gray-400 to-gray-600 rounded-full flex items-center justify-center text-white flex-shrink-0">
                            <User className="w-6 h-6" />
                          </div>
                          <div className="min-w-0 flex-1">
                            <p className="font-semibold text-gray-800">Guest User</p>
                            <p className="text-sm text-gray-500">Temporary account</p>
                          </div>
                        </div>
                      </div>
                      <Link 
                        href="/login"
                        className="w-full px-4 py-3 text-left hover:bg-gray-50 flex items-center gap-3"
                        onClick={() => setShowProfileDropdown(false)}
                      >
                        <User className="w-5 h-5 text-gray-500" />
                        <span>Login</span>
                      </Link>
                      <button 
                        onClick={() => {
                          handleSignUp()
                          setShowProfileDropdown(false)
                        }}
                        className="w-full px-4 py-3 text-left hover:bg-gray-50 flex items-center gap-3"
                      >
                        <UserPlus className="w-5 h-5 text-gray-500" />
                        <span>Create Account</span>
                      </button>
                    </>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* Main content */}
      <main className="container mx-auto px-4 py-8">
        {/* Welcome section */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
            Meet Amazing People
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Discover interesting profiles and start meaningful conversations. 
            Click on any profile to begin chatting!
          </p>
        </div>

        {/* User profiles grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-6">
          {users.map((user) => (
            <div key={user.id} className="card p-4 md:p-6 group">
              {/* Profile photo */}
              <div className="relative mb-4">
                <img 
                  src={user.photo} 
                  alt={user.name}
                  className="w-full h-48 sm:h-56 md:h-64 object-cover rounded-xl"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent rounded-xl"></div>
                <div className="absolute bottom-4 left-4 right-4">
                  <h3 className="text-white text-xl font-bold">{user.name}, {user.age}</h3>
                  <div className="flex items-center gap-1 text-white/90 text-sm">
                    <MapPin className="w-4 h-4" />
                    {user.location}
                  </div>
                </div>
              </div>

              {/* Bio */}
              <p className="text-gray-600 text-sm mb-4 line-clamp-3">
                {user.bio}
              </p>

              {/* Interests */}
              <div className="mb-6">
                <div className="flex flex-wrap gap-2">
                  {user.interests.slice(0, 3).map((interest, index) => (
                    <span 
                      key={index}
                      className="px-3 py-1 bg-love-100 text-love-700 text-xs rounded-full"
                    >
                      {interest}
                    </span>
                  ))}
                  {user.interests.length > 3 && (
                    <span className="px-3 py-1 bg-gray-100 text-gray-600 text-xs rounded-full">
                      +{user.interests.length - 3} more
                    </span>
                  )}
                </div>
              </div>

              {/* Action button */}
              <button 
                onClick={() => handleStartChat(user)}
                className="w-full btn-primary flex items-center justify-center gap-2 group-hover:scale-105 transition-transform"
              >
                <MessageCircle className="w-4 h-4" />
                Start Chat
              </button>
            </div>
          ))}
        </div>

        {/* Guest user info */}
        {!isLoggedIn && isGuestUser(currentUser) && (
          <div className="mt-12 text-center">
            <div className="glass-effect rounded-2xl p-8 max-w-2xl mx-auto">
              <h3 className="text-2xl font-bold text-gray-800 mb-4">
                Enjoying the experience?
              </h3>
              <p className="text-gray-600 mb-6">
                Create an account to save your conversations and get access to more features. 
                Your chat history will be preserved when you sign up!
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link 
                  href="/login"
                  className="btn-secondary inline-flex items-center gap-2"
                >
                  <User className="w-5 h-5" />
                  Login
                </Link>
                <button 
                  onClick={handleSignUp}
                  className="btn-primary inline-flex items-center gap-2"
                >
                  <UserPlus className="w-5 h-5" />
                  Create Account
                </button>
              </div>
            </div>
          </div>
        )}
      </main>

      {/* Profile Update Modal */}
      {showProfileModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl max-w-md w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-gray-800">Update Profile</h2>
                <button
                  onClick={() => setShowProfileModal(false)}
                  className="p-2 hover:bg-gray-100 rounded-full transition-colors"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
              
              {profileSuccess ? (
                <div className="text-center py-8">
                  <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <h3 className="text-xl font-semibold text-green-800 mb-2">Profile Saved Successfully!</h3>
                  <p className="text-green-600">Your profile has been updated successfully.</p>
                </div>
              ) : (
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Name</label>
                    <input
                      type="text"
                      name="name"
                      value={profileForm.name}
                      onChange={handleProfileInputChange}
                      className={`w-full px-4 py-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-love-500 ${
                        profileErrors.name ? 'border-red-500' : 'border-gray-300'
                      }`}
                      placeholder="Enter your name"
                    />
                    {profileErrors.name && (
                      <p className="text-red-500 text-sm mt-1">{profileErrors.name}</p>
                    )}
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Age</label>
                    <input
                      type="number"
                      name="age"
                      value={profileForm.age}
                      onChange={handleProfileInputChange}
                      className={`w-full px-4 py-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-love-500 ${
                        profileErrors.age ? 'border-red-500' : 'border-gray-300'
                      }`}
                      placeholder="Enter your age"
                    />
                    {profileErrors.age && (
                      <p className="text-red-500 text-sm mt-1">{profileErrors.age}</p>
                    )}
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Bio</label>
                    <textarea
                      name="bio"
                      value={profileForm.bio}
                      onChange={handleProfileInputChange}
                      rows={3}
                      className={`w-full px-4 py-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-love-500 resize-none ${
                        profileErrors.bio ? 'border-red-500' : 'border-gray-300'
                      }`}
                      placeholder="Tell us about yourself"
                    />
                    {profileErrors.bio && (
                      <p className="text-red-500 text-sm mt-1">{profileErrors.bio}</p>
                    )}
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Location</label>
                    <input
                      type="text"
                      name="location"
                      value={profileForm.location}
                      onChange={handleProfileInputChange}
                      className={`w-full px-4 py-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-love-500 ${
                        profileErrors.location ? 'border-red-500' : 'border-gray-300'
                      }`}
                      placeholder="Enter your location"
                    />
                    {profileErrors.location && (
                      <p className="text-red-500 text-sm mt-1">{profileErrors.location}</p>
                    )}
                  </div>

                  {profileErrors.submit && (
                    <div className="p-3 bg-red-50 border border-red-200 rounded-lg">
                      <p className="text-red-600 text-sm">{profileErrors.submit}</p>
                    </div>
                  )}
                </div>
              )}
              
              {!profileSuccess && (
                <div className="flex gap-4 mt-6">
                  <button
                    onClick={() => {
                      setShowProfileModal(false)
                      setProfileErrors({})
                    }}
                    className="flex-1 px-4 py-3 border border-gray-300 text-gray-700 rounded-xl hover:bg-gray-50 transition-colors"
                    disabled={isUpdatingProfile}
                  >
                    Cancel
                  </button>
                  <button
                    onClick={handleProfileUpdate}
                    disabled={isUpdatingProfile}
                    className="flex-1 btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {isUpdatingProfile ? 'Saving...' : 'Save Changes'}
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Password Change Modal */}
      {showPasswordModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl max-w-md w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-gray-800">Change Password</h2>
                <button
                  onClick={() => setShowPasswordModal(false)}
                  className="p-2 hover:bg-gray-100 rounded-full transition-colors"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
              
              {passwordSuccess ? (
                <div className="text-center py-8">
                  <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <h3 className="text-xl font-semibold text-green-800 mb-2">Password Changed Successfully!</h3>
                  <p className="text-green-600">Your password has been updated successfully.</p>
                </div>
              ) : (
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Current Password</label>
                    <input
                      type="password"
                      name="currentPassword"
                      value={passwordForm.currentPassword}
                      onChange={handlePasswordInputChange}
                      className={`w-full px-4 py-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-love-500 ${
                        passwordErrors.currentPassword ? 'border-red-500' : 'border-gray-300'
                      }`}
                      placeholder="Enter your current password"
                    />
                    {passwordErrors.currentPassword && (
                      <p className="text-red-500 text-sm mt-1">{passwordErrors.currentPassword}</p>
                    )}
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">New Password</label>
                    <input
                      type="password"
                      name="newPassword"
                      value={passwordForm.newPassword}
                      onChange={handlePasswordInputChange}
                      className={`w-full px-4 py-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-love-500 ${
                        passwordErrors.newPassword ? 'border-red-500' : 'border-gray-300'
                      }`}
                      placeholder="Enter new password"
                    />
                    {passwordErrors.newPassword && (
                      <p className="text-red-500 text-sm mt-1">{passwordErrors.newPassword}</p>
                    )}
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Confirm New Password</label>
                    <input
                      type="password"
                      name="confirmPassword"
                      value={passwordForm.confirmPassword}
                      onChange={handlePasswordInputChange}
                      className={`w-full px-4 py-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-love-500 ${
                        passwordErrors.confirmPassword ? 'border-red-500' : 'border-gray-300'
                      }`}
                      placeholder="Confirm new password"
                    />
                    {passwordErrors.confirmPassword && (
                      <p className="text-red-500 text-sm mt-1">{passwordErrors.confirmPassword}</p>
                    )}
                  </div>

                  {passwordErrors.submit && (
                    <div className="p-3 bg-red-50 border border-red-200 rounded-lg">
                      <p className="text-red-600 text-sm">{passwordErrors.submit}</p>
                    </div>
                  )}
                </div>
              )}
              
              {!passwordSuccess && (
                <div className="flex gap-4 mt-6">
                  <button
                    onClick={() => {
                      setShowPasswordModal(false)
                      setPasswordForm({
                        currentPassword: '',
                        newPassword: '',
                        confirmPassword: ''
                      })
                      setPasswordErrors({})
                    }}
                    className="flex-1 px-4 py-3 border border-gray-300 text-gray-700 rounded-xl hover:bg-gray-50 transition-colors"
                    disabled={isChangingPassword}
                  >
                    Cancel
                  </button>
                  <button
                    onClick={handlePasswordChange}
                    disabled={isChangingPassword}
                    className="flex-1 btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {isChangingPassword ? 'Changing...' : 'Change Password'}
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
