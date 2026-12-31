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
import { formatBdt, translateText, useLanguage } from '../LanguageContext'
import './IeltsMentorshipSection.css'

const programmeFeatures = [
  {
    number: '01',
    title: 'Personal IELTS Preparation Roadmap',
    icon: Route,
    items: [
      ['Initial preparation assessment', 'প্রাথমিক প্রস্তুতি মূল্যায়ন'],
      ['Preparation planning based on your target band', 'লক্ষ্য ব্যান্ড অনুযায়ী প্রস্তুতি পরিকল্পনা'],
      ['90-day study roadmap', '৯০ দিনের স্টাডি রোডম্যাপ'],
      ['Daily and weekly study instructions', 'দৈনিক ও সাপ্তাহিক পড়াশোনার নির্দেশনা']
    ]
  },
  {
    number: '02',
    title: 'IELTS Book & Resource Guidance',
    icon: BookOpen,
    items: [
      ['Book and resource recommendations for Listening', 'Listening-এর জন্য উপযুক্ত বই ও রিসোর্স'],
      ['Reading practice materials', 'Reading অনুশীলনের উপকরণ'],
      ['Writing preparation books and resources', 'Writing প্রস্তুতির বই ও রিসোর্স'],
      ['Speaking practice materials', 'Speaking অনুশীলনের উপকরণ'],
      ['Resource selection for Academic or General Training', 'Academic বা General Training অনুযায়ী রিসোর্স নির্বাচন']
    ]
  },
  {
    number: '03',
    title: 'Online Practice Instructions',
    icon: MonitorPlay,
    items: [
      ['How to practise Listening', 'কীভাবে Listening অনুশীলন করবেন'],
      ['How to solve Reading questions', 'কীভাবে Reading-এর প্রশ্ন সমাধান করবেন'],
      ['Practising Writing Task 1 and Task 2', 'Writing Task 1 ও Task 2 অনুশীলন'],
      ['Instructions for reviewing your practice results', 'নিজের অনুশীলনের ফলাফল পর্যালোচনার নির্দেশনা'],
      ['Guidance on using official IELTS resources', 'অফিশিয়াল IELTS রিসোর্স ব্যবহারের নির্দেশনা']
    ]
  },
  {
    number: '04',
    title: 'Speaking Partner Support',
    icon: Mic,
    items: [
      ['Speaking Parts 1, 2 and 3', 'Speaking-এর Part 1, 2 ও 3'],
      ['Regular online speaking sessions', 'নিয়মিত অনলাইন স্পিকিং সেশন'],
      ['Cue card and speaking mock practice', 'Cue Card ও Speaking মক অনুশীলন'],
      ['Pronunciation feedback', 'উচ্চারণের প্রতিক্রিয়া'],
      ['Suggestions to improve fluency and vocabulary', 'সাবলীলতা ও শব্দভান্ডার উন্নয়নের পরামর্শ']
    ]
  },
  {
    number: '05',
    title: 'Progress Monitoring',
    icon: Target,
    items: [
      ['Weekly practice review', 'সাপ্তাহিক অনুশীলন পর্যালোচনা'],
      ['Preparation progress tracking', 'প্রস্তুতির অগ্রগতি পর্যবেক্ষণ'],
      ['Identifying areas to improve', 'দুর্বলতার জায়গা চিহ্নিতকরণ'],
      ['Study targets for the next week', 'পরবর্তী সপ্তাহের পড়াশোনার লক্ষ্য'],
      ['Final preparation review', 'চূড়ান্ত প্রস্তুতি পর্যালোচনা']
    ]
  },
  {
    number: '06',
    title: 'WhatsApp Mentorship Support',
    icon: MessageCircle,
    items: [
      ['Questions about your preparation', 'প্রস্তুতি-সংক্রান্ত প্রশ্ন'],
      ['Book and resource recommendations', 'বই ও রিসোর্সের পরামর্শ'],
      ['Study routine guidance', 'পড়াশোনার রুটিন নির্দেশনা'],
      ['Coordination for speaking practice', 'স্পিকিং অনুশীলনের সমন্বয়']
    ]
  }
]

const programmeTimeline = [
  {
    month: 'MONTH 01',
    title: 'Foundation & Preparation Planning',
    titleBn: 'ভিত্তি তৈরি ও প্রস্তুতি পরিকল্পনা',
    text: 'Days 1–30 · Assessment, target band, and selecting books and resources.',
    textBn: 'দিন ১–৩০ · মূল্যায়ন, লক্ষ্য ব্যান্ড, বই ও রিসোর্স নির্বাচন।'
  },
  {
    month: 'MONTH 02',
    title: 'Independent Practice & Speaking Development',
    titleBn: 'নিজে অনুশীলন ও স্পিকিং দক্ষতা উন্নয়ন',
    text: 'Days 31–60 · Independent practice and development with a speaking partner.',
    textBn: 'দিন ৩১–৬০ · নিজে অনুশীলন এবং স্পিকিং পার্টনারের সঙ্গে দক্ষতা উন্নয়ন।'
  },
  {
    month: 'MONTH 03',
    title: 'Mock Practice & Final Preparation Guidance',
    titleBn: 'মক অনুশীলন ও চূড়ান্ত প্রস্তুতি নির্দেশনা',
    text: 'Days 61–90 · Mock practice, reviewing weak areas and final preparation guidance.',
    textBn: 'দিন ৬১–৯০ · মক অনুশীলন, দুর্বলতা পর্যালোচনা ও চূড়ান্ত প্রস্তুতির নির্দেশনা।'
  }
]

function IeltsMentorshipSection({ whatsappUrl, imageSrc }) {
  const language = useLanguage()
  const isBangla = language === 'bn'
  const tx = (text) => translateText(text, language)
  return (
    <section className="ielts-mentorship-section" aria-labelledby="ielts-mentorship-title">
      <div className="ielts-mentorship-shell">
        <header className="ielts-hero">
          <div className="ielts-hero-copy">
            <div className="ielts-kicker">
              <span><Headphones size={14} /> {isBangla ? '৩ মাসের IELTS মেন্টরশিপ' : '3-Month IELTS Mentorship'}</span>
              <strong>URAAN  /  IELTS</strong>
            </div>
            <h2 id="ielts-mentorship-title">
              {isBangla ? 'IELTS শুরু' : 'Starting IELTS'}
              <br />
              <span>{isBangla ? 'করবেন কীভাবে?' : 'How should you prepare?'}</span>
            </h2>
            <p>
              {isBangla
                ? 'কোন বই ও রিসোর্স ব্যবহার করবেন, চারটি মডিউল কীভাবে অনুশীলন করবেন—৯০ দিনের নির্দেশনাভিত্তিক রোডম্যাপ ও স্পিকিং সহায়তা নিয়ে প্রস্তুতি শুরু করুন সঠিক পথে।'
                : 'Not sure which books to use or how to practise all four modules? Start with a 90-day instruction-based roadmap and speaking support.'}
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
                <MessageCircle size={17} /> {isBangla ? 'WhatsApp-এ যোগাযোগ করুন' : 'Contact us on WhatsApp'} <ArrowRight size={16} />
              </a>
              <a className="ielts-text-link" href="#ielts-programme-details">
                {isBangla ? 'প্রোগ্রামের বিস্তারিত' : 'Programme details'} <ArrowRight size={15} />
              </a>
            </div>
          </div>

          <div className="ielts-hero-visual">
            <img src={imageSrc} alt="Student preparing for an international education journey" />
            <div className="ielts-duration-card">
              <span>{isBangla ? 'প্রোগ্রামের মেয়াদ' : 'PROGRAMME DURATION'}</span>
              <strong>{isBangla ? '৩ মাস' : '3 MONTHS'}</strong>
              <small>{isBangla ? '৯০ দিন · ধাপে ধাপে নির্দেশনা' : '90 Days · Step-by-Step Guidance'}</small>
            </div>
            <div className="ielts-band-mark" aria-hidden="true">
              <span>IELTS</span>
              <strong>4</strong>
              <small>{isBangla ? 'মডিউল' : 'MODULES'}</small>
            </div>
          </div>
        </header>

        <div className="ielts-intro-strip">
          <div>
            <span>{isBangla ? 'নির্দেশনাভিত্তিক' : 'Instruction-based'}</span>
            <strong>{isBangla ? 'পূর্ণাঙ্গ কোচিং কোর্স নয়, মেন্টরশিপ' : 'Mentorship, not a full coaching course'}</strong>
          </div>
          <p>
            {isBangla
              ? 'Listening, Reading ও Writing-এর জন্য বইয়ের পরামর্শ, অনলাইন রিসোর্স ও অনুশীলনের নির্দেশনা। Speaking-এর জন্য নির্ধারিত সময়ে সরাসরি অনুশীলন পার্টনার, প্রতিক্রিয়া ও মক প্র্যাকটিস।'
              : 'Book recommendations, online resources and practice instructions for Listening, Reading and Writing. Scheduled speaking-partner sessions, feedback and mock practice for Speaking.'}
          </p>
        </div>

        <div id="ielts-programme-details" className="ielts-programme">
          <div className="ielts-section-heading">
            <div>
              <span className="ielts-section-label">{tx('THE PROGRAMME')}</span>
              <h3>{isBangla ? 'আপনি কীভাবে প্রস্তুতি নেবেন' : 'How you will prepare'}</h3>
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
                <h4>{tx(title)}</h4>
                <ul>
                  {items.map((item) => (
                    <li key={item[0]}><Check size={13} /> <span>{isBangla ? item[1] : item[0]}</span></li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>

        <div className="ielts-timeline">
          <div className="ielts-timeline-heading">
            <span className="ielts-section-label">{isBangla ? '৯০ দিনের যাত্রা' : '90-DAY JOURNEY'}</span>
            <h3>{isBangla ? '৩ মাস, ৩টি স্পষ্ট ধাপ' : '3 months. 3 clear stages.'}</h3>
          </div>
          <div className="ielts-timeline-grid">
            {programmeTimeline.map((item, index) => (
              <article className="ielts-timeline-card" key={item.month}>
                <span className="ielts-timeline-index">0{index + 1}</span>
                <span className="ielts-timeline-month">{isBangla ? `মাস ${index + 1}` : item.month}</span>
                <h4>{isBangla ? item.titleBn : item.title}</h4>
                <p>{isBangla ? item.textBn : item.text}</p>
              </article>
            ))}
          </div>
        </div>

        <div className="ielts-package">
          <div className="ielts-package-heading">
            <span className="ielts-section-label">{isBangla ? 'আপনি যা পাবেন' : 'WHAT YOU RECEIVE'}</span>
            <h3>{isBangla ? 'তিন মাসে যেসব সহায়তা পাবেন' : 'What your three-month programme includes'}</h3>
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
                <strong>{tx(item)}</strong>
              </div>
            ))}
          </div>
          <div className="ielts-fee-card">
            <span>{isBangla ? 'প্রোগ্রাম ফি' : 'PROGRAMME FEE'}</span>
            <strong>{isBangla ? `মাত্র ${formatBdt(1500, language)}` : `Approximately ${formatBdt(1500, language)}`}</strong>
            <small>{isBangla ? 'সম্পূর্ণ ৯০ দিনের প্যাকেজ' : 'Complete 90-day package; converted at approximately BDT 110 per USD'}</small>
          </div>
        </div>

        <aside className="ielts-important">
          <Sparkles size={18} />
          <div>
            <strong>{isBangla ? 'সেবার গুরুত্বপূর্ণ তথ্য' : 'Important Service Information'}</strong>
            <p>
              {isBangla
                ? 'URAAN IELTS মেন্টরশিপ একটি নির্দেশনাভিত্তিক প্রস্তুতি সহায়তা প্রোগ্রাম; এটি পূর্ণাঙ্গ IELTS কোচিং কোর্স নয়। Listening, Reading ও Writing-এর জন্য বই, অনলাইন রিসোর্স ও অনুশীলনের নির্দেশনা দেওয়া হবে, তবে নিয়মিত ক্লাস বা পূর্ণাঙ্গ পাঠদান অন্তর্ভুক্ত নয়। Speaking মডিউলে নির্ধারিত সময়ে সরাসরি অনুশীলন পার্টনার ও প্রতিক্রিয়া থাকবে। IELTS পরীক্ষার ফি, বই কেনা ও অন্যান্য তৃতীয় পক্ষের খরচ অন্তর্ভুক্ত নয়। কোনো নির্দিষ্ট ব্যান্ড স্কোর নিশ্চিত করা হয় না।'
                : 'URAAN IELTS Mentorship is an instruction-based preparation guidance programme, not a full IELTS coaching course. Books, online resources and practice instructions are provided for Listening, Reading and Writing; regular classes or full lessons for these modules are not included. Speaking includes scheduled practice-partner support and feedback. IELTS test fees, books and other third-party charges are not included. No specific band score is guaranteed.'}
            </p>
          </div>
        </aside>

        <footer className="ielts-footer">
          <div>
            <span>{isBangla ? 'আপনার IELTS যাত্রা। আমাদের দিকনির্দেশনা।' : 'YOUR IELTS JOURNEY. OUR GUIDANCE.'}</span>
            <p>{isBangla ? 'IELTS প্রস্তুতির সঠিক দিকনির্দেশনা পেতে আজই URAAN-এর সঙ্গে কথা বলুন।' : 'Talk to URAAN today for guidance on your IELTS preparation.'}</p>
          </div>
          <a
            className="ielts-footer-button"
            href={whatsappUrl}
            target="_blank"
            rel="noreferrer"
          >
            <MessageCircle size={16} /> {isBangla ? 'শুরু করুন' : 'Get started'} <ArrowRight size={15} />
          </a>
        </footer>
        <div className="ielts-bottom-line">
          <span>URAAN · {isBangla ? 'IELTS মেন্টরশিপ' : 'IELTS MENTORSHIP'}</span>
          <span><Clock size={13} /> {isBangla ? '৯০ দিন · ৪ মডিউল · ব্যক্তিগত নির্দেশনা' : '90 DAYS · 4 MODULES · PERSONAL GUIDANCE'}</span>
        </div>
      </div>
    </section>
  )
}

export default IeltsMentorshipSection
