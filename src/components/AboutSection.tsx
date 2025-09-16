import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faEnvelope } from '@fortawesome/free-solid-svg-icons'

interface AboutSectionProps {
  openModal: (type: 'privacy' | 'terms' | 'contact') => void
}

export default function AboutSection({ openModal }: AboutSectionProps) {
  return (
    <section id="about" className="py-8 sm:py-16 mb-8 sm:mb-16">
      <div className="glass-card rounded-2xl p-6 sm:p-8 md:p-12 max-w-3xl mx-auto">
        <h2 className="text-2xl sm:text-3xl font-bold text-center mb-4 sm:mb-6">About WonderWeb</h2>
        <p className="text-gray-600 mb-4">
          WonderWeb is a curated collection of amazing websites to explore when you&apos;re feeling bored or just want to discover something new online.
        </p>
        <p className="text-gray-600 mb-4">
          We&apos;ve hand-picked each site to ensure quality and interest. Whether you&apos;re looking to learn something new, play a game, get creative, or just experience something unusual, we&apos;ve got you covered.
        </p>
        <p className="text-gray-600">
          All websites are free to use and accessible without registration. We update our collection regularly with new discoveries!
        </p>
        
        <div className="mt-8 flex justify-center">
          <button 
            onClick={() => openModal('contact')}
            className="bg-gradient-to-r from-primary-500 to-secondary-500 text-white font-medium py-3 px-6 rounded-xl hover:shadow-lg transition-all transform hover:scale-105"
          >
            <FontAwesomeIcon icon={faEnvelope} className="mr-2" />
            Contact Us
          </button>
        </div>
      </div>
    </section>
  )
}
