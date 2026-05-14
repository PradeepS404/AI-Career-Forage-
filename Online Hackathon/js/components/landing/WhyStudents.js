/**
 * WhyStudents — Problem/solution section
 */
const WhyStudents = () => {
  const points = [
    { icon: 'alert-triangle', title: 'No Interview Feedback Loop', desc: 'Most students never know what they lack until they get rejected.' },
    { icon: 'clock', title: 'Wasted Preparation Time', desc: 'Without targeted feedback, students prepare the wrong things.' },
    { icon: 'trending-up', title: 'Confidence Gap', desc: 'Uncertainty about readiness leads to anxiety and poor performance.' },
    { icon: 'target', title: 'No Structured Assessment', desc: 'Colleges rarely provide personalized interview readiness evaluation.' },
  ];

  return React.createElement('section', { className: 'py-24 px-4' },
    React.createElement('div', { className: 'max-w-6xl mx-auto' },
      React.createElement('div', { className: 'text-center mb-16' },
        React.createElement('span', { className: 'text-sm font-semibold text-purple-400 uppercase tracking-wider' }, 'The Problem'),
        React.createElement('h2', { className: 'text-3xl md:text-4xl font-bold font-display mt-3 text-white' }, 'Why Students Need This'),
        React.createElement('p', { className: 'text-gray-400 mt-4 max-w-xl mx-auto' }, '78% of students feel unprepared for their first technical interview. We change that.')
      ),
      React.createElement('div', { className: 'grid grid-cols-1 sm:grid-cols-2 gap-6' },
        ...points.map((p, i) =>
          React.createElement(Card, { key: i, className: 'p-6 flex gap-4' },
            React.createElement('div', { className: 'w-12 h-12 shrink-0 rounded-xl bg-red-500/10 flex items-center justify-center' },
              React.createElement(Icon, { name: p.icon, size: 22, color: '#EF4444' })
            ),
            React.createElement('div', null,
              React.createElement('h3', { className: 'text-lg font-semibold text-white mb-1' }, p.title),
              React.createElement('p', { className: 'text-gray-400 text-sm leading-relaxed' }, p.desc)
            )
          )
        )
      )
    )
  );
};
window.WhyStudents = WhyStudents;
