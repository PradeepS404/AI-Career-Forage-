# 🎯 Interview Radar AI

> **Know Your Interview Readiness in 2 Minutes**

An AI-powered web application that helps students measure their interview readiness through resume analysis, quick skill assessment, and optional voice evaluation. Get an instant Interview Readiness Score (0-100) with personalized feedback and improvement plans.

![Interview Radar AI](https://img.shields.io/badge/Status-MVP%20Ready-brightgreen) ![Tech](https://img.shields.io/badge/React-18-blue) ![Style](https://img.shields.io/badge/Tailwind-CSS-06B6D4) ![License](https://img.shields.io/badge/License-MIT-yellow)

---

## 🚀 Problem Statement

**78% of students feel unprepared for their first technical interview.** The current landscape offers no structured way for students to:
- Assess their readiness across multiple dimensions
- Get actionable, personalized feedback
- Track improvement over time

**Interview Radar AI** solves this by providing an instant, AI-powered assessment that evaluates Resume Quality, Technical Skills, Communication, Portfolio, and Confidence — all in under 2 minutes.

---

## ✨ Features

### Core Assessment
- 📄 **Resume Upload & Analysis** — Drag & drop PDF/DOCX/TXT. Extracts skills, sections, action verbs, and quantified achievements
- 📝 **5 Quick Questions** — Stylish card-based MCQs covering role preference, DSA confidence, communication, mock interviews, and portfolio
- 🎙️ **Voice Introduction** — Optional 30-second "Tell me about yourself" recording with animated mic UI
- 📊 **Instant Readiness Score** — Weighted formula (Resume 25%, Technical 30%, Communication 20%, Portfolio 15%, Confidence 10%)

### Results Dashboard
- 🎯 **Circular Score Meter** — Animated SVG gauge with counting animation
- 📈 **5-Category Breakdown** — Individual cards with progress bars for each dimension
- 🕸️ **Radar Chart** — Visual skills distribution using Recharts
- 🏷️ **Performance Labels** — Needs Work (0-40), Average (41-65), Ready (66-80), Recruiter Ready (81-100)

### Personalized Improvement
- 💡 **AI Feedback Cards** — Role-specific tips with High/Medium/Low priority badges
- 🎯 **Role Recommendations** — Tailored advice for SDE, Data Analyst, UI/UX, and Product Manager tracks
- 📥 **Download Report** — Export your results as a text report

### Extra Features
- 🎉 **Confetti Animation** — Celebration for scores above 80
- 📊 **Progress Tracker** — Compare previous vs current scores with area charts
- 🔗 **Share Results** — Copy link or use native Web Share API
- 📱 **Fully Responsive** — Mobile-first design with premium dark theme

---

## 🛠️ Tech Stack

| Technology | Purpose |
|-----------|---------|
| **React 18** | UI Framework (via CDN) |
| **Tailwind CSS** | Utility-first styling |
| **Recharts** | Radar & Area charts |
| **Lucide Icons** | Modern icon set |
| **Canvas Confetti** | Score celebration effects |
| **Vanilla JS** | Scoring engine, resume analyzer, feedback generator |
| **LocalStorage** | Assessment history persistence |
| **MediaRecorder API** | Browser-native voice recording |

### Architecture
- **Component-based** — 20+ reusable React components
- **Glassmorphism UI** — Dark theme with frosted glass cards
- **Client-side processing** — All analysis runs in the browser (no server required)
- **Modular utilities** — Separate scoring engine, resume analyzer, and feedback generator

---

## 📦 Setup Steps

### Prerequisites
- A modern web browser (Chrome, Firefox, Edge, Safari)
- A local web server (any of the following):

### Option 1: VS Code Live Server
1. Install the **Live Server** extension in VS Code
2. Open the project folder
3. Right-click `index.html` → **Open with Live Server**

### Option 2: Python
```bash
cd "Online Hackathon"
python -m http.server 8000
# Open http://localhost:8000
```

### Option 3: Node.js
```bash
npx -y serve .
# Open the URL shown in terminal
```

> **Note:** The app must be served via HTTP (not `file://`) for CDN dependencies and MediaRecorder API to work.

---

## 🎬 Demo Script

For hackathon presentations, follow this flow:

1. **Landing Page** (30 sec)
   - Show the hero section and scroll through features
   - Click "Start Assessment"

2. **Resume Upload** (20 sec)
   - Drop a sample resume (any text/PDF file)
   - Show the analysis results: skills found, sections detected, action verbs

3. **Quick Questions** (30 sec)
   - Answer all 5 questions with card selection UI
   - Show the smooth transitions between questions

4. **Voice Recording** (15 sec)
   - Record a brief intro OR click "Skip & Generate Score"
   - Watch the loading animation

5. **Results Dashboard** (30 sec)
   - Show the animated score meter counting up
   - Point out the radar chart, category breakdown, and feedback cards
   - Download the report

6. **Progress Tracker** (15 sec)
   - Show the history after multiple attempts

---

## 📂 Project Structure

```
Online Hackathon/
├── index.html                    # Entry point
├── styles.css                    # Global styles & design system
├── README.md                     # This file
└── js/
    ├── App.js                    # Main React component & router
    ├── utils/
    │   ├── scoringEngine.js      # Weighted scoring formula
    │   ├── resumeAnalyzer.js     # Keyword/pattern resume analysis
    │   ├── feedbackGenerator.js  # Role-specific tip generation
    │   └── storage.js            # LocalStorage persistence
    ├── components/
    │   ├── ui/                   # Reusable UI primitives
    │   ├── landing/              # Landing page sections
    │   ├── assessment/           # Assessment flow components
    │   ├── results/              # Results dashboard components
    │   ├── improvement/          # Feedback cards
    │   └── tracker/              # Progress history
    └── pages/                    # Page-level components
```

---

## 🔮 Future Scope

- **Real AI Integration** — Connect to OpenAI/Gemini API for LLM-powered resume analysis and feedback
- **Speech-to-Text** — Use Whisper API for real voice analysis (filler words, pace, clarity)
- **User Authentication** — Firebase Auth for persistent user profiles
- **Database Backend** — Firebase Firestore for cloud-stored assessment history
- **PDF Report** — Rich PDF generation with charts and formatting
- **Peer Comparison** — Anonymous benchmark against other students
- **Mock Interview Bot** — AI-powered mock interview with real-time feedback
- **ATS Score** — Resume compatibility check against ATS systems
- **Company-Specific Prep** — Tailored advice for FAANG, startups, etc.
- **Mobile App** — React Native version for iOS/Android

---

## 👥 Team

Built with ❤️ for hackathons.

---

## 📄 License

MIT License — free to use, modify, and distribute.
