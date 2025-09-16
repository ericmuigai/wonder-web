'use client'

import { useState } from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faChevronDown } from '@fortawesome/free-solid-svg-icons'

interface FAQ {
  question: string
  answer: string
}

export default function FAQSection() {
  const [activeAccordion, setActiveAccordion] = useState<number | null>(null)

  const faqs: FAQ[] = [
    {
      question: "How often do you add new websites?",
      answer: "We add new websites to our collection every week. Our team is constantly searching for the most interesting and useful sites across the internet."
    },
    {
      question: "Can I suggest a website to be added?",
      answer: "Absolutely! We love getting recommendations from our users. You can suggest websites through our contact form."
    },
    {
      question: "Is WonderWeb completely free?",
      answer: "Yes, WonderWeb is completely free to use. We believe that discovering amazing websites should be accessible to everyone."
    },
    {
      question: "How do you select the websites?",
      answer: "Our team carefully reviews each website based on quality, uniqueness, usability, and entertainment value. We prioritize sites that offer a great user experience."
    }
  ]

  const toggleAccordion = (index: number) => {
    setActiveAccordion(activeAccordion === index ? null : index)
  }

  return (
    <section className="py-8 sm:py-16 mb-8 sm:mb-16">
      <div className="max-w-3xl mx-auto px-3 sm:px-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-center mb-8 sm:mb-12">
          Frequently Asked <span className="gradient-text">Questions</span>
        </h2>
        
        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div 
              key={index}
              className={`accordion glass-card p-6 rounded-2xl ${activeAccordion === index ? 'active' : ''}`}
            >
              <button 
                onClick={() => toggleAccordion(index)}
                className="accordion-btn w-full flex justify-between items-center text-left"
              >
                <h3 className="text-lg font-semibold">{faq.question}</h3>
                <FontAwesomeIcon 
                  icon={faChevronDown} 
                  className={`accordion-icon transition-transform duration-300 ${activeAccordion === index ? 'rotate-180' : ''}`} 
                />
              </button>
              <div className={`accordion-content mt-4 overflow-hidden transition-all duration-300 ${activeAccordion === index ? 'max-h-96' : 'max-h-0'}`}>
                <p className="text-gray-600">{faq.answer}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
