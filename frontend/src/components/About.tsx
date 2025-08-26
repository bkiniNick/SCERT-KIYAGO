import React from 'react'
import { motion } from 'framer-motion'
import { Heart, Award, Users, Leaf, Trophy } from 'lucide-react'

const About: React.FC = () => {
  const values = [
    {
      icon: Heart,
      title: 'Passion',
      description: 'Notre amour du café se reflète dans chaque grain que nous sélectionnons.'
    },
    {
      icon: Award,
      title: 'Excellence',
      description: 'Nous visons la perfection dans chaque étape de notre processus.'
    },
    {
      icon: Users,
      title: 'Coopérative',
      description: 'Nous soutenons les producteurs locaux et créons des liens durables.'
    },
    {
      icon: Leaf,
      title: 'Éco-responsable',
      description: 'Nous nous engageons pour un avenir plus vert et responsable.'
    }
  ]

  return (
    <section id="about" className="section-padding bg-white dark:bg-gray-900">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Achievement Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <div className="bg-gradient-to-r from-yellow-50 to-orange-50 dark:from-yellow-900/20 dark:to-orange-900/20 rounded-2xl p-8 md:p-12 border border-yellow-200 dark:border-yellow-800">
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
              className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-r from-yellow-400 to-yellow-600 rounded-full mb-6 shadow-lg"
            >
              <Trophy className="h-10 w-10 text-white" />
            </motion.div>
            
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              viewport={{ once: true }}
              className="text-3xl md:text-4xl font-serif font-bold text-coffee-800 dark:text-coffee-200 mb-4"
            >
               2ème Place 2024
            </motion.h2>
            
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              viewport={{ once: true }}
              className="text-xl text-coffee-700 dark:text-coffee-300 mb-2"
            >
              Compétition Nationale des Meilleurs Cafés du Burundi
            </motion.p>
            
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.8 }}
              viewport={{ once: true }}
              className="text-lg text-gray-600 dark:text-gray-300 max-w-3xl mx-auto"
            >
              Notre station de dépulpage et lavage a été reconnue pour son excellence 
              et sa qualité exceptionnelle dans la transformation du café.
            </motion.p>
          </div>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              viewport={{ once: true }}
              className="mb-6"
            >
              <h2 className="text-sm font-semibold text-coffee-600 dark:text-coffee-400 uppercase tracking-wide">
                Notre Histoire
              </h2>
              <h3 className="text-3xl md:text-4xl font-serif font-bold text-coffee-800 dark:text-coffee-200 mt-2">
                Une coopérative burundaise depuis 2013
              </h3>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              viewport={{ once: true }}
              className="text-lg text-gray-600 dark:text-gray-300 mb-6"
            >
              SCERT KIYAGO est née au cœur du Burundi, terre de café d'exception. 
              Notre coopérative rassemble des producteurs passionnés qui partagent 
              la même vision : exporter le meilleur café du Burundi tout en préservant 
              notre environnement et en soutenant nos communautés locales.
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              viewport={{ once: true }}
              className="text-lg text-gray-600 dark:text-gray-300 mb-8"
            >
              Notre mission est d'exporter le meilleur café du Burundi vers le monde entier, 
              tout en respectant l'environnement et en soutenant les communautés 
              de producteurs qui nous fournissent ces grains exceptionnels.
            </motion.p>

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.8 }}
              viewport={{ once: true }}
              className="grid grid-cols-2 gap-6"
            >
              <div className="text-center p-4 bg-cream-50 dark:bg-gray-800 rounded-lg">
                <div className="text-3xl font-bold text-coffee-600 dark:text-coffee-400">12</div>
                <div className="text-sm text-gray-600 dark:text-gray-400">Années d'expérience</div>
              </div>
              <div className="text-center p-4 bg-cream-50 dark:bg-gray-800 rounded-lg">
                <div className="text-3xl font-bold text-coffee-600 dark:text-coffee-400">100%</div>
                <div className="text-sm text-gray-600 dark:text-gray-400">Éco-responsable</div>
              </div>
            </motion.div>
          </motion.div>

          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1442512595331-e89e73853f31?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80"
                alt="Notre équipe SCERT KIYAGO au Burundi"
                className="w-full h-[600px] object-cover rounded-2xl shadow-2xl"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent rounded-2xl"></div>
            </div>
          </motion.div>
        </div>

        {/* Values Section */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
          className="mt-24"
        >
          <div className="text-center mb-16">
            <h3 className="text-3xl md:text-4xl font-serif font-bold text-coffee-800 dark:text-coffee-200 mb-4">
              Nos Valeurs
            </h3>
            <p className="text-lg text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
              Ces principes guident chacune de nos décisions et nous aident à créer 
              des expériences exceptionnelles pour nos clients tout en préservant notre environnement.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center group"
              >
                <div className="inline-flex items-center justify-center w-16 h-16 bg-coffee-100 dark:bg-coffee-900 rounded-full mb-6 group-hover:bg-coffee-200 dark:group-hover:bg-coffee-800 transition-colors duration-300">
                  <value.icon className="h-8 w-8 text-coffee-600 dark:text-coffee-400" />
                </div>
                <h4 className="text-xl font-semibold text-coffee-800 dark:text-coffee-200 mb-3">
                  {value.title}
                </h4>
                <p className="text-gray-600 dark:text-gray-300">
                  {value.description}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default About 