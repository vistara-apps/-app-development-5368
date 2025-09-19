import React, { useState, useRef, useEffect } from 'react'
import { Camera, Star, ShoppingCart, Eye, CameraOff } from 'lucide-react'
import { products, generateRecommendations } from '../data/mockData'
import { useUser } from '../context/UserContext'

const ProductsPage = () => {
  const { user } = useUser()
  const [selectedProduct, setSelectedProduct] = useState(null)
  const [selectedShade, setSelectedShade] = useState(null)
  const [isTryOnActive, setIsTryOnActive] = useState(false)
  const [hasCamera, setHasCamera] = useState(false)
  const videoRef = useRef(null)
  const streamRef = useRef(null)
  
  const recommendations = user ? generateRecommendations(user) : products.slice(0, 3)

  useEffect(() => {
    return () => {
      // Cleanup camera stream on unmount
      if (streamRef.current) {
        streamRef.current.getTracks().forEach(track => track.stop())
      }
    }
  }, [])

  const startCamera = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ 
        video: { width: 640, height: 480 } 
      })
      streamRef.current = stream
      if (videoRef.current) {
        videoRef.current.srcObject = stream
      }
      setHasCamera(true)
      setIsTryOnActive(true)
    } catch (error) {
      console.error('Error accessing camera:', error)
      alert('Unable to access camera. Please check permissions.')
    }
  }

  const stopCamera = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach(track => track.stop())
      streamRef.current = null
    }
    setIsTryOnActive(false)
    setHasCamera(false)
    setSelectedProduct(null)
    setSelectedShade(null)
  }

  const handleTryOn = (product, shade) => {
    setSelectedProduct(product)
    setSelectedShade(shade)
    if (!isTryOnActive) {
      startCamera()
    }
  }

  return (
    <div className="min-h-screen py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-text-primary mb-4">
            Product Recommendations
          </h1>
          <p className="text-lg text-text-secondary max-w-2xl mx-auto">
            Discover makeup products perfect for your skin type and goals. 
            Try them virtually before you buy!
          </p>
        </div>

        {/* AI Recommendations */}
        {user && (
          <div className="card p-6 mb-8 bg-gradient-to-r from-primary/10 to-accent/10">
            <h2 className="text-xl font-semibold text-text-primary mb-4">
              🤖 AI Recommendations for You
            </h2>
            <div className="grid md:grid-cols-3 gap-4">
              {recommendations.map(product => (
                <div key={product.id} className="bg-surface rounded-lg p-4">
                  <img 
                    src={product.imageUrl} 
                    alt={product.name}
                    className="w-full h-32 object-cover rounded-lg mb-3"
                  />
                  <h3 className="font-medium text-text-primary text-sm mb-1">
                    {product.name}
                  </h3>
                  <p className="text-xs text-text-secondary mb-2">
                    {product.reasoning}
                  </p>
                  <p className="text-sm font-semibold text-primary">
                    ${product.price.toFixed(2)}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Virtual Try-On */}
          <div className="lg:col-span-1">
            <div className="card p-6 sticky top-8">
              <h3 className="text-lg font-semibold text-text-primary mb-4">
                Virtual Try-On
              </h3>
              
              <div className="aspect-square bg-gray-100 rounded-lg overflow-hidden mb-4">
                {isTryOnActive ? (
                  <div className="relative w-full h-full">
                    <video
                      ref={videoRef}
                      autoPlay
                      playsInline
                      muted
                      className="w-full h-full object-cover"
                    />
                    {selectedProduct && selectedShade && (
                      <div className="absolute inset-0 bg-primary/20 flex items-center justify-center">
                        <div className="text-center text-white">
                          <p className="font-medium">{selectedProduct.name}</p>
                          <p className="text-sm">{selectedShade}</p>
                        </div>
                      </div>
                    )}
                  </div>
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center text-gray-500">
                    <Camera className="w-12 h-12 mb-2" />
                    <p className="text-sm text-center">
                      Start virtual try-on to see how products look on you
                    </p>
                  </div>
                )}
              </div>
              
              <div className="space-y-2">
                {!isTryOnActive ? (
                  <button
                    onClick={startCamera}
                    className="w-full btn-primary flex items-center justify-center space-x-2"
                  >
                    <Camera className="w-5 h-5" />
                    <span>Start Try-On</span>
                  </button>
                ) : (
                  <button
                    onClick={stopCamera}
                    className="w-full btn-secondary flex items-center justify-center space-x-2"
                  >
                    <CameraOff className="w-5 h-5" />
                    <span>Stop Try-On</span>
                  </button>
                )}
                
                {selectedProduct && (
                  <div className="text-center p-3 bg-primary/10 rounded-lg">
                    <p className="text-sm font-medium text-primary">
                      Trying: {selectedProduct.name}
                    </p>
                    <p className="text-xs text-text-secondary">
                      Shade: {selectedShade}
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Product Grid */}
          <div className="lg:col-span-2">
            <div className="grid md:grid-cols-2 gap-6">
              {products.map(product => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onTryOn={handleTryOn}
                  isTryOnActive={isTryOnActive}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

const ProductCard = ({ product, onTryOn, isTryOnActive }) => {
  const [selectedShade, setSelectedShade] = useState(product.shades[0])

  return (
    <div className="card p-6">
      <img 
        src={product.imageUrl} 
        alt={product.name}
        className="w-full h-48 object-cover rounded-lg mb-4"
      />
      
      <div className="space-y-3">
        <div>
          <h3 className="text-lg font-semibold text-text-primary">
            {product.name}
          </h3>
          <p className="text-text-secondary text-sm">
            {product.brand} • {product.type}
          </p>
        </div>
        
        <p className="text-text-secondary text-sm">
          {product.description}
        </p>
        
        <div className="flex items-center space-x-2">
          <div className="flex items-center">
            {[...Array(5)].map((_, i) => (
              <Star 
                key={i} 
                className={`w-4 h-4 ${
                  i < Math.floor(product.rating) 
                    ? 'text-yellow-400 fill-current' 
                    : 'text-gray-300'
                }`} 
              />
            ))}
          </div>
          <span className="text-sm text-text-secondary">
            {product.rating} ({product.reviews} reviews)
          </span>
        </div>
        
        <div>
          <label className="block text-sm font-medium text-text-primary mb-2">
            Choose Shade:
          </label>
          <select
            value={selectedShade}
            onChange={(e) => setSelectedShade(e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-primary focus:border-transparent"
          >
            {product.shades.map(shade => (
              <option key={shade} value={shade}>{shade}</option>
            ))}
          </select>
        </div>
        
        <div className="flex items-center justify-between">
          <span className="text-xl font-bold text-primary">
            ${product.price.toFixed(2)}
          </span>
        </div>
        
        <div className="grid grid-cols-2 gap-2">
          <button
            onClick={() => onTryOn(product, selectedShade)}
            disabled={!isTryOnActive}
            className={`btn-secondary flex items-center justify-center space-x-1 text-sm ${
              !isTryOnActive ? 'opacity-50 cursor-not-allowed' : ''
            }`}
          >
            <Eye className="w-4 h-4" />
            <span>Try On</span>
          </button>
          
          <button className="btn-primary flex items-center justify-center space-x-1 text-sm">
            <ShoppingCart className="w-4 h-4" />
            <span>Add to Cart</span>
          </button>
        </div>
      </div>
    </div>
  )
}

export default ProductsPage