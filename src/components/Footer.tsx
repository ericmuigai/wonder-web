import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { 
  faTwitter, faInstagram, faFacebook, faGithub, 
  faPinterest, faLinkedin, faWhatsapp 
} from '@fortawesome/free-brands-svg-icons'

interface FooterProps {
  openModal: (type: 'privacy' | 'terms' | 'contact') => void
}

export default function Footer({ openModal }: FooterProps) {
  const shareLinks = [
    { platform: 'Twitter', icon: faTwitter, color: 'hover:text-blue-600' },
    { platform: 'Facebook', icon: faFacebook, color: 'hover:text-blue-800' },
    { platform: 'Pinterest', icon: faPinterest, color: 'hover:text-red-600' },
    { platform: 'LinkedIn', icon: faLinkedin, color: 'hover:text-blue-500' },
    { platform: 'WhatsApp', icon: faWhatsapp, color: 'hover:text-green-500' },
  ]

  return (
    <footer className="bg-gray-50 py-12 border-t border-gray-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div className="mb-6 md:mb-0">
            <span className="text-2xl font-bold bg-gradient-to-r from-primary-600 to-secondary-600 bg-clip-text text-transparent">
              WonderWeb
            </span>
            <p className="mt-2 text-gray-600 text-sm">Discover amazing websites to cure your boredom.</p>
          </div>
          
          <div className="flex space-x-4 mb-6 md:mb-0">
            <a href="#" className="text-gray-500 hover:text-primary-600 transition-colors">
              <FontAwesomeIcon icon={faTwitter} />
            </a>
            <a href="#" className="text-gray-500 hover:text-primary-600 transition-colors">
              <FontAwesomeIcon icon={faInstagram} />
            </a>
            <a href="#" className="text-gray-500 hover:text-primary-600 transition-colors">
              <FontAwesomeIcon icon={faFacebook} />
            </a>
            <a href="#" className="text-gray-500 hover:text-primary-600 transition-colors">
              <FontAwesomeIcon icon={faGithub} />
            </a>
          </div>
          
          <div className="flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-6 text-sm">
            <button 
              onClick={() => openModal('privacy')} 
              className="text-gray-500 hover:text-primary-600 transition-colors text-left"
            >
              Privacy Policy
            </button>
            <button 
              onClick={() => openModal('terms')} 
              className="text-gray-500 hover:text-primary-600 transition-colors text-left"
            >
              Terms of Service
            </button>
            <button 
              onClick={() => openModal('contact')} 
              className="text-gray-500 hover:text-primary-600 transition-colors text-left"
            >
              Contact
            </button>
          </div>
        </div>
        
        <div className="mt-8 pt-8 border-t border-gray-200 text-center">
          <p className="text-gray-500 text-sm">© 2023 WonderWeb. All rights reserved.</p>
          
          {/* Share Buttons */}
          <div className="mt-4 flex justify-center space-x-4 items-center">
            <p className="text-gray-600 text-sm mr-2">Share WonderWeb:</p>
            {shareLinks.map((link) => (
              <a 
                key={link.platform}
                href="#" 
                className={`share-btn text-gray-500 ${link.color} transition-all transform hover:scale-110`}
                title={`Share on ${link.platform}`}
              >
                <FontAwesomeIcon icon={link.icon} />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
