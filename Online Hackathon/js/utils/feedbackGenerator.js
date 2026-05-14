/**
 * Feedback Generator — Interview Radar AI
 * Generates personalized improvement tips based on scores and role
 */
const FeedbackGenerator = {
  generate(result) {
    const tips = [];
    const cats = result.categories;
    const role = result.answers?.role || 'Software Engineer';

    // Resume tips
    if (cats.resume.score < 50) {
      tips.push({ category:'Resume', text:'Add quantified achievements to every bullet point', priority:'High', icon:'file-text' });
      tips.push({ category:'Resume', text:'Include a professional summary at the top of your resume', priority:'High', icon:'file-text' });
    } else if (cats.resume.score < 75) {
      tips.push({ category:'Resume', text:'Tailor your resume keywords to match job descriptions', priority:'Medium', icon:'file-text' });
    }

    // Technical tips - role specific
    if (cats.technical.score < 50) {
      if (role === 'Software Engineer') {
        tips.push({ category:'Technical', text:'Practice arrays, strings, and linked list problems daily on LeetCode', priority:'High', icon:'code' });
        tips.push({ category:'Technical', text:'Build at least 2 full-stack projects with modern frameworks', priority:'High', icon:'code' });
      } else if (role === 'Data Analyst') {
        tips.push({ category:'Technical', text:'Master SQL queries and practice on HackerRank SQL challenges', priority:'High', icon:'code' });
        tips.push({ category:'Technical', text:'Learn data visualization tools like Tableau or Power BI', priority:'High', icon:'code' });
      } else if (role === 'UI/UX') {
        tips.push({ category:'Technical', text:'Build a Figma portfolio with 3-5 case studies', priority:'High', icon:'code' });
      } else if (role === 'Product Manager') {
        tips.push({ category:'Technical', text:'Practice product case studies and estimation questions', priority:'High', icon:'code' });
      }
    } else if (cats.technical.score < 75) {
      tips.push({ category:'Technical', text:'Schedule 2-3 mock interviews to practice under pressure', priority:'Medium', icon:'code' });
    }

    // Communication tips
    if (cats.communication.score < 50) {
      tips.push({ category:'Communication', text:'Practice the STAR method for behavioral questions', priority:'High', icon:'mic' });
      tips.push({ category:'Communication', text:'Record yourself answering "Tell me about yourself" and review', priority:'High', icon:'mic' });
    } else if (cats.communication.score < 75) {
      tips.push({ category:'Communication', text:'Reduce filler words — pause instead of saying "um" or "like"', priority:'Medium', icon:'mic' });
    }

    // Portfolio tips
    if (cats.portfolio.score < 50) {
      tips.push({ category:'Portfolio', text:'Create a GitHub profile with pinned repositories', priority:'High', icon:'globe' });
      tips.push({ category:'Portfolio', text:'Deploy at least one project live (Vercel, Netlify, or GitHub Pages)', priority:'High', icon:'globe' });
    } else if (cats.portfolio.score < 80) {
      tips.push({ category:'Portfolio', text:'Add detailed READMEs with screenshots to your GitHub projects', priority:'Medium', icon:'globe' });
    }

    // Confidence tips
    if (cats.confidence.score < 50) {
      tips.push({ category:'Confidence', text:'Join mock interview groups or communities like Pramp', priority:'Medium', icon:'zap' });
      tips.push({ category:'Confidence', text:'Prepare and memorize your 60-second elevator pitch', priority:'High', icon:'zap' });
    } else if (cats.confidence.score < 75) {
      tips.push({ category:'Confidence', text:'Practice power posing before interviews to boost confidence', priority:'Low', icon:'zap' });
    }

    // Always add at least some tips
    if (tips.length === 0) {
      tips.push({ category:'General', text:'You are well-prepared! Focus on company-specific research', priority:'Low', icon:'star' });
      tips.push({ category:'General', text:'Practice system design questions for senior-level roles', priority:'Medium', icon:'star' });
    }

    return tips;
  },

  getPriorityColor(priority) {
    switch(priority) {
      case 'High': return '#EF4444';
      case 'Medium': return '#F59E0B';
      case 'Low': return '#10B981';
      default: return '#64748B';
    }
  },

  getPriorityBg(priority) {
    switch(priority) {
      case 'High': return 'rgba(239,68,68,0.1)';
      case 'Medium': return 'rgba(245,158,11,0.1)';
      case 'Low': return 'rgba(16,185,129,0.1)';
      default: return 'rgba(100,116,139,0.1)';
    }
  }
};
window.FeedbackGenerator = FeedbackGenerator;
