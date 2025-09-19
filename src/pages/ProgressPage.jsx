import React from 'react'
import { useApp } from '../context/AppContext'
import { CheckCircle, Clock, Trophy, Target, TrendingUp, Star, Calendar, Award } from 'lucide-react'
import { Link } from 'react-router-dom'

const ProgressPage = () => {
  const { user, completedTutorials } = useApp()

  const allTutorials = [
    { id: 1, title: 'Foundation Basics', category: 'Base', difficulty: 'Beginner', points: 100 },
    { id: 2, title: 'Eyeshadow Blending', category: 'Eyes', difficulty: 'Beginner', points: 120 },
    { id: 3, title: 'Perfect Winged Eyeliner', category: 'Eyes', difficulty: 'Intermediate', points: 150 },
    { id: 4, title: 'Natural Everyday Look', category: 'Complete Look', difficulty: 'Beginner', points: 100 },
    { id: 5, title: 'Contouring for Beginners', category: 'Face', difficulty: 'Intermediate', points: 150 },
    { id: 6, title: 'Lip Color Mastery', category: 'Lips', difficulty: 'Beginner', points: 100 },
  ]

  const achievements = [
    { id: 1, name: 'First Steps', description: 'Complete your first tutorial', icon: CheckCircle, earned: completedTutorials.length >= 1, category: 'milestone' },
    { id: 2, name: 'Foundation Expert', description: 'Master foundation application', icon: Star, earned: completedTutorials.includes(1), category: 'skill' },
    { id: 3, name: 'Eye Artistry', description: 'Complete 2 eye makeup tutorials', icon: Target, earned: completedTutorials.filter(id => [2, 3].includes(id)).length >= 2, category: 'skill' },
    { id: 4, name: 'Quick Learner', description: 'Complete 3 tutorials in one week', icon: Clock, earned: false, category: 'speed' },
    { id: 5, name: 'Dedicated Student', description: 'Complete 5 tutorials total', icon: Trophy, earned: completedTutorials.length >= 5, category: 'milestone' },
    { id: 6, name: 'Makeup Maven', description: 'Complete all beginner tutorials', icon: Award, earned: completedTutorials.filter(id => [1, 2, 4, 6].includes(id)).length >= 4, category: 'master' },
  ]

  const learningPaths = [
    {
      id: 1,
      name: 'Everyday Natural Look',
      description: 'Master the basics for daily wear',
      tutorials: [1, 4, 6],
      progress: completedTutorials.filter(id => [1, 4, 6].includes(id)).length,
      total: 3,
      difficulty: 'Beginner'
    },
    {
      id: 2,
      name: 'Eye Makeup Mastery',
      description: 'Create stunning eye looks',
      tutorials: [2, 3],
      progress: completedTutorials.filter(id => [2, 3].includes(id)).length,
      total: 2,
      difficulty: 'Intermediate'
    },
    {
      id: 3,
      name: 'Complete Face Transformation',
      description: 'Advanced techniques for special occasions',
      tutorials: [1, 2, 3, 5, 6],
      progress: completedTutorials.filter(id => [1, 2, 3, 5, 6].includes(id)).length,
      total: 5,
      difficulty: 'Advanced'
    }
  ]

  const totalPoints = completedTutorials.reduce((sum, id) => {
    const tutorial = allTutorials.find(t => t.id === id)
    return sum + (tutorial?.points || 0)
  }, 0)

  const completionRate = Math.round((completedTutorials.length / allTutorials.length) * 100)
  const earnedAchievements = achievements.filter(a => a.earned)

  const getNextMilestone = () => {
    const milestones = [1, 3, 5, 6]
    return milestones.find(m => m > completedTutorials.length) || null
  }

  const getDifficultyColor = (difficulty) => {
    switch (difficulty) {
      case 'Beginner': return 'text-green-600 bg-green-100'
      case 'Intermediate': return 'text-yellow-600 bg-yellow-100'
      case 'Advanced': return 'text-red-600 bg-red-100'
      default: return 'text-gray-600 bg-gray-100'
    }
  }

  const getCategoryIcon = (category) => {
    switch (category) {
      case 'milestone': return Trophy
      case 'skill': return Star
      case 'speed': return Clock
      case 'master': return Award
      default: return CheckCircle
    }
  }

  if (!user) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center py-16">
          <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
            <TrendingUp className="w-8 h-8 text-primary" />
          </div>
          <h2 className="text-2xl font-bold text-text-primary mb-4">Track Your Progress</h2>
          <p className="text-text-secondary mb-8 max-w-md mx-auto">
            Complete the onboarding process to start tracking your makeup learning journey and earn achievements.
          </p>
          <Link to="/" className="btn-primary">
            Get Started
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Header */}
      <div className="space-y-4 mb-12">
        <h1 className="text-4xl font-bold text-text-primary">
          Your Learning Progress
        </h1>
        <p className="text-lg text-text-secondary">
          Track your makeup journey, earn achievements, and see how far you've come.
        </p>
      </div>

      {/* Progress Overview */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
        <div className="card text-center">
          <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
            <CheckCircle className="w-6 h-6 text-primary" />
          </div>
          <div className="text-2xl font-bold text-text-primary mb-1">
            {completedTutorials.length}
          </div>
          <div className="text-text-secondary">Tutorials Completed</div>
        </div>

        <div className="card text-center">
          <div className="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center mx-auto mb-4">
            <Star className="w-6 h-6 text-yellow-600" />
          </div>
          <div className="text-2xl font-bold text-text-primary mb-1">
            {totalPoints}
          </div>
          <div className="text-text-secondary">Points Earned</div>
        </div>

        <div className="card text-center">
          <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mx-auto mb-4">
            <Trophy className="w-6 h-6 text-green-600" />
          </div>
          <div className="text-2xl font-bold text-text-primary mb-1">
            {earnedAchievements.length}
          </div>
          <div className="text-text-secondary">Achievements</div>
        </div>

        <div className="card text-center">
          <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mx-auto mb-4">
            <TrendingUp className="w-6 h-6 text-blue-600" />
          </div>
          <div className="text-2xl font-bold text-text-primary mb-1">
            {completionRate}%
          </div>
          <div className="text-text-secondary">Overall Progress</div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Progress Section */}
        <div className="lg:col-span-2 space-y-8">
          {/* Current Progress */}
          <div className="card">
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-semibold text-text-primary">Overall Progress</h2>
                <span className="text-primary font-semibold">{completionRate}%</span>
              </div>
              
              <div className="space-y-2">
                <div className="w-full bg-gray-200 rounded-full h-3">
                  <div 
                    className="bg-gradient-to-r from-primary to-accent h-3 rounded-full transition-all duration-500"
                    style={{ width: `${completionRate}%` }}
                  ></div>
                </div>
                <div className="flex justify-between text-sm text-text-secondary">
                  <span>{completedTutorials.length} of {allTutorials.length} tutorials completed</span>
                  {getNextMilestone() && (
                    <span>Next milestone: {getNextMilestone()} tutorials</span>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Learning Paths */}
          <div className="card">
            <h2 className="text-xl font-semibold text-text-primary mb-6">Learning Paths</h2>
            <div className="space-y-4">
              {learningPaths.map((path) => (
                <div key={path.id} className="border border-gray-200 rounded-lg p-4">
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex-1">
                      <div className="flex items-center space-x-3 mb-2">
                        <h3 className="font-semibold text-text-primary">{path.name}</h3>
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${getDifficultyColor(path.difficulty)}`}>
                          {path.difficulty}
                        </span>
                      </div>
                      <p className="text-text-secondary text-sm">{path.description}</p>
                    </div>
                    <div className="text-right">
                      <div className="text-sm font-medium text-text-primary">
                        {path.progress}/{path.total}
                      </div>
                      <div className="text-xs text-text-secondary">completed</div>
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div 
                        className="bg-primary h-2 rounded-full transition-all duration-300"
                        style={{ width: `${(path.progress / path.total) * 100}%` }}
                      ></div>
                    </div>
                    <div className="flex justify-between text-xs text-text-secondary">
                      <span>{Math.round((path.progress / path.total) * 100)}% complete</span>
                      {path.progress === path.total && (
                        <span className="text-green-600 font-medium">✓ Completed</span>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Recent Activity */}
          <div className="card">
            <h2 className="text-xl font-semibold text-text-primary mb-6">Recent Activity</h2>
            <div className="space-y-4">
              {completedTutorials.length > 0 ? (
                completedTutorials.slice(-3).reverse().map((tutorialId) => {
                  const tutorial = allTutorials.find(t => t.id === tutorialId)
                  if (!tutorial) return null
                  
                  return (
                    <div key={tutorialId} className="flex items-center space-x-4 p-3 bg-green-50 rounded-lg">
                      <div className="w-10 h-10 bg-green-500 rounded-full flex items-center justify-center">
                        <CheckCircle className="w-5 h-5 text-white" />
                      </div>
                      <div className="flex-1">
                        <div className="font-medium text-text-primary">{tutorial.title}</div>
                        <div className="text-sm text-text-secondary">+{tutorial.points} points earned</div>
                      </div>
                      <div className="text-sm text-text-secondary">Recently</div>
                    </div>
                  )
                })
              ) : (
                <div className="text-center py-8">
                  <Calendar className="w-12 h-12 text-text-secondary mx-auto mb-4 opacity-50" />
                  <p className="text-text-secondary">No completed tutorials yet</p>
                  <Link to="/tutorials" className="text-primary hover:underline text-sm">
                    Start your first tutorial
                  </Link>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-8">
          {/* Achievements */}
          <div className="card">
            <h2 className="text-xl font-semibold text-text-primary mb-6">Achievements</h2>
            <div className="space-y-3">
              {achievements.map((achievement) => {
                const Icon = getCategoryIcon(achievement.category)
                return (
                  <div
                    key={achievement.id}
                    className={`flex items-center space-x-3 p-3 rounded-lg transition-all ${
                      achievement.earned
                        ? 'bg-yellow-50 border border-yellow-200'
                        : 'bg-gray-50 opacity-60'
                    }`}
                  >
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                      achievement.earned
                        ? 'bg-yellow-500 text-white'
                        : 'bg-gray-300 text-gray-500'
                    }`}>
                      <Icon className="w-5 h-5" />
                    </div>
                    <div className="flex-1">
                      <div className={`font-medium ${
                        achievement.earned ? 'text-text-primary' : 'text-text-secondary'
                      }`}>
                        {achievement.name}
                      </div>
                      <div className="text-sm text-text-secondary">
                        {achievement.description}
                      </div>
                    </div>
                    {achievement.earned && (
                      <CheckCircle className="w-5 h-5 text-green-500" />
                    )}
                  </div>
                )
              })}
            </div>
          </div>

          {/* Next Goals */}
          <div className="card">
            <h2 className="text-xl font-semibold text-text-primary mb-6">Next Goals</h2>
            <div className="space-y-4">
              {getNextMilestone() && (
                <div className="p-4 bg-primary/5 rounded-lg">
                  <div className="flex items-center space-x-3 mb-2">
                    <Target className="w-5 h-5 text-primary" />
                    <span className="font-medium text-text-primary">
                      Complete {getNextMilestone()} tutorials
                    </span>
                  </div>
                  <p className="text-sm text-text-secondary">
                    You're {getNextMilestone() - completedTutorials.length} tutorials away from your next milestone!
                  </p>
                </div>
              )}
              
              <div className="p-4 bg-accent/5 rounded-lg">
                <div className="flex items-center space-x-3 mb-2">
                  <Star className="w-5 h-5 text-accent" />
                  <span className="font-medium text-text-primary">Master Foundation</span>
                </div>
                <p className="text-sm text-text-secondary">
                  {completedTutorials.includes(1) 
                    ? 'Achievement unlocked! 🎉' 
                    : 'Complete the Foundation Basics tutorial'}
                </p>
              </div>
            </div>
          </div>

          {/* Weekly Challenge */}
          <div className="card bg-gradient-to-r from-primary/5 to-accent/5">
            <h2 className="text-lg font-semibold text-text-primary mb-4">Weekly Challenge</h2>
            <div className="space-y-3">
              <div className="flex items-center space-x-2">
                <Trophy className="w-5 h-5 text-primary" />
                <span className="font-medium text-text-primary">Complete 2 tutorials this week</span>
              </div>
              <div className="text-sm text-text-secondary">
                Earn bonus points and unlock exclusive content!
              </div>
              <div className="w-full bg-white/50 rounded-full h-2">
                <div className="bg-primary h-2 rounded-full w-1/2"></div>
              </div>
              <div className="text-xs text-text-secondary">1 of 2 completed</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ProgressPage