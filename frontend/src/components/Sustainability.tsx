import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { Leaf, Users, Globe, Award, Coffee, Heart } from 'lucide-react'

const Sustainability: React.FC = () => {
  const [showPopup, setShowPopup] = useState(false)

  const initiatives = [
    {
      icon: Leaf,
      title: 'Agriculture Biologique',
      description: '100% de nos cafés sont certifiés bio, garantissant une culture respectueuse de l\'environnement.',
      stats: '100% Bio'
    },
    {
      icon: Users,
      title: 'Commerce Équitable',
      description: 'Nous payons un prix juste aux producteurs et soutenons leurs communautés locales.',
      stats: 'Fair Trade'
    },
    {
      icon: Globe,
      title: 'Emballages Durables',
      description: 'Nos emballages sont 100% recyclables et compostables pour minimiser notre impact.',
      stats: '0 Plastique'
    },
    {
      icon: Award,
      title: 'Certifications',
      description: 'Nous respectons les plus hauts standards de qualité et d\'éthique du secteur.',
      stats: 'Certifié'
    }
  ]

  const impact = [
    {
      number: '15',
      unit: 'pays',
      label: 'Producteurs partenaires'
    },
    {
      number: '500+',
      unit: 'familles',
      label: 'Soutenues directement'
    },
    {
      number: '0',
      unit: 'kg CO2',
      label: 'Empreinte carbone neutre'
    },
    {
      number: '100%',
      unit: '',
      label: 'Énergies renouvelables'
    }
  ]

  return (
    <section id="sustainability" className="section-padding bg-forest-50 dark:bg-gray-800">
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
            Durabilité
          </h2>
          <h3 className="text-3xl md:text-4xl font-serif font-bold text-coffee-800 dark:text-coffee-200 mb-6">
            Notre engagement pour la planète
          </h3>
          <p className="text-lg text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            Nous croyons qu'un excellent café peut et doit être produit de manière 
            responsable. Découvrez nos initiatives pour un avenir plus durable.
          </p>
        </motion.div>

        {/* Main Content */}
        <div className="grid lg:grid-cols-2 gap-16 items-center mb-20">
          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h4 className="text-2xl font-serif font-bold text-coffee-800 dark:text-coffee-200 mb-6">
              Du grain à la tasse, nous pensons à l'avenir
            </h4>
            
            <div className="space-y-6">
              <div className="flex items-start space-x-4">
                <div className="flex-shrink-0 w-12 h-12 bg-coffee-100 dark:bg-coffee-900 rounded-full flex items-center justify-center">
                  <Coffee className="h-6 w-6 text-coffee-600 dark:text-coffee-400" />
                </div>
                <div>
                  <h5 className="font-semibold text-coffee-800 dark:text-coffee-200 mb-2">
                    Sourcing Responsable
                  </h5>
                  <p className="text-gray-600 dark:text-gray-300">
                    Nous travaillons directement avec des producteurs locaux qui partagent 
                    nos valeurs. Chaque grain raconte l'histoire d'une communauté.
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="flex-shrink-0 w-12 h-12 bg-forest-100 dark:bg-forest-900 rounded-full flex items-center justify-center">
                  <Heart className="h-6 w-6 text-forest-600 dark:text-forest-400" />
                </div>
                <div>
                  <h5 className="font-semibold text-coffee-800 dark:text-coffee-200 mb-2">
                    Impact Social
                  </h5>
                  <p className="text-gray-600 dark:text-gray-300">
                    Nos partenariats permettent aux producteurs d'investir dans leurs 
                    communautés et d'améliorer leurs conditions de vie.
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="flex-shrink-0 w-12 h-12 bg-cream-100 dark:bg-cream-900 rounded-full flex items-center justify-center">
                  <Globe className="h-6 w-6 text-cream-600 dark:text-cream-400" />
                </div>
                <div>
                  <h5 className="font-semibold text-coffee-800 dark:text-coffee-200 mb-2">
                    Neutralité Carbone
                  </h5>
                  <p className="text-gray-600 dark:text-gray-300">
                    Nous compensons 100% de nos émissions de CO2 et utilisons 
                    uniquement des énergies renouvelables dans nos locaux.
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="relative"
          >
            <img
              src="https://images.unsplash.com/photo-1442512595331-e89e73853f31?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80"
              alt="Café durable et éthique"
              className="w-full h-[500px] object-cover rounded-2xl shadow-2xl"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-forest-900/20 to-transparent rounded-2xl"></div>
          </motion.div>
        </div>

        {/* Initiatives Grid */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
          className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-20"
        >
          {initiatives.map((initiative, index) => (
            <motion.div
              key={initiative.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="text-center group"
            >
              <div className="inline-flex items-center justify-center w-16 h-16 bg-coffee-100 dark:bg-coffee-900 rounded-full mb-6 group-hover:bg-coffee-200 dark:group-hover:bg-coffee-800 transition-colors duration-300">
                <initiative.icon className="h-8 w-8 text-coffee-600 dark:text-coffee-400" />
              </div>
              <h4 className="text-xl font-semibold text-coffee-800 dark:text-coffee-200 mb-3">
                {initiative.title}
              </h4>
              <p className="text-gray-600 dark:text-gray-300 mb-4">
                {initiative.description}
              </p>
              <div className="text-sm font-semibold text-coffee-600 dark:text-coffee-400">
                {initiative.stats}
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Impact Stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: true }}
          className="bg-white dark:bg-gray-900 rounded-2xl p-8 md:p-12 shadow-xl"
        >
          <div className="text-center mb-12">
            <h4 className="text-2xl font-serif font-bold text-coffee-800 dark:text-coffee-200 mb-4">
              Notre Impact en Chiffres
            </h4>
            <p className="text-gray-600 dark:text-gray-300">
              Des résultats concrets qui font la différence
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {impact.map((item, index) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center"
              >
                <div className="text-3xl md:text-4xl font-bold text-coffee-600 dark:text-coffee-400 mb-2">
                  {item.number}
                  {item.unit && <span className="text-lg">{item.unit}</span>}
                </div>
                <div className="text-sm text-gray-600 dark:text-gray-400">
                  {item.label}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          viewport={{ once: true }}
          className="text-center mt-16"
        >
          <p className="text-lg text-gray-600 dark:text-gray-300 mb-6">
            Rejoignez-nous dans notre mission pour un café plus durable
          </p>
          <div className="flex flex-col items-center space-y-4">
            <button 
              className="btn-primary text-lg px-8 py-4"
              onClick={() => setShowPopup(true)}
            >
              Découvrir nos initiatives
            </button>
            {/* Pop-up pour l'étude, affiché lors du clic sur le bouton */}
            {showPopup && (
              <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
                <div className="bg-white dark:bg-gray-900 rounded-xl shadow-2xl p-8 max-w-lg w-full relative">
                  <button
                    className="absolute top-3 right-3 text-gray-500 hover:text-coffee-600 dark:hover:text-coffee-400 text-2xl"
                    onClick={() => setShowPopup(false)}
                    aria-label="Fermer"
                  >
                    &times;
                  </button>
                  <h5 className="text-xl font-bold mb-4 text-coffee-700 dark:text-coffee-200">Étude sur le compost innovant</h5>
                  <p className="text-base text-gray-700 dark:text-gray-200 mb-4">
                    Nous avons financé une étude sur la production de fumier ultra puissant à base de déchets de dépulpage, mélangés avec des feuillets séchés de plants d'haricots ; un véritable changement de paradigme pour la production agricole.
                  </p>
                  <a
                    href="https://www.researchgate.net/publication/357605121_Vegetable_Yield_responses_to_Coffee_pulp_Co-composted_with_Effective_Microorganisms_EM_and_bean_Phaseolus_vulgaris_L_Crop_Residues"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-coffee-600 dark:text-coffee-400 underline"
                  >
                    En savoir plus sur l'étude
                  </a>
                </div>
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Sustainability 