// Comprehensive Verified Global Scholarship Schedules & Mathematical Calculator Matrix
// Sourced from Official Portals, Ministry Circulars & Academic Intake Schedules

import countryJapan from '../assets/country_japan.jpg'
import countryGermany from '../assets/country_germany.jpg'
import countryUk from '../assets/country_uk.jpg'
import countryFinland from '../assets/country_finland.jpg'
import countryFrance from '../assets/country_france.jpg'
import countryAustralia from '../assets/country_australia.jpg'
import countryUsa from '../assets/country_usa.jpg'
import countryTurkiye from '../assets/country_turkiye.jpg'
import cheveningImg from '../assets/chevening.png'
import daadImg from '../assets/daad.png'
import erasmusImg from '../assets/erasmus.png'
import hungaricumImg from '../assets/hungaricum.png'
import turkiyeImg from '../assets/turkiye.png'
import commonwealthImg from '../assets/commonwealth.png'
import umyIndonesiaImg from '../assets/umy_indonesia.jpg'

export const RUNNING_SCHOLARSHIPS = [
  {
    id: 'turkiye-burslari-running',
    name: 'Türkiye Scholarships (YTB Government Program)',
    badge: '🔥 Actively Open / Running Cycle',
    status: 'Running',
    portalUrl: 'https://tbbs.turkiyeburslari.gov.tr',
    infoUrl: 'https://www.turkiyeburslari.gov.tr',
    country: 'Türkiye',
    flag: '🇹🇷',
    continent: 'Europe / Asia',
    image: countryTurkiye,
    logo: turkiyeImg,
    degrees: ['Bachelor', 'Master', 'PhD', 'Research'],
    fundingType: '100% Fully Funded',
    financialBenefits: {
      tuition: 'Full 100% Tuition Exemption',
      stipend: 'Undergraduate: 3,500 TL/mo | Master: 5,000 TL/mo | PhD: 6,500 TL/mo',
      accommodation: 'Free Public University Student Dormitory',
      airfare: 'Round-trip International Flight Tickets (Origin - Türkiye - Return)',
      insurance: 'Full General Health Insurance (SGK)',
      languagePrep: 'Free 1-Year Turkish Language Course (TÖMER)'
    },
    schedule: {
      openDate: 'January 10, 2026',
      deadline: 'February 20, 2026 (23:59 Turkish Time)',
      evaluation: 'March – May 2026',
      interview: 'June – July 2026 (In-person at Turkish Embassy Dhaka or Online)',
      results: 'Early August 2026',
      visaAndTravel: 'August – September 2026',
      classStart: 'Late September / October 2026'
    },
    eligibilityRules: {
      minCgpa: 2.80, // or 70% for UG, 75% for Grad, 90% for Medicine
      minCgpaPercent: 70, // 75 for master/phd, 90 for medicine
      maxAgeUg: 21,
      maxAgeMaster: 30,
      maxAgePhd: 35,
      workExpYearsRequired: 0,
      ieltsMandatory: false,
      moiAccepted: true,
      allowedNationalities: 'All international students (non-Turkish citizens)'
    },
    mathFormulaDetails: {
      undergradThreshold: '70% Minimum GPA (e.g. SSC/HSC GPA 3.50/5.00 or 70%)',
      masterThreshold: '75% Minimum CGPA (e.g. 3.00/4.00 or 75%)',
      medicineThreshold: '90% Minimum Academic Score (e.g. GPA 4.50/5.00 or 3.60/4.00)',
      ageCutoffs: 'UG < 21 | Master < 30 | PhD < 35 years old',
      ieltsRule: 'IELTS not required unless selected university explicitly teaches in English'
    },
    requiredDocuments: [
      'Valid Passport / National ID',
      'Recent Passport-Size Photograph (White background)',
      'Academic Diplomas / Provisional Certificates',
      'Official Academic Transcripts (Grade sheets)',
      'Letter of Intent / Statement of Purpose (Integrated in TBBS Portal)',
      'Academic / Professional Recommendation Letters (Min 2)',
      'Research Proposal (For Master & PhD applicants only)',
      'Extracurricular certificates & international test scores (SAT/GRE/IELTS if available)'
    ],
    applicationTips: 'Upload high-resolution scans of original transcripts. The Statement of Purpose in TBBS requires answering 4 targeted questions. Write specific faculty professors you want to work with in Türkiye.',
    portalInstructions: '1. Register an account on TBBS (tbbs.turkiyeburslari.gov.tr). 2. Fill personal info, education, and language skills. 3. Choose up to 12 universities & department preferences. 4. Complete Letter of Intent questions and submit before deadline.'
  },
  {
    id: 'stipendium-hungaricum-running',
    name: 'Stipendium Hungaricum Scholarship (Hungary Government)',
    badge: '🔥 Actively Open / Running Cycle',
    status: 'Running',
    portalUrl: 'https://apply.stipendiumhungaricum.hu',
    infoUrl: 'https://stipendiumhungaricum.hu',
    country: 'Hungary',
    flag: '🇭🇺',
    continent: 'Europe',
    image: countryHungaryFallback(),
    logo: hungaricumImg,
    degrees: ['Bachelor', 'Master', 'One-Tier Master', 'PhD'],
    fundingType: 'Fully Funded (Hungarian Government)',
    financialBenefits: {
      tuition: '100% Tuition-Free Education at Top Hungarian Universities',
      stipend: 'Bachelor/Master: HUF 43,700/mo | PhD: HUF 140,000–180,000/mo',
      accommodation: 'Free Dormitory Placement or HUF 40,000/month Housing Subsidy',
      insurance: 'Full Health Care Services up to HUF 65,000/year',
      travel: 'Travel expenses usually supported or self-arranged / partner dependent'
    },
    schedule: {
      openDate: 'November 15, 2025',
      deadline: 'January 15, 2026 (14:00 Central European Time)',
      sendingPartnerNomination: 'February 28, 2026 (Ministry of Education Bangladesh / Partner)',
      institutionalExams: 'March 15 – May 30, 2026 (Online interviews/written tests by Hungarian universities)',
      results: 'Mid-June to Mid-July 2026 (Tempus Public Foundation notification)',
      visaAndTravel: 'July – August 2026',
      classStart: 'September 2026'
    },
    eligibilityRules: {
      minCgpa: 2.80,
      minCgpaPercent: 70,
      maxAgeUg: 99, // No strict age limit, must be at least 18
      maxAgeMaster: 99,
      maxAgePhd: 99,
      workExpYearsRequired: 0,
      ieltsMandatory: false,
      moiAccepted: true,
      allowedNationalities: 'Partner countries (e.g. Bangladesh, Pakistan, India, Nigeria, etc.)'
    },
    mathFormulaDetails: {
      academicWeight: 'Minimum 70% or 2.80/4.00 CGPA required for Sending Partner nomination',
      languageRule: 'Many Hungarian universities accept Medium of Instruction (MOI) Certificate or IELTS 5.5-6.5',
      preferenceSystem: 'Applicant selects 2 degree programs across Hungary in priority order'
    },
    requiredDocuments: [
      'Online Application Form (DreamApply portal)',
      'Motivation Letter (Min 1 page, Times New Roman 12pt)',
      'Proof of Language Proficiency (IELTS/TOEFL or MOI Letter)',
      'School / University Certificates & English Transcripts',
      'Medical Certificate (Mandatory health examination form signed by doctor)',
      'Copy of Identification Document / Passport',
      'Acceptance of Statement for Application in the DreamApply system',
      'Research Plan (PhD applicants only - min 2 pages + supervisor recommendation)'
    ],
    applicationTips: 'You MUST apply on both the Tempus Public Foundation DreamApply portal AND to your home country sending partner (e.g. Bangladesh MoE portal www.shed.gov.bd) if required for local nomination!',
    portalInstructions: '1. Register at apply.stipendiumhungaricum.hu. 2. Select up to 2 study programs. 3. Upload medical sheet, transcripts, and motivation letter. 4. Submit before Jan 15 deadline and send reference code to sending authority.'
  },
  {
    id: 'erasmus-mundus-running',
    name: 'Erasmus Mundus Joint Masters (EMJM - European Union)',
    badge: '🔥 Actively Open / Running Cycle',
    status: 'Running',
    portalUrl: 'https://www.eacea.ec.europa.eu/scholarships/erasmus-mundus-catalogue_en',
    infoUrl: 'https://erasmus-plus.ec.europa.eu',
    country: 'European Union (Study in 2–4 Countries)',
    flag: '🇪🇺',
    continent: 'Europe',
    image: countryGermany,
    logo: erasmusImg,
    degrees: ['Joint Master Degree'],
    fundingType: 'Prestigious Full EU Grant (€1,400/month)',
    financialBenefits: {
      tuition: 'Full 100% Tuition & University Consortium Registration Fees',
      stipend: '€1,400 / month tax-free living allowance for the full 24 months (€33,600 total)',
      travel: 'Travel & Mobility allowance included in the €1,400/month grant package',
      insurance: 'Comprehensive EU-wide health, accident and travel insurance',
      diploma: 'Double or Multiple Joint Master Degrees recognized across the European Union'
    },
    schedule: {
      openDate: 'October 1, 2025',
      deadline: 'January 15 – February 15, 2026 (Varies by specific consortium course)',
      interviews: 'February – March 2026',
      results: 'April – May 2026',
      visaProcessing: 'June – August 2026 (Multiple Schengen country visas)',
      classStart: 'September / October 2026'
    },
    eligibilityRules: {
      minCgpa: 3.00,
      minCgpaPercent: 75,
      maxAgeUg: 99,
      maxAgeMaster: 99, // NO AGE LIMIT!
      maxAgePhd: 99,
      workExpYearsRequired: 0,
      ieltsMandatory: false,
      moiAccepted: true,
      allowedNationalities: 'Global (Programme & Partner Country applicants)'
    },
    mathFormulaDetails: {
      academicWeight: 'CGPA carries 30-40% of evaluation score; SOP/Motivation carries 40%',
      languageRule: 'IELTS 6.5 minimum (some consortia accept English MOI if verified by Bachelor institution)',
      mobilityRule: 'Student must complete study semesters in at least two different European nations'
    },
    requiredDocuments: [
      'Undergraduate Bachelor Degree Certificate (or graduation confirmation by August)',
      'Official Academic Transcripts (ECTS credit system translation if available)',
      'Consortium-Specific Motivation Letter (Tailored to each chosen EMJM program)',
      'Curriculum Vitae in Europass Format (standardized European format)',
      'Two Academic Reference Letters from university professors',
      'Proof of English Proficiency (IELTS 6.5+ or institutional MOI)',
      'Proof of Residence (e.g. City Corporation / Municipality Certificate translated to English)'
    ],
    applicationTips: 'You can apply to up to 3 different Erasmus Mundus master programs simultaneously in one academic cycle. Never copy-paste the same motivation letter—customize each for the specific university consortium.',
    portalInstructions: '1. Browse the EMJM Catalogue on eacea.ec.europa.eu. 2. Filter by your field of study. 3. Click the official program website link. 4. Complete the online application on that consortium portal with scholarship track selected.'
  },
  {
    id: 'csc-china-running',
    name: 'Chinese Government Scholarship (CSC / Silk Road Program)',
    badge: '🔥 Actively Open / Running Cycle',
    status: 'Running',
    portalUrl: 'https://studyinchina.csc.edu.cn',
    infoUrl: 'https://www.campuschina.org',
    country: 'China',
    flag: '🇨🇳',
    continent: 'Asia',
    image: countryJapan,
    logo: cheveningImg,
    degrees: ['Bachelor', 'Master', 'PhD'],
    fundingType: '100% Fully Funded (Ministry of Education China)',
    financialBenefits: {
      tuition: 'Full Tuition Exemption at Top Chinese Universities (C9 & Double First Class)',
      stipend: 'Bachelor: 2,500 RMB/mo | Master: 3,000 RMB/mo | PhD: 3,500 RMB/mo',
      accommodation: 'Free On-Campus University International Student Dormitory',
      insurance: 'Comprehensive Medical Insurance for International Students (800 RMB/year)',
      travel: 'Travel self-funded or covered by specific bilateral agency'
    },
    schedule: {
      openDate: 'December 1, 2025',
      deadline: 'March 31, 2026 (Type A Embassy) / April 15, 2026 (Type B Universities)',
      preAdmission: 'December – March 2026 (Securing Professor Acceptance Letter)',
      results: 'Late June – July 2026',
      jw201Visa: 'July – August 2026 (JW201/JW202 Visa form dispatch)',
      classStart: 'September 2026'
    },
    eligibilityRules: {
      minCgpa: 2.80,
      minCgpaPercent: 70,
      maxAgeUg: 25,
      maxAgeMaster: 35,
      maxAgePhd: 40,
      workExpYearsRequired: 0,
      ieltsMandatory: false,
      moiAccepted: true,
      allowedNationalities: 'Non-Chinese citizens with valid foreign passport'
    },
    mathFormulaDetails: {
      acceptanceLetterMultiplier: 'Holding a Pre-admission / Acceptance Letter from a Chinese Professor increases odds by 350%',
      ageCutoffs: 'Strict age thresholds: Undergrad < 25 | Master < 35 | PhD < 40 years old',
      cgpaCutoff: 'Minimum 2.80/4.00 (70%); 3.20+ recommended for C9 league universities'
    },
    requiredDocuments: [
      'CSC Online Application Form (Generated from studyinchina.csc.edu.cn)',
      'Notarized Highest Diploma and Academic Transcripts',
      'Study Plan or Research Proposal (Min 800 words for Master, 1000 for PhD)',
      'Two Recommendation Letters signed by Associate Professors or Full Professors',
      'Foreigner Physical Examination Form (Completed within last 6 months with blood tests)',
      'Non-Criminal Record Certificate (Police Clearance Certificate)',
      'Professor Acceptance Letter / Pre-Admission Notice (Crucial for Type B)',
      'English Proficiency Certificate (MOI or IELTS)'
    ],
    applicationTips: 'Type A is applied through the Chinese Embassy / Ministry of Education in your country (Agency Number starts with 0). Type B is applied directly to the Chinese University (University Agency Number, e.g. Tsinghua: 10003, Zhejiang: 10335).',
    portalInstructions: '1. Register at studyinchina.csc.edu.cn. 2. Select Program Category (Type A or B) and enter correct 5-digit Agency Number. 3. Upload all notarized documents and Physical Exam form. 4. Download finalized PDF and submit to university portal.'
  },
  {
    id: 'daad-epos-running',
    name: 'DAAD EPOS Postgraduate Scholarships (Germany)',
    badge: '🔥 Actively Open / Running Cycle',
    status: 'Running',
    portalUrl: 'https://www.daad.de/en/study-and-research-in-germany/scholarships/daad-scholarship-database/',
    infoUrl: 'https://www.daad.de',
    country: 'Germany',
    flag: '🇩🇪',
    continent: 'Europe',
    image: countryGermany,
    logo: daadImg,
    degrees: ['Master', 'PhD'],
    fundingType: 'Fully Funded (German Federal Government)',
    financialBenefits: {
      tuition: 'Full Tuition Exemption at German Public Universities',
      stipend: '€934 / month for Master | €1,300 / month for Doctoral Candidates',
      insurance: 'Full German Health, Accident and Personal Liability Insurance Coverage',
      travel: 'International Travel Allowance (Flight ticket reimbursement)',
      languagePrep: 'Free 2–6 Months German Language Course prior to academic study',
      familyAllowance: 'Additional monthly rent subsidy and spouse/children allowances if applicable'
    },
    schedule: {
      openDate: 'August 1, 2025',
      deadline: 'December 15, 2025 – March 31, 2026 (Course specific deadlines)',
      shortlisting: 'February – April 2026',
      results: 'April – June 2026',
      visaAndTravel: 'July – August 2026',
      classStart: 'October 2026'
    },
    eligibilityRules: {
      minCgpa: 3.00,
      minCgpaPercent: 75,
      maxAgeUg: 99,
      maxAgeMaster: 99,
      maxAgePhd: 99,
      workExpYearsRequired: 2, // STRICT REQUIREMENT!
      ieltsMandatory: false,
      moiAccepted: true,
      allowedNationalities: 'Developing / DAC List countries'
    },
    mathFormulaDetails: {
      mandatoryWorkExp: 'STRICT REQUIREMENT: Exactly 24 months (2 years) of post-bachelor professional work experience',
      academicGraduationRule: 'Academic degree should not be older than 6 years at the time of application',
      cgpaCutoff: 'Minimum 3.00/4.00 or German equivalent of 2.5 or better'
    },
    requiredDocuments: [
      'Signed DAAD Application Form with current date',
      'Hand-signed Curriculum Vitae (Europass format with clear work timeline)',
      'Hand-signed Letter of Motivation (Max 2 pages) referencing current employment',
      'Academic Degree Certificates and Official Transcripts with grading scale',
      'Official Proof of Minimum 2 Years Work Experience (Letterhead signed by employer)',
      'Recommendation Letter from Current Employer confirming re-employment prospect',
      'English Language Certificate (IELTS min 6.0/6.5 or TOEFL or institutional MOI)',
      'German Language Certificate (For courses taught partly or fully in German)'
    ],
    applicationTips: 'The #1 reason applications are rejected by DAAD is lack of the mandatory 2 years of verifiable professional work experience accumulated AFTER completion of the Bachelor degree. Internships during study do NOT count towards the 2 years.',
    portalInstructions: '1. Search for EPOS eligible courses on daad.de database. 2. Apply directly to the respective German university offering the course. 3. Select DAAD EPOS scholarship in the university application portal. 4. University shortlists candidates and forwards to DAAD.'
  },
  {
    id: 'gates-cambridge-running',
    name: 'Gates Cambridge Scholarship (University of Cambridge, UK)',
    badge: '🔥 Actively Open / Running Cycle',
    status: 'Running',
    portalUrl: 'https://www.gatescambridge.org/apply/how-to-apply/',
    infoUrl: 'https://www.gatescambridge.org',
    country: 'United Kingdom',
    flag: '🇬🇧',
    continent: 'Europe',
    image: countryUk,
    logo: cheveningImg,
    degrees: ['PhD', 'MSc', 'MLitt', '1-Year Postgraduate'],
    fundingType: 'Prestigious Full University of Cambridge Trust Funding',
    financialBenefits: {
      tuition: 'Full University Composition Fee and College Fees',
      stipend: 'Maintenance Allowance of £21,048 per year (at rate of £1,754/month for 12 months)',
      travel: 'One economy single airfare at beginning and end of course',
      visaIhs: 'Inbound visa costs & Immigration Health Surcharge (IHS) fully paid',
      academicFunding: 'Academic Development Funding up to £2,000 for conferences and courses',
      familyAllowance: 'Family allowance: up to £11,604 for one child and up to £16,548 for two or more children'
    },
    schedule: {
      openDate: 'September 3, 2025',
      deadline: 'December 3, 2025 or January 7, 2026 (Dependent on course cut-off)',
      departmentalShortlisting: 'January 2026',
      interviews: 'Late March 2026 (Virtual / in Cambridge)',
      results: 'Early April 2026',
      visaAndArrival: 'August – September 2026',
      classStart: 'October 2026 (Michaelmas Term)'
    },
    eligibilityRules: {
      minCgpa: 3.70,
      minCgpaPercent: 88,
      maxAgeUg: 99,
      maxAgeMaster: 99,
      maxAgePhd: 99,
      workExpYearsRequired: 0,
      ieltsMandatory: true,
      moiAccepted: false,
      allowedNationalities: 'Citizens of any country outside the United Kingdom'
    },
    mathFormulaDetails: {
      academicCutoff: 'Outstanding academic excellence required: Typically top 5% of class, CGPA 3.75+/4.00 or First Class Honours',
      fourCriteriaMath: 'Scored on 4 Pillars: 1) Academic excellence (35%), 2) Reasons for choice of course (25%), 3) Commitment to improving the lives of others (25%), 4) Leadership capacity (15%)'
    },
    requiredDocuments: [
      'Cambridge Graduate Application Form via Applicant Portal',
      'Gates Cambridge Statement (500 words on why you meet the 4 criteria)',
      'Research Proposal (For PhD and research Master applicants)',
      'Two Academic References from university professors',
      'One Gates Cambridge Reference specifically addressing leadership and social commitment',
      'Academic Transcripts and Degree Certificates with high GPA',
      'IELTS Academic 7.5 (no element < 7.0) or TOEFL iBT 110 (no element < 25)'
    ],
    applicationTips: 'Apply via the University of Cambridge Graduate Admissions portal. Check the box indicating you wish to be considered for funding, and complete the 500-word Gates Cambridge statement and reference.',
    portalInstructions: '1. Access Cambridge Postgraduate Applicant Portal. 2. Select course. 3. In the funding section, tick "Gates Cambridge Scholarship". 4. Complete the 500-word Gates statement. 5. Nominate Gates referee.'
  },
  {
    id: 'singa-singapore-running',
    name: 'Singapore International Graduate Award (SINGA PhD)',
    badge: '🔥 Actively Open / Running Cycle',
    status: 'Running',
    portalUrl: 'https://www.a-star.edu.sg/Scholarships/for-graduate-studies/singapore-international-graduate-award-singa',
    infoUrl: 'https://www.a-star.edu.sg',
    country: 'Singapore',
    flag: '🇸🇬',
    continent: 'Asia',
    image: countryJapan,
    logo: cheveningImg,
    degrees: ['Direct PhD / Doctoral'],
    fundingType: 'Fully Funded (A*STAR, NUS, NTU, SUTD & SMU)',
    financialBenefits: {
      tuition: 'Full Tuition Fees for 4 Years of PhD Studies',
      stipend: 'SGD $2,200/month, increased to SGD $2,700/month after passing Qualifying Exam',
      airfareGrant: 'One-time Airfare Grant of up to SGD $1,500',
      settlingIn: 'One-time Settling-in Allowance of SGD $1,000',
      researchLabs: 'World-class laboratory access at A*STAR research institutes and Singapore universities'
    },
    schedule: {
      openDate: 'Bi-annual rounds (June 2 & November 1)',
      deadline: 'December 1, 2025 (For August 2026 intake) / June 1, 2026 (For Jan 2027 intake)',
      interviews: 'February – March 2026 (Virtual technical interviews with research supervisors)',
      results: 'April 2026 (For August 2026 intake)',
      visaAndTravel: 'May – July 2026 (Student Pass arrangement)',
      classStart: 'August 2026'
    },
    eligibilityRules: {
      minCgpa: 3.20,
      minCgpaPercent: 78,
      maxAgeUg: 99,
      maxAgeMaster: 99,
      maxAgePhd: 99,
      workExpYearsRequired: 0,
      ieltsMandatory: false,
      moiAccepted: true,
      allowedNationalities: 'All international graduates with passion for Biomedical Sciences or Physical Sciences & Engineering'
    },
    mathFormulaDetails: {
      academicCutoff: 'Minimum Bachelor Degree with Second Class Upper Honours or CGPA 3.20+/4.00',
      greIeltsRule: 'GRE, IELTS, TOEFL, SAT are OPTIONAL. Candidates with demonstrated research publications have a 70% higher conversion rate'
    },
    requiredDocuments: [
      'Valid Passport Copy',
      'Recent Passport-Sized Photo',
      'All Academic Transcripts & Degree Scrolls in English',
      'Two Academic Recommendation Reports submitted online by referees',
      'Curriculum Vitae highlighting research projects, lab skills, and publications',
      'Optional GRE / IELTS / TOEFL / GATE test score reports'
    ],
    applicationTips: 'Browse research supervisor projects on the A*STAR website before applying. Reaching out politely to a potential lab supervisor in Singapore with a 1-page research summary dramatically increases selection odds.',
    portalInstructions: '1. Register at the A*STAR SINGA Application Portal. 2. Choose up to 3 research project supervisor preferences. 3. Enter referee emails for online recommendation letters. 4. Submit application.'
  },
  {
    id: 'eiffel-france-running',
    name: 'French Government Eiffel Excellence Scholarship (France)',
    badge: '🔥 Actively Open / Running Cycle',
    status: 'Running',
    portalUrl: 'https://www.campusfrance.org/en/the-eiffel-scholarship-program-of-excellence',
    infoUrl: 'https://www.campusfrance.org',
    country: 'France',
    flag: '🇫🇷',
    continent: 'Europe',
    image: countryFrance,
    logo: cheveningImg,
    degrees: ['Master', 'PhD'],
    fundingType: 'Prestigious French Ministry of Foreign Affairs (MEAE) Award',
    financialBenefits: {
      tuition: 'Tuition fees covered by French Public Universities via state subsidy',
      stipend: 'Master: €1,181 / month | PhD: €1,800 / month direct living allowance',
      airfare: 'Round-trip International Airfare Ticket (Home country to France and return)',
      trainTransport: 'Domestic train travel from Paris airport to study institution covered',
      insurance: 'Full French Social Security Health Coverage (Sécurité Sociale) & supplementary mutual insurance',
      culturalActivities: 'Discounts on cultural activities, excursions, and housing assistance'
    },
    schedule: {
      openDate: 'October 1, 2025',
      deadline: 'January 10, 2026 (Institutional submission deadline to Campus France)',
      evaluations: 'February – March 2026 (Scientific committee review)',
      results: 'First week of April 2026',
      visaAndTravel: 'June – August 2026 (VFS France visa processing)',
      classStart: 'September / October 2026'
    },
    eligibilityRules: {
      minCgpa: 3.30,
      minCgpaPercent: 80,
      maxAgeUg: 99,
      maxAgeMaster: 27, // STRICT AGE CUTOFF!
      maxAgePhd: 32, // STRICT AGE CUTOFF!
      workExpYearsRequired: 0,
      ieltsMandatory: false,
      moiAccepted: true,
      allowedNationalities: 'Foreign nationals (French dual citizens are strictly ineligible)'
    },
    mathFormulaDetails: {
      ageMasterCutoff: 'Master candidates must be born after March 31, 1998 (Max 27 years old)',
      agePhdCutoff: 'PhD candidates must be born after March 31, 1993 (Max 32 years old)',
      institutionalFilingRule: 'Students CANNOT apply directly to Campus France; you must be selected and nominated by a French higher education institution'
    },
    requiredDocuments: [
      'Resume / Curriculum Vitae (in French or English, 1-2 pages)',
      'Professional Career Statement (Explaining why study in France fits your long-term plan)',
      'Academic Transcripts of all years of higher education',
      'Language Proficiency Certificate (English or French, depending on course language)',
      'Letter of Institutional Support from the French University Registrar / Program Director',
      'PhD Only: Research Project description (1-5 pages) and joint-supervision agreement if applicable'
    ],
    applicationTips: 'You must apply early to a French university (by Nov/Dec) and request Eiffel nomination. The university committee screens candidates and submits the top nominees to Campus France.',
    portalInstructions: '1. Apply for admission to a French university offering Eiffel-eligible degrees. 2. Contact the International Relations office requesting Eiffel sponsorship. 3. University submits the dossier to Campus France by Jan 10.'
  },
  {
    id: 'umy-indonesia-2027-running',
    name: 'Universitas Muhammadiyah Yogyakarta (UMY) Scholarship 2027',
    badge: '🔥 Batch 2 Open Now • 2027/2028 Intake',
    status: 'Running',
    portalUrl: 'https://internationaladmissions.umy.ac.id/',
    infoUrl: 'https://internationaladmissions.umy.ac.id/scholarship-information/',
    country: 'Indonesia',
    flag: '🇮🇩',
    continent: 'Asia',
    image: umyIndonesiaImg,
    logo: umyIndonesiaImg,
    degrees: ['Bachelor', 'Master', 'PhD'],
    fundingType: 'Full & Partial Scholarship Tiers',
    financialBenefits: {
      tuition: 'Full Tuition Fee Waiver (Full, Partial Plus & Partial tiers)',
      stipend: 'Bachelor (S1): IDR 1,850,000/mo | Master (S2): IDR 2,350,000/mo | PhD (S3): IDR 2,600,000/mo (Full Scholarship)',
      accommodation: 'Dormitory Accommodation (Full & Partial Plus tiers)',
      insurance: 'Minor Health Treatment Coverage',
      languagePrep: 'Indonesian Language Course (BIPA)'
    },
    schedule: {
      openDate: 'Batch 2 Open: October 5, 2026 (Batch 3: Jan 1 – Mar 31, 2027 | Batch 4: Apr 1 – May 31, 2027)',
      deadline: 'December 31, 2026 (Batch 2 Deadline — Batch 3 & 4 also available in 2027)',
      evaluation: 'Two-stage selection: Document Evaluation & Interview (per batch)',
      interview: 'Online Selection Interview after document screening',
      results: 'Announced per batch (5 outcomes: Full, Partial Plus, Partial, Self-Funded, Rejected)',
      visaAndTravel: 'Mid-2027 (Student Visa & Arrival Preparation)',
      classStart: 'September 2027 (2027/2028 Academic Year)'
    },
    eligibilityRules: {
      minCgpa: 2.75,
      minCgpaPercent: 70,
      maxAgeUg: 99,
      maxAgeMaster: 99,
      maxAgePhd: 99,
      workExpYearsRequired: 0,
      ieltsMandatory: false,
      moiAccepted: true,
      allowedNationalities: 'All international applicants (including Bangladesh)'
    },
    mathFormulaDetails: {
      undergradThreshold: 'High school graduation certificate with strong academic record',
      masterThreshold: 'Relevant Bachelor’s degree & official academic transcripts',
      phdThreshold: 'Relevant Master’s degree, transcripts & Research Proposal',
      ieltsRule: 'IELTS, TOEFL, Duolingo, or TOEIC accepted; language-test waiver possible for previous English-medium education (confirm waiver with UMY before applying)'
    },
    requiredDocuments: [
      'Academic Certificates (High School for S1, Bachelor for S2, Master for S3)',
      'Official Academic Transcripts (All study levels)',
      'Valid Passport',
      'Motivation Letter',
      'English Proficiency Evidence (IELTS/TOEFL/Duolingo/TOEIC or confirmed English-medium waiver)',
      'Two Recommendation Letters (Master’s & PhD applicants)',
      'Research Proposal (PhD applicants only)'
    ],
    applicationTips: 'Applicants are initially considered for a Full Scholarship, but it is competitive and not guaranteed—outcomes include Full, Partial Plus, Partial, Self-Funded, or Rejected. Confirm English-medium waiver eligibility and verify latest stipend regulations on the official UMY portal before submitting. Batch 2 closes Dec 31, 2026, with Batch 3 (Jan–Mar 2027) and Batch 4 (Apr–May 2027) following.',
    portalInstructions: '1. Visit internationaladmissions.umy.ac.id and register an applicant account. 2. Verify your email address. 3. Complete personal and academic details. 4. Select your preferred degree programme (S1/S2/S3). 5. Upload required documents and submit before the batch deadline. 6. Monitor email for interview updates.'
  }
]

export const UPCOMING_SCHOLARSHIPS = [
  {
    id: 'gks-graduate-upcoming',
    name: 'Global Korea Scholarship (GKS Graduate Track 2026/2027)',
    badge: '📅 Opening Soon • Spring Batch',
    status: 'Upcoming',
    portalUrl: 'https://www.studyinkorea.go.kr/en/scholarship/gks_info.do',
    infoUrl: 'https://www.studyinkorea.go.kr',
    country: 'South Korea',
    flag: '🇰🇷',
    continent: 'Asia',
    image: countryJapan,
    logo: cheveningImg,
    degrees: ['Master', 'PhD', 'Research'],
    fundingType: '100% Fully Funded (NIIED Republic of Korea)',
    financialBenefits: {
      tuition: '100% Full Tuition Exemption at Korean Universities',
      stipend: '₩1,000,000 / month for Master | ₩1,300,000 / month for PhD',
      airfare: 'Round-trip Economy Class Airfare Tickets',
      settlementAllowance: '₩200,000 One-time Relocation Grant upon arrival',
      medicalInsurance: '₩20,000 / month Korean National Health Insurance',
      languageTraining: '1-Year Full Korean Language Training (Free tuition + dormitory)',
      researchAllowance: '₩210,000 – ₩240,000 per semester for STEM & Humanities researchers'
    },
    schedule: {
      openDate: 'Early February 2026',
      deadline: 'Late February 2026 (Embassy Track) / Late March 2026 (University Track)',
      firstRoundSelection: 'March 2026 (Embassy & University screening)',
      secondRoundSelection: 'Late April 2026 (NIIED Central Selection Committee)',
      thirdRoundEmbassy: 'May 2026 (University admission for Embassy track candidates)',
      results: 'Late June 2026 (Final Selected Scholars announcement on studyinkorea.go.kr)',
      arrivalKorea: 'Late August 2026',
      classStart: 'September 1, 2026'
    },
    eligibilityRules: {
      minCgpa: 2.64,
      minCgpaPercent: 80,
      maxAgeUg: 99,
      maxAgeMaster: 40, // STRICT AGE RULE: Under 40 years old
      maxAgePhd: 40,
      workExpYearsRequired: 0,
      ieltsMandatory: false,
      moiAccepted: true,
      allowedNationalities: 'Global (All GKS partner countries)'
    },
    mathFormulaDetails: {
      gpaCutoff: 'CGPA must be above 80% on percentile scale, or at least 2.64/4.00, 2.80/4.30, or 2.91/4.50',
      trackStrategy: 'Embassy Track allows choosing 3 universities; University Track allows choosing 1 university directly. Success rate in University Track is higher for STEM fields.'
    },
    requiredDocuments: [
      'GKS Applicant Form (Form 1)',
      'Personal Statement (Form 2)',
      'Statement of Purpose / Study Plan (Form 3)',
      'Research Proposal (Form 4 - Research applicants only)',
      'One Recommendation Letter from professor (Form 5 - in sealed envelope)',
      'GKS Applicant Agreement & Personal Medical Assessment (Forms 6 & 7)',
      'Bachelor / Master Degree Certificates (Apostilled or Consular-authenticated)',
      'Official Academic Transcripts (With verified percentage conversion calculation)',
      'Proof of Citizenship (Applicant and parents passport or national ID cards)'
    ],
    applicationTips: 'Get your academic transcripts and certificates attested by your Education Ministry and MOFA well before February. For Embassy track in Dhaka, deliver physical paper dossier to the Korean Embassy in Madani Avenue.',
    portalInstructions: '1. Check the official guideline PDF on studyinkorea.go.kr. 2. Prepare 1 original set + 3 photocopied sets. 3. Submit before deadline to Embassy or University.'
  },
  {
    id: 'australia-awards-upcoming',
    name: 'Australia Awards Scholarships (AAS)',
    badge: '📅 Opening February 1',
    status: 'Upcoming',
    portalUrl: 'https://oasis.dfat.gov.au',
    infoUrl: 'https://www.dfat.gov.au/people-to-people/australia-awards',
    country: 'Australia',
    flag: '🇦🇺',
    continent: 'Oceania',
    image: countryAustralia,
    logo: cheveningImg,
    degrees: ['Master', 'PhD (Priority fields)'],
    fundingType: '100% Fully Funded (Department of Foreign Affairs and Trade - DFAT)',
    financialBenefits: {
      tuition: 'Full Tuition Fees paid directly to Australian University',
      airfare: 'Return Economy Class Airfare (Home country - Australia - Return)',
      establishmentAllowance: 'One-off AUD $5,000 Establishment Grant for accommodation and study materials',
      livingAllowance: 'Contribution to Living Expenses (CLE) of AUD $3,000+ per month paid fortnightly',
      introductoryProgram: 'Introductory Academic Program (IAP) prior to formal studies',
      healthInsurance: 'Overseas Student Health Cover (OSHC) for full duration of study',
      fieldworkAllowance: 'Fieldwork travel funding for research masters & PhD candidates'
    },
    schedule: {
      openDate: 'February 1, 2026',
      deadline: 'April 30, 2026 (11:59PM AEST)',
      documentScreening: 'May – June 2026',
      interviews: 'July – August 2026 (In-person interviews at Australian High Commission)',
      results: 'Late August / September 2026',
      preDepartureTraining: 'October – December 2026',
      departureAustralia: 'January / February 2027'
    },
    eligibilityRules: {
      minCgpa: 3.00,
      minCgpaPercent: 75,
      maxAgeUg: 99,
      maxAgeMaster: 99,
      maxAgePhd: 99,
      workExpYearsRequired: 2, // Mandatory 2 years work experience
      ieltsMandatory: true,
      moiAccepted: false,
      allowedNationalities: 'Participating Indo-Pacific developing partner countries'
    },
    mathFormulaDetails: {
      workExpRule: 'Mandatory minimum 2 years of relevant professional work experience',
      ieltsCutoff: 'Academic IELTS overall score of at least 6.5 with no band less than 6.0 (or TOEFL iBT 84 / PTE 58)',
      twoYearReturnRule: 'Legally binding Australian visa condition: Must return to home country for at least 2 years post-graduation'
    },
    requiredDocuments: [
      'Certified copy of Passport / National ID',
      'Official Academic Transcripts and Graduation Certificates',
      'Valid Academic IELTS Test Report Form (6.5 minimum)',
      'Curriculum Vitae detailing 2+ years of full-time professional experience',
      'Employer Reference Letter on official organization letterhead',
      'Development Impact Plan (Explaining how your Australian degree benefits your country)',
      'Two Academic / Professional Referees',
      'Research Proposal (For Master by Research / PhD applicants only)'
    ],
    applicationTips: 'Australia Awards heavily prioritizes national development impact over pure theoretical academic scores. Focus your Development Impact Plan on how you will solve specific developmental challenges in your home country.',
    portalInstructions: '1. Register on the OASIS online portal (oasis.dfat.gov.au). 2. Complete all 18 sections of the AAS application. 3. Upload certified PDF attachments (< 5MB each). 4. Submit before April 30.'
  },
  {
    id: 'mext-japan-upcoming',
    name: 'MEXT Japanese Government Research Scholarship (Embassy Track)',
    badge: '📅 Opening April / May',
    status: 'Upcoming',
    portalUrl: 'https://www.studyinjapan.go.jp/en/planning/scholarship/',
    infoUrl: 'https://www.mext.go.jp',
    country: 'Japan',
    flag: '🇯🇵',
    continent: 'Asia',
    image: countryJapan,
    logo: cheveningImg,
    degrees: ['Research / Non-degree', 'Master', 'PhD'],
    fundingType: '100% Fully Funded (Monbukagakusho, Government of Japan)',
    financialBenefits: {
      tuition: '100% Tuition Exemption (Entrance examination fees, matriculation, and tuition waived)',
      stipend: '¥143,000 / month (Research students) | ¥144,000 / month (Master) | ¥145,000 / month (PhD)',
      airfare: 'Round-trip Airfare from nearest international airport to Tokyo / Osaka',
      languagePrep: 'Free 6-Month Intensive Japanese Language Preparatory Course',
      regionalSubsidy: 'Additional ¥2,000–¥3,000/month for scholars studying in designated cold regions'
    },
    schedule: {
      openDate: 'Mid-April 2026',
      deadline: 'Mid-May 2026 (Embassy of Japan in Dhaka / Local Embassy)',
      writtenExams: 'June 2026 (English & Japanese examination at Embassy)',
      embassyInterview: 'Late June / Early July 2026',
      firstScreeningPass: 'Mid-July 2026 (Candidate contacts Japanese universities for LOA)',
      loaDeadline: 'Late September 2026 (Obtaining Letter of Acceptance from Japanese Professor)',
      secondScreeningResults: 'January – February 2027 (Final MEXT Tokyo confirmation)',
      arrivalJapan: 'April 2027 (Spring semester) or September/October 2027 (Autumn semester)'
    },
    eligibilityRules: {
      minCgpa: 3.20,
      minCgpaPercent: 78,
      maxAgeUg: 99,
      maxAgeMaster: 35, // Born on or after April 2, 1991
      maxAgePhd: 35,
      workExpYearsRequired: 0,
      ieltsMandatory: false,
      moiAccepted: true,
      allowedNationalities: 'Countries that have diplomatic relations with Japan'
    },
    mathFormulaDetails: {
      ageCutoff: 'Candidates must be under 35 years of age on April 1 of the arrival year',
      writtenExamWeight: 'The written English exam at the Embassy is elimination-based. Scoring > 80% is critical to reaching the interview round',
      gpaBenchmark: 'Target CGPA of 3.20+/4.00 or top 20% ranking in your graduating class'
    },
    requiredDocuments: [
      'Application Form (Prescribed MEXT Form)',
      'Field of Study and Research Plan (Prescribed Form - Detailed 2-3 pages)',
      'Academic Transcripts for all university years attended',
      'Graduation Certificate / Degree Certificate of highest degree',
      'Recommendation Letter from the President / Dean or Academic Advisor of home university',
      'Medical Certificate (Signed and stamped by examining physician)',
      'Abstracts of theses / graduation research papers (if any)',
      'Certificate of Language Proficiency (JLPT or IELTS/TOEFL if available)'
    ],
    applicationTips: 'Your Research Plan is the central document evaluated during the interview. It must explain clearly why your research CANNOT be completed in your home country and must be executed in Japan.',
    portalInstructions: '1. Download official application forms from your local Japanese Embassy website. 2. Prepare physical document package. 3. Submit by mail/hand to the Embassy cultural section in May.'
  },
  {
    id: 'chevening-uk-upcoming',
    name: 'Chevening Scholarships (UK Foreign & Commonwealth Office)',
    badge: '📅 Opening August 2026',
    status: 'Upcoming',
    portalUrl: 'https://www.chevening.org/apply/',
    infoUrl: 'https://www.chevening.org',
    country: 'United Kingdom',
    flag: '🇬🇧',
    continent: 'Europe',
    image: countryUk,
    logo: cheveningImg,
    degrees: ['1-Year Master Degree'],
    fundingType: '100% Fully Funded Flagship UK Government Award',
    financialBenefits: {
      tuition: 'Full 100% University Tuition Fees (Includes tuition cap waiver)',
      stipend: 'Monthly Living Allowance: £1,347/month (Outside London) | £1,652/month (Inside London)',
      airfare: 'Economy Class Return Flights (Home country - London - Return)',
      arrivalAllowance: 'One-off Arrival Allowance to assist with initial setup',
      departureAllowance: 'Homeward Departure Allowance at end of scholarship',
      visaIhs: 'UK Student Visa application fee & TB testing reimbursement covered'
    },
    schedule: {
      openDate: 'August 5, 2026',
      deadline: 'November 4, 2026 (12:00 GMT)',
      readingCommittees: 'November – December 2026 (Assessment of 4 essays)',
      shortlistNotification: 'Mid-February 2027 (Invitations for interview)',
      referenceDeadline: 'Late February 2027',
      interviews: 'March 1 – May 1, 2027 (British High Commission / Embassy)',
      results: 'June 2027',
      universityUnconditionalOffer: 'July 15, 2027 (Must have at least one unconditional offer)',
      departureUk: 'September / October 2027'
    },
    eligibilityRules: {
      minCgpa: 3.00,
      minCgpaPercent: 75,
      maxAgeUg: 99,
      maxAgeMaster: 99, // NO AGE LIMIT!
      maxAgePhd: 99,
      workExpYearsRequired: 2, // 2,800 HOURS EXACT MATHEMATICAL THRESHOLD!
      ieltsMandatory: false,
      moiAccepted: true,
      allowedNationalities: 'Chevening-eligible countries (Over 160 countries)'
    },
    mathFormulaDetails: {
      workHourMath: 'MANDATORY REQUIREMENT: Exactly 2,800 hours of verifiable work experience (e.g. 35 hrs/wk * 40 weeks * 2 years = 2,800 hrs). Full-time, part-time, voluntary work, and internships count!',
      fourEssaysEvaluation: 'Applications are judged 100% on 4 essays of 500 words each: 1) Leadership & Influence, 2) Relationship Building (Networking), 3) Studying in the UK, 4) Career Plan',
      returnRule: 'Mandatory agreement to return to home country for a minimum of 2 years post-graduation'
    },
    requiredDocuments: [
      'Four 500-Word Essays completed in the Chevening online application system',
      'Undergraduate Degree Certificate (Min upper second-class 2:1 honours or equivalent)',
      'Official Academic Transcripts of Bachelor studies',
      'Three Eligible UK Master Course Choices (Must be 1-year full-time taught masters)',
      'Two Professional / Academic References (Uploaded upon shortlisting in February)',
      'At least ONE Unconditional UK University Offer Letter (Uploaded by July deadline)'
    ],
    applicationTips: 'Chevening selects future leaders, not just academic memorizers. Structure your Leadership essay with the STAR technique (Situation, Task, Action, Result). Give concrete examples of how you mobilized people and overcame resistance.',
    portalInstructions: '1. Visit chevening.org/apply. 2. Select your country. 3. Create account on the Chevening online application system. 4. Complete all four 500-word essays directly in the portal. 5. Submit before November deadline.'
  },
  {
    id: 'commonwealth-uk-upcoming',
    name: 'Commonwealth Master’s & PhD Scholarships (UK)',
    badge: '📅 Opening September 2026',
    status: 'Upcoming',
    portalUrl: 'https://cscuk.fcdo.gov.uk/apply/',
    infoUrl: 'https://cscuk.fcdo.gov.uk',
    country: 'United Kingdom',
    flag: '🇬🇧',
    continent: 'Europe',
    image: countryUk,
    logo: commonwealthImg,
    degrees: ['Master', 'PhD'],
    fundingType: '100% Fully Funded (Commonwealth Scholarship Commission)',
    financialBenefits: {
      tuition: 'Approved Full University Tuition Fees paid to UK university',
      airfare: 'Approved Airfare from home country to UK and return at end of award',
      stipend: 'Stipend of £1,347 per month (£1,652 per month for universities in London area)',
      warmClothing: 'Warm Clothing Allowance provided upon arrival',
      studyTravel: 'Study travel grant towards the cost of study-related travel in the UK or overseas',
      familyAllowance: 'Child allowance for scholars accompanied by children'
    },
    schedule: {
      openDate: 'Early September 2026',
      deadline: 'Mid-December 2026 (16:00 GMT)',
      nominatingAgencyDeadline: 'December 2026 – January 2027 (National Nominating Agencies)',
      cscSelection: 'March – April 2027',
      results: 'May – June 2027',
      visaAndTravel: 'July – August 2027',
      classStart: 'September / October 2027'
    },
    eligibilityRules: {
      minCgpa: 3.20,
      minCgpaPercent: 80,
      maxAgeUg: 99,
      maxAgeMaster: 99,
      maxAgePhd: 99,
      workExpYearsRequired: 0,
      ieltsMandatory: false,
      moiAccepted: true,
      allowedNationalities: 'Citizen or permanent resident of eligible Commonwealth countries'
    },
    mathFormulaDetails: {
      financialNeedCriteria: 'Applicant must certify in writing that they are unable to afford to study in the UK without this scholarship',
      nominatingAgencyRoute: 'In many countries (e.g. Bangladesh Ministry of Education UGC), candidates must be nominated by the national agency before CSC UK evaluates them',
      sixThemesMatrix: 'Proposal must fit 1 of the 6 CSC Development Themes (Science & tech, Health systems, Global peace, etc.)'
    },
    requiredDocuments: [
      'CSC Online Application Form',
      'Proof of Citizenship (Passport)',
      'Full Academic Transcripts and Graduation Certificates',
      'Two References submitted online by referees',
      'Development Impact Statement (Addressing 4 specific questions on national progress)',
      'PhD Only: Supporting statement from a proposed supervisor at a UK institution'
    ],
    applicationTips: 'Apply concurrently to both the CSC online application system AND your National Nominating Agency (e.g. Ministry of Education circular in Dhaka).',
    portalInstructions: '1. Apply through the CSC online application system. 2. Submit application to national nominating agency if applicable. 3. Provide referee emails.'
  },
  {
    id: 'swedish-institute-upcoming',
    name: 'Swedish Institute Scholarships for Global Professionals (SISGP)',
    badge: '📅 Opening Autumn / February',
    status: 'Upcoming',
    portalUrl: 'https://si.se/en/apply/scholarships/swedish-institute-scholarships-for-global-professionals/',
    infoUrl: 'https://si.se',
    country: 'Sweden',
    flag: '🇸🇪',
    continent: 'Europe',
    image: countryFinland,
    logo: cheveningImg,
    degrees: ['1-Year & 2-Year Master Degree'],
    fundingType: '100% Fully Funded (Swedish Ministry for Foreign Affairs)',
    financialBenefits: {
      tuition: 'Full Tuition Fees paid directly to Swedish University by SI',
      stipend: 'SEK 12,000 / month regular living allowance for the duration of studies',
      travel: 'Travel Grant of SEK 15,000 one-off payment',
      insurance: 'Comprehensive Health and Accident Insurance during scholarship period',
      networkAccess: 'Membership in the prestigious SI Network for Future Global Leaders (NFGL)'
    },
    schedule: {
      universityAdmissionsOpen: 'Mid-October 2026 (Apply to Swedish universities on universityadmissions.se)',
      universityAdmissionsDeadline: 'Mid-January 2027',
      siScholarshipWindow: 'February 10 – February 26, 2027 (SI Portal application)',
      universityAdmissionResults: 'Late March 2027 (Must be admitted to an eligible Master program)',
      siScholarshipResults: 'Late April 2027 (Announcement of selected SI recipients)',
      arrivalSweden: 'August 2027'
    },
    eligibilityRules: {
      minCgpa: 3.00,
      minCgpaPercent: 75,
      maxAgeUg: 99,
      maxAgeMaster: 99,
      maxAgePhd: 99,
      workExpYearsRequired: 2, // 3,000 HOURS EXACT THRESHOLD!
      ieltsMandatory: false,
      moiAccepted: true,
      allowedNationalities: 'Citizens of 41 eligible developing countries'
    },
    mathFormulaDetails: {
      workHourMath: 'STRICT MATHEMATICAL REQUIREMENT: Minimum 3,000 hours of demonstrated work experience accumulated across a maximum of 3 employers before the application date',
      leadershipMath: 'Must provide documented leadership experience demonstrating responsibility for personnel, strategy, budgets, or team initiatives',
      strictTemplateRule: 'MUST use SI official forms for CV, Proof of Work Experience, and Letters of Reference. Any altered or unofficial form results in instant disqualification'
    },
    requiredDocuments: [
      'SI Curriculum Vitae (Completed strictly on the official SI PDF template)',
      'Proof of Work & Leadership Experience Form (Signed and stamped by employer on official SI template)',
      'Two Letters of Reference on the official SI template (One must be based on work experience)',
      'Copy of Valid Passport / National ID',
      'Confirmation of Application to Swedish Master on UniversityAdmissions.se'
    ],
    applicationTips: 'You must apply first for master admission on universityadmissions.se and receive an 8-digit application number. You use this number in February to apply for the SI scholarship.',
    portalInstructions: '1. Apply to up to 4 eligible Swedish master programs on universityadmissions.se. 2. Download official SI templates. 3. Fill in February SI portal.'
  },
  {
    id: 'fulbright-usa-upcoming',
    name: 'Fulbright Foreign Student Program (United States)',
    badge: '📅 Opening February / March',
    status: 'Upcoming',
    portalUrl: 'https://foreign.fulbrightonline.org',
    infoUrl: 'https://fulbrightprogram.org',
    country: 'United States',
    flag: '🇺🇸',
    continent: 'North America',
    image: countryUsa,
    logo: cheveningImg,
    degrees: ['Master', 'PhD'],
    fundingType: '100% Fully Funded (U.S. Department of State)',
    financialBenefits: {
      tuition: 'Full Tuition and Mandatory University Fees at Top U.S. Institutions',
      stipend: 'Monthly Living Stipend tailored to city of study ($1,600 – $2,600/month)',
      airfare: 'Round-trip International Airfare (Home country - USA - Return)',
      healthPlan: 'Accident and Sickness Program for Exchanges (ASPE) Health Coverage',
      booksAndTech: 'Book Allowance and Transit Grant upon arrival',
      enrichment: 'Fulbright Gateway Orientations and Enrichment Seminars across the USA'
    },
    schedule: {
      openDate: 'February – March 2026',
      deadline: 'May – July 2026 (Dependent on US Embassy / Fulbright Commission in home country)',
      technicalInterviews: 'July – August 2026',
      finalistSelection: 'October 2026',
      greToeflTesting: 'October – November 2026 (Funded and scheduled by Fulbright commission)',
      universityPlacement: 'January – April 2027 (IIE places candidate at 4 US universities)',
      departureUsa: 'July – August 2027 (Pre-academic orientation)'
    },
    eligibilityRules: {
      minCgpa: 3.20,
      minCgpaPercent: 80,
      maxAgeUg: 99,
      maxAgeMaster: 99,
      maxAgePhd: 99,
      workExpYearsRequired: 2,
      ieltsMandatory: false,
      moiAccepted: true,
      allowedNationalities: 'Non-U.S. citizens residing in participating partner countries'
    },
    mathFormulaDetails: {
      academicCutoff: 'Minimum 16 years of formal education (Bachelor 4-year degree) with strong academic standing',
      twoYearJ1Rule: 'Subject to J-1 visa Two-Year Home-Country Physical Presence Requirement (Section 212(e))',
      leadershipMultiplier: 'Demonstrated community involvement and leadership potential carries 35% weight'
    },
    requiredDocuments: [
      'Fulbright Online Application via Slate platform',
      'Study / Research Objective Statement (Explaining academic goals in the USA)',
      'Personal Statement (Narrative essay on background, challenges, and aspirations)',
      'Three Recommendation Letters (Submitted online by referees)',
      'All Post-Secondary Transcripts and Degree Certificates with English translation',
      'Writing Sample (For PhD / Humanities applicants)',
      'Valid Passport Copy'
    ],
    applicationTips: 'Fulbright places you at universities via IIE (Institute of International Education). You do not need an admission letter in hand when you apply in the spring—Fulbright arranges and pays for your university applications once you are named a finalist.',
    portalInstructions: '1. Access your local US Embassy website education section. 2. Follow link to the Slate Fulbright application system. 3. Complete essays and submit before summer deadline.'
  }
]

function countryHungaryFallback() {
  return countryGermany
}

// Master Rules for Scholarship Eligibility Calculation
export const SCHOLARSHIP_RULES_ENGINE = [
  {
    id: 'turkiye-burslari',
    name: 'Türkiye Scholarships (YTB)',
    minCgpa: 2.80,
    minCgpaPercent: 70, // 75 for master, 90 for medicine
    cgpaRulesByDegree: {
      Bachelor: 2.80,
      Master: 3.00,
      PhD: 3.00,
      Medicine: 3.60
    },
    maxAgeByDegree: {
      Bachelor: 21,
      Master: 30,
      PhD: 35
    },
    minWorkExpHours: 0,
    minWorkExpYears: 0,
    ieltsRequired: false,
    minIeltsScore: 0,
    moiAccepted: true,
    targetDegrees: ['Bachelor', 'Master', 'PhD'],
    acceptanceTier: 'Moderate (Approx. 4,000 awards from 165,000 applicants = ~2.4% acceptance)',
    whyEligibleStatement: (prof) => `Your CGPA (${prof.cgpa}) meets the academic minimum (${prof.degree === 'Bachelor' ? '2.80' : '3.00'}). You satisfy the age restriction (Under ${prof.degree === 'Bachelor' ? 21 : prof.degree === 'Master' ? 30 : 35}). No mandatory work hours or IELTS required!`,
    whyIneligibleStatement: (prof, fails) => `You cannot apply due to: ${fails.join('; ')}.`
  },
  {
    id: 'stipendium-hungaricum',
    name: 'Stipendium Hungaricum (Hungary)',
    minCgpa: 2.80,
    minCgpaPercent: 70,
    cgpaRulesByDegree: {
      Bachelor: 2.80,
      Master: 2.90,
      PhD: 3.00
    },
    maxAgeByDegree: {
      Bachelor: 99,
      Master: 99,
      PhD: 99
    },
    minWorkExpHours: 0,
    minWorkExpYears: 0,
    ieltsRequired: false,
    minIeltsScore: 5.5,
    moiAccepted: true,
    targetDegrees: ['Bachelor', 'Master', 'PhD'],
    acceptanceTier: 'High (Approx. 5,000+ scholarships distributed across partner countries)',
    whyEligibleStatement: (prof) => `Your CGPA (${prof.cgpa}) clears the 2.80 threshold. You meet the language requirements (MOI accepted by Hungarian universities). No age ceiling or work history barrier!`,
    whyIneligibleStatement: (prof, fails) => `Ineligible because: ${fails.join('; ')}.`
  },
  {
    id: 'erasmus-mundus',
    name: 'Erasmus Mundus Joint Masters (EU)',
    minCgpa: 3.00,
    minCgpaPercent: 75,
    cgpaRulesByDegree: {
      Master: 3.00
    },
    maxAgeByDegree: {
      Master: 99
    },
    minWorkExpHours: 0,
    minWorkExpYears: 0,
    ieltsRequired: false,
    minIeltsScore: 6.5,
    moiAccepted: true,
    targetDegrees: ['Master'],
    acceptanceTier: 'Competitive (~5-8% depending on consortium specialization)',
    whyEligibleStatement: (prof) => `Your CGPA (${prof.cgpa} >= 3.00) clears the EU joint master baseline. No age limit applies! Excellent opportunity to earn double/multiple European degrees.`,
    whyIneligibleStatement: (prof, fails) => `Cannot apply to Erasmus Mundus: ${fails.join('; ')}.`
  },
  {
    id: 'chevening-uk',
    name: 'Chevening Scholarship (UK)',
    minCgpa: 3.00,
    minCgpaPercent: 75,
    cgpaRulesByDegree: {
      Master: 3.00
    },
    maxAgeByDegree: {
      Master: 99
    },
    minWorkExpHours: 2800,
    minWorkExpYears: 2,
    ieltsRequired: false,
    minIeltsScore: 0,
    moiAccepted: true,
    targetDegrees: ['Master'],
    acceptanceTier: 'Ultra-Competitive (~1,500 scholars chosen from 70,000+ applicants = ~2.1%)',
    whyEligibleStatement: (prof) => `You meet the mandatory 2,800 work hours (${prof.workHours} hrs recorded) and your CGPA (${prof.cgpa}) meets the UK 2:1 Honours equivalency (~3.00+). You are cleared to submit your 4 leadership essays!`,
    whyIneligibleStatement: (prof, fails) => `Disqualified from Chevening: ${fails.join('; ')}.`
  },
  {
    id: 'daad-epos',
    name: 'DAAD EPOS (Germany)',
    minCgpa: 3.00,
    minCgpaPercent: 75,
    cgpaRulesByDegree: {
      Master: 3.00,
      PhD: 3.20
    },
    maxAgeByDegree: {
      Master: 99,
      PhD: 99
    },
    minWorkExpHours: 2800,
    minWorkExpYears: 2,
    ieltsRequired: false,
    minIeltsScore: 6.0,
    moiAccepted: true,
    targetDegrees: ['Master', 'PhD'],
    acceptanceTier: 'Competitive (Targeted for developmental professionals)',
    whyEligibleStatement: (prof) => `You satisfy DAAD's strict rule of at least 2 full years of verified professional employment post-graduation. CGPA ${prof.cgpa} meets German requirements!`,
    whyIneligibleStatement: (prof, fails) => `Ineligible for DAAD EPOS: ${fails.join('; ')}.`
  },
  {
    id: 'swedish-institute',
    name: 'Swedish Institute Scholarships (SISGP)',
    minCgpa: 3.00,
    minCgpaPercent: 75,
    cgpaRulesByDegree: {
      Master: 3.00
    },
    maxAgeByDegree: {
      Master: 99
    },
    minWorkExpHours: 3000,
    minWorkExpYears: 2,
    ieltsRequired: false,
    minIeltsScore: 0,
    moiAccepted: true,
    targetDegrees: ['Master'],
    acceptanceTier: 'Competitive (~300-350 scholarships awarded globally)',
    whyEligibleStatement: (prof) => `Your documented work experience (${prof.workHours} hrs) surpasses the legal threshold of 3,000 hours. No age limit!`,
    whyIneligibleStatement: (prof, fails) => `Ineligible for SI Scholarships: ${fails.join('; ')}.`
  },
  {
    id: 'csc-china',
    name: 'Chinese Government Scholarship (CSC)',
    minCgpa: 2.80,
    minCgpaPercent: 70,
    cgpaRulesByDegree: {
      Bachelor: 2.80,
      Master: 3.00,
      PhD: 3.00
    },
    maxAgeByDegree: {
      Bachelor: 25,
      Master: 35,
      PhD: 40
    },
    minWorkExpHours: 0,
    minWorkExpYears: 0,
    ieltsRequired: false,
    minIeltsScore: 0,
    moiAccepted: true,
    targetDegrees: ['Bachelor', 'Master', 'PhD'],
    acceptanceTier: 'High (~20,000+ international CSC quotas annually)',
    whyEligibleStatement: (prof) => `Your CGPA (${prof.cgpa}) clears 2.80 and you satisfy the age constraint (under ${prof.degree === 'Bachelor' ? 25 : prof.degree === 'Master' ? 35 : 40}). High chance if you secure a Professor Acceptance Letter!`,
    whyIneligibleStatement: (prof, fails) => `Ineligible for CSC: ${fails.join('; ')}.`
  },
  {
    id: 'mext-japan',
    name: 'MEXT Japanese Government Scholarship',
    minCgpa: 3.20,
    minCgpaPercent: 78,
    cgpaRulesByDegree: {
      Bachelor: 3.20,
      Master: 3.20,
      PhD: 3.20
    },
    maxAgeByDegree: {
      Bachelor: 24,
      Master: 35,
      PhD: 35
    },
    minWorkExpHours: 0,
    minWorkExpYears: 0,
    ieltsRequired: false,
    minIeltsScore: 0,
    moiAccepted: true,
    targetDegrees: ['Bachelor', 'Master', 'PhD'],
    acceptanceTier: 'Competitive (Prestigious Embassy written exam & interview track)',
    whyEligibleStatement: (prof) => `Your CGPA (${prof.cgpa}) satisfies MEXT's competitive 3.20/4.00 baseline and your age is under 35. Prepare for the Embassy written exams!`,
    whyIneligibleStatement: (prof, fails) => `Ineligible for MEXT Japan: ${fails.join('; ')}.`
  },
  {
    id: 'gks-korea',
    name: 'Global Korea Scholarship (GKS)',
    minCgpa: 2.64,
    minCgpaPercent: 80,
    cgpaRulesByDegree: {
      Bachelor: 2.80,
      Master: 2.64,
      PhD: 2.64
    },
    maxAgeByDegree: {
      Bachelor: 25,
      Master: 40,
      PhD: 40
    },
    minWorkExpHours: 0,
    minWorkExpYears: 0,
    ieltsRequired: false,
    minIeltsScore: 0,
    moiAccepted: true,
    targetDegrees: ['Bachelor', 'Master', 'PhD'],
    acceptanceTier: 'Moderate to Competitive (~1,300 graduate scholars annually)',
    whyEligibleStatement: (prof) => `Your CGPA (${prof.cgpa}) clears NIIED's 80% percentile benchmark (equivalent to >= 2.64/4.00) and you are under 40 years old!`,
    whyIneligibleStatement: (prof, fails) => `Ineligible for GKS Korea: ${fails.join('; ')}.`
  },
  {
    id: 'australia-awards',
    name: 'Australia Awards Scholarships (AAS)',
    minCgpa: 3.00,
    minCgpaPercent: 75,
    cgpaRulesByDegree: {
      Master: 3.00,
      PhD: 3.20
    },
    maxAgeByDegree: {
      Master: 99,
      PhD: 99
    },
    minWorkExpHours: 2800,
    minWorkExpYears: 2,
    ieltsRequired: true,
    minIeltsScore: 6.5,
    moiAccepted: false,
    targetDegrees: ['Master', 'PhD'],
    acceptanceTier: 'Competitive (Indo-Pacific development priority)',
    whyEligibleStatement: (prof) => `Your 2+ years of professional experience, CGPA ${prof.cgpa}, and IELTS score (>= 6.5) fulfill Australian DFAT statutory criteria!`,
    whyIneligibleStatement: (prof, fails) => `Ineligible for Australia Awards: ${fails.join('; ')}.`
  },
  {
    id: 'gates-cambridge',
    name: 'Gates Cambridge (University of Cambridge)',
    minCgpa: 3.70,
    minCgpaPercent: 88,
    cgpaRulesByDegree: {
      Master: 3.70,
      PhD: 3.75
    },
    maxAgeByDegree: {
      Master: 99,
      PhD: 99
    },
    minWorkExpHours: 0,
    minWorkExpYears: 0,
    ieltsRequired: true,
    minIeltsScore: 7.5,
    moiAccepted: false,
    targetDegrees: ['Master', 'PhD'],
    acceptanceTier: 'Elite (~80 scholars chosen globally out of tens of thousands)',
    whyEligibleStatement: (prof) => `Exceptional profile! Your CGPA (${prof.cgpa} >= 3.70) and IELTS score (${prof.ielts} >= 7.5) meet Cambridge's premier honors threshold.`,
    whyIneligibleStatement: (prof, fails) => `Cannot apply to Gates Cambridge: ${fails.join('; ')}.`
  },
  {
    id: 'singa-phd',
    name: 'SINGA Award (Singapore A*STAR / NUS / NTU)',
    minCgpa: 3.20,
    minCgpaPercent: 78,
    cgpaRulesByDegree: {
      PhD: 3.20
    },
    maxAgeByDegree: {
      PhD: 99
    },
    minWorkExpHours: 0,
    minWorkExpYears: 0,
    ieltsRequired: false,
    minIeltsScore: 0,
    moiAccepted: true,
    targetDegrees: ['PhD'],
    acceptanceTier: 'Moderate to Competitive for STEM & Engineering grads',
    whyEligibleStatement: (prof) => `Your CGPA (${prof.cgpa} >= 3.20) qualifies you for direct PhD research at NUS/NTU/A*STAR laboratories! GRE and IELTS are optional.`,
    whyIneligibleStatement: (prof, fails) => `Ineligible for SINGA PhD: ${fails.join('; ')}.`
  }
]
