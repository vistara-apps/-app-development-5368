import React from 'react'
import { ShoppingCart, Star, Package } from 'lucide-react'
import { kits, products } from '../data/mockData'

const KitsPage = () => {
  return (
    <div className="min-h-screen py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-text-primary mb-4">
            Curated Beginner Kits
          </h1>
          <p className="text-lg text-text-secondary max-w-2xl mx-auto">
            Complete makeup sets designed for beginners. Each kit contains 
            carefully selected products that work together perfectly.
          </p>
        </div>

        {/* Featured Kit */}
        <div className="card p-8 mb-12 bg-gradient-to-r from-primary/10 to-accent/10">
          <div className="grid lg:grid-cols-2 gap-8 items-center">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <span className="bg-primary text-white text-xs font-bold px-2 py-1 rounded">
                  BESTSELLER
                </span>
                <span className="bg-green-100 text-green-800 text-xs font-bold px-2 py-1 rounded">
                  25% OFF
                </span>
              </div>
              <h2 className="text-3xl font-bold text-text-primary mb-4">
                Complete Beginner Kit
              </h2>
              <p className="text-text-secondary mb-6">
                Perfect for those just starting their makeup journey. This kit includes 
                foundation, eyeshadow palette, and lipstick - everything you need to 
                create beautiful, natural looks.
              </p>
              <div className="flex items-center space-x-4 mb-6">
                <div className="text-3xl font-bold text-primary">$89.99</div>
                <div className="text-xl text-text-secondary line-through">$120.00</div>
                <div className="bg-green-100 text-green-800 text-sm font-bold px-2 py-1 rounded">
                  Save $30
                </div>
              </div>
              <button className="btn-primary flex items-center space-x-2">
                <ShoppingCart className="w-5 h-5" />
                <span>Add to Cart</span>
              </button>
            </div>
            <div>
              <img 
                src="https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=500&h=400&fit=crop"
                alt="Complete Beginner Kit"
                className="w-full h-80 object-cover rounded-lg shadow-lg"
              />
            </div>
          </div>
        </div>

        {/* All Kits */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {kits.map(kit => (
            <KitCard key={kit.id} kit={kit} />
          ))}
        </div>

        {/* Benefits Section */}
        <div className="mt-16 text-center">
          <h2 className="text-3xl font-bold text-text-primary mb-8">
            Why Choose Our Kits?
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-br from-primary to-accent rounded-full flex items-center justify-center mx-auto mb-4">
                <Package className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-text-primary mb-2">
                Curated Selection
              </h3>
              <p className="text-text-secondary">
                Each product is hand-picked by makeup experts specifically for beginners
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-br from-primary to-accent rounded-full flex items-center justify-center mx-auto mb-4">
                <Star className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-text-primary mb-2">
                Quality Guaranteed
              </h3>
              <p className="text-text-secondary">
                Only high-quality, beginner-friendly products that are easy to use
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-br from-primary to-accent rounded-full flex items-center justify-center mx-auto mb-4">
                <ShoppingCart className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-text-primary mb-2">
                Better Value
              </h3>
              <p className="text-text-secondary">
                Save money by buying complete sets instead of individual products
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

const KitCard = ({ kit }) => {
  const kitProducts = products.filter(product => 
    kit.products.includes(product.id)
  )

  return (
    <div className="card p-6">
      <div className="relative mb-4">
        <img 
          src={kit.imageUrl} 
          alt={kit.name}
          className="w-full h-48 object-cover rounded-lg"
        />
        {kit.bestseller && (
          <div className="absolute top-3 left-3 bg-primary text-white text-xs font-bold px-2 py-1 rounded">
            BESTSELLER
          </div>
        )}
        <div className="absolute top-3 right-3 bg-green-500 text-white text-xs font-bold px-2 py-1 rounded">
          {Math.round(((kit.originalPrice - kit.price) / kit.originalPrice) * 100)}% OFF
        </div>
      </div>
      
      <div className="space-y-4">
        <div>
          <h3 className="text-xl font-semibold text-text-primary mb-2">
            {kit.name}
          </h3>
          <p className="text-text-secondary text-sm">
            {kit.description}
          </p>
        </div>
        
        <div>
          <h4 className="font-medium text-text-primary mb-2">Includes:</h4>
          <div className="space-y-1">
            {kitProducts.map(product => (
              <div key={product.id} className="flex items-center space-x-2 text-sm text-text-secondary">
                <div className="w-2 h-2 bg-primary rounded-full"></div>
                <span>{product.name}</span>
              </div>
            ))}
          </div>
        </div>
        
        <div className="flex items-center justify-between">
          <div>
            <div className="text-2xl font-bold text-primary">
              ${kit.price.toFixed(2)}
            </div>
            <div className="text-sm text-text-secondary line-through">
              ${kit.originalPrice.toFixed(2)}
            </div>
          </div>
          <div className="text-right">
            <div className="text-sm text-green-600 font-medium">
              Save ${(kit.originalPrice - kit.price).toFixed(2)}
            </div>
          </div>
        </div>
        
        <button className="w-full btn-primary flex items-center justify-center space-x-2">
          <ShoppingCart className="w-5 h-5" />
          <span>Add to Cart</span>
        </button>
      </div>
    </div>
  )
}

export default KitsPage