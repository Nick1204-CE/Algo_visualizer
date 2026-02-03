import React, { useState } from "react";
import "./TrainVisualizer.css"; // ✅ Make sure this path is correct

const TrainAlgorithmVisualizer = () => {
  const [step, setStep] = useState(0);

  // 🚂 Four trains with priorities, delays & final actions
  const initialTrains = [
    { name: "Shatabdi Express", priority: 1, delay: 5, action: "Proceed" },
    { name: "Garib Rath", priority: 2, delay: 10, action: "Proceed" },
    { name: "Rajdhani Express", priority: 3, delay: 15, action: "Hold" },
    { name: "Duronto Express", priority: 4, delay: 20, action: "Divert" },
  ];

  // Step-by-step instructions
  const steps = [
    {
      label: "STEP 1: INITIAL DATA",
      description: "All trains appear in random order with delays and no action.",
    },
    {
      label: "STEP 2: ASSIGN PRIORITY",
      description: "Priorities are assigned based on importance and schedules.",
    },
    {
      label: "STEP 3: SORT BY PRIORITY",
      description: "Trains are sorted so higher priority trains are at the left.",
    },
    {
      label: "STEP 4: APPLY ACTIONS",
      description: "Each train gets its recommendation: Proceed, Hold, or Divert.",
    },
  ];

  // Reorder trains at Step 3
  const currentTrains =
    step >= 3
      ? [...initialTrains].sort((a, b) => a.priority - b.priority)
      : [...initialTrains].sort(() => 0.5 - Math.random());

  const nextStep = () => setStep((prev) => Math.min(prev + 1, steps.length - 1));
  const prevStep = () => setStep((prev) => Math.max(prev - 1, 0));
  const resetSteps = () => setStep(0);

  return (
    <div className="visualizer-container">
      <h1 className="main-title">Train Algorithm Visualizer</h1>

      {/* Step Info */}
      <div className="step-indicator">
        <span className="step-label">{steps[step].label}</span>
        <span className="step-description">{steps[step].description}</span>
      </div>

      {/* Train Cards */}
      <div className="train-cards">
        {currentTrains.map((train, idx) => (
          <div
            key={idx}
            className={`train-card ${
              step === 3
                ? train.action.toLowerCase() // ✅ add color only at final step
                : ""
            }`}
          >
            <div className="train-name">{train.name}</div>
            <div className="train-priority">Priority: {train.priority}</div>
            <div className="train-delay">Delay: {train.delay} mins</div>
            <div className="train-action">
              {step === 3 ? `Action: ${train.action}` : "Action: Pending"}
            </div>
          </div>
        ))}
      </div>

      {/* Buttons */}
      <div className="button-group">
        <button
          onClick={prevStep}
          className="next-step-btn"
          disabled={step === 0}
        >
          Previous
        </button>

        <button
          onClick={nextStep}
          className="next-step-btn"
          disabled={step === steps.length - 1}
        >
          Next
        </button>

        <button onClick={resetSteps} className="next-step-btn">
          Reset
        </button>
      </div>
    </div>
  );
};

export default TrainAlgorithmVisualizer;
