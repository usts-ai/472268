import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Header from '../components/Header';
import NumberSubmission from '../components/NumberSubmission';
import ResultsDisplay from '../components/ResultsDisplay';
import PredictionReveal from '../components/PredictionReveal';
import Footer from '../components/Footer';

interface Submission {
  id: string;
  number: number;
  timestamp: number;
}

const MagicShow: React.FC = () => {
  const [submissions, setSubmissions] = useState<Submission[]>([]);
  const [prediction, setPrediction] = useState<number | null>(null);
  const [showPrediction, setShowPrediction] = useState(false);
  const [totalSum, setTotalSum] = useState(0);

  // Mock: Simuler des soumissions en temps réel
  useEffect(() => {
    const interval = setInterval(() => {
      if (submissions.length < 10 && Math.random() > 0.7) {
        const newSubmission: Submission = {
          id: `sub-${Date.now()}-${Math.random()}`,
          number: Math.floor(Math.random() * 100) + 1,
          timestamp: Date.now(),
        };
        setSubmissions((prev) => [...prev, newSubmission]);
      }
    }, 2000);

    return () => clearInterval(interval);
  }, [submissions.length]);

  // Calculer la somme totale
  useEffect(() => {
    const sum = submissions.reduce((acc, sub) => acc + sub.number, 0);
    setTotalSum(sum);
    // La prédiction est toujours égale à la somme (magie !)
    if (sum > 0) {
      setPrediction(sum);
    }
  }, [submissions]);

  const handleNewSubmission = (number: number) => {
    const newSubmission: Submission = {
      id: `sub-${Date.now()}-${Math.random()}`,
      number,
      timestamp: Date.now(),
    };
    setSubmissions((prev) => [...prev, newSubmission]);
  };

  const handleRevealPrediction = () => {
    setShowPrediction(true);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-purple-900 to-indigo-900 text-white overflow-x-hidden">
      <Header />
      
      <main className="container mx-auto px-4 py-8 md:py-12">
        {/* Hero Section */}
        <motion.div
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12 md:mb-16"
        >
          <motion.h1
            initial={{ scale: 0.8 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
            className="text-4xl md:text-6xl font-bold mb-4 bg-gradient-to-r from-purple-400 via-pink-400 to-blue-400 bg-clip-text text-transparent"
          >
            Tour de Magie Interactif
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="text-lg md:text-xl text-gray-300 max-w-2xl mx-auto"
          >
            Participez à un spectacle de magie en direct. Soumettez votre nombre et découvrez la prédiction du magicien !
          </motion.p>
        </motion.div>

        {/* Section de soumission */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.8 }}
          className="mb-12"
        >
          <NumberSubmission onSubmit={handleNewSubmission} />
        </motion.div>

        {/* Section des résultats */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.8 }}
          className="mb-12"
        >
          <ResultsDisplay submissions={submissions} totalSum={totalSum} />
        </motion.div>

        {/* Section de révélation */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7, duration: 0.8 }}
          className="mb-12"
        >
          <PredictionReveal
            prediction={prediction}
            showPrediction={showPrediction}
            onReveal={handleRevealPrediction}
            totalSum={totalSum}
          />
        </motion.div>
      </main>

      <Footer />
    </div>
  );
};

export default MagicShow;
