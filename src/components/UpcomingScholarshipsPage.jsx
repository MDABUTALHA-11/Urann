import React, { useState, useMemo } from 'react'
import {
  Calendar,
  Search,
  Clock,
  ExternalLink,
  Sparkles,
  CheckCircle2,
  Check,
  Info,
  DollarSign,
  FileCheck,
  X,
  Compass
} from 'lucide-react'
import { UPCOMING_SCHOLARSHIPS } from '../data/scholarshipSchedulesData.js'
import { translateText, useLanguage } from '../LanguageContext'

export default function UpcomingScholarshipsPage() {
  const language = useLanguage()
  const tx = (text) => translateText(text, language)
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedDegree, setSelectedDegree] = useState('all')
  const [selectedQuarter, setSelectedQuarter] = useState('all')
  const [selectedUpcomingModal, setSelectedUpcomingModal] = useState(null)

  const filteredUpcoming = useMemo(() => {
    return UPCOMING_SCHOLARSHIPS.filter((sch) => {
      const matchesSearch =
        sch.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        sch.country.toLowerCase().includes(searchQuery.toLowerCase()) ||
        sch.schedule.openDate.toLowerCase().includes(searchQuery.toLowerCase())

      const matchesDegree =
        selectedDegree === 'all' ||
        sch.degrees.some((d) => d.toLowerCase().includes(selectedDegree.toLowerCase()))

      const matchesQuarter =
        selectedQuarter === 'all' ||
        (selectedQuarter === 'q1' && (sch.schedule.openDate.includes('February') || sch.schedule.openDate.includes('March') || sch.schedule.openDate.includes('Jan'))) ||
        (selectedQuarter === 'q2' && (sch.schedule.openDate.includes('April') || sch.schedule.openDate.includes('May') || sch.schedule.openDate.includes('June'))) ||
        (selectedQuarter === 'q3' && (sch.schedule.openDate.includes('August') || sch.schedule.openDate.includes('September')))

      return matchesSearch && matchesDegree && matchesQuarter
    })
  }, [searchQuery, selectedDegree, selectedQuarter])

  return (
    <div className="upcoming-scholarships-page">
      {/* Hero Banner */}
      <section className="upcoming-hero-banner">
        <div className="container">
          <div className="upcoming-hero-content">
            <div className="upcoming-pill-tag">
              <Calendar size={14} />
              <span>{language === 'bn' ? 'বার্ষিক আবেদন রোডম্যাপ ও আসন্ন সেশন' : 'ANNUAL APPLICATION ROADMAP & UPCOMING CYCLES'}</span>
            </div>
            <h1 className="upcoming-title">
              {language === 'bn' ? 'আসন্ন আন্তর্জাতিক বৃত্তি' : 'Upcoming Global Scholarships'} <span>{language === 'bn' ? 'শিগগিরই আবেদন শুরু' : 'Opening Soon'}</span>
            </h1>
            <p className="upcoming-subtitle">
              {language === 'bn'
                ? 'আগামী মাসগুলোতে শুরু হতে যাওয়া সম্পূর্ণ অর্থায়িত সরকারি বৃত্তির জন্য আগেভাগে ট্রান্সক্রিপ্ট, মানসম্মত পরীক্ষার ফল ও শিক্ষকের সুপারিশ প্রস্তুত রাখুন।'
                : 'Fully funded international government scholarships launching in the coming months. Prepare your transcripts, standardized tests, and professor recommendations in advance to beat the competition.'}
            </p>

            <div className="upcoming-banner-grid">
              <div className="upcoming-banner-card">
                <span className="banner-season-tag">{language === 'bn' ? 'বসন্তকালীন সেশন (Q1)' : 'Spring Batch (Q1)'}</span>
                <h4>GKS Korea, Australia Awards, Fulbright</h4>
                <p>{language === 'bn' ? 'ফেব্রুয়ারি–মার্চে আবেদন শুরু। উন্নয়নমূলক বিষয় ও দ্বিপাক্ষিক বিনিময়কে অগ্রাধিকার দেওয়া হয়।' : 'Opening February – March. Strict priority for developmental fields and bilateral exchange.'}</p>
              </div>
              <div className="upcoming-banner-card">
                <span className="banner-season-tag">{language === 'bn' ? 'গ্রীষ্মকালীন সেশন (Q2)' : 'Summer Batch (Q2)'}</span>
                <h4>MEXT Japan, Taiwan MOFA, SINGA Round 2</h4>
                <p>{language === 'bn' ? 'মে–জুলাই জুড়ে ঢাকা, দিল্লি ও বিভিন্ন দেশে দূতাবাসের পরীক্ষা অনুষ্ঠিত হয়।' : 'Embassy exams conducted in Dhaka, Delhi, and worldwide throughout May – July.'}</p>
              </div>
              <div className="upcoming-banner-card">
                <span className="banner-season-tag">{language === 'bn' ? 'শরৎকালীন সেশন (Q3)' : 'Autumn Batch (Q3)'}</span>
                <h4>Chevening UK, Commonwealth, SI Sweden</h4>
                <p>{language === 'bn' ? 'যুক্তরাজ্য ও স্ক্যান্ডিনেভিয়ার বিশ্ববিদ্যালয়ে ভর্তির জন্য আগস্ট–সেপ্টেম্বরে আবেদন শুরু হয়।' : 'Opens August – September for UK and Scandinavian universities intake.'}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 12-Month Master Scholarship Calendar Roadmap */}
      <section className="container calendar-roadmap-section">
        <div className="calendar-header-box">
          <Compass size={22} className="text-amber-400" />
          <div>
            <h3>{language === 'bn' ? '১২ মাসের আন্তর্জাতিক বৃত্তি ক্যালেন্ডার' : 'The 12-Month Global Scholarship Calendar'}</h3>
            <p>{language === 'bn' ? 'বছরের প্রধান বৃত্তির আবেদন শুরুর সময় এক নজরে দেখুন, কোনো সুযোগ যেন বাদ না যায়।' : 'Major annual scholarship opening windows at a glance so you never miss an application cycle.'}</p>
          </div>
        </div>

        <div className="months-timeline-grid">
          <div className="month-col">
            <div className="month-name">JANUARY</div>
            <div className="month-badge open">Türkiye Scholarships</div>
            <div className="month-badge open">Brunei BDGS</div>
            <div className="month-badge open">Stipendium Hungaricum Deadline</div>
          </div>
          <div className="month-col highlight-month">
            <div className="month-name">FEBRUARY</div>
            <div className="month-badge open">Australia Awards (Feb 1)</div>
            <div className="month-badge open">GKS Korea Graduate</div>
            <div className="month-badge open">Swedish Institute (SI)</div>
            <div className="month-badge open">Fulbright Program Launch</div>
          </div>
          <div className="month-col">
            <div className="month-name">MARCH</div>
            <div className="month-badge">CSC China Deadlines</div>
            <div className="month-badge">Taiwan MOE/MOFA</div>
            <div className="month-badge">KAIST Fall Round</div>
          </div>
          <div className="month-col highlight-month">
            <div className="month-name">APRIL / MAY</div>
            <div className="month-badge open">MEXT Japan Embassy Track</div>
            <div className="month-badge">Swiss Govt Announcement</div>
            <div className="month-badge">Australia Awards Closes</div>
          </div>
          <div className="month-col">
            <div className="month-name">JUNE / JULY</div>
            <div className="month-badge">SINGA PhD Round 2</div>
            <div className="month-badge">MEXT Written Exams</div>
            <div className="month-badge">Results Rollout</div>
          </div>
          <div className="month-col highlight-month">
            <div className="month-name">AUGUST</div>
            <div className="month-badge open">Chevening UK Opens</div>
            <div className="month-badge">DAAD EPOS Database Refresh</div>
            <div className="month-badge">GKS Undergrad Opens</div>
          </div>
          <div className="month-col highlight-month">
            <div className="month-name">SEPTEMBER</div>
            <div className="month-badge open">Commonwealth UK Opens</div>
            <div className="month-badge open">Gates Cambridge Opens</div>
            <div className="month-badge">Erasmus EMJM Pre-Launch</div>
          </div>
          <div className="month-col">
            <div className="month-name">OCTOBER</div>
            <div className="month-badge open">Erasmus Mundus Active</div>
            <div className="month-badge open">French Eiffel Excellence</div>
            <div className="month-badge">Swedish Admissions Open</div>
          </div>
          <div className="month-col">
            <div className="month-name">NOV / DEC</div>
            <div className="month-badge">Chevening Deadline (Nov)</div>
            <div className="month-badge">Stipendium Hungaricum Opens</div>
            <div className="month-badge">CSC China Opens</div>
          </div>
        </div>
      </section>

      {/* Filter and Search Bar */}
      <section className="container upcoming-controls-section">
        <div className="upcoming-filter-bar">
          <div className="upcoming-search-box">
            <Search size={18} className="search-icon" />
            <input
              type="text"
              placeholder={language === 'bn' ? 'আসন্ন বৃত্তি খুঁজুন (যেমন: কোরিয়া, Chevening, অস্ট্রেলিয়া)...' : 'Search upcoming scholarships (e.g. Korea, Chevening, Australia)...'}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              aria-label={language === 'bn' ? 'আসন্ন বৃত্তি খুঁজুন' : 'Search upcoming scholarships'}
            />
            {searchQuery && (
              <button className="clear-search-btn" onClick={() => setSearchQuery('')}>
                <X size={15} />
              </button>
            )}
          </div>

          <div className="upcoming-dropdowns">
            <select
              value={selectedDegree}
              onChange={(e) => setSelectedDegree(e.target.value)}
              aria-label={language === 'bn' ? 'ডিগ্রি অনুযায়ী বাছাই' : 'Filter by degree'}
            >
              <option value="all">{tx('All Degrees')}</option>
              <option value="bachelor">{tx('Bachelor')}</option>
              <option value="master">{tx('Master')}</option>
              <option value="phd">{tx('PhD')}</option>
            </select>

            <select
              value={selectedQuarter}
              onChange={(e) => setSelectedQuarter(e.target.value)}
              aria-label={language === 'bn' ? 'আবেদন সেশন অনুযায়ী বাছাই' : 'Filter by schedule batch'}
            >
              <option value="all">{language === 'bn' ? 'সব আসন্ন সেশন' : 'All Upcoming Batches'}</option>
              <option value="q1">Q1: Feb – March Openings</option>
              <option value="q2">Q2: April – May Openings</option>
              <option value="q3">Q3: August – September Openings</option>
            </select>
          </div>
        </div>
      </section>

      {/* Upcoming Cards Grid */}
      <section className="container upcoming-cards-section">
        <div className="upcoming-cards-grid">
          {filteredUpcoming.map((sch) => (
            <article key={sch.id} className="upcoming-sch-card">
              <div className="upcoming-card-top">
                <div className="upcoming-banner-image-wrap">
                  <img src={sch.image} alt={sch.name} className="upcoming-card-bg" loading="lazy" />
                  <div className="upcoming-overlay" />
                  <span className="upcoming-badge-pill">
                    <Clock size={13} /> {sch.badge}
                  </span>
                  <span className="upcoming-country-badge">{sch.flag} {sch.country}</span>
                </div>

                <div className="upcoming-title-area">
                  <h2 className="upcoming-card-title">{sch.name}</h2>
                  <div className="upcoming-funding-pill">
                    <DollarSign size={13} /> {sch.fundingType}
                  </div>
                </div>
              </div>

              <div className="upcoming-card-body">
                {/* Expected Launch Dates Box */}
                <div className="upcoming-dates-box">
                  <div className="dates-row">
                    <span className="dates-label">
                            <Calendar size={13} /> {language === 'bn' ? 'সম্ভাব্য শুরুর তারিখ:' : 'Target Opening Date:'}
                    </span>
                    <strong className="dates-value opening-highlight">{sch.schedule.openDate}</strong>
                  </div>
                  <div className="dates-row">
                    <span className="dates-label">
                      <Clock size={13} /> {tx('Application Deadline')}:
                    </span>
                    <strong className="dates-value">{sch.schedule.deadline}</strong>
                  </div>
                </div>

                {/* Key Coverage */}
                <div className="upcoming-benefits-list">
                  <div className="benefit-item">
                    <CheckCircle2 size={14} className="text-emerald-500" />
                    <span><strong>{tx('Tuition')}:</strong> {sch.financialBenefits.tuition}</span>
                  </div>
                  <div className="benefit-item">
                    <CheckCircle2 size={14} className="text-emerald-500" />
                    <span><strong>{tx('Stipend')}:</strong> {sch.financialBenefits.stipend}</span>
                  </div>
                  {sch.financialBenefits.airfare && (
                    <div className="benefit-item">
                      <CheckCircle2 size={14} className="text-emerald-500" />
                      <span><strong>{tx('Airfare')}:</strong> {sch.financialBenefits.airfare}</span>
                    </div>
                  )}
                </div>

                {/* Prerequisites Snapshot */}
                <div className="upcoming-prereq-box">
                  <Info size={14} className="text-blue-500" />
                  <div>
                    <strong>{language === 'bn' ? 'পূর্বশর্ত:' : 'Prerequisites:'}</strong> CGPA &ge; {sch.eligibilityRules.minCgpa.toFixed(2)}/4.00 ({sch.eligibilityRules.minCgpaPercent}%+).{' '}
                    {sch.eligibilityRules.workExpYearsRequired > 0
                      ? (language === 'bn' ? `কমপক্ষে ${sch.eligibilityRules.workExpYearsRequired}+ বছরের পেশাগত অভিজ্ঞতা প্রয়োজন।` : `Requires ${sch.eligibilityRules.workExpYearsRequired}+ years professional experience.`)
                      : (language === 'bn' ? 'কাজের অভিজ্ঞতা প্রয়োজন নেই।' : 'No work experience required.')}{' '}
                    {sch.eligibilityRules.ieltsMandatory
                      ? (language === 'bn' ? 'IELTS বাধ্যতামূলক' : 'Mandatory IELTS')
                      : (language === 'bn' ? 'ইংরেজি MOI গ্রহণযোগ্য' : 'English MOI accepted')}
                  </div>
                </div>
              </div>

              {/* Card Footer Actions */}
              <div className="upcoming-card-footer">
                <button
                  className="btn-upcoming-details"
                  onClick={() => setSelectedUpcomingModal(sch)}
                >
                  <Info size={15} />
                  <span>{language === 'bn' ? 'প্রস্তুতি তালিকা ও সময়সূচি' : 'Preparation Checklist & Schedule'}</span>
                </button>

                <a
                  href={sch.portalUrl || sch.infoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-upcoming-portal-link"
                  title="Visit official authority portal"
                >
                  <span>{tx('Official Portal')}</span>
                  <ExternalLink size={14} />
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>


      {/* 6-Month Advance Preparation Playbook */}
      <section className="container playbook-section">
        <div className="playbook-box">
          <div className="playbook-header">
            <Sparkles size={22} className="text-amber-400" />
            <div>
              <h2>{language === 'bn' ? 'আসন্ন বৃত্তির জন্য ৬ মাস আগে থেকে কীভাবে প্রস্তুতি নেবেন' : 'How to Prepare 6 Months Ahead to Win Upcoming Scholarships'}</h2>
              <p>{language === 'bn' ? 'সেরা প্রার্থীরা আবেদন পোর্টাল খোলার কয়েক মাস আগেই প্রস্তুতি শুরু করেন। যাচাইকৃত এই তালিকা অনুসরণ করুন।' : 'Top candidates start months before the application portal opens. Follow this verified checklist.'}</p>
            </div>
          </div>

          <div className="playbook-steps-grid">
            <div className="playbook-card">
              <span className="playbook-num">{language === 'bn' ? 'ধাপ ১' : 'Step 1'}</span>
              <h4>{language === 'bn' ? 'পাসপোর্ট ও পরিচয়পত্র যাচাই' : 'Passport & Identity Audit'}</h4>
              <p>{language === 'bn' ? 'পাসপোর্টের মেয়াদ অন্তত ১৮ মাস আছে কি না নিশ্চিত করুন। পাসপোর্ট, জাতীয় পরিচয়পত্র ও শিক্ষাগত সনদে নামের বানান মিলিয়ে নিন।' : 'Ensure your passport has at least 18 months of remaining validity. Fix any spelling discrepancy between your passport, National ID, and educational certificates.'}</p>
            </div>
            <div className="playbook-card">
              <span className="playbook-num">{language === 'bn' ? 'ধাপ ২' : 'Step 2'}</span>
              <h4>{language === 'bn' ? 'বোর্ড ও MOFA সত্যায়ন' : 'Board & MOFA Attestation'}</h4>
              <p>{language === 'bn' ? 'মূল একাডেমিক ট্রান্সক্রিপ্ট ও সাময়িক সনদ শিক্ষা বোর্ড এবং পররাষ্ট্র মন্ত্রণালয় (MOFA) থেকে সত্যায়িত করান।' : 'Get original academic transcripts and provisional certificates attested by your Education Board, HEC/UGC, and Ministry of Foreign Affairs (MOFA).'}</p>
            </div>
            <div className="playbook-card">
              <span className="playbook-num">{language === 'bn' ? 'ধাপ ৩' : 'Step 3'}</span>
              <h4>{language === 'bn' ? 'প্রয়োজনীয় মানসম্মত পরীক্ষার প্রস্তুতি' : 'Targeted Standardized Exams'}</h4>
              <p>{language === 'bn' ? 'যুক্তরাজ্য, অস্ট্রেলিয়া বা যুক্তরাষ্ট্রে আবেদনের জন্য IELTS Academic-এ মোট ৬.৫+ (কোনো ব্যান্ড ৬.০-এর কম নয়) অথবা TOEFL দিন। ইংরেজি মাধ্যমে পড়াশোনার (MOI) সনদ সংগ্রহ করুন।' : 'Sit for IELTS Academic (Aim for 6.5+ overall with no band < 6.0) or TOEFL iBT if targeting UK, Australia, or US. Secure an English Medium of Instruction (MOI) letter.'}</p>
            </div>
            <div className="playbook-card">
              <span className="playbook-num">{language === 'bn' ? 'ধাপ ৪' : 'Step 4'}</span>
              <h4>{language === 'bn' ? 'আগেভাগে ২ জন সুপারিশকারী ঠিক করুন' : 'Secure 2 Strong Referees Early'}</h4>
              <p>{language === 'bn' ? 'বিভাগীয় প্রধান বা থিসিস সুপারভাইজারের সঙ্গে যোগাযোগ করুন। তাঁদের সক্রিয় প্রাতিষ্ঠানিক ইমেইল ব্যবহার নিশ্চিত করুন।' : 'Reach out to former department heads or thesis supervisors. Ensure they have an active institutional email (@university.edu) as free Gmail accounts are often flagged.'}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Details Modal */}
      {selectedUpcomingModal && (
        <div className="modal-backdrop-custom" onClick={() => setSelectedUpcomingModal(null)}>
          <div className="running-detail-modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header-styled">
              <div className="modal-title-left">
                <span className="modal-flag">{selectedUpcomingModal.flag}</span>
                <div>
                  <h3>{selectedUpcomingModal.name}</h3>
                  <span className="modal-country-tag">{selectedUpcomingModal.country} • Opening: {selectedUpcomingModal.schedule.openDate}</span>
                </div>
              </div>
              <button
                className="modal-close-btn"
                onClick={() => setSelectedUpcomingModal(null)}
                aria-label="Close"
              >
                <X size={20} />
              </button>
            </div>

            <div className="modal-scrollable-body">
              {/* Official Source Link */}
              <div className="modal-portal-highlight">
                <div className="portal-highlight-info">
                  <span className="highlight-tag">{language === 'bn' ? 'কর্তৃপক্ষের অফিশিয়াল পোর্টাল' : 'Official Authority Portal'}</span>
                  <a
                    href={selectedUpcomingModal.portalUrl || selectedUpcomingModal.infoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="portal-link-url"
                  >
                    {selectedUpcomingModal.portalUrl || selectedUpcomingModal.infoUrl} <ExternalLink size={14} />
                  </a>
                </div>
                <a
                  href={selectedUpcomingModal.portalUrl || selectedUpcomingModal.infoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-modal-portal-direct"
                >
                  {language === 'bn' ? 'পোর্টাল বুকমার্ক করুন' : 'Bookmark Portal'}
                </a>
              </div>

              {/* Schedule Pipeline */}
              <h4 className="modal-section-heading">
                <Calendar size={16} /> {language === 'bn' ? 'সম্ভাব্য আবেদন সময়রেখা' : 'Projected Application Timeline'}
              </h4>
              <div className="modal-schedule-timeline">
                <div className="timeline-step">
                  <div className="step-dot active" />
                  <div className="step-content">
                    <span className="timeline-date">{selectedUpcomingModal.schedule.openDate}</span>
                    <strong>{language === 'bn' ? 'আবেদন পোর্টাল চালু' : 'Portal Opens for Submissions'}</strong>
                    <p>{language === 'bn' ? 'অফিশিয়াল নির্দেশিকা প্রকাশ এবং অনলাইন আবেদন ফর্ম চালু।' : 'Official guidelines released and online application form is published.'}</p>
                  </div>
                </div>

                <div className="timeline-step">
                  <div className="step-dot urgent" />
                  <div className="step-content">
                    <span className="timeline-date deadline-color">{selectedUpcomingModal.schedule.deadline}</span>
                    <strong className="deadline-color">{tx('Application Deadline')}</strong>
                    <p>{language === 'bn' ? 'প্রবন্ধ, সনদ ও সুপারিশপত্র জমা দেওয়ার শেষ সময়।' : 'Submission cutoff for essays, certificates, and referee letters.'}</p>
                  </div>
                </div>

                <div className="timeline-step">
                  <div className="step-dot" />
                  <div className="step-content">
                    <span className="timeline-date">{selectedUpcomingModal.schedule.interviews || selectedUpcomingModal.schedule.documentScreening || selectedUpcomingModal.schedule.writtenExams || 'Screening Phase'}</span>
                    <strong>{language === 'bn' ? 'বাছাই, পরীক্ষা ও সাক্ষাৎকার' : 'Screening, Exams & Interviews'}</strong>
                    <p>{language === 'bn' ? 'প্রাথমিকভাবে নির্বাচিত প্রার্থীরা লিখিত পরীক্ষা বা দূতাবাসের সাক্ষাৎকারে অংশ নেবেন।' : 'Shortlisted candidates undergo written tests or embassy interviews.'}</p>
                  </div>
                </div>

                <div className="timeline-step">
                  <div className="step-dot" />
                  <div className="step-content">
                    <span className="timeline-date">{selectedUpcomingModal.schedule.results}</span>
                    <strong>{language === 'bn' ? 'চূড়ান্ত বৃত্তির ফলাফল প্রকাশ' : 'Final Awards Announcement'}</strong>
                    <p>{language === 'bn' ? 'বিজয়ীদের তালিকা প্রকাশ এবং বৃত্তি-সংক্রান্ত নিয়োগপত্র পাঠানো হবে।' : 'Official winner lists published and scholarship placement packages dispatched.'}</p>
                  </div>
                </div>
              </div>

              {/* Financial Package */}
              <h4 className="modal-section-heading" style={{ marginTop: '24px' }}>
                <DollarSign size={16} /> {language === 'bn' ? 'সম্পূর্ণ আর্থিক সহায়তা' : 'Complete Financial Coverage'}
              </h4>
              <div className="modal-benefits-grid">
                <div className="benefit-card">
                  <span className="benefit-title">{tx('Tuition')}</span>
                  <span className="benefit-desc">{selectedUpcomingModal.financialBenefits.tuition}</span>
                </div>
                <div className="benefit-card">
                  <span className="benefit-title">{language === 'bn' ? 'মাসিক জীবনযাত্রার ভাতা' : 'Monthly Living Allowance'}</span>
                  <span className="benefit-desc">{selectedUpcomingModal.financialBenefits.stipend}</span>
                </div>
                {selectedUpcomingModal.financialBenefits.airfare && (
                  <div className="benefit-card">
                    <span className="benefit-title">Return Flights</span>
                    <span className="benefit-desc">{selectedUpcomingModal.financialBenefits.airfare}</span>
                  </div>
                )}
                {selectedUpcomingModal.financialBenefits.establishmentAllowance && (
                  <div className="benefit-card">
                    <span className="benefit-title">Relocation / Setup Grant</span>
                    <span className="benefit-desc">{selectedUpcomingModal.financialBenefits.establishmentAllowance}</span>
                  </div>
                )}
              </div>

              {/* Advance Document Checklist */}
              <h4 className="modal-section-heading" style={{ marginTop: '24px' }}>
                <FileCheck size={16} /> Pre-Opening Document Checklist
              </h4>
              <ul className="modal-docs-checklist">
                {selectedUpcomingModal.requiredDocuments.map((doc, idx) => (
                  <li key={idx} className="doc-check-item">
                    <Check size={14} className="doc-check-icon" />
                    <span>{doc}</span>
                  </li>
                ))}
              </ul>

              {/* Tips & Math Rules */}
              <h4 className="modal-section-heading" style={{ marginTop: '24px' }}>
                <Sparkles size={16} /> Insider Tips & Eligibility Strategy
              </h4>
              <div className="modal-tips-box">
                <p><strong>Selection Math Formula:</strong> {JSON.stringify(selectedUpcomingModal.mathFormulaDetails).replace(/["{}]/g, ' ')}</p>
                <p style={{ marginTop: '10px' }}><strong>Winning Advice:</strong> {selectedUpcomingModal.applicationTips}</p>
              </div>
            </div>

            <div className="modal-footer-styled">
              <button
                className="btn-modal-close"
                onClick={() => setSelectedUpcomingModal(null)}
              >
                Close
              </button>
              <a
                href={selectedUpcomingModal.portalUrl || selectedUpcomingModal.infoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-modal-apply-link"
              >
                <span>Check Official Circular</span>
                <ExternalLink size={16} />
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
