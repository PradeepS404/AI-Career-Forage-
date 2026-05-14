/**
 * ScoreMeter Component — Animated circular SVG gauge
 */
const ScoreMeter = ({ score = 0, size = 200, strokeWidth = 10, label = '' }) => {
  const [displayScore, setDisplayScore] = React.useState(0);
  const [offset, setOffset] = React.useState(440);
  const radius = (size - strokeWidth * 2) / 2;
  const circumference = 2 * Math.PI * radius;

  React.useEffect(() => {
    const targetOffset = circumference - (score / 100) * circumference;
    const timer = setTimeout(() => setOffset(targetOffset), 200);
    // Animate counter
    let start = 0;
    const duration = 2000;
    const startTime = Date.now();
    const animate = () => {
      const elapsed = Date.now() - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplayScore(Math.round(eased * score));
      if (progress < 1) requestAnimationFrame(animate);
    };
    setTimeout(animate, 200);
    return () => clearTimeout(timer);
  }, [score, circumference]);

  const color = ScoringEngine.getScoreColor(score);
  const [grad1, grad2] = ScoringEngine.getScoreGradient(score);
  const gradId = `scoreGrad${score}`;

  return React.createElement('div', { className: 'relative inline-flex items-center justify-center' },
    React.createElement('svg', { width: size, height: size, className: 'score-ring' },
      React.createElement('defs', null,
        React.createElement('linearGradient', { id: gradId, x1: '0%', y1: '0%', x2: '100%', y2: '100%' },
          React.createElement('stop', { offset: '0%', stopColor: grad1 }),
          React.createElement('stop', { offset: '100%', stopColor: grad2 })
        )
      ),
      React.createElement('circle', { cx: size/2, cy: size/2, r: radius, className: 'score-ring-bg', strokeWidth }),
      React.createElement('circle', {
        cx: size/2, cy: size/2, r: radius,
        className: 'score-ring-fill',
        stroke: `url(#${gradId})`,
        strokeWidth,
        strokeDasharray: circumference,
        strokeDashoffset: offset,
        style: { filter: `drop-shadow(0 0 8px ${color}40)` }
      })
    ),
    React.createElement('div', { className: 'absolute inset-0 flex flex-col items-center justify-center' },
      React.createElement('span', { className: 'text-5xl font-bold font-display', style: { color } }, displayScore),
      React.createElement('span', { className: 'text-gray-400 text-sm mt-1' }, '/ 100'),
      label && React.createElement('span', { className: 'text-xs mt-2 font-semibold px-3 py-1 rounded-full', style: { color, background: `${color}15` } }, label)
    )
  );
};
window.ScoreMeter = ScoreMeter;
