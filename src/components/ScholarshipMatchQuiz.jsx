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
import { useLanguage } from '../LanguageContext'

const STEPS = [
  {
    id: 'degree',
    question: 'Which degree level are you targeting?',
    questionBn: 'আপনি কোন ডিগ্রির জন্য আবেদন করতে চান?',
    icon: GraduationCap,
    options: [
      { value: 'bachelor', label: "Bachelor's / Undergraduate", labelBn: 'স্নাতক / আন্ডারগ্র্যাজুয়েট', hint: 'High School / HSC / A-Level graduates', hintBn: 'উচ্চমাধ্যমিক / HSC / A-Level উত্তীর্ণ' },
      { value: 'master', label: "Master's Degree", labelBn: 'স্নাতকোত্তর ডিগ্রি', hint: 'BSc / BA / BBA graduates', hintBn: 'BSc / BA / BBA উত্তীর্ণ' },
      { value: 'phd', label: 'PhD / Doctoral Research', labelBn: 'PhD / ডক্টরাল গবেষণা', hint: 'MSc / MPhil / Research track', hintBn: 'MSc / MPhil / গবেষণাভিত্তিক' }
    ]
  },
  {
    id: 'region',
    question: 'Where would you love to study?',
    questionBn: 'আপনি কোন অঞ্চলে পড়তে আগ্রহী?',
    icon: Globe,
    options: [
      { value: 'any', label: 'Anywhere (Best Fully Funded)', labelBn: 'যেকোনো দেশ (সম্পূর্ণ অর্থায়নের সুযোগ)', hint: 'Maximize acceptance & stipend odds', hintBn: 'ভর্তি ও বৃত্তি পাওয়ার সম্ভাবনা বাড়ান' },
      { value: 'europe', label: 'Europe (Germany, UK, Hungary, etc.)', labelBn: 'ইউরোপ (জার্মানি, UK, হাঙ্গেরি ইত্যাদি)', hint: 'DAAD, Erasmus, Chevening, Stipendium', hintBn: 'DAAD, Erasmus, Chevening, Stipendium' },
      { value: 'asia', label: 'Asia (Japan, Korea, China, Türkiye)', labelBn: 'এশিয়া (জাপান, কোরিয়া, চীন, তুরস্ক)', hint: 'MEXT, GKS, CSC, Türkiye Bursları', hintBn: 'MEXT, GKS, CSC, Türkiye Bursları' },
      { value: 'north-america', label: 'USA & Canada', labelBn: 'যুক্তরাষ্ট্র ও কানাডা', hint: 'Fulbright, Vanier, Knight-Hennessy', hintBn: 'Fulbright, Vanier, Knight-Hennessy' },
      { value: 'oceania', label: 'Australia & New Zealand', labelBn: 'অস্ট্রেলিয়া ও নিউজিল্যান্ড', hint: 'Australia Awards, Manaaki NZ', hintBn: 'Australia Awards, Manaaki NZ' }
    ]
  },
  {
    id: 'english',
    question: 'What is your IELTS / English proficiency status?',
    questionBn: 'আপনার IELTS / ইংরেজি দক্ষতার বর্তমান অবস্থা কী?',
    icon: FileCheck2,
    options: [
      { value: 'ielts-ready', label: 'IELTS 6.5+ / TOEFL Ready', labelBn: 'IELTS 6.5+ / TOEFL প্রস্তুত', hint: 'Eligible for all top competitive programs', hintBn: 'শীর্ষ প্রতিযোগিতামূলক প্রোগ্রামে আবেদনযোগ্য' },
      { value: 'moi', label: 'MOI / No-IELTS Preferred', labelBn: 'MOI / IELTS ছাড়া আবেদন পছন্দ', hint: 'Medium of Instruction or exemption routes', hintBn: 'মাধ্যমের সনদ বা IELTS ছাড়ের সুযোগ' },
      { value: 'planning', label: 'Planning to Take Soon', labelBn: 'শিগগিরই পরীক্ষা দেওয়ার পরিকল্পনা', hint: 'Preparing for upcoming 2026/27 cycles', hintBn: 'আসন্ন ২০২৬/২৭ সেশনের প্রস্তুতি' }
    ]
  },
  {
    id: 'gpa',
    question: 'How strong is your academic GPA / CGPA?',
    questionBn: 'আপনার একাডেমিক GPA / CGPA কেমন?',
    icon: Award,
    options: [
      { value: 'high', label: 'High Achiever (3.70+ / 4.00)', labelBn: 'উচ্চ ফলাফল (৩.৭০+ / ৪.০০)', hint: 'Competitive for merit-first awards', hintBn: 'মেধাভিত্তিক বৃত্তির জন্য প্রতিযোগিতামূলক' },
      { value: 'solid', label: 'Solid Profile (3.25 – 3.69)', labelBn: 'ভালো প্রোফাইল (৩.২৫ – ৩.৬৯)', hint: 'Strong with good SOP & motivation', hintBn: 'ভালো SOP ও মোটিভেশনসহ শক্তিশালী আবেদন' },
      { value: 'moderate', label: 'Holistic / Leadership Focus (2.80+)', labelBn: 'সামগ্রিক / নেতৃত্বভিত্তিক (২.৮০+)', hint: 'Great for leadership & embassy tracks', hintBn: 'নেতৃত্ব ও দূতাবাস-ভিত্তিক প্রোগ্রামের জন্য উপযোগী' }
    ]
  }
]

export default function ScholarshipMatchQuiz({
  onSelectScholarship,
  savedIds = [],
  onToggleSave
}) {
  const isBangla = useLanguage() === 'bn'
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
              <span>{isBangla ? 'স্মার্ট বৃত্তি খোঁজার সহায়ক' : 'Smart Scholarship Matchmaker'}</span>
            </div>
            <h2 className="match-quiz-title">
              {isBangla ? <>মাত্র <span>৩০ সেকেন্ডে</span> আপনার জন্য উপযুক্ত বৃত্তি খুঁজুন</> : <>Find Your Best-Fit Scholarships in <span>30 Seconds</span></>}
            </h2>
            <p className="match-quiz-subtitle">
              {isBangla ? 'আপনার প্রোফাইল সম্পর্কে ৪টি প্রশ্নের উত্তর দিয়ে সম্ভাবনাময় সম্পূর্ণ অর্থায়িত বৃত্তির সংক্ষিপ্ত তালিকা পান।' : 'Answer 4 quick questions about your profile and get an instant shortlist of high-probability, fully funded awards.'}
            </p>
          </div>

          {/* Progress Bar */}
          <div className="match-progress-wrap">
            <div className="match-progress-meta">
              <span>{showResults ? (isBangla ? 'প্রোফাইলের সঙ্গে মিলেছে!' : 'Profile Matched!') : (isBangla ? `${STEPS.length}টির মধ্যে ধাপ ${stepIndex + 1}` : `Step ${stepIndex + 1} of ${STEPS.length}`)}</span>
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
                <h3>{isBangla ? currentStep.questionBn : currentStep.question}</h3>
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
                      <div className="match-option-label">{isBangla ? opt.labelBn : opt.label}</div>
                      <div className="match-option-hint">{isBangla ? opt.hintBn : opt.hint}</div>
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
                    {isBangla ? '← আগের ধাপ' : '← Previous Step'}
                  </button>
                </div>
              )}
            </div>
          ) : (
            <div className="match-results-body">
              <div className="match-results-topbar">
                <div className="match-results-summary">
                  <CheckCircle2 size={18} color="#10b981" />
                  <span>{isBangla ? `${matchedScholarships.length}টি ব্যক্তিগতভাবে মেলানো সুযোগ প্রস্তুত` : `Top ${matchedScholarships.length} Personalized Matches Ready`}</span>
                </div>
                <button type="button" className="match-retake-btn" onClick={resetQuiz}>
                  <RotateCcw size={14} />
                  <span>{isBangla ? 'কুইজ আবার দিন' : 'Retake Quiz'}</span>
                </button>
              </div>

              <div className="match-results-grid">
                {matchedScholarships.map((sch) => {
                  const isSaved = savedIds.includes(sch.id)
                  return (
                    <div key={sch.id} className="match-result-item">
                      <div className="match-result-top">
                        <span className="match-flag">{sch.flag}</span>
                        <span className="match-score-pill">{sch.matchScore}% {isBangla ? 'মিল' : 'Match'}</span>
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
                          <span>{isBangla ? 'পোর্টাল দেখুন' : 'View Portal'}</span>
                          <ArrowRight size={14} />
                        </button>
                        <button
                          type="button"
                          className={`match-save-btn ${isSaved ? 'saved' : ''}`}
                          onClick={() => onToggleSave && onToggleSave(sch.id)}
                          title={isSaved ? (isBangla ? 'তালিকা থেকে সরান' : 'Remove from Shortlist') : (isBangla ? 'তালিকায় সংরক্ষণ করুন' : 'Save to Shortlist')}
                        >
                          <Bookmark size={14} fill={isSaved ? 'currentColor' : 'none'} />
                          <span>{isSaved ? (isBangla ? 'সংরক্ষিত' : 'Saved') : (isBangla ? 'সংরক্ষণ' : 'Save')}</span>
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
