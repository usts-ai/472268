import React, { useState } from 'react';
import { motion } from 'framer-motion';

interface NumberSubmissionProps {
  onSubmit: (number: number) => void;
}

const NumberSubmission: React.FC<NumberSubmissionProps> = ({ onSubmit }) => {
  const [number, setNumber] = useState<string>('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const num = parseInt(number);
    if (num >= 1 && num <= 1000) {
      setIsSubmitting(true);
      setTimeout(() => {
        onSubmit(num);
        setNumber('');
        setIsSubmitting(false);
      }, 500);
    }
  };

  return (
    <motion.div
      id="participer"
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5 }}
      className="max-w-md mx-auto"
    >
      <div className="bg-gradient-to-br from-purple-900/50 to-indigo-900/50 backdrop-blur-lg rounded-2xl p-6 md:p-8 border border-purple-500/30 shadow-2xl">
        <motion.h2
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="text-2xl md:text-3xl font-bold mb-6 text-center bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent"
        >
          Soumettez votre nombre
        </motion.h2>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label
              htmlFor="number"
              className="block text-sm font-medium text-gray-300 mb-2"
            >
              Choisissez un nombre entre 1 et 1000
            </label>
            <motion.input
              whileFocus={{ scale: 1.02 }}
              type="number"
              id="number"
              min="1"
              max="1000"
              value={number}
              onChange={(e) => setNumber(e.target.value)}
              className="w-full px-4 py-3 bg-black/50 border border-purple-500/50 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all"
              placeholder="Entrez un nombre..."
              required
            />
          </div>

          <motion.button
            type="submit"
            disabled={isSubmitting || !number}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="w-full py-3 px-6 bg-gradient-to-r from-purple-600 to-pink-600 rounded-lg font-semibold text-white shadow-lg hover:shadow-purple-500/50 transition-all disabled:opacity-50 disabled:cursor-not-allowed relative overflow-hidden"
          >
            <motion.span
              className="relative z-10"
              animate={isSubmitting ? { opacity: 0 } : { opacity: 1 }}
            >
              {isSubmitting ? 'Envoi en cours...' : 'Soumettre ✨'}
            </motion.span>
            {isSubmitting && (
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-purple-700 to-pink-700"
                initial={{ x: '-100%' }}
                animate={{ x: '100%' }}
                transition={{
                  repeat: Infinity,
                  duration: 1,
                  ease: 'linear',
                }}
              />
            )}
          </motion.button>
        </form>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="text-sm text-gray-400 text-center mt-4"
        >
          Votre nombre sera ajouté à la somme totale
        </motion.p>
      </div>
    </motion.div>
  );
};

export default NumberSubmission;
