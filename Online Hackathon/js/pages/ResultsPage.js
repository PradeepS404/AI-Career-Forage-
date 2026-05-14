/**
 * ResultsPage — Premium dashboard with score, breakdown, radar, feedback
 */
const ResultsPage = ({ result, onRetake, onTracker, onHome }) => {
  return React.createElement('div', { className: 'min-h-screen gradient-bg-hero py-8 px-4' },
    // Navbar
    React.createElement('div', { className: 'max-w-6xl mx-auto mb-8 flex items-center justify-between' },
      React.createElement('div', { className: 'flex items-center gap-2 cursor-pointer', onClick: onHome },
        React.createElement(Icon, { name: 'radar', size: 24, color: '#00D4FF' }),
        React.createElement('span', { className: 'text-lg font-bold font-display gradient-text' }, 'Interview Radar AI')
      ),
      React.createElement('div', { className: 'flex items-center gap-3' },
        React.createElement(Button, { variant: 'ghost', size: 'sm', onClick: onTracker },
          React.createElement(Icon, { name: 'history', size: 16 }), 'History'
        ),
        React.createElement(Button, { variant: 'secondary', size: 'sm', onClick: onRetake },
          React.createElement(Icon, { name: 'repeat', size: 16 }), 'Retake'
        )
      )
    ),

    React.createElement('div', { className: 'max-w-6xl mx-auto' },
      // Score overview
      React.createElement(ScoreOverview, { result }),

      // Share buttons
      React.createElement('div', { className: 'mb-10' },
        React.createElement(ShareButton, { result })
      ),

      // Category breakdown
      React.createElement(CategoryBreakdown, { categories: result.categories }),

      // Charts + Feedback grid
      React.createElement('div', { className: 'grid grid-cols-1 lg:grid-cols-2 gap-6 mt-6' },
        React.createElement(RadarChartView, { categories: result.categories }),
        React.createElement(FeedbackCards, { result })
      ),

      // Role-specific recommendation
      React.createElement('div', { className: 'glass-card-static p-6 mt-6' },
        React.createElement('h3', { className: 'text-lg font-semibold text-white mb-4 flex items-center gap-2' },
          React.createElement(Icon, { name: 'target', size: 20, color: '#EC4899' }),
          `Recommendations for ${result.answers?.role || 'your role'}`
        ),
        React.createElement('div', { className: 'grid grid-cols-1 sm:grid-cols-3 gap-4' },
          ...getRoleRecommendations(result.answers?.role).map((rec, i) =>
            React.createElement('div', { key: i, className: 'p-4 rounded-xl bg-white/3 border border-white/5' },
              React.createElement('div', { className: 'text-sm font-medium text-purple-300 mb-1' }, rec.title),
              React.createElement('p', { className: 'text-gray-400 text-xs leading-relaxed' }, rec.desc)
            )
          )
        )
      ),

      // Footer actions
      React.createElement('div', { className: 'text-center mt-10 pb-8' },
        React.createElement('p', { className: 'text-gray-600 text-sm' }, 'Track your progress over multiple attempts'),
        React.createElement(Button, { variant: 'primary', size: 'md', onClick: onTracker, className: 'mt-3' },
          React.createElement(Icon, { name: 'trending-up', size: 18 }), 'View Progress Tracker'
        )
      )
    )
  );
};

// Role-specific recommendations helper
function getRoleRecommendations(role) {
  const recs = {
    'Software Engineer': [
      { title: '🧠 Master DSA', desc: 'Focus on arrays, trees, graphs, and dynamic programming. Solve 150+ LeetCode problems.' },
      { title: '🛠️ System Design', desc: 'Learn about scalability, databases, caching, and load balancing for senior roles.' },
      { title: '💻 Build Projects', desc: 'Create 2-3 full-stack projects with modern frameworks. Deploy them live.' },
    ],
    'Data Analyst': [
      { title: '📊 SQL Mastery', desc: 'Practice complex queries, window functions, and CTEs on real datasets.' },
      { title: '📈 Visualization', desc: 'Build dashboards in Tableau/Power BI. Present data stories effectively.' },
      { title: '🐍 Python & Stats', desc: 'Learn pandas, numpy, and statistical analysis for data-driven insights.' },
    ],
    'UI/UX': [
      { title: '🎨 Design Portfolio', desc: 'Create 3-5 detailed case studies showing your design process end-to-end.' },
      { title: '🔬 User Research', desc: 'Practice conducting user interviews, usability testing, and persona creation.' },
      { title: '⚡ Prototyping', desc: 'Master Figma, including auto-layout, components, and interactive prototypes.' },
    ],
    'Product Manager': [
      { title: '📋 Case Studies', desc: 'Practice product sense, estimation, and strategy case interviews weekly.' },
      { title: '📐 Frameworks', desc: 'Master RICE, MoSCoW, and other prioritization frameworks for decision making.' },
      { title: '💡 Side Projects', desc: 'Build or manage a side project to demonstrate product thinking and execution.' },
    ],
  };
  return recs[role] || recs['Software Engineer'];
}

window.ResultsPage = ResultsPage;
