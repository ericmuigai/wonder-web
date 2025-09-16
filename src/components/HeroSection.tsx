'use client'

import { useState } from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faDice, faSpinner, faArrowDown } from '@fortawesome/free-solid-svg-icons'
import { websites } from '@/data/websites'

export default function HeroSection() {
  const [isLoading, setIsLoading] = useState(false)

  const handleRandomSite = () => {
    setIsLoading(true)
    
    setTimeout(() => {
      const randomIndex = Math.floor(Math.random() * websites.length)
      const randomSite = websites[randomIndex]
      window.open(randomSite.url, '_blank')
      setIsLoading(false)
    }, 1500)
  }

  return (
    <section className="hero-gradient rounded-2xl sm:rounded-3xl p-6 sm:p-8 md:p-12 mb-8 sm:mb-16 mt-4 sm:mt-8 text-center" id="hero">
      <div className="stagger-animation">
        <h1 className="text-3xl sm:text-4xl md:text-6xl font-bold mb-4 sm:mb-6 text-gray-800">
          Cure Your <span className="gradient-text">Boredom</span>
        </h1>
        <p className="text-base sm:text-lg md:text-xl text-gray-600 max-w-2xl mx-auto mb-6 sm:mb-10 px-2">
          Discover amazing websites to explore when you&apos;re feeling bored. Useful tools, fun games, creative experiences, and more.
        </p>
        
        <div className="relative max-w-sm sm:max-w-md mx-auto mb-8 sm:mb-16 px-4 sm:px-0">
          <div className="absolute -inset-3 bg-gradient-to-r from-primary-400 to-secondary-400 rounded-2xl blur opacity-30"></div>
          <button 
            onClick={handleRandomSite}
            disabled={isLoading}
            className="relative w-full py-4 sm:py-5 px-6 sm:px-8 bg-white rounded-2xl text-lg sm:text-xl font-semibold text-gray-800 hover:shadow-2xl transition-all duration-300 transform hover:scale-[1.02] glass-card disabled:opacity-70"
          >
            <FontAwesomeIcon 
              icon={isLoading ? faSpinner : faDice} 
              className={`mr-2 ${isLoading ? 'animate-spin' : ''}`} 
            />
            {isLoading ? 'Finding something amazing...' : (
              <>
                <span className="hidden xs:inline">Take Me to a </span>Random Site
              </>
            )}
          </button>
        </div>

        <div className="flex flex-wrap justify-center items-center gap-6 mb-10 text-sm text-gray-500">
          <div className="flex items-center">
            <div className="w-3 h-3 bg-green-400 rounded-full mr-2"></div>
            <span>100+ hand-picked sites</span>
          </div>
          <div className="flex items-center">
            <div className="w-3 h-3 bg-primary-400 rounded-full mr-2"></div>
            <span>Updated weekly</span>
          </div>
          <div className="flex items-center">
            <div className="w-3 h-3 bg-secondary-400 rounded-full mr-2"></div>
            <span>Completely free</span>
          </div>
        </div>
      </div>
      
      <div className="floating-element text-5xl mt-8">
        <FontAwesomeIcon icon={faArrowDown} className="text-primary-500" />
      </div>
    </section>
  )
}
