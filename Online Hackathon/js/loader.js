/**
 * Script Loader — Loads scripts in sequence using script tags
 * No Babel needed since all code uses React.createElement
 */
(function() {
  const scripts = [
    'js/utils/scoringEngine.js',
    'js/utils/resumeAnalyzer.js',
    'js/utils/feedbackGenerator.js',
    'js/utils/storage.js',
    'js/components/ui/Icon.js',
    'js/components/ui/Button.js',
    'js/components/ui/Card.js',
    'js/components/ui/ProgressBar.js',
    'js/components/ui/ScoreMeter.js',
    'js/components/ui/Badge.js',
    'js/components/landing/Hero.js',
    'js/components/landing/HowItWorks.js',
    'js/components/landing/WhyStudents.js',
    'js/components/landing/FeaturesGrid.js',
    'js/components/landing/Testimonials.js',
    'js/components/landing/Footer.js',
    'js/components/assessment/StepProgress.js',
    'js/components/assessment/ResumeUpload.js',
    'js/components/assessment/QuickQuestions.js',
    'js/components/assessment/VoiceIntro.js',
    'js/components/results/ScoreOverview.js',
    'js/components/results/CategoryBreakdown.js',
    'js/components/results/RadarChartView.js',
    'js/components/results/ShareButton.js',
    'js/components/improvement/FeedbackCards.js',
    'js/components/tracker/ProgressHistory.js',
    'js/pages/LandingPage.js',
    'js/pages/AssessmentPage.js',
    'js/pages/ResultsPage.js',
    'js/pages/TrackerPage.js',
    'js/App.js',
  ];

  function loadScript(src) {
    return new Promise((resolve, reject) => {
      const s = document.createElement('script');
      s.src = src;
      s.onload = resolve;
      s.onerror = () => { console.error('Failed:', src); resolve(); };
      document.body.appendChild(s);
    });
  }

  async function loadAll() {
    for (const src of scripts) {
      await loadScript(src);
    }
  }

  function waitForDeps(cb) {
    if (window.React && window.ReactDOM && window.Recharts) cb();
    else setTimeout(() => waitForDeps(cb), 100);
  }

  waitForDeps(loadAll);
})();
