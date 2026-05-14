/**
 * Resume Analyzer — Interview Radar AI
 * Keyword/pattern matching for resume quality scoring
 */
const ResumeAnalyzer = {
  SKILLS: {
    languages: ['javascript','python','java','c++','typescript','ruby','go','rust','swift','kotlin','php','sql','html','css','dart'],
    frameworks: ['react','angular','vue','next.js','node.js','express','django','flask','spring','flutter','react native','fastapi','.net'],
    tools: ['git','github','docker','kubernetes','aws','azure','gcp','firebase','mongodb','postgresql','mysql','redis','jenkins','ci/cd','terraform','linux','figma','jira','postman'],
    concepts: ['machine learning','deep learning','data structures','algorithms','oop','design patterns','microservices','agile','devops','cloud computing','api design'],
  },
  SECTIONS: ['education','experience','project','skill','certification','achievement','internship','work experience','technical skills'],
  ACTION_VERBS: ['developed','built','designed','implemented','created','led','managed','optimized','automated','deployed','integrated','reduced','increased','improved','collaborated','launched','engineered','delivered','analyzed','streamlined'],

  analyze(text) {
    if (!text || text.trim().length < 50) {
      return { score: 20, skills: [], sections: [], metrics: { skillCount:0, sectionCount:0, actionVerbCount:0, hasQuantifiedAchievements:false, wordCount:0, bulletPointCount:0 }, quality:'Very Weak' };
    }
    const lower = text.toLowerCase();
    const wordCount = text.split(/\s+/).length;
    const foundSkills = [];
    for (const [category, keywords] of Object.entries(this.SKILLS)) {
      for (const skill of keywords) {
        if (lower.includes(skill)) foundSkills.push({ name: skill, category });
      }
    }
    const foundSections = this.SECTIONS.filter(s => lower.includes(s));
    const actionVerbCount = this.ACTION_VERBS.filter(v => lower.includes(v)).length;
    const quantifiedMatches = text.match(/(\d+[%+]|\d+\s*(users|clients|projects|reduction|increase|improvement))/gi) || [];
    const hasQuantifiedAchievements = quantifiedMatches.length > 0;
    const bulletPointCount = (text.match(/[•\-\*]/g) || []).length;

    let score = 0;
    score += Math.min(25, foundSkills.length * 2.5);
    score += Math.min(20, foundSections.length * 4);
    score += Math.min(15, actionVerbCount * 2);
    score += hasQuantifiedAchievements ? Math.min(15, quantifiedMatches.length * 5) : 0;
    if (wordCount >= 400) score += 15; else if (wordCount >= 250) score += 10; else if (wordCount >= 100) score += 5;
    if (bulletPointCount >= 10) score += 10; else if (bulletPointCount >= 5) score += 6; else if (bulletPointCount >= 2) score += 3;
    score = Math.min(100, Math.round(score));

    let quality;
    if (score <= 30) quality = 'Weak'; else if (score <= 50) quality = 'Below Average';
    else if (score <= 70) quality = 'Good'; else if (score <= 85) quality = 'Strong'; else quality = 'Excellent';

    return { score, skills: foundSkills, sections: foundSections, metrics: { skillCount: foundSkills.length, sectionCount: foundSections.length, actionVerbCount, hasQuantifiedAchievements, quantifiedCount: quantifiedMatches.length, wordCount, bulletPointCount }, quality };
  },

  getTips(analysis) {
    const tips = [];
    if (analysis.metrics.skillCount < 5) tips.push({ text:'Add more technical skills — aim for 8-12 relevant technologies', priority:'High' });
    if (analysis.metrics.sectionCount < 4) tips.push({ text:'Include key sections: Education, Experience, Projects, Skills, Certifications', priority:'High' });
    if (!analysis.metrics.hasQuantifiedAchievements) tips.push({ text:'Add quantified achievements (e.g., "Reduced load time by 40%")', priority:'High' });
    if (analysis.metrics.actionVerbCount < 5) tips.push({ text:'Use strong action verbs like "Developed", "Optimized", "Led"', priority:'Medium' });
    if (analysis.metrics.wordCount < 250) tips.push({ text:'Expand project descriptions — your resume seems too short', priority:'Medium' });
    if (analysis.metrics.bulletPointCount < 5) tips.push({ text:'Use bullet points for better readability', priority:'Low' });
    return tips;
  }
};
window.ResumeAnalyzer = ResumeAnalyzer;
