/**
 * AssessmentPage — Multi-step wizard: Resume → Questions → Voice
 */
const AssessmentPage = ({ onComplete, onBack }) => {
  const [step, setStep] = React.useState(1);
  const [resumeAnalysis, setResumeAnalysis] = React.useState(null);
  const [answers, setAnswers] = React.useState(null);

  const handleResumeComplete = (analysis) => {
    setResumeAnalysis(analysis);
    setStep(2);
  };

  const handleQuestionsComplete = (ans) => {
    setAnswers(ans);
    setStep(3);
  };

  const handleVoiceComplete = (voiceScore) => {
    const resumeScore = resumeAnalysis ? resumeAnalysis.score : 50;
    const result = ScoringEngine.generateResult(resumeScore, answers, voiceScore);
    result.resumeAnalysis = resumeAnalysis;
    Storage.saveResult(result);
    onComplete(result);
  };

  return React.createElement('div', { className: 'min-h-screen gradient-bg-hero py-8 px-4' },
    // Navbar
    React.createElement('div', { className: 'max-w-4xl mx-auto mb-8' },
      React.createElement('button', {
        onClick: onBack,
        className: 'flex items-center gap-2 text-gray-400 hover:text-white transition-colors text-sm'
      }, React.createElement(Icon, { name: 'arrow-left', size: 16 }), 'Back to Home')
    ),

    // Logo
    React.createElement('div', { className: 'text-center mb-8' },
      React.createElement('div', { className: 'inline-flex items-center gap-2' },
        React.createElement(Icon, { name: 'radar', size: 24, color: '#00D4FF' }),
        React.createElement('span', { className: 'text-lg font-bold font-display gradient-text' }, 'Interview Radar AI')
      )
    ),

    // Step progress
    React.createElement(StepProgress, { currentStep: step }),

    // Step content
    React.createElement('div', { className: 'max-w-4xl mx-auto' },
      step === 1 && React.createElement(ResumeUpload, { onComplete: handleResumeComplete }),
      step === 2 && React.createElement(QuickQuestions, { onComplete: handleQuestionsComplete }),
      step === 3 && React.createElement(VoiceIntro, { onComplete: handleVoiceComplete })
    )
  );
};
window.AssessmentPage = AssessmentPage;
