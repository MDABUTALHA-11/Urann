import React, { useState, useMemo } from 'react'
import {
  Calculator,
  CheckCircle2,
  XCircle,
  AlertTriangle,
  Sparkles,
  Printer,
  ChevronDown,
  ChevronUp,
  RefreshCw,
  Info,
  BookOpen
} from 'lucide-react'
import { SCHOLARSHIP_RULES_ENGINE } from '../data/scholarshipSchedulesData.js'
import { translateText, useLanguage } from '../LanguageContext'

export default function ScholarshipCalculatorPage() {
  const language = useLanguage()
  const tx = (text) => translateText(text, language)
  // User Profile Form State
  const [profile, setProfile] = useState({
    degree: 'Master',
    cgpa: 3.45,
    cgpaScale: '4.00',
    fieldOfStudy: 'stem', // 'stem', 'business', 'humanities', 'medicine'
    englishType: 'ielts', // 'ielts', 'toefl', 'duolingo', 'moi', 'none'
    ieltsScore: 6.5,
    toeflScore: 85,
    duolingoScore: 110,
    hasMoiLetter: true,
    workYears: 2,
    weeklyHours: 35,
    researchPapers: 1,
    leadershipLevel: 'medium', // 'low', 'medium', 'high'
    age: 25,
    nationality: 'bangladesh'
  })

  const [activeFilterTab, setActiveFilterTab] = useState('all') // 'all', 'eligible', 'borderline', 'ineligible'
  const [expandedCardId, setExpandedCardId] = useState(null)

  // Calculated Work Hours (Annualized: 40 weeks per year standard calculation used by UK/EU agencies)
  const computedTotalWorkHours = useMemo(() => {
    return Math.round(profile.workYears * profile.weeklyHours * 40)
  }, [profile.workYears, profile.weeklyHours])

  // Normalized IELTS Equivalent Score for Calculations
  const normalizedIelts = useMemo(() => {
    if (profile.englishType === 'ielts') return parseFloat(profile.ieltsScore) || 0
    if (profile.englishType === 'toefl') {
      const t = parseFloat(profile.toeflScore) || 0
      if (t >= 105) return 8.0
      if (t >= 94) return 7.5
      if (t >= 79) return 6.5
      if (t >= 60) return 6.0
      return 5.5
    }
    if (profile.englishType === 'duolingo') {
      const d = parseFloat(profile.duolingoScore) || 0
      if (d >= 135) return 7.5
      if (d >= 120) return 7.0
      if (d >= 105) return 6.5
      if (d >= 90) return 6.0
      return 5.0
    }
    if (profile.englishType === 'moi') return 6.5 // Standard MOI equivalent weight
    return 0
  }, [profile.englishType, profile.ieltsScore, profile.toeflScore, profile.duolingoScore])

  // Percentage equivalent of CGPA
  const cgpaPercentage = useMemo(() => {
    const val = parseFloat(profile.cgpa) || 0
    return Math.min(100, Math.round((val / 4.0) * 100))
  }, [profile.cgpa])

  // Mathematical Evaluation Matrix Execution
  const calculatedResults = useMemo(() => {
    const results = SCHOLARSHIP_RULES_ENGINE.map((sch) => {
      const fails = []
      const warnings = []
      const breakdown = []

      // Rule 1: Degree Match
      const degreeMatches = sch.targetDegrees.includes(profile.degree)
      if (!degreeMatches) {
        fails.push(`Target degree '${profile.degree}' is not offered by this specific scholarship program (Offered for: ${sch.targetDegrees.join(', ')})`)
        breakdown.push({
          criterion: 'Target Degree Level',
          required: sch.targetDegrees.join(', '),
          applicant: profile.degree,
          status: 'FAIL',
          diff: 'Incompatible degree cycle'
        })
      } else {
        breakdown.push({
          criterion: 'Target Degree Level',
          required: sch.targetDegrees.join(', '),
          applicant: profile.degree,
          status: 'PASS',
          diff: 'Compatible'
        })
      }

      // Rule 2: Minimum CGPA Math
      const requiredCgpa = (sch.cgpaRulesByDegree && sch.cgpaRulesByDegree[profile.degree]) || sch.minCgpa
      const userCgpa = parseFloat(profile.cgpa) || 0
      const cgpaDiff = parseFloat((userCgpa - requiredCgpa).toFixed(2))

      if (userCgpa < requiredCgpa) {
        fails.push(`Academic CGPA (${userCgpa.toFixed(2)}/4.00) is below statutory minimum (${requiredCgpa.toFixed(2)}/4.00). Deficit: -${Math.abs(cgpaDiff).toFixed(2)} points`)
        breakdown.push({
          criterion: 'Academic CGPA Cutoff',
          required: `${requiredCgpa.toFixed(2)} / 4.00`,
          applicant: `${userCgpa.toFixed(2)} / 4.00`,
          status: 'FAIL',
          diff: `Short by ${Math.abs(cgpaDiff).toFixed(2)} CGPA points`
        })
      } else if (cgpaDiff < 0.20) {
        warnings.push(`CGPA is near the minimum cut-off (+${cgpaDiff.toFixed(2)} margin). Competitive pool is high.`)
        breakdown.push({
          criterion: 'Academic CGPA Cutoff',
          required: `${requiredCgpa.toFixed(2)} / 4.00`,
          applicant: `${userCgpa.toFixed(2)} / 4.00`,
          status: 'WARNING',
          diff: `+${cgpaDiff.toFixed(2)} margin above minimum`
        })
      } else {
        breakdown.push({
          criterion: 'Academic CGPA Cutoff',
          required: `${requiredCgpa.toFixed(2)} / 4.00`,
          applicant: `${userCgpa.toFixed(2)} / 4.00`,
          status: 'PASS',
          diff: `+${cgpaDiff.toFixed(2)} safe surplus points`
        })
      }

      // Rule 3: Age Ceiling Math
      const maxAge = (sch.maxAgeByDegree && sch.maxAgeByDegree[profile.degree]) || 99
      const userAge = parseInt(profile.age, 10) || 24
      const ageDiff = maxAge - userAge

      if (userAge > maxAge) {
        fails.push(`Age (${userAge} yrs) exceeds statutory age ceiling (Max ${maxAge} yrs for ${profile.degree}). Over by ${Math.abs(ageDiff)} years`)
        breakdown.push({
          criterion: `Age Restriction (${profile.degree})`,
          required: `< ${maxAge} years old`,
          applicant: `${userAge} years old`,
          status: 'FAIL',
          diff: `Exceeds cutoff by +${Math.abs(ageDiff)} years`
        })
      } else {
        breakdown.push({
          criterion: `Age Restriction (${profile.degree})`,
          required: maxAge >= 90 ? 'No Age Ceiling' : `< ${maxAge} years old`,
          applicant: `${userAge} years old`,
          status: 'PASS',
          diff: maxAge >= 90 ? 'Universal Eligibility' : `${ageDiff} years safety buffer`
        })
      }

      // Rule 4: Mandatory Work Experience Hours Math
      const requiredHours = sch.minWorkExpHours || 0
      const hoursDiff = computedTotalWorkHours - requiredHours

      if (requiredHours > 0) {
        if (computedTotalWorkHours < requiredHours) {
          fails.push(`Work experience (${computedTotalWorkHours} hrs / ${profile.workYears} yrs) fails the legal threshold (${requiredHours} hrs / ${sch.minWorkExpYears} yrs). Deficit: -${Math.abs(hoursDiff)} hours`)
          breakdown.push({
            criterion: 'Verifiable Work Experience',
            required: `${requiredHours} hours (${sch.minWorkExpYears} yrs minimum)`,
            applicant: `${computedTotalWorkHours} hours (${profile.workYears} yrs)`,
            status: 'FAIL',
            diff: `Missing ${Math.abs(hoursDiff)} verifiable hours`
          })
        } else {
          breakdown.push({
            criterion: 'Verifiable Work Experience',
            required: `${requiredHours} hours minimum`,
            applicant: `${computedTotalWorkHours} hours verified`,
            status: 'PASS',
            diff: `+${hoursDiff} hours surplus experience`
          })
        }
      } else {
        breakdown.push({
          criterion: 'Work Experience',
          required: '0 hours (Not mandatory)',
          applicant: `${computedTotalWorkHours} hours recorded`,
          status: 'PASS',
          diff: 'No mandatory work hour barrier'
        })
      }

      // Rule 5: English Language Proficiency Math
      if (sch.ieltsRequired) {
        if (profile.englishType === 'none' || profile.englishType === 'moi') {
          fails.push(`Formal IELTS/TOEFL is legally mandatory for this scholarship (Minimum score: ${sch.minIeltsScore} IELTS). English MOI is not accepted.`)
          breakdown.push({
            criterion: 'English Standardized Test',
            required: `Mandatory IELTS Academic &ge; ${sch.minIeltsScore}`,
            applicant: profile.englishType === 'moi' ? 'Medium of Instruction (MOI) Only' : 'No Test Score',
            status: 'FAIL',
            diff: 'Test missing / Not accepted'
          })
        } else if (normalizedIelts < sch.minIeltsScore) {
          fails.push(`English score (${normalizedIelts}) is below required band (${sch.minIeltsScore}). Short by ${(sch.minIeltsScore - normalizedIelts).toFixed(1)} band points`)
          breakdown.push({
            criterion: 'English Language Score',
            required: `IELTS Band &ge; ${sch.minIeltsScore}`,
            applicant: `Equivalent Band ${normalizedIelts}`,
            status: 'FAIL',
            diff: `Short by ${(sch.minIeltsScore - normalizedIelts).toFixed(1)} band score`
          })
        } else {
          breakdown.push({
            criterion: 'English Language Score',
            required: `IELTS Band &ge; ${sch.minIeltsScore}`,
            applicant: `Equivalent Band ${normalizedIelts}`,
            status: 'PASS',
            diff: `+${(normalizedIelts - sch.minIeltsScore).toFixed(1)} band surplus`
          })
        }
      } else {
        // MOI is accepted or test is optional
        breakdown.push({
          criterion: 'English Language Policy',
          required: sch.moiAccepted ? 'MOI Accepted or IELTS Optional' : 'Flexible',
          applicant: profile.englishType.toUpperCase(),
          status: 'PASS',
          diff: 'Satisfies language clause'
        })
      }

      // Compute Overall Profile Match Score Percentage (0 to 100%)
      const academicComponent = Math.min(100, (userCgpa / 4.0) * 100) * 0.40
      const languageComponent = Math.min(100, (normalizedIelts / 9.0) * 100) * 0.20
      const expComponent = Math.min(100, (computedTotalWorkHours / 2800) * 100) * 0.20
      const researchComponent = Math.min(100, (profile.researchPapers * 35)) * 0.10
      const leadershipComponent = (profile.leadershipLevel === 'high' ? 100 : profile.leadershipLevel === 'medium' ? 70 : 40) * 0.10

      let totalCompositeScore = Math.round(
        academicComponent + languageComponent + expComponent + researchComponent + leadershipComponent
      )

      // Deduct penalties if fails exist
      if (fails.length > 0) {
        totalCompositeScore = Math.max(15, totalCompositeScore - fails.length * 25)
      }

      // Final Mathematical Status Determination
      let status = 'ELIGIBLE' // 'ELIGIBLE' | 'BORDERLINE' | 'INELIGIBLE'
      if (fails.length > 0) {
        status = 'INELIGIBLE'
      } else if (warnings.length > 0 || totalCompositeScore < 72) {
        status = 'BORDERLINE'
      } else {
        status = 'ELIGIBLE'
      }

      return {
        id: sch.id,
        name: sch.name,
        acceptanceTier: sch.acceptanceTier,
        status,
        matchScore: totalCompositeScore,
        fails,
        warnings,
        breakdown,
        statement:
          status === 'ELIGIBLE'
            ? sch.whyEligibleStatement({ ...profile, workHours: computedTotalWorkHours })
            : sch.whyIneligibleStatement({ ...profile, workHours: computedTotalWorkHours }, fails.concat(warnings))
      }
    })

    return results
  }, [profile, computedTotalWorkHours, normalizedIelts])

  // Count Statistics
  const stats = useMemo(() => {
    const eligibleCount = calculatedResults.filter((r) => r.status === 'ELIGIBLE').length
    const borderlineCount = calculatedResults.filter((r) => r.status === 'BORDERLINE').length
    const ineligibleCount = calculatedResults.filter((r) => r.status === 'INELIGIBLE').length
    return {
      eligible: eligibleCount,
      borderline: borderlineCount,
      ineligible: ineligibleCount,
      total: calculatedResults.length
    }
  }, [calculatedResults])

  // Filtered Cards to display
  const displayedCards = useMemo(() => {
    if (activeFilterTab === 'eligible') {
      return calculatedResults.filter((r) => r.status === 'ELIGIBLE')
    }
    if (activeFilterTab === 'borderline') {
      return calculatedResults.filter((r) => r.status === 'BORDERLINE')
    }
    if (activeFilterTab === 'ineligible') {
      return calculatedResults.filter((r) => r.status === 'INELIGIBLE')
    }
    return calculatedResults
  }, [calculatedResults, activeFilterTab])

  // Reset Profile to Default
  const handleResetProfile = () => {
    setProfile({
      degree: 'Master',
      cgpa: 3.45,
      cgpaScale: '4.00',
      fieldOfStudy: 'stem',
      englishType: 'ielts',
      ieltsScore: 6.5,
      toeflScore: 85,
      duolingoScore: 110,
      hasMoiLetter: true,
      workYears: 2,
      weeklyHours: 35,
      researchPapers: 1,
      leadershipLevel: 'medium',
      age: 25,
      nationality: 'bangladesh'
    })
  }

  // Print Summary Handler
  const handlePrintAssessment = () => {
    window.print()
  }

  return (
    <div className="scholarship-calculator-page">
      {/* Hero Header */}
      <section className="calculator-hero-banner">
        <div className="container">
          <div className="calculator-hero-content">
            <div className="calculator-badge-tag">
              <Calculator size={15} />
              <span>{language === 'bn' ? 'ভর্তি ও যোগ্যতার গাণিতিক বিশ্লেষণ' : 'MATHEMATICAL ADMISSIONS & ELIGIBILITY ENGINE'}</span>
            </div>
            <h1 className="calculator-title">
              {language === 'bn' ? 'বৃত্তির যোগ্যতা' : 'Scholarship Eligibility'} <span>{language === 'bn' ? 'ও সম্ভাবনা ক্যালকুলেটর' : '& Odds Calculator'}</span>
            </h1>
            <p className="calculator-subtitle">
              {language === 'bn'
                ? <>আপনার সঠিক একাডেমিক তথ্য দিন। আমাদের মূল্যায়ন ব্যবস্থা ১২টিরও বেশি আন্তর্জাতিক বৃত্তির যোগ্যতার শর্ত হিসাব করে এবং কোনগুলোতে <strong>আবেদন করতে পারবেন</strong> বা <strong>পারবেন না</strong> তা স্পষ্টভাবে দেখায়।</>
                : <>Input your exact academic metrics. Our mathematical evaluation engine calculates statutory cut-offs across 12+ world premier scholarships and provides clear mathematical proof stating <strong>which ones you CAN apply for</strong> and <strong>which ones you CANNOT</strong>.</>}
            </p>
          </div>
        </div>
      </section>

      {/* Main Interactive Dashboard (2 Column Grid: Profile Inputs on Left, Real-Time Math Evaluation on Right) */}
      <div className="container calculator-main-layout">
        {/* Left Column: Profile Inputs Form */}
        <aside className="calc-form-sidebar">
          <div className="calc-form-box">
            <div className="form-box-header">
              <div className="header-icon-wrap">
                <Sparkles size={18} className="text-amber-500" />
              </div>
              <div>
                <h3>{language === 'bn' ? 'আপনার আবেদনকারীর প্রোফাইল' : 'Your Applicant Profile'}</h3>
                <p>{language === 'bn' ? 'তথ্য বদলালে মিলের স্কোর সঙ্গে সঙ্গে পুনরায় হিসাব হবে' : 'Adjust values to recalculate instant match scores'}</p>
              </div>
              <button
                className="btn-form-reset"
                onClick={handleResetProfile}
                title={language === 'bn' ? 'নমুনা মানে রিসেট করুন' : 'Reset to sample values'}
              >
                <RefreshCw size={14} />
              </button>
            </div>

            {/* Target Degree */}
            <div className="form-group-custom">
              <label htmlFor="input-degree">{language === 'bn' ? 'লক্ষ্য ডিগ্রির স্তর' : 'Target Degree Level'}</label>
              <select
                id="input-degree"
                value={profile.degree}
                onChange={(e) => setProfile({ ...profile, degree: e.target.value })}
              >
                <option value="Bachelor">{language === 'bn' ? 'স্নাতক ডিগ্রি' : 'Bachelor Degree (Undergraduate)'}</option>
                <option value="Master">{language === 'bn' ? 'স্নাতকোত্তর ডিগ্রি' : 'Master Degree (Postgraduate)'}</option>
                <option value="PhD">{language === 'bn' ? 'পিএইচডি / ডক্টরাল ফেলোশিপ' : 'PhD / Doctoral Fellowship'}</option>
              </select>
            </div>

            {/* Academic CGPA Slider & Numeric Box */}
            <div className="form-group-custom">
              <div className="label-with-value">
                <label htmlFor="input-cgpa">{language === 'bn' ? 'একাডেমিক CGPA (৪.০০-এর মধ্যে)' : 'Academic CGPA (Out of 4.00 Scale)'}</label>
                <span className="live-cgpa-pill">
                  {parseFloat(profile.cgpa).toFixed(2)} / 4.00 ({cgpaPercentage}%)
                </span>
              </div>
              <div className="cgpa-slider-wrap">
                <input
                  id="input-cgpa"
                  type="range"
                  min="2.00"
                  max="4.00"
                  step="0.05"
                  value={profile.cgpa}
                  onChange={(e) => setProfile({ ...profile, cgpa: parseFloat(e.target.value) })}
                />
              </div>
              <div className="cgpa-quick-chips">
                {[2.80, 3.00, 3.25, 3.50, 3.75, 4.00].map((val) => (
                  <button
                    key={val}
                    type="button"
                    className={`quick-chip ${Math.abs(profile.cgpa - val) < 0.01 ? 'active' : ''}`}
                    onClick={() => setProfile({ ...profile, cgpa: val })}
                  >
                    {val.toFixed(2)}
                  </button>
                ))}
              </div>
            </div>

            {/* Applicant Age */}
            <div className="form-group-custom">
              <label htmlFor="input-age">{language === 'bn' ? 'আপনার বর্তমান বয়স (বছর)' : 'Your Current Age (Years)'}</label>
              <input
                id="input-age"
                type="number"
                min="16"
                max="60"
                value={profile.age}
                onChange={(e) => setProfile({ ...profile, age: parseInt(e.target.value, 10) || 20 })}
              />
              <span className="form-hint">
                {language === 'bn' ? 'Türkiye (স্নাতকোত্তরে ৩০-এর কম), MEXT (৩৫-এর কম) ও Eiffel France (২৭-এর কম)-এর জন্য বয়সসীমা প্রযোজ্য।' : 'Strict age cutoffs apply for Türkiye (<30 for Master), MEXT (<35), and Eiffel France (<27).'}
              </span>
            </div>

            {/* Professional Work Experience */}
            <div className="form-group-custom">
              <div className="label-with-value">
                <label htmlFor="input-work-years">{language === 'bn' ? 'স্নাতক-পরবর্তী কাজের অভিজ্ঞতা' : 'Post-Graduation Work Experience'}</label>
                <span className="live-cgpa-pill hours-pill">
                  {computedTotalWorkHours.toLocaleString()} {language === 'bn' ? 'ঘণ্টা' : 'Hours'}
                </span>
              </div>
              <div className="work-controls-row">
                <select
                  id="input-work-years"
                  value={profile.workYears}
                  onChange={(e) => setProfile({ ...profile, workYears: parseFloat(e.target.value) })}
                >
                  <option value={0}>{language === 'bn' ? '০ বছর (নতুন স্নাতক / পূর্ণকালীন কাজ নেই)' : '0 Years (Fresh Graduate / No full-time work)'}</option>
                  <option value={1}>{language === 'bn' ? '১ বছর (প্রায় ১,৪০০ ঘণ্টা)' : '1 Year (Approx. 1,400 Hours)'}</option>
                  <option value={2}>{language === 'bn' ? '২ বছর (প্রায় ২,৮০০ ঘণ্টা - Chevening/DAAD-এর শর্ত পূরণ)' : '2 Years (Approx. 2,800 Hours - Meets Chevening/DAAD)'}</option>
                  <option value={3}>{language === 'bn' ? '৩ বছর (প্রায় ৪,২০০ ঘণ্টা - SI Sweden-এর শর্ত পূরণ)' : '3 Years (Approx. 4,200 Hours - Meets SI Sweden)'}</option>
                  <option value={4}>{language === 'bn' ? '৪ বছর (প্রায় ৫,৬০০ ঘণ্টা)' : '4 Years (Approx. 5,600 Hours)'}</option>
                  <option value={5}>{language === 'bn' ? '৫+ বছর (অভিজ্ঞ পেশাজীবী)' : '5+ Years Senior Career'}</option>
                </select>
              </div>
              <span className="form-hint">
                {language === 'bn' ? 'হিসাব:' : 'Computed as'} {profile.workYears} {language === 'bn' ? 'বছর' : 'yrs'} &times; {profile.weeklyHours} {language === 'bn' ? 'ঘণ্টা/সপ্তাহ' : 'hrs/wk'} &times; 40 {language === 'bn' ? 'সপ্তাহ' : 'wks'} = <strong>{computedTotalWorkHours.toLocaleString()} {language === 'bn' ? 'ঘণ্টা' : 'hours'}</strong>.
              </span>
            </div>

            {/* English Language Proficiency */}
            <div className="form-group-custom">
              <label htmlFor="input-english-type">{language === 'bn' ? 'ইংরেজি ভাষার পরীক্ষা' : 'English Language Test'}</label>
              <select
                id="input-english-type"
                value={profile.englishType}
                onChange={(e) => setProfile({ ...profile, englishType: e.target.value })}
              >
                <option value="ielts">IELTS Academic</option>
                <option value="toefl">TOEFL iBT</option>
                <option value="duolingo">Duolingo English Test (DET)</option>
                <option value="moi">{language === 'bn' ? 'ইংরেজি মাধ্যমে পড়াশোনা (শুধু MOI সনদ)' : 'English Medium of Instruction (MOI Letter Only)'}</option>
                <option value="none">{language === 'bn' ? 'এখনো পরীক্ষা দিইনি (পরীক্ষা দেব / শুধু MOI)' : 'No Test Yet (Planning to take / MOI only)'}</option>
              </select>

              {profile.englishType === 'ielts' && (
                <div className="sub-input-box">
                  <label>{language === 'bn' ? 'IELTS-এর সামগ্রিক ব্যান্ড স্কোর:' : 'IELTS Overall Band Score:'}</label>
                  <select
                    value={profile.ieltsScore}
                    onChange={(e) => setProfile({ ...profile, ieltsScore: parseFloat(e.target.value) })}
                  >
                    {[5.5, 6.0, 6.5, 7.0, 7.5, 8.0, 8.5, 9.0].map((b) => (
                      <option key={b} value={b}>Band {b.toFixed(1)}</option>
                    ))}
                  </select>
                </div>
              )}

              {profile.englishType === 'toefl' && (
                <div className="sub-input-box">
                  <label>{language === 'bn' ? 'TOEFL iBT মোট স্কোর (০–১২০):' : 'TOEFL iBT Total Score (0 - 120):'}</label>
                  <input
                    type="number"
                    min="40"
                    max="120"
                    value={profile.toeflScore}
                    onChange={(e) => setProfile({ ...profile, toeflScore: parseInt(e.target.value, 10) || 0 })}
                  />
                </div>
              )}
            </div>

            {/* Research Publications & Extracurriculars */}
            <div className="form-row-two-col">
              <div className="form-group-custom">
                <label htmlFor="input-research">{language === 'bn' ? 'গবেষণাপত্র' : 'Research Papers'}</label>
                <select
                  id="input-research"
                  value={profile.researchPapers}
                  onChange={(e) => setProfile({ ...profile, researchPapers: parseInt(e.target.value, 10) })}
                >
                  <option value={0}>0 Publications</option>
                  <option value={1}>1 Journal / Conf.</option>
                  <option value={2}>2 Papers</option>
                  <option value={3}>3+ Published</option>
                </select>
              </div>

              <div className="form-group-custom">
                <label htmlFor="input-leadership">{language === 'bn' ? 'নেতৃত্ব ও সহশিক্ষা কার্যক্রম' : 'Leadership & ECs'}</label>
                <select
                  id="input-leadership"
                  value={profile.leadershipLevel}
                  onChange={(e) => setProfile({ ...profile, leadershipLevel: e.target.value })}
                >
                  <option value="low">Standard / Low</option>
                  <option value="medium">Medium (Clubs / Lead)</option>
                  <option value="high">High (Founder / Award)</option>
                </select>
              </div>
            </div>
          </div>
        </aside>

        {/* Right Column: Calculated Results & Mathematical Breakdown */}
        <main className="calc-results-main">
          {/* Summary Scorecard Bar */}
          <div className="calc-summary-scorecard">
            <div className="scorecard-header">
              <div>
                <h2>{language === 'bn' ? 'গাণিতিক মূল্যায়নের সারাংশ' : 'Mathematical Evaluation Summary'}</h2>
                <p>{language === 'bn' ? '১২টি প্রধান আন্তর্জাতিক বৃত্তির তাৎক্ষণিক হিসাবের ফলাফল' : 'Real-time calculation results across 12 flagship global awards'}</p>
              </div>
              <button
                className="btn-print-summary"
                onClick={handlePrintAssessment}
                title={language === 'bn' ? 'মূল্যায়নের সারাংশ প্রিন্ট বা সংরক্ষণ করুন' : 'Print or Save Assessment Summary'}
              >
                <Printer size={15} />
                <span>{language === 'bn' ? 'রিপোর্ট প্রিন্ট করুন' : 'Print Report'}</span>
              </button>
            </div>

            {/* Quick Counters Row */}
            <div className="calc-counters-grid">
              <div
                className={`calc-counter-pill eligible-pill ${activeFilterTab === 'eligible' ? 'active' : ''}`}
                onClick={() => setActiveFilterTab(activeFilterTab === 'eligible' ? 'all' : 'eligible')}
              >
                <CheckCircle2 size={18} />
                <div className="counter-text">
                  <span className="counter-num">{stats.eligible}</span>
                  <span className="counter-desc">{language === 'bn' ? 'আপনি আবেদন করতে পারবেন' : 'You CAN Apply'}</span>
                </div>
              </div>

              <div
                className={`calc-counter-pill borderline-pill ${activeFilterTab === 'borderline' ? 'active' : ''}`}
                onClick={() => setActiveFilterTab(activeFilterTab === 'borderline' ? 'all' : 'borderline')}
              >
                <AlertTriangle size={18} />
                <div className="counter-text">
                  <span className="counter-num">{stats.borderline}</span>
                  <span className="counter-desc">{language === 'bn' ? 'সীমান্তবর্তী / প্রতিযোগিতামূলক' : 'Borderline / Stretch'}</span>
                </div>
              </div>

              <div
                className={`calc-counter-pill ineligible-pill ${activeFilterTab === 'ineligible' ? 'active' : ''}`}
                onClick={() => setActiveFilterTab(activeFilterTab === 'ineligible' ? 'all' : 'ineligible')}
              >
                <XCircle size={18} />
                <div className="counter-text">
                  <span className="counter-num">{stats.ineligible}</span>
                  <span className="counter-desc">{language === 'bn' ? 'আবেদন করা যাবে না (বাধা আছে)' : 'Cannot Apply (Blocked)'}</span>
                </div>
              </div>
            </div>

            {/* Active Filter Pill Bar */}
            <div className="calc-filter-tabs">
              <button
                className={`filter-tab-btn ${activeFilterTab === 'all' ? 'active' : ''}`}
                onClick={() => setActiveFilterTab('all')}
              >
                {language === 'bn' ? 'সব মূল্যায়ন' : tx('All Evaluations')} ({stats.total})
              </button>
              <button
                className={`filter-tab-btn ${activeFilterTab === 'eligible' ? 'active' : ''}`}
                onClick={() => setActiveFilterTab('eligible')}
              >
                ✅ {language === 'bn' ? 'যোগ্য বৃত্তির সুযোগ' : 'Eligible Opportunities'} ({stats.eligible})
              </button>
              <button
                className={`filter-tab-btn ${activeFilterTab === 'borderline' ? 'active' : ''}`}
                onClick={() => setActiveFilterTab('borderline')}
              >
                ⚠️ {language === 'bn' ? 'সীমান্তবর্তী / প্রতিযোগিতামূলক' : 'Borderline / Competitive'} ({stats.borderline})
              </button>
              <button
                className={`filter-tab-btn ${activeFilterTab === 'ineligible' ? 'active' : ''}`}
                onClick={() => setActiveFilterTab('ineligible')}
              >
                ❌ {language === 'bn' ? 'অযোগ্য' : 'Ineligible'} ({stats.ineligible})
              </button>
            </div>
          </div>

          {/* Cards List: Each Scholarship with Mathematical Statement */}
          <div className="calculated-cards-stack">
            {displayedCards.map((item) => {
              const isExpanded = expandedCardId === item.id

              return (
                <div
                  key={item.id}
                  className={`calculated-sch-card ${
                    item.status === 'ELIGIBLE'
                      ? 'card-status-eligible'
                      : item.status === 'BORDERLINE'
                      ? 'card-status-borderline'
                      : 'card-status-ineligible'
                  }`}
                >
                  <div className="card-primary-row">
                    <div className="card-identity-group">
                      <div className="status-icon-wrap">
                        {item.status === 'ELIGIBLE' && <CheckCircle2 size={24} className="text-emerald-500" />}
                        {item.status === 'BORDERLINE' && <AlertTriangle size={24} className="text-amber-500" />}
                        {item.status === 'INELIGIBLE' && <XCircle size={24} className="text-rose-500" />}
                      </div>

                      <div className="sch-name-meta">
                        <h3>{item.name}</h3>
                        <div className="meta-badges-row">
                          <span className={`status-text-pill ${item.status.toLowerCase()}`}>
                            {item.status === 'ELIGIBLE' && (language === 'bn' ? '✓ এখনই আবেদন করতে পারবেন' : '✓ YOU CAN APPLY NOW')}
                            {item.status === 'BORDERLINE' && (language === 'bn' ? '⚠ প্রতিযোগিতাপূর্ণ আবেদন' : '⚠ BORDERLINE APPLICATION')}
                            {item.status === 'INELIGIBLE' && (language === 'bn' ? '✕ এখনো আবেদন করা যাবে না' : '✕ CANNOT APPLY YET')}
                          </span>
                          <span className="acceptance-tier-pill">{language === 'bn' ? 'গ্রহণযোগ্যতার স্তর:' : 'Acceptance:'} {item.acceptanceTier}</span>
                        </div>
                      </div>
                    </div>

                    <div className="card-score-gauge">
                      <div className="gauge-circle">
                        <span className="gauge-percent">{item.matchScore}%</span>
                        <span className="gauge-label">{language === 'bn' ? 'মিল' : 'Match'}</span>
                      </div>
                    </div>
                  </div>

                  {/* Clear Statement of Mathematical Fact */}
                  <div className="card-statement-box">
                    <div className="statement-icon">
                      <Info size={16} />
                    </div>
                    <div className="statement-text">
                      <strong>{language === 'bn' ? 'গাণিতিক বিশ্লেষণ:' : 'Mathematical Statement:'}</strong> {item.statement}
                    </div>
                  </div>

                  {/* Toggle Detailed Math Breakdown Button */}
                  <div className="card-expand-action">
                    <button
                      className="btn-toggle-breakdown"
                      onClick={() => setExpandedCardId(isExpanded ? null : item.id)}
                    >
                      <span>{language === 'bn'
                        ? (isExpanded ? 'গাণিতিক প্রমাণ ও ঘাটতি লুকান' : 'বিস্তারিত গাণিতিক বিশ্লেষণ ও প্রমাণ দেখুন')
                        : (isExpanded ? 'Hide Mathematical Proof & Deficits' : 'View Detailed Math Breakdown & Proof')}</span>
                      {isExpanded ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                    </button>
                  </div>

                  {/* Expandable Mathematical Proof Table */}
                  {isExpanded && (
                    <div className="card-expanded-breakdown">
                      <table className="breakdown-table">
                        <thead>
                          <tr>
                            <th>{language === 'bn' ? 'যোগ্যতার শর্ত' : 'Eligibility Criterion'}</th>
                            <th>{language === 'bn' ? 'আনুষ্ঠানিক শর্ত' : 'Statutory Requirement'}</th>
                            <th>{language === 'bn' ? 'আপনার দেওয়া প্রোফাইল' : 'Your Submitted Profile'}</th>
                            <th>{language === 'bn' ? 'ফলাফল ও গাণিতিক ব্যবধান' : 'Result & Math Margin'}</th>
                          </tr>
                        </thead>
                        <tbody>
                          {item.breakdown.map((b, idx) => (
                            <tr key={idx} className={`row-status-${b.status.toLowerCase()}`}>
                              <td>
                                <strong>{b.criterion}</strong>
                              </td>
                              <td>{b.required}</td>
                              <td>{b.applicant}</td>
                              <td>
                                <span className={`table-status-tag ${b.status.toLowerCase()}`}>
                                  {b.status === 'PASS' && (language === 'bn' ? '✓ উত্তীর্ণ' : '✓ PASSED')}
                                  {b.status === 'WARNING' && (language === 'bn' ? '⚠ সতর্কতা' : '⚠ CAUTION')}
                                  {b.status === 'FAIL' && (language === 'bn' ? '✕ ঘাটতি' : '✕ DEFICIT')}
                                </span>
                                <span className="diff-note">{b.diff}</span>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>

                      {/* Actionable Strategy to Turn Ineligible into Eligible */}
                      {item.status !== 'ELIGIBLE' && (
                        <div className="actionable-fix-box">
                          <Sparkles size={16} className="text-amber-500" />
                          <div>
                            <strong>{language === 'bn' ? 'এই যোগ্যতার ঘাটতি কীভাবে পূরণ করবেন:' : 'How to Bridge this Mathematical Gap:'}</strong>
                            <p>
                              {item.id === 'chevening-uk' &&
                                'Gain documented employment (full-time, part-time, or volunteering) until you reach exactly 2,800 hours. Keep letters on official organization letterhead.'}
                              {item.id === 'daad-epos' &&
                                'DAAD legally mandates 24 months of work experience accumulated AFTER completion of the Bachelor degree. Accumulate 2 years to unlock EPOS funding.'}
                              {item.id === 'australia-awards' &&
                                'Sit for IELTS Academic and achieve at least an overall 6.5 with no band less than 6.0, and ensure you have 2+ years of professional experience.'}
                              {item.id === 'gates-cambridge' &&
                                'Gates Cambridge prioritizes academic intellect and social commitment. Aim for top 5% CGPA ranking and prepare a high-impact research proposal.'}
                              {item.id === 'mext-japan' &&
                                'Study Japanese and English written exam past papers from Embassy of Japan archives. Scoring above 80% on the written tests overrides borderline CGPAs.'}
                              {item.id === 'swedish-institute' &&
                                'Ensure your documented work hours exceed 3,000 hours and download the strict official SI template forms before applying in February.'}
                              {(!['chevening-uk', 'daad-epos', 'australia-awards', 'gates-cambridge', 'mext-japan', 'swedish-institute'].includes(item.id)) &&
                                'Review the statutory prerequisites above and boost your Statement of Purpose (SOP) and referee credentials to strengthen your applicant score.'}
                            </p>
                          </div>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              )
            })}
          </div>

        </main>
      </div>

      {/* Calculator FAQs for AdSense Quality Compliance */}
      <section className="container calculator-faq-section">
        <div className="faq-box">
          <div className="faq-header">
            <BookOpen size={20} className="text-blue-500" />
            <h2>Frequently Asked Questions on Scholarship Mathematics</h2>
          </div>
          <div className="faq-grid">
            <div className="faq-item">
              <h4>How is the Chevening 2,800-Hour Rule Calculated?</h4>
              <p>
                Chevening calculates work experience based on weeks worked and hours per week (e.g. 35 hrs/wk &times; 40 weeks &times; 2 years = 2,800 hours). You can combine full-time, part-time, voluntary work, and paid internships, but anything under 2,800 hours results in automatic computer disqualification.
              </p>
            </div>
            <div className="faq-item">
              <h4>Can I Apply with an English MOI Letter Instead of IELTS?</h4>
              <p>
                Yes! Major world scholarships including <strong>Chinese Government CSC</strong>, <strong>Türkiye Scholarships</strong>, <strong>Stipendium Hungaricum (Hungary)</strong>, and select <strong>Erasmus Mundus programs</strong> officially accept an English Medium of Instruction (MOI) certificate from your university without requiring IELTS.
              </p>
            </div>
            <div className="faq-item">
              <h4>What is the Minimum CGPA for Fully Funded Scholarships?</h4>
              <p>
                Most government scholarships require a minimum of <strong>2.80 to 3.00 out of 4.00</strong> (70% to 75%). For elite programs like Gates Cambridge or Commonwealth PhDs, a CGPA of <strong>3.50 to 3.80+</strong> is typically required.
              </p>
            </div>
            <div className="faq-item">
              <h4>Are There Hard Age Limits?</h4>
              <p>
                Türkiye Scholarships limits Master applicants to under 30 and PhD to under 35. MEXT Japan limits research students to under 35. Conversely, <strong>Erasmus Mundus, Chevening, and Commonwealth UK have NO age limits</strong> whatsoever!
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
