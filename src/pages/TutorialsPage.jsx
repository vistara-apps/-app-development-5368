import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { Play, Clock, Star, Filter } from 'lucide-react'
import { tutorialModules } from '../data/mockData'
import { useUser } from '../context/UserContext'

const TutorialsPage = () => {
  const { user } = useUser()
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [selectedDifficulty, setSelectedDifficulty] = useState('All')
  
  const categories = ['All', 'Base Makeup', 'Eye Makeup', 'Lip Makeup', 'Face Shaping']
  const difficulties = ['All', 'Beginner', 'Intermediate', 'Advanced']
  
  const filteredTutorials = tutorialModules.filter(tutorial => {
    const categoryMatch = selectedCategory === 'All' || tutorial.category === selectedCategory
    const difficultyMatch = selectedDifficulty === 'All' || tutorial.difficulty === selectedDifficulty
    return categoryMatch && difficultyMatch
  })

  const completedTutorials = user?.completedTutorials || []

  return (
    <div className="min-h-screen py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-text-primary mb-4">
            Interactive Tutorials
          </h1>
          <p className="text-lg text-text-secondary max-w-2xl mx-auto">
            Master makeup techniques with our step-by-step video tutorials. 
            Each lesson includes practice prompts and interactive elements.
          </p>
        </div>

        {/* Progress Overview */}
        {user && (
          <div className="card p-6 mb-8 bg-gradient-to-r from-primary/10 to-accent/10">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
              <div>
                <h3 className="text-lg font-semibold text-text-primary mb-1">
                  Your Progress
                </h3>
                <p className="text-text-secondary">
                  {completedTutorials.length} of {tutorialModules.length} tutorials completed
                </p>
              </div>
              <div className="w-full sm:w-64">
                <div className="bg-surface rounded-full h-3 shadow-inner">
                  <div 
                    className="bg-gradient-to-r from-primary to-accent h-full rounded-full transition-all duration-500"
                    style={{ width: `${(completedTutorials.length / tutorialModules.length) * 100}%` }}
                  ></div>
                </div>
                <p className="text-sm text-text-secondary mt-1 text-right">
                  {Math.round((completedTutorials.length / tutorialModules.length) * 100)}% Complete
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Filters */}
        <div className="card p-6 mb-8">
          <div className="flex items-center space-x-2 mb-4">
            <Filter className="w-5 h-5 text-text-secondary" />
            <span className="font-medium text-text-primary">Filter Tutorials</span>
          </div>
          
          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-text-secondary mb-2">
                Category
              </label>
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-primary focus:border-transparent"
              >
                {categories.map(category => (
                  <option key={category} value={category}>{category}</option>
                ))}
              </select>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-text-secondary mb-2">
                Difficulty
              </label>
              <select
                value={selectedDifficulty}
                onChange={(e) => setSelectedDifficulty(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-primary focus:border-transparent"
              >
                {difficulties.map(difficulty => (
                  <option key={difficulty} value={difficulty}>{difficulty}</option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Tutorial Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredTutorials.map(tutorial => {
            const isCompleted = completedTutorials.includes(tutorial.id)
            
            return (
              <Link
                key={tutorial.id}
                to={`/tutorials/${tutorial.id}`}
                className="card p-0 overflow-hidden group"
              >
                <div className="relative bg-gradient-to-br from-primary/20 to-accent/20 h-48 flex items-center justify-center">
                  <div className="w-16 h-16 bg-surface rounded-full flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                    <Play className="w-8 h-8 text-primary ml-1" />
                  </div>
                  {isCompleted && (
                    <div className="absolute top-4 right-4 w-8 h-8 bg-green-500 rounded-full flex items-center justify-center">
                      <Star className="w-5 h-5 text-white fill-current" />
                    </div>
                  )}
                </div>
                
                <div className="p-6">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-medium text-primary bg-primary/10 px-2 py-1 rounded">
                      {tutorial.category}
                    </span>
                    <span className={`text-xs font-medium px-2 py-1 rounded ${
                      tutorial.difficulty === 'Beginner' 
                        ? 'text-green-600 bg-green-100'
                        : tutorial.difficulty === 'Intermediate'
                        ? 'text-yellow-600 bg-yellow-100'
                        : 'text-red-600 bg-red-100'
                    }`}>
                      {tutorial.difficulty}
                    </span>
                  </div>
                  
                  <h3 className="text-lg font-semibold text-text-primary mb-2">
                    {tutorial.title}
                  </h3>
                  
                  <p className="text-text-secondary text-sm mb-4">
                    {tutorial.description}
                  </p>
                  
                  <div className="flex items-center text-text-secondary text-sm">
                    <Clock className="w-4 h-4 mr-1" />
                    <span>{tutorial.duration}</span>
                  </div>
                </div>
              </Link>
            )
          })}
        </div>

        {filteredTutorials.length === 0 && (
          <div className="text-center py-12">
            <p className="text-text-secondary text-lg">
              No tutorials found matching your filters.
            </p>
          </div>
        )}
      </div>
    </div>
  )
}

export default TutorialsPage