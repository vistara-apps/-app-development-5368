import React, { useState } from 'react'
import { ShoppingCart, Star, Check, Package } from 'lucide-react'

const KitsPage = () => {
  const [selectedKit, setSelectedKit] = useState(null)

  const kits = [
    {
      id: 1,
      name: 'Complete Beginner Kit',
      description: 'Everything you need to start your makeup journey',
      price: 89,
      originalPrice: 120,
      savings: 31,
      difficulty: 'Beginner',
      image: '/api/placeholder/400/300',
      rating: 4.9,
      reviews: 234,
      products: [
        { name: 'Dewy Foundation', brand: 'GlowPro', value: 28 },
        { name: 'Neutral Eyeshadow Palette', brand: 'ColorCraft', value: 35 },
        { name: 'Volumizing Mascara', brand: 'LashMax', value: 18 },
        { name: 'Peachy Blush', brand: 'BlushBaby', value: 16 },
        { name: 'Classic Nude Lipstick', brand: 'LipLuxe', value: 22 },
        { name: 'Makeup Brush Set', brand: 'BrushPro', value: 25 }
      ],
      includes: [
        'Step-by-step tutorial access',
        'Beginner-friendly product selection',
        'Application tools included',
        '30-day money-back guarantee'
      ],
      bestFor: ['First-time makeup users', 'Natural everyday looks', 'Basic technique learning']
    },
    {
      id: 2,
      name: 'Everyday Essentials',
      description: 'Perfect for daily wear and professional looks',
      price: 65,
      originalPrice: 85,
      savings: 20,
      difficulty: 'Beginner',
      image: '/api/placeholder/400/300',
      rating: 4.8,
      reviews: 189,
      products: [
        { name: 'Light Coverage Foundation', brand: 'NaturalGlow', value: 24 },
        { name: 'Basic Eyeshadow Duo', brand: 'SimpleBeauty', value: 18 },
        { name: 'Brown Mascara', brand: 'SoftLash', value: 15 },
        { name: 'Subtle Pink Blush', brand: 'RoseTint', value: 14 },
        { name: 'Tinted Lip Balm', brand: 'LipCare', value: 12 }
      ],
      includes: [
        'Work-appropriate shades',
        'Quick 5-minute routine guide',
        'Travel-friendly sizes',
        'Suitable for sensitive skin'
      ],
      bestFor: ['Working professionals', 'Minimal makeup looks', 'Sensitive skin types']
    },
    {
      id: 3,
      name: 'Glamour Night Out',
      description: 'Create stunning evening and special occasion looks',
      price: 125,
      originalPrice: 160,
      savings: 35,
      difficulty: 'Intermediate',
      image: '/api/placeholder/400/300',
      rating: 4.7,
      reviews: 156,
      products: [
        { name: 'Full Coverage Foundation', brand: 'GlamBase', value: 32 },
        { name: 'Smokey Eye Palette', brand: 'DramaQueen', value: 45 },
        { name: 'Waterproof Mascara', brand: 'StayPut', value: 22 },
        { name: 'Contour & Highlight Duo', brand: 'SculptFace', value: 28 },
        { name: 'Bold Red Lipstick', brand: 'PowerLip', value: 25 },
        { name: 'Setting Spray', brand: 'LockIt', value: 18 }
      ],
      includes: [
        'Advanced technique tutorials',
        'Long-wearing formulas',
        'Professional-grade tools',
        'Evening look inspirations'
      ],
      bestFor: ['Special occasions', 'Date nights', 'Confidence building']
    },
    {
      id: 4,
      name: 'Skin-First Starter',
      description: 'Focus on enhancing your natural beauty',
      price: 55,
      originalPrice: 70,
      savings: 15,
      difficulty: 'Beginner',
      image: '/api/placeholder/400/300',
      rating: 4.9,
      reviews: 298,
      products: [
        { name: 'Tinted Moisturizer', brand: 'SkinFirst', value: 26 },
        { name: 'Cream Blush', brand: 'NaturalFlush', value: 16 },
        { name: 'Clear Brow Gel', brand: 'BrowBoost', value: 12 },
        { name: 'Lip Tint', brand: 'JustAKiss', value: 14 }
      ],
      includes: [
        'Skincare-makeup hybrid products',
        'No-makeup makeup tutorials',
        'Skin-enhancing techniques',
        'Buildable coverage options'
      ],
      bestFor: ['Natural beauty lovers', 'Minimalists', 'Skin-conscious users']
    }
  ]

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
          Curated Makeup Kits
        </h1>
        <p className="text-lg text-text-secondary max-w-3xl">
          Skip the guesswork with our expertly curated makeup kits. Each kit contains hand-picked products perfect for your skill level, complete with tutorials to guide you through every step.
        </p>
      </div>

      {/* Benefits Banner */}
      <div className="card bg-gradient-to-r from-primary/5 to-accent/5 mb-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="text-center space-y-2">
            <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto">
              <Package className="w-6 h-6 text-primary" />
            </div>
            <h3 className="font-semibold text-text-primary">Expert Curated</h3>
            <p className="text-sm text-text-secondary">Hand-picked by professional makeup artists</p>
          </div>
          <div className="text-center space-y-2">
            <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto">
              <Star className="w-6 h-6 text-primary" />
            </div>
            <h3 className="font-semibold text-text-primary">Better Value</h3>
            <p className="text-sm text-text-secondary">Save 20-30% compared to buying individually</p>
          </div>
          <div className="text-center space-y-2">
            <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto">
              <Check className="w-6 h-6 text-primary" />
            </div>
            <h3 className="font-semibold text-text-primary">Complete Solution</h3>
            <p className="text-sm text-text-secondary">Everything you need in one package</p>
          </div>
        </div>
      </div>

      {/* Kits Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {kits.map((kit) => (
          <div key={kit.id} className="card group hover:shadow-xl transition-all duration-300">
            <div className="space-y-6">
              {/* Kit Image */}
              <div className="relative">
                <img 
                  src={kit.image} 
                  alt={kit.name}
                  className="w-full h-64 object-cover rounded-lg"
                />
                <div className="absolute top-4 left-4">
                  <span className={`px-3 py-1 rounded-full text-sm font-medium ${getDifficultyColor(kit.difficulty)}`}>
                    {kit.difficulty}
                  </span>
                </div>
                <div className="absolute top-4 right-4 bg-red-500 text-white px-3 py-1 rounded-full text-sm font-bold">
                  Save ${kit.savings}
                </div>
              </div>

              {/* Kit Info */}
              <div className="space-y-4">
                <div>
                  <h2 className="text-2xl font-bold text-text-primary group-hover:text-primary transition-colors">
                    {kit.name}
                  </h2>
                  <p className="text-text-secondary mt-1">{kit.description}</p>
                </div>

                {/* Rating and Reviews */}
                <div className="flex items-center space-x-4">
                  <div className="flex items-center space-x-1">
                    <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                    <span className="font-medium">{kit.rating}</span>
                  </div>
                  <span className="text-text-secondary">({kit.reviews} reviews)</span>
                </div>

                {/* Pricing */}
                <div className="flex items-center space-x-4">
                  <span className="text-3xl font-bold text-text-primary">${kit.price}</span>
                  <span className="text-lg text-text-secondary line-through">${kit.originalPrice}</span>
                  <span className="text-green-600 font-semibold">Save ${kit.savings}</span>
                </div>

                {/* What's Included Preview */}
                <div className="space-y-2">
                  <h4 className="font-semibold text-text-primary">What's Included:</h4>
                  <div className="grid grid-cols-1 gap-1">
                    {kit.products.slice(0, 3).map((product, index) => (
                      <div key={index} className="flex justify-between text-sm">
                        <span className="text-text-secondary">{product.name}</span>
                        <span className="text-text-secondary">${product.value}</span>
                      </div>
                    ))}
                    {kit.products.length > 3 && (
                      <button
                        onClick={() => setSelectedKit(selectedKit === kit.id ? null : kit.id)}
                        className="text-primary text-sm hover:underline text-left"
                      >
                        {selectedKit === kit.id ? 'Show less' : `+${kit.products.length - 3} more items`}
                      </button>
                    )}
                  </div>
                </div>

                {/* Expanded Product List */}
                {selectedKit === kit.id && (
                  <div className="space-y-2 border-t border-gray-100 pt-4 animate-fade-in">
                    <h4 className="font-semibold text-text-primary">Complete Product List:</h4>
                    <div className="grid grid-cols-1 gap-2">
                      {kit.products.map((product, index) => (
                        <div key={index} className="flex justify-between items-center text-sm p-2 bg-gray-50 rounded">
                          <div>
                            <span className="font-medium text-text-primary">{product.name}</span>
                            <span className="text-text-secondary ml-2">by {product.brand}</span>
                          </div>
                          <span className="text-text-secondary">${product.value}</span>
                        </div>
                      ))}
                    </div>
                    
                    <div className="mt-4 space-y-3">
                      <div>
                        <h5 className="font-medium text-text-primary mb-2">Kit Includes:</h5>
                        <ul className="space-y-1">
                          {kit.includes.map((item, index) => (
                            <li key={index} className="flex items-start space-x-2 text-sm text-text-secondary">
                              <Check className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                      
                      <div>
                        <h5 className="font-medium text-text-primary mb-2">Best For:</h5>
                        <div className="flex flex-wrap gap-2">
                          {kit.bestFor.map((use, index) => (
                            <span key={index} className="text-xs bg-primary/10 text-primary px-2 py-1 rounded-full">
                              {use}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* Actions */}
                <div className="flex space-x-3 pt-4">
                  <button className="flex-1 btn-primary flex items-center justify-center space-x-2">
                    <ShoppingCart className="w-5 h-5" />
                    <span>Add to Cart</span>
                  </button>
                  <button
                    onClick={() => setSelectedKit(selectedKit === kit.id ? null : kit.id)}
                    className="btn-outline"
                  >
                    {selectedKit === kit.id ? 'Less Info' : 'Full Details'}
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Custom Kit CTA */}
      <div className="card bg-gradient-to-r from-primary/5 to-accent/5 mt-16 text-center">
        <div className="space-y-6">
          <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto">
            <Package className="w-8 h-8 text-primary" />
          </div>
          <div className="space-y-2">
            <h2 className="text-2xl font-bold text-text-primary">
              Need a Custom Kit?
            </h2>
            <p className="text-text-secondary max-w-2xl mx-auto">
              Let our AI analyze your specific needs and create a personalized makeup kit just for you. Based on your skin tone, type, and goals.
            </p>
          </div>
          <button className="btn-primary">
            Create Custom Kit
          </button>
        </div>
      </div>

      {/* FAQ Section */}
      <div className="mt-16 space-y-8">
        <h2 className="text-2xl font-bold text-text-primary text-center">
          Frequently Asked Questions
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-4">
            <h3 className="font-semibold text-text-primary">Can I return products if they don't work for me?</h3>
            <p className="text-text-secondary">Yes! All kits come with a 30-day money-back guarantee. If any product doesn't work for your skin, we'll provide a full refund or exchange.</p>
          </div>
          
          <div className="space-y-4">
            <h3 className="font-semibold text-text-primary">Are the tutorials included free?</h3>
            <p className="text-text-secondary">Absolutely! Every kit comes with access to specific tutorials designed for the products in your kit, plus general technique guides.</p>
          </div>
          
          <div className="space-y-4">
            <h3 className="font-semibold text-text-primary">How do I know which kit is right for me?</h3>
            <p className="text-text-secondary">Our AI recommendation engine can suggest the perfect kit based on your skin profile and goals. You can also chat with our beauty experts for personalized advice.</p>
          </div>
          
          <div className="space-y-4">
            <h3 className="font-semibold text-text-primary">Can I buy individual products from the kits?</h3>
            <p className="text-text-secondary">Yes! All products are available individually in our Products section, though you'll save more by purchasing the complete kit.</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default KitsPage