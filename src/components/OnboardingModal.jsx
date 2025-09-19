import React, { useState } from 'react'
import { X } from 'lucide-react'
import { useApp } from '../context/AppContext'

const OnboardingModal = ({ onClose }) => {
  const { updateUserProfile } = useApp()
  const [step, setStep] = useState(1)
  const [formData, setFormData] = useState({
    email: '',
    skinType: '',
    skinTone: '',
    makeupGoals: [],
  })

  const skinTypes = ['Oily', 'Dry', 'Combination', 'Sensitive', 'Normal']
  const skinTones = ['Fair', 'Light', 'Medium', 'Tan', 'Deep']
  const goals = ['Everyday Natural Look', 'Professional/Work Makeup', 'Special Occasions', 'Creative/Artistic', 'Skincare & Base']

  const handleSubmit = (e) => {
    e.preventDefault()
    if (step < 3) {
      setStep(step + 1)
    } else {
      updateUserProfile({
        userId: Date.now(),
        ...formData,
        completedTutorials: [],
        purchasedKits: [],
      })
      onClose()
    }
  }

  const handleGoalToggle = (goal) => {
    setFormData(prev => ({
      ...prev,
      makeupGoals: prev.makeupGoals.includes(goal)
        ? prev.makeupGoals.filter(g => g !== goal)
        : [...prev.makeupGoals, goal]
    }))
  }

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-surface rounded-lg w-full max-w-md">
        <div className="flex justify-between items-center p-6 border-b border-gray-100">
          <h2 className="text-xl font-semibold text-text-primary">
            Welcome to GlowUp AI
          </h2>
          <button
            onClick={onClose}
            className="p-1 hover:bg-gray-100 rounded"
          >
            <X className="w-5 h-5 text-text-secondary" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6">
          {step === 1 && (
            <div className="space-y-4">
              <div>
                <h3 className="text-lg font-medium text-text-primary mb-2">
                  Let's get started!
                </h3>
                <p className="text-text-secondary mb-4">
                  What's your email address?
                </p>
              </div>
              <input
                type="email"
                placeholder="your@email.com"
                value={formData.email}
                onChange={(e) => setFormData(prev => ({ ...prev, email: e.target.value }))}
                className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
                required
              />
            </div>
          )}

          {step === 2 && (
            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-medium text-text-primary mb-2">
                  Tell us about your skin
                </h3>
                <p className="text-text-secondary mb-4">
                  This helps us recommend the right products for you.
                </p>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-text-primary mb-3">
                  Skin Type
                </label>
                <div className="grid grid-cols-2 gap-2">
                  {skinTypes.map((type) => (
                    <button
                      key={type}
                      type="button"
                      onClick={() => setFormData(prev => ({ ...prev, skinType: type }))}
                      className={`p-3 rounded-lg border-2 text-sm font-medium transition-colors ${
                        formData.skinType === type
                          ? 'border-primary bg-primary/10 text-primary'
                          : 'border-gray-200 text-text-secondary hover:bg-gray-50'
                      }`}
                    >
                      {type}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-text-primary mb-3">
                  Skin Tone
                </label>
                <div className="grid grid-cols-2 gap-2">
                  {skinTones.map((tone) => (
                    <button
                      key={tone}
                      type="button"
                      onClick={() => setFormData(prev => ({ ...prev, skinTone: tone }))}
                      className={`p-3 rounded-lg border-2 text-sm font-medium transition-colors ${
                        formData.skinTone === tone
                          ? 'border-primary bg-primary/10 text-primary'
                          : 'border-gray-200 text-text-secondary hover:bg-gray-50'
                      }`}
                    >
                      {tone}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-4">
              <div>
                <h3 className="text-lg font-medium text-text-primary mb-2">
                  What are your makeup goals?
                </h3>
                <p className="text-text-secondary mb-4">
                  Select all that apply. We'll customize your learning path.
                </p>
              </div>
              
              <div className="space-y-2">
                {goals.map((goal) => (
                  <button
                    key={goal}
                    type="button"
                    onClick={() => handleGoalToggle(goal)}
                    className={`w-full p-3 rounded-lg border-2 text-sm font-medium text-left transition-colors ${
                      formData.makeupGoals.includes(goal)
                        ? 'border-primary bg-primary/10 text-primary'
                        : 'border-gray-200 text-text-secondary hover:bg-gray-50'
                    }`}
                  >
                    {goal}
                  </button>
                ))}
              </div>
            </div>
          )}

          <div className="flex justify-between items-center mt-8">
            <div className="flex space-x-2">
              {[1, 2, 3].map((num) => (
                <div
                  key={num}
                  className={`w-2 h-2 rounded-full ${
                    num <= step ? 'bg-primary' : 'bg-gray-200'
                  }`}
                />
              ))}
            </div>
            
            <button
              type="submit"
              disabled={
                (step === 1 && !formData.email) ||
                (step === 2 && (!formData.skinType || !formData.skinTone)) ||
                (step === 3 && formData.makeupGoals.length === 0)
              }
              className="btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {step < 3 ? 'Next' : 'Get Started'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default OnboardingModal