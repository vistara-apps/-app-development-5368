import React, { useState } from 'react'
import { useApp } from '../context/AppContext'
import { Search, Filter, Star, Heart, ShoppingCart } from 'lucide-react'

const ProductsPage = () => {
  const { recommendations } = useApp()
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [sortBy, setSortBy] = useState('recommended')

  const allProducts = [
    { id: 1, name: 'Dewy Foundation', brand: 'GlowPro', type: 'foundation', shade: 'Medium', price: 28, rating: 4.8, reviews: 234, image: '/api/placeholder/200/200', recommended: true },
    { id: 2, name: 'Neutral Eyeshadow Palette', brand: 'ColorCraft', type: 'eyeshadow', shade: 'Warm Browns', price: 35, rating: 4.9, reviews: 456, image: '/api/placeholder/200/200', recommended: true },
    { id: 3, name: 'Classic Red Lipstick', brand: 'LipLuxe', type: 'lipstick', shade: 'Cherry Red', price: 22, rating: 4.7, reviews: 189, image: '/api/placeholder/200/200', recommended: true },
    { id: 4, name: 'Volumizing Mascara', brand: 'LashMax', type: 'mascara', shade: 'Black', price: 18, rating: 4.6, reviews: 312, image: '/api/placeholder/200/200', recommended: false },
    { id: 5, name: 'Peachy Blush', brand: 'BlushBaby', type: 'blush', shade: 'Coral Pink', price: 16, rating: 4.8, reviews: 167, image: '/api/placeholder/200/200', recommended: true },
    { id: 6, name: 'Concealer Stick', brand: 'CoverIt', type: 'concealer', shade: 'Light', price: 14, rating: 4.5, reviews: 289, image: '/api/placeholder/200/200', recommended: false },
    { id: 7, name: 'Brow Gel', brand: 'BrowPro', type: 'brow', shade: 'Brown', price: 12, rating: 4.4, reviews: 156, image: '/api/placeholder/200/200', recommended: false },
    { id: 8, name: 'Setting Spray', brand: 'LastAll', type: 'setting', shade: 'Clear', price: 20, rating: 4.9, reviews: 378, image: '/api/placeholder/200/200', recommended: false },
    { id: 9, name: 'Highlighter Compact', brand: 'GlowUp', type: 'highlighter', shade: 'Champagne', price: 24, rating: 4.7, reviews: 203, image: '/api/placeholder/200/200', recommended: false },
    { id: 10, name: 'Lip Gloss', brand: 'ShineOn', type: 'lipgloss', shade: 'Clear Pink', price: 15, rating: 4.6, reviews: 145, image: '/api/placeholder/200/200', recommended: false },
    { id: 11, name: 'Contour Palette', brand: 'SculptFace', type: 'contour', shade: 'Multi', price: 32, rating: 4.5, reviews: 267, image: '/api/placeholder/200/200', recommended: false },
    { id: 12, name: 'Makeup Primer', brand: 'BaseQueen', type: 'primer', shade: 'Clear', price: 26, rating: 4.8, reviews: 324, image: '/api/placeholder/200/200', recommended: false },
  ]

  const categories = [
    { id: 'all', name: 'All Products' },
    { id: 'foundation', name: 'Foundation' },
    { id: 'eyeshadow', name: 'Eyeshadow' },
    { id: 'lipstick', name: 'Lipstick' },
    { id: 'mascara', name: 'Mascara' },
    { id: 'blush', name: 'Blush' },
    { id: 'concealer', name: 'Concealer' },
    { id: 'brow', name: 'Brow Products' },
    { id: 'highlighter', name: 'Highlighter' },
    { id: 'contour', name: 'Contour' },
  ]

  const sortOptions = [
    { id: 'recommended', name: 'Recommended for You' },
    { id: 'rating', name: 'Highest Rated' },
    { id: 'price-low', name: 'Price: Low to High' },
    { id: 'price-high', name: 'Price: High to Low' },
    { id: 'popular', name: 'Most Popular' },
  ]

  const filteredProducts = allProducts
    .filter(product => {
      const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           product.brand.toLowerCase().includes(searchTerm.toLowerCase())
      const matchesCategory = selectedCategory === 'all' || product.type === selectedCategory
      return matchesSearch && matchesCategory
    })
    .sort((a, b) => {
      switch (sortBy) {
        case 'recommended':
          return b.recommended - a.recommended
        case 'rating':
          return b.rating - a.rating
        case 'price-low':
          return a.price - b.price
        case 'price-high':
          return b.price - a.price
        case 'popular':
          return b.reviews - a.reviews
        default:
          return 0
      }
    })

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Header */}
      <div className="space-y-4 mb-8">
        <h1 className="text-4xl font-bold text-text-primary">
          Product Discovery
        </h1>
        <p className="text-lg text-text-secondary max-w-3xl">
          Discover makeup products tailored to your unique features. All recommendations are powered by AI analysis of your skin tone, type, and preferences.
        </p>
      </div>

      {/* Recommended Section */}
      {recommendations.length > 0 && (
        <div className="card bg-gradient-to-r from-primary/5 to-accent/5 mb-12">
          <div className="space-y-6">
            <div className="text-center space-y-2">
              <h2 className="text-2xl font-bold text-text-primary">
                Recommended Just for You
              </h2>
              <p className="text-text-secondary">
                Based on your skin profile and preferences
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {recommendations.map((product) => (
                <div key={product.id} className="bg-surface rounded-lg p-6 space-y-4 hover:shadow-lg transition-shadow">
                  <img 
                    src={product.image} 
                    alt={product.name}
                    className="w-full h-40 object-cover rounded-lg"
                  />
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-xs bg-primary/10 text-primary px-2 py-1 rounded-full font-medium">
                        AI Recommended
                      </span>
                      <button className="p-1 hover:bg-gray-100 rounded">
                        <Heart className="w-4 h-4 text-text-secondary" />
                      </button>
                    </div>
                    <h3 className="font-semibold text-text-primary">{product.name}</h3>
                    <p className="text-sm text-text-secondary">{product.brand}</p>
                    <div className="flex items-center space-x-2">
                      <div className="flex items-center space-x-1">
                        <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                        <span className="text-sm font-medium">{product.rating || 4.8}</span>
                      </div>
                      <span className="text-text-primary font-semibold">${product.price}</span>
                    </div>
                    <button className="w-full btn-primary">
                      Try Virtual
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Filters and Search */}
      <div className="flex flex-col lg:flex-row gap-6 mb-8">
        {/* Search */}
        <div className="flex-1">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-text-secondary w-5 h-5" />
            <input
              type="text"
              placeholder="Search products or brands..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
            />
          </div>
        </div>

        {/* Category Filter */}
        <div className="flex-shrink-0">
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="w-full lg:w-48 px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
          >
            {categories.map((category) => (
              <option key={category.id} value={category.id}>
                {category.name}
              </option>
            ))}
          </select>
        </div>

        {/* Sort */}
        <div className="flex-shrink-0">
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="w-full lg:w-48 px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
          >
            {sortOptions.map((option) => (
              <option key={option.id} value={option.id}>
                {option.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Results Count */}
      <div className="mb-6">
        <p className="text-text-secondary">
          Showing {filteredProducts.length} products
          {selectedCategory !== 'all' && ` in ${categories.find(c => c.id === selectedCategory)?.name}`}
          {searchTerm && ` matching "${searchTerm}"`}
        </p>
      </div>

      {/* Products Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {filteredProducts.map((product) => (
          <div key={product.id} className="card group hover:shadow-lg transition-all duration-200">
            <div className="space-y-4">
              {/* Product Image */}
              <div className="relative">
                <img 
                  src={product.image} 
                  alt={product.name}
                  className="w-full h-48 object-cover rounded-lg"
                />
                <div className="absolute top-2 left-2 flex flex-col space-y-1">
                  {product.recommended && (
                    <span className="text-xs bg-primary text-white px-2 py-1 rounded-full font-medium">
                      Recommended
                    </span>
                  )}
                </div>
                <button className="absolute top-2 right-2 p-2 bg-white/80 hover:bg-white rounded-full shadow-sm transition-colors">
                  <Heart className="w-4 h-4 text-text-secondary" />
                </button>
                
                {/* Hover overlay */}
                <div className="absolute inset-0 bg-black/20 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <button className="btn-primary">
                    Try Virtual
                  </button>
                </div>
              </div>

              {/* Product Info */}
              <div className="space-y-2">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <h3 className="font-semibold text-text-primary group-hover:text-primary transition-colors">
                      {product.name}
                    </h3>
                    <p className="text-sm text-text-secondary">{product.brand}</p>
                    <p className="text-xs text-text-secondary">{product.shade}</p>
                  </div>
                </div>

                {/* Rating and Reviews */}
                <div className="flex items-center space-x-2">
                  <div className="flex items-center space-x-1">
                    <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                    <span className="text-sm font-medium">{product.rating}</span>
                  </div>
                  <span className="text-xs text-text-secondary">({product.reviews} reviews)</span>
                </div>

                {/* Price and Actions */}
                <div className="flex items-center justify-between pt-2">
                  <span className="text-lg font-semibold text-text-primary">${product.price}</span>
                  <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
                    <ShoppingCart className="w-5 h-5 text-text-secondary" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* No Results */}
      {filteredProducts.length === 0 && (
        <div className="text-center py-16">
          <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <Search className="w-8 h-8 text-text-secondary" />
          </div>
          <h3 className="text-lg font-semibold text-text-primary mb-2">No products found</h3>
          <p className="text-text-secondary">Try adjusting your search or filters</p>
        </div>
      )}

      {/* Call to Action */}
      <div className="card bg-gradient-to-r from-primary/5 to-accent/5 mt-16 text-center">
        <div className="space-y-4">
          <h2 className="text-2xl font-bold text-text-primary">
            Can't find what you're looking for?
          </h2>
          <p className="text-text-secondary max-w-2xl mx-auto">
            Get personalized product recommendations based on your unique features and preferences with our AI-powered analysis.
          </p>
          <button className="btn-primary">
            Get AI Recommendations
          </button>
        </div>
      </div>
    </div>
  )
}

export default ProductsPage