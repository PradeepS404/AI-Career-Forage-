/**
 * ProgressBar Component — Animated fill with gradient
 */
const ProgressBar = ({ value = 0, max = 100, label = '', showPercent = true, color = null, height = 'h-3' }) => {
  const [width, setWidth] = React.useState(0);
  React.useEffect(() => { const t = setTimeout(() => setWidth((value / max) * 100), 100); return () => clearTimeout(t); }, [value, max]);
  const barColor = color || ScoringEngine.getScoreColor(value);

  return React.createElement('div', { className: 'w-full' },
    (label || showPercent) && React.createElement('div', { className: 'flex justify-between items-center mb-2' },
      label && React.createElement('span', { className: 'text-sm font-medium text-gray-300' }, label),
      showPercent && React.createElement('span', { className: 'text-sm font-semibold', style: { color: barColor } }, `${Math.round(value)}%`)
    ),
    React.createElement('div', { className: `w-full ${height} rounded-full bg-white/5 overflow-hidden` },
      React.createElement('div', {
        className: `${height} rounded-full progress-bar-fill`,
        style: { width: `${width}%`, background: `linear-gradient(90deg, ${barColor}, ${barColor}dd)` }
      })
    )
  );
};
window.ProgressBar = ProgressBar;
