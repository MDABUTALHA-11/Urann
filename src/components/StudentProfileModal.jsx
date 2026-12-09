import { useState, useRef } from 'react'
import {
  X,
  User,
  Camera,
  Globe,
  Calendar,
  Plus,
  Trash2,
  CheckCircle2,
  Clock,
  Circle,
  Flag,
  Sparkles,
  Target,
  Edit3
} from 'lucide-react'
import './StudentProfileModal.css'

const STUDY_COUNTRIES = [
  'Germany',
  'United Kingdom',
  'Turkey',
  'Japan',
  'Hungary',
  'United States',
  'Canada',
  'Australia',
  'Finland',
  'France',
  'Italy',
  'South Korea',
  'Indonesia',
  'Netherlands',
  'Sweden',
  'Malaysia',
  'Other'
]

export function getDefaultTimeline(country = 'Germany') {
  const now = new Date()
  const addDays = (days) => {
    const d = new Date(now)
    d.setDate(d.getDate() + days)
    return d.toISOString().split('T')[0]
  }
  return [
    {
      id: 'ms-1',
      title: 'Passport, Transcripts & Certificates Attested',
      targetDate: addDays(21),
      status: 'completed',
      note: 'Ensure all academic documents are translated and attested.'
    },
    {
      id: 'ms-2',
      title: 'Language Proficiency (IELTS / TOEFL / Local)',
      targetDate: addDays(60),
      status: 'in_progress',
      note: 'Target minimum IELTS 6.5+ or required host language level.'
    },
    {
      id: 'ms-3',
      title: 'Draft Academic CV, SOP & Recommendation Letters',
      targetDate: addDays(90),
      status: 'pending',
      note: 'Use Uraan Free CV & SOP Builder to polish your story.'
    },
    {
      id: 'ms-4',
      title: `Submit Official ${country} Scholarship & University Portals`,
      targetDate: addDays(135),
      status: 'pending',
      note: 'Double-check embassy & university deadlines.'
    },
    {
      id: 'ms-5',
      title: `Interview, Offer Letter & Visa Approval for ${country}`,
      targetDate: addDays(210),
      status: 'pending',
      note: 'Prepare embassy interview & financial/scholarship documents.'
    },
    {
      id: 'ms-6',
      title: `Fly & Begin Studies in ${country}`,
      targetDate: addDays(270),
      status: 'pending',
      note: 'Book flight, accommodation, and orientation!'
    }
  ]
}

function resizeImageToDataUrl(file, maxSize = 256) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = (e) => {
      const img = new Image()
      img.onload = () => {
        const canvas = document.createElement('canvas')
        const scale = Math.min(maxSize / img.width, maxSize / img.height, 1)
        canvas.width = Math.round(img.width * scale)
        canvas.height = Math.round(img.height * scale)
        const ctx = canvas.getContext('2d')
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height)
        resolve(canvas.toDataURL('image/jpeg', 0.85))
      }
      img.onerror = reject
      img.src = e.target.result
    }
    reader.onerror = reject
    reader.readAsDataURL(file)
  })
}

export default function StudentProfileModal({
  isOpen,
  onClose,
  profile,
  onSaveProfile,
  timeline,
  onSaveTimeline
}) {
  const [activeTab, setActiveTab] = useState('timeline')
  const [name, setName] = useState(profile.name || '')
  const [about, setAbout] = useState(profile.about || '')
  const [countryToRead, setCountryToRead] = useState(profile.countryToRead || 'Germany')
  const [customCountry, setCustomCountry] = useState(profile.customCountry || '')
  const [targetDate, setTargetDate] = useState(profile.targetDate || '')
  const [avatar, setAvatar] = useState(profile.avatar || '')
  const [savedNotice, setSavedNotice] = useState(false)

  // New milestone inputs
  const [newTitle, setNewTitle] = useState('')
  const [newDate, setNewDate] = useState('')
  const [newNote, setNewNote] = useState('')

  const fileInputRef = useRef(null)

  if (!isOpen) return null

  const effectiveCountry = countryToRead === 'Other' ? (customCountry.trim() || 'Abroad') : countryToRead

  const completedCount = timeline.filter((item) => item.status === 'completed').length
  const progressPct = timeline.length > 0 ? Math.round((completedCount / timeline.length) * 100) : 0

  const daysToGoal = (() => {
    if (!targetDate) return null
    const diff = Math.ceil((new Date(targetDate) - new Date()) / (1000 * 60 * 60 * 24))
    return diff
  })()

  const handleAvatarUpload = async (e) => {
    const file = e.target.files?.[0]
    if (!file) return
    try {
      const dataUrl = await resizeImageToDataUrl(file, 256)
      setAvatar(dataUrl)
    } catch {
      // Fallback if image resize fails
    }
  }

  const handleProfileSubmit = (e) => {
    e.preventDefault()
    onSaveProfile({
      name: name.trim(),
      about: about.trim(),
      countryToRead,
      customCountry: customCountry.trim(),
      targetDate,
      avatar
    })
    setSavedNotice(true)
    setTimeout(() => setSavedNotice(false), 2400)
  }

  const cycleMilestoneStatus = (id) => {
    const nextOrder = { pending: 'in_progress', in_progress: 'completed', completed: 'pending' }
    const updated = timeline.map((item) =>
      item.id === id ? { ...item, status: nextOrder[item.status] || 'pending' } : item
    )
    onSaveTimeline(updated)
  }

  const updateMilestoneDate = (id, dateVal) => {
    const updated = timeline.map((item) =>
      item.id === id ? { ...item, targetDate: dateVal } : item
    )
    onSaveTimeline(updated)
  }

  const deleteMilestone = (id) => {
    onSaveTimeline(timeline.filter((item) => item.id !== id))
  }

  const handleAddMilestone = (e) => {
    e.preventDefault()
    if (!newTitle.trim()) return
    const newItem = {
      id: `ms-${Date.now()}`,
      title: newTitle.trim(),
      targetDate: newDate || new Date().toISOString().split('T')[0],
      status: 'pending',
      note: newNote.trim()
    }
    const updated = [...timeline, newItem].sort((a, b) =>
      (a.targetDate || '').localeCompare(b.targetDate || '')
    )
    onSaveTimeline(updated)
    setNewTitle('')
    setNewDate('')
    setNewNote('')
  }

  const handleResetTimeline = () => {
    onSaveTimeline(getDefaultTimeline(effectiveCountry))
  }

  return (
    <div className="sp-modal-backdrop" onClick={onClose}>
      <div className="sp-modal-card" onClick={(e) => e.stopPropagation()}>
        {/* Header */}
        <div className="sp-modal-header">
          <div className="sp-header-left">
            <div className="sp-avatar-ring">
              {avatar ? (
                <img src={avatar} alt={name || 'Student'} className="sp-avatar-img" />
              ) : (
                <User size={28} />
              )}
            </div>
            <div>
              <h2 className="sp-title">{name ? `${name}'s Study Journey` : 'Student Profile & Goal Timeline'}</h2>
              <p className="sp-subtitle">
                <Globe size={14} /> Target Country: <strong>{effectiveCountry}</strong>
                {daysToGoal !== null && (
                  <span className="sp-days-badge">
                    {daysToGoal >= 0 ? `${daysToGoal} days to goal` : 'Goal date reached!'}
                  </span>
                )}
              </p>
            </div>
          </div>
          <button type="button" className="sp-close-btn" onClick={onClose} aria-label="Close Student Profile">
            <X size={18} />
          </button>
        </div>

        {/* Progress Summary Bar */}
        <div className="sp-progress-strip">
          <div className="sp-progress-meta">
            <span><Target size={14} /> Goal Progress to Reach {effectiveCountry}</span>
            <strong>{completedCount} / {timeline.length} Milestones ({progressPct}%)</strong>
          </div>
          <div className="sp-progress-track">
            <div className="sp-progress-fill" style={{ width: `${progressPct}%` }} />
          </div>
        </div>

        {/* Tabs */}
        <div className="sp-tabs">
          <button
            type="button"
            className={`sp-tab-btn ${activeTab === 'timeline' ? 'active' : ''}`}
            onClick={() => setActiveTab('timeline')}
          >
            <Flag size={15} />
            <span>Goal Timeline ({timeline.length})</span>
          </button>
          <button
            type="button"
            className={`sp-tab-btn ${activeTab === 'profile' ? 'active' : ''}`}
            onClick={() => setActiveTab('profile')}
          >
            <Edit3 size={15} />
            <span>Student Profile</span>
          </button>
        </div>

        {/* Body */}
        <div className="sp-modal-body">
          {activeTab === 'profile' ? (
            <form className="sp-profile-form" onSubmit={handleProfileSubmit}>
              <div className="sp-photo-upload-row">
                <div className="sp-photo-preview">
                  {avatar ? (
                    <img src={avatar} alt="Profile Preview" />
                  ) : (
                    <User size={38} />
                  )}
                </div>
                <div className="sp-photo-actions">
                  <h4>Profile Picture</h4>
                  <p>Upload a clear headshot or avatar for your scholarship profile.</p>
                  <div className="sp-photo-btns">
                    <button
                      type="button"
                      className="sp-action-btn"
                      onClick={() => fileInputRef.current?.click()}
                    >
                      <Camera size={14} />
                      <span>Upload Photo</span>
                    </button>
                    {avatar && (
                      <button
                        type="button"
                        className="sp-action-btn"
                        onClick={() => setAvatar('')}
                      >
                        <Trash2 size={14} />
                        <span>Remove</span>
                      </button>
                    )}
                  </div>
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*"
                    onChange={handleAvatarUpload}
                    style={{ display: 'none' }}
                  />
                </div>
              </div>

              <div className="sp-form-grid">
                <div className="sp-field">
                  <label htmlFor="sp-name">Student Name</label>
                  <input
                    id="sp-name"
                    type="text"
                    placeholder="e.g., Ayesha Rahman"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                  />
                </div>

                <div className="sp-field">
                  <label htmlFor="sp-country">Country to Read (Study Destination)</label>
                  <select
                    id="sp-country"
                    value={countryToRead}
                    onChange={(e) => setCountryToRead(e.target.value)}
                  >
                    {STUDY_COUNTRIES.map((c) => (
                      <option key={c} value={c}>{c}</option>
                    ))}
                  </select>
                </div>

                {countryToRead === 'Other' && (
                  <div className="sp-field">
                    <label htmlFor="sp-custom-country">Specify Country</label>
                    <input
                      id="sp-custom-country"
                      type="text"
                      placeholder="Enter target country"
                      value={customCountry}
                      onChange={(e) => setCustomCountry(e.target.value)}
                    />
                  </div>
                )}

                <div className="sp-field">
                  <label htmlFor="sp-target-date">Target Arrival / Intake Date</label>
                  <input
                    id="sp-target-date"
                    type="date"
                    value={targetDate}
                    onChange={(e) => setTargetDate(e.target.value)}
                  />
                </div>
              </div>

              <div className="sp-field">
                <label htmlFor="sp-about">About Me (Academic Background, Target Degree & Goals)</label>
                <textarea
                  id="sp-about"
                  rows={3}
                  placeholder="e.g., BSc in Computer Science (CGPA 3.78/4.00), aiming for an MSc in AI with a fully funded scholarship..."
                  value={about}
                  onChange={(e) => setAbout(e.target.value)}
                />
              </div>

              <div className="sp-form-footer">
                {savedNotice && (
                  <span className="sp-saved-pill">
                    <CheckCircle2 size={15} /> Profile saved!
                  </span>
                )}
                <button type="submit" className="sp-save-btn">
                  <Sparkles size={15} />
                  <span>Save Student Profile</span>
                </button>
              </div>
            </form>
          ) : (
            <div className="sp-timeline-panel">
              {about && (
                <div className="sp-about-banner">
                  <strong>About {name || 'Student'}:</strong> {about}
                </div>
              )}

              <div className="sp-timeline-list">
                {timeline.map((item, idx) => (
                  <div key={item.id} className={`sp-timeline-item status-${item.status}`}>
                    <div className="sp-timeline-rail">
                      <button
                        type="button"
                        className="sp-status-toggle"
                        onClick={() => cycleMilestoneStatus(item.id)}
                        title="Click to cycle status: Pending -> In Progress -> Completed"
                      >
                        {item.status === 'completed' ? (
                          <CheckCircle2 size={16} />
                        ) : item.status === 'in_progress' ? (
                          <Clock size={16} />
                        ) : (
                          <Circle size={16} />
                        )}
                      </button>
                      {idx < timeline.length - 1 && <div className="sp-rail-line" />}
                    </div>

                    <div className="sp-timeline-card">
                      <div className="sp-timeline-top">
                        <div>
                          <span className="sp-step-tag">Step {idx + 1} &bull; {item.status.replace('_', ' ').toUpperCase()}</span>
                          <h4>{item.title}</h4>
                        </div>
                        <div className="sp-timeline-controls">
                          <label className="sp-date-pill">
                            <Calendar size={12} />
                            <input
                              type="date"
                              value={item.targetDate || ''}
                              onChange={(e) => updateMilestoneDate(item.id, e.target.value)}
                            />
                          </label>
                          <button
                            type="button"
                            className="sp-delete-ms-btn"
                            onClick={() => deleteMilestone(item.id)}
                            title="Remove milestone"
                          >
                            <Trash2 size={13} />
                          </button>
                        </div>
                      </div>
                      {item.note && <p className="sp-timeline-note">{item.note}</p>}
                    </div>
                  </div>
                ))}
              </div>

              {/* Add new milestone */}
              <form className="sp-add-milestone-form" onSubmit={handleAddMilestone}>
                <h4><Plus size={15} /> Set a New Milestone to Reach {effectiveCountry}</h4>
                <div className="sp-add-grid">
                  <input
                    type="text"
                    placeholder="Milestone title (e.g., Email 5 Professors)"
                    value={newTitle}
                    onChange={(e) => setNewTitle(e.target.value)}
                    required
                  />
                  <input
                    type="date"
                    value={newDate}
                    onChange={(e) => setNewDate(e.target.value)}
                  />
                </div>
                <input
                  type="text"
                  placeholder="Optional note or checklist detail..."
                  value={newNote}
                  onChange={(e) => setNewNote(e.target.value)}
                />
                <div className="sp-add-actions">
                  <button type="button" className="sp-reset-btn" onClick={handleResetTimeline}>
                    Reset Default Roadmap
                  </button>
                  <button type="submit" className="sp-add-btn">
                    <Plus size={14} />
                    <span>Add to Timeline</span>
                  </button>
                </div>
              </form>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
