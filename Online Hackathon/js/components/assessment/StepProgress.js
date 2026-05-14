/**
 * StepProgress — Animated step indicator for assessment flow
 */
const StepProgress = ({ currentStep, totalSteps = 3 }) => {
  const labels = ['Upload Resume', 'Quick Questions', 'Voice Intro'];
  return React.createElement('div', { className: 'flex items-center justify-center gap-0 w-full max-w-lg mx-auto mb-10' },
    ...Array.from({ length: totalSteps }, (_, i) => {
      const stepNum = i + 1;
      const isActive = stepNum === currentStep;
      const isCompleted = stepNum < currentStep;
      return React.createElement(React.Fragment, { key: i },
        React.createElement('div', { className: 'flex flex-col items-center gap-2' },
          React.createElement('div', { className: `step-dot ${isCompleted ? 'completed' : isActive ? 'active' : 'inactive'}` },
            isCompleted ? '✓' : stepNum
          ),
          React.createElement('span', { className: `text-xs font-medium ${isActive ? 'text-white' : 'text-gray-500'}` }, labels[i])
        ),
        i < totalSteps - 1 && React.createElement('div', { className: `step-line mx-2 ${isCompleted ? 'completed' : ''}` })
      );
    })
  );
};
window.StepProgress = StepProgress;
