import React, { createContext, useContext, useState, useEffect } from 'react'

const AppContext = createContext()

export const useApp = () => {
  const context = useContext(AppContext)
  if (!context) {
    throw new Error('useApp must be used within an AppProvider')
  }
  return context
}

export const AppProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('glowup-user')
    return saved ? JSON.parse(saved) : null
  })
  
  const [completedTutorials, setCompletedTutorials] = useState(() => {
    const saved = localStorage.getItem('glowup-completed-tutorials')
    return saved ? JSON.parse(saved) : []
  })

  const [recommendations, setRecommendations] = useState([])

  useEffect(() => {
    if (user) {
      localStorage.setItem('glowup-user', JSON.stringify(user))
      generateRecommendations(user)
    }
  }, [user])

  useEffect(() => {
    localStorage.setItem('glowup-completed-tutorials', JSON.stringify(completedTutorials))
  }, [completedTutorials])

  const generateRecommendations = (userProfile) => {
    // Mock AI recommendation engine
    const allProducts = [
      { id: 1, name: 'Dewy Foundation', brand: 'GlowPro', type: 'foundation', shade: 'Medium', price: 28, image: '/api/placeholder/200/200' },
      { id: 2, name: 'Neutral Eyeshadow Palette', brand: 'ColorCraft', type: 'eyeshadow', shade: 'Warm Browns', price: 35, image: '/api/placeholder/200/200' },
      { id: 3, name: 'Classic Red Lipstick', brand: 'LipLuxe', type: 'lipstick', shade: 'Cherry Red', price: 22, image: '/api/placeholder/200/200' },
      { id: 4, name: 'Volumizing Mascara', brand: 'LashMax', type: 'mascara', shade: 'Black', price: 18, image: '/api/placeholder/200/200' },
      { id: 5, name: 'Peachy Blush', brand: 'BlushBaby', type: 'blush', shade: 'Coral Pink', price: 16, image: '/api/placeholder/200/200' },
    ]

    // Simple recommendation logic based on user preferences
    let filtered = allProducts
    if (userProfile.skinTone === 'fair') {
      filtered = allProducts.filter(p => !p.shade.includes('Deep'))
    } else if (userProfile.skinTone === 'deep') {
      filtered = allProducts.filter(p => !p.shade.includes('Light'))
    }

    setRecommendations(filtered.slice(0, 3))
  }

  const completeModule = (moduleId) => {
    if (!completedTutorials.includes(moduleId)) {
      setCompletedTutorials(prev => [...prev, moduleId])
    }
  }

  const updateUserProfile = (profileData) => {
    setUser(profileData)
  }

  const value = {
    user,
    setUser,
    completedTutorials,
    completeModule,
    recommendations,
    updateUserProfile,
  }

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>
}