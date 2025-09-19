import React from 'react'
import { Star, Award, TrendingUp, Calendar, Target } from 'lucide-react'
import { tutorialModules } from '../data/mockData'
import { useUser } from '../context/UserContext'

const ProgressPage = () => {
  const { user } = useUser()
  
  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-text-primary mb-4">
            Please complete onboarding to view your progress
          </h1>
        </div>
      </div>
    )
  }

  const completedTutorials = user.completedTutorials || []
  const totalTutorials = tutorialModules.length
  const progressPercentage = (completedTutorials.length / totalTutorials) * 100
  
  const categoryProgress = tutorialModules.reduce((acc, tutorial) => {
    const category = tutorial.category
    if (!acc[category]) {
      acc[category] = { total: 0, completed: 0 }
    }
    acc[category].total++
    if (completedTutorials.includes(tutorial.id)) {
      acc[category].completed++
    }
    return acc
  }, {})

  const achievements = [
    {
      id: 'first-tutorial',
      name: 'First Steps',
      description: 'Completed your first tutorial',
      icon: Star,
      unlocked: completedTutorials.length >= 1,
      requirement: 1
    },
    {
      id: 'foundation-master',
      name: 'Foundation Master',
      description: 'Completed all foundation tutorials',
      icon: Award,
      unlocked: completedTutorials.includes('1'),
      requirement: 1
    },
    {
      id: 'halfway-there',
      name: 'Halfway There',
      description: 'Completed 50% of all tutorials',
      icon: TrendingUp,
      unlocked: progressPercentage >= 50,
      requirement: Math.ceil(totalTutorials / 2)
    },
    {
      id: 'makeup-expert',
      name: 'Makeup Expert',
      description: 'Completed all tutorials',
      icon: Target,
      unlocked: completedTutorials.length === totalTutorials,
      requirement: totalTutorials
    }
  ]

  const joinedDate = user.joinedAt ? new Date(user.joinedAt) : new Date()
  const daysActive = Math.ceil((new Date() - joinedDate) / (1000 * 60 * 60 * 24))

  return (
    <div className="min-h-screen py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-text-primary mb-4">
            Your Progress
          </h1>
          <p className="text-lg text-text-secondary">
            Track your makeup learning journey and celebrate your achievements
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Progress */}
          <div className="lg:col-span-2 space-y-8">
            {/* Overall Progress */}
            <div className="card p-6">
              <h2 className="text-2xl font-semibold text-text-primary mb-6">
                Overall Progress
              </h2>
              
              <div className="text-center mb-6">
                <div className="w-32 h-32 mx-auto relative">
                  <svg className="w-32 h-32 transform -rotate-90" viewBox="0 0 120 120">
                    <circle
                      cx="60"
                      cy="60"
                      r="50"
                      stroke="hsl(230, 20%, 90%)"
                      strokeWidth="8"
                      fill="none"
                    />
                    <circle
                      cx="60"
                      cy="60"
                      r="50"
                      stroke="url(#gradient)"
                      strokeWidth="8"
                      fill="none"
                      strokeDasharray={`${progressPercentage * 3.14} 314`}
                      strokeLinecap="round"
                    />
                    <defs>
                      <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="hsl(320, 80%, 50%)" />
                        <stop offset="100%" stopColor="hsl(260, 70%, 65%)" />
                      </linearGradient>
                    </defs>
                  </svg>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-center">
                      <div className="text-2xl font-bold text-primary">
                        {Math.round(progressPercentage)}%
                      </div>
                      <div className="text-sm text-text-secondary">Complete</div>
                    </div>
                  </div>
                </div>
                
                <p className="text-lg text-text-primary mt-4">
                  {completedTutorials.length} of {totalTutorials} tutorials completed
                </p>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-3 gap-4 text-center">
                <div className="p-4 bg-primary/5 rounded-lg">
                  <div className="text-2xl font-bold text-primary">{daysActive}</div>
                  <div className="text-sm text-text-secondary">Days Active</div>
                </div>
                <div className="p-4 bg-accent/5 rounded-lg">
                  <div className="text-2xl font-bold text-accent">{completedTutorials.length}</div>
                  <div className="text-sm text-text-secondary">Tutorials Done</div>
                </div>
                <div className="p-4 bg-green-50 rounded-lg">
                  <div className="text-2xl font-bold text-green-600">
                    {achievements.filter(a => a.unlocked).length}
                  </div>
                  <div className="text-sm text-text-secondary">Achievements</div>
                </div>
              </div>
            </div>

            {/* Category Progress */}
            <div className="card p-6">
              <h3 className="text-xl font-semibold text-text-primary mb-6">
                Progress by Category
              </h3>
              
              <div className="space-y-4">
                {Object.entries(categoryProgress).map(([category, progress]) => {
                  const percentage = (progress.completed / progress.total) * 100
                  
                  return (
                    <div key={category} className="space-y-2">
                      <div className="flex justify-between items-center">
                        <span className="font-medium text-text-primary">{category}</span>
                        <span className="text-sm text-text-secondary">
                          {progress.completed}/{progress.total}
                        </span>
                      </div>
                      <div className="bg-gray-200 rounded-full h-3">
                        <div
                          className="bg-gradient-to-r from-primary to-accent h-3 rounded-full transition-all duration-500"
                          style={{ width: `${percentage}%` }}
                        ></div>
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>

            {/* Recent Activity */}
            <div className="card p-6">
              <h3 className="text-xl font-semibold text-text-primary mb-6">
                Recent Activity
              </h3>
              
              <div className="space-y-4">
                {completedTutorials.length > 0 ? (
                  completedTutorials.slice(-3).reverse().map(tutorialId => {
                    const tutorial = tutorialModules.find(t => t.id === tutorialId)
                    return tutorial ? (
                      <div key={tutorialId} className="flex items-center space-x-3 p-3 bg-green-50 rounded-lg">
                        <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center">
                          <Star className="w-5 h-5 text-white fill-current" />
                        </div>
                        <div>
                          <p className="font-medium text-text-primary">{tutorial.title}</p>
                          <p className="text-sm text-text-secondary">Tutorial completed</p>
                        </div>
                      </div>
                    ) : null
                  })
                ) : (
                  <p className="text-text-secondary text-center py-8">
                    Complete your first tutorial to see activity here
                  </p>
                )}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* User Info */}
            <div className="card p-6">
              <div className="text-center">
                <div className="w-16 h-16 bg-gradient-to-br from-primary to-accent rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl font-bold text-white">
                    {user.email?.[0]?.toUpperCase() || 'U'}
                  </span>
                </div>
                <h3 className="font-semibold text-text-primary">{user.email}</h3>
                <div className="flex items-center justify-center space-x-1 mt-2">
                  <Calendar className="w-4 h-4 text-text-secondary" />
                  <span className="text-sm text-text-secondary">
                    Joined {joinedDate.toLocaleDateString()}
                  </span>
                </div>
              </div>
            </div>

            {/* Achievements */}
            <div className="card p-6">
              <h3 className="text-lg font-semibold text-text-primary mb-4">
                Achievements
              </h3>
              
              <div className="space-y-3">
                {achievements.map(achievement => {
                  const Icon = achievement.icon
                  
                  return (
                    <div
                      key={achievement.id}
                      className={`p-3 rounded-lg border-2 ${
                        achievement.unlocked
                          ? 'border-green-300 bg-green-50'
                          : 'border-gray-200 bg-gray-50'
                      }`}
                    >
                      <div className="flex items-center space-x-3">
                        <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                          achievement.unlocked
                            ? 'bg-green-500 text-white'
                            : 'bg-gray-300 text-gray-600'
                        }`}>
                          <Icon className="w-5 h-5" />
                        </div>
                        <div className="flex-1">
                          <h4 className={`font-medium ${
                            achievement.unlocked ? 'text-green-800' : 'text-gray-600'
                          }`}>
                            {achievement.name}
                          </h4>
                          <p className={`text-xs ${
                            achievement.unlocked ? 'text-green-600' : 'text-gray-500'
                          }`}>
                            {achievement.description}
                          </p>
                        </div>
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>

            {/* Next Steps */}
            <div className="card p-6">
              <h3 className="text-lg font-semibold text-text-primary mb-4">
                Next Steps
              </h3>
              
              <div className="space-y-3">
                {tutorialModules
                  .filter(tutorial => !completedTutorials.includes(tutorial.id))
                  .slice(0, 3)
                  .map(tutorial => (
                    <div key={tutorial.id} className="p-3 bg-primary/5 rounded-lg">
                      <h4 className="font-medium text-text-primary text-sm">
                        {tutorial.title}
                      </h4>
                      <p className="text-xs text-text-secondary">
                        {tutorial.duration} • {tutorial.difficulty}
                      </p>
                    </div>
                  ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ProgressPage