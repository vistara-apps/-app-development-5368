import React from 'react'
import { Link } from 'react-router-dom'
import { useApp } from '../context/AppContext'
import { Play, Clock, CheckCircle, Star } from 'lucide-react'

const TutorialsPage = () => {
  const { completedTutorials } = useApp()

  const tutorials = [
    {
      id: 1,
      title: 'Foundation Basics',
      description: 'Learn the perfect foundation application technique for a flawless base',
      duration: '8 min',
      difficulty: 'Beginner',
      thumbnail: '/api/placeholder/300/200',
      modules: ['Skin Prep', 'Foundation Selection', 'Application Technique', 'Blending'],
      rating: 4.9,
      students: 1234,
    },
    {
      id: 2,
      title: 'Eyeshadow Blending',
      description: 'Master the art of seamless eyeshadow blending for stunning eye looks',
      duration: '12 min',
      difficulty: 'Beginner',
      thumbnail: '/api/placeholder/300/200',
      modules: ['Brush Selection', 'Color Theory', 'Blending Techniques', 'Common Mistakes'],
      rating: 4.8,
      students: 987,
    },
    {
      id: 3,
      title: 'Perfect Winged Eyeliner',
      description: 'Create sharp, symmetrical winged eyeliner with confidence',
      duration: '10 min',
      difficulty: 'Intermediate',
      thumbnail: '/api/placeholder/300/200',
      modules: ['Eye Shape Analysis', 'Tape Method', 'Freehand Technique', 'Fixes & Touch-ups'],
      rating: 4.7,
      students: 756,
    },
    {
      id: 4,
      title: 'Natural Everyday Look',
      description: 'Complete 5-minute everyday makeup routine for a fresh, natural appearance',
      duration: '6 min',
      difficulty: 'Beginner',
      thumbnail: '/api/placeholder/300/200',
      modules: ['Quick Base', 'Subtle Eyes', 'Natural Blush', 'Lip Color'],
      rating: 4.9,
      students: 1456,
    },
    {
      id: 5,
      title: 'Contouring for Beginners',
      description: 'Enhance your natural features with basic contouring techniques',
      duration: '15 min',
      difficulty: 'Intermediate',
      thumbnail: '/api/placeholder/300/200',
      modules: ['Face Shape Analysis', 'Product Selection', 'Application', 'Blending'],
      rating: 4.6,
      students: 543,
    },
    {
      id: 6,
      title: 'Lip Color Mastery',
      description: 'From nude to bold: perfect lip color application and longevity tips',
      duration: '7 min',
      difficulty: 'Beginner',
      thumbnail: '/api/placeholder/300/200',
      modules: ['Lip Prep', 'Color Selection', 'Application Methods', 'Long-lasting Tips'],
      rating: 4.8,
      students: 892,
    },
  ]

  const isCompleted = (tutorialId) => completedTutorials.includes(tutorialId)

  const getDifficultyColor = (difficulty) => {
    switch (difficulty) {
      case 'Beginner':
        return 'text-green-600 bg-green-100'
      case 'Intermediate':
        return 'text-yellow-600 bg-yellow-100'
      case 'Advanced':
        return 'text-red-600 bg-red-100'
      default:
        return 'text-gray-600 bg-gray-100'
    }
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Header */}
      <div className="space-y-4 mb-12">
        <h1 className="text-4xl font-bold text-text-primary">
          Interactive Tutorials
        </h1>
        <p className="text-lg text-text-secondary max-w-3xl">
          Master makeup fundamentals with our step-by-step video tutorials. Each lesson includes practice prompts and interactive elements to ensure you learn effectively.
        </p>
      </div>

      {/* Progress Overview */}
      <div className="card mb-12">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center space-y-4 sm:space-y-0">
          <div>
            <h2 className="text-xl font-semibold text-text-primary mb-2">Your Learning Progress</h2>
            <p className="text-text-secondary">
              {completedTutorials.length} of {tutorials.length} tutorials completed
            </p>
          </div>
          <div className="w-full sm:w-64">
            <div className="flex justify-between text-sm text-text-secondary mb-1">
              <span>Progress</span>
              <span>{Math.round((completedTutorials.length / tutorials.length) * 100)}%</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div 
                className="bg-primary h-2 rounded-full transition-all duration-300"
                style={{ width: `${(completedTutorials.length / tutorials.length) * 100}%` }}
              ></div>
            </div>
          </div>
        </div>
      </div>

      {/* Tutorials Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {tutorials.map((tutorial) => (
          <div key={tutorial.id} className="group">
            <Link to={`/tutorials/${tutorial.id}`}>
              <div className="card hover:shadow-lg transition-all duration-200 group-hover:-translate-y-1">
                {/* Thumbnail */}
                <div className="relative mb-4">
                  <img 
                    src={tutorial.thumbnail} 
                    alt={tutorial.title}
                    className="w-full h-48 object-cover rounded-lg"
                  />
                  <div className="absolute inset-0 bg-black/20 rounded-lg flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <div className="w-12 h-12 bg-white/90 rounded-full flex items-center justify-center">
                      <Play className="w-6 h-6 text-primary ml-1" />
                    </div>
                  </div>
                  
                  {/* Completion Badge */}
                  {isCompleted(tutorial.id) && (
                    <div className="absolute top-2 right-2 w-8 h-8 bg-green-500 rounded-full flex items-center justify-center">
                      <CheckCircle className="w-5 h-5 text-white" />
                    </div>
                  )}
                  
                  {/* Duration */}
                  <div className="absolute bottom-2 right-2 bg-black/70 text-white px-2 py-1 rounded text-sm flex items-center space-x-1">
                    <Clock className="w-3 h-3" />
                    <span>{tutorial.duration}</span>
                  </div>
                </div>

                {/* Content */}
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${getDifficultyColor(tutorial.difficulty)}`}>
                      {tutorial.difficulty}
                    </span>
                    <div className="flex items-center space-x-1 text-sm text-text-secondary">
                      <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                      <span>{tutorial.rating}</span>
                    </div>
                  </div>
                  
                  <h3 className="text-lg font-semibold text-text-primary group-hover:text-primary transition-colors">
                    {tutorial.title}
                  </h3>
                  
                  <p className="text-text-secondary text-sm leading-relaxed">
                    {tutorial.description}
                  </p>
                  
                  {/* Modules */}
                  <div className="space-y-2">
                    <p className="text-xs font-medium text-text-secondary uppercase tracking-wide">
                      What you'll learn:
                    </p>
                    <div className="flex flex-wrap gap-1">
                      {tutorial.modules.slice(0, 3).map((module, index) => (
                        <span key={index} className="text-xs bg-gray-100 text-text-secondary px-2 py-1 rounded">
                          {module}
                        </span>
                      ))}
                      {tutorial.modules.length > 3 && (
                        <span className="text-xs text-text-secondary">+{tutorial.modules.length - 3} more</span>
                      )}
                    </div>
                  </div>
                  
                  {/* Stats */}
                  <div className="flex items-center justify-between text-xs text-text-secondary pt-2 border-t border-gray-100">
                    <span>{tutorial.students.toLocaleString()} students</span>
                    <span className={isCompleted(tutorial.id) ? 'text-green-600 font-medium' : ''}>
                      {isCompleted(tutorial.id) ? 'Completed' : 'Not started'}
                    </span>
                  </div>
                </div>
              </div>
            </Link>
          </div>
        ))}
      </div>

      {/* Call to Action */}
      <div className="card bg-gradient-to-r from-primary/5 to-accent/5 mt-16 text-center">
        <div className="space-y-4">
          <h2 className="text-2xl font-bold text-text-primary">
            Ready for Advanced Techniques?
          </h2>
          <p className="text-text-secondary max-w-2xl mx-auto">
            Upgrade to premium for access to advanced tutorials, personalized feedback, and exclusive masterclasses with professional makeup artists.
          </p>
          <button className="btn-primary">
            Upgrade to Premium
          </button>
        </div>
      </div>
    </div>
  )
}

export default TutorialsPage