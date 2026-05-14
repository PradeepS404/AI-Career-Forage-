/**
 * RadarChartView — Recharts radar chart for all 5 categories
 */
const RadarChartView = ({ categories }) => {
  const { RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar, ResponsiveContainer, Tooltip } = Recharts;

  const data = Object.entries(categories).map(([key, cat]) => ({
    subject: cat.label,
    score: cat.score,
    fullMark: 100,
  }));

  return React.createElement('div', { className: 'glass-card-static p-6' },
    React.createElement('h3', { className: 'text-lg font-semibold text-white mb-4 flex items-center gap-2' },
      React.createElement(Icon, { name: 'hexagon', size: 20, color: '#7C3AED' }),
      'Skills Radar'
    ),
    React.createElement('div', { style: { width: '100%', height: 320 } },
      React.createElement(ResponsiveContainer, null,
        React.createElement(RadarChart, { data },
          React.createElement(PolarGrid, { stroke: 'rgba(255,255,255,0.08)' }),
          React.createElement(PolarAngleAxis, { dataKey: 'subject', tick: { fill: '#94A3B8', fontSize: 12 } }),
          React.createElement(PolarRadiusAxis, { angle: 30, domain: [0, 100], tick: false, axisLine: false }),
          React.createElement(Radar, { name: 'Score', dataKey: 'score', stroke: '#7C3AED', fill: '#7C3AED', fillOpacity: 0.2, strokeWidth: 2 }),
          React.createElement(Tooltip, { contentStyle: { background: '#1A1A3E', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '8px', color: '#fff' } })
        )
      )
    )
  );
};
window.RadarChartView = RadarChartView;
