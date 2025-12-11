import React from 'react';
import { motion } from 'framer-motion';

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  const socialLinks = [
    { name: 'Facebook', icon: '📘', href: '#' },
    { name: 'Twitter', icon: '🐦', href: '#' },
    { name: 'Instagram', icon: '📷', href: '#' },
    { name: 'YouTube', icon: '▶️', href: '#' },
  ];

  return (
    <motion.footer
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="bg-black/60 backdrop-blur-md border-t border-purple-500/30 mt-16"
    >
      <div className="container mx-auto px-4 py-8 md:py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {/* About Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
          >
            <h3 className="text-xl font-bold mb-4 bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
              Magic Show
            </h3>
            <p className="text-gray-400 text-sm">
              Une expérience de magie interactive unique, où vous participez au
              spectacle en temps réel.
            </p>
          </motion.div>

          {/* Links Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <h3 className="text-xl font-bold mb-4 text-gray-300">Liens Rapides</h3>
            <ul className="space-y-2">
              {['Accueil', 'Participer', 'Résultats', 'Prédiction'].map(
                (link, index) => (
                  <li key={index}>
                    <motion.a
                      href={`#${link.toLowerCase()}`}
                      whileHover={{ x: 5, color: '#a855f7' }}
                      className="text-gray-400 hover:text-purple-400 transition-colors text-sm"
                    >
                      {link}
                    </motion.a>
                  </li>
                )
              )}
            </ul>
          </motion.div>

          {/* Social Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
          >
            <h3 className="text-xl font-bold mb-4 text-gray-300">
              Suivez-nous
            </h3>
            <div className="flex space-x-4">
              {socialLinks.map((social, index) => (
                <motion.a
                  key={index}
                  href={social.href}
                  whileHover={{ scale: 1.2, rotate: 5 }}
                  whileTap={{ scale: 0.9 }}
                  className="w-10 h-10 bg-gradient-to-br from-purple-600 to-pink-600 rounded-full flex items-center justify-center text-white text-lg hover:shadow-lg hover:shadow-purple-500/50 transition-all"
                  aria-label={social.name}
                >
                  {social.icon}
                </motion.a>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Bottom Bar */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="border-t border-purple-500/20 pt-6 text-center"
        >
          <p className="text-gray-400 text-sm">
            © {currentYear} Magic Show. Tous droits réservés.
          </p>
          <div className="flex justify-center space-x-4 mt-4 text-sm">
            <motion.a
              href="#"
              whileHover={{ color: '#a855f7' }}
              className="text-gray-500 hover:text-purple-400 transition-colors"
            >
              Mentions légales
            </motion.a>
            <span className="text-gray-500">|</span>
            <motion.a
              href="#"
              whileHover={{ color: '#a855f7' }}
              className="text-gray-500 hover:text-purple-400 transition-colors"
            >
              Politique de confidentialité
            </motion.a>
          </div>
        </motion.div>
      </div>
    </motion.footer>
  );
};

export default Footer;
