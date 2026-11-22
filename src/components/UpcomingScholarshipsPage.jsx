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
import AdSenseSlot from './AdSenseSlot.jsx'

export default function UpcomingScholarshipsPage() {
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
              <span>ANNUAL APPLICATION ROADMAP & UPCOMING CYCLES</span>
            </div>
            <h1 className="upcoming-title">
              Upcoming Global Scholarships <span>Opening Soon</span>
            </h1>
            <p className="upcoming-subtitle">
              Fully funded international government scholarships launching in the coming months. Prepare your transcripts, standardized tests, and professor recommendations in advance to beat the competition.
            </p>

            <div className="upcoming-banner-grid">
              <div className="upcoming-banner-card">
                <span className="banner-season-tag">Spring Batch (Q1)</span>
                <h4>GKS Korea, Australia Awards, Fulbright</h4>
                <p>Opening February – March. Strict priority for developmental fields and bilateral exchange.</p>
              </div>
              <div className="upcoming-banner-card">
                <span className="banner-season-tag">Summer Batch (Q2)</span>
                <h4>MEXT Japan, Taiwan MOFA, SINGA Round 2</h4>
                <p>Embassy exams conducted in Dhaka, Delhi, and worldwide throughout May – July.</p>
              </div>
              <div className="upcoming-banner-card">
                <span className="banner-season-tag">Autumn Batch (Q3)</span>
                <h4>Chevening UK, Commonwealth, SI Sweden</h4>
                <p>Opens August – September for UK and Scandinavian universities intake.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Top Google AdSense Unit */}
      <div className="container" style={{ marginTop: '24px', marginBottom: '24px' }}>
        <AdSenseSlot slotId="3940182941" variant="horizontal" label="Advertisement • Standardized Tests & Global Degree Prep" />
      </div>

      {/* 12-Month Master Scholarship Calendar Roadmap */}
      <section className="container calendar-roadmap-section">
        <div className="calendar-header-box">
          <Compass size={22} className="text-amber-400" />
          <div>
            <h3>The 12-Month Global Scholarship Calendar</h3>
            <p>Major annual scholarship opening windows at a glance so you never miss an application cycle.</p>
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
              placeholder="Search upcoming scholarships (e.g. Korea, Chevening, Australia)..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              aria-label="Search upcoming scholarships"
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
              aria-label="Filter by degree"
            >
              <option value="all">All Degrees</option>
              <option value="bachelor">Bachelor</option>
              <option value="master">Master</option>
              <option value="phd">PhD</option>
            </select>

            <select
              value={selectedQuarter}
              onChange={(e) => setSelectedQuarter(e.target.value)}
              aria-label="Filter by schedule batch"
            >
              <option value="all">All Upcoming Batches</option>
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
                      <Calendar size={13} /> Target Opening Date:
                    </span>
                    <strong className="dates-value opening-highlight">{sch.schedule.openDate}</strong>
                  </div>
                  <div className="dates-row">
                    <span className="dates-label">
                      <Clock size={13} /> Application Deadline:
                    </span>
                    <strong className="dates-value">{sch.schedule.deadline}</strong>
                  </div>
                </div>

                {/* Key Coverage */}
                <div className="upcoming-benefits-list">
                  <div className="benefit-item">
                    <CheckCircle2 size={14} className="text-emerald-500" />
                    <span><strong>Tuition:</strong> {sch.financialBenefits.tuition}</span>
                  </div>
                  <div className="benefit-item">
                    <CheckCircle2 size={14} className="text-emerald-500" />
                    <span><strong>Stipend:</strong> {sch.financialBenefits.stipend}</span>
                  </div>
                  {sch.financialBenefits.airfare && (
                    <div className="benefit-item">
                      <CheckCircle2 size={14} className="text-emerald-500" />
                      <span><strong>Airfare:</strong> {sch.financialBenefits.airfare}</span>
                    </div>
                  )}
                </div>

                {/* Prerequisites Snapshot */}
                <div className="upcoming-prereq-box">
                  <Info size={14} className="text-blue-500" />
                  <div>
                    <strong>Prerequisites:</strong> CGPA &ge; {sch.eligibilityRules.minCgpa.toFixed(2)}/4.00 ({sch.eligibilityRules.minCgpaPercent}%+).{' '}
                    {sch.eligibilityRules.workExpYearsRequired > 0
                      ? `Requires ${sch.eligibilityRules.workExpYearsRequired}+ years professional experience.`
                      : 'No work experience required.'}{' '}
                    {sch.eligibilityRules.ieltsMandatory ? 'Mandatory IELTS' : 'English MOI accepted'}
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
                  <span>Preparation Checklist & Schedule</span>
                </button>

                <a
                  href={sch.portalUrl || sch.infoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-upcoming-portal-link"
                  title="Visit official authority portal"
                >
                  <span>Official Portal</span>
                  <ExternalLink size={14} />
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Mid-page AdSense Large Native Unit */}
      <div className="container" style={{ marginTop: '40px', marginBottom: '40px' }}>
        <AdSenseSlot slotId="7182938472" variant="card" label="Sponsored Resource • Certified Translation & Embassy Apostille Services" />
      </div>

      {/* 6-Month Advance Preparation Playbook */}
      <section className="container playbook-section">
        <div className="playbook-box">
          <div className="playbook-header">
            <Sparkles size={22} className="text-amber-400" />
            <div>
              <h2>How to Prepare 6 Months Ahead to Win Upcoming Scholarships</h2>
              <p>Top candidates start months before the application portal opens. Follow this verified checklist.</p>
            </div>
          </div>

          <div className="playbook-steps-grid">
            <div className="playbook-card">
              <span className="playbook-num">Step 1</span>
              <h4>Passport & Identity Audit</h4>
              <p>Ensure your passport has at least 18 months of remaining validity. Fix any spelling discrepancy between your passport, National ID, and educational certificates.</p>
            </div>
            <div className="playbook-card">
              <span className="playbook-num">Step 2</span>
              <h4>Board & MOFA Attestation</h4>
              <p>Get original academic transcripts and provisional certificates attested by your Education Board, HEC/UGC, and Ministry of Foreign Affairs (MOFA).</p>
            </div>
            <div className="playbook-card">
              <span className="playbook-num">Step 3</span>
              <h4>Targeted Standardized Exams</h4>
              <p>Sit for IELTS Academic (Aim for 6.5+ overall with no band &lt; 6.0) or TOEFL iBT if targeting UK, Australia, or US. Secure an English Medium of Instruction (MOI) letter.</p>
            </div>
            <div className="playbook-card">
              <span className="playbook-num">Step 4</span>
              <h4>Secure 2 Strong Referees Early</h4>
              <p>Reach out to former department heads or thesis supervisors. Ensure they have an active institutional email (@university.edu) as free Gmail accounts are often flagged.</p>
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
                  <span className="highlight-tag">Official Authority Portal</span>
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
                  Bookmark Portal
                </a>
              </div>

              {/* Schedule Pipeline */}
              <h4 className="modal-section-heading">
                <Calendar size={16} /> Projected Application Timeline
              </h4>
              <div className="modal-schedule-timeline">
                <div className="timeline-step">
                  <div className="step-dot active" />
                  <div className="step-content">
                    <span className="timeline-date">{selectedUpcomingModal.schedule.openDate}</span>
                    <strong>Portal Opens for Submissions</strong>
                    <p>Official guidelines released and online application form is published.</p>
                  </div>
                </div>

                <div className="timeline-step">
                  <div className="step-dot urgent" />
                  <div className="step-content">
                    <span className="timeline-date deadline-color">{selectedUpcomingModal.schedule.deadline}</span>
                    <strong className="deadline-color">Application Deadline</strong>
                    <p>Submission cutoff for essays, certificates, and referee letters.</p>
                  </div>
                </div>

                <div className="timeline-step">
                  <div className="step-dot" />
                  <div className="step-content">
                    <span className="timeline-date">{selectedUpcomingModal.schedule.interviews || selectedUpcomingModal.schedule.documentScreening || selectedUpcomingModal.schedule.writtenExams || 'Screening Phase'}</span>
                    <strong>Screening, Exams & Interviews</strong>
                    <p>Shortlisted candidates undergo written tests or embassy interviews.</p>
                  </div>
                </div>

                <div className="timeline-step">
                  <div className="step-dot" />
                  <div className="step-content">
                    <span className="timeline-date">{selectedUpcomingModal.schedule.results}</span>
                    <strong>Final Awards Announcement</strong>
                    <p>Official winner lists published and scholarship placement packages dispatched.</p>
                  </div>
                </div>
              </div>

              {/* Financial Package */}
              <h4 className="modal-section-heading" style={{ marginTop: '24px' }}>
                <DollarSign size={16} /> Complete Financial Coverage
              </h4>
              <div className="modal-benefits-grid">
                <div className="benefit-card">
                  <span className="benefit-title">Tuition</span>
                  <span className="benefit-desc">{selectedUpcomingModal.financialBenefits.tuition}</span>
                </div>
                <div className="benefit-card">
                  <span className="benefit-title">Monthly Living Allowance</span>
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
