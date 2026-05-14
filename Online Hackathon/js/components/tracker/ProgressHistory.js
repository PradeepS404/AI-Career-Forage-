/**
 * ProgressHistory — Retake tracker with line chart
 */
const ProgressHistory = ({ history, onRetake }) => {
  const { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip: RTooltip, ResponsiveContainer, Area, AreaChart } = Recharts;

  const chartData = history.map((h, i) => ({
    attempt: `#${i + 1}`,
    score: h.finalScore,
    date: new Date(h.timestamp).toLocaleDateString(),
  }));

  const latest = history[history.length - 1];
  const previous = history.length > 1 ? history[history.length - 2] : null;
  const diff = previous ? latest.finalScore - previous.finalScore : 0;

  return React.createElement('div', { className: 'space-y-6' },
    // Score comparison
    previous && React.createElement('div', { className: 'grid grid-cols-1 sm:grid-cols-3 gap-4' },
      React.createElement(Card, { hover: false, className: 'p-6 text-center' },
        React.createElement('div', { className: 'text-sm text-gray-500 mb-1' }, 'Previous Score'),
        React.createElement('div', { className: 'text-3xl font-bold font-display', style: { color: ScoringEngine.getScoreColor(previous.finalScore) } }, previous.finalScore)
      ),
      React.createElement(Card, { hover: false, className: 'p-6 text-center' },
        React.createElement('div', { className: 'text-sm text-gray-500 mb-1' }, 'Current Score'),
        React.createElement('div', { className: 'text-3xl font-bold font-display', style: { color: ScoringEngine.getScoreColor(latest.finalScore) } }, latest.finalScore)
      ),
      React.createElement(Card, { hover: false, className: 'p-6 text-center' },
        React.createElement('div', { className: 'text-sm text-gray-500 mb-1' }, 'Change'),
        React.createElement('div', { className: `text-3xl font-bold font-display ${diff > 0 ? 'text-green-400' : diff < 0 ? 'text-red-400' : 'text-gray-400'}` },
          `${diff > 0 ? '+' : ''}${diff}`
        )
      )
    ),

    // Line chart
    history.length > 1 && React.createElement('div', { className: 'glass-card-static p-6' },
      React.createElement('h3', { className: 'text-lg font-semibold text-white mb-4 flex items-center gap-2' },
        React.createElement(Icon, { name: 'trending-up', size: 20, color: '#10B981' }),
        'Score Progress'
      ),
      React.createElement('div', { style: { width: '100%', height: 280 } },
        React.createElement(ResponsiveContainer, null,
          React.createElement(AreaChart, { data: chartData },
            React.createElement('defs', null,
              React.createElement('linearGradient', { id: 'scoreAreaGrad', x1: '0', y1: '0', x2: '0', y2: '1' },
                React.createElement('stop', { offset: '0%', stopColor: '#7C3AED', stopOpacity: 0.3 }),
                React.createElement('stop', { offset: '100%', stopColor: '#7C3AED', stopOpacity: 0 })
              )
            ),
            React.createElement(CartesianGrid, { strokeDasharray: '3 3', stroke: 'rgba(255,255,255,0.05)' }),
            React.createElement(XAxis, { dataKey: 'attempt', stroke: '#64748B', fontSize: 12 }),
            React.createElement(YAxis, { domain: [0, 100], stroke: '#64748B', fontSize: 12 }),
            React.createElement(RTooltip, { contentStyle: { background: '#1A1A3E', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '8px', color: '#fff' } }),
            React.createElement(Area, { type: 'monotone', dataKey: 'score', stroke: '#7C3AED', strokeWidth: 3, fill: 'url(#scoreAreaGrad)', dot: { fill: '#7C3AED', r: 5 } })
          )
        )
      )
    ),

    // History list
    React.createElement('div', { className: 'glass-card-static p-6' },
      React.createElement('h3', { className: 'text-lg font-semibold text-white mb-4' }, 'Assessment History'),
      React.createElement('div', { className: 'space-y-3' },
        ...history.slice().reverse().map((h, i) =>
          React.createElement('div', { key: i, className: 'flex items-center justify-between p-3 rounded-xl bg-white/3' },
            React.createElement('div', { className: 'flex items-center gap-3' },
              React.createElement('div', { className: 'w-8 h-8 rounded-lg flex items-center justify-center text-sm font-bold', style: { background: `${ScoringEngine.getScoreColor(h.finalScore)}15`, color: ScoringEngine.getScoreColor(h.finalScore) } }, `#${history.length - i}`),
              React.createElement('div', null,
                React.createElement('div', { className: 'text-sm font-medium text-white' }, h.level),
                React.createElement('div', { className: 'text-xs text-gray-500' }, new Date(h.timestamp).toLocaleDateString())
              )
            ),
            React.createElement('div', { className: 'text-xl font-bold font-display', style: { color: ScoringEngine.getScoreColor(h.finalScore) } }, h.finalScore)
          )
        )
      )
    ),

    React.createElement('div', { className: 'text-center' },
      React.createElement(Button, { variant: 'primary', onClick: onRetake },
        React.createElement(Icon, { name: 'repeat', size: 18 }), 'Retake Assessment'
      )
    )
  );
};
window.ProgressHistory = ProgressHistory;
