/**
 * App — Main application component with page routing
 * Interview Radar AI
 */
const App = () => {
  const [page, setPage] = React.useState('landing');
  const [result, setResult] = React.useState(null);

  // Scroll to top on page change
  React.useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [page]);

  // Initialize Lucide icons
  React.useEffect(() => {
    if (window.lucide) {
      window.lucide.createIcons();
    }
  }, []);

  const handleAssessmentComplete = (res) => {
    setResult(res);
    setPage('results');
  };

  const handleRetake = () => {
    setResult(null);
    setPage('assessment');
  };

  // Simple page router
  switch (page) {
    case 'landing':
      return React.createElement(LandingPage, {
        onNavigate: (p) => setPage(p)
      });

    case 'assessment':
      return React.createElement(AssessmentPage, {
        onComplete: handleAssessmentComplete,
        onBack: () => setPage('landing')
      });

    case 'results':
      return React.createElement(ResultsPage, {
        result: result || Storage.getLatest(),
        onRetake: handleRetake,
        onTracker: () => setPage('tracker'),
        onHome: () => setPage('landing')
      });

    case 'tracker':
      return React.createElement(TrackerPage, {
        onRetake: handleRetake,
        onHome: () => setPage('landing')
      });

    default:
      return React.createElement(LandingPage, {
        onNavigate: (p) => setPage(p)
      });
  }
};

// Mount the app
const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(React.createElement(App));
