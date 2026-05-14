/**
 * Testimonials — Student testimonial carousel
 */
const Testimonials = () => {
  const [active, setActive] = React.useState(0);
  const testimonials = [
    { name: 'Priya Sharma', role: 'SDE Intern @ Google', text: 'Interview Radar showed me exactly where I was weak. I improved my resume and got an offer within 3 weeks!', score: 87 },
    { name: 'Arjun Mehta', role: 'Data Analyst @ Amazon', text: 'The personalized tips were spot-on. I had no idea my resume was missing quantified achievements.', score: 72 },
    { name: 'Sarah Chen', role: 'Product Manager @ Microsoft', text: 'The confidence check feature helped me prepare my elevator pitch. Scored 91 on my second try!', score: 91 },
    { name: 'Rahul Patel', role: 'Frontend Dev @ Flipkart', text: 'Best tool for interview prep. The radar chart showed me my technical skills needed work. Fixed it and landed the job!', score: 83 },
  ];

  React.useEffect(() => {
    const interval = setInterval(() => setActive(prev => (prev + 1) % testimonials.length), 5000);
    return () => clearInterval(interval);
  }, []);

  const t = testimonials[active];
  return React.createElement('section', { className: 'py-24 px-4' },
    React.createElement('div', { className: 'max-w-4xl mx-auto' },
      React.createElement('div', { className: 'text-center mb-12' },
        React.createElement('span', { className: 'text-sm font-semibold text-purple-400 uppercase tracking-wider' }, 'Testimonials'),
        React.createElement('h2', { className: 'text-3xl md:text-4xl font-bold font-display mt-3 text-white' }, 'Student Success Stories')
      ),
      React.createElement('div', { className: 'glass-card-static p-8 md:p-12 text-center' },
        React.createElement('div', { className: 'text-4xl mb-6 opacity-20' }, '❝'),
        React.createElement('p', { className: 'text-lg md:text-xl text-gray-300 italic leading-relaxed mb-8 min-h-[80px]' }, t.text),
        React.createElement('div', { className: 'flex items-center justify-center gap-4' },
          React.createElement('div', { className: 'w-12 h-12 rounded-full bg-gradient-to-br from-purple-600 to-cyan-500 flex items-center justify-center text-lg font-bold' }, t.name[0]),
          React.createElement('div', { className: 'text-left' },
            React.createElement('div', { className: 'font-semibold text-white' }, t.name),
            React.createElement('div', { className: 'text-sm text-gray-400' }, t.role)
          ),
          React.createElement('div', { className: 'ml-4' },
            React.createElement(Badge, { text: `Score: ${t.score}`, variant: 'info' })
          )
        ),
        // Dots
        React.createElement('div', { className: 'flex justify-center gap-2 mt-8' },
          ...testimonials.map((_, i) =>
            React.createElement('button', {
              key: i,
              onClick: () => setActive(i),
              className: `w-2.5 h-2.5 rounded-full transition-all duration-300 ${i === active ? 'bg-purple-500 w-8' : 'bg-white/20 hover:bg-white/40'}`
            })
          )
        )
      )
    )
  );
};
window.Testimonials = Testimonials;
