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
      'Listening-এর জন্য উপযুক্ত বই ও resources',
      'Reading practice materials',
      'Writing preparation books ও resources',
      'Speaking practice materials',
      'Academic / General Training অনুযায়ী resource selection'
    ]
  },
  {
    number: '03',
    title: 'Online Practice Instructions',
    icon: MonitorPlay,
    items: [
      'কীভাবে Listening practice করবেন',
      'কীভাবে Reading questions solve করবেন',
      'Writing Task 1 ও Task 2 practice',
      'নিজের practice result review instructions',
      'Official IELTS resources ব্যবহারের নির্দেশনা'
    ]
  },
  {
    number: '04',
    title: 'Speaking Partner Support',
    icon: Mic,
    items: [
      'Speaking Part 1, 2 ও 3',
      'Regular online speaking sessions',
      'Cue Card ও Speaking Mock Practice',
      'Pronunciation feedback',
      'Fluency ও Vocabulary improvement suggestions'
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
      'Next-week study targets',
      'Final preparation review'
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
    title: 'Foundation & Preparation Planning',
    text: 'Day 1–30 · Assessment, Target Band, বই ও resources selection.'
  },
  {
    month: 'MONTH 02',
    title: 'Independent Practice & Speaking Development',
    text: 'Day 31–60 · Independent practice ও speaking partner-based development.'
  },
  {
    month: 'MONTH 03',
    title: 'Mock Practice & Final Preparation Guidance',
    text: 'Day 61–90 · Mock practice, weakness review ও final preparation guidance.'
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
              IELTS শুরু
              <br />
              <span>করবেন কীভাবে?</span>
            </h2>
            <p>
              কোন বই, কোন resources, কীভাবে চারটি module practice করবেন—
              90 দিনের instruction-based roadmap ও speaking support নিয়ে
              আপনার preparation journey শুরু হোক সঠিক পথে।
            </p>
            <div className="ielts-module-row" aria-label="IELTS four modules">
              <span><strong>L</strong> Listening</span>
              <span><strong>R</strong> Reading</span>
              <span><strong>W</strong> Writing</span>
              <span><strong>S</strong> Speaking</span>
            </div>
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
            Listening, Reading ও Writing-এর জন্য বই recommendation,
            Online resources এবং Practice instructions।
            Speaking-এর জন্য নির্ধারিত সময়ে সরাসরি Practice Partner,
            Feedback ও Mock practice।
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
            <strong>মাত্র ৳১,৫০০</strong>
            <small>Complete 90-day package</small>
          </div>
        </div>

        <aside className="ielts-important">
          <Sparkles size={18} />
          <div>
            <strong>Important Service Information</strong>
            <p>
              URAAN IELTS Mentorship একটি instruction-based preparation guidance
              programme। এটি পূর্ণাঙ্গ IELTS Coaching Course নয়।
              Listening, Reading ও Writing-এর জন্য প্রয়োজনীয় বই, Online
              Resources ও Practice Instructions দেওয়া হবে; এই তিন Module-এর
              নিয়মিত ক্লাস বা পূর্ণাঙ্গ পাঠদান অন্তর্ভুক্ত নয়। Speaking Module-এ
              নির্ধারিত সময় অনুযায়ী সরাসরি Practice Partner Support ও Feedback
              দেওয়া হবে। IELTS পরীক্ষার ফি, বই কেনার খরচ ও অন্যান্য
              third-party charges অন্তর্ভুক্ত নয়। কোনো নির্দিষ্ট Band Score
              নিশ্চিত করা হয় না।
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
