/**
 * Card Component — Glassmorphism card with hover effects
 */
const Card = ({ children, className = '', hover = true, glow = false, onClick = null }) => {
  const classes = [
    hover ? 'glass-card' : 'glass-card-static',
    glow ? 'animate-glow-pulse' : '',
    onClick ? 'cursor-pointer' : '',
    className
  ].join(' ');
  return React.createElement('div', { className: classes, onClick }, children);
};
window.Card = Card;
