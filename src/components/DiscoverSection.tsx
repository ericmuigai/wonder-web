'use client'

import { useState, useEffect } from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faRandom, faSpinner, faExternalLinkAlt } from '@fortawesome/free-solid-svg-icons'
import { websites, getCategoryColor, Website } from '@/data/websites'

interface DiscoverSectionProps {
  currentCategory: string
}

export default function DiscoverSection({ currentCategory }: DiscoverSectionProps) {
  const [displayedWebsites, setDisplayedWebsites] = useState<Website[]>([])
  const [isRandomizing, setIsRandomizing] = useState(false)

  const randomizeWebsites = () => {
    setIsRandomizing(true)
    
    setTimeout(() => {
      const shuffledWebsites = [...websites].sort(() => Math.random() - 0.5)
      const filteredWebsites = shuffledWebsites.filter(site => site.category === currentCategory)
      
      // Limit to only 3 websites
      setDisplayedWebsites(filteredWebsites.slice(0, 3))
      setIsRandomizing(false)
    }, 800)
  }

  // Update displayed websites when category changes
  useEffect(() => {
    const shuffledWebsites = [...websites].sort(() => Math.random() - 0.5)
    const filteredWebsites = shuffledWebsites.filter(site => site.category === currentCategory)
    setDisplayedWebsites(filteredWebsites.slice(0, 3))
  }, [currentCategory])

  const handleVisitWebsite = (url: string) => {
    window.open(url, '_blank')
  }

  return (
    <section id="discover" className="py-8 sm:py-12 mb-8 sm:mb-16">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 sm:mb-10 gap-4">
        <h2 className="text-2xl sm:text-3xl font-bold">
          Amazing <span className="gradient-text">Websites</span> to Explore
        </h2>
        <button 
          onClick={randomizeWebsites}
          disabled={isRandomizing}
          className="glass-card px-3 sm:px-4 py-2 rounded-full text-primary-600 hover:bg-primary-50 transition-colors flex items-center text-sm disabled:opacity-70"
        >
          <FontAwesomeIcon 
            icon={isRandomizing ? faSpinner : faRandom} 
            className={`mr-1 sm:mr-2 ${isRandomizing ? 'animate-spin' : ''}`} 
          />
          {isRandomizing ? 'Randomizing...' : 'Randomize'}
        </button>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {displayedWebsites.map((site, index) => {
          const colors = getCategoryColor(site.category)
          
          return (
            <div key={`${site.name}-${index}`} className="glass-card p-6 rounded-2xl card-hover">
              <div className="flex items-center justify-between mb-4">
                <div className={`w-10 h-10 ${colors.bg} rounded-xl flex items-center justify-center`}>
                  <FontAwesomeIcon icon={site.icon} className={colors.text} />
                </div>
                <span className={`text-xs px-2 py-1 rounded-full ${colors.badge}`}>
                  {site.category}
                </span>
              </div>
              <h3 className="text-lg font-semibold text-gray-800 mb-2">{site.name}</h3>
              <p className="text-gray-600 text-sm mb-4">{site.description}</p>
              <button 
                onClick={() => handleVisitWebsite(site.url)}
                className="w-full bg-gradient-to-r from-primary-500 to-secondary-500 text-white py-2 rounded-xl text-sm font-medium hover:shadow-lg transition-all transform hover:scale-[1.02]"
              >
                <FontAwesomeIcon icon={faExternalLinkAlt} className="mr-2" />
                Visit Website
              </button>
            </div>
          )
        })}
      </div>
    </section>
  )
}
