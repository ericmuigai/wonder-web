'use client'

import { useState } from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faPaintBrush, faGamepad, faGraduationCap, faTools, faSmile } from '@fortawesome/free-solid-svg-icons'
import { IconDefinition } from '@fortawesome/fontawesome-svg-core'

interface CategoriesSectionProps {
  onCategoryChange: (category: string) => void
  activeCategory: string
}

export default function CategoriesSection({ onCategoryChange, activeCategory }: CategoriesSectionProps) {
  const categories: { id: string; label: string; icon: IconDefinition }[] = [
    { id: 'creative', label: 'Creative', icon: faPaintBrush },
    { id: 'games', label: 'Games', icon: faGamepad },
    { id: 'learning', label: 'Learning', icon: faGraduationCap },
    { id: 'tools', label: 'Tools', icon: faTools },
    { id: 'weird', label: 'Fun', icon: faSmile },
  ]

  return (
    <section id="categories" className="py-8 sm:py-12 mb-8 sm:mb-16">
      <h2 className="text-2xl sm:text-3xl font-bold text-center mb-6 sm:mb-10 px-4">
        Explore by <span className="gradient-text">Category</span>
      </h2>
      
      <div className="flex flex-wrap justify-center gap-2 sm:gap-3 mb-8 sm:mb-12 px-2">
        {categories.map((category) => (
          <button
            key={category.id}
            onClick={() => onCategoryChange(category.id)}
            className={`category-btn px-3 sm:px-4 py-2 rounded-full border border-primary-200 text-primary-600 hover:bg-primary-100 transition-colors glass-card text-xs sm:text-sm ${
              activeCategory === category.id ? 'active' : ''
            }`}
          >
            <FontAwesomeIcon icon={category.icon} className="mr-1 sm:mr-2" />
            <span className={category.id === 'tools' ? 'hidden sm:inline' : category.id === 'weird' ? 'hidden sm:inline' : ''}>
              {category.id === 'tools' ? 'Useful ' : category.id === 'weird' ? 'Weird & ' : ''}
            </span>
            {category.id === 'tools' ? 'Tools' : category.id === 'weird' ? 'Fun' : category.label}
          </button>
        ))}
      </div>
    </section>
  )
}
