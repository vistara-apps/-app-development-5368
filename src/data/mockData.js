export const tutorialModules = [
  {
    id: '1',
    title: 'Foundation Basics',
    description: 'Learn how to apply foundation for a flawless base',
    videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
    duration: '8 min',
    difficulty: 'Beginner',
    practicePrompts: [
      'Choose the right foundation shade for your skin tone',
      'Apply foundation in thin, even layers',
      'Blend with a beauty sponge or brush'
    ],
    completed: false,
    category: 'Base Makeup'
  },
  {
    id: '2',
    title: 'Eyeshadow Blending',
    description: 'Master the art of blending eyeshadows seamlessly',
    videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
    duration: '12 min',
    difficulty: 'Intermediate',
    practicePrompts: [
      'Start with a transition shade in the crease',
      'Build up color gradually',
      'Use windshield wiper motions for blending'
    ],
    completed: false,
    category: 'Eye Makeup'
  },
  {
    id: '3',
    title: 'Lipstick Application',
    description: 'Perfect your lip game with professional techniques',
    videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
    duration: '6 min',
    difficulty: 'Beginner',
    practicePrompts: [
      'Exfoliate lips for smooth application',
      'Use a lip liner for precision',
      'Apply lipstick from center outward'
    ],
    completed: false,
    category: 'Lip Makeup'
  },
  {
    id: '4',
    title: 'Contouring Basics',
    description: 'Sculpt and define your features with contouring',
    videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
    duration: '15 min',
    difficulty: 'Intermediate',
    practicePrompts: [
      'Map your face structure',
      'Apply contour in hollow areas',
      'Blend for natural-looking shadows'
    ],
    completed: false,
    category: 'Face Shaping'
  }
]

export const products = [
  {
    id: '1',
    name: 'Flawless Finish Foundation',
    brand: 'BeautyPro',
    type: 'Foundation',
    shades: ['Fair', 'Light', 'Medium', 'Tan', 'Deep'],
    price: 32.00,
    imageUrl: 'https://images.unsplash.com/photo-1586495777744-4413f21062fa?w=300&h=300&fit=crop',
    description: 'Full coverage foundation for all-day wear',
    rating: 4.5,
    reviews: 1247
  },
  {
    id: '2',
    name: 'Eyeshadow Palette Essential',
    brand: 'ColorCraft',
    type: 'Eyeshadow',
    shades: ['Neutral Browns', 'Warm Tones', 'Cool Tones'],
    price: 45.00,
    imageUrl: 'https://images.unsplash.com/photo-1512496015851-a90fb38ba796?w=300&h=300&fit=crop',
    description: '12-shade palette for versatile eye looks',
    rating: 4.8,
    reviews: 892
  },
  {
    id: '3',
    name: 'Perfect Pout Lipstick',
    brand: 'LipLux',
    type: 'Lipstick',
    shades: ['Rose', 'Coral', 'Berry', 'Red', 'Nude'],
    price: 22.00,
    imageUrl: 'https://images.unsplash.com/photo-1586495979821-df8b8ea33ca6?w=300&h=300&fit=crop',
    description: 'Long-wearing matte lipstick',
    rating: 4.3,
    reviews: 654
  },
  {
    id: '4',
    name: 'Contour & Highlight Kit',
    brand: 'SculptPro',
    type: 'Contour',
    shades: ['Light/Medium', 'Medium/Deep'],
    price: 38.00,
    imageUrl: 'https://images.unsplash.com/photo-1583241800792-fa1637d2f471?w=300&h=300&fit=crop',
    description: 'Professional contouring palette',
    rating: 4.6,
    reviews: 423
  }
]

export const kits = [
  {
    id: '1',
    name: 'Complete Beginner Kit',
    description: 'Everything you need to start your makeup journey',
    price: 89.99,
    originalPrice: 120.00,
    imageUrl: 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=400&h=300&fit=crop',
    products: ['1', '2', '3'],
    bestseller: true
  },
  {
    id: '2',
    name: 'Eye Makeup Essentials',
    description: 'Perfect for creating stunning eye looks',
    price: 65.00,
    originalPrice: 85.00,
    imageUrl: 'https://images.unsplash.com/photo-1583241800890-22fffe20b5d0?w=400&h=300&fit=crop',
    products: ['2'],
    bestseller: false
  },
  {
    id: '3',
    name: 'Face Sculpting Set',
    description: 'Contour and highlight like a pro',
    price: 75.00,
    originalPrice: 95.00,
    imageUrl: 'https://images.unsplash.com/photo-1583241800792-fa1637d2f471?w=400&h=300&fit=crop',
    products: ['1', '4'],
    bestseller: false
  }
]

export const generateRecommendations = (userProfile) => {
  // Simulate AI recommendations based on user profile
  const baseRecommendations = products.slice(0, 3)
  
  if (userProfile?.skinType === 'oily') {
    return [
      {
        ...baseRecommendations[0],
        reasoning: 'Oil-free formula perfect for your oily skin type'
      },
      ...baseRecommendations.slice(1).map(product => ({
        ...product,
        reasoning: 'Recommended based on your makeup goals'
      }))
    ]
  }
  
  if (userProfile?.skinType === 'dry') {
    return [
      {
        ...baseRecommendations[0],
        reasoning: 'Hydrating formula ideal for dry skin'
      },
      ...baseRecommendations.slice(1).map(product => ({
        ...product,
        reasoning: 'Perfect for achieving your desired look'
      }))
    ]
  }
  
  return baseRecommendations.map(product => ({
    ...product,
    reasoning: 'Highly rated beginner-friendly product'
  }))
}