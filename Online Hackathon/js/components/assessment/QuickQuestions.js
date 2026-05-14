/**
 * QuickQuestions — 5 stylish multiple-choice question cards
 */
const QuickQuestions = ({ onComplete }) => {
  const [currentQ, setCurrentQ] = React.useState(0);
  const [answers, setAnswers] = React.useState({});
  const [animating, setAnimating] = React.useState(false);

  const questions = [
    { key: 'role', question: 'What is your preferred role?', options: ['Software Engineer', 'Data Analyst', 'UI/UX', 'Product Manager'], icon: 'briefcase' },
    { key: 'dsa', question: 'How confident are you in DSA?', options: ['Beginner', 'Intermediate', 'Strong'], icon: 'code' },
    { key: 'communication', question: 'Rate your communication confidence', options: ['Low', 'Medium', 'High'], icon: 'message-circle' },
    { key: 'mockInterviews', question: 'Mock interviews attended?', options: ['0', '1-3', '4+'], icon: 'users' },
    { key: 'portfolio', question: 'Do you have a GitHub / Portfolio?', options: ['Yes', 'No'], icon: 'globe' },
  ];

  const selectAnswer = (value) => {
    const q = questions[currentQ];
    const newAnswers = { ...answers, [q.key]: value };
    setAnswers(newAnswers);
    setAnimating(true);

    setTimeout(() => {
      if (currentQ < questions.length - 1) {
        setCurrentQ(currentQ + 1);
      } else {
        onComplete(newAnswers);
      }
      setAnimating(false);
    }, 400);
  };

  const q = questions[currentQ];
  const progress = ((currentQ + 1) / questions.length) * 100;

  return React.createElement('div', { className: 'max-w-2xl mx-auto' },
    React.createElement('h2', { className: 'text-2xl font-bold font-display text-white text-center mb-2' }, 'Quick Assessment'),
    React.createElement('p', { className: 'text-gray-400 text-center mb-8' }, `Question ${currentQ + 1} of ${questions.length}`),

    // Question progress bar
    React.createElement('div', { className: 'w-full h-1.5 rounded-full bg-white/5 mb-10' },
      React.createElement('div', { className: 'h-full rounded-full bg-gradient-to-r from-purple-600 to-cyan-400 transition-all duration-500', style: { width: `${progress}%` } })
    ),

    // Question card
    React.createElement('div', { className: `glass-card-static p-8 transition-all duration-400 ${animating ? 'opacity-0 translate-x-8' : 'opacity-100 translate-x-0'}` },
      React.createElement('div', { className: 'flex items-center gap-3 mb-6' },
        React.createElement('div', { className: 'w-10 h-10 rounded-xl bg-purple-600/15 flex items-center justify-center' },
          React.createElement(Icon, { name: q.icon, size: 20, color: '#7C3AED' })
        ),
        React.createElement('h3', { className: 'text-lg font-semibold text-white' }, q.question)
      ),

      React.createElement('div', { className: 'grid gap-3' },
        ...q.options.map((opt, i) =>
          React.createElement('div', {
            key: i,
            className: `option-card flex items-center gap-3 ${answers[q.key] === opt ? 'selected' : ''}`,
            onClick: () => selectAnswer(opt)
          },
            React.createElement('div', { className: `w-5 h-5 rounded-full border-2 flex items-center justify-center transition-all ${answers[q.key] === opt ? 'border-purple-500 bg-purple-500' : 'border-white/20'}` },
              answers[q.key] === opt && React.createElement('div', { className: 'w-2 h-2 rounded-full bg-white' })
            ),
            React.createElement('span', { className: 'text-gray-200 font-medium' }, opt)
          )
        )
      )
    ),

    // Back button
    currentQ > 0 && React.createElement('button', {
      onClick: () => { setCurrentQ(currentQ - 1); },
      className: 'mt-6 flex items-center gap-2 text-gray-500 hover:text-white transition-colors mx-auto'
    }, React.createElement(Icon, { name: 'arrow-left', size: 16 }), 'Previous question')
  );
};
window.QuickQuestions = QuickQuestions;
