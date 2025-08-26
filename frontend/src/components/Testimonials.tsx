import React from 'react'
import { motion } from 'framer-motion'
import { Star, Quote } from 'lucide-react'

const Testimonials: React.FC = () => {
  const testimonials = [
    {
      id: 1,
      name: 'Marie Dubois',
      role: 'Importatrice café',
      avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=687&q=80',
      rating: 5,
      content: 'Le café Arabica de SCERT KIYAGO est exceptionnel. La qualité est constante et leur engagement éco-responsable me touche particulièrement. Un partenaire de confiance pour nos importations.'
    },
    {
      id: 2,
      name: 'Thomas Martin',
      role: 'Torréfacteur professionnel',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=687&q=80',
      rating: 5,
      content: 'En tant que torréfacteur, je suis très exigeant sur la qualité des grains. Le café du Burundi de SCERT KIYAGO est remarquable et leur modèle coopératif est exemplaire.'
    },
    {
      id: 3,
      name: 'Sophie Laurent',
      role: 'Distributeur café premium',
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80',
      rating: 5,
      content: 'J\'ai découvert des saveurs exceptionnelles avec le café de SCERT KIYAGO. Le service est impeccable et leur engagement pour le développement durable est remarquable.'
    },
    {
      id: 4,
      name: 'Pierre Moreau',
      role: 'Restaurateur gastronomique',
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80',
      rating: 5,
      content: 'Nous servons le café de SCERT KIYAGO dans notre restaurant depuis 2 ans. Nos clients adorent la qualité exceptionnelle et l\'histoire derrière chaque tasse.'
    },
    {
      id: 5,
      name: 'Emma Rousseau',
      role: 'Spécialiste café équitable',
      avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=688&q=80',
      rating: 5,
      content: 'SCERT KIYAGO représente exactement ce que devrait être le commerce équitable. Leur modèle coopératif soutient réellement les producteurs locaux du Burundi.'
    },
    {
      id: 6,
      name: 'Lucas Bernard',
      role: 'Directeur chaîne hôtelière',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=687&q=80',
      rating: 5,
      content: 'Le café de SCERT KIYAGO est devenu notre choix premium pour nos hôtels. La qualité est exceptionnelle et leur engagement environnemental correspond parfaitement à nos valeurs.'
    }
  ]

  return (
    <section id="testimonials" className="section-padding bg-white dark:bg-gray-900">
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
            Témoignages
          </h2>
          <h3 className="text-3xl md:text-4xl font-serif font-bold text-coffee-800 dark:text-coffee-200 mb-6">
            Ce que disent nos partenaires
          </h3>
          <p className="text-lg text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            Découvrez les expériences de nos partenaires professionnels qui partagent 
            leur confiance en SCERT KIYAGO et la qualité de notre café du Burundi.
          </p>
        </motion.div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="card group hover:scale-105 transition-transform duration-300"
            >
              {/* Quote Icon */}
              <div className="mb-4">
                <Quote className="h-8 w-8 text-coffee-300 dark:text-coffee-600" />
              </div>

              {/* Rating */}
              <div className="flex items-center space-x-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="h-4 w-4 text-yellow-400 fill-current" />
                ))}
              </div>

              {/* Content */}
              <p className="text-gray-600 dark:text-gray-300 mb-6 leading-relaxed">
                "{testimonial.content}"
              </p>

              {/* Author */}
              <div className="flex items-center space-x-3">
                <img
                  src={testimonial.avatar}
                  alt={testimonial.name}
                  className="w-12 h-12 rounded-full object-cover"
                />
                <div>
                  <h4 className="font-semibold text-coffee-800 dark:text-coffee-200">
                    {testimonial.name}
                  </h4>
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    {testimonial.role}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
          className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-8"
        >
          <div className="text-center">
            <div className="text-3xl md:text-4xl font-bold text-coffee-600 dark:text-coffee-400 mb-2">
              4.9/5
            </div>
            <div className="text-sm text-gray-600 dark:text-gray-400">
              Note moyenne
            </div>
          </div>
          <div className="text-center">
            <div className="text-3xl md:text-4xl font-bold text-coffee-600 dark:text-coffee-400 mb-2">
              50+
            </div>
            <div className="text-sm text-gray-600 dark:text-gray-400">
              Pays d'exportation
            </div>
          </div>
          <div className="text-center">
            <div className="text-3xl md:text-4xl font-bold text-coffee-600 dark:text-coffee-400 mb-2">
              100%
            </div>
            <div className="text-sm text-gray-600 dark:text-gray-400">
              Satisfaction client
            </div>
          </div>
          <div className="text-center">
            <div className="text-3xl md:text-4xl font-bold text-coffee-600 dark:text-coffee-400 mb-2">
              15+
            </div>
            <div className="text-sm text-gray-600 dark:text-gray-400">
              Années d'expérience
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Testimonials 