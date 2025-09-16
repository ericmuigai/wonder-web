'use client'

import { useState, useEffect } from 'react'
import Header from '@/components/Header'
import HeroSection from '@/components/HeroSection'
import FeaturesSection from '@/components/FeaturesSection'
import CategoriesSection from '@/components/CategoriesSection'
import DiscoverSection from '@/components/DiscoverSection'
import AboutSection from '@/components/AboutSection'
import FAQSection from '@/components/FAQSection'
import Footer from '@/components/Footer'
import Modal from '@/components/Modal'

export default function Home() {
  const [modalOpen, setModalOpen] = useState(false)
  const [modalType, setModalType] = useState<'privacy' | 'terms' | 'contact'>('privacy')
  const [activeCategory, setActiveCategory] = useState('creative')

  const openModal = (type: 'privacy' | 'terms' | 'contact') => {
    setModalType(type)
    setModalOpen(true)
  }

  const closeModal = () => {
    setModalOpen(false)
  }

  const handleCategoryChange = (category: string) => {
    setActiveCategory(category)
  }

  const scrollToSection = (sectionId: string) => {
    document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(() => {
    // Animation initialization
    const elements = document.querySelectorAll('.stagger-animation > *')
    
    elements.forEach((element, index) => {
      setTimeout(() => {
        ;(element as HTMLElement).style.opacity = '1'
        ;(element as HTMLElement).style.transform = 'translateY(0)'
        ;(element as HTMLElement).style.transition = 'opacity 0.5s ease, transform 0.5s ease'
      }, 100 * index)
    })
  }, [])

  return (
    <>
      <Header scrollToSection={scrollToSection} />
      
      <main className="max-w-6xl mx-auto px-3 sm:px-6 lg:px-8 py-4 sm:py-8">
        <HeroSection />
        <FeaturesSection />
        <CategoriesSection 
          onCategoryChange={handleCategoryChange}
          activeCategory={activeCategory}
        />
        <DiscoverSection currentCategory={activeCategory} />
        <AboutSection openModal={openModal} />
      </main>

      <FAQSection />
      <Footer openModal={openModal} />
      
      <Modal 
        isOpen={modalOpen} 
        onClose={closeModal} 
        type={modalType} 
      />
    </>
  )
}
