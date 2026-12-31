import {
  ArrowRight,
  Award,
  BookOpen,
  Check,
  Clock,
  Compass,
  CreditCard,
  FileText,
  Globe,
  GraduationCap,
  MessageCircle,
  Plane,
  ShieldCheck,
  Users
} from 'lucide-react'
import { formatBdt, translateText, useLanguage } from '../LanguageContext'
import './MentorshipSection.css'

const mentorshipSteps = [
  {
    title: 'Academic Profile Assessment',
    description: 'Evaluate your SSC, HSC and university results, CGPA, study gap, English proficiency and budget to assess your study-abroad potential.',
    descriptionBn: 'SSC, HSC ও বিশ্ববিদ্যালয়ের ফলাফল, CGPA, স্টাডি গ্যাপ, ইংরেজি দক্ষতা এবং বাজেট দেখে উচ্চশিক্ষার সম্ভাবনা মূল্যায়ন।',
    icon: GraduationCap
  },
  {
    title: 'IELTS Preparation & Test Centre Guidance',
    description: 'Get guidance on where to prepare, which test centre to choose and the band score you should target.',
    descriptionBn: 'কোথায় প্রস্তুতি নেবেন, কোন পরীক্ষা কেন্দ্র বেছে নেবেন এবং কত ব্যান্ড স্কোর লক্ষ্য করবেন—সে বিষয়ে পরামর্শ।',
    icon: BookOpen
  },
  {
    title: 'Country Selection & Research',
    description: 'Research the opportunities, limitations and prospects of up to three countries based on your profile, preferred subject and budget.',
    descriptionBn: 'আপনার প্রোফাইল, পছন্দের বিষয় ও বাজেট অনুযায়ী সর্বোচ্চ ৩টি দেশের সুযোগ, সীমাবদ্ধতা ও সম্ভাবনা নিয়ে গবেষণা।',
    icon: Globe
  },
  {
    title: 'University & Programme Selection',
    description: 'Find suitable universities and programmes, admission requirements, tuition fees, deadlines and official information.',
    descriptionBn: 'উপযুক্ত বিশ্ববিদ্যালয় ও প্রোগ্রাম, ভর্তির শর্ত, টিউশন ফি, আবেদনের শেষ সময় এবং অফিশিয়াল তথ্য।',
    icon: Compass
  },
  {
    title: 'Complete Financial & Budget Planning',
    description: 'Estimate tuition, living costs, accommodation, food, transport, application and visa fees, insurance, financial proof and travel expenses.',
    descriptionBn: 'টিউশন, জীবনযাত্রা, আবাসন, খাবার, যাতায়াত, আবেদন ও ভিসা ফি, বীমা, আর্থিক প্রমাণ এবং ভ্রমণ খরচের হিসাব।',
    icon: CreditCard
  },
  {
    title: 'Scholarship & Funding Guidance',
    description: 'Research government and university scholarships, fully or partially funded opportunities, eligibility and deadlines that match your profile.',
    descriptionBn: 'যোগ্যতা অনুযায়ী সরকারি ও বিশ্ববিদ্যালয় বৃত্তি, সম্পূর্ণ বা আংশিক অর্থায়ন, যোগ্যতা এবং শেষ সময় নিয়ে গবেষণা।',
    icon: Award
  },
  {
    title: 'University Application Mentorship',
    description: 'Get step-by-step instructions for using university and scholarship portals, creating accounts, completing forms, uploading documents and submitting applications.',
    descriptionBn: 'বিশ্ববিদ্যালয় ও বৃত্তির পোর্টাল ব্যবহার, অ্যাকাউন্ট তৈরি, ফর্ম পূরণ, কাগজপত্র আপলোড ও আবেদন জমা দেওয়ার ধাপে ধাপে নির্দেশনা।',
    icon: FileText
  },
  {
    title: 'Admission & University Communication',
    description: 'Understand offer letters, conditional or unconditional admission, tuition deposits, university communication and next steps after enrollment.',
    descriptionBn: 'অফার লেটার, শর্তসাপেক্ষ বা নিঃশর্ত ভর্তি, টিউশন জমা, বিশ্ববিদ্যালয়ের সঙ্গে যোগাযোগ এবং ভর্তি-পরবর্তী করণীয়।',
    icon: MessageCircle
  },
  {
    title: 'Complete Visa Mentorship',
    description: 'Get guidance on visa forms, embassy appointments, documents, sponsorship, bank statements, insurance and interview preparation.',
    descriptionBn: 'ভিসা ফর্ম, দূতাবাসের অ্যাপয়েন্টমেন্ট, কাগজপত্র, স্পনসরশিপ, ব্যাংক স্টেটমেন্ট, বীমা ও সাক্ষাৎকারের প্রস্তুতি।',
    icon: ShieldCheck
  },
  {
    title: 'Pre-Departure & Travel Guidance',
    description: 'Prepare for flight booking, accommodation, university registration, travel and your first steps after arrival.',
    descriptionBn: 'ফ্লাইট বুকিং, আবাসন, বিশ্ববিদ্যালয়ে নিবন্ধন, ভ্রমণ প্রস্তুতি এবং পৌঁছানোর পরের প্রাথমিক করণীয়।',
    icon: Plane
  }
]

const packageBenefits = [
  ['Personal academic profile assessment', 'ব্যক্তিগত একাডেমিক প্রোফাইল মূল্যায়ন'],
  ['A personalized study-abroad roadmap', 'আপনার জন্য ব্যক্তিগত স্টাডি অ্যাব্রড রোডম্যাপ'],
  ['Detailed research on up to three countries', 'সর্বোচ্চ ৩টি দেশের বিস্তারিত গবেষণা'],
  ['Mentorship support via WhatsApp', 'WhatsApp-এর মাধ্যমে মেন্টরশিপ সহায়তা'],
  ['Two online consultation sessions', '২টি অনলাইন পরামর্শ সেশন'],
  ['One or two tailored PDF guides', 'প্রয়োজন অনুযায়ী ১–২টি বিশেষ PDF গাইড'],
  ['Step-by-step guidance from IELTS to visa', 'IELTS থেকে ভিসা পর্যন্ত ধাপে ধাপে নির্দেশনা'],
  ['Up to six months of mentorship support', '৬ মাস পর্যন্ত মেন্টরশিপ সহায়তা']
]

function MentorshipSection({ whatsappUrl }) {
  const language = useLanguage()
  const isBangla = language === 'bn'
  const tx = (text) => translateText(text, language)
  return (
    <section className="mentorship-section" aria-labelledby="mentorship-title">
      <div className="mentorship-shell">
        <div className="mentorship-hero">
          <div className="mentorship-hero-copy">
            <div className="mentorship-kicker">
              <span className="mentorship-kicker-dot" />
              {isBangla ? 'URAAN পরিচিতি · বিদেশে পড়াশোনার রোডম্যাপ' : 'URAAN EXPLAINER · YOUR STUDY ABROAD ROADMAP'}
            </div>
            <h2 id="mentorship-title">
              {isBangla ? 'বিদেশে পড়তে চান?' : 'Want to study abroad?'}
              <br />
              <span>{isBangla ? 'শুরুটা হোক সঠিক পথে।' : 'Start with the right guidance.'}</span>
            </h2>
            <p className="mentorship-hero-description">
              {isBangla
                ? 'IELTS থেকে বিশ্ববিদ্যালয়, বৃত্তি থেকে ভিসা—আপনার পুরো যাত্রায় পরিকল্পিত, ব্যক্তিগত দিকনির্দেশনা। সিদ্ধান্ত ও আবেদন আপনার, পাশে থাকবে URAAN।'
                : 'Get personal, structured guidance throughout your journey—from IELTS and university selection to scholarships and visas. Your decisions and applications stay yours; URAAN is here to guide you.'}
            </p>
            <div className="mentorship-hero-actions">
              <a
                className="mentorship-button mentorship-button-dark"
                href={whatsappUrl}
                target="_blank"
                rel="noreferrer"
              >
                {isBangla ? 'WhatsApp কমিউনিটিতে যুক্ত হন' : 'Join the WhatsApp Community'} <ArrowRight size={17} />
              </a>
              <a className="mentorship-text-link" href="#mentorship-roadmap">
                {isBangla ? '১০টি ধাপ দেখুন' : 'Explore the 10 steps'} <ArrowRight size={16} />
              </a>
            </div>
            <div className="mentorship-hero-note">
              <Users size={16} />
              <span>{isBangla ? 'একজন মেন্টর। আপনার নিজের যাত্রা।' : 'A mentor. Your journey.'}</span>
            </div>
          </div>

          <div className="mentorship-price-card">
            <span className="mentorship-price-eyebrow">{isBangla ? 'একটি সম্পূর্ণ প্যাকেজ' : 'ONE COMPLETE PACKAGE'}</span>
            <span className="mentorship-price-amount">{formatBdt(1000, language)}</span>
            <span className="mentorship-price-caption">{isBangla ? 'এককালীন পেমেন্ট' : 'One-time payment'}</span>
            <div className="mentorship-price-rule" />
            <div className="mentorship-price-facts">
              <div><strong>{isBangla ? '১০' : '10'}</strong><span>{isBangla ? 'টি ধাপ' : 'steps'}</span></div>
              <div><strong>{isBangla ? '৩' : '3'}</strong><span>{isBangla ? 'টি দেশ পর্যন্ত' : 'countries'}</span></div>
              <div><strong>{isBangla ? '৬' : '6'}</strong><span>{isBangla ? 'মাস পর্যন্ত সহায়তা' : 'months of support'}</span></div>
            </div>
            <div className="mentorship-price-stamp" aria-hidden="true">
              {isBangla ? 'আপনার' : 'YOUR'}
              <br />
              {isBangla ? 'যাত্রা' : 'JOURNEY'}
            </div>
          </div>
          <span className="mentorship-hero-index" aria-hidden="true">01 / 10</span>
        </div>

        <div className="mentorship-intro">
          <span className="mentorship-section-label">{tx('THE WHOLE JOURNEY, IN ONE PLACE')}</span>
          <h3>{isBangla ? 'স্বপ্ন একটা। প্রশ্ন অনেক।' : 'One dream. Many questions.'}</h3>
          <p>
            {isBangla
              ? 'কোথায় IELTS করবেন, কোন দেশ বা বিশ্ববিদ্যালয় বেছে নেবেন, কত খরচ হবে, বৃত্তি কীভাবে খুঁজবেন—শুরু থেকে যাত্রার আগ পর্যন্ত প্রতিটি ধাপে পরিষ্কার রোডম্যাপ পান।'
              : 'Not sure where to take IELTS, which country or university to choose, what it will cost, or how to find scholarships? Get a clear roadmap from planning through pre-departure.'}
          </p>
        </div>

        <div id="mentorship-roadmap" className="mentorship-roadmap">
          <div className="mentorship-roadmap-heading">
            <div>
              <span className="mentorship-section-label">{tx('THE ROADMAP')}</span>
              <h3>{isBangla ? 'আপনার যাত্রার ১০টি ধাপ' : '10 steps for your journey'}</h3>
            </div>
            <span className="mentorship-roadmap-aside">{isBangla ? 'গবেষণা → সিদ্ধান্ত → যাত্রা' : 'RESEARCH → DECISION → DEPARTURE'}</span>
          </div>
          <div className="mentorship-step-grid">
            {mentorshipSteps.map(({ title, description, descriptionBn, icon: StepIcon }, index) => (
              <article className="mentorship-step" key={title}>
                <div className="mentorship-step-topline">
                  <span className="mentorship-step-number">{String(index + 1).padStart(2, '0')}</span>
                  <StepIcon size={20} strokeWidth={1.8} aria-hidden="true" />
                </div>
                <h4>{tx(title)}</h4>
                <p>{isBangla ? descriptionBn : description}</p>
              </article>
            ))}
          </div>
        </div>

        <div className="mentorship-package">
          <div className="mentorship-package-heading">
            <span className="mentorship-section-label">{tx('WHAT YOU GET')}</span>
            <h3>{isBangla ? 'এক প্যাকেজে, পুরো পথের সহায়তা।' : 'Guidance for the whole journey, in one package.'}</h3>
            <p>{isBangla ? 'আপনার লক্ষ্য ও প্রোফাইল অনুযায়ী প্রয়োজনীয় গবেষণা, রিসোর্স এবং ব্যক্তিগত দিকনির্দেশনা।' : 'Research, resources and personal guidance tailored to your goals and profile.'}</p>
          </div>
          <div className="mentorship-benefit-grid">
            {packageBenefits.map(([benefitEn, benefitBn]) => (
              <div className="mentorship-benefit" key={benefitEn}>
                <span className="mentorship-benefit-check"><Check size={15} strokeWidth={2.5} /></span>
                <span>{isBangla ? benefitBn : benefitEn}</span>
              </div>
            ))}
          </div>
          <div className="mentorship-package-price">
            <span>{isBangla ? 'সম্পূর্ণ মেন্টরশিপ প্যাকেজ' : 'Complete mentorship package'}</span>
            <strong>{formatBdt(1000, language)}</strong>
            <span>{isBangla ? 'এককালীন পেমেন্ট' : 'One-time payment'}</span>
          </div>
        </div>

        <div className="mentorship-roles">
          <div className="mentorship-roles-heading">
            <span className="mentorship-section-label">{tx('A MENTOR, NOT A SHORTCUT')}</span>
            <h3>{isBangla ? <>পথ দেখাই আমরা।<br />হাঁটবেন আপনি।</> : <>We guide the way.<br />You take the steps.</>}</h3>
            <p>{isBangla ? 'লক্ষ্য শুধু বিদেশে যাওয়ার স্বপ্ন দেখানো নয়—নিজের যাত্রা বুঝে সঠিক সিদ্ধান্ত নিয়ে এগোতে আপনাকে সক্ষম করা।' : 'Our goal is not only to inspire you to study abroad, but to help you understand the process, make informed choices and move forward independently.'}</p>
          </div>
          <div className="mentorship-role-cards">
            <article className="mentorship-role-card mentorship-role-card-uraan">
              <span className="mentorship-role-tag"><Compass size={15} /> {isBangla ? 'URAAN-এর ভূমিকা' : 'URAAN’S ROLE'}</span>
              <h4>{isBangla ? 'গবেষণা, স্বচ্ছতা ও দিকনির্দেশনা।' : 'Research, clarity and guidance.'}</h4>
              <p>{isBangla ? 'আপনার প্রোফাইল অনুযায়ী গবেষণা, সঠিক তথ্য ও রিসোর্স দেব। প্রতিটি ধাপে বুঝিয়ে দেব—কী, কোথায়, কখন এবং কীভাবে করতে হবে।' : 'We research your profile and share reliable information and resources, explaining what to do, where, when and how at each step.'}</p>
            </article>
            <article className="mentorship-role-card mentorship-role-card-student">
              <span className="mentorship-role-tag"><GraduationCap size={16} /> {isBangla ? 'আপনার ভূমিকা' : 'YOUR ROLE'}</span>
              <h4>{isBangla ? 'আপনার আবেদন, আপনার অর্জন।' : 'Your application. Your achievement.'}</h4>
              <p>{isBangla ? 'IELTS, বিশ্ববিদ্যালয়ে আবেদন, বৃত্তি ও ভিসার প্রক্রিয়া আপনি নিজেই সম্পন্ন করবেন। প্রতিটি ধাপে মেন্টর হিসেবে পাশে থাকব।' : 'You complete your IELTS, university and scholarship applications, and visa process yourself. We stay beside you as mentors at every step.'}</p>
            </article>
          </div>
        </div>

        <div className="mentorship-disclaimer">
          <Clock size={18} />
          <p>
            <strong>{isBangla ? 'স্বচ্ছতা জরুরি:' : 'Transparency matters:'}</strong>{' '}
            {isBangla
              ? 'URAAN আপনার হয়ে CV, SOP, Motivation Letter বা অন্য আবেদনপত্র তৈরি করে না। ভর্তি, বৃত্তি ও ভিসার চূড়ান্ত সিদ্ধান্ত সংশ্লিষ্ট কর্তৃপক্ষের।'
              : 'URAAN does not create CVs, SOPs, motivation letters or other application documents on your behalf. Final admission, scholarship and visa decisions are made by the relevant authorities.'}
          </p>
        </div>

        <div className="mentorship-footer">
          <div>
            <span className="mentorship-section-label">{isBangla ? 'আপনার স্বপ্ন। আপনার যাত্রা। আমাদের দিকনির্দেশনা।' : 'YOUR DREAM. YOUR JOURNEY. OUR GUIDANCE.'}</span>
            <p>{isBangla ? 'আপনার স্বপ্নকে পরিকল্পনায় রূপ দিতে শুরু হোক সঠিক দিকনির্দেশনা দিয়ে।' : 'Turn your dream into a plan with the right guidance.'}</p>
          </div>
          <a
            className="mentorship-button mentorship-button-yellow"
            href={whatsappUrl}
            target="_blank"
            rel="noreferrer"
          >
            <MessageCircle size={17} /> {isBangla ? 'URAAN-এর সঙ্গে যুক্ত হন' : 'Get in touch with URAAN'} <ArrowRight size={16} />
          </a>
        </div>
        <div className="mentorship-bottom-line">
          <span>{isBangla ? 'URAAN · সম্পূর্ণ বিদেশে পড়াশোনা মেন্টরশিপ' : 'URAAN · COMPLETE STUDY ABROAD MENTORSHIP'}</span>
          <span><Check size={14} /> {isBangla ? 'আপনার স্বপ্ন, আপনার সিদ্ধান্ত, আপনার যাত্রা' : 'Your dream, your decision, your journey'}</span>
        </div>
      </div>
    </section>
  )
}

export default MentorshipSection
