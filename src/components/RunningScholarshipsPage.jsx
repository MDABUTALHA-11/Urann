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
import AdSenseSlot from './AdSenseSlot.jsx'

export default function RunningScholarshipsPage() {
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
              <span>LIVE APPLICATION WINDOWS • 2026/2027 CYCLES</span>
            </div>
            <h1 className="running-title">
              Running Scholarships <span>Open Right Now</span>
            </h1>
            <p className="running-subtitle">
              Verified global scholarships currently accepting online applications. Access direct official government portals, application submission deadlines, and comprehensive stage-by-stage schedules.
            </p>

            <div className="running-stats-row">
              <div className="running-stat-card">
                <span className="stat-number">{RUNNING_SCHOLARSHIPS.length}+</span>
                <span className="stat-label">Active Flagship Awards</span>
              </div>
              <div className="running-stat-card">
                <span className="stat-number">100%</span>
                <span className="stat-label">Verified Official Portals</span>
              </div>
              <div className="running-stat-card">
                <span className="stat-number">$0 Fee</span>
                <span className="stat-label">Government Direct Submissions</span>
              </div>
              <div className="running-stat-card">
                <span className="stat-number">€1.4K - £1.7K</span>
                <span className="stat-label">Monthly Stipend Range</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Top Responsive AdSense Banner */}
      <div className="container" style={{ marginTop: '24px', marginBottom: '24px' }}>
        <AdSenseSlot slotId="9842103456" variant="horizontal" label="Advertisement • Global Education & Language Partners" />
      </div>

      {/* Main Filter & View Toggle Bar */}
      <section className="container running-controls-section">
        <div className="running-filter-bar">
          <div className="running-search-box">
            <Search size={18} className="search-icon" />
            <input
              type="text"
              placeholder="Search by scholarship, country, or deadline..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              aria-label="Search running scholarships"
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
              aria-label="Filter by degree"
            >
              <option value="all">All Degrees (Bachelor, Master, PhD)</option>
              <option value="bachelor">Bachelor Degrees</option>
              <option value="master">Master Degrees</option>
              <option value="phd">PhD / Doctoral</option>
            </select>

            <select
              value={selectedContinent}
              onChange={(e) => setSelectedContinent(e.target.value)}
              aria-label="Filter by region"
            >
              <option value="all">All Continents</option>
              <option value="europe">Europe</option>
              <option value="asia">Asia</option>
              <option value="oceania">Oceania</option>
              <option value="north america">North America</option>
            </select>

            <div className="view-mode-toggle">
              <button
                className={`view-toggle-btn ${activeTab === 'cards' ? 'active' : ''}`}
                onClick={() => setActiveTab('cards')}
                title="Card View"
              >
                Cards View
              </button>
              <button
                className={`view-toggle-btn ${activeTab === 'schedule-table' ? 'active' : ''}`}
                onClick={() => setActiveTab('schedule-table')}
                title="Schedule Matrix"
              >
                Full Schedule Table
              </button>
            </div>
          </div>
        </div>

        {/* Quick Summary Pill Bar */}
        <div className="running-summary-bar">
          <div className="summary-left">
            Showing <strong>{filteredScholarships.length}</strong> actively running scholarships accepting applications right now.
          </div>
          <div className="summary-right">
            <span className="portal-guarantee-tag">
              <ShieldCheck size={14} /> Official Government URLs Verified
            </span>
          </div>
        </div>
      </section>

      {/* Main Content Area */}
      <section className="container running-content-section">
        {filteredScholarships.length === 0 ? (
          <div className="running-empty-state">
            <AlertTriangle size={48} className="empty-icon" />
            <h3>No running scholarships found matching your filter</h3>
            <p>Try clearing your search query or switching degree and continent filters.</p>
            <button
              className="btn-reset-filters"
              onClick={() => {
                setSearchQuery('')
                setSelectedDegree('all')
                setSelectedContinent('all')
              }}
            >
              Reset All Filters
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
                        <Calendar size={13} /> Application Deadline
                      </span>
                      <strong className="snapshot-value deadline-highlight">{sch.schedule.deadline}</strong>
                    </div>
                    <div className="snapshot-item">
                      <span className="snapshot-label">
                        <Clock size={13} /> Evaluation & Interviews
                      </span>
                      <strong className="snapshot-value">{sch.schedule.interview || sch.schedule.evaluation || 'Spring 2026'}</strong>
                    </div>
                    <div className="snapshot-item">
                      <span className="snapshot-label">
                        <GraduationCap size={13} /> Intake Semester
                      </span>
                      <strong className="snapshot-value">{sch.schedule.classStart || 'Autumn 2026'}</strong>
                    </div>
                  </div>

                  {/* Coverage Perks */}
                  <div className="card-perks-list">
                    <div className="perk-bullet">
                      <CheckCircle2 size={14} className="text-emerald-500" />
                      <span><strong>Tuition:</strong> {sch.financialBenefits.tuition}</span>
                    </div>
                    <div className="perk-bullet">
                      <CheckCircle2 size={14} className="text-emerald-500" />
                      <span><strong>Monthly Stipend:</strong> {sch.financialBenefits.stipend}</span>
                    </div>
                    {sch.financialBenefits.airfare && (
                      <div className="perk-bullet">
                        <Plane size={14} className="text-blue-500" />
                        <span><strong>Airfare:</strong> {sch.financialBenefits.airfare}</span>
                      </div>
                    )}
                  </div>

                  {/* Degrees Accepted */}
                  <div className="card-degrees-row">
                    <span className="degrees-title">Degree Levels:</span>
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
                      <strong>Minimum CGPA:</strong> {sch.eligibilityRules.minCgpa.toFixed(2)}/4.00 ({sch.eligibilityRules.minCgpaPercent}%+).{' '}
                      {sch.eligibilityRules.ieltsMandatory ? 'IELTS Mandatory' : 'MOI Accepted (No IELTS mandatory)'}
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
                    <span>View Schedule & Tips</span>
                  </button>

                  <a
                    href={sch.portalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-direct-apply"
                    title={`Open official ${sch.name} application portal`}
                  >
                    <span>Apply On Portal</span>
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
                  <th>Scholarship & Country</th>
                  <th>Degree Levels</th>
                  <th>Application Open</th>
                  <th>Application Deadline</th>
                  <th>Interviews / Tests</th>
                  <th>Final Results</th>
                  <th>Intake / Session</th>
                  <th>Direct Official Portal</th>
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
                        <span>Apply</span>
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

      {/* In-feed AdSense Native Banner */}
      <div className="container" style={{ marginTop: '40px', marginBottom: '40px' }}>
        <AdSenseSlot slotId="8471920384" variant="card" label="Sponsored Resource • Certified Statement of Purpose & Visa Attestation" />
      </div>

      {/* Comprehensive Application Advice Guide & FAQs */}
      <section className="container running-guide-section">
        <div className="guide-box">
          <div className="guide-header">
            <Sparkles size={20} className="guide-sparkle" />
            <h2>5 Golden Rules to Win Active 2026 Running Scholarships</h2>
          </div>
          <div className="guide-grid">
            <div className="guide-step-card">
              <span className="step-num">01</span>
              <h4>Submit 72 Hours Before Deadline</h4>
              <p>Government application portals like TBBS (Türkiye) and Tempus (Hungary) experience extreme server load on closing day. Never wait until the last 24 hours.</p>
            </div>
            <div className="guide-step-card">
              <span className="step-num">02</span>
              <h4>Verify Embassy Attestation Protocols</h4>
              <p>For MEXT, GKS, and CSC, original certificates must be attested by your Education Ministry and Foreign Affairs (MOFA) before interview shortlisting.</p>
            </div>
            <div className="guide-step-card">
              <span className="step-num">03</span>
              <h4>Tailor Motivation to National Themes</h4>
              <p>Erasmus Mundus values cross-border mobility. Chevening and Australia Awards value sustainable development. Connect your degree to national impact.</p>
            </div>
            <div className="guide-step-card">
              <span className="step-num">04</span>
              <h4>Use Official Templates Strictly</h4>
              <p>DAAD, SI Sweden, and GKS have strict standardized PDF forms for CVs, recommendation letters, and physical checkups. Altered formats lead to automatic disqualification.</p>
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
                  <span className="highlight-tag">Official Submission Portal</span>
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
                  Open Application System
                </a>
              </div>

              {/* Step-by-Step Schedule Roadmap */}
              <h4 className="modal-section-heading">
                <Calendar size={16} /> Official Application Schedule & Milestones
              </h4>
              <div className="modal-schedule-timeline">
                <div className="timeline-step">
                  <div className="step-dot active" />
                  <div className="step-content">
                    <span className="timeline-date">{selectedScholarshipModal.schedule.openDate}</span>
                    <strong>Applications Open</strong>
                    <p>Registration and online document submission portal activates.</p>
                  </div>
                </div>

                <div className="timeline-step">
                  <div className="step-dot urgent" />
                  <div className="step-content">
                    <span className="timeline-date deadline-color">{selectedScholarshipModal.schedule.deadline}</span>
                    <strong className="deadline-color">Application Closing Deadline</strong>
                    <p>All forms, letters, and required scans must be submitted before portal lockout.</p>
                  </div>
                </div>

                <div className="timeline-step">
                  <div className="step-dot" />
                  <div className="step-content">
                    <span className="timeline-date">{selectedScholarshipModal.schedule.evaluation || selectedScholarshipModal.schedule.interview}</span>
                    <strong>Evaluation & Interviews</strong>
                    <p>Scientific committee assessments, written tests, or embassy interviews.</p>
                  </div>
                </div>

                <div className="timeline-step">
                  <div className="step-dot" />
                  <div className="step-content">
                    <span className="timeline-date">{selectedScholarshipModal.schedule.results}</span>
                    <strong>Final Results Announcement</strong>
                    <p>Selected scholars notified via portal and receive formal Award Letters.</p>
                  </div>
                </div>

                <div className="timeline-step">
                  <div className="step-dot" />
                  <div className="step-content">
                    <span className="timeline-date">{selectedScholarshipModal.schedule.classStart}</span>
                    <strong>Class Start / Semester Intake</strong>
                    <p>Arrival in host country, dormitory check-in, and university enrollment.</p>
                  </div>
                </div>
              </div>

              {/* Financial Benefits Matrix */}
              <h4 className="modal-section-heading" style={{ marginTop: '24px' }}>
                <DollarSign size={16} /> Financial Coverage & Living Stipends
              </h4>
              <div className="modal-benefits-grid">
                <div className="benefit-card">
                  <span className="benefit-title">Tuition Coverage</span>
                  <span className="benefit-desc">{selectedScholarshipModal.financialBenefits.tuition}</span>
                </div>
                <div className="benefit-card">
                  <span className="benefit-title">Monthly Living Allowance</span>
                  <span className="benefit-desc">{selectedScholarshipModal.financialBenefits.stipend}</span>
                </div>
                {selectedScholarshipModal.financialBenefits.accommodation && (
                  <div className="benefit-card">
                    <span className="benefit-title">Housing & Dormitory</span>
                    <span className="benefit-desc">{selectedScholarshipModal.financialBenefits.accommodation}</span>
                  </div>
                )}
                {selectedScholarshipModal.financialBenefits.airfare && (
                  <div className="benefit-card">
                    <span className="benefit-title">International Airfare</span>
                    <span className="benefit-desc">{selectedScholarshipModal.financialBenefits.airfare}</span>
                  </div>
                )}
                {selectedScholarshipModal.financialBenefits.insurance && (
                  <div className="benefit-card">
                    <span className="benefit-title">Health Insurance</span>
                    <span className="benefit-desc">{selectedScholarshipModal.financialBenefits.insurance}</span>
                  </div>
                )}
                {selectedScholarshipModal.financialBenefits.languagePrep && (
                  <div className="benefit-card">
                    <span className="benefit-title">Language Training</span>
                    <span className="benefit-desc">{selectedScholarshipModal.financialBenefits.languagePrep}</span>
                  </div>
                )}
              </div>

              {/* Required Documents Checklist */}
              <h4 className="modal-section-heading" style={{ marginTop: '24px' }}>
                <FileText size={16} /> Required Documents Checklist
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
                <Sparkles size={16} /> Application Walkthrough & Insider Tips
              </h4>
              <div className="modal-tips-box">
                <p><strong>Step-by-Step Portal Navigation:</strong> {selectedScholarshipModal.portalInstructions}</p>
                <p style={{ marginTop: '10px' }}><strong>Insider Winning Strategy:</strong> {selectedScholarshipModal.applicationTips}</p>
              </div>
            </div>

            <div className="modal-footer-styled">
              <button
                className="btn-modal-close"
                onClick={() => setSelectedScholarshipModal(null)}
              >
                Close
              </button>
              <a
                href={selectedScholarshipModal.portalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-modal-apply-link"
              >
                <span>Launch Application Portal</span>
                <ExternalLink size={16} />
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
