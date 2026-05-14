/**
 * HowItWorks — 3-step visual flow
 */
const HowItWorks = () => {
  const steps = [
    { num: '01', title: 'Upload Resume', desc: 'Drop your PDF or DOCX — our AI extracts and analyzes your skills, projects, and achievements instantly.', icon: 'upload' },
    { num: '02', title: 'Answer 5 Questions', desc: 'Quick multiple-choice questions about your technical skills, communication confidence, and experience.', icon: 'clipboard-list' },
    { num: '03', title: 'Get Your Score', desc: 'Receive your Interview Readiness Score (0-100) with a detailed breakdown and personalized improvement plan.', icon: 'bar-chart-3' },
  ];

  return React.createElement('section', { id: 'how-it-works', className: 'py-24 px-4 gradient-bg-section' },
    React.createElement('div', { className: 'max-w-6xl mx-auto' },
      React.createElement('div', { className: 'text-center mb-16' },
        React.createElement('span', { className: 'text-sm font-semibold text-neon-blue uppercase tracking-wider' }, 'How It Works'),
        React.createElement('h2', { className: 'text-3xl md:text-4xl font-bold font-display mt-3 text-white' }, 'Three Simple Steps'),
        React.createElement('p', { className: 'text-gray-400 mt-4 max-w-xl mx-auto' }, 'From upload to actionable insights — all in under two minutes.')
      ),
      React.createElement('div', { className: 'grid grid-cols-1 md:grid-cols-3 gap-8' },
        ...steps.map((step, i) =>
          React.createElement(Card, { key: i, className: 'p-8 text-center group' },
            React.createElement('div', { className: 'w-16 h-16 mx-auto mb-6 rounded-2xl bg-gradient-to-br from-purple-600/20 to-cyan-500/20 flex items-center justify-center border border-white/5 group-hover:border-purple-500/30 transition-colors' },
              React.createElement(Icon, { name: step.icon, size: 28, color: '#00D4FF' })
            ),
            React.createElement('div', { className: 'text-xs font-bold text-purple-400 mb-2' }, `STEP ${step.num}`),
            React.createElement('h3', { className: 'text-xl font-semibold text-white mb-3' }, step.title),
            React.createElement('p', { className: 'text-gray-400 text-sm leading-relaxed' }, step.desc)
          )
        )
      )
    )
  );
};
window.HowItWorks = HowItWorks;
