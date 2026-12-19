import React, { useState, useEffect, useRef } from 'react';
import { languages, translations } from './translations';

import {
  GraduationCap,
  Globe,
  Award,
  BookOpen,
  Stethoscope,
  Microscope,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Phone,
  Mail,
  MapPin,
  ChevronDown,
  Menu,
  X,
  FileCheck,
  Plane,
  Users,
  Send,
  Clock,
  Languages,
  MessageCircle,
  ClipboardCheck,
  ShieldCheck,
  Cpu,
  Zap,
  Shield,
  Database
} from 'lucide-react';

// Square EduTrust Official Image Logo (Mobile compact + Desktop large)
const EduTrustLogo = ({ light = false }) => (
  <div className="h-10 sm:h-12 w-36 sm:w-56 overflow-hidden flex items-center justify-center select-none shrink-0">
    <img
      src="/logos/square-edutrust.png"
      alt="SQUARE EDUTRUST"
      className={`w-full h-full object-contain scale-[4.2] sm:scale-[4.5] origin-center ${
        light ? 'brightness-0 invert' : ''
      }`}
    />
  </div>
);

export default function App() {
  const [activePage, setActivePage] = useState('home');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [hoveredDestination, setHoveredDestination] = useState(null);
  const [activeStep, setActiveStep] = useState(0);
  const [programFilter, setProgramFilter] = useState('all');
  const [openFaq, setOpenFaq] = useState(0);
  const [selectedProgram, setSelectedProgram] = useState(null);
  const [lang, setLang] = useState('en');
  const [langMenuOpen, setLangMenuOpen] = useState(false);
  const t = translations[lang] || translations.en;
  const currentLangObj = languages.find((l) => l.code === lang) || languages[0];

  // Contact / Free Counselling Form State
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    countryCode: '+880',
    phone: '',
    targetProgram: 'AI, Robotics & Smart Engineering',
    preferredCity: 'Shenzhen / Beijing / Shanghai',
    message: ''
  });
  const [formSubmitted, setFormSubmitted] = useState(false);

  const navigateTo = (page) => {
    setActivePage(page);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  useEffect(() => {
    document.title = 'Square EduTrust | Study in China & Global Academic Pathways';
  }, []);

  // Auto-cycle step indicator every 3 seconds when on Home page
  useEffect(() => {
    if (activePage !== 'home') return;
    const timer = setInterval(() => {
      setActiveStep((prev) => (prev + 1) % 5);
    }, 3000);
    return () => clearInterval(timer);
  }, [activePage]);

  // 4 Top China Cities + 1 "And Many More" card = 5 compact cards in ONE row
  const destinations = [
    {
      id: 'beijing',
      name: 'Beijing',
      tagline: 'Beijing: Academic Capital',
      desc: 'Top-ranked medical, AI, engineering, and Chinese language universities.',
      image: '/images/beijing.jpg'
    },
    {
      id: 'shanghai',
      name: 'Shanghai',
      tagline: 'Shanghai: Global Research Hub',
      desc: 'Modern campuses for MBBS, biotech, finance, and computer science.',
      image: '/images/shanghai.jpg'
    },
    {
      id: 'guangzhou',
      name: 'Guangzhou',
      tagline: 'Guangzhou: Clinical Hub',
      desc: 'Leading medical universities and major teaching hospitals in South China.',
      image: '/images/guangzhou.jpg'
    },
    {
      id: 'shenzhen',
      name: 'Shenzhen',
      tagline: 'Shenzhen: Tech & Innovation',
      desc: 'Global headquarters city for AI, Robotics, MedTech, and language courses.',
      image: '/images/shenzhen.jpg'
    }
  ];

  // Future-demand Medical + Tech + Language courses
  // 8 Curated High-Demand Programs in China (Easy wording for students)
  const programsList = [
    {
      category: 'language',
      code: 'Language',
      badge: 'Most Popular',
      title: 'Chinese Language Program',
      duration: '6 Months or 1 Year',
      intake: 'March / September',
      level: 'Non-Degree / Foundation',
      medium: 'Chinese (Beginner Friendly)',
      image: '/images/program-language.jpg',
      summary: 'Learn to speak, read, and write Mandarin easily. Great first step before starting a degree or getting a scholarship in China.',
      whyStudy: 'Opens doors to scholarships, part-time opportunities, and top Chinese universities.'
    },
    {
      category: 'tech',
      code: 'Trending Tech',
      badge: 'High Demand',
      title: 'AI, Robotics & Automation',
      duration: '4 Years (B.Sc.) / 2–3 Years (M.Sc.)',
      intake: 'September',
      level: 'Bachelor’s & Master’s',
      medium: 'English',
      image: '/images/program-ai.jpg',
      summary: 'Learn how smart machines, robots, and AI apps work. China is a global leader in robotics and smart factories.',
      whyStudy: 'High-salary global careers in tech companies, automation, and AI research.'
    },
    {
      category: 'medical',
      code: 'Medical',
      badge: 'Classic Choice',
      title: 'MBBS (Medicine & Surgery)',
      duration: '5 + 1 Years',
      intake: 'September / March',
      level: 'Bachelor’s',
      medium: 'English',
      image: '/images/program-mbbs.jpg',
      summary: 'Study medicine at WHO-listed universities with real hospital training at affordable tuition fees.',
      whyStudy: 'Internationally recognized degree for students who want to become doctors worldwide.'
    },
    {
      category: 'tech',
      code: 'Future Tech',
      badge: 'Fast Growing',
      title: 'EV & New Energy Engineering',
      duration: '4 Years (B.Sc.) / 2–3 Years (M.Sc.)',
      intake: 'September',
      level: 'Bachelor’s & Master’s',
      medium: 'English',
      image: '/images/program-ev.jpg',
      summary: 'Learn about electric cars, modern batteries, and solar power. A booming field with huge future job demand.',
      whyStudy: 'China leads the world in electric vehicles (EV) and green energy technology.'
    },
    {
      category: 'tech',
      code: 'Future Tech',
      badge: 'Top Salary',
      title: 'Chip Design & Semiconductors',
      duration: '4 Years (B.Sc.) / 2–3 Years (M.Sc.)',
      intake: 'September',
      level: 'Bachelor’s & Master’s',
      medium: 'English',
      image: '/images/program-chip.jpg',
      summary: 'Learn how computer chips and electronic hardware are designed and built for phones, cars, and AI.',
      whyStudy: 'Shortage of skilled engineers worldwide makes this one of the highest-paying fields.'
    },
    {
      category: 'tech',
      code: 'Tech & IT',
      badge: 'Global Demand',
      title: 'Data Science & Cybersecurity',
      duration: '4 Years (B.Sc.) / 2 Years (M.Sc.)',
      intake: 'September / March',
      level: 'Bachelor’s & Master’s',
      medium: 'English',
      image: '/images/program-data.jpg',
      summary: 'Learn to analyze big data, build cloud systems, and protect websites and banks from cyber attacks.',
      whyStudy: 'Easy to work remotely or internationally in almost any industry.'
    },
    {
      category: 'medical',
      code: 'MedTech',
      badge: 'Trending',
      title: 'Biomedical Engineering & Medical AI',
      duration: '4 Years (B.Sc.) / 2–3 Years (M.Sc.)',
      intake: 'September',
      level: 'Bachelor’s & Master’s',
      medium: 'English',
      image: '/images/program-biomed.jpg',
      summary: 'Combine healthcare and technology. Learn to build medical machines, scanning tools, and smart health software.',
      whyStudy: 'Perfect for students who love both medicine and modern technology.'
    },
    {
      category: 'business',
      code: 'Business',
      badge: 'Global Career',
      title: 'International Business & E-Commerce',
      duration: '4 Years (BBA) / 2 Years (MBA)',
      intake: 'September / March',
      level: 'Bachelor’s & Master’s',
      medium: 'English',
      image: '/images/program-business.jpg',
      summary: 'Learn global trade, supply chain, and cross-border online business in the world’s largest manufacturing hub.',
      whyStudy: 'Great for future entrepreneurs, exporters, and international managers.'
    }
  ];

  const filteredPrograms =
    programFilter === 'all'
      ? programsList
      : programsList.filter((item) => item.category === programFilter);

  const admissionSteps = [
    {
      step: '01',
      icon: MessageCircle,
      title: 'Free Counselling',
      desc: 'Discuss your career goal, budget, and preferred city in China with our advisor.'
    },
    {
      step: '02',
      icon: ClipboardCheck,
      title: 'Choose Program & City',
      desc: 'Shortlist the right AI, Engineering, MBBS, or Chinese Language program.'
    },
    {
      step: '03',
      icon: FileCheck,
      title: 'Apply & Get Offer',
      desc: 'Submit your documents to receive your Admission Notice and JW202 form.'
    },
    {
      step: '04',
      icon: ShieldCheck,
      title: 'Visa & Briefing',
      desc: 'Complete your student visa checklist with our step-by-step pre-departure guide.'
    },
    {
      step: '05',
      icon: Plane,
      title: 'Fly & Start Campus Life',
      desc: 'Arrive in China with guidance for airport pickup, hostel check-in, and registration.'
    }
  ];

  const helpCards = [
    {
      icon: Languages,
      title: 'Chinese Language Programs',
      desc: '6-month & 1-year Mandarin courses to pass HSK and prepare for degree study.',
      tag: 'Popular'
    },
    {
      icon: Cpu,
      title: 'AI, Robotics & Automation',
      desc: 'Future-ready degrees in machine learning, smart manufacturing, and robotics.',
      tag: 'High Demand'
    },
    {
      icon: Stethoscope,
      title: 'MBBS & Clinical Medicine',
      desc: 'English-medium MBBS and BDS at WHO-listed universities with hospital training.',
      tag: 'Medical'
    },
    {
      icon: Zap,
      title: 'New Energy & EV Tech',
      desc: 'Learn electric vehicles, battery engineering, and green energy in China.',
      tag: 'Future Career'
    },
    {
      icon: Database,
      title: 'Data Science & Software',
      desc: 'Big data, cloud computing, and AI-driven software engineering degrees.',
      tag: 'Top Tech'
    },
    {
      icon: Shield,
      title: 'Semiconductors & Cyber',
      desc: 'Microelectronics, chip design, and cybersecurity with strong global demand.',
      tag: 'Emerging'
    },
    {
      icon: Award,
      title: 'Scholarships & Fee Waivers',
      desc: 'Step-by-step guidance to apply for merit scholarships and tuition waivers.',
      tag: 'Funding'
    },
    {
      icon: FileCheck,
      title: 'JW202, Visa & Arrival',
      desc: 'Document checking, visa filing, airport pickup, and dormitory setup support.',
      tag: 'Full Support'
    }
  ];

  const faqs = [
    {
      q: 'Can I go to China just for a Chinese Language Program?',
      a: 'Yes! Many students start with a 6-month or 1-year Chinese Language Program. It helps you learn Mandarin quickly, pass HSK exams, and then apply for degree scholarships if you want to continue.'
    },
    {
      q: 'Can I study future-demand tech courses like AI, Robotics, or EV Engineering in English?',
      a: 'Yes. Many top Chinese universities offer English-medium Bachelor’s and Master’s degrees in Artificial Intelligence, Robotics, Data Science, New Energy, and Microelectronics.'
    },
    {
      q: 'Are the partner medical universities recognized internationally?',
      a: 'Yes. We exclusively work with Ministry of Education (MOE) approved and WHO/WDOMS-listed universities so graduates can prepare for licensing exams in their home countries and abroad.'
    },
    {
      q: 'Are scholarships available for international students?',
      a: 'Yes. Based on your academic results, we guide you to apply for university tuition waivers, provincial scholarships, and government scholarship opportunities.'
    },
    {
      q: 'Is the initial counselling really free?',
      a: 'Yes, talking to our advisors for program selection, city guidance, and eligibility checks is completely free.'
    }
  ];

  const officialWebsites = [
    { label: 'www.greatsquaremed.com', url: 'https://www.greatsquaremed.com', current: false },
    { label: 'www.squaremedtech.com', url: 'https://www.squaremedtech.com', current: false },
    { label: 'www.squaremedtrust.com', url: 'https://www.squaremedtrust.com', current: false },
    { label: 'www.squareadvisory.org', url: 'https://www.squareadvisory.org', current: false },
    { label: 'www.jnlsmt.org', url: 'https://www.jnlsmt.org', current: false },
    { label: 'www.squareedutrust.com', url: 'https://www.squareedutrust.com', current: true }
  ];

  const handleFormSubmit = (e) => {
    e.preventDefault();
    setFormSubmitted(true);
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-slate-900 selection:bg-[#1D4ED8] selection:text-white overflow-x-hidden">
      {/* Clean White Top Navbar */}
      <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          <button
            onClick={() => navigateTo('home')}
            className="focus:outline-none cursor-pointer"
          >
            <EduTrustLogo />
          </button>

          {/* 4-Page Navigation Tabs */}
          <nav className="hidden md:flex items-center gap-8 h-full">
            {[
              { id: 'home', label: 'Home' },
              { id: 'programs', label: 'Programs' },
              { id: 'about', label: 'About Us' },
              { id: 'contact', label: 'Contact' }
            ].map((item) => (
              <button
                key={item.id}
                onClick={() => navigateTo(item.id)}
                className={`relative h-full inline-flex items-center text-sm font-semibold transition cursor-pointer focus:outline-none focus-visible:outline-none ${
                  activePage === item.id
                    ? 'text-[#1D4ED8]'
                    : 'text-slate-700 hover:text-[#1D4ED8]'
                }`}
              >
                {item.label}
                {activePage === item.id && (
                  <span className="absolute bottom-0 left-0 right-0 h-[3px] bg-[#1D4ED8] rounded-t-full" />
                )}
              </button>
            ))}
          </nav>

          {/* Right Pill CTA + Language Switcher */}
          <div className="hidden md:flex items-center gap-3">
            {/* Language Dropdown */}
            <div className="relative">
              <button
                type="button"
                onClick={() => setLangMenuOpen(!langMenuOpen)}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-full border border-slate-200 bg-white hover:bg-slate-50 text-xs font-bold text-slate-700 transition cursor-pointer"
              >
                <Globe className="w-3.5 h-3.5 text-[#1D4ED8]" />
                <span>{currentLangObj.label}</span>
                <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
              </button>

              {langMenuOpen && (
                <div className="absolute right-0 mt-2 w-36 bg-white rounded-xl shadow-lg border border-slate-200 py-1.5 z-50">
                  {languages.map((l) => (
                    <button
                      key={l.code}
                      type="button"
                      onClick={() => {
                        setLang(l.code);
                        setLangMenuOpen(false);
                      }}
                      className={`w-full text-left px-3.5 py-2 text-xs font-semibold flex items-center justify-between hover:bg-blue-50 transition cursor-pointer ${
                        lang === l.code ? 'text-[#1D4ED8] bg-blue-50/50' : 'text-slate-700'
                      }`}
                    >
                      <span>{l.name}</span>
                      <span className="text-[10px] text-slate-400 uppercase">{l.code}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>

            <button
              onClick={() => navigateTo('contact')}
              className="bg-[#1D4ED8] hover:bg-[#1E40AF] text-white text-sm font-semibold px-6 py-2.5 rounded-full shadow-xs transition cursor-pointer focus:outline-none"
            >
              {t.nav.cta}
            </button>
          </div>

          {/* Mobile Right: Language Switcher + Menu Toggle */}
          <div className="flex md:hidden items-center gap-2 shrink-0">
            <div className="relative">
              <button
                type="button"
                onClick={() => setLangMenuOpen(!langMenuOpen)}
                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-full border border-slate-200 bg-white text-[11px] font-bold text-slate-700 cursor-pointer"
              >
                <Globe className="w-3.5 h-3.5 text-[#1D4ED8]" />
                <span>{currentLangObj.label}</span>
                <ChevronDown className="w-3 h-3 text-slate-400" />
              </button>

              {langMenuOpen && (
                <div className="absolute right-0 mt-2 w-36 bg-white rounded-xl shadow-lg border border-slate-200 py-1.5 z-50">
                  {languages.map((l) => (
                    <button
                      key={l.code}
                      type="button"
                      onClick={() => {
                        setLang(l.code);
                        setLangMenuOpen(false);
                      }}
                      className={`w-full text-left px-3.5 py-2 text-xs font-semibold flex items-center justify-between hover:bg-blue-50 transition cursor-pointer ${
                        lang === l.code ? 'text-[#1D4ED8] bg-blue-50/50' : 'text-slate-700'
                      }`}
                    >
                      <span>{l.name}</span>
                      <span className="text-[10px] text-slate-400 uppercase">{l.code}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg text-[#0B1F3A] hover:bg-slate-100 focus:outline-none cursor-pointer"
              aria-label="Toggle Menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-white border-b border-slate-200 px-4 pt-3 pb-6 space-y-2">
            {[
              { id: 'home', label: 'Home' },
              { id: 'programs', label: 'Programs' },
              { id: 'about', label: 'About Us' },
              { id: 'contact', label: 'Contact' }
            ].map((item) => (
              <button
                key={item.id}
                onClick={() => navigateTo(item.id)}
                className={`block w-full text-left px-4 py-3 rounded-xl text-sm font-semibold focus:outline-none ${
                  activePage === item.id ? 'bg-blue-50 text-[#1D4ED8]' : 'text-slate-700'
                }`}
              >
                {item.label}
              </button>
            ))}
            <div className="pt-2">
              <button
                onClick={() => navigateTo('contact')}
                className="w-full bg-[#1D4ED8] text-white text-sm font-semibold py-3 rounded-full focus:outline-none"
              >
                Avail FREE Counselling
              </button>
            </div>
          </div>
        )}
      </header>

      {/* ==================== PAGE 1: HOME ==================== */}
      {activePage === 'home' && (
        <main className="flex-grow">
          {/* 1. CLEAN HERO SECTION */}
          <section className="bg-[#F8FAFC] border-b border-slate-100">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-20 lg:py-20">
              <div className="grid lg:grid-cols-12 gap-10 items-center">
                {/* Left Side */}
                <div className="lg:col-span-6 space-y-6">
                  <div className="inline-flex items-center gap-2 text-[10px] sm:text-xs font-bold uppercase tracking-wider text-[#1D4ED8] bg-white px-3 py-1.5 rounded-full shadow-2xs border border-blue-100 whitespace-nowrap">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#1D4ED8] shrink-0" />
                    Square MedTech • Education Wing
                  </div>

                  <h1 className="text-3xl sm:text-5xl lg:text-[52px] font-extrabold text-[#0B1F3A] tracking-tight leading-[1.15]">
                    Study medicine, tech & Chinese language abroad
                  </h1>

                  <p className="text-lg text-slate-600 max-w-lg leading-relaxed">
                    Simple, honest guidance to help you join top universities in China—from language courses and MBBS to AI, Robotics, and Master’s degrees.
                  </p>

                  <div className="flex flex-wrap items-center gap-4 pt-2">
                    <button
                      onClick={() => navigateTo('contact')}
                      className="bg-[#1D4ED8] hover:bg-[#1E40AF] text-white font-semibold px-8 py-4 rounded-full shadow-md shadow-blue-600/15 transition cursor-pointer text-sm sm:text-base"
                    >
                      Avail FREE Counselling
                    </button>
                    <button
                      onClick={() => navigateTo('programs')}
                      className="text-[#0B1F3A] hover:text-[#1D4ED8] font-semibold px-4 py-3 inline-flex items-center gap-1.5 transition cursor-pointer text-sm sm:text-base"
                    >
                      Explore Programs <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                {/* Right Side: Clean Image Frame */}
                <div className="lg:col-span-6">
                  <div className="relative mx-auto max-w-lg lg:max-w-none">
                    <div className="rounded-3xl overflow-hidden shadow-xl border-4 border-white bg-slate-100">
                      <img
                        src="/images/hero-students.jpg"
                        alt="International Students Studying in China"
                        className="w-full h-[360px] sm:h-[430px] object-cover"
                        onError={(e) => {
                          e.currentTarget.style.display = 'none';
                        }}
                      />
                      <div className="w-full h-[360px] sm:h-[430px] bg-gradient-to-br from-blue-50 to-slate-100 flex flex-col items-center justify-center text-slate-500 p-6 text-center">
                        <GraduationCap className="w-12 h-12 text-[#1D4ED8] mb-3 opacity-80" />
                        <div className="text-sm font-bold text-[#0B1F3A]">Add real photo here</div>
                        <div className="text-xs text-slate-500 mt-1">public/images/hero-students.jpg</div>
                      </div>
                    </div>

                    {/* Floating Minimal Badge */}
                    <div className="mt-4 sm:mt-0 sm:absolute sm:-bottom-5 sm:left-8 bg-white rounded-2xl px-4 sm:px-5 py-3.5 shadow-md sm:shadow-lg border border-slate-100 flex items-center gap-3">
                      <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-blue-50 text-[#1D4ED8] flex items-center justify-center shrink-0">
                        <GraduationCap className="w-4 h-4 sm:w-5 sm:h-5" />
                      </div>
                      <div>
                        <div className="text-xs sm:text-sm font-extrabold text-[#0B1F3A]">2026–2027 Intake Open</div>
                        <div className="text-[11px] sm:text-xs text-slate-500">Language • MBBS • AI & Robotics • Master’s</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* 2. FLOATING STATS & QUICK LINKS BAR */}
          <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 -mt-10 relative z-20">
            <div className="bg-white rounded-2xl shadow-xl shadow-slate-900/5 border border-slate-100 overflow-hidden">
              <div className="grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-slate-100 py-7 px-4">
                {[
                  {
                    icon: GraduationCap,
                    stat: 'Verified',
                    label: 'MOE & WHO listed universities'
                  },
                  {
                    icon: Cpu,
                    stat: 'Future Tech',
                    label: 'AI, Robotics, EV & Semiconductors'
                  },
                  {
                    icon: Languages,
                    stat: 'Language',
                    label: '6-month & 1-year Mandarin courses'
                  },
                  {
                    icon: Users,
                    stat: 'FREE',
                    label: '1-on-1 counselling for students'
                  }
                ].map((item, i) => {
                  const Icon = item.icon;
                  return (
                    <div key={i} className="px-5 py-3 text-center flex flex-col items-center">
                      <Icon className="w-7 h-7 text-[#1D4ED8] mb-2.5 stroke-[1.8]" />
                      <div className="text-xl sm:text-2xl font-extrabold text-[#1D4ED8]">{item.stat}</div>
                      <p className="text-xs text-slate-600 mt-1 max-w-[180px] leading-snug">{item.label}</p>
                    </div>
                  );
                })}
              </div>

              <div className="bg-[#EFF6FF] px-6 py-4 flex flex-wrap items-center justify-center gap-6 sm:gap-10 border-t border-blue-100/70">
                {[
                  { label: 'Chinese Language', action: () => navigateTo('programs') },
                  { label: 'AI & Robotics', action: () => navigateTo('programs') },
                  { label: 'MBBS & Dentistry', action: () => navigateTo('programs') },
                  { label: 'EV & Green Energy', action: () => navigateTo('programs') },
                  { label: 'Free Counselling', action: () => navigateTo('contact') }
                ].map((link, idx) => (
                  <button
                    key={idx}
                    onClick={link.action}
                    className="text-xs sm:text-sm font-bold text-[#1D4ED8] hover:text-[#0B1F3A] inline-flex items-center gap-1 transition cursor-pointer"
                  >
                    <span className="underline underline-offset-4 decoration-blue-300">{link.label}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                ))}
              </div>
            </div>
          </section>

          {/* 3. POPULAR STUDY DESTINATIONS (4 Cities + 1 "Many More" = 5 Compact Cards in ONE Row) */}
          <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="mb-8">
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0B1F3A] tracking-tight">
                Popular Study Destinations in China
              </h2>
              <div className="w-12 h-1 bg-[#1D4ED8] rounded-full mt-2.5" />
              <p className="text-sm sm:text-base text-slate-600 mt-2.5">
                Compact overview of top student-friendly cities for language, medicine, and future tech.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
              {destinations.map((dest) => {
                const isHovered = hoveredDestination === dest.id;
                return (
                  <div
                    key={dest.id}
                    onMouseEnter={() => setHoveredDestination(dest.id)}
                    onMouseLeave={() => setHoveredDestination(null)}
                    onClick={() => navigateTo('programs')}
                    className="group relative h-52 sm:h-56 rounded-2xl overflow-hidden shadow-xs border border-slate-200 cursor-pointer bg-slate-100"
                  >
                    <img
                      src={dest.image}
                      alt={dest.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      onError={(e) => {
                        e.currentTarget.style.display = 'none';
                      }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0B1F3A]/85 via-[#0B1F3A]/25 to-transparent" />

                    {/* Default Centered City Name */}
                    <div
                      className={`absolute inset-0 flex flex-col items-center justify-center p-4 text-center transition-opacity duration-300 ${
                        isHovered ? 'opacity-0' : 'opacity-100'
                      }`}
                    >
                      <h3 className="text-xl font-extrabold text-white tracking-wide drop-shadow">
                        {dest.name}
                      </h3>
                      <span className="text-[10px] text-white/75 mt-1">public/images/{dest.id}.jpg</span>
                    </div>

                    {/* Hover White Info Overlay */}
                    <div
                      className={`absolute inset-0 bg-white/95 p-4 flex flex-col justify-between transition-opacity duration-300 border-2 border-[#1D4ED8] rounded-2xl ${
                        isHovered ? 'opacity-100' : 'opacity-0 pointer-events-none'
                      }`}
                    >
                      <div>
                        <h4 className="text-sm font-extrabold text-[#1D4ED8] leading-snug">
                          {dest.tagline}
                        </h4>
                        <p className="text-[11px] text-slate-600 mt-2 leading-relaxed">{dest.desc}</p>
                      </div>
                      <span className="inline-flex items-center gap-1 text-[11px] font-bold text-[#0B1F3A]">
                        View Programs <ArrowRight className="w-3 h-3 text-[#1D4ED8]" />
                      </span>
                    </div>
                  </div>
                );
              })}

              {/* 5th Card in the same row: "Many More..." -> redirects to Free Counselling */}
              <div
                onClick={() => navigateTo('contact')}
                className="group h-52 sm:h-56 rounded-2xl bg-gradient-to-br from-[#0B1F3A] to-[#1D4ED8] p-5 text-white flex flex-col items-center justify-center text-center shadow-xs cursor-pointer hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
              >
                <div className="w-11 h-11 rounded-xl bg-white/15 flex items-center justify-center mb-3 group-hover:scale-110 transition">
                  <Globe className="w-5 h-5 text-white" />
                </div>
                <h3 className="text-lg font-extrabold">Many More</h3>
                <p className="text-[11px] text-blue-100 mt-1 leading-snug">
                  Hangzhou, Wuhan, Nanjing & more cities
                </p>
                <span className="mt-3.5 inline-flex items-center gap-1 bg-white text-[#0B1F3A] text-[11px] font-bold px-3.5 py-1.5 rounded-full group-hover:bg-blue-50 transition">
                  Free Advice <ArrowRight className="w-3 h-3 text-[#1D4ED8]" />
                </span>
              </div>
            </div>
          </section>

          {/* 4. STEP-BY-STEP ADMISSION JOURNEY (Interactive Animated Timeline Effect) */}
          <section className="py-20 bg-[#F8FAFC] border-y border-slate-100">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="mb-12 text-center max-w-2xl mx-auto">
                <span className="text-xs font-bold uppercase tracking-widest text-[#1D4ED8]">
                  SIMPLE PROCESS
                </span>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0B1F3A] mt-2 tracking-tight">
                  Your Step-by-Step Admission Journey
                </h2>
                <p className="text-sm sm:text-base text-slate-600 mt-2">
                  From your first question to arriving at your university in China—in 5 easy steps.
                </p>
              </div>

              {/* Connected Desktop Progress Line */}
              <div className="relative">
                <div className="hidden lg:block absolute top-[26px] left-[8%] right-[8%] h-1 bg-slate-200 rounded-full overflow-hidden z-0">
                  <div
                    className="h-full bg-[#1D4ED8] transition-all duration-500 ease-out rounded-full"
                    style={{ width: `${(activeStep / 4) * 100}%` }}
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5 relative z-10">
                  {admissionSteps.map((item, idx) => {
                    const Icon = item.icon;
                    const isActive = activeStep === idx;
                    const isCompleted = idx < activeStep;
                    return (
                      <div
                        key={item.step}
                        onMouseEnter={() => setActiveStep(idx)}
                        onClick={() => setActiveStep(idx)}
                        className={`rounded-2xl p-6 border transition-all duration-300 cursor-pointer flex flex-col justify-between ${
                          isActive
                            ? 'bg-white border-[#1D4ED8] shadow-xl shadow-blue-900/10 -translate-y-2'
                            : isCompleted
                            ? 'bg-white border-blue-200 shadow-xs'
                            : 'bg-white/90 border-slate-200 hover:border-blue-300 hover:-translate-y-1'
                        }`}
                      >
                        <div>
                          <div className="flex items-center justify-between mb-4">
                            <span
                              className={`text-xs font-extrabold px-2.5 py-1 rounded-full transition-colors ${
                                isActive
                                  ? 'bg-[#1D4ED8] text-white'
                                  : isCompleted
                                  ? 'bg-blue-100 text-[#1D4ED8]'
                                  : 'bg-slate-100 text-slate-600'
                              }`}
                            >
                              Step {item.step}
                            </span>
                            <div
                              className={`w-9 h-9 rounded-xl flex items-center justify-center transition-colors ${
                                isActive
                                  ? 'bg-blue-50 text-[#1D4ED8]'
                                  : isCompleted
                                  ? 'bg-blue-50/60 text-[#1D4ED8]'
                                  : 'bg-slate-50 text-slate-500'
                              }`}
                            >
                              <Icon className="w-4 h-4" />
                            </div>
                          </div>
                          <h3
                            className={`text-base font-bold mb-2 transition-colors ${
                              isActive ? 'text-[#1D4ED8]' : 'text-[#0B1F3A]'
                            }`}
                          >
                            {item.title}
                          </h3>
                          <p className="text-xs text-slate-600 leading-relaxed">{item.desc}</p>
                        </div>

                        {/* Bottom Step Status Dot */}
                        <div className="mt-5 pt-3 border-t border-slate-100 flex items-center justify-between text-[11px] font-semibold">
                          <span className={isActive ? 'text-[#1D4ED8]' : isCompleted ? 'text-blue-500' : 'text-slate-400'}>
                            {isActive ? 'Active Step' : isCompleted ? 'Completed' : 'Next Step'}
                          </span>
                          <span
                            className={`w-2.5 h-2.5 rounded-full transition-all ${
                              isActive
                                ? 'bg-[#1D4ED8] ring-4 ring-blue-100'
                                : isCompleted
                                ? 'bg-blue-400'
                                : 'bg-slate-200'
                            }`}
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </section>

          {/* 5. HOW SQUARE EDUTRUST CAN HELP YOU (4 Cards Per Row + High-Demand Future Tech & Medical) */}
          <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="mb-10">
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0B1F3A] tracking-tight">
                How Square EduTrust can help you
              </h2>
              <div className="w-12 h-1 bg-[#1D4ED8] rounded-full mt-2.5" />
              <p className="text-sm sm:text-base text-slate-600 mt-2.5">
                Explore future-demand global degrees in technology, engineering, medicine, and Chinese language.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {helpCards.map((card, idx) => {
                const Icon = card.icon;
                return (
                  <div
                    key={idx}
                    onClick={() => navigateTo('programs')}
                    className="group bg-white rounded-2xl p-6 border border-slate-200 hover:border-[#1D4ED8] shadow-2xs hover:shadow-md hover:-translate-y-1 transition-all duration-300 cursor-pointer flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center justify-between mb-4">
                        <div className="w-10 h-10 rounded-xl bg-blue-50 text-[#1D4ED8] group-hover:bg-[#1D4ED8] group-hover:text-white flex items-center justify-center transition-colors">
                          <Icon className="w-5 h-5" />
                        </div>
                        <span className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-slate-100 text-slate-600 group-hover:bg-blue-50 group-hover:text-[#1D4ED8] transition-colors">
                          {card.tag}
                        </span>
                      </div>
                      <h3 className="text-base font-bold text-[#0B1F3A] mb-2">{card.title}</h3>
                      <p className="text-xs text-slate-600 leading-relaxed">{card.desc}</p>
                    </div>
                    <div className="pt-5">
                      <span className="text-xs font-bold text-[#1D4ED8] inline-flex items-center gap-1">
                        Explore <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>

          {/* 6. FAQ SECTION ON HOME PAGE */}
          <section className="py-20 bg-[#F8FAFC] border-t border-slate-100">
            <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="text-center mb-10">
                <span className="text-xs font-bold uppercase tracking-widest text-[#1D4ED8]">
                  QUESTIONS & ANSWERS
                </span>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0B1F3A] mt-2">
                  Frequently Asked Questions
                </h2>
              </div>

              <div className="space-y-3">
                {faqs.map((item, idx) => (
                  <div key={idx} className="bg-white rounded-xl border border-slate-200 overflow-hidden">
                    <button
                      onClick={() => setOpenFaq(openFaq === idx ? -1 : idx)}
                      className="w-full px-6 py-4 text-left flex items-center justify-between gap-4 font-bold text-sm sm:text-base text-[#0B1F3A] cursor-pointer focus:outline-none"
                    >
                      <span>{item.q}</span>
                      <ChevronDown
                        className={`w-5 h-5 text-[#1D4ED8] shrink-0 transition-transform ${
                          openFaq === idx ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    {openFaq === idx && (
                      <div className="px-6 pb-5 text-sm text-slate-600 leading-relaxed border-t border-slate-100 pt-3">
                        {item.a}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </section>
        </main>
      )}

      {/* ==================== PAGE 2: PROGRAMS ==================== */}
      {activePage === 'programs' && (
        <main className="flex-grow">
          {/* Header */}
          <section className="bg-[#F4F7FB] border-b border-slate-200/70 py-12 sm:py-14">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <span className="text-xs font-bold tracking-widest uppercase text-[#1D4ED8]">
                TOP PROGRAMS IN CHINA
              </span>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#0B1F3A] mt-2">
                Courses Built for Your Future
              </h1>
              <p className="text-slate-600 text-sm sm:text-base lg:text-lg max-w-2xl mt-3 leading-relaxed">
                We focus on selected, high-demand courses—from Chinese Language and MBBS to trending fields like AI, EV, and Semiconductors.
              </p>
            </div>
          </section>

          {/* Filter & Grid */}
          <section className="py-12 sm:py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-wrap gap-2 mb-8 sm:mb-10">
              {[
                { id: 'all', label: 'All Top Courses (8)' },
                { id: 'tech', label: 'Trending Tech & AI' },
                { id: 'medical', label: 'Medical & MedTech' },
                { id: 'language', label: 'Chinese Language' },
                { id: 'business', label: 'Business & E-Commerce' }
              ].map((f) => (
                <button
                  key={f.id}
                  onClick={() => setProgramFilter(f.id)}
                  className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition cursor-pointer focus:outline-none ${
                    programFilter === f.id
                      ? 'bg-[#1D4ED8] text-white shadow-xs'
                      : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                  }`}
                >
                  {f.label}
                </button>
              ))}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {filteredPrograms.map((prog, idx) => (
                <div
                  key={idx}
                  onClick={() => setSelectedProgram(prog)}
                  className="group bg-white rounded-2xl overflow-hidden border border-slate-200 hover:border-[#1D4ED8] shadow-2xs hover:shadow-lg hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between cursor-pointer"
                >
                  <div>
                    <div className="relative h-44 overflow-hidden bg-slate-100 flex items-center justify-center">
                      <img
                        src={prog.image}
                        alt={prog.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        onError={(e) => {
                          e.currentTarget.style.display = 'none';
                        }}
                      />
                      <span className="absolute top-3 left-3 bg-[#1D4ED8] text-white text-[10px] font-bold uppercase tracking-wide px-2.5 py-1 rounded-full">
                        {prog.code}
                      </span>
                      <span className="absolute top-3 right-3 bg-white/95 text-[#0B1F3A] text-[10px] font-bold px-2.5 py-1 rounded-full shadow-2xs">
                        {prog.badge}
                      </span>
                    </div>

                    <div className="p-5">
                      <div className="text-[11px] font-semibold text-[#1D4ED8] flex items-center gap-1.5 mb-2">
                        <Clock className="w-3.5 h-3.5" /> {prog.duration}
                      </div>
                      <h3 className="text-base font-bold text-[#0B1F3A] mb-2 group-hover:text-[#1D4ED8] transition-colors">
                        {prog.title}
                      </h3>
                      <p className="text-xs text-slate-600 leading-relaxed line-clamp-3">
                        {prog.summary}
                      </p>
                    </div>
                  </div>

                  <div className="px-5 pb-5 pt-2">
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setSelectedProgram(prog);
                      }}
                      className="w-full py-2.5 px-4 rounded-full bg-blue-50 group-hover:bg-[#1D4ED8] text-[#1D4ED8] group-hover:text-white text-xs font-bold transition cursor-pointer inline-flex items-center justify-center gap-1.5"
                    >
                      View Details <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Program Details Pop-up Modal */}
          {selectedProgram && (
            <div
              className="fixed inset-0 z-50 bg-[#0B1F3A]/60 backdrop-blur-xs flex items-center justify-center p-4"
              onClick={() => setSelectedProgram(null)}
            >
              <div
                className="bg-white rounded-3xl max-w-lg w-full overflow-hidden shadow-2xl border border-slate-200"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="relative h-48 bg-slate-100">
                  <img
                    src={selectedProgram.image}
                    alt={selectedProgram.title}
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      e.currentTarget.style.display = 'none';
                    }}
                  />
                  <button
                    onClick={() => setSelectedProgram(null)}
                    className="absolute top-3 right-3 w-9 h-9 rounded-full bg-white/95 text-[#0B1F3A] hover:bg-white flex items-center justify-center shadow-md cursor-pointer"
                    aria-label="Close modal"
                  >
                    <X className="w-5 h-5" />
                  </button>
                  <span className="absolute bottom-3 left-4 bg-[#1D4ED8] text-white text-xs font-bold px-3 py-1 rounded-full">
                    {selectedProgram.code}
                  </span>
                </div>

                <div className="p-6 space-y-4">
                  <h2 className="text-xl sm:text-2xl font-extrabold text-[#0B1F3A]">
                    {selectedProgram.title}
                  </h2>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {selectedProgram.summary}
                  </p>

                  <div className="grid grid-cols-2 gap-3 text-xs">
                    <div className="bg-slate-50 rounded-xl p-3 border border-slate-100">
                      <div className="text-slate-400 font-semibold">Duration</div>
                      <div className="text-[#0B1F3A] font-bold mt-0.5">{selectedProgram.duration}</div>
                    </div>
                    <div className="bg-slate-50 rounded-xl p-3 border border-slate-100">
                      <div className="text-slate-400 font-semibold">Intake</div>
                      <div className="text-[#0B1F3A] font-bold mt-0.5">{selectedProgram.intake}</div>
                    </div>
                    <div className="bg-slate-50 rounded-xl p-3 border border-slate-100">
                      <div className="text-slate-400 font-semibold">Level</div>
                      <div className="text-[#0B1F3A] font-bold mt-0.5">{selectedProgram.level}</div>
                    </div>
                    <div className="bg-slate-50 rounded-xl p-3 border border-slate-100">
                      <div className="text-slate-400 font-semibold">Medium</div>
                      <div className="text-[#0B1F3A] font-bold mt-0.5">{selectedProgram.medium}</div>
                    </div>
                  </div>

                  <div className="bg-blue-50/70 border border-blue-100 rounded-xl p-3.5 text-xs text-slate-700">
                    <strong className="text-[#1D4ED8]">Why choose this? </strong>
                    {selectedProgram.whyStudy}
                  </div>

                  <button
                    onClick={() => {
                      setFormData((prev) => ({
                        ...prev,
                        targetProgram: selectedProgram.title
                      }));
                      setSelectedProgram(null);
                      navigateTo('contact');
                    }}
                    className="w-full bg-[#1D4ED8] hover:bg-[#1E40AF] text-white font-semibold py-3.5 rounded-full transition cursor-pointer inline-flex items-center justify-center gap-2 text-sm"
                  >
                    Ask Fees & Apply Now <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          )}
        </main>
      )}
      {/* ==================== PAGE 3: ABOUT US ==================== */}
      {/* ==================== PAGE 3: ABOUT US ==================== */}
      {activePage === 'about' && (
        <main className="flex-grow bg-[#F4F7FB]">
          {/* 1. Dark Navy Header */}
          <section className="bg-[#0B1F3A] text-white py-14 sm:py-16">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="text-xs font-bold tracking-[0.16em] uppercase text-sky-300">
                ABOUT US • OVERVIEW
              </div>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold mt-3 leading-tight max-w-3xl text-white">
                Trusted Education & Global Study Ecosystem
              </h1>
              <p className="text-slate-100 mt-4 text-sm sm:text-base max-w-2xl leading-relaxed">
                Learn about our parent company SQUARE MEDTECH, its five specialized divisions, and how Square EduTrust helps students study in China with confidence.
              </p>
            </div>
          </section>

          {/* 2. Parent Holding Company Split Section */}
          <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <div className="grid lg:grid-cols-12 gap-6 items-stretch">
              {/* Left Card: Parent Company Logo + 12 Specialties */}
              <div className="lg:col-span-5 bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between gap-4 pb-5 border-b border-slate-200">
                    <div className="flex-1">
                      <img
                        src="/logos/square-medtech.png"
                        alt="SQUARE MEDTECH Logo"
                        className="h-9 sm:h-10 w-auto object-contain"
                      />
                      <div className="text-[11px] font-bold text-[#1D4ED8] mt-2 tracking-wide">
                        SQUARE MEDICAL TECHNOLOGY (SHENZHEN) CO., LTD
                      </div>
                    </div>
                    <span className="shrink-0 text-[10px] font-bold uppercase tracking-wider bg-[#0B1F3A] text-white px-2.5 py-1 rounded-md">
                      Parent Company
                    </span>
                  </div>

                  <div className="mt-5 mb-3 flex items-center gap-2 text-xs font-extrabold text-[#0B1F3A]">
                    <Stethoscope className="w-4 h-4 text-[#1D4ED8]" />
                    <span>Our Doctors, Researchers & Engineers</span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {[
                      'Cardiovascular Medicine',
                      'Ultrasonography & Imaging',
                      'Orthopedic Surgery',
                      'Dentistry & Oral Care',
                      'General Practitioners',
                      'Biomedical Engineers',
                      'Critical Care & Anesthesiology',
                      'Clinical Pathology & Diagnostics',
                      'Clinical Research & Trials',
                      'Regulatory Affairs (QA/RA)',
                      'Surgical Instrumentation',
                      'Medical Data Management'
                    ].map((specialty) => (
                      <div
                        key={specialty}
                        className="flex items-center gap-2 px-3 py-2 rounded-lg bg-slate-50 border border-slate-200 text-xs font-semibold text-slate-900"
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-[#1D4ED8] shrink-0" />
                        <span>{specialty}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Right Card: About Parent Holding Company */}
              <div className="lg:col-span-7 bg-white rounded-3xl p-6 sm:p-10 border border-slate-200 shadow-sm flex flex-col justify-between">
                <div>
                  <span className="text-xs font-extrabold uppercase tracking-widest text-[#1D4ED8]">
                    ABOUT PARENT HOLDING COMPANY
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0B1F3A] mt-2 leading-snug">
                    Founded by Practicing Doctors & Engineers in Shenzhen
                  </h2>
                  <div className="mt-5 space-y-4 text-sm sm:text-base text-slate-800 leading-relaxed">
                    <p>
                      <strong className="text-[#0B1F3A]">SQUARE MEDTECH</strong> is an international healthcare and technology group built by real doctors, researchers, and engineers in China.
                    </p>
                    <p>
                      Our goal is simple: make global medical care, research, technology, and international education easy to access and trustworthy for everyone.
                    </p>
                    <p>
                      To help students, doctors, hospitals, and researchers properly, SQUARE MEDTECH runs five specialized divisions under one strong roof:
                    </p>
                  </div>
                </div>

                <div className="mt-8 pt-5 border-t border-slate-200 flex flex-wrap items-center justify-between gap-4 text-xs sm:text-sm">
                  <span className="font-bold text-slate-900">
                    Headquarters: Bao&apos;an, Shenzhen, China
                  </span>
                  <a
                    href="https://www.squaremedtech.com"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 font-bold text-[#1D4ED8] hover:text-[#0B1F3A] transition"
                  >
                    Visit Website <ArrowUpRight className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </div>
          </section>

          {/* 3. 5 Specialized Subsidiaries Grid (Direct Logos) */}
          <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
            <div className="flex items-center justify-center mb-10">
              <div className="h-px bg-slate-300 flex-1 max-w-[140px]" />
              <span className="mx-4 text-[11px] font-extrabold uppercase tracking-wider text-slate-900 bg-white border border-slate-300 px-4 py-1.5 rounded-full text-center">
                5 Specialized Divisions Under SQUARE MEDTECH
              </span>
              <div className="h-px bg-slate-300 flex-1 max-w-[140px]" />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                {
                  category: 'Patients & Physicians',
                  alt: 'SQUARE MEDTRUST',
                  logo: '/logos/square-medtrust.png',
                  // Already clean, slight boost to match Great Square
                  imgClass: 'h-10 sm:h-11 w-auto max-w-[230px] scale-[1.05]',
                  desc: 'Helps international patients get treatment in China and supports doctors with hands-on hospital training.',
                  domain: 'www.squaremedtrust.com',
                  url: 'https://www.squaremedtrust.com',
                  current: false
                },
                {
                  category: 'R&D & Regulatory CRO',
                  alt: 'SQUARE ADVISORY',
                  logo: '/logos/square-advisory.png',
                  // Heavy transparent padding -> scaled up to match Great Square
                  imgClass: 'h-16 w-auto max-w-[260px] scale-[4.4]',
                  desc: 'Helps medical companies run clinical trials and get international approvals (EU MDR, US FDA, China NMPA).',
                  domain: 'www.squareadvisory.org',
                  url: 'https://www.squareadvisory.org',
                  current: false
                },
                {
                  category: 'Peer-Reviewed Journal',
                  alt: 'JNLSMT JOURNAL',
                  logo: '/logos/jismt.png',
                  // Wide text -> stretched wide to match visual weight
                  imgClass: 'h-11 w-[94%] max-w-[290px] scale-[1.15]',
                  desc: 'Open-access medical and engineering research journal supported by 380+ international researchers.',
                  domain: 'www.jnlsmt.org',
                  url: 'https://www.jnlsmt.org',
                  current: false
                },
                {
                  category: 'Certified Medical Equipment',
                  alt: 'GREAT SQUARE',
                  logo: '/logos/great-square.png',
                  // Reference size
                  imgClass: 'h-9 sm:h-10 w-auto max-w-[230px]',
                  desc: 'Supplies certified hospital, diagnostic, ICU, and lab equipment directly from audited factories in China.',
                  domain: 'www.greatsquaremed.com',
                  url: 'https://www.greatsquaremed.com',
                  current: false
                },
                {
                  category: 'Global Education Wing',
                  alt: 'SQUARE EDUTRUST',
                  logo: '/logos/square-edutrust.png',
                  // Heavy transparent padding -> scaled up to match Great Square
                  imgClass: 'h-16 w-auto max-w-[260px] scale-[4.4]',
                  desc: 'Helps students join Chinese Language, AI, Engineering, MBBS, and Master’s programs with clear guidance.',
                  domain: 'www.squareedutrust.com',
                  url: 'https://www.squareedutrust.com',
                  current: true
                }
              ].map((sub) => (
                <div
                  key={sub.alt}
                  className={`bg-white rounded-2xl p-6 border transition flex flex-col justify-between ${
                    sub.current
                      ? 'border-2 border-[#1D4ED8] shadow-lg shadow-blue-900/10'
                      : 'border-slate-200 hover:border-blue-400 shadow-2xs'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 pb-4 border-b border-slate-200">
                      <span className="text-xs font-extrabold text-[#1D4ED8]">{sub.category}</span>
                      {sub.current && (
                        <span className="inline-flex items-center gap-1 text-[10px] font-bold bg-blue-50 text-[#1D4ED8] border border-blue-200 px-2.5 py-0.5 rounded-full">
                          <CheckCircle2 className="w-3 h-3" /> This Website
                        </span>
                      )}
                    </div>

                    {/* Clean Centered Logo Box (No "Division of" text) */}
                    <div className="my-5 h-16 flex items-center justify-center overflow-hidden">
                      <img
                        src={sub.logo}
                        alt={sub.alt}
                        className={`${sub.imgClass} object-contain mx-auto`}
                      />
                    </div>

                    <p className="text-xs sm:text-sm text-slate-800 leading-relaxed">
                      {sub.desc}
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-slate-200 flex items-center justify-between gap-2 text-xs font-bold">
                    <span className="flex items-center gap-1.5 text-slate-900 truncate">
                      <Globe className="w-3.5 h-3.5 text-[#1D4ED8] shrink-0" />
                      <span className="truncate">{sub.domain}</span>
                    </span>
                    {sub.current ? (
                      <span className="text-[#1D4ED8] shrink-0">Current Website</span>
                    ) : (
                      <a
                        href={sub.url}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 text-[#1D4ED8] hover:text-[#0B1F3A] shrink-0"
                      >
                        Visit Website <ArrowUpRight className="w-3.5 h-3.5" />
                      </a>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* 4. How Square EduTrust Helps Students Succeed */}
          <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
            <div className="bg-white rounded-3xl p-6 sm:p-10 lg:p-12 border border-slate-200 shadow-xs">
              <div className="flex flex-wrap items-center justify-between gap-4 pb-6 mb-8 border-b border-slate-200">
                <div className="flex flex-wrap items-center gap-3">
                  <img
                    src="/logos/square-edutrust.png"
                    alt="SQUARE EDUTRUST"
                    className="h-10 w-auto object-contain"
                  />
                  <span className="text-xs font-bold text-[#1D4ED8] bg-blue-50 border border-blue-200 px-3 py-1 rounded-full">
                    Global Education Division
                  </span>
                </div>
                <span className="text-xs sm:text-sm font-extrabold text-[#0B1F3A]">
                  www.squareedutrust.com
                </span>
              </div>

              <div className="grid lg:grid-cols-12 gap-10 items-start">
                <div className="lg:col-span-7 space-y-5">
                  <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0B1F3A] leading-tight">
                    How Square EduTrust Helps Students Study in China
                  </h2>
                  <p className="text-sm sm:text-base text-slate-800 leading-relaxed">
                    Square EduTrust is the education division of SQUARE MEDTECH. We guide college students and graduates who want to study in China—without confusing terms or hidden steps.
                  </p>
                  <p className="text-sm sm:text-base text-slate-800 leading-relaxed">
                    Whether you want to start with a <strong className="text-[#0B1F3A]">6-month or 1-year Chinese Language Program</strong>, study <strong className="text-[#0B1F3A]">MBBS</strong>, or build a career in trending tech fields like <strong className="text-[#0B1F3A]">AI, Robotics, EV &amp; Green Energy, or Chip Design</strong>, we help you choose the right university and city for your budget.
                  </p>
                  <p className="text-sm sm:text-base text-slate-800 leading-relaxed">
                    From checking your documents and applying for scholarships to visa prep and arriving safely on campus, our team stays with you at every step.
                  </p>

                  <div className="flex flex-wrap items-center gap-3 pt-4">
                    <button
                      onClick={() => navigateTo('programs')}
                      className="bg-[#1D4ED8] hover:bg-[#1E40AF] text-white text-xs sm:text-sm font-semibold px-6 py-3 rounded-xl transition cursor-pointer inline-flex items-center gap-2"
                    >
                      Explore Programs <ArrowRight className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => navigateTo('contact')}
                      className="bg-[#0B1F3A] hover:bg-slate-800 text-white text-xs sm:text-sm font-semibold px-6 py-3 rounded-xl transition cursor-pointer"
                    >
                      Avail FREE Counselling
                    </button>
                  </div>
                </div>

                <div className="lg:col-span-5 space-y-4">
                  {[
                    {
                      icon: ShieldCheck,
                      title: 'Verified Universities Only',
                      desc: 'We guide you to MOE-approved and recognized universities in top Chinese cities.'
                    },
                    {
                      icon: Languages,
                      title: 'Language & Future-Tech Tracks',
                      desc: 'Easy options for Chinese Language, MBBS, AI, Robotics, EV, and Data Science.'
                    },
                    {
                      icon: Award,
                      title: 'Scholarship & Budget Help',
                      desc: 'Honest advice to find tuition waivers and affordable cities that match your budget.'
                    },
                    {
                      icon: Plane,
                      title: 'Visa, Arrival & Campus Care',
                      desc: 'Step-by-step help with your Admission Notice, JW202 form, visa, and settling in.'
                    }
                  ].map((item) => {
                    const Icon = item.icon;
                    return (
                      <div
                        key={item.title}
                        className="flex items-start gap-4 p-4 rounded-2xl bg-slate-50 border border-slate-200"
                      >
                        <div className="w-10 h-10 rounded-xl bg-[#0B1F3A] text-white flex items-center justify-center shrink-0">
                          <Icon className="w-5 h-5" />
                        </div>
                        <div>
                          <h3 className="text-sm font-extrabold text-[#0B1F3A]">{item.title}</h3>
                          <p className="text-xs text-slate-800 mt-1 leading-relaxed">{item.desc}</p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </section>
        </main>
      )}
      {/* ==================== PAGE 4: CONTACT / FREE COUNSELLING ==================== */}
      {activePage === 'contact' && (
        <main className="flex-grow">
          <section className="bg-[#0B1F3A] text-white py-14">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <span className="text-xs font-bold tracking-widest uppercase text-blue-400">
                FREE STUDENT COUNSELLING
              </span>
              <h1 className="text-3xl sm:text-4xl font-extrabold mt-2">
                Talk to Our Academic Advisor
              </h1>
              <p className="text-slate-300 mt-2 max-w-xl text-sm sm:text-base">
                Fill out this quick form and we will help you choose the right program, city, and scholarship options.
              </p>
            </div>
          </section>

          <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-12 gap-10">
              {/* Left Form */}
              <div className="lg:col-span-7 bg-white rounded-2xl p-8 border border-slate-200 shadow-xs">
                {formSubmitted ? (
                  <div className="py-12 text-center space-y-4">
                    <div className="w-16 h-16 rounded-full bg-blue-50 text-[#1D4ED8] flex items-center justify-center mx-auto">
                      <CheckCircle2 className="w-9 h-9" />
                    </div>
                    <h3 className="text-2xl font-bold text-[#0B1F3A]">Request Received!</h3>
                    <p className="text-sm text-slate-600 max-w-md mx-auto">
                      Thank you, <strong>{formData.fullName}</strong>. Our advisor will reach out to you on WhatsApp or Email soon.
                    </p>
                    <button
                      onClick={() => setFormSubmitted(false)}
                      className="mt-2 px-6 py-2.5 rounded-full bg-[#1D4ED8] text-white text-sm font-semibold cursor-pointer"
                    >
                      Send Another Request
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleFormSubmit} className="space-y-5">
                    <div className="grid sm:grid-cols-2 gap-5">
                      <div>
                        <label className="block text-xs font-bold uppercase text-slate-700 mb-2">
                          Full Name *
                        </label>
                        <input
                          type="text"
                          required
                          placeholder="Your full name"
                          value={formData.fullName}
                          onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                          className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-sm focus:outline-none focus:border-[#1D4ED8]"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-bold uppercase text-slate-700 mb-2">
                          Email Address *
                        </label>
                        <input
                          type="email"
                          required
                          placeholder="student@email.com"
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-sm focus:outline-none focus:border-[#1D4ED8]"
                        />
                      </div>
                    </div>

                    <div className="grid sm:grid-cols-2 gap-5">
                      <div>
                        <label className="block text-xs font-bold uppercase text-slate-700 mb-2">
                          Phone Number *
                        </label>
                        <div className="flex gap-2">
                          <input
                            type="text"
                            value={formData.countryCode}
                            onChange={(e) => setFormData({ ...formData, countryCode: e.target.value })}
                            className="w-20 px-3 py-3 rounded-xl bg-slate-50 border border-slate-200 text-sm focus:outline-none focus:border-[#1D4ED8]"
                          />
                          <input
                            type="tel"
                            required
                            placeholder="Phone number"
                            value={formData.phone}
                            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                            className="flex-1 px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-sm focus:outline-none focus:border-[#1D4ED8]"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-xs font-bold uppercase text-slate-700 mb-2">
                          Program of Interest *
                        </label>
                        <select
                          value={formData.targetProgram}
                          onChange={(e) => setFormData({ ...formData, targetProgram: e.target.value })}
                          className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-sm focus:outline-none focus:border-[#1D4ED8]"
                        >
                          <option>AI, Robotics & Smart Engineering</option>
                          <option>Chinese Language Program</option>
                          <option>MBBS (English Medium)</option>
                          <option>Semiconductors & Microelectronics</option>
                          <option>New Energy & EV Engineering</option>
                          <option>Data Science & Cybersecurity</option>
                          <option>Biomedical Engineering / Medical AI</option>
                          <option>Master’s (MD / MS / MPH) or PhD</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-bold uppercase text-slate-700 mb-2">
                        Preferred City in China
                      </label>
                      <input
                        type="text"
                        value={formData.preferredCity}
                        onChange={(e) => setFormData({ ...formData, preferredCity: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-sm focus:outline-none focus:border-[#1D4ED8]"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold uppercase text-slate-700 mb-2">
                        Your Questions or Current Study Level
                      </label>
                      <textarea
                        rows={3}
                        placeholder="Share your latest exam result or ask anything..."
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-sm focus:outline-none focus:border-[#1D4ED8]"
                      />
                    </div>

                    <button
                      type="submit"
                      className="inline-flex items-center gap-2 bg-[#1D4ED8] hover:bg-[#1E40AF] text-white font-semibold px-8 py-3.5 rounded-full transition cursor-pointer"
                    >
                      <Send className="w-4 h-4" /> Request Free Counselling
                    </button>
                  </form>
                )}
              </div>

              {/* Right: Direct China Inquiry Only */}
              <div className="lg:col-span-5">
                <div className="bg-[#0B1F3A] text-white rounded-2xl p-8">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-blue-400">
                    DIRECT INQUIRY
                  </span>
                  <h3 className="text-xl font-bold mt-1">Global Admissions Desk</h3>
                  <div className="space-y-4 mt-5 text-sm text-slate-300">
                    <a
                      href="tel:+8619512736464"
                      className="flex items-center gap-3 hover:text-white transition"
                    >
                      <Phone className="w-4 h-4 text-blue-400 shrink-0" />
                      (+86) 195 1273 6464
                    </a>
                    <a
                      href="mailto:info@squaremedtech.com"
                      className="flex items-center gap-3 hover:text-white transition"
                    >
                      <Mail className="w-4 h-4 text-blue-400 shrink-0" />
                      info@squaremedtech.com
                    </a>
                    <p className="flex items-start gap-3">
                      <MapPin className="w-4 h-4 text-blue-400 shrink-0 mt-1" />
                      436, Building D, No. 48 Gaofu Center, Gonghe Industrial Road, Bao’an, Shenzhen, Guangdong, China (ZIP: 518000).
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </main>
      )}

      {/* ==================== FOOTER ==================== */}
      <footer className="bg-[#071324] text-slate-300 border-t border-slate-800/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <div className="grid md:grid-cols-2 lg:grid-cols-12 gap-10">
            {/* Column 1: Brand & Parent Holding */}
            <div className="lg:col-span-4 space-y-5">
              <EduTrustLogo light />
              <p className="text-sm text-slate-300/90 leading-relaxed max-w-sm">
                Global academic and education pathway division helping students join Chinese Language, MBBS, Engineering, AI, and Postgraduate programs worldwide.
              </p>
              <div className="pt-4 border-t border-slate-800">
                <div className="text-[11px] font-bold uppercase tracking-wider text-blue-400">
                  PARENT HOLDING COMPANY
                </div>
                <div className="text-xs sm:text-sm font-extrabold text-white mt-1 tracking-wide">
                  SQUARE MEDICAL TECHNOLOGY (SHENZHEN) CO., LTD
                </div>
              </div>
            </div>

            {/* Column 2: Global Offices & Direct Inquiry */}
            <div className="lg:col-span-4 space-y-4">
              <h4 className="text-white font-extrabold text-xs sm:text-sm uppercase tracking-wider">
                GLOBAL OFFICES & DIRECT INQUIRY
              </h4>
              <div className="space-y-3.5 text-sm text-slate-300">
                <a
                  href="tel:+8619512736464"
                  className="flex items-center gap-3 hover:text-white transition"
                >
                  <Phone className="w-4 h-4 text-sky-400 shrink-0" />
                  <span>(+86) 195 1273 6464</span>
                </a>
                <a
                  href="mailto:info@squaremedtech.com"
                  className="flex items-center gap-3 hover:text-white transition"
                >
                  <Mail className="w-4 h-4 text-sky-400 shrink-0" />
                  <span>info@squaremedtech.com</span>
                </a>
                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-sky-400 shrink-0 mt-1" />
                  <span>
                    <strong className="text-white">China Headquarters:</strong> 436, Building D, No. 48 Gaofu Center, Gonghe Industrial Road, Bao'an, Shenzhen, Guangdong, China (ZIP: 518000).
                  </span>
                </div>
                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-sky-400 shrink-0 mt-1" />
                  <span>
                    <strong className="text-white">Dhaka Office:</strong> Room No: 4, Level 11, Medona Tower, 28 Mohakhali C/A, Dhaka 1213, Bangladesh.
                  </span>
                </div>
              </div>
            </div>

            {/* Column 3: Official Websites */}
            <div className="lg:col-span-4 space-y-4">
              <h4 className="text-white font-extrabold text-xs sm:text-sm uppercase tracking-wider">
                OFFICIAL WEBSITES
              </h4>
              <ul className="space-y-3 text-sm">
                {officialWebsites.map((site) => (
                  <li key={site.label}>
                    <a
                      href={site.url}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center justify-between gap-3 text-slate-200 hover:text-white transition group"
                    >
                      <span className="flex items-center gap-2.5">
                        <Globe className="w-4 h-4 text-sky-400 shrink-0" />
                        <span>{site.label}</span>
                      </span>
                      {site.current ? (
                        <span className="text-[11px] font-bold bg-[#2563EB] text-white px-2.5 py-0.5 rounded-md">
                          This Website
                        </span>
                      ) : (
                        <ArrowUpRight className="w-3.5 h-3.5 text-slate-500 group-hover:text-white transition" />
                      )}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-12 pt-6 border-t border-slate-800/80 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
            <div>© {new Date().getFullYear()} Square EduTrust • Square Medical Technology (Shenzhen) Co., Ltd. All Rights Reserved.</div>
            <a
              href="https://wa.me/8619512736464"
              target="_blank"
              rel="noreferrer"
              className="text-sky-400 hover:text-sky-300 font-semibold transition"
            >
              Direct WhatsApp Support (+86 195 1273 6464)
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}