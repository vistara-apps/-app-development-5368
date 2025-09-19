import React, { createContext, useContext, useState, useEffect } from 'react'

const UserContext = createContext()

export const useUser = () => {
  const context = useContext(UserContext)
  if (!context) {
    throw new Error('useUser must be used within a UserProvider')
  }
  return context
}

export const UserProvider = ({ children }) => {
  const [user, setUser] = useState(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    // Load user data from localStorage
    const savedUser = localStorage.getItem('glowup_user')
    if (savedUser) {
      setUser(JSON.parse(savedUser))
    }
    setIsLoading(false)
  }, [])

  const updateUser = (userData) => {
    const updatedUser = { ...user, ...userData }
    setUser(updatedUser)
    localStorage.setItem('glowup_user', JSON.stringify(updatedUser))
  }

  const completeModule = (moduleId) => {
    const completedTutorials = user?.completedTutorials || []
    if (!completedTutorials.includes(moduleId)) {
      updateUser({
        completedTutorials: [...completedTutorials, moduleId],
        lastActivity: new Date().toISOString()
      })
    }
  }

  const value = {
    user,
    isLoading,
    updateUser,
    completeModule,
    isOnboarded: !!user?.skinType
  }

  return (
    <UserContext.Provider value={value}>
      {children}
    </UserContext.Provider>
  )
}