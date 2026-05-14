/**
 * TrackerPage — Shows progress history and retake option
 */
const TrackerPage = ({ onRetake, onHome }) => {
  const history = Storage.getHistory();

  return React.createElement('div', { className: 'min-h-screen gradient-bg-hero py-8 px-4' },
    // Navbar
    React.createElement('div', { className: 'max-w-4xl mx-auto mb-8 flex items-center justify-between' },
      React.createElement('div', { className: 'flex items-center gap-2 cursor-pointer', onClick: onHome },
        React.createElement(Icon, { name: 'radar', size: 24, color: '#00D4FF' }),
        React.createElement('span', { className: 'text-lg font-bold font-display gradient-text' }, 'Interview Radar AI')
      ),
      React.createElement(Button, { variant: 'secondary', size: 'sm', onClick: onHome },
        React.createElement(Icon, { name: 'home', size: 16 }), 'Home'
      )
    ),

    React.createElement('div', { className: 'max-w-4xl mx-auto' },
      React.createElement('div', { className: 'text-center mb-10' },
        React.createElement('h1', { className: 'text-3xl font-bold font-display text-white mb-2' }, 'Progress Tracker'),
        React.createElement('p', { className: 'text-gray-400' }, 'Track your interview readiness improvements over time')
      ),

      history.length === 0
        ? React.createElement('div', { className: 'glass-card-static p-12 text-center' },
            React.createElement('div', { className: 'w-16 h-16 mx-auto mb-4 rounded-2xl bg-purple-600/10 flex items-center justify-center' },
              React.createElement(Icon, { name: 'clipboard-list', size: 32, color: '#7C3AED' })
            ),
            React.createElement('h3', { className: 'text-xl font-semibold text-white mb-2' }, 'No assessments yet'),
            React.createElement('p', { className: 'text-gray-400 mb-6' }, 'Take your first assessment to start tracking your progress.'),
            React.createElement(Button, { variant: 'primary', onClick: onRetake },
              React.createElement(Icon, { name: 'sparkles', size: 18 }), 'Start First Assessment'
            )
          )
        : React.createElement(ProgressHistory, { history, onRetake })
    )
  );
};
window.TrackerPage = TrackerPage;
