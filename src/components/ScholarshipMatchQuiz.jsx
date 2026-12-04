import { useMemo, useState } from 'react'
import {
  Sparkles,
  GraduationCap,
  Globe,
  FileCheck2,
  Award,
  ArrowRight,
  RotateCcw,
  Bookmark,
  CheckCircle2
} from 'lucide-react'
import { SCHOLARSHIPS_DATA } from '../scholarshipsData'

const STEPS = [
  {
    id: 'degree',
    question: 'Which degree level are you targeting?',
    icon: GraduationCap,
    options: [
      { value: 'bachelor', label: "Bachelor's / Undergraduate", hint: 'High School / HSC / A-Level graduates' },
      { value: 'master', label: "Master's Degree", hint: 'BSc / BA / BBA graduates' },
      { value: 'phd', label: 'PhD / Doctoral Research', hint: 'MSc / MPhil / Research track' }
    ]
  },
  {
    id: 'region',
    question: 'Where would you love to study?',
    icon: Globe,
    options: [
      { value: 'any', label: 'Anywhere (Best Fully Funded)', hint: 'Maximize acceptance & stipend odds' },
      { value: 'europe', label: 'Europe (Germany, UK, Hungary, etc.)', hint: 'DAAD, Erasmus, Chevening, Stipendium' },
      { value: 'asia', label: 'Asia (Japan, Korea, China, Türkiye)', hint: 'MEXT, GKS, CSC, Türkiye Bursları' },
      { value: 'north-america', label: 'USA & Canada', hint: 'Fulbright, Vanier, Knight-Hennessy' },
      { value: 'oceania', label: 'Australia & New Zealand', hint: 'Australia Awards, Manaaki NZ' }
    ]
  },
  {
    id: 'english',
    question: 'What is your IELTS / English proficiency status?',
    icon: FileCheck2,
    options: [
      { value: 'ielts-ready', label: 'IELTS 6.5+ / TOEFL Ready', hint: 'Eligible for all top competitive programs' },
      { value: 'moi', label: 'MOI / No-IELTS Preferred', hint: 'Medium of Instruction or exemption routes' },
      { value: 'planning', label: 'Planning to Take Soon', hint: 'Preparing for upcoming 2026/27 cycles' }
    ]
  },
  {
    id: 'gpa',
    question: 'How strong is your academic GPA / CGPA?',
    icon: Award,
    options: [
      { value: 'high', label: 'High Achiever (3.70+ / 4.00)', hint: 'Competitive for merit-first awards' },
      { value: 'solid', label: 'Solid Profile (3.25 – 3.69)', hint: 'Strong with good SOP & motivation' },
      { value: 'moderate', label: 'Holistic / Leadership Focus (2.80+)', hint: 'Great for leadership & embassy tracks' }
    ]
  }
]

export default function ScholarshipMatchQuiz({
  onSelectScholarship,
  savedIds = [],
  onToggleSave
}) {
  const [stepIndex, setStepIndex] = useState(0)
  const [answers, setAnswers] = useState({
    degree: '',
    region: '',
    english: '',
    gpa: ''
  })
  const [showResults, setShowResults] = useState(false)

  const currentStep = STEPS[stepIndex]

  const handleOptionSelect = (value) => {
    const updated = { ...answers, [currentStep.id]: value }
    setAnswers(updated)

    if (stepIndex < STEPS.length - 1) {
      setStepIndex((prev) => prev + 1)
    } else {
      setShowResults(true)
    }
  }

  const resetQuiz = () => {
    setAnswers({ degree: '', region: '', english: '', gpa: '' })
    setStepIndex(0)
    setShowResults(false)
  }

  const matchedScholarships = useMemo(() => {
    if (!showResults) return []

    return SCHOLARSHIPS_DATA.map((sch) => {
      let score = 64

      // Degree match
      const degText = `${sch.degree || ''} ${sch.degreeLevel || ''}`.toLowerCase()
      if (answers.degree === 'bachelor' && (degText.includes('bachelor') || degText.includes('undergraduate') || degText.includes('all'))) {
        score += 14
      } else if (answers.degree === 'master' && (degText.includes('master') || degText.includes('all'))) {
        score += 14
      } else if (answers.degree === 'phd' && (degText.includes('phd') || degText.includes('doctoral') || degText.includes('all'))) {
        score += 14
      }

      // Region match
      if (answers.region === 'any') {
        score += 10
      } else if (sch.continent === answers.region) {
        score += 15
      }

      // Funding & Status bonus
      if (sch.fundingType === 'Fully Funded') score += 5
      if (sch.status === 'Open') score += 4

      // English / IELTS heuristic
      const ieltsText = `${sch.ieltsRequirement || ''} ${sch.englishRequirement || ''} ${sch.description || ''}`.toLowerCase()
      if (answers.english === 'moi' && (ieltsText.includes('moi') || ieltsText.includes('not required') || ieltsText.includes('optional') || ieltsText.includes('waiver'))) {
        score += 6
      } else if (answers.english === 'ielts-ready') {
        score += 4
      }

      return { ...sch, matchScore: Math.min(99, score) }
    })
      .sort((a, b) => b.matchScore - a.matchScore)
      .slice(0, 4)
  }, [answers, showResults])

  const progressPercent = showResults ? 100 : Math.round(((stepIndex + 1) / STEPS.length) * 100)

  return (
    <section className="section-match-quiz" id="scholarship-matchmaker">
      <div className="container">
        <div className="match-quiz-card">
          <div className="match-quiz-header">
            <div className="match-quiz-badge">
              <Sparkles size={14} />
              <span>Smart Scholarship Matchmaker</span>
            </div>
            <h2 className="match-quiz-title">
              Find Your Best-Fit Scholarships in <span>30 Seconds</span>
            </h2>
            <p className="match-quiz-subtitle">
              Answer 4 quick questions about your profile and get an instant shortlist of high-probability, fully funded awards.
            </p>
          </div>

          {/* Progress Bar */}
          <div className="match-progress-wrap">
            <div className="match-progress-meta">
              <span>{showResults ? 'Profile Matched!' : `Step ${stepIndex + 1} of ${STEPS.length}`}</span>
              <span>{progressPercent}%</span>
            </div>
            <div className="match-progress-track">
              <div className="match-progress-fill" style={{ width: `${progressPercent}%` }} />
            </div>
          </div>

          {!showResults ? (
            <div className="match-step-body">
              <div className="match-question-row">
                <currentStep.icon size={22} className="match-q-icon" />
                <h3>{currentStep.question}</h3>
              </div>

              <div className="match-options-grid">
                {currentStep.options.map((opt) => {
                  const selected = answers[currentStep.id] === opt.value
                  return (
                    <button
                      key={opt.value}
                      type="button"
                      className={`match-option-btn ${selected ? 'selected' : ''}`}
                      onClick={() => handleOptionSelect(opt.value)}
                    >
                      <div className="match-option-label">{opt.label}</div>
                      <div className="match-option-hint">{opt.hint}</div>
                    </button>
                  )
                })}
              </div>

              {stepIndex > 0 && (
                <div className="match-step-nav">
                  <button
                    type="button"
                    className="match-back-btn"
                    onClick={() => setStepIndex((prev) => Math.max(0, prev - 1))}
                  >
                    &larr; Previous Step
                  </button>
                </div>
              )}
            </div>
          ) : (
            <div className="match-results-body">
              <div className="match-results-topbar">
                <div className="match-results-summary">
                  <CheckCircle2 size={18} color="#10b981" />
                  <span>Top {matchedScholarships.length} Personalized Matches Ready</span>
                </div>
                <button type="button" className="match-retake-btn" onClick={resetQuiz}>
                  <RotateCcw size={14} />
                  <span>Retake Quiz</span>
                </button>
              </div>

              <div className="match-results-grid">
                {matchedScholarships.map((sch) => {
                  const isSaved = savedIds.includes(sch.id)
                  return (
                    <div key={sch.id} className="match-result-item">
                      <div className="match-result-top">
                        <span className="match-flag">{sch.flag}</span>
                        <span className="match-score-pill">{sch.matchScore}% Match</span>
                      </div>
                      <h4 className="match-result-name">{sch.name}</h4>
                      <div className="match-result-meta">
                        <span>{sch.country}</span>
                        <span>&bull;</span>
                        <span>{sch.fundingType}</span>
                      </div>
                      <p className="match-result-stipend">{sch.stipendAmount || sch.degree}</p>
                      <div className="match-result-actions">
                        <button
                          type="button"
                          className="match-view-btn"
                          onClick={() => onSelectScholarship && onSelectScholarship(sch)}
                        >
                          <span>View Portal</span>
                          <ArrowRight size={14} />
                        </button>
                        <button
                          type="button"
                          className={`match-save-btn ${isSaved ? 'saved' : ''}`}
                          onClick={() => onToggleSave && onToggleSave(sch.id)}
                          title={isSaved ? 'Remove from Shortlist' : 'Save to Shortlist'}
                        >
                          <Bookmark size={14} fill={isSaved ? 'currentColor' : 'none'} />
                          <span>{isSaved ? 'Saved' : 'Save'}</span>
                        </button>
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
