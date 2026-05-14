/**
 * Footer — Links, social icons, copyright
 */
const Footer = () => {
  return React.createElement('footer', { className: 'py-12 px-4 border-t border-white/5' },
    React.createElement('div', { className: 'max-w-6xl mx-auto' },
      React.createElement('div', { className: 'grid grid-cols-1 md:grid-cols-4 gap-8 mb-8' },
        // Brand
        React.createElement('div', { className: 'md:col-span-2' },
          React.createElement('div', { className: 'flex items-center gap-2 mb-4' },
            React.createElement(Icon, { name: 'radar', size: 28, color: '#00D4FF' }),
            React.createElement('span', { className: 'text-xl font-bold font-display gradient-text' }, 'Interview Radar AI')
          ),
          React.createElement('p', { className: 'text-gray-500 text-sm max-w-xs leading-relaxed' },
            'AI-powered interview readiness assessment for students. Know your strengths, fix your weaknesses, land your dream job.'
          )
        ),
        // Links
        React.createElement('div', null,
          React.createElement('h4', { className: 'text-sm font-semibold text-white mb-4' }, 'Product'),
          React.createElement('ul', { className: 'space-y-2 text-sm text-gray-500' },
            React.createElement('li', { className: 'hover:text-white cursor-pointer transition-colors' }, 'Assessment'),
            React.createElement('li', { className: 'hover:text-white cursor-pointer transition-colors' }, 'Score Dashboard'),
            React.createElement('li', { className: 'hover:text-white cursor-pointer transition-colors' }, 'Progress Tracker'),
            React.createElement('li', { className: 'hover:text-white cursor-pointer transition-colors' }, 'Resume Tips')
          )
        ),
        React.createElement('div', null,
          React.createElement('h4', { className: 'text-sm font-semibold text-white mb-4' }, 'Resources'),
          React.createElement('ul', { className: 'space-y-2 text-sm text-gray-500' },
            React.createElement('li', { className: 'hover:text-white cursor-pointer transition-colors' }, 'Interview Guide'),
            React.createElement('li', { className: 'hover:text-white cursor-pointer transition-colors' }, 'Resume Templates'),
            React.createElement('li', { className: 'hover:text-white cursor-pointer transition-colors' }, 'DSA Roadmap'),
            React.createElement('li', { className: 'hover:text-white cursor-pointer transition-colors' }, 'Contact Us')
          )
        )
      ),
      React.createElement('div', { className: 'flex flex-col md:flex-row items-center justify-between pt-8 border-t border-white/5' },
        React.createElement('p', { className: 'text-gray-600 text-sm' }, `© ${new Date().getFullYear()} Interview Radar AI. Built for hackathons with ❤️`),
        React.createElement('div', { className: 'flex gap-4 mt-4 md:mt-0' },
          React.createElement('span', { className: 'w-8 h-8 rounded-full bg-white/5 flex items-center justify-center cursor-pointer hover:bg-white/10 transition-colors' }, React.createElement(Icon, { name: 'github', size: 16 })),
          React.createElement('span', { className: 'w-8 h-8 rounded-full bg-white/5 flex items-center justify-center cursor-pointer hover:bg-white/10 transition-colors' }, React.createElement(Icon, { name: 'twitter', size: 16 })),
          React.createElement('span', { className: 'w-8 h-8 rounded-full bg-white/5 flex items-center justify-center cursor-pointer hover:bg-white/10 transition-colors' }, React.createElement(Icon, { name: 'linkedin', size: 16 }))
        )
      )
    )
  );
};
window.Footer = Footer;
