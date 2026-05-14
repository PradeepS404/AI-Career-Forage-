/**
 * FeaturesGrid — 6 feature cards with icons
 */
const FeaturesGrid = () => {
  const features = [
    { icon: 'file-search', title: 'AI Resume Analysis', desc: 'Extracts skills, projects, and achievements. Scores your resume quality instantly.' },
    { icon: 'brain', title: 'Smart Scoring Engine', desc: 'Weighted formula across 5 dimensions for accurate readiness measurement.' },
    { icon: 'mic', title: 'Voice Confidence Check', desc: 'Optional 30-second voice intro to assess communication and confidence.' },
    { icon: 'bar-chart-3', title: 'Visual Dashboard', desc: 'Radar charts, progress bars, and detailed breakdowns of your performance.' },
    { icon: 'lightbulb', title: 'Personalized Tips', desc: 'AI-generated improvement plan with prioritized, actionable recommendations.' },
    { icon: 'repeat', title: 'Track Progress', desc: 'Retake assessments and visualize your improvement over time.' },
  ];

  return React.createElement('section', { className: 'py-24 px-4 gradient-bg-section' },
    React.createElement('div', { className: 'max-w-6xl mx-auto' },
      React.createElement('div', { className: 'text-center mb-16' },
        React.createElement('span', { className: 'text-sm font-semibold text-neon-blue uppercase tracking-wider' }, 'Features'),
        React.createElement('h2', { className: 'text-3xl md:text-4xl font-bold font-display mt-3 text-white' }, 'Everything You Need'),
        React.createElement('p', { className: 'text-gray-400 mt-4 max-w-xl mx-auto' }, 'A complete interview readiness toolkit — powered by smart algorithms.')
      ),
      React.createElement('div', { className: 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6' },
        ...features.map((f, i) =>
          React.createElement(Card, { key: i, className: 'p-6 group' },
            React.createElement('div', { className: 'w-12 h-12 mb-4 rounded-xl bg-gradient-to-br from-purple-600/20 to-cyan-500/20 flex items-center justify-center border border-white/5 group-hover:border-cyan-500/30 transition-colors' },
              React.createElement(Icon, { name: f.icon, size: 22, color: '#00D4FF' })
            ),
            React.createElement('h3', { className: 'text-lg font-semibold text-white mb-2' }, f.title),
            React.createElement('p', { className: 'text-gray-400 text-sm leading-relaxed' }, f.desc)
          )
        )
      )
    )
  );
};
window.FeaturesGrid = FeaturesGrid;
