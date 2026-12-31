import { useState } from 'react'
import { useLanguage } from '../LanguageContext'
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
  const isBangla = useLanguage() === 'bn'
  return (
    <section className="section-app-download" id="download-app" aria-label="Download Uraan App">
      <div className="container">
        <div className="app-download-card">
          <div className="app-download-glow" />

          <div className="app-download-left">
            <div className="app-download-pill">
              <Smartphone size={14} />
              <span>{isBangla ? 'Uraan মোবাইল ও ডেস্কটপ অ্যাপ • v2.6' : 'Uraan Mobile & Desktop App • v2.6'}</span>
            </div>

            <h2 className="app-download-title">
              {isBangla ? <>১২০টিরও বেশি আন্তর্জাতিক বৃত্তি <span>এখন আপনার হাতেই</span></> : <>Carry 120+ Global Scholarships <span>In Your Pocket</span></>}
            </h2>

            <p className="app-download-desc">
              {isBangla
                ? 'আবেদনের শেষ সময়, সংরক্ষিত বৃত্তি, SOP টেমপ্লেট ও যোগ্যতা ক্যালকুলেটর অফলাইনে ব্যবহার করতে Android, iPhone, Windows বা Mac-এ Uraan অ্যাপ ইনস্টল করুন।'
                : 'Install the Uraan App on Android, iPhone, Windows, or Mac for instant offline access to deadlines, your saved shortlist, SOP templates, and the eligibility calculator.'}
            </p>

            <div className="app-download-perks">
              <div className="app-perk-item">
                <Zap size={15} />
                <span>{isBangla ? 'এক ট্যাপে অ্যাপ চালু' : 'Instant 1-Tap Launch'}</span>
              </div>
              <div className="app-perk-item">
                <WifiOff size={15} />
                <span>{isBangla ? 'অফলাইনে সংরক্ষিত তালিকা' : 'Offline Shortlist Access'}</span>
              </div>
              <div className="app-perk-item">
                <BellRing size={15} />
                <span>{isBangla ? '২০২৬/২৭ সেশনের বিজ্ঞপ্তি' : '2026/27 Cycle Alerts'}</span>
              </div>
            </div>

            <div className="app-download-cta-row">
              {isInstalled ? (
                <div className="app-installed-badge">
                  <CheckCircle2 size={18} />
                  <span>{isBangla ? 'এই ডিভাইসে Uraan অ্যাপ ইনস্টল করা আছে' : 'Uraan App Installed on This Device'}</span>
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
                    <span>{canNativeInstall ? (isBangla ? 'এখনই Uraan অ্যাপ ইনস্টল করুন' : 'Install Uraan App Now') : (isBangla ? 'Uraan অ্যাপ ডাউনলোড করুন' : 'Download Uraan App')}</span>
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
                  <span>{isBangla ? 'চলমান আবেদন পোর্টাল' : 'Live Open Portals'}</span>
                  <strong>{isBangla ? '৩৫টিরও বেশি' : '35+ Active'}</strong>
                </div>

                <div className="app-phone-mini-list">
                  <div className="app-phone-mini-row">
                    <span>🇩🇪 DAAD Germany</span>
                    <span className="tag-open">{isBangla ? 'চলছে' : 'Open'}</span>
                  </div>
                  <div className="app-phone-mini-row">
                    <span>🇯🇵 MEXT Japan</span>
                    <span className="tag-open">{isBangla ? 'চলছে' : 'Open'}</span>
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
                  <span>{isBangla ? 'অ্যাপ নিন' : 'Get App'}</span>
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
  const isBangla = useLanguage() === 'bn'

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
              <span>{isBangla ? 'Uraan-এর অফিশিয়াল অ্যাপ' : 'Official Uraan App'}</span>
            </div>
            <h3>{isBangla ? 'Uraan ডাউনলোড ও ইনস্টল করুন' : 'Download & Install Uraan'}</h3>
            <p>{isBangla ? 'আপনার ডিভাইসে দ্রুত, হালকা ও বিজ্ঞাপনমুক্ত অ্যাপ অভিজ্ঞতা পান।' : 'Fast, lightweight, zero-ads standalone app experience for your device.'}</p>
          </div>
        </div>

        {/* Native One-Click Install Banner */}
        {isInstalled ? (
          <div className="app-modal-native-box installed">
            <CheckCircle2 size={20} />
            <div>
              <strong>{isBangla ? 'ইনস্টল করা হয়েছে!' : 'Already Installed!'}</strong>
              <span>{isBangla ? 'আপনার হোম স্ক্রিন বা অ্যাপ লঞ্চারে Uraan প্রস্তুত।' : 'Uraan is ready on your home screen / app launcher.'}</span>
            </div>
          </div>
        ) : canNativeInstall ? (
          <div className="app-modal-native-box">
            <div>
              <strong>{isBangla ? 'এক ক্লিকেই ইনস্টল করা যাবে' : '1-Click Instant Install Available'}</strong>
              <span>{isBangla ? 'আপনার ব্রাউজারে অ্যাপ স্টোর ছাড়াই সরাসরি ইনস্টল করা যায়।' : 'Your browser supports direct app installation without an app store.'}</span>
            </div>
            <button type="button" className="btn-app-native-install" onClick={onTriggerInstall}>
              <Download size={16} />
              <span>{isBangla ? 'এখনই ইনস্টল করুন' : 'Install Now'}</span>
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
                <strong>{isBangla ? 'Chrome-এ খুলুন:' : 'Open in Chrome:'}</strong> {isBangla ? 'Android-এ Google Chrome থেকে Uraan খুলুন।' : 'Make sure you are viewing Uraan in Google Chrome on Android.'}
              </li>
              <li>
                <strong>{isBangla ? 'ইনস্টল নির্বাচন করুন:' : 'Tap Install:'}</strong> {isBangla ? <>উপরের <em>“এখনই ইনস্টল করুন”</em> চাপুন অথবা Chrome-এর <strong>⋮ মেনু</strong> → <strong>হোম স্ক্রিনে যোগ করুন / অ্যাপ ইনস্টল করুন</strong> বেছে নিন।</> : <>Click <em>&ldquo;Install Now&rdquo;</em> above or open Chrome&apos;s <strong>⋮ Menu</strong> &rarr; <strong>Add to Home screen / Install app</strong>.</>}
              </li>
              <li>
                <strong>{isBangla ? 'যেকোনো সময় চালু করুন:' : 'Launch Anywhere:'}</strong> {isBangla ? 'Uraan Android অ্যাপ ড্রয়ারে থাকবে এবং পূর্ণ-পর্দায় অফলাইনে সংরক্ষিত তালিকা দেখা যাবে।' : 'Uraan will appear in your Android app drawer with full-screen mode &amp; offline shortlist access.'}
              </li>
            </ol>
          )}

          {platform === 'ios' && (
            <ol className="app-install-steps">
              <li>
                <strong>{isBangla ? 'Safari-তে খুলুন:' : 'Open in Safari:'}</strong> {isBangla ? 'iPhone বা iPad-এ Apple Safari ব্যবহার করে এই পেজ খুলুন।' : 'Visit this page using Apple Safari on your iPhone or iPad.'}
              </li>
              <li>
                <strong>{isBangla ? 'শেয়ার চাপুন (' : 'Tap Share ('}<Share size={13} style={{ display: 'inline', verticalAlign: 'middle' }} />):</strong> {isBangla ? 'Safari-এর নিচে থাকা শেয়ার আইকনে চাপুন।' : 'Tap the Share icon at the bottom of Safari.'}
              </li>
              <li>
                <strong>{isBangla ? 'হোম স্ক্রিনে যোগ করুন:' : 'Add to Home Screen:'}</strong> {isBangla ? <>নিচে স্ক্রল করে <strong>হোম স্ক্রিনে যোগ করুন</strong>, তারপর <strong>যোগ করুন</strong> চাপুন।</> : <>Scroll down, tap <strong>Add to Home Screen</strong>, then tap <strong>Add</strong>.</>}
              </li>
            </ol>
          )}

          {platform === 'desktop' && (
            <ol className="app-install-steps">
              <li>
                <strong>{isBangla ? 'Chrome বা Edge ব্যবহার করুন:' : 'Use Chrome or Edge:'}</strong> {isBangla ? 'Windows/macOS-এ Google Chrome বা Microsoft Edge থেকে Uraan খুলুন।' : 'Open Uraan in Google Chrome or Microsoft Edge on Windows/macOS.'}
              </li>
              <li>
                <strong>{isBangla ? 'ইনস্টল আইকনে ক্লিক করুন:' : 'Click the Install Icon:'}</strong> {isBangla ? <>অ্যাড্রেস বারের ডান পাশে <strong>Uraan অ্যাপ ইনস্টল</strong> আইকনটি খুঁজুন (অথবা উপরের <em>এখনই ইনস্টল করুন</em> চাপুন)।</> : <>Look for the <strong>Install Uraan App</strong> icon in the right side of your address bar (or click <em>Install Now</em> above).</>}
              </li>
              <li>
                <strong>{isBangla ? 'টাস্কবার / Dock-এ পিন করুন:' : 'Pin to Taskbar / Dock:'}</strong> {isBangla ? 'নিজস্ব ডেস্কটপ উইন্ডোতে যেকোনো সময় Uraan চালু করুন।' : 'Launch Uraan in its own dedicated desktop window anytime.'}
              </li>
            </ol>
          )}
        </div>
      </div>
    </div>
  )
}
