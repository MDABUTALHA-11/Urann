import { useState } from 'react'
import {
  Smartphone,
  Download,
  Monitor,
  Apple,
  CheckCircle2,
  X,
  Sparkles,
  WifiOff,
  BellRing,
  Zap,
  Share
} from 'lucide-react'
import uraanLogo from '../assets/uraan_logo.jpeg'

export function AppDownloadBanner({ onOpenDownloadModal, onTriggerInstall, canNativeInstall, isInstalled }) {
  return (
    <section className="section-app-download" id="download-app" aria-label="Download Uraan App">
      <div className="container">
        <div className="app-download-card">
          <div className="app-download-glow" />

          <div className="app-download-left">
            <div className="app-download-pill">
              <Smartphone size={14} />
              <span>Uraan Mobile &amp; Desktop App &bull; v2.6</span>
            </div>

            <h2 className="app-download-title">
              Carry 120+ Global Scholarships <span>In Your Pocket</span>
            </h2>

            <p className="app-download-desc">
              Install the Uraan App on Android, iPhone, Windows, or Mac for instant offline access to deadlines, your saved shortlist, SOP templates, and the eligibility calculator.
            </p>

            <div className="app-download-perks">
              <div className="app-perk-item">
                <Zap size={15} />
                <span>Instant 1-Tap Launch</span>
              </div>
              <div className="app-perk-item">
                <WifiOff size={15} />
                <span>Offline Shortlist Access</span>
              </div>
              <div className="app-perk-item">
                <BellRing size={15} />
                <span>2026/27 Cycle Alerts</span>
              </div>
            </div>

            <div className="app-download-cta-row">
              {isInstalled ? (
                <div className="app-installed-badge">
                  <CheckCircle2 size={18} />
                  <span>Uraan App Installed on This Device</span>
                </div>
              ) : (
                <>
                  <button
                    type="button"
                    className="btn-app-download-primary"
                    onClick={() => {
                      if (canNativeInstall && onTriggerInstall) {
                        onTriggerInstall()
                      } else {
                        onOpenDownloadModal('android')
                      }
                    }}
                  >
                    <Download size={18} />
                    <span>{canNativeInstall ? 'Install Uraan App Now' : 'Download Uraan App'}</span>
                  </button>

                  <button
                    type="button"
                    className="btn-app-download-platform"
                    onClick={() => onOpenDownloadModal('ios')}
                  >
                    <Apple size={17} />
                    <span>iPhone / iPad</span>
                  </button>

                  <button
                    type="button"
                    className="btn-app-download-platform"
                    onClick={() => onOpenDownloadModal('desktop')}
                  >
                    <Monitor size={17} />
                    <span>Windows / Mac</span>
                  </button>
                </>
              )}
            </div>
          </div>

          {/* Right Side: Floating Phone Mockup */}
          <div className="app-download-visual">
            <div className="app-phone-mockup">
              <div className="app-phone-notch" />
              <div className="app-phone-screen">
                <div className="app-phone-header">
                  <img src={uraanLogo} alt="Uraan App Icon" className="app-phone-logo" />
                  <div>
                    <div className="app-phone-title">Uraan App</div>
                    <div className="app-phone-sub">Global Scholarships</div>
                  </div>
                </div>

                <div className="app-phone-stat-box">
                  <span>Live Open Portals</span>
                  <strong>35+ Active</strong>
                </div>

                <div className="app-phone-mini-list">
                  <div className="app-phone-mini-row">
                    <span>🇩🇪 DAAD Germany</span>
                    <span className="tag-open">Open</span>
                  </div>
                  <div className="app-phone-mini-row">
                    <span>🇯🇵 MEXT Japan</span>
                    <span className="tag-open">Open</span>
                  </div>
                  <div className="app-phone-mini-row">
                    <span>🇬🇧 Chevening UK</span>
                    <span className="tag-soon">2026</span>
                  </div>
                </div>

                <button
                  type="button"
                  className="app-phone-install-chip"
                  onClick={() => onOpenDownloadModal('android')}
                >
                  <Download size={13} />
                  <span>Get App</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default function AppDownloadModal({
  isOpen,
  initialPlatform = 'android',
  onClose,
  canNativeInstall,
  isInstalled,
  onTriggerInstall
}) {
  const [platform, setPlatform] = useState(initialPlatform)

  if (!isOpen) return null

  return (
    <div className="modal-backdrop-blur" onClick={onClose}>
      <div className="modal-content-card app-download-modal-card" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close-btn" onClick={onClose} aria-label="Close App Download Modal">
          <X size={18} />
        </button>

        <div className="app-modal-hero">
          <img src={uraanLogo} alt="Uraan App" className="app-modal-icon" />
          <div>
            <div className="app-modal-badge">
              <Sparkles size={13} />
              <span>Official Uraan App</span>
            </div>
            <h3>Download &amp; Install Uraan</h3>
            <p>Fast, lightweight, zero-ads standalone app experience for your device.</p>
          </div>
        </div>

        {/* Native One-Click Install Banner */}
        {isInstalled ? (
          <div className="app-modal-native-box installed">
            <CheckCircle2 size={20} />
            <div>
              <strong>Already Installed!</strong>
              <span>Uraan is ready on your home screen / app launcher.</span>
            </div>
          </div>
        ) : canNativeInstall ? (
          <div className="app-modal-native-box">
            <div>
              <strong>1-Click Instant Install Available</strong>
              <span>Your browser supports direct app installation without an app store.</span>
            </div>
            <button type="button" className="btn-app-native-install" onClick={onTriggerInstall}>
              <Download size={16} />
              <span>Install Now</span>
            </button>
          </div>
        ) : null}

        {/* Platform Switcher Tabs */}
        <div className="app-platform-tabs">
          <button
            type="button"
            className={`app-platform-tab ${platform === 'android' ? 'active' : ''}`}
            onClick={() => setPlatform('android')}
          >
            <Smartphone size={15} />
            <span>Android</span>
          </button>
          <button
            type="button"
            className={`app-platform-tab ${platform === 'ios' ? 'active' : ''}`}
            onClick={() => setPlatform('ios')}
          >
            <Apple size={15} />
            <span>iPhone / iPad</span>
          </button>
          <button
            type="button"
            className={`app-platform-tab ${platform === 'desktop' ? 'active' : ''}`}
            onClick={() => setPlatform('desktop')}
          >
            <Monitor size={15} />
            <span>Windows / Mac</span>
          </button>
        </div>

        {/* Platform Instructions */}
        <div className="app-platform-guide">
          {platform === 'android' && (
            <ol className="app-install-steps">
              <li>
                <strong>Open in Chrome:</strong> Make sure you are viewing Uraan in Google Chrome on Android.
              </li>
              <li>
                <strong>Tap Install:</strong> Click <em>&ldquo;Install Now&rdquo;</em> above or open Chrome&apos;s <strong>⋮ Menu</strong> &rarr; <strong>Add to Home screen / Install app</strong>.
              </li>
              <li>
                <strong>Launch Anywhere:</strong> Uraan will appear in your Android app drawer with full-screen mode &amp; offline shortlist access.
              </li>
            </ol>
          )}

          {platform === 'ios' && (
            <ol className="app-install-steps">
              <li>
                <strong>Open in Safari:</strong> Visit this page using Apple Safari on your iPhone or iPad.
              </li>
              <li>
                <strong>Tap Share (<Share size={13} style={{ display: 'inline', verticalAlign: 'middle' }} />):</strong> Tap the Share icon at the bottom of Safari.
              </li>
              <li>
                <strong>Add to Home Screen:</strong> Scroll down, tap <strong>Add to Home Screen</strong>, then tap <strong>Add</strong>.
              </li>
            </ol>
          )}

          {platform === 'desktop' && (
            <ol className="app-install-steps">
              <li>
                <strong>Use Chrome or Edge:</strong> Open Uraan in Google Chrome or Microsoft Edge on Windows/macOS.
              </li>
              <li>
                <strong>Click the Install Icon:</strong> Look for the <strong>Install Uraan App</strong> icon in the right side of your address bar (or click <em>Install Now</em> above).
              </li>
              <li>
                <strong>Pin to Taskbar / Dock:</strong> Launch Uraan in its own dedicated desktop window anytime.
              </li>
            </ol>
          )}
        </div>
      </div>
    </div>
  )
}
