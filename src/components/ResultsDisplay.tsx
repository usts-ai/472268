import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface Submission {
  id: string;
  number: number;
  timestamp: number;
}

interface ResultsDisplayProps {
  submissions: Submission[];
  totalSum: number;
}

const ResultsDisplay: React.FC<ResultsDisplayProps> = ({
  submissions,
  totalSum,
}) => {
  return (
    <motion.div
      id="resultats"
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="max-w-4xl mx-auto"
    >
      <div className="bg-gradient-to-br from-indigo-900/50 to-purple-900/50 backdrop-blur-lg rounded-2xl p-6 md:p-8 border border-indigo-500/30 shadow-2xl">
        <motion.h2
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-2xl md:text-3xl font-bold mb-6 text-center bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent"
        >
          Résultats en Temps Réel
        </motion.h2>

        {/* Total Sum Display */}
        <motion.div
          key={totalSum}
          initial={{ scale: 1.2, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: 'spring', stiffness: 200 }}
          className="mb-8 text-center"
        >
          <div className="inline-block bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl p-6 md:p-8 shadow-2xl">
            <p className="text-sm md:text-base text-gray-300 mb-2">
              Somme Totale
            </p>
            <motion.p
              key={totalSum}
              initial={{ scale: 0.5 }}
              animate={{ scale: 1 }}
              className="text-4xl md:text-6xl font-bold text-white"
            >
              {totalSum}
            </motion.p>
          </div>
        </motion.div>

        {/* Submissions List */}
        <div className="space-y-3 max-h-96 overflow-y-auto">
          <AnimatePresence mode="popLayout">
            {submissions.length === 0 ? (
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-center text-gray-400 py-8"
              >
                Aucune soumission pour le moment...
              </motion.p>
            ) : (
              submissions.map((submission, index) => (
                <motion.div
                  key={submission.id}
                  initial={{ opacity: 0, x: -50, scale: 0.8 }}
                  animate={{ opacity: 1, x: 0, scale: 1 }}
                  exit={{ opacity: 0, x: 50, scale: 0.8 }}
                  transition={{
                    delay: index * 0.1,
                    type: 'spring',
                    stiffness: 200,
                  }}
                  className="bg-black/30 rounded-lg p-4 border border-purple-500/20 hover:border-purple-500/50 transition-all"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ delay: index * 0.1 + 0.2 }}
                        className="w-8 h-8 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full flex items-center justify-center text-white font-bold"
                      >
                        {index + 1}
                      </motion.div>
                      <span className="text-gray-300">
                        Soumission #{index + 1}
                      </span>
                    </div>
                    <motion.span
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{
                        delay: index * 0.1 + 0.3,
                        type: 'spring',
                        stiffness: 300,
                      }}
                      className="text-2xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent"
                    >
                      +{submission.number}
                    </motion.span>
                  </div>
                </motion.div>
              ))
            )}
          </AnimatePresence>
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="text-sm text-gray-400 text-center mt-6"
        >
          {submissions.length} soumission{submissions.length > 1 ? 's' : ''}{' '}
          reçue{submissions.length > 1 ? 's' : ''}
        </motion.p>
      </div>
    </motion.div>
  );
};

export default ResultsDisplay;
