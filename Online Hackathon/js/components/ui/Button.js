/**
 * Button Component — Primary, secondary, ghost variants with glow effects
 */
const Button = ({ children, variant = 'primary', size = 'md', onClick, disabled = false, loading = false, className = '', ...props }) => {
  const sizeClasses = {
    sm: 'px-4 py-2 text-sm',
    md: 'px-6 py-3 text-base',
    lg: 'px-8 py-4 text-lg',
  };
  const baseClasses = `inline-flex items-center justify-center gap-2 font-semibold rounded-xl transition-all duration-300 ${sizeClasses[size]} ${disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}`;

  if (variant === 'primary') {
    return React.createElement('button', {
      onClick: disabled || loading ? null : onClick,
      disabled,
      className: `${baseClasses} btn-glow text-white ${className}`,
      ...props
    }, loading ? React.createElement('span', { className: 'flex gap-1' },
      React.createElement('span', { className: 'loading-dot w-2 h-2 rounded-full bg-white' }),
      React.createElement('span', { className: 'loading-dot w-2 h-2 rounded-full bg-white' }),
      React.createElement('span', { className: 'loading-dot w-2 h-2 rounded-full bg-white' })
    ) : children);
  }

  if (variant === 'secondary') {
    return React.createElement('button', {
      onClick: disabled ? null : onClick,
      disabled,
      className: `${baseClasses} btn-outline ${className}`,
      ...props
    }, children);
  }

  return React.createElement('button', {
    onClick: disabled ? null : onClick,
    disabled,
    className: `${baseClasses} text-gray-400 hover:text-white hover:bg-white/5 ${className}`,
    ...props
  }, children);
};
window.Button = Button;
