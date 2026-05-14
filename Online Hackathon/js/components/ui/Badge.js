/**
 * Badge Component — Priority badges with colors
 */
const Badge = ({ text, variant = 'default', className = '' }) => {
  const styles = {
    high: { bg: 'rgba(239,68,68,0.15)', color: '#EF4444', border: 'rgba(239,68,68,0.3)' },
    medium: { bg: 'rgba(245,158,11,0.15)', color: '#F59E0B', border: 'rgba(245,158,11,0.3)' },
    low: { bg: 'rgba(16,185,129,0.15)', color: '#10B981', border: 'rgba(16,185,129,0.3)' },
    default: { bg: 'rgba(124,58,237,0.15)', color: '#7C3AED', border: 'rgba(124,58,237,0.3)' },
    info: { bg: 'rgba(0,212,255,0.15)', color: '#00D4FF', border: 'rgba(0,212,255,0.3)' },
  };
  const s = styles[variant.toLowerCase()] || styles.default;
  return React.createElement('span', {
    className: `inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold ${className}`,
    style: { background: s.bg, color: s.color, border: `1px solid ${s.border}` }
  }, text);
};
window.Badge = Badge;
