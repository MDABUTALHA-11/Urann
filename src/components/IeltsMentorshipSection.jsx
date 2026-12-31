import {
  ArrowRight,
  BookOpen,
  Check,
  Clock,
  Headphones,
  MessageCircle,
  Mic,
  MonitorPlay,
  Route,
  Sparkles,
  Target
} from 'lucide-react'
import './IeltsMentorshipSection.css'

const programmeFeatures = [
  {
    number: '01',
    title: 'Personal IELTS Preparation Roadmap',
    icon: Route,
    items: [
      'Initial preparation assessment',
      'Target band অনুযায়ী preparation planning',
      '90-day study roadmap',
      'Daily ও weekly study instructions'
    ]
  },
  {
    number: '02',
    title: 'IELTS Book & Resource Guidance',
    icon: BookOpen,
    items: [
      'Listening ও Reading practice resources',
      'Writing ও Speaking preparation materials',
      'Academic / General Training selection',
      'Official IELTS resources recommendation'
    ]
  },
  {
    number: '03',
    title: 'Online Practice Instructions',
    icon: MonitorPlay,
    items: [
      'Listening ও Reading practice method',
      'Writing Task 1 ও Task 2 practice',
      'Practice result review instructions',
      'Official resource-based preparation'
    ]
  },
  {
    number: '04',
    title: 'Speaking Partner Support',
    icon: Mic,
    items: [
      'Speaking Part 1, 2 ও 3 practice',
      'Regular online speaking sessions',
      'Cue card ও speaking mock practice',
      'Pronunciation, fluency ও vocabulary feedback'
    ]
  },
  {
    number: '05',
    title: 'Progress Monitoring',
    icon: Target,
    items: [
      'Weekly practice review',
      'Preparation progress tracking',
      'Weakness identification',
      'Next-week targets ও final review'
    ]
  },
  {
    number: '06',
    title: 'WhatsApp Mentorship Support',
    icon: MessageCircle,
    items: [
      'Preparation-related questions',
      'Book ও resource recommendations',
      'Study routine guidance',
      'Speaking practice coordination'
    ]
  }
]

const programmeTimeline = [
  {
    month: 'MONTH 01',
    title: 'Foundation & Planning',
    text: 'Level assessment, target band selection এবং preparation roadmap তৈরি।'
  },
  {
    month: 'MONTH 02',
    title: 'Practice & Speaking',
    text: 'Independent practice, speaking development ও weakness correction।'
  },
  {
    month: 'MONTH 03',
    title: 'Mocks & Final Preparation',
    text: 'Mock practice, final review এবং test-day preparation guidance।'
  }
]

function IeltsMentorshipSection({ whatsappUrl, imageSrc }) {
  return (
    <section className="ielts-mentorship-section" aria-labelledby="ielts-mentorship-title">
      <div className="ielts-mentorship-shell">
        <header className="ielts-hero">
          <div className="ielts-hero-copy">
            <div className="ielts-kicker">
              <span><Headphones size={14} /> 3-Month IELTS Mentorship</span>
              <strong>URAAN  /  IELTS</strong>
            </div>
            <h2 id="ielts-mentorship-title">
              IELTS-এর প্রস্তুতি।
              <br />
              <span>এবার পরিকল্পিতভাবে।</span>
            </h2>
            <p>
              কোন বই, কোন resources, কীভাবে চারটি module practice করবেন—
              90 দিনের instruction-based roadmap ও speaking support নিয়ে
              আপনার preparation journey শুরু হোক সঠিক পথে।
            </p>
            <div className="ielts-hero-actions">
              <a
                className="ielts-primary-button"
                href={whatsappUrl}
                target="_blank"
                rel="noreferrer"
              >
                <MessageCircle size={17} /> WhatsApp-এ যোগাযোগ করুন <ArrowRight size={16} />
              </a>
              <a className="ielts-text-link" href="#ielts-programme-details">
                Programme details <ArrowRight size={15} />
              </a>
            </div>
          </div>

          <div className="ielts-hero-visual">
            <img src={imageSrc} alt="Student preparing for an international education journey" />
            <div className="ielts-duration-card">
              <span>PROGRAMME DURATION</span>
              <strong>3 MONTHS</strong>
              <small>90 Days · Step-by-Step Guidance</small>
            </div>
            <div className="ielts-band-mark" aria-hidden="true">
              <span>IELTS</span>
              <strong>4</strong>
              <small>MODULES</small>
            </div>
          </div>
        </header>

        <div className="ielts-intro-strip">
          <div>
            <span>Instruction-based</span>
            <strong>Mentorship, not a full coaching course</strong>
          </div>
          <p>
            আপনাকে সঠিক প্রস্তুতির instruction, books ও resources,
            practice direction এবং speaking support দেওয়া হবে।
          </p>
        </div>

        <div id="ielts-programme-details" className="ielts-programme">
          <div className="ielts-section-heading">
            <div>
              <span className="ielts-section-label">THE PROGRAMME</span>
              <h3>আপনি কীভাবে প্রস্তুতি নেবেন</h3>
            </div>
            <span className="ielts-heading-code">IELTS / 01—06</span>
          </div>

          <div className="ielts-feature-grid">
            {programmeFeatures.map(({ number, title, icon: FeatureIcon, items }) => (
              <article className="ielts-feature-card" key={title}>
                <div className="ielts-feature-top">
                  <span>{number}</span>
                  <FeatureIcon size={21} strokeWidth={1.8} />
                </div>
                <h4>{title}</h4>
                <ul>
                  {items.map((item) => (
                    <li key={item}><Check size={13} /> <span>{item}</span></li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>

        <div className="ielts-timeline">
          <div className="ielts-timeline-heading">
            <span className="ielts-section-label">90-DAY JOURNEY</span>
            <h3>৩ মাস, ৩টি স্পষ্ট ধাপ</h3>
          </div>
          <div className="ielts-timeline-grid">
            {programmeTimeline.map((item, index) => (
              <article className="ielts-timeline-card" key={item.month}>
                <span className="ielts-timeline-index">0{index + 1}</span>
                <span className="ielts-timeline-month">{item.month}</span>
                <h4>{item.title}</h4>
                <p>{item.text}</p>
              </article>
            ))}
          </div>
        </div>

        <div className="ielts-package">
          <div className="ielts-package-heading">
            <span className="ielts-section-label">WHAT YOU RECEIVE</span>
            <h3>তিন মাসে যেটুকু সহায়তা থাকবে</h3>
          </div>
          <div className="ielts-receive-grid">
            {[
              'Personal IELTS Preparation Roadmap',
              'Recommended IELTS Books & Resources',
              'Online Practice Instructions',
              'Speaking Partner Support',
              'Speaking Feedback',
              'Weekly Progress Monitoring',
              'WhatsApp Mentorship Support',
              'Final Preparation Guidance'
            ].map((item) => (
              <div className="ielts-receive-item" key={item}>
                <span><Check size={14} /></span>
                <strong>{item}</strong>
              </div>
            ))}
          </div>
          <div className="ielts-fee-card">
            <span>PROGRAMME FEE</span>
            <strong>৳[Your Programme Fee]</strong>
            <small>Complete 90-day package</small>
          </div>
        </div>

        <aside className="ielts-important">
          <Sparkles size={18} />
          <div>
            <strong>Important Service Information</strong>
            <p>
              URAAN IELTS Mentorship একটি instruction-based preparation guidance
              programme। Listening, Reading ও Writing-এর জন্য প্রয়োজনীয় বই,
              resources ও practice instructions দেওয়া হবে; এই তিন module-এর
              পূর্ণাঙ্গ classroom coaching অন্তর্ভুক্ত নয়। Speaking-এ নির্ধারিত
              সময় অনুযায়ী practice partner support ও feedback দেওয়া হবে।
              IELTS test fee, বই কেনার খরচ ও third-party charge আলাদাভাবে
              অন্তর্ভুক্ত নয়। কোনো নির্দিষ্ট Band Score নিশ্চিত করা হয় না।
            </p>
          </div>
        </aside>

        <footer className="ielts-footer">
          <div>
            <span>YOUR IELTS JOURNEY. OUR GUIDANCE.</span>
            <p>IELTS preparation-এর সঠিক direction পেতে আজই URAAN-এর সঙ্গে কথা বলুন।</p>
          </div>
          <a
            className="ielts-footer-button"
            href={whatsappUrl}
            target="_blank"
            rel="noreferrer"
          >
            <MessageCircle size={16} /> শুরু করুন <ArrowRight size={15} />
          </a>
        </footer>
        <div className="ielts-bottom-line">
          <span>URAAN · IELTS MENTORSHIP</span>
          <span><Clock size={13} /> 90 DAYS · 4 MODULES · PERSONAL GUIDANCE</span>
        </div>
      </div>
    </section>
  )
}

export default IeltsMentorshipSection
