import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faStar, faFilter, faRocket } from '@fortawesome/free-solid-svg-icons'

export default function FeaturesSection() {
  return (
    <section id="features" className="py-8 sm:py-12 mb-8 sm:mb-16">
      <h2 className="text-2xl sm:text-3xl font-bold text-center mb-8 sm:mb-12 px-4">
        Why Choose <span className="gradient-text">WonderWeb</span>
      </h2>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="glass-card p-6 rounded-2xl card-hover">
          <div className="w-14 h-14 bg-primary-100 rounded-2xl flex items-center justify-center mb-4">
            <FontAwesomeIcon icon={faStar} className="text-primary-600 text-2xl" />
          </div>
          <h3 className="text-xl font-semibold mb-3">Curated Collection</h3>
          <p className="text-gray-600">Every website is hand-picked for quality, ensuring you only discover the best content.</p>
        </div>
        
        <div className="glass-card p-6 rounded-2xl card-hover">
          <div className="w-14 h-14 bg-secondary-100 rounded-2xl flex items-center justify-center mb-4">
            <FontAwesomeIcon icon={faFilter} className="text-secondary-600 text-2xl" />
          </div>
          <h3 className="text-xl font-semibold mb-3">Smart Categories</h3>
          <p className="text-gray-600">Find exactly what you&apos;re looking for with our intuitive category system.</p>
        </div>
        
        <div className="glass-card p-6 rounded-2xl card-hover">
          <div className="w-14 h-14 bg-green-100 rounded-2xl flex items-center justify-center mb-4">
            <FontAwesomeIcon icon={faRocket} className="text-green-600 text-2xl" />
          </div>
          <h3 className="text-xl font-semibold mb-3">Instant Discovery</h3>
          <p className="text-gray-600">Our random site feature helps you discover new favorites in seconds.</p>
        </div>
      </div>
    </section>
  )
}
