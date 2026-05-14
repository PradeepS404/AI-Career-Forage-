/**
 * FeedbackCards — AI-generated improvement tips with priority badges
 */
const FeedbackCards = ({ result }) => {
  const tips = FeedbackGenerator.generate(result);
  const [visibleCount, setVisibleCount] = React.useState(4);

  return React.createElement('div', { className: 'glass-card-static p-6' },
    React.createElement('h3', { className: 'text-lg font-semibold text-white mb-6 flex items-center gap-2' },
      React.createElement(Icon, { name: 'lightbulb', size: 20, color: '#F59E0B' }),
      'Personalized Improvement Plan'
    ),
    React.createElement('div', { className: 'space-y-3' },
      ...tips.slice(0, visibleCount).map((tip, i) =>
        React.createElement('div', {
          key: i,
          className: 'flex items-start gap-4 p-4 rounded-xl bg-white/3 border border-white/5 hover:border-white/10 transition-colors',
          style: { animationDelay: `${i * 100}ms` }
        },
          React.createElement('div', { className: 'w-10 h-10 shrink-0 rounded-lg flex items-center justify-center', style: { background: FeedbackGenerator.getPriorityBg(tip.priority) } },
            React.createElement(Icon, { name: tip.icon || 'zap', size: 18, color: FeedbackGenerator.getPriorityColor(tip.priority) })
          ),
          React.createElement('div', { className: 'flex-1' },
            React.createElement('div', { className: 'flex items-center gap-2 mb-1' },
              React.createElement(Badge, { text: tip.priority, variant: tip.priority.toLowerCase() }),
              React.createElement('span', { className: 'text-xs text-gray-500' }, tip.category)
            ),
            React.createElement('p', { className: 'text-gray-300 text-sm leading-relaxed' }, tip.text)
          )
        )
      )
    ),
    tips.length > visibleCount && React.createElement('button', {
      onClick: () => setVisibleCount(tips.length),
      className: 'mt-4 text-sm text-purple-400 hover:text-purple-300 flex items-center gap-1 mx-auto transition-colors'
    }, 'Show all tips ', React.createElement(Icon, { name: 'chevron-down', size: 14 }))
  );
};
window.FeedbackCards = FeedbackCards;
