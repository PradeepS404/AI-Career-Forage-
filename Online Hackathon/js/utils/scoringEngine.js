/**
 * Scoring Engine — Interview Radar AI
 * Weighted formula for interview readiness scoring
 * 
 * Weights:
 *   Resume = 25%
 *   Technical = 30%
 *   Communication = 20%
 *   Portfolio = 15%
 *   Confidence = 10%
 */

const ScoringEngine = {
  // Weight configuration
  WEIGHTS: {
    resume: 0.25,
    technical: 0.30,
    communication: 0.20,
    portfolio: 0.15,
    confidence: 0.10,
  },

  // Map answer values to numeric scores
  ANSWER_SCORES: {
    // DSA confidence (Question 2)
    dsa: {
      'Beginner': 30,
      'Intermediate': 65,
      'Strong': 95,
    },
    // Communication confidence (Question 3)
    communication: {
      'Low': 30,
      'Medium': 60,
      'High': 90,
    },
    // Mock interviews attended (Question 4)
    mockInterviews: {
      '0': 20,
      '1-3': 60,
      '4+': 95,
    },
    // GitHub / Portfolio (Question 5)
    portfolio: {
      'Yes': 90,
      'No': 25,
    },
  },

  /**
   * Calculate technical score from answers
   * Combines DSA confidence and mock interview experience
   */
  calculateTechnicalScore(answers) {
    const dsaScore = this.ANSWER_SCORES.dsa[answers.dsa] || 50;
    const mockScore = this.ANSWER_SCORES.mockInterviews[answers.mockInterviews] || 40;
    // Technical = 60% DSA + 40% mock interview experience
    return Math.round(dsaScore * 0.6 + mockScore * 0.4);
  },

  /**
   * Calculate communication score
   * Combines self-rated confidence with voice analysis (if available)
   */
  calculateCommunicationScore(answers, voiceScore = null) {
    const selfRated = this.ANSWER_SCORES.communication[answers.communication] || 50;
    if (voiceScore !== null) {
      // 50% self-rated + 50% voice analysis
      return Math.round(selfRated * 0.5 + voiceScore * 0.5);
    }
    return selfRated;
  },

  /**
   * Calculate portfolio score
   */
  calculatePortfolioScore(answers) {
    return this.ANSWER_SCORES.portfolio[answers.portfolio] || 25;
  },

  /**
   * Calculate confidence score
   * Derived from multiple signals
   */
  calculateConfidenceScore(answers, voiceScore = null) {
    const commConfidence = this.ANSWER_SCORES.communication[answers.communication] || 50;
    const dsaConfidence = this.ANSWER_SCORES.dsa[answers.dsa] || 50;
    const mockConfidence = this.ANSWER_SCORES.mockInterviews[answers.mockInterviews] || 40;
    
    let base = Math.round(commConfidence * 0.4 + dsaConfidence * 0.3 + mockConfidence * 0.3);
    
    if (voiceScore !== null) {
      base = Math.round(base * 0.6 + voiceScore * 0.4);
    }
    
    return Math.min(100, base);
  },

  /**
   * Generate the full result from all inputs
   */
  generateResult(resumeScore, answers, voiceScore = null) {
    const technical = this.calculateTechnicalScore(answers);
    const communication = this.calculateCommunicationScore(answers, voiceScore);
    const portfolio = this.calculatePortfolioScore(answers);
    const confidence = this.calculateConfidenceScore(answers, voiceScore);

    // Weighted final score
    const finalScore = Math.round(
      resumeScore * this.WEIGHTS.resume +
      technical * this.WEIGHTS.technical +
      communication * this.WEIGHTS.communication +
      portfolio * this.WEIGHTS.portfolio +
      confidence * this.WEIGHTS.confidence
    );

    // Determine performance level
    let level, levelColor;
    if (finalScore <= 40) {
      level = 'Needs Work';
      levelColor = '#EF4444';
    } else if (finalScore <= 65) {
      level = 'Average';
      levelColor = '#F59E0B';
    } else if (finalScore <= 80) {
      level = 'Ready';
      levelColor = '#10B981';
    } else {
      level = 'Recruiter Ready';
      levelColor = '#00D4FF';
    }

    return {
      finalScore,
      level,
      levelColor,
      categories: {
        resume: { score: resumeScore, weight: 25, label: 'Resume Strength' },
        technical: { score: technical, weight: 30, label: 'Technical Readiness' },
        communication: { score: communication, weight: 20, label: 'Communication' },
        portfolio: { score: portfolio, weight: 15, label: 'Portfolio' },
        confidence: { score: confidence, weight: 10, label: 'Confidence' },
      },
      answers,
      voiceScore,
      timestamp: new Date().toISOString(),
    };
  },

  /**
   * Get score color based on value
   */
  getScoreColor(score) {
    if (score <= 40) return '#EF4444';
    if (score <= 65) return '#F59E0B';
    if (score <= 80) return '#10B981';
    return '#00D4FF';
  },

  /**
   * Get gradient for score
   */
  getScoreGradient(score) {
    if (score <= 40) return ['#EF4444', '#DC2626'];
    if (score <= 65) return ['#F59E0B', '#D97706'];
    if (score <= 80) return ['#10B981', '#059669'];
    return ['#00D4FF', '#7C3AED'];
  },
};

window.ScoringEngine = ScoringEngine;
