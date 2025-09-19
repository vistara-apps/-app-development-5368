import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ArrowRight, ArrowLeft } from 'lucide-react'
import { useUser } from '../context/UserContext'

const OnboardingPage = () => {
  const navigate = useNavigate()
  const { updateUser } = useUser()
  const [currentStep, setCurrentStep] = useState(0)
  const [formData, setFormData] = useState({
    email: '',
    skinType: '',
    skinTone: '',
    makeupGoals: [],
    experience: ''
  })

  const steps = [
    {
      title: "Let's Get Started!",
      subtitle: "Tell us a bit about yourself",
      component: <EmailStep />
    },
    {
      title: "What's Your Skin Type?",
      subtitle: "This helps us recommend the right products",
      component: <SkinTypeStep />
    },
    {
      title: "What's Your Skin Tone?",
      subtitle: "For perfect shade matching",
      component: <SkinToneStep />
    },
    {
      title: "What Are Your Makeup Goals?",
      subtitle: "We'll personalize your learning path",
      component: <GoalsStep />
    },
    {
      title: "Your Experience Level?",
      subtitle: "So we can start at the right place",
      component: <ExperienceStep />
    }
  ]

  function EmailStep() {
    return (
      <div className="space-y-4">
        <input
          type="email"
          placeholder="Enter your email"
          value={formData.email}
          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
        />
      </div>
    )
  }

  function SkinTypeStep() {
    const options = ['Oily', 'Dry', 'Combination', 'Normal', 'Sensitive']
    
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {options.map(option => (
          <button
            key={option}
            onClick={() => setFormData({ ...formData, skinType: option })}
            className={`p-4 rounded-lg border-2 transition-all ${
              formData.skinType === option
                ? 'border-primary bg-primary/10 text-primary'
                : 'border-gray-200 hover:border-gray-300'
            }`}
          >
            {option}
          </button>
        ))}
      </div>
    )
  }

  function SkinToneStep() {
    const options = ['Fair', 'Light', 'Medium', 'Tan', 'Deep']
    
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {options.map(option => (
          <button
            key={option}
            onClick={() => setFormData({ ...formData, skinTone: option })}
            className={`p-4 rounded-lg border-2 transition-all ${
              formData.skinTone === option
                ? 'border-primary bg-primary/10 text-primary'
                : 'border-gray-200 hover:border-gray-300'
            }`}
          >
            {option}
          </button>
        ))}
      </div>
    )
  }

  function GoalsStep() {
    const options = [
      'Everyday Natural Look',
      'Professional Makeup',
      'Special Occasions',
      'Creative/Artistic',
      'Fix Problem Areas',
      'Build Confidence'
    ]
    
    const toggleGoal = (goal) => {
      const goals = formData.makeupGoals.includes(goal)
        ? formData.makeupGoals.filter(g => g !== goal)
        : [...formData.makeupGoals, goal]
      setFormData({ ...formData, makeupGoals: goals })
    }
    
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {options.map(option => (
          <button
            key={option}
            onClick={() => toggleGoal(option)}
            className={`p-4 rounded-lg border-2 transition-all text-left ${
              formData.makeupGoals.includes(option)
                ? 'border-primary bg-primary/10 text-primary'
                : 'border-gray-200 hover:border-gray-300'
            }`}
          >
            {option}
          </button>
        ))}
      </div>
    )
  }

  function ExperienceStep() {
    const options = [
      { value: 'absolute-beginner', label: 'Absolute Beginner', desc: 'Never worn makeup before' },
      { value: 'some-experience', label: 'Some Experience', desc: 'Tried a few times, need guidance' },
      { value: 'intermediate', label: 'Intermediate', desc: 'Know basics, want to improve' }
    ]
    
    return (
      <div className="space-y-4">
        {options.map(option => (
          <button
            key={option.value}
            onClick={() => setFormData({ ...formData, experience: option.value })}
            className={`w-full p-4 rounded-lg border-2 transition-all text-left ${
              formData.experience === option.value
                ? 'border-primary bg-primary/10'
                : 'border-gray-200 hover:border-gray-300'
            }`}
          >
            <div className="font-medium">{option.label}</div>
            <div className="text-sm text-text-secondary">{option.desc}</div>
          </button>
        ))}
      </div>
    )
  }

  const isStepValid = () => {
    switch (currentStep) {
      case 0: return formData.email.length > 0
      case 1: return formData.skinType.length > 0
      case 2: return formData.skinTone.length > 0
      case 3: return formData.makeupGoals.length > 0
      case 4: return formData.experience.length > 0
      default: return false
    }
  }

  const handleNext = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1)
    } else {
      // Complete onboarding
      updateUser({
        ...formData,
        onboardingCompleted: true,
        joinedAt: new Date().toISOString(),
        completedTutorials: [],
        purchasedKits: []
      })
      navigate('/tutorials')
    }
  }

  const handleBack = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1)
    }
  }

  return (
    <div className="min-h-screen bg-bg py-12">
      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Progress Bar */}
        <div className="mb-8">
          <div className="flex justify-between text-sm text-text-secondary mb-2">
            <span>Step {currentStep + 1} of {steps.length}</span>
            <span>{Math.round(((currentStep + 1) / steps.length) * 100)}% Complete</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div 
              className="bg-gradient-to-r from-primary to-accent h-2 rounded-full transition-all duration-300"
              style={{ width: `${((currentStep + 1) / steps.length) * 100}%` }}
            ></div>
          </div>
        </div>

        {/* Step Content */}
        <div className="card p-8 text-center">
          <h1 className="text-3xl font-bold text-text-primary mb-2">
            {steps[currentStep].title}
          </h1>
          <p className="text-text-secondary mb-8">
            {steps[currentStep].subtitle}
          </p>
          
          <div className="mb-8">
            {steps[currentStep].component}
          </div>

          {/* Navigation */}
          <div className="flex justify-between">
            <button
              onClick={handleBack}
              disabled={currentStep === 0}
              className={`flex items-center space-x-2 px-6 py-3 rounded-lg font-medium transition-all ${
                currentStep === 0
                  ? 'text-gray-400 cursor-not-allowed'
                  : 'text-text-secondary hover:text-primary'
              }`}
            >
              <ArrowLeft className="w-5 h-5" />
              <span>Back</span>
            </button>

            <button
              onClick={handleNext}
              disabled={!isStepValid()}
              className={`flex items-center space-x-2 px-6 py-3 rounded-lg font-medium transition-all ${
                isStepValid()
                  ? 'btn-primary'
                  : 'bg-gray-300 text-gray-500 cursor-not-allowed'
              }`}
            >
              <span>{currentStep === steps.length - 1 ? 'Complete' : 'Next'}</span>
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default OnboardingPage