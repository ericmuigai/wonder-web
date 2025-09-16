'use client'

import { useState } from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faBars, faTimes } from '@fortawesome/free-solid-svg-icons'

interface HeaderProps {
  scrollToSection: (sectionId: string) => void
}

export default function Header({ scrollToSection }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const toggleMobileMenu = () => {
    setMobileMenuOpen(!mobileMenuOpen)
  }

  const closeMobileMenu = () => {
    setMobileMenuOpen(false)
  }

  const handleNavClick = (sectionId: string) => {
    scrollToSection(sectionId)
    closeMobileMenu()
  }

  return (
    <header className="glass-card sticky top-0 z-50 mx-2 sm:mx-4 mt-4 lg:mx-auto max-w-6xl">
      <div className="px-3 sm:px-4 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          <div className="flex items-center">
            <span className="text-xl sm:text-2xl font-bold gradient-text">WonderWeb</span>
            <span className="ml-2 text-xs sm:text-sm text-gray-500 hidden md:block">Cure your boredom</span>
          </div>
          
          {/* Mobile Menu Button */}
          <button 
            onClick={toggleMobileMenu}
            className="md:hidden p-2 text-gray-600 hover:text-primary-600 transition-colors"
          >
            <FontAwesomeIcon 
              icon={mobileMenuOpen ? faTimes : faBars} 
              className="text-lg" 
            />
          </button>
          
          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-4">
            <button onClick={() => scrollToSection('discover')} className="text-gray-600 hover:text-primary-600 transition-colors text-sm font-medium">Discover</button>
            <button onClick={() => scrollToSection('categories')} className="text-gray-600 hover:text-primary-600 transition-colors text-sm font-medium">Categories</button>
            <button onClick={() => scrollToSection('features')} className="text-gray-600 hover:text-primary-600 transition-colors text-sm font-medium">Features</button>
            <button onClick={() => scrollToSection('about')} className="text-gray-600 hover:text-primary-600 transition-colors text-sm font-medium">About</button>
          </div>
        </div>
        
        {/* Mobile Menu */}
        <div 
          className={`md:hidden overflow-hidden transition-all duration-300 ease-in-out ${
            mobileMenuOpen ? 'max-h-80' : 'max-h-0'
          }`}
        >
          <div className="py-3 space-y-1 border-t border-gray-200 mt-3">
            <button onClick={() => handleNavClick('discover')} className="block w-full text-left px-3 py-2 text-gray-600 hover:text-primary-600 hover:bg-primary-50 rounded-lg transition-colors text-sm font-medium">Discover</button>
            <button onClick={() => handleNavClick('categories')} className="block w-full text-left px-3 py-2 text-gray-600 hover:text-primary-600 hover:bg-primary-50 rounded-lg transition-colors text-sm font-medium">Categories</button>
            <button onClick={() => handleNavClick('features')} className="block w-full text-left px-3 py-2 text-gray-600 hover:text-primary-600 hover:bg-primary-50 rounded-lg transition-colors text-sm font-medium">Features</button>
            <button onClick={() => handleNavClick('about')} className="block w-full text-left px-3 py-2 text-gray-600 hover:text-primary-600 hover:bg-primary-50 rounded-lg transition-colors text-sm font-medium">About</button>
          </div>
        </div>
      </div>
    </header>
  )
}
