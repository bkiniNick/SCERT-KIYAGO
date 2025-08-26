import React from 'react'
import { motion } from 'framer-motion'
import { Star } from 'lucide-react'

const Coffees: React.FC = () => {
  const coffees = [
    {
      id: 1,
      name: 'Arabica',
      origin: 'Burundi',
      roast: 'Moyen',
      rating: 4.9,
      reviews: 127,
      image: '/arabica_coffee.webp',
      description: 'Un café doux et aromatique avec des notes florales et fruitées. L\'Arabica du Burundi est reconnu pour sa finesse et sa complexité gustative exceptionnelle.',
      tags: ['Bio', 'Fair Trade', 'Burundi']
    },
    {
      id: 2,
      name: 'Robusta',
      origin: 'Burundi',
      roast: 'Foncé',
      rating: 4.8,
      reviews: 89,
      image: '/robusta_coffee.webp',
      description: 'Un café corsé et puissant avec des notes de chocolat noir et de noisette. Le Robusta du Burundi est apprécié pour son corps et sa teneur en caféine.',
      tags: ['Bio', 'Fair Trade', 'Burundi']
    }
  ]

  return (
    <section id="coffees" className="section-padding bg-cream-50 dark:bg-gray-800">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-sm font-semibold text-coffee-600 dark:text-coffee-400 uppercase tracking-wide mb-4">
            Nos Cafés
          </h2>
          <h3 className="text-3xl md:text-4xl font-serif font-bold text-coffee-800 dark:text-coffee-200 mb-6">
            Le meilleur café du Burundi
          </h3>
          <p className="text-lg text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            Chaque variété raconte l'histoire unique du Burundi. Nous sélectionnons avec soin 
            les meilleurs grains de notre terre pour vous offrir des expériences gustatives exceptionnelles.
          </p>
        </motion.div>

        {/* Coffee Grid */}
        <div className="grid md:grid-cols-2 gap-12 max-w-4xl mx-auto">
          {coffees.map((coffee, index) => (
            <motion.div
              key={coffee.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="card group hover:scale-105 transition-transform duration-300"
            >
              {/* Image */}
              <div className="relative mb-6 overflow-hidden rounded-lg">
                <img
                  src={coffee.image}
                  alt={`${coffee.name} du Burundi`}
                  className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute bottom-4 left-4">
                  <div className="flex space-x-1">
                    {coffee.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2 py-1 bg-coffee-600 text-white text-xs rounded-full"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Content */}
              <div className="space-y-4">
                <div>
                  <h4 className="text-2xl font-semibold text-coffee-800 dark:text-coffee-200 mb-2">
                    {coffee.name}
                  </h4>
                  <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">
                    {coffee.origin} • {coffee.roast}
                  </p>
                  <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                    {coffee.description}
                  </p>
                </div>

                {/* Rating */}
                <div className="flex items-center space-x-2 pt-4 border-t border-gray-200 dark:border-gray-700">
                  <div className="flex items-center space-x-1">
                    <Star className="h-4 w-4 text-yellow-400 fill-current" />
                    <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                      {coffee.rating}
                    </span>
                  </div>
                  <span className="text-sm text-gray-500 dark:text-gray-400">
                    ({coffee.reviews} avis)
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
          className="text-center mt-16"
        >
          <button className="btn-primary text-lg px-8 py-4">
            Découvrir notre processus
          </button>
        </motion.div>
      </div>
    </section>
  )
}

export default Coffees 