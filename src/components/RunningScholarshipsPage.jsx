import React, { useState, useMemo, useEffect } from 'react'
import {
  Search,
  Calendar,
  ExternalLink,
  Clock,
  CheckCircle2,
  AlertTriangle,
  FileText,
  DollarSign,
  GraduationCap,
  Sparkles,
  Info,
  ShieldCheck,
  Plane,
  X,
  Check
} from 'lucide-react'
import { RUNNING_SCHOLARSHIPS } from '../data/scholarshipSchedulesData.js'
import { translateText, useLanguage } from '../LanguageContext'

export default function RunningScholarshipsPage() {
  const language = useLanguage()
  const tx = (text) => translateText(text, language)
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedDegree, setSelectedDegree] = useState('all')
  const [selectedContinent, setSelectedContinent] = useState('all')
  const [selectedScholarshipModal, setSelectedScholarshipModal] = useState(null)
  const [activeTab, setActiveTab] = useState('cards') // 'cards' | 'schedule-table'

  useEffect(() => {
    const schParam = new URLSearchParams(window.location.search).get('scholarship')
    if (schParam) {
      const matched = RUNNING_SCHOLARSHIPS.find((s) => s.id === schParam)
      if (matched) setSelectedScholarshipModal(matched)
    }
  }, [])

  const filteredScholarships = useMemo(() => {
    return RUNNING_SCHOLARSHIPS.filter((sch) => {
      const matchesSearch =
        sch.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        sch.country.toLowerCase().includes(searchQuery.toLowerCase()) ||
        sch.fundingType.toLowerCase().includes(searchQuery.toLowerCase()) ||
        sch.schedule.deadline.toLowerCase().includes(searchQuery.toLowerCase())

      const matchesDegree =
        selectedDegree === 'all' ||
        sch.degrees.some((d) => d.toLowerCase().includes(selectedDegree.toLowerCase()))

      const matchesContinent =
        selectedContinent === 'all' ||
        sch.continent.toLowerCase().includes(selectedContinent.toLowerCase())

      return matchesSearch && matchesDegree && matchesContinent
    })
  }, [searchQuery, selectedDegree, selectedContinent])

  return (
    <div className="running-scholarships-page">
      {/* Hero Header */}
      <section className="running-hero-banner">
        <div className="container">
          <div className="running-hero-content">
            <div className="running-live-beacon">
              <span className="live-pulse-dot" />
              <span>{language === 'bn' ? 'আবেদন চলছে • ২০২৬/২০২৭ সেশন' : 'LIVE APPLICATION WINDOWS • 2026/2027 CYCLES'}</span>
            </div>
            <h1 className="running-title">
              {language === 'bn' ? 'চলমান বৃত্তি' : 'Running Scholarships'} <span>{language === 'bn' ? 'এখনই আবেদন করুন' : 'Open Right Now'}</span>
            </h1>
            <p className="running-subtitle">
              {language === 'bn'
                ? 'যাচাইকৃত আন্তর্জাতিক বৃত্তিতে এখনই অনলাইনে আবেদন করুন। সরকারি অফিশিয়াল পোর্টাল, আবেদনের শেষ সময় এবং ধাপে ধাপে সম্পূর্ণ সময়সূচি দেখুন।'
                : 'Verified global scholarships currently accepting online applications. Access direct official government portals, application submission deadlines, and comprehensive stage-by-stage schedules.'}
            </p>

            <div className="running-stats-row">
              <div className="running-stat-card">
                <span className="stat-number">{RUNNING_SCHOLARSHIPS.length}+</span>
                <span className="stat-label">{language === 'bn' ? 'চলমান প্রধান বৃত্তি' : 'Active Flagship Awards'}</span>
              </div>
              <div className="running-stat-card">
                <span className="stat-number">100%</span>
                <span className="stat-label">{language === 'bn' ? 'যাচাইকৃত অফিশিয়াল পোর্টাল' : 'Verified Official Portals'}</span>
              </div>
              <div className="running-stat-card">
                <span className="stat-number">$0 Fee</span>
                <span className="stat-label">{language === 'bn' ? 'সরকারি পোর্টালে সরাসরি আবেদন' : 'Government Direct Submissions'}</span>
              </div>
              <div className="running-stat-card">
                <span className="stat-number">€1.4K - £1.7K</span>
                <span className="stat-label">{language === 'bn' ? 'মাসিক বৃত্তির পরিমাণ' : 'Monthly Stipend Range'}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Filter & View Toggle Bar */}
      <section className="container running-controls-section">
        <div className="running-filter-bar">
          <div className="running-search-box">
            <Search size={18} className="search-icon" />
            <input
              type="text"
              placeholder={language === 'bn' ? 'বৃত্তি, দেশ বা শেষ সময় দিয়ে খুঁজুন...' : 'Search by scholarship, country, or deadline...'}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              aria-label={language === 'bn' ? 'চলমান বৃত্তি খুঁজুন' : 'Search running scholarships'}
            />
            {searchQuery && (
              <button className="clear-search-btn" onClick={() => setSearchQuery('')}>
                <X size={15} />
              </button>
            )}
          </div>

          <div className="running-dropdowns-group">
            <select
              value={selectedDegree}
              onChange={(e) => setSelectedDegree(e.target.value)}
              aria-label={language === 'bn' ? 'ডিগ্রি অনুযায়ী বাছাই' : 'Filter by degree'}
            >
              <option value="all">{language === 'bn' ? 'সব ডিগ্রি (স্নাতক, স্নাতকোত্তর, পিএইচডি)' : 'All Degrees (Bachelor, Master, PhD)'}</option>
              <option value="bachelor">{language === 'bn' ? 'স্নাতক ডিগ্রি' : 'Bachelor Degrees'}</option>
              <option value="master">{language === 'bn' ? 'স্নাতকোত্তর ডিগ্রি' : 'Master Degrees'}</option>
              <option value="phd">{language === 'bn' ? 'পিএইচডি / ডক্টরাল' : 'PhD / Doctoral'}</option>
            </select>

            <select
              value={selectedContinent}
              onChange={(e) => setSelectedContinent(e.target.value)}
              aria-label={language === 'bn' ? 'অঞ্চল অনুযায়ী বাছাই' : 'Filter by region'}
            >
              <option value="all">{tx('All Continents')}</option>
              <option value="europe">{tx('Europe')}</option>
              <option value="asia">{tx('Asia')}</option>
              <option value="oceania">{tx('Oceania')}</option>
              <option value="north america">{tx('North America')}</option>
            </select>

            <div className="view-mode-toggle">
              <button
                className={`view-toggle-btn ${activeTab === 'cards' ? 'active' : ''}`}
                onClick={() => setActiveTab('cards')}
                title={language === 'bn' ? 'কার্ড ভিউ' : 'Card View'}
              >
                {language === 'bn' ? 'কার্ড ভিউ' : 'Cards View'}
              </button>
              <button
                className={`view-toggle-btn ${activeTab === 'schedule-table' ? 'active' : ''}`}
                onClick={() => setActiveTab('schedule-table')}
                title={language === 'bn' ? 'সময়সূচির ছক' : 'Schedule Matrix'}
              >
                {language === 'bn' ? 'সম্পূর্ণ সময়সূচি' : 'Full Schedule Table'}
              </button>
            </div>
          </div>
        </div>

        {/* Quick Summary Pill Bar */}
        <div className="running-summary-bar">
          <div className="summary-left">
            {language === 'bn' ? 'এখন আবেদন গ্রহণ করছে এমন চলমান বৃত্তি:' : 'Showing'} <strong>{filteredScholarships.length}</strong> {language === 'bn' ? 'টি' : 'actively running scholarships accepting applications right now.'}
          </div>
          <div className="summary-right">
            <span className="portal-guarantee-tag">
              <ShieldCheck size={14} /> {language === 'bn' ? 'সরকারি অফিশিয়াল URL যাচাইকৃত' : 'Official Government URLs Verified'}
            </span>
          </div>
        </div>
      </section>

      {/* Main Content Area */}
      <section className="container running-content-section">
        {filteredScholarships.length === 0 ? (
          <div className="running-empty-state">
            <AlertTriangle size={48} className="empty-icon" />
            <h3>{language === 'bn' ? 'আপনার ফিল্টারের সঙ্গে মেলে এমন চলমান বৃত্তি নেই' : 'No running scholarships found matching your filter'}</h3>
            <p>{language === 'bn' ? 'অনুসন্ধান মুছুন অথবা ডিগ্রি ও মহাদেশের ফিল্টার বদলে দেখুন।' : 'Try clearing your search query or switching degree and continent filters.'}</p>
            <button
              className="btn-reset-filters"
              onClick={() => {
                setSearchQuery('')
                setSelectedDegree('all')
                setSelectedContinent('all')
              }}
            >
              {language === 'bn' ? 'সব ফিল্টার রিসেট করুন' : 'Reset All Filters'}
            </button>
          </div>
        ) : activeTab === 'cards' ? (
          <div className="running-cards-grid">
            {filteredScholarships.map((sch) => (
              <article key={sch.id} className="running-sch-card">
                <div className="running-card-header">
                  <div className="card-image-wrap">
                    <img src={sch.image} alt={sch.name} className="card-bg-img" loading="lazy" />
                    <div className="card-image-overlay" />
                    <span className="card-live-badge">
                      <Clock size={13} /> {sch.badge}
                    </span>
                    <span className="card-flag-badge">{sch.flag} {sch.country}</span>
                  </div>

                  <div className="card-title-wrap">
                    <h2 className="card-scholarship-name">{sch.name}</h2>
                    <div className="card-funding-pill">
                      <DollarSign size={13} /> {sch.fundingType}
                    </div>
                  </div>
                </div>

                <div className="running-card-body">
                  {/* Schedule Snapshot Highlights */}
                  <div className="schedule-snapshot-box">
                    <div className="snapshot-item">
                      <span className="snapshot-label">
                        <Calendar size={13} /> {tx('Application Deadline')}
                      </span>
                      <strong className="snapshot-value deadline-highlight">{sch.schedule.deadline}</strong>
                    </div>
                    <div className="snapshot-item">
                      <span className="snapshot-label">
                        <Clock size={13} /> {tx('Evaluation & Interviews')}
                      </span>
                      <strong className="snapshot-value">{sch.schedule.interview || sch.schedule.evaluation || 'Spring 2026'}</strong>
                    </div>
                    <div className="snapshot-item">
                      <span className="snapshot-label">
                        <GraduationCap size={13} /> {tx('Intake Semester')}
                      </span>
                      <strong className="snapshot-value">{sch.schedule.classStart || 'Autumn 2026'}</strong>
                    </div>
                  </div>

                  {/* Coverage Perks */}
                  <div className="card-perks-list">
                    <div className="perk-bullet">
                      <CheckCircle2 size={14} className="text-emerald-500" />
                      <span><strong>{tx('Tuition')}:</strong> {sch.financialBenefits.tuition}</span>
                    </div>
                    <div className="perk-bullet">
                      <CheckCircle2 size={14} className="text-emerald-500" />
                      <span><strong>{tx('Monthly Stipend')}:</strong> {sch.financialBenefits.stipend}</span>
                    </div>
                    {sch.financialBenefits.airfare && (
                      <div className="perk-bullet">
                        <Plane size={14} className="text-blue-500" />
                        <span><strong>{tx('Airfare')}:</strong> {sch.financialBenefits.airfare}</span>
                      </div>
                    )}
                  </div>

                  {/* Degrees Accepted */}
                  <div className="card-degrees-row">
                    <span className="degrees-title">{language === 'bn' ? 'ডিগ্রির স্তর:' : 'Degree Levels:'}</span>
                    <div className="degree-tags-wrap">
                      {sch.degrees.map((d) => (
                        <span key={d} className="degree-tag">{d}</span>
                      ))}
                    </div>
                  </div>

                  {/* Quick Eligibility Note */}
                  <div className="card-eligibility-note">
                    <Info size={14} className="note-icon" />
                    <span>
                      <strong>{language === 'bn' ? 'সর্বনিম্ন CGPA:' : 'Minimum CGPA:'}</strong> {sch.eligibilityRules.minCgpa.toFixed(2)}/4.00 ({sch.eligibilityRules.minCgpaPercent}%+).{' '}
                      {sch.eligibilityRules.ieltsMandatory
                        ? (language === 'bn' ? 'IELTS বাধ্যতামূলক' : 'IELTS Mandatory')
                        : (language === 'bn' ? 'MOI গ্রহণযোগ্য (IELTS বাধ্যতামূলক নয়)' : 'MOI Accepted (No IELTS mandatory)')}
                    </span>
                  </div>
                </div>

                {/* Card Action Footer */}
                <div className="running-card-footer">
                  <button
                    className="btn-view-details"
                    onClick={() => setSelectedScholarshipModal(sch)}
                  >
                    <Info size={15} />
                    <span>{language === 'bn' ? 'সময়সূচি ও পরামর্শ দেখুন' : 'View Schedule & Tips'}</span>
                  </button>

                  <a
                    href={sch.portalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-direct-apply"
                    title={`Open official ${sch.name} application portal`}
                  >
                    <span>{language === 'bn' ? 'পোর্টালে আবেদন করুন' : 'Apply On Portal'}</span>
                    <ExternalLink size={15} />
                  </a>
                </div>
              </article>
            ))}
          </div>
        ) : (
          /* Detailed Master Schedule Comparison Table */
          <div className="running-schedule-table-wrap">
            <table className="running-schedule-table">
              <thead>
                <tr>
                  <th>{language === 'bn' ? 'বৃত্তি ও দেশ' : 'Scholarship & Country'}</th>
                  <th>{language === 'bn' ? 'ডিগ্রির স্তর' : 'Degree Levels'}</th>
                  <th>{language === 'bn' ? 'আবেদন শুরু' : 'Application Open'}</th>
                  <th>{language === 'bn' ? 'আবেদনের শেষ সময়' : 'Application Deadline'}</th>
                  <th>{language === 'bn' ? 'সাক্ষাৎকার / পরীক্ষা' : 'Interviews / Tests'}</th>
                  <th>{language === 'bn' ? 'চূড়ান্ত ফলাফল' : 'Final Results'}</th>
                  <th>{language === 'bn' ? 'শিক্ষাবর্ষ / সেশন' : 'Intake / Session'}</th>
                  <th>{language === 'bn' ? 'সরাসরি অফিশিয়াল পোর্টাল' : 'Direct Official Portal'}</th>
                </tr>
              </thead>
              <tbody>
                {filteredScholarships.map((sch) => (
                  <tr key={sch.id}>
                    <td>
                      <div className="table-sch-identity">
                        <span className="table-flag">{sch.flag}</span>
                        <div>
                          <strong>{sch.name}</strong>
                          <span className="table-country-sub">{sch.country} • {sch.fundingType}</span>
                        </div>
                      </div>
                    </td>
                    <td>
                      <div className="table-degrees-list">
                        {sch.degrees.join(', ')}
                      </div>
                    </td>
                    <td>{sch.schedule.openDate}</td>
                    <td className="table-deadline-cell">
                      <span className="deadline-badge">{sch.schedule.deadline}</span>
                    </td>
                    <td>{sch.schedule.interview || sch.schedule.institutionalExams || sch.schedule.evaluation}</td>
                    <td>{sch.schedule.results}</td>
                    <td><strong>{sch.schedule.classStart}</strong></td>
                    <td>
                      <a
                        href={sch.portalUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="table-apply-btn"
                      >
                        <span>{tx('Apply')}</span>
                        <ExternalLink size={12} />
                      </a>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>


      {/* Comprehensive Application Advice Guide & FAQs */}
      <section className="container running-guide-section">
        <div className="guide-box">
          <div className="guide-header">
            <Sparkles size={20} className="guide-sparkle" />
            <h2>{language === 'bn' ? '২০২৬ সালের চলমান বৃত্তি পাওয়ার ৫টি জরুরি নিয়ম' : '5 Golden Rules to Win Active 2026 Running Scholarships'}</h2>
          </div>
          <div className="guide-grid">
            <div className="guide-step-card">
              <span className="step-num">01</span>
              <h4>{language === 'bn' ? 'শেষ সময়ের ৭২ ঘণ্টা আগে আবেদন জমা দিন' : 'Submit 72 Hours Before Deadline'}</h4>
              <p>{language === 'bn' ? 'Türkiye-র TBBS ও Hungary-র Tempus-এর মতো সরকারি পোর্টালে শেষ দিনে প্রচণ্ড চাপ থাকে। শেষ ২৪ ঘণ্টা পর্যন্ত অপেক্ষা করবেন না।' : 'Government application portals like TBBS (Türkiye) and Tempus (Hungary) experience extreme server load on closing day. Never wait until the last 24 hours.'}</p>
            </div>
            <div className="guide-step-card">
              <span className="step-num">02</span>
              <h4>{language === 'bn' ? 'দূতাবাসের সত্যায়ন-সংক্রান্ত নিয়ম যাচাই করুন' : 'Verify Embassy Attestation Protocols'}</h4>
              <p>{language === 'bn' ? 'MEXT, GKS ও CSC-এর ক্ষেত্রে সাক্ষাৎকারের জন্য বাছাইয়ের আগে মূল সনদ শিক্ষা মন্ত্রণালয় ও পররাষ্ট্র মন্ত্রণালয় (MOFA) থেকে সত্যায়ন করাতে হয়।' : 'For MEXT, GKS, and CSC, original certificates must be attested by your Education Ministry and Foreign Affairs (MOFA) before interview shortlisting.'}</p>
            </div>
            <div className="guide-step-card">
              <span className="step-num">03</span>
              <h4>{language === 'bn' ? 'দেশের অগ্রাধিকারের সঙ্গে মোটিভেশন মিলিয়ে লিখুন' : 'Tailor Motivation to National Themes'}</h4>
              <p>{language === 'bn' ? 'Erasmus Mundus আন্তর্জাতিক চলাচলকে গুরুত্ব দেয়; Chevening ও Australia Awards টেকসই উন্নয়নকে গুরুত্ব দেয়। আপনার ডিগ্রিকে দেশের উন্নয়নের সঙ্গে যুক্ত করুন।' : 'Erasmus Mundus values cross-border mobility. Chevening and Australia Awards value sustainable development. Connect your degree to national impact.'}</p>
            </div>
            <div className="guide-step-card">
              <span className="step-num">04</span>
              <h4>{language === 'bn' ? 'অফিশিয়াল টেমপ্লেট হুবহু ব্যবহার করুন' : 'Use Official Templates Strictly'}</h4>
              <p>{language === 'bn' ? 'DAAD, SI Sweden ও GKS-এর CV, সুপারিশপত্র ও স্বাস্থ্য পরীক্ষার জন্য নির্দিষ্ট PDF ফরম আছে। ফরম্যাট বদলালে আবেদন বাতিল হতে পারে।' : 'DAAD, SI Sweden, and GKS have strict standardized PDF forms for CVs, recommendation letters, and physical checkups. Altered formats lead to automatic disqualification.'}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Deep-Dive Scholarship Details Modal */}
      {selectedScholarshipModal && (
        <div className="modal-backdrop-custom" onClick={() => setSelectedScholarshipModal(null)}>
          <div className="running-detail-modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header-styled">
              <div className="modal-title-left">
                <span className="modal-flag">{selectedScholarshipModal.flag}</span>
                <div>
                  <h3>{selectedScholarshipModal.name}</h3>
                  <span className="modal-country-tag">{selectedScholarshipModal.country} • {selectedScholarshipModal.fundingType}</span>
                </div>
              </div>
              <button
                className="modal-close-btn"
                onClick={() => setSelectedScholarshipModal(null)}
                aria-label="Close details"
              >
                <X size={20} />
              </button>
            </div>

            <div className="modal-scrollable-body">
              {/* Official Application Portal Banner */}
              <div className="modal-portal-highlight">
                <div className="portal-highlight-info">
                  <span className="highlight-tag">{language === 'bn' ? 'অফিশিয়াল আবেদন পোর্টাল' : 'Official Submission Portal'}</span>
                  <a
                    href={selectedScholarshipModal.portalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="portal-link-url"
                  >
                    {selectedScholarshipModal.portalUrl} <ExternalLink size={14} />
                  </a>
                </div>
                <a
                  href={selectedScholarshipModal.portalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-modal-portal-direct"
                >
                  {language === 'bn' ? 'আবেদন পোর্টাল খুলুন' : 'Open Application System'}
                </a>
              </div>

              {/* Step-by-Step Schedule Roadmap */}
              <h4 className="modal-section-heading">
                <Calendar size={16} /> {language === 'bn' ? 'অফিশিয়াল আবেদনের সময়সূচি ও ধাপসমূহ' : 'Official Application Schedule & Milestones'}
              </h4>
              <div className="modal-schedule-timeline">
                <div className="timeline-step">
                  <div className="step-dot active" />
                  <div className="step-content">
                    <span className="timeline-date">{selectedScholarshipModal.schedule.openDate}</span>
                    <strong>{language === 'bn' ? 'আবেদন শুরু' : 'Applications Open'}</strong>
                    <p>{language === 'bn' ? 'নিবন্ধন ও অনলাইনে কাগজপত্র জমা দেওয়ার পোর্টাল চালু হবে।' : 'Registration and online document submission portal activates.'}</p>
                  </div>
                </div>

                <div className="timeline-step">
                  <div className="step-dot urgent" />
                  <div className="step-content">
                    <span className="timeline-date deadline-color">{selectedScholarshipModal.schedule.deadline}</span>
                    <strong className="deadline-color">{language === 'bn' ? 'আবেদনের শেষ সময়' : 'Application Closing Deadline'}</strong>
                    <p>{language === 'bn' ? 'পোর্টাল বন্ধ হওয়ার আগে সব ফর্ম, চিঠি ও প্রয়োজনীয় স্ক্যান জমা দিন।' : 'All forms, letters, and required scans must be submitted before portal lockout.'}</p>
                  </div>
                </div>

                <div className="timeline-step">
                  <div className="step-dot" />
                  <div className="step-content">
                    <span className="timeline-date">{selectedScholarshipModal.schedule.evaluation || selectedScholarshipModal.schedule.interview}</span>
                    <strong>{language === 'bn' ? 'মূল্যায়ন ও সাক্ষাৎকার' : 'Evaluation & Interviews'}</strong>
                    <p>{language === 'bn' ? 'বিশেষজ্ঞ কমিটির মূল্যায়ন, লিখিত পরীক্ষা বা দূতাবাসের সাক্ষাৎকার।' : 'Scientific committee assessments, written tests, or embassy interviews.'}</p>
                  </div>
                </div>

                <div className="timeline-step">
                  <div className="step-dot" />
                  <div className="step-content">
                    <span className="timeline-date">{selectedScholarshipModal.schedule.results}</span>
                    <strong>{language === 'bn' ? 'চূড়ান্ত ফলাফল প্রকাশ' : 'Final Results Announcement'}</strong>
                    <p>{language === 'bn' ? 'নির্বাচিত শিক্ষার্থীদের পোর্টালে জানানো হবে এবং আনুষ্ঠানিক বৃত্তির চিঠি দেওয়া হবে।' : 'Selected scholars notified via portal and receive formal Award Letters.'}</p>
                  </div>
                </div>

                <div className="timeline-step">
                  <div className="step-dot" />
                  <div className="step-content">
                    <span className="timeline-date">{selectedScholarshipModal.schedule.classStart}</span>
                    <strong>{language === 'bn' ? 'ক্লাস শুরু / সেমিস্টার' : 'Class Start / Semester Intake'}</strong>
                    <p>{language === 'bn' ? 'গন্তব্য দেশে পৌঁছানো, আবাসনে ওঠা এবং বিশ্ববিদ্যালয়ে নিবন্ধন।' : 'Arrival in host country, dormitory check-in, and university enrollment.'}</p>
                  </div>
                </div>
              </div>

              {/* Financial Benefits Matrix */}
              <h4 className="modal-section-heading" style={{ marginTop: '24px' }}>
                <DollarSign size={16} /> {language === 'bn' ? 'আর্থিক সহায়তা ও জীবনযাত্রার ভাতা' : 'Financial Coverage & Living Stipends'}
              </h4>
              <div className="modal-benefits-grid">
                <div className="benefit-card">
                  <span className="benefit-title">{language === 'bn' ? 'টিউশন ফি সহায়তা' : 'Tuition Coverage'}</span>
                  <span className="benefit-desc">{selectedScholarshipModal.financialBenefits.tuition}</span>
                </div>
                <div className="benefit-card">
                  <span className="benefit-title">{language === 'bn' ? 'মাসিক জীবনযাত্রার ভাতা' : 'Monthly Living Allowance'}</span>
                  <span className="benefit-desc">{selectedScholarshipModal.financialBenefits.stipend}</span>
                </div>
                {selectedScholarshipModal.financialBenefits.accommodation && (
                  <div className="benefit-card">
                    <span className="benefit-title">{language === 'bn' ? 'আবাসন ও ডরমিটরি' : 'Housing & Dormitory'}</span>
                    <span className="benefit-desc">{selectedScholarshipModal.financialBenefits.accommodation}</span>
                  </div>
                )}
                {selectedScholarshipModal.financialBenefits.airfare && (
                  <div className="benefit-card">
                    <span className="benefit-title">{language === 'bn' ? 'আন্তর্জাতিক বিমান ভাড়া' : 'International Airfare'}</span>
                    <span className="benefit-desc">{selectedScholarshipModal.financialBenefits.airfare}</span>
                  </div>
                )}
                {selectedScholarshipModal.financialBenefits.insurance && (
                  <div className="benefit-card">
                    <span className="benefit-title">{language === 'bn' ? 'স্বাস্থ্য বীমা' : 'Health Insurance'}</span>
                    <span className="benefit-desc">{selectedScholarshipModal.financialBenefits.insurance}</span>
                  </div>
                )}
                {selectedScholarshipModal.financialBenefits.languagePrep && (
                  <div className="benefit-card">
                    <span className="benefit-title">{language === 'bn' ? 'ভাষা প্রশিক্ষণ' : 'Language Training'}</span>
                    <span className="benefit-desc">{selectedScholarshipModal.financialBenefits.languagePrep}</span>
                  </div>
                )}
              </div>

              {/* Required Documents Checklist */}
              <h4 className="modal-section-heading" style={{ marginTop: '24px' }}>
                <FileText size={16} /> {language === 'bn' ? 'প্রয়োজনীয় কাগজপত্রের তালিকা' : 'Required Documents Checklist'}
              </h4>
              <ul className="modal-docs-checklist">
                {selectedScholarshipModal.requiredDocuments.map((doc, idx) => (
                  <li key={idx} className="doc-check-item">
                    <Check size={14} className="doc-check-icon" />
                    <span>{doc}</span>
                  </li>
                ))}
              </ul>

              {/* Portal Instructions & Insider Strategy */}
              <h4 className="modal-section-heading" style={{ marginTop: '24px' }}>
                <Sparkles size={16} /> {language === 'bn' ? 'আবেদন নির্দেশিকা ও বিশেষ পরামর্শ' : 'Application Walkthrough & Insider Tips'}
              </h4>
              <div className="modal-tips-box">
                <p><strong>{language === 'bn' ? 'পোর্টাল ব্যবহারের ধাপসমূহ:' : 'Step-by-Step Portal Navigation:'}</strong> {selectedScholarshipModal.portalInstructions}</p>
                  <p style={{ marginTop: '10px' }}><strong>{language === 'bn' ? 'সফল আবেদনের কৌশল:' : 'Insider Winning Strategy:'}</strong> {selectedScholarshipModal.applicationTips}</p>
              </div>
            </div>

            <div className="modal-footer-styled">
              <button
                className="btn-modal-close"
                onClick={() => setSelectedScholarshipModal(null)}
              >
                {tx('Close')}
              </button>
              <a
                href={selectedScholarshipModal.portalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-modal-apply-link"
              >
                <span>{language === 'bn' ? 'আবেদন পোর্টাল চালু করুন' : 'Launch Application Portal'}</span>
                <ExternalLink size={16} />
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
