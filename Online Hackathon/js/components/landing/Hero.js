/**
 * Hero Section — Landing Page
 * Animated gradient background with headline, CTA buttons, and floating orbs
 */
const Hero = ({ onStartAssessment }) => {
  const [visible, setVisible] = React.useState(false);
  React.useEffect(() => { setTimeout(() => setVisible(true), 100); }, []);

  return React.createElement('section', { className: 'relative min-h-screen flex items-center justify-center gradient-bg-hero overflow-hidden' },
    // Floating orbs
    React.createElement('div', { className: 'absolute top-20 left-10 w-72 h-72 rounded-full bg-purple-600/10 blur-3xl orb-1' }),
    React.createElement('div', { className: 'absolute bottom-20 right-10 w-96 h-96 rounded-full bg-cyan-500/10 blur-3xl orb-2' }),
    React.createElement('div', { className: 'absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-purple-800/5 blur-3xl' }),

    // Content
    React.createElement('div', { className: `relative z-10 text-center px-4 max-w-4xl mx-auto transition-all duration-1000 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}` },
      // Badge
      React.createElement('div', { className: 'inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 mb-8 text-sm text-gray-300' },
        React.createElement('span', { className: 'w-2 h-2 rounded-full bg-green-400 animate-pulse' }),
        'AI-Powered Assessment'
      ),

      // Headline
      React.createElement('h1', { className: 'text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold font-display leading-tight mb-6' },
        React.createElement('span', { className: 'text-white' }, 'Know Your '),
        React.createElement('span', { className: 'gradient-text' }, 'Interview Readiness'),
        React.createElement('br'),
        React.createElement('span', { className: 'text-white' }, 'in 2 Minutes')
      ),

      // Subheadline
      React.createElement('p', { className: 'text-lg md:text-xl text-gray-400 max-w-2xl mx-auto mb-10 leading-relaxed' },
        'Get scored on Resume, Technical Skills, Communication, Portfolio, and Confidence — before real interviews.'
      ),

      // CTA Buttons
      React.createElement('div', { className: 'flex flex-col sm:flex-row items-center justify-center gap-4' },
        React.createElement(Button, { variant: 'primary', size: 'lg', onClick: onStartAssessment },
          React.createElement(Icon, { name: 'sparkles', size: 20 }), 'Start Assessment'
        ),
        React.createElement(Button, { variant: 'secondary', size: 'lg', onClick: () => document.getElementById('how-it-works')?.scrollIntoView({ behavior: 'smooth' }) },
          React.createElement(Icon, { name: 'play-circle', size: 20 }), 'Watch Demo'
        )
      ),

      // Stats
      React.createElement('div', { className: 'flex items-center justify-center gap-8 mt-14 text-sm text-gray-500' },
        React.createElement('div', null, React.createElement('span', { className: 'text-2xl font-bold text-white' }, '2K+'), React.createElement('br'), 'Students Assessed'),
        React.createElement('div', { className: 'w-px h-10 bg-white/10' }),
        React.createElement('div', null, React.createElement('span', { className: 'text-2xl font-bold text-white' }, '< 2'), React.createElement('br'), 'Minutes to Score'),
        React.createElement('div', { className: 'w-px h-10 bg-white/10' }),
        React.createElement('div', null, React.createElement('span', { className: 'text-2xl font-bold text-white' }, '5'), React.createElement('br'), 'Key Dimensions')
      )
    ),

    // Scroll indicator
    React.createElement('div', { className: 'absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce' },
      React.createElement(Icon, { name: 'chevron-down', size: 24, color: 'rgba(255,255,255,0.3)' })
    )
  );
};
window.Hero = Hero;
