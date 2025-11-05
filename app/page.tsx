'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Search, Filter, ArrowUpDown, ExternalLink, Check, X } from 'lucide-react'

interface Pergola {
  id: number
  brand: string
  model: string
  price: number
  width: number
  depth: number
  material: string
  color: string[]
  waterproof: boolean
  motorized: boolean
  warranty: number
  rating: number
  image: string
  url: string
  delivery: string
}

const pergolas: Pergola[] = [
  {
    id: 1,
    brand: 'Renson',
    model: 'Algarve',
    price: 12500,
    width: 4.0,
    depth: 3.5,
    material: 'Aluminium',
    color: ['Anthracite', 'White', 'Grey'],
    waterproof: true,
    motorized: true,
    warranty: 10,
    rating: 4.8,
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80',
    url: 'https://renson.co.uk',
    delivery: '6-8 weeks'
  },
  {
    id: 2,
    brand: 'Caribbean Blinds',
    model: 'Origin',
    price: 9800,
    width: 3.6,
    depth: 3.0,
    material: 'Aluminium',
    color: ['Anthracite', 'White', 'Black'],
    waterproof: true,
    motorized: true,
    warranty: 5,
    rating: 4.6,
    image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&q=80',
    url: 'https://caribbeanblinds.co.uk',
    delivery: '8-10 weeks'
  },
  {
    id: 3,
    brand: 'Sunmaster',
    model: 'Plaza Viva',
    price: 11200,
    width: 4.2,
    depth: 3.6,
    material: 'Aluminium',
    color: ['White', 'Grey', 'Anthracite'],
    waterproof: true,
    motorized: true,
    warranty: 10,
    rating: 4.7,
    image: 'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=800&q=80',
    url: 'https://sunmaster.co.uk',
    delivery: '6-8 weeks'
  },
  {
    id: 4,
    brand: 'Weinor',
    model: 'Terrazza',
    price: 14500,
    width: 5.0,
    depth: 4.0,
    material: 'Aluminium',
    color: ['Anthracite', 'White', 'Grey', 'Black'],
    waterproof: true,
    motorized: true,
    warranty: 10,
    rating: 4.9,
    image: 'https://images.unsplash.com/photo-1600607687644-c7171b42498f?w=800&q=80',
    url: 'https://weinor.com',
    delivery: '8-12 weeks'
  },
  {
    id: 5,
    brand: 'Gibus',
    model: 'Med Twist',
    price: 10500,
    width: 4.0,
    depth: 3.5,
    material: 'Aluminium',
    color: ['White', 'Grey', 'Anthracite'],
    waterproof: true,
    motorized: true,
    warranty: 7,
    rating: 4.5,
    image: 'https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=800&q=80',
    url: 'https://gibus.com',
    delivery: '10-12 weeks'
  },
  {
    id: 6,
    brand: 'Outdoor Living',
    model: 'Bioclimatic Pro',
    price: 8900,
    width: 3.5,
    depth: 3.0,
    material: 'Aluminium',
    color: ['Anthracite', 'White'],
    waterproof: true,
    motorized: false,
    warranty: 5,
    rating: 4.3,
    image: 'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=800&q=80',
    url: 'https://outdoorliving.co.uk',
    delivery: '4-6 weeks'
  }
]

export default function Home() {
  const [sortBy, setSortBy] = useState<'price-asc' | 'price-desc' | 'rating'>('price-asc')
  const [filterMotorized, setFilterMotorized] = useState<boolean | null>(null)
  const [searchTerm, setSearchTerm] = useState('')

  const filteredAndSorted = pergolas
    .filter(p => {
      if (filterMotorized !== null && p.motorized !== filterMotorized) return false
      if (searchTerm && !p.brand.toLowerCase().includes(searchTerm.toLowerCase()) &&
          !p.model.toLowerCase().includes(searchTerm.toLowerCase())) return false
      return true
    })
    .sort((a, b) => {
      if (sortBy === 'price-asc') return a.price - b.price
      if (sortBy === 'price-desc') return b.price - a.price
      if (sortBy === 'rating') return b.rating - a.rating
      return 0
    })

  return (
    <main className="min-h-screen bg-gradient-to-b from-white to-gray-50">
      {/* Hero Section */}
      <div className="relative bg-primary text-white overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-black/50 to-black/30 z-10"></div>
        <div
          className="absolute inset-0 bg-cover bg-center opacity-40"
          style={{ backgroundImage: "url('https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1920&q=80')" }}
        ></div>
        <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-5xl md:text-6xl font-bold mb-6 tracking-tight">
              Find Your Perfect Pergola
            </h1>
            <p className="text-xl md:text-2xl text-gray-200 mb-8 max-w-2xl">
              Compare prices and features from the UK's leading D2C pergola brands
            </p>
          </motion.div>
        </div>
      </div>

      {/* Search and Filter Bar */}
      <div className="sticky top-0 z-30 bg-white/95 backdrop-blur-sm border-b border-gray-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
            {/* Search */}
            <div className="relative flex-1 w-full md:max-w-md">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Search brands or models..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition"
              />
            </div>

            {/* Filters */}
            <div className="flex gap-3 items-center w-full md:w-auto">
              <div className="flex items-center gap-2">
                <Filter className="w-4 h-4 text-gray-500" />
                <span className="text-sm font-medium text-gray-700">Filter:</span>
              </div>
              <button
                onClick={() => setFilterMotorized(filterMotorized === true ? null : true)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition ${
                  filterMotorized === true
                    ? 'bg-primary text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                Motorized
              </button>
              <button
                onClick={() => setFilterMotorized(filterMotorized === false ? null : false)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition ${
                  filterMotorized === false
                    ? 'bg-primary text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                Manual
              </button>
            </div>

            {/* Sort */}
            <div className="flex items-center gap-2 w-full md:w-auto">
              <ArrowUpDown className="w-4 h-4 text-gray-500" />
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as any)}
                className="px-4 py-2 border border-gray-300 rounded-lg text-sm font-medium focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition"
              >
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="rating">Rating</option>
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* Results Count */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <p className="text-gray-600">
          Showing <span className="font-semibold text-primary">{filteredAndSorted.length}</span> pergola{filteredAndSorted.length !== 1 ? 's' : ''}
        </p>
      </div>

      {/* Product Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredAndSorted.map((pergola, index) => (
            <motion.div
              key={pergola.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-all duration-300 group"
            >
              {/* Image */}
              <div className="relative h-48 overflow-hidden">
                <img
                  src={pergola.image}
                  alt={`${pergola.brand} ${pergola.model}`}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute top-3 right-3 bg-white px-3 py-1 rounded-full text-sm font-semibold flex items-center gap-1">
                  <span className="text-yellow-500">★</span>
                  {pergola.rating}
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <div className="flex justify-between items-start mb-3">
                  <div>
                    <h3 className="text-lg font-bold text-gray-900">{pergola.brand}</h3>
                    <p className="text-sm text-gray-600">{pergola.model}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-2xl font-bold text-primary">£{pergola.price.toLocaleString()}</p>
                  </div>
                </div>

                {/* Specifications */}
                <div className="space-y-2 mb-4 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Size:</span>
                    <span className="font-medium">{pergola.width}m × {pergola.depth}m</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Material:</span>
                    <span className="font-medium">{pergola.material}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Warranty:</span>
                    <span className="font-medium">{pergola.warranty} years</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Delivery:</span>
                    <span className="font-medium">{pergola.delivery}</span>
                  </div>
                </div>

                {/* Features */}
                <div className="flex gap-2 mb-4 flex-wrap">
                  <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                    pergola.waterproof ? 'bg-blue-100 text-blue-700' : 'bg-gray-100 text-gray-700'
                  }`}>
                    {pergola.waterproof ? <Check className="inline w-3 h-3 mr-1" /> : <X className="inline w-3 h-3 mr-1" />}
                    Waterproof
                  </span>
                  <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                    pergola.motorized ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-700'
                  }`}>
                    {pergola.motorized ? <Check className="inline w-3 h-3 mr-1" /> : <X className="inline w-3 h-3 mr-1" />}
                    Motorized
                  </span>
                </div>

                {/* Colors */}
                <div className="mb-4">
                  <p className="text-xs text-gray-600 mb-2">Available in {pergola.color.length} colors</p>
                  <div className="flex gap-2">
                    {pergola.color.map((color, i) => (
                      <div
                        key={i}
                        className="w-6 h-6 rounded-full border-2 border-gray-200"
                        style={{
                          backgroundColor: color.toLowerCase() === 'anthracite' ? '#333' :
                                          color.toLowerCase() === 'white' ? '#fff' :
                                          color.toLowerCase() === 'grey' ? '#888' :
                                          color.toLowerCase() === 'black' ? '#000' : '#888'
                        }}
                        title={color}
                      ></div>
                    ))}
                  </div>
                </div>

                {/* CTA Button */}
                <a
                  href={pergola.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block w-full bg-primary text-white text-center py-3 rounded-lg font-medium hover:bg-gray-800 transition-colors group/btn"
                >
                  View Details
                  <ExternalLink className="inline w-4 h-4 ml-2 group-hover/btn:translate-x-1 transition-transform" />
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-primary text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-2xl font-bold mb-4">Pergola Compare UK</h2>
            <p className="text-gray-400 mb-6">
              Your trusted source for comparing premium pergola brands across the UK
            </p>
            <p className="text-sm text-gray-500">
              © 2025 Pergola Compare UK. All prices are approximate and subject to change.
            </p>
          </div>
        </div>
      </footer>
    </main>
  )
}
