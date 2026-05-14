/**
 * LandingPage — Composes all landing sections
 */
const LandingPage = ({ onNavigate }) => {
  return React.createElement('div', null,
    React.createElement(Hero, { onStartAssessment: () => onNavigate('assessment') }),
    React.createElement(HowItWorks, null),
    React.createElement(WhyStudents, null),
    React.createElement(FeaturesGrid, null),
    React.createElement(Testimonials, null),
    React.createElement(Footer, null)
  );
};
window.LandingPage = LandingPage;
