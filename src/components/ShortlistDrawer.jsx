import {
  Bookmark,
  X,
  ExternalLink,
  Trash2,
  CheckSquare,
  Square,
  Calendar,
  Sparkles
} from 'lucide-react'
import { SCHOLARSHIPS_DATA } from '../scholarshipsData'
import { translateText, useLanguage } from '../LanguageContext'

const DOC_CHECKLIST = [
  { id: 'passport', label: 'Passport' },
  { id: 'transcripts', label: 'Transcripts' },
  { id: 'cv', label: 'Academic CV' },
  { id: 'sop', label: 'SOP / Essay' },
  { id: 'lor', label: '2–3 LORs' }
]

const STATUS_OPTIONS = ['Researching', 'Docs Ready', 'Applied']

export default function ShortlistDrawer({
  isOpen,
  onClose,
  savedIds,
  trackerState,
  onRemoveSaved,
  onUpdateStatus,
  onToggleDoc,
  onOpenScholarship
}) {
  const language = useLanguage()
  const tx = (text) => translateText(text, language)
  if (!isOpen) return null

  const savedScholarships = SCHOLARSHIPS_DATA.filter((s) => savedIds.includes(s.id))

  return (
    <div className="shortlist-backdrop" onClick={onClose}>
      <aside className="shortlist-drawer" onClick={(e) => e.stopPropagation()} aria-label={language === 'bn' ? 'আমার সংরক্ষিত বৃত্তি' : 'My Saved Scholarships'}>
        <div className="shortlist-drawer-header">
          <div className="shortlist-header-title">
            <Bookmark size={20} color="#2563eb" fill="#2563eb" />
            <div>
              <h3>{language === 'bn' ? 'আমার সংরক্ষিত বৃত্তি' : 'My Scholarship Shortlist'}</h3>
              <span>{savedScholarships.length} {language === 'bn' ? 'টি প্রোগ্রাম সংরক্ষিত' : `saved ${savedScholarships.length === 1 ? 'program' : 'programs'}`}</span>
            </div>
          </div>
          <button type="button" className="shortlist-close-btn" onClick={onClose} aria-label={language === 'bn' ? 'সংরক্ষিত তালিকা বন্ধ করুন' : 'Close shortlist'}>
            <X size={18} />
          </button>
        </div>

        <div className="shortlist-drawer-body">
          {savedScholarships.length === 0 ? (
            <div className="shortlist-empty-state">
              <Sparkles size={36} color="#3b82f6" />
              <h4>{language === 'bn' ? 'আপনার সংরক্ষিত তালিকা খালি' : 'Your Shortlist is Empty'}</h4>
              <p>
                {language === 'bn'
                  ? <>যেকোনো বৃত্তির কার্ডে <strong>সংরক্ষণ</strong> আইকনে ক্লিক করুন অথবা Smart Matchmaker ব্যবহার করে আপনার ২০২৬/২৭ আবেদনের তালিকা তৈরি করুন।</>
                  : <>Click the <strong>Save</strong> bookmark icon on any scholarship card or use the Smart Matchmaker to build your personal 2026/27 application tracker.</>}
              </p>
            </div>
          ) : (
            <div className="shortlist-items-list">
              {savedScholarships.map((sch) => {
                const entry = trackerState[sch.id] || { status: 'Researching', docs: {} }
                const completedDocs = DOC_CHECKLIST.filter((d) => entry.docs?.[d.id]).length

                return (
                  <div key={sch.id} className="shortlist-item-card">
                    <div className="shortlist-item-top">
                      <div className="shortlist-item-title-wrap">
                        <span className="shortlist-item-flag">{sch.flag}</span>
                        <div>
                          <h4>{sch.name}</h4>
                          <div className="shortlist-item-meta">
                            <Calendar size={12} />
                            <span>{sch.deadline}</span>
                          </div>
                        </div>
                      </div>
                      <button
                        type="button"
                        className="shortlist-remove-btn"
                        onClick={() => onRemoveSaved(sch.id)}
                        title={language === 'bn' ? 'সংরক্ষিত তালিকা থেকে সরান' : 'Remove from shortlist'}
                      >
                        <Trash2 size={15} />
                      </button>
                    </div>

                    {/* Stage Selector */}
                    <div className="shortlist-stage-row">
                      {STATUS_OPTIONS.map((st) => (
                        <button
                          key={st}
                          type="button"
                          className={`shortlist-stage-pill ${entry.status === st ? 'active' : ''}`}
                          onClick={() => onUpdateStatus(sch.id, st)}
                        >
                          {tx(st)}
                        </button>
                      ))}
                    </div>

                    {/* Document Checklist */}
                    <div className="shortlist-docs-box">
                      <div className="shortlist-docs-header">
                        <span>{language === 'bn' ? 'কাগজপত্রের প্রস্তুতি' : 'Document Readiness'}</span>
                        <span>{completedDocs}/{DOC_CHECKLIST.length} {language === 'bn' ? 'টি প্রস্তুত' : 'ready'}</span>
                      </div>
                      <div className="shortlist-docs-grid">
                        {DOC_CHECKLIST.map((doc) => {
                          const checked = Boolean(entry.docs?.[doc.id])
                          return (
                            <button
                              key={doc.id}
                              type="button"
                              className={`shortlist-doc-chip ${checked ? 'checked' : ''}`}
                              onClick={() => onToggleDoc(sch.id, doc.id)}
                            >
                              {checked ? <CheckSquare size={13} /> : <Square size={13} />}
                              <span>{tx(doc.label)}</span>
                            </button>
                          )
                        })}
                      </div>
                    </div>

                    <div className="shortlist-item-footer">
                      <button
                        type="button"
                        className="shortlist-detail-btn"
                        onClick={() => {
                          onClose()
                          onOpenScholarship(sch)
                        }}
                      >
                        {language === 'bn' ? 'সম্পূর্ণ যোগ্যতা' : 'Full Requirements'}
                      </button>
                      <a
                        href={sch.officialUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="shortlist-portal-link"
                      >
                        <span>{tx('Official Portal')}</span>
                        <ExternalLink size={13} />
                      </a>
                    </div>
                  </div>
                )
              })}
            </div>
          )}
        </div>
      </aside>
    </div>
  )
}
