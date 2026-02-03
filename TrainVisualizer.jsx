import React, { useState } from 'react';
import { motion } from 'framer-motion';   // ✅ Import ONCE, at the top
import './App.css';

// Sample data (you can replace this with your own algorithm output)
const sampleData = [
  { id: 'Rajdhani Express', priority: 1, predicted_delay: 2, recommendation: 'Proceed' },
  { id: 'Shatabdi Express', priority: 3, predicted_delay: 5, recommendation: 'Hold' },
  { id: 'Duronto Express', priority: 2, predicted_delay: 1, recommendation: 'Reroute' },
  { id: 'Vande Bharat Express', priority: 1, predicted_delay: 3, recommendation: 'Proceed' },
  { id: 'Garib Rath Express', priority: 2, predicted_delay: 4, recommendation: 'Hold' },
];



export default function TrainVisualizer({ trains = sampleData }) {
  const [step, setStep] = useState(0);

  // Sort logic: by priority first, then delay
  const sorted = [...trains].sort((a, b) => {
    if (a.priority === b.priority) {
      return a.predicted_delay - b.predicted_delay;
    }
    return a.priority - b.priority;
  });

  const currentTrains = sorted.slice(0, step + 1);

  return (
    <div className="visualizer-container">
      <h1>🚆 Train Algorithm Visualizer</h1>
      <div className="train-list">
        {currentTrains.map((train, index) => (
          <motion.div
            key={train.id}
            className={`train-card ${train.recommendation.toLowerCase()}`}
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.2 }}
          >
            <h2>{train.id}</h2>
            <p>Priority: {train.priority}</p>
            <p>Delay: {train.predicted_delay} min</p>
            <p>Recommendation: {train.recommendation}</p>
          </motion.div>
        ))}
      </div>

      <div className="controls">
        <button
          onClick={() => setStep((s) => Math.max(s - 1, 0))}
          disabled={step === 0}
        >
          Prev
        </button>
        <button
          onClick={() => setStep((s) => Math.min(s + 1, sorted.length - 1))}
          disabled={step === sorted.length - 1}
        >
          Next
        </button>
        <button onClick={() => setStep(0)}>Reset</button>
      </div>
    </div>
  );
}
