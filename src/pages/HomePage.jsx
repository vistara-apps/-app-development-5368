import React from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Play, Star, Users, Award } from 'lucide-react'
import { useUser } from '../context/UserContext'

const HomePage = () => {
  const { isOnboarded } = useUser()

  const features = [
    {
      icon: Play,
      title: 'Interactive Tutorials',
      description: 'Step-by-step video lessons with practice prompts and quizzes'
    },
    {
      icon: Star,
      title: 'AI Recommendations',
      description: 'Personalized product suggestions based on your unique features'
    },
    {
      icon: Award,
      title: 'Curated Kits',
      description: 'Beginner-friendly starter sets with everything you need'
    },
    {
      icon: Users,
      title: 'Community Support',
      description: 'Connect with fellow beginners and share your progress'
    }
  ]

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary/10 via-accent/5 to-bg py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="text-center lg:text-left">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-text-primary mb-6">
                Learn The Your 
                <span className="block text-primary">Design for Makeups</span>
              </h1>
              <p className="text-lg sm:text-xl text-text-secondary mb-8 max-w-2xl">
                AI-powered makeup tutorials and personalized recommendations. 
                Learn beginner-friendly techniques to achieve a flawless 
                makeup look without the guesswork.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <Link 
                  to={isOnboarded ? "/tutorials" : "/onboarding"}
                  className="btn-primary inline-flex items-center justify-center space-x-2"
                >
                  <span>Get Started</span>
                  <ArrowRight className="w-5 h-5" />
                </Link>
                <Link 
                  to="/tutorials"
                  className="btn-secondary inline-flex items-center justify-center space-x-2"
                >
                  <Play className="w-5 h-5" />
                  <span>Watch Demo</span>
                </Link>
              </div>
            </div>
            
            {/* Phone Mockup */}
            <div className="flex justify-center lg:justify-end">
              <div className="relative">
                <div className="w-80 h-96 bg-gradient-to-br from-primary to-accent rounded-3xl p-1 shadow-2xl transform rotate-3 hover:rotate-0 transition-transform duration-300">
                  <div className="w-full h-full bg-surface rounded-3xl overflow-hidden">
                    <div className="p-6">
                      <div className="text-center mb-4">
                        <h3 className="font-semibold text-text-primary">Makeup</h3>
                      </div>
                      <div className="space-y-4">
                        <div className="flex items-center space-x-3">
                          <div className="w-12 h-12 bg-gradient-to-br from-primary to-accent rounded-lg"></div>
                          <div>
                            <p className="font-medium text-sm">Foundation Basics</p>
                            <p className="text-xs text-text-secondary">8 min lesson</p>
                          </div>
                        </div>
                        <div className="flex items-center space-x-3">
                          <div className="w-12 h-12 bg-gradient-to-br from-accent to-primary rounded-lg"></div>
                          <div>
                            <p className="font-medium text-sm">Eyeshadow Blending</p>
                            <p className="text-xs text-text-secondary">12 min lesson</p>
                          </div>
                        </div>
                        <div className="bg-primary/10 rounded-lg p-3 mt-6">
                          <p className="text-sm font-medium text-primary">Your Progress</p>
                          <div className="mt-2 bg-surface rounded-full h-2">
                            <div className="bg-gradient-to-r from-primary to-accent h-full rounded-full w-3/4"></div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-text-primary mb-4">
              Everything You Need to Master Makeup
            </h2>
            <p className="text-lg text-text-secondary max-w-2xl mx-auto">
              From interactive tutorials to AI-powered recommendations, 
              we provide all the tools for your makeup learning journey.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => {
              const Icon = feature.icon
              return (
                <div key={index} className="card p-6 text-center group hover:scale-105 transition-transform">
                  <div className="w-12 h-12 bg-gradient-to-br from-primary to-accent rounded-lg flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-lg font-semibold text-text-primary mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-text-secondary text-sm">
                    {feature.description}
                  </p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gradient-to-br from-primary to-accent py-16 lg:py-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            Ready to Start Your Makeup Journey?
          </h2>
          <p className="text-xl text-white/90 mb-8">
            Join thousands of beginners who have transformed their makeup skills with GlowUp AI
          </p>
          <Link 
            to={isOnboarded ? "/tutorials" : "/onboarding"}
            className="inline-flex items-center space-x-2 bg-surface text-primary px-8 py-4 rounded-lg font-semibold text-lg hover:bg-white hover:scale-105 transition-all"
          >
            <span>Start Learning Today</span>
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </section>
    </div>
  )
}

export default HomePage