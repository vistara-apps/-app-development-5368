import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { useApp } from '../context/AppContext'
import { ArrowRight, Play, Star, Users, BookOpen, Sparkles } from 'lucide-react'
import OnboardingModal from '../components/OnboardingModal'

const HomePage = () => {
  const { user, recommendations } = useApp()
  const [showOnboarding, setShowOnboarding] = useState(false)

  const features = [
    {
      icon: BookOpen,
      title: 'Interactive Tutorials',
      description: 'Learn with bite-sized video lessons and practice prompts',
    },
    {
      icon: Sparkles,
      title: 'AI Recommendations',
      description: 'Get personalized product suggestions based on your unique features',
    },
    {
      icon: Users,
      title: 'Beginner Community',
      description: 'Connect with fellow learners and share your progress',
    },
  ]

  const testimonials = [
    {
      name: 'Sarah M.',
      text: 'Finally learned foundation basics without overwhelming YouTube tutorials!',
      rating: 5,
    },
    {
      name: 'Jessica L.',
      text: 'The AI recommendations were spot-on for my skin tone.',
      rating: 5,
    },
    {
      name: 'Emily R.',
      text: 'Love the step-by-step approach. No more guessing!',
      rating: 5,
    },
  ]

  return (
    <div className="space-y-16">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-primary/5 via-accent/5 to-transparent">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div className="space-y-4">
                <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-text-primary leading-tight">
                  Learn The Your
                  <span className="block text-primary">Desires for Makeups</span>
                </h1>
                <p className="text-lg text-text-secondary max-w-lg">
                  Master makeup fundamentals with AI-powered guidance. Interactive tutorials, personalized recommendations, and curated kits for confident beginners.
                </p>
              </div>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <button
                  onClick={() => setShowOnboarding(true)}
                  className="btn-primary flex items-center justify-center space-x-2"
                >
                  <span>Get Started</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <Link to="/tutorials" className="btn-outline flex items-center justify-center space-x-2">
                  <Play className="w-4 h-4" />
                  <span>Watch Demo</span>
                </Link>
              </div>

              <div className="flex items-center space-x-6 text-sm text-text-secondary">
                <div className="flex items-center space-x-1">
                  <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                  <span>4.9/5 rating</span>
                </div>
                <div>10,000+ beginners learning</div>
              </div>
            </div>

            <div className="relative">
              <div className="relative mx-auto w-80 h-96 bg-gradient-to-br from-primary/20 to-accent/20 rounded-full flex items-center justify-center">
                <div className="bg-surface rounded-3xl shadow-2xl p-4 w-64 h-80">
                  <div className="space-y-4">
                    <div className="h-32 bg-gradient-to-br from-primary/10 to-accent/10 rounded-2xl flex items-center justify-center">
                      <img 
                        src="/api/placeholder/200/120" 
                        alt="Makeup tutorial preview"
                        className="rounded-xl w-full h-full object-cover"
                      />
                    </div>
                    <div className="space-y-2">
                      <h3 className="font-semibold text-text-primary">Foundation Basics</h3>
                      <p className="text-sm text-text-secondary">Learn the perfect application technique</p>
                    </div>
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span className="text-text-secondary">Progress</span>
                        <span className="text-primary">75%</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div className="bg-primary h-2 rounded-full w-3/4"></div>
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
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-4 mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-text-primary">
            Everything you need to start your makeup journey
          </h2>
          <p className="text-lg text-text-secondary max-w-2xl mx-auto">
            From basic techniques to advanced looks, we guide you every step of the way
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon
            return (
              <div key={index} className="card text-center space-y-4 hover:shadow-lg transition-shadow">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto">
                  <Icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-xl font-semibold text-text-primary">{feature.title}</h3>
                <p className="text-text-secondary">{feature.description}</p>
              </div>
            )
          })}
        </div>
      </section>

      {/* Recommendations Section */}
      {user && recommendations.length > 0 && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="card bg-gradient-to-r from-primary/5 to-accent/5">
            <div className="space-y-6">
              <div className="text-center space-y-2">
                <h2 className="text-2xl font-bold text-text-primary">
                  Recommended for You
                </h2>
                <p className="text-text-secondary">
                  Based on your skin tone and preferences
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {recommendations.map((product) => (
                  <div key={product.id} className="bg-surface rounded-lg p-4 space-y-4">
                    <img 
                      src={product.image} 
                      alt={product.name}
                      className="w-full h-32 object-cover rounded-lg"
                    />
                    <div className="space-y-2">
                      <h3 className="font-semibold text-text-primary">{product.name}</h3>
                      <p className="text-sm text-text-secondary">{product.brand}</p>
                      <p className="text-primary font-semibold">${product.price}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="text-center">
                <Link to="/products" className="btn-primary">
                  View All Products
                </Link>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Testimonials */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-4 mb-12">
          <h2 className="text-3xl font-bold text-text-primary">
            Loved by beginners everywhere
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div key={index} className="card space-y-4">
              <div className="flex space-x-1">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                ))}
              </div>
              <p className="text-text-primary italic">"{testimonial.text}"</p>
              <p className="font-semibold text-text-secondary">- {testimonial.name}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gradient-to-r from-primary to-accent">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="text-center space-y-6">
            <h2 className="text-3xl sm:text-4xl font-bold text-white">
              Ready to start your makeup journey?
            </h2>
            <p className="text-lg text-white/90 max-w-2xl mx-auto">
              Join thousands of beginners who've transformed their makeup skills with GlowUp AI
            </p>
            <button
              onClick={() => setShowOnboarding(true)}
              className="bg-white text-primary px-8 py-4 rounded-lg font-semibold hover:bg-gray-50 transition-colors"
            >
              Get Started Today
            </button>
          </div>
        </div>
      </section>

      {/* Onboarding Modal */}
      {showOnboarding && (
        <OnboardingModal onClose={() => setShowOnboarding(false)} />
      )}
    </div>
  )
}

export default HomePage