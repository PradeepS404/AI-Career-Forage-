/**
 * ScoreOverview — Main circular score meter with confetti trigger
 */
const ScoreOverview = ({ result }) => {
  const [confettiFired, setConfettiFired] = React.useState(false);

  React.useEffect(() => {
    if (result.finalScore > 80 && !confettiFired && window.confetti) {
      setConfettiFired(true);
      setTimeout(() => {
        confetti({ particleCount: 150, spread: 80, origin: { y: 0.6 }, colors: ['#7C3AED', '#00D4FF', '#EC4899', '#10B981', '#F59E0B'] });
        setTimeout(() => confetti({ particleCount: 80, spread: 100, origin: { y: 0.5, x: 0.3 } }), 300);
        setTimeout(() => confetti({ particleCount: 80, spread: 100, origin: { y: 0.5, x: 0.7 } }), 600);
      }, 800);
    }
  }, [result.finalScore]);

  return React.createElement('div', { className: 'text-center mb-8' },
    React.createElement('div', { className: 'inline-block mb-6' },
      React.createElement(ScoreMeter, { score: result.finalScore, size: 220, strokeWidth: 12, label: result.level })
    ),
    React.createElement('h2', { className: 'text-3xl font-bold font-display text-white mb-2' }, 'Your Interview Readiness Score'),
    React.createElement('p', { className: 'text-gray-400' },
      result.finalScore > 80 ? '🎉 Outstanding! You\'re interview ready!' :
      result.finalScore > 65 ? '💪 Great progress! A few areas to polish.' :
      result.finalScore > 40 ? '📈 Good start! Focus on the improvement areas below.' :
      '🚀 Time to level up! Follow the personalized plan below.'
    )
  );
};
window.ScoreOverview = ScoreOverview;
