import React, { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { ArrowLeft, Play, CheckCircle, Clock, Star } from 'lucide-react'
import { tutorialModules } from '../data/mockData'
import { useUser } from '../context/UserContext'

const TutorialDetailPage = () => {
  const { id } = useParams()
  const { user, completeModule } = useUser()
  const [currentStep, setCurrentStep] = useState(0)
  const [isPlaying, setIsPlaying] = useState(false)
  const [completedSteps, setCompletedSteps] = useState([])
  
  const tutorial = tutorialModules.find(t => t.id === id)
  const isCompleted = user?.completedTutorials?.includes(id)
  
  useEffect(() => {
    // Load progress from localStorage
    const saved = localStorage.getItem(`tutorial_${id}_progress`)
    if (saved) {
      const progress = JSON.parse(saved)
      setCompletedSteps(progress.completedSteps || [])
      setCurrentStep(progress.currentStep || 0)
    }
  }, [id])
  
  const saveProgress = (step, steps) => {
    const progress = { currentStep: step, completedSteps: steps }
    localStorage.setItem(`tutorial_${id}_progress`, JSON.stringify(progress))
  }
  
  if (!tutorial) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-text-primary mb-4">Tutorial Not Found</h1>
          <Link to="/tutorials" className="btn-primary">
            Back to Tutorials
          </Link>
        </div>
      </div>
    )
  }
  
  const handleStepComplete = (stepIndex) => {
    if (!completedSteps.includes(stepIndex)) {
      const newCompletedSteps = [...completedSteps, stepIndex]
      setCompletedSteps(newCompletedSteps)
      saveProgress(currentStep, newCompletedSteps)
      
      // If all steps completed, mark tutorial as complete
      if (newCompletedSteps.length === tutorial.practicePrompts.length) {
        completeModule(id)
      }
    }
  }
  
  const nextStep = () => {
    if (currentStep < tutorial.practicePrompts.length - 1) {
      const newStep = currentStep + 1
      setCurrentStep(newStep)
      saveProgress(newStep, completedSteps)
    }
  }
  
  const prevStep = () => {
    if (currentStep > 0) {
      const newStep = currentStep - 1
      setCurrentStep(newStep)
      saveProgress(newStep, completedSteps)
    }
  }

  return (
    <div className="min-h-screen py-8">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex items-center space-x-4 mb-8">
          <Link 
            to="/tutorials" 
            className="p-2 rounded-lg hover:bg-surface transition-colors"
          >
            <ArrowLeft className="w-6 h-6 text-text-secondary" />
          </Link>
          <div className="flex-1">
            <div className="flex items-center space-x-2 mb-1">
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
              {isCompleted && (
                <span className="text-xs font-medium text-green-600 bg-green-100 px-2 py-1 rounded flex items-center">
                  <Star className="w-3 h-3 mr-1 fill-current" />
                  Completed
                </span>
              )}
            </div>
            <h1 className="text-3xl font-bold text-text-primary">{tutorial.title}</h1>
            <p className="text-text-secondary">{tutorial.description}</p>
            <div className="flex items-center text-text-secondary text-sm mt-2">
              <Clock className="w-4 h-4 mr-1" />
              <span>{tutorial.duration}</span>
            </div>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Video Player */}
          <div className="lg:col-span-2">
            <div className="card p-0 overflow-hidden mb-6">
              <div className="relative bg-gradient-to-br from-primary/20 to-accent/20 aspect-video flex items-center justify-center">
                {!isPlaying ? (
                  <button
                    onClick={() => setIsPlaying(true)}
                    className="w-20 h-20 bg-surface rounded-full flex items-center justify-center shadow-lg hover:scale-110 transition-transform"
                  >
                    <Play className="w-10 h-10 text-primary ml-1" />
                  </button>
                ) : (
                  <iframe
                    src={tutorial.videoUrl}
                    className="w-full h-full"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  ></iframe>
                )}
              </div>
            </div>

            {/* Practice Steps */}
            <div className="card p-6">
              <h3 className="text-xl font-semibold text-text-primary mb-4">
                Practice Steps
              </h3>
              
              <div className="space-y-4">
                {tutorial.practicePrompts.map((prompt, index) => (
                  <div
                    key={index}
                    className={`p-4 rounded-lg border-2 transition-all ${
                      index === currentStep
                        ? 'border-primary bg-primary/5'
                        : index < currentStep
                        ? 'border-green-300 bg-green-50'
                        : 'border-gray-200'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-3">
                        <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                          completedSteps.includes(index)
                            ? 'bg-green-500 text-white'
                            : index === currentStep
                            ? 'bg-primary text-white'
                            : 'bg-gray-200 text-gray-600'
                        }`}>
                          {completedSteps.includes(index) ? (
                            <CheckCircle className="w-5 h-5" />
                          ) : (
                            index + 1
                          )}
                        </div>
                        <span className={`${
                          index === currentStep ? 'font-medium text-primary' : 'text-text-primary'
                        }`}>
                          {prompt}
                        </span>
                      </div>
                      
                      {index === currentStep && !completedSteps.includes(index) && (
                        <button
                          onClick={() => handleStepComplete(index)}
                          className="btn-primary text-sm"
                        >
                          Mark Complete
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
              
              {/* Navigation */}
              <div className="flex justify-between mt-6">
                <button
                  onClick={prevStep}
                  disabled={currentStep === 0}
                  className={`btn-secondary ${
                    currentStep === 0 ? 'opacity-50 cursor-not-allowed' : ''
                  }`}
                >
                  Previous Step
                </button>
                
                <button
                  onClick={nextStep}
                  disabled={currentStep === tutorial.practicePrompts.length - 1}
                  className={`btn-primary ${
                    currentStep === tutorial.practicePrompts.length - 1 ? 'opacity-50 cursor-not-allowed' : ''
                  }`}
                >
                  Next Step
                </button>
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Progress */}
            <div className="card p-6">
              <h3 className="text-lg font-semibold text-text-primary mb-4">
                Your Progress
              </h3>
              <div className="space-y-3">
                <div className="flex justify-between text-sm">
                  <span>Steps Completed</span>
                  <span>{completedSteps.length}/{tutorial.practicePrompts.length}</span>
                </div>
                <div className="bg-gray-200 rounded-full h-2">
                  <div
                    className="bg-gradient-to-r from-primary to-accent h-2 rounded-full transition-all"
                    style={{ width: `${(completedSteps.length / tutorial.practicePrompts.length) * 100}%` }}
                  ></div>
                </div>
                {completedSteps.length === tutorial.practicePrompts.length && (
                  <div className="text-center">
                    <div className="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-2">
                      <CheckCircle className="w-8 h-8 text-white" />
                    </div>
                    <p className="text-green-600 font-medium">Tutorial Completed!</p>
                  </div>
                )}
              </div>
            </div>

            {/* Related Tutorials */}
            <div className="card p-6">
              <h3 className="text-lg font-semibold text-text-primary mb-4">
                Related Tutorials
              </h3>
              <div className="space-y-3">
                {tutorialModules
                  .filter(t => t.id !== id && t.category === tutorial.category)
                  .slice(0, 2)
                  .map(related => (
                    <Link
                      key={related.id}
                      to={`/tutorials/${related.id}`}
                      className="block p-3 rounded-lg hover:bg-primary/5 transition-colors"
                    >
                      <h4 className="font-medium text-text-primary text-sm mb-1">
                        {related.title}
                      </h4>
                      <p className="text-xs text-text-secondary">
                        {related.duration} • {related.difficulty}
                      </p>
                    </Link>
                  ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default TutorialDetailPage