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
import './MentorshipSection.css'

const mentorshipSteps = [
  {
    title: 'Academic Profile Assessment',
    description: 'SSC, HSC ও University results, CGPA, study gap, English proficiency এবং budget দেখে আপনার উচ্চশিক্ষার সম্ভাবনা মূল্যায়ন।',
    icon: GraduationCap
  },
  {
    title: 'IELTS Preparation & Test Centre Guidance',
    description: 'কোথায় প্রস্তুতি নেবেন, কোন test centre বেছে নেবেন এবং আপনার target band score কত হওয়া দরকার—সে বিষয়ে পরামর্শ।',
    icon: BookOpen
  },
  {
    title: 'Country Selection & Research',
    description: 'আপনার profile, পছন্দের subject ও budget অনুযায়ী সর্বোচ্চ ৩টি দেশের সুযোগ, সীমাবদ্ধতা ও সম্ভাবনা নিয়ে research।',
    icon: Globe
  },
  {
    title: 'University & Programme Selection',
    description: 'উপযুক্ত university ও programme, admission requirements, tuition fee, application deadline এবং official information।',
    icon: Compass
  },
  {
    title: 'Complete Financial & Budget Planning',
    description: 'Tuition, living cost, accommodation, food, transport, application ও visa fee, insurance, financial proof এবং travel খরচের হিসাব।',
    icon: CreditCard
  },
  {
    title: 'Scholarship & Funding Guidance',
    description: 'যোগ্যতা অনুযায়ী government ও university scholarship, fully বা partially funded opportunity, eligibility এবং deadline research।',
    icon: Award
  },
  {
    title: 'University Application Mentorship',
    description: 'University ও scholarship portal ব্যবহার, account তৈরি, form পূরণ, document upload এবং application submit করার ধাপে ধাপে নির্দেশনা।',
    icon: FileText
  },
  {
    title: 'Admission & University Communication',
    description: 'Offer letter, conditional বা unconditional admission, tuition deposit, university-র সঙ্গে যোগাযোগ এবং enrollment-পরবর্তী করণীয়।',
    icon: MessageCircle
  },
  {
    title: 'Complete Visa Mentorship',
    description: 'Visa form, embassy appointment, documents, sponsorship ও bank statement, insurance এবং interview preparation।',
    icon: ShieldCheck
  },
  {
    title: 'Pre-Departure & Travel Guidance',
    description: 'Flight booking, accommodation, university registration, travel preparation এবং পৌঁছানোর পরের প্রাথমিক করণীয়।',
    icon: Plane
  }
]

const packageBenefits = [
  'ব্যক্তিগত Academic Profile Assessment',
  'আপনার জন্য Personalized Study Abroad Roadmap',
  'সর্বোচ্চ ৩টি দেশের বিস্তারিত Research',
  'WhatsApp-এর মাধ্যমে Mentorship Support',
  '২টি Online Consultation Session',
  'প্রয়োজন অনুযায়ী ১–২টি বিশেষ PDF Guide',
  'IELTS থেকে Visa পর্যন্ত Step-by-Step Guidance',
  '৬ মাস পর্যন্ত Mentorship Support'
]

function MentorshipSection({ whatsappUrl }) {
  return (
    <section className="mentorship-section" aria-labelledby="mentorship-title">
      <div className="mentorship-shell">
        <div className="mentorship-hero">
          <div className="mentorship-hero-copy">
            <div className="mentorship-kicker">
              <span className="mentorship-kicker-dot" />
              URAAN EXPLAINER · YOUR STUDY ABROAD ROADMAP
            </div>
            <h2 id="mentorship-title">
              বিদেশে পড়তে চান?
              <br />
              <span>শুরুটা হোক সঠিক পথে।</span>
            </h2>
            <p className="mentorship-hero-description">
              IELTS থেকে University, Scholarship থেকে Visa—আপনার পুরো যাত্রায়
              পরিকল্পিত, ব্যক্তিগত দিকনির্দেশনা। সিদ্ধান্ত ও আবেদন আপনার, পাশে
              থাকবে URAAN।
            </p>
            <div className="mentorship-hero-actions">
              <a
                className="mentorship-button mentorship-button-dark"
                href={whatsappUrl}
                target="_blank"
                rel="noreferrer"
              >
                WhatsApp Community-তে যুক্ত হন <ArrowRight size={17} />
              </a>
              <a className="mentorship-text-link" href="#mentorship-roadmap">
                ১০টি ধাপ দেখুন <ArrowRight size={16} />
              </a>
            </div>
            <div className="mentorship-hero-note">
              <Users size={16} />
              <span>একজন mentor. আপনার নিজের journey.</span>
            </div>
          </div>

          <div className="mentorship-price-card">
            <span className="mentorship-price-eyebrow">ONE COMPLETE PACKAGE</span>
            <span className="mentorship-price-amount">৳১,০০০</span>
            <span className="mentorship-price-caption">এককালীন · One-Time Payment</span>
            <div className="mentorship-price-rule" />
            <div className="mentorship-price-facts">
              <div><strong>১০</strong><span>টি ধাপ</span></div>
              <div><strong>৩</strong><span>টি দেশ পর্যন্ত</span></div>
              <div><strong>৬</strong><span>মাস পর্যন্ত support</span></div>
            </div>
            <div className="mentorship-price-stamp" aria-hidden="true">
              আপনার
              <br />
              যাত্রা
            </div>
          </div>
          <span className="mentorship-hero-index" aria-hidden="true">01 / 10</span>
        </div>

        <div className="mentorship-intro">
          <span className="mentorship-section-label">THE WHOLE JOURNEY, IN ONE PLACE</span>
          <h3>স্বপ্ন একটা। প্রশ্ন অনেক।</h3>
          <p>
            কোথায় IELTS করবেন, কোন দেশ বা university বেছে নেবেন, কত খরচ হবে,
            scholarship কীভাবে খুঁজবেন—শুরু থেকে pre-departure পর্যন্ত প্রতিটি
            ধাপে পরিষ্কার roadmap পান।
          </p>
        </div>

        <div id="mentorship-roadmap" className="mentorship-roadmap">
          <div className="mentorship-roadmap-heading">
            <div>
              <span className="mentorship-section-label">THE ROADMAP</span>
              <h3>আপনার যাত্রার ১০টি ধাপ</h3>
            </div>
            <span className="mentorship-roadmap-aside">RESEARCH → DECISION → DEPARTURE</span>
          </div>
          <div className="mentorship-step-grid">
            {mentorshipSteps.map(({ title, description, icon: StepIcon }, index) => (
              <article className="mentorship-step" key={title}>
                <div className="mentorship-step-topline">
                  <span className="mentorship-step-number">{String(index + 1).padStart(2, '0')}</span>
                  <StepIcon size={20} strokeWidth={1.8} aria-hidden="true" />
                </div>
                <h4>{title}</h4>
                <p>{description}</p>
              </article>
            ))}
          </div>
        </div>

        <div className="mentorship-package">
          <div className="mentorship-package-heading">
            <span className="mentorship-section-label">WHAT YOU GET</span>
            <h3>এক প্যাকেজে, পুরো পথের সহায়তা।</h3>
            <p>আপনার লক্ষ্য ও profile অনুযায়ী প্রয়োজনীয় research, resources এবং personal guidance.</p>
          </div>
          <div className="mentorship-benefit-grid">
            {packageBenefits.map((benefit) => (
              <div className="mentorship-benefit" key={benefit}>
                <span className="mentorship-benefit-check"><Check size={15} strokeWidth={2.5} /></span>
                <span>{benefit}</span>
              </div>
            ))}
          </div>
          <div className="mentorship-package-price">
            <span>সম্পূর্ণ Mentorship Package</span>
            <strong>৳১,০০০</strong>
            <span>One-time payment</span>
          </div>
        </div>

        <div className="mentorship-roles">
          <div className="mentorship-roles-heading">
            <span className="mentorship-section-label">A MENTOR, NOT A SHORTCUT</span>
            <h3>পথ দেখাই আমরা।<br />হাঁটবেন আপনি।</h3>
            <p>লক্ষ্য শুধু বিদেশে যাওয়ার স্বপ্ন দেখানো নয়—নিজের journey বুঝে, সঠিক সিদ্ধান্ত নিয়ে এগোতে আপনাকে সক্ষম করা।</p>
          </div>
          <div className="mentorship-role-cards">
            <article className="mentorship-role-card mentorship-role-card-uraan">
              <span className="mentorship-role-tag"><Compass size={15} /> URAAN-এর ভূমিকা</span>
              <h4>Research, clarity & guidance.</h4>
              <p>আপনার profile অনুযায়ী research, সঠিক তথ্য ও resources দেব। প্রতিটি ধাপে বুঝিয়ে দেব—কী, কোথায়, কখন এবং কীভাবে করতে হবে।</p>
            </article>
            <article className="mentorship-role-card mentorship-role-card-student">
              <span className="mentorship-role-tag"><GraduationCap size={16} /> আপনার ভূমিকা</span>
              <h4>আপনার আবেদন, আপনার অর্জন.</h4>
              <p>IELTS, university application, scholarship এবং visa process—আপনি নিজেই সম্পন্ন করবেন। প্রতিটি ধাপে mentor হিসেবে পাশে থাকব।</p>
            </article>
          </div>
        </div>

        <div className="mentorship-disclaimer">
          <Clock size={18} />
          <p>
            <strong>স্বচ্ছতা জরুরি:</strong> URAAN আপনার হয়ে CV, SOP, Motivation
            Letter বা অন্য application document তৈরি করে না। ভর্তি, scholarship
            ও visa-এর চূড়ান্ত সিদ্ধান্ত সংশ্লিষ্ট কর্তৃপক্ষের।
          </p>
        </div>

        <div className="mentorship-footer">
          <div>
            <span className="mentorship-section-label">YOUR DREAM. YOUR JOURNEY. OUR GUIDANCE.</span>
            <p>আপনার স্বপ্নকে পরিকল্পনায় রূপ দিতে, শুরু হোক সঠিক দিকনির্দেশনা দিয়ে।</p>
          </div>
          <a
            className="mentorship-button mentorship-button-yellow"
            href={whatsappUrl}
            target="_blank"
            rel="noreferrer"
          >
            <MessageCircle size={17} /> URAAN-এর সঙ্গে যুক্ত হন <ArrowRight size={16} />
          </a>
        </div>
        <div className="mentorship-bottom-line">
          <span>URAAN · COMPLETE STUDY ABROAD MENTORSHIP</span>
          <span><Check size={14} /> আপনার স্বপ্ন, আপনার সিদ্ধান্ত, আপনার যাত্রা</span>
        </div>
      </div>
    </section>
  )
}

export default MentorshipSection
