import React, { useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { useApp } from '../context/AppContext'
import { Play, Pause, RotateCcw, CheckCircle, ArrowLeft, Clock, Star, Users } from 'lucide-react'

const TutorialDetailPage = () => {
  const { id } = useParams()
  const { completedTutorials, completeModule } = useApp()
  const [currentStep, setCurrentStep] = useState(0)
  const [isPlaying, setIsPlaying] = useState(false)
  const [showQuiz, setShowQuiz] = useState(false)
  const [quizAnswer, setQuizAnswer] = useState('')

  // Mock tutorial data - in real app, fetch by id
  const tutorial = {
    id: parseInt(id),
    title: 'Foundation Basics',
    description: 'Learn the perfect foundation application technique for a flawless base',
    duration: '8 min',
    difficulty: 'Beginner',
    rating: 4.9,
    students: 1234,
    videoUrl: '/api/placeholder/800/450',
    steps: [
      {
        id: 1,
        title: 'Skin Preparation',
        content: 'Start with clean, moisturized skin. This creates the perfect canvas for foundation application.',
        duration: '2 min',
        quiz: {
          question: 'What should you do before applying foundation?',
          options: ['Apply directly to skin', 'Cleanse and moisturize', 'Use powder first', 'Skip skincare'],
          correct: 1
        }
      },
      {
        id: 2,
        title: 'Foundation Selection',
        content: 'Choose a foundation that matches your skin tone and addresses your specific skin needs.',
        duration: '1.5 min',
        quiz: {
          question: 'Where should you test foundation shade?',
          options: ['On your hand', 'On your jawline', 'On your wrist', 'On your forehead'],
          correct: 1
        }
      },
      {
        id: 3,
        title: 'Application Technique',
        content: 'Apply foundation in thin layers using your preferred method - brush, sponge, or fingers.',
        duration: '3 min',
        quiz: {
          question: 'What is the best way to apply foundation?',
          options: ['Thick single layer', 'Thin multiple layers', 'Only in center of face', 'Without blending'],
          correct: 1
        }
      },
      {
        id: 4,
        title: 'Blending and Finishing',
        content: 'Blend edges seamlessly and set with powder for longevity.',
        duration: '1.5 min',
        quiz: {
          question: 'Why is blending important?',
          options: ['It looks natural', 'Saves product', 'Takes less time', 'Not necessary'],
          correct: 0
        }
      }
    ]
  }

  const isCompleted = completedTutorials.includes(tutorial.id)
  const currentStepData = tutorial.steps[currentStep]

  const handleStepComplete = () => {
    if (currentStep < tutorial.steps.length - 1) {
      setCurrentStep(currentStep + 1)
      setShowQuiz(false)
      setQuizAnswer('')
    } else {
      completeModule(tutorial.id)
    }
  }

  const handleQuizSubmit = () => {
    if (parseInt(quizAnswer) === currentStepData.quiz.correct) {
      handleStepComplete()
    } else {
      alert('Try again! Review the content and try the quiz once more.')
    }
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Back Navigation */}
      <Link to="/tutorials" className="inline-flex items-center space-x-2 text-text-secondary hover:text-primary mb-8">
        <ArrowLeft className="w-4 h-4" />
        <span>Back to Tutorials</span>
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-6">
          {/* Tutorial Header */}
          <div className="space-y-4">
            <div className="flex items-center space-x-4">
              <span className="px-3 py-1 rounded-full text-sm font-medium bg-green-100 text-green-600">
                {tutorial.difficulty}
              </span>
              {isCompleted && (
                <div className="flex items-center space-x-1 text-green-600">
                  <CheckCircle className="w-5 h-5" />
                  <span className="text-sm font-medium">Completed</span>
                </div>
              )}
            </div>
            
            <h1 className="text-3xl font-bold text-text-primary">
              {tutorial.title}
            </h1>
            
            <p className="text-lg text-text-secondary">
              {tutorial.description}
            </p>

            <div className="flex items-center space-x-6 text-sm text-text-secondary">
              <div className="flex items-center space-x-1">
                <Clock className="w-4 h-4" />
                <span>{tutorial.duration}</span>
              </div>
              <div className="flex items-center space-x-1">
                <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                <span>{tutorial.rating}</span>
              </div>
              <div className="flex items-center space-x-1">
                <Users className="w-4 h-4" />
                <span>{tutorial.students.toLocaleString()} students</span>
              </div>
            </div>
          </div>

          {/* Video Player */}
          <div className="bg-black rounded-lg overflow-hidden">
            <div className="relative aspect-video">
              <img 
                src={tutorial.videoUrl} 
                alt={`${tutorial.title} - Step ${currentStep + 1}`}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 flex items-center justify-center">
                <button
                  onClick={() => setIsPlaying(!isPlaying)}
                  className="w-16 h-16 bg-white/90 rounded-full flex items-center justify-center hover:bg-white transition-colors"
                >
                  {isPlaying ? (
                    <Pause className="w-8 h-8 text-text-primary" />
                  ) : (
                    <Play className="w-8 h-8 text-text-primary ml-1" />
                  )}
                </button>
              </div>
              
              {/* Step Indicator */}
              <div className="absolute top-4 left-4 bg-black/70 text-white px-3 py-1 rounded">
                Step {currentStep + 1} of {tutorial.steps.length}
              </div>
              
              {/* Duration */}
              <div className="absolute top-4 right-4 bg-black/70 text-white px-3 py-1 rounded">
                {currentStepData.duration}
              </div>
            </div>
          </div>

          {/* Step Content */}
          <div className="card">
            <div className="space-y-6">
              <div>
                <h2 className="text-xl font-semibold text-text-primary mb-2">
                  {currentStepData.title}
                </h2>
                <p className="text-text-secondary leading-relaxed">
                  {currentStepData.content}
                </p>
              </div>

              {/* Interactive Quiz */}
              {!showQuiz ? (
                <div className="text-center">
                  <button
                    onClick={() => setShowQuiz(true)}
                    className="btn-primary"
                  >
                    Test Your Knowledge
                  </button>
                </div>
              ) : (
                <div className="space-y-4 border-t border-gray-100 pt-6">
                  <h3 className="font-semibold text-text-primary">
                    Quick Check: {currentStepData.quiz.question}
                  </h3>
                  
                  <div className="space-y-2">
                    {currentStepData.quiz.options.map((option, index) => (
                      <label
                        key={index}
                        className="flex items-center space-x-3 p-3 rounded-lg border border-gray-200 hover:bg-gray-50 cursor-pointer"
                      >
                        <input
                          type="radio"
                          name="quiz"
                          value={index}
                          checked={quizAnswer === index.toString()}
                          onChange={(e) => setQuizAnswer(e.target.value)}
                          className="text-primary focus:ring-primary"
                        />
                        <span className="text-text-primary">{option}</span>
                      </label>
                    ))}
                  </div>
                  
                  <button
                    onClick={handleQuizSubmit}
                    disabled={!quizAnswer}
                    className="btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    Submit Answer
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Progress */}
          <div className="card">
            <h3 className="font-semibold text-text-primary mb-4">Your Progress</h3>
            <div className="space-y-3">
              <div className="flex justify-between text-sm">
                <span className="text-text-secondary">Completion</span>
                <span className="text-primary font-medium">
                  {Math.round(((currentStep + 1) / tutorial.steps.length) * 100)}%
                </span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div 
                  className="bg-primary h-2 rounded-full transition-all duration-300"
                  style={{ width: `${((currentStep + 1) / tutorial.steps.length) * 100}%` }}
                ></div>
              </div>
            </div>
          </div>

          {/* Step Navigation */}
          <div className="card">
            <h3 className="font-semibold text-text-primary mb-4">Tutorial Steps</h3>
            <div className="space-y-2">
              {tutorial.steps.map((step, index) => (
                <button
                  key={step.id}
                  onClick={() => setCurrentStep(index)}
                  className={`w-full text-left p-3 rounded-lg transition-colors ${
                    index === currentStep
                      ? 'bg-primary/10 text-primary border-2 border-primary/20'
                      : index < currentStep
                      ? 'bg-green-50 text-green-700 border border-green-200'
                      : 'bg-gray-50 text-text-secondary border border-gray-200 hover:bg-gray-100'
                  }`}
                >
                  <div className="flex items-center space-x-3">
                    <div className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-medium ${
                      index === currentStep
                        ? 'bg-primary text-white'
                        : index < currentStep
                        ? 'bg-green-500 text-white'
                        : 'bg-gray-300 text-gray-600'
                    }`}>
                      {index < currentStep ? <CheckCircle className="w-4 h-4" /> : index + 1}
                    </div>
                    <div className="flex-1">
                      <div className="font-medium">{step.title}</div>
                      <div className="text-xs opacity-75">{step.duration}</div>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Controls */}
          <div className="card">
            <div className="space-y-3">
              <button
                onClick={() => setCurrentStep(0)}
                className="w-full btn-outline flex items-center justify-center space-x-2"
              >
                <RotateCcw className="w-4 h-4" />
                <span>Restart Tutorial</span>
              </button>
              
              {isCompleted && (
                <div className="text-center p-4 bg-green-50 rounded-lg">
                  <CheckCircle className="w-8 h-8 text-green-500 mx-auto mb-2" />
                  <p className="text-green-700 font-medium">Tutorial Completed!</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default TutorialDetailPage