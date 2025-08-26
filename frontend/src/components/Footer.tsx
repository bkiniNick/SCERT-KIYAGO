import React from 'react'
import { motion } from 'framer-motion'
import { Coffee, Mail, Phone, MapPin, Facebook, Instagram, Twitter, Youtube } from 'lucide-react'

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear()

  const footerLinks = {
    company: [
      { name: 'À propos', href: '#about' },
      { name: 'Notre histoire', href: '#about' },
      { name: 'Équipe', href: '#about' }
    ],
    products: [
      { name: 'Nos cafés', href: '#coffees' },
      { name: 'Nouveautés', href: '#coffees' },
      { name: 'Meilleures ventes', href: '#coffees' }
   
    ]
  }

  const socialLinks = [
    { icon: Facebook, href: '#', label: 'Facebook' },
    { icon: Instagram, href: '#', label: 'Instagram' },
    { icon: Twitter, href: '#', label: 'Twitter' },
    { icon: Youtube, href: '#', label: 'YouTube' }
  ]

  return (
    <footer id="footer" className="bg-coffee-900 text-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Footer Content */}
        <div className="py-16">
          <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-8">
            {/* Brand */}
            <div className="lg:col-span-2">
              <motion.div 
                className="flex items-center space-x-2 mb-6"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
              >
                <Coffee className="h-8 w-8 text-coffee-300" />
                <span className="text-2xl font-serif font-bold text-coffee-100">
                  SCERT KIYAGO
                </span>
              </motion.div>
              
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 }}
                viewport={{ once: true }}
                className="text-coffee-200 mb-6 max-w-md"
              >
                Coopérative éco-responsable burundaise, nous exportons le meilleur café du Burundi. 
                Chaque tasse raconte une histoire de qualité, d'éthique et de durabilité.
              </motion.p>

              {/* Contact Info */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                viewport={{ once: true }}
                className="space-y-3"
              >
                <div className="flex items-center space-x-3">
                  <MapPin className="h-5 w-5 text-coffee-300" />
                  <span className="text-coffee-200">Burundi, Afrique de l'Est</span>
                </div>
                <div className="flex items-center space-x-3">
                  <Phone className="h-5 w-5 text-coffee-300" />
                  <span className="text-coffee-200">+257 79960164</span>
                </div>
                <div className="flex items-center space-x-3">
                  <Mail className="h-5 w-5 text-coffee-300" />
                  <span className="text-coffee-200">scertkiyago2@gmail.com</span>
                </div>
              </motion.div>
            </div>

            {/* Links */}
            {Object.entries(footerLinks).map(([category, links], categoryIndex) => (
              <motion.div
                key={category}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 + categoryIndex * 0.1 }}
                viewport={{ once: true }}
              >
                <h4 className="text-lg font-semibold text-coffee-100 mb-4 capitalize">
                  {category}
                </h4>
                <ul className="space-y-2">
                  {links.map((link) => (
                    <li key={link.name}>
                      <a
                        href={link.href}
                        className="text-coffee-200 hover:text-coffee-100 transition-colors duration-200"
                      >
                        {link.name}
                      </a>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>

       

        {/* Bottom Footer */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
          className="py-6 border-t border-coffee-800"
        >
          <div className="flex flex-col md:flex-row items-center justify-between space-y-4 md:space-y-0">
            {/* Copyright */}
            <div className="text-coffee-200 text-sm">
              © {currentYear} SCERT KIYAGO - Coopérative burundaise. Tous droits réservés.
            </div>

            {/* Social Links */}
            <div className="flex space-x-4">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  className="p-2 bg-coffee-800 hover:bg-coffee-700 rounded-lg transition-colors duration-200"
                  aria-label={social.label}
                >
                  <social.icon className="h-5 w-5 text-coffee-200" />
                </a>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </footer>
  )
}

export default Footer 