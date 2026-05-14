/**
 * CategoryBreakdown — 5 category cards with animated progress bars
 */
const CategoryBreakdown = ({ categories }) => {
  const icons = { resume: 'file-text', technical: 'code', communication: 'mic', portfolio: 'globe', confidence: 'zap' };

  return React.createElement('div', { className: 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 mb-8' },
    ...Object.entries(categories).map(([key, cat]) =>
      React.createElement(Card, { key, hover: false, className: 'p-5' },
        React.createElement('div', { className: 'flex items-center gap-2 mb-3' },
          React.createElement('div', { className: 'w-8 h-8 rounded-lg flex items-center justify-center', style: { background: `${ScoringEngine.getScoreColor(cat.score)}15` } },
            React.createElement(Icon, { name: icons[key] || 'star', size: 16, color: ScoringEngine.getScoreColor(cat.score) })
          ),
          React.createElement('span', { className: 'text-sm font-medium text-gray-300' }, cat.label)
        ),
        React.createElement('div', { className: 'text-2xl font-bold font-display mb-2', style: { color: ScoringEngine.getScoreColor(cat.score) } }, cat.score),
        React.createElement(ProgressBar, { value: cat.score, showPercent: false, height: 'h-1.5' }),
        React.createElement('div', { className: 'text-xs text-gray-500 mt-2' }, `Weight: ${cat.weight}%`)
      )
    )
  );
};
window.CategoryBreakdown = CategoryBreakdown;
