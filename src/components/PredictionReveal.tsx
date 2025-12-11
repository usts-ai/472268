import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface PredictionRevealProps {
  prediction: number | null;
  showPrediction: boolean;
  onReveal: () => void;
  totalSum: number;
}

const PredictionReveal: React.FC<PredictionRevealProps> = ({
  prediction,
  showPrediction,
  onReveal,
  totalSum,
}) => {
  return (
    <motion.div
      id="prediction"
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="max-w-2xl mx-auto"
    >
      <div className="bg-gradient-to-br from-pink-900/50 to-purple-900/50 backdrop-blur-lg rounded-2xl p-6 md:p-8 border border-pink-500/30 shadow-2xl text-center">
        <motion.h2
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-2xl md:text-3xl font-bold mb-6 bg-gradient-to-r from-pink-400 to-purple-400 bg-clip-text text-transparent"
        >
          La Prédiction du Magicien
        </motion.h2>

        {!showPrediction ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            className="space-y-6"
          >
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="relative"
            >
              <img
                src="https://images.unsplash.com/photo-1518709268805-4e9042af2176?w=400&h=300&fit=crop"
                alt="Enveloppe scellée"
                className="w-full max-w-xs mx-auto rounded-lg shadow-2xl border-4 border-yellow-500/50"
              />
              <motion.div
                className="absolute inset-0 flex items-center justify-center"
                animate={{
                  boxShadow: [
                    '0 0 20px rgba(255, 215, 0, 0.5)',
                    '0 0 40px rgba(255, 215, 0, 0.8)',
                    '0 0 20px rgba(255, 215, 0, 0.5)',
                  ],
                }}
                transition={{
                  repeat: Infinity,
                  duration: 2,
                }}
              />
            </motion.div>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="text-gray-300 text-lg"
            >
              L'enveloppe scellée contient la prédiction du magicien...
            </motion.p>

            <motion.button
              onClick={onReveal}
              disabled={totalSum === 0}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 bg-gradient-to-r from-pink-600 to-purple-600 rounded-lg font-semibold text-white shadow-lg hover:shadow-pink-500/50 transition-all disabled:opacity-50 disabled:cursor-not-allowed relative overflow-hidden"
            >
              <span className="relative z-10">Révéler la Prédiction ✨</span>
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-pink-700 to-purple-700"
                animate={{
                  x: ['-100%', '100%'],
                }}
                transition={{
                  repeat: Infinity,
                  duration: 2,
                  ease: 'linear',
                }}
              />
            </motion.button>
          </motion.div>
        ) : (
          <AnimatePresence mode="wait">
            <motion.div
              key="revealed"
              initial={{ opacity: 0, scale: 0.5, rotateY: 180 }}
              animate={{ opacity: 1, scale: 1, rotateY: 0 }}
              exit={{ opacity: 0, scale: 0.5, rotateY: -180 }}
              transition={{ duration: 0.8, type: 'spring' }}
              className="space-y-6"
            >
              <motion.div
                animate={{
                  scale: [1, 1.1, 1],
                  boxShadow: [
                    '0 0 20px rgba(255, 215, 0, 0.5)',
                    '0 0 60px rgba(255, 215, 0, 1)',
                    '0 0 20px rgba(255, 215, 0, 0.5)',
                  ],
                }}
                transition={{
                  repeat: Infinity,
                  duration: 2,
                }}
                className="bg-gradient-to-br from-yellow-400 via-pink-500 to-purple-600 rounded-2xl p-8 md:p-12 shadow-2xl"
              >
                <motion.p
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                  className="text-lg md:text-xl text-white/90 mb-4"
                >
                  La prédiction était...
                </motion.p>
                <motion.p
                  key={prediction}
                  initial={{ scale: 0, rotate: -180 }}
                  animate={{ scale: 1, rotate: 0 }}
                  transition={{
                    type: 'spring',
                    stiffness: 200,
                    delay: 0.5,
                  }}
                  className="text-5xl md:text-7xl font-bold text-white mb-4"
                >
                  {prediction}
                </motion.p>
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.8 }}
                  className="mt-6"
                >
                  {prediction === totalSum ? (
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ delay: 1, type: 'spring' }}
                      className="inline-block bg-green-500/20 border-2 border-green-400 rounded-lg px-6 py-3"
                    >
                      <p className="text-green-300 font-semibold text-lg">
                        🎉 Exactement ! La magie opère ! 🎉
                      </p>
                    </motion.div>
                  ) : (
                    <motion.p
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="text-white/80"
                    >
                      La somme totale est : {totalSum}
                    </motion.p>
                  )}
                </motion.div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.2 }}
                className="flex justify-center"
              >
                <img
                  src="https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?w=300&h=200&fit=crop"
                  alt="Magicien"
                  className="w-32 h-32 md:w-40 md:h-40 rounded-full object-cover border-4 border-purple-500 shadow-xl"
                />
              </motion.div>
            </motion.div>
          </AnimatePresence>
        )}
      </div>
    </motion.div>
  );
};

export default PredictionReveal;
