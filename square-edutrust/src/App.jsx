import React, { useState, useEffect } from 'react';
import { languages, translations } from './translations';
import { programsData } from './programsData';
import {
  GraduationCap,
  Globe,
  Award,
  Stethoscope,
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
  Database,
  Building2,
  Wrench,
  FlaskConical,
  Briefcase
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
    targetProgram: 'AI, Robotics & Automation',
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

  const programsList = programsData[lang] || programsData.en;

  const filteredPrograms =
    programFilter === 'all'
      ? programsList
      : programsList.filter((item) => item.category === programFilter);

  const officialWebsites = [
    { label: 'www.squaremedtech.com', url: 'https://www.squaremedtech.com', current: false },
    { label: 'www.squaremedtrust.com', url: 'https://www.squaremedtrust.com', current: false },
    { label: 'www.squareadvisory.org', url: 'https://www.squareadvisory.org', current: false },
    { label: 'www.jnlsmt.org', url: 'https://www.jnlsmt.org', current: false },
    { label: 'www.squareedutrust.com', url: 'https://www.squareedutrust.com', current: true },
    { label: 'www.greatsquaremed.com', url: 'https://www.greatsquaremed.com', current: false },
    
  ];
  

  const handleFormSubmit = (e) => {
    e.preventDefault();
    setFormSubmitted(true);
  };

  return (
    <div
      dir={lang === 'ar' ? 'rtl' : 'ltr'}
      className="min-h-screen flex flex-col bg-white text-slate-900 selection:bg-[#1D4ED8] selection:text-white overflow-x-clip pt-20"
    >
      {/* Clean White Top Navbar (Permanently Fixed) */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-md border-b border-slate-100">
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
              { id: 'home', label: t.nav.home },
              { id: 'programs', label: t.nav.programs },
              { id: 'about', label: t.nav.about },
              { id: 'contact', label: t.nav.contact }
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
                <div className="absolute right-0 mt-2 w-44 bg-white rounded-xl shadow-lg border border-slate-200 py-1.5 z-50">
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
                <div className="absolute right-0 mt-2 w-44 bg-white rounded-xl shadow-lg border border-slate-200 py-1.5 z-50">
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
              { id: 'home', label: t.nav.home },
              { id: 'programs', label: t.nav.programs },
              { id: 'about', label: t.nav.about },
              { id: 'contact', label: t.nav.contact }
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
                {t.nav.cta}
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
                <div className="lg:col-span-6 space-y-6">
                  <div className="inline-flex items-center gap-2 text-[10px] sm:text-xs font-bold uppercase tracking-wider text-[#1D4ED8] bg-white px-3 py-1.5 rounded-full shadow-2xs border border-blue-100 whitespace-nowrap">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#1D4ED8] shrink-0" />
                    {t.home.heroBadge}
                  </div>

                  <h1 className="text-3xl sm:text-5xl lg:text-[52px] font-extrabold text-[#0B1F3A] tracking-tight leading-[1.15]">
                    {t.home.heroTitle}
                  </h1>

                  <p className="text-lg text-slate-600 max-w-lg leading-relaxed">
                    {t.home.heroSubtitle}
                  </p>

                  <div className="flex flex-wrap items-center gap-4 pt-2">
                    <button
                      onClick={() => navigateTo('contact')}
                      className="bg-[#1D4ED8] hover:bg-[#1E40AF] text-white font-semibold px-8 py-4 rounded-full shadow-md shadow-blue-600/15 transition cursor-pointer text-sm sm:text-base"
                    >
                      {t.nav.cta}
                    </button>
                    <button
                      onClick={() => navigateTo('programs')}
                      className="text-[#0B1F3A] hover:text-[#1D4ED8] font-semibold px-4 py-3 inline-flex items-center gap-1.5 transition cursor-pointer text-sm sm:text-base"
                    >
                      {t.home.explorePrograms} <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>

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
                      
                    </div>

                    <div className="mt-4 sm:mt-0 sm:absolute sm:-bottom-5 sm:left-8 bg-white rounded-2xl px-4 sm:px-5 py-3.5 shadow-md sm:shadow-lg border border-slate-100 flex items-center gap-3">
                      <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-blue-50 text-[#1D4ED8] flex items-center justify-center shrink-0">
                        <GraduationCap className="w-4 h-4 sm:w-5 sm:h-5" />
                      </div>
                      <div>
                        <div className="text-xs sm:text-sm font-extrabold text-[#0B1F3A]">{t.home.intakeOpen}</div>
                        <div className="text-[11px] sm:text-xs text-slate-500">{t.home.intakeSub}</div>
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
                {[GraduationCap, Cpu, Languages, Users].map((Icon, i) => (
                  <div key={i} className="px-5 py-3 text-center flex flex-col items-center">
                    <Icon className="w-7 h-7 text-[#1D4ED8] mb-2.5 stroke-[1.8]" />
                    <div className="text-xl sm:text-2xl font-extrabold text-[#1D4ED8]">
                      {t.home.stats[i].stat}
                    </div>
                    <p className="text-xs text-slate-600 mt-1 max-w-[180px] leading-snug">
                      {t.home.stats[i].label}
                    </p>
                  </div>
                ))}
              </div>

              <div className="bg-[#EFF6FF] px-6 py-4 flex flex-wrap items-center justify-center gap-6 sm:gap-10 border-t border-blue-100/70">
                {t.home.quickLinks.map((label, idx) => (
                  <button
                    key={idx}
                    onClick={() => navigateTo(idx === 4 ? 'contact' : 'programs')}
                    className="text-xs sm:text-sm font-bold text-[#1D4ED8] hover:text-[#0B1F3A] inline-flex items-center gap-1 transition cursor-pointer"
                  >
                    <span className="underline underline-offset-4 decoration-blue-300">{label}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                ))}
              </div>
            </div>
          </section>

          {/* 3. POPULAR STUDY DESTINATIONS */}
          <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="mb-8">
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0B1F3A] tracking-tight">
                {t.home.destTitle}
              </h2>
              <div className="w-12 h-1 bg-[#1D4ED8] rounded-full mt-2.5" />
              <p className="text-sm sm:text-base text-slate-600 mt-2.5">
                {t.home.destSub}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
              {t.home.destinations.map((dest) => {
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
                        {t.home.viewPrograms} <ArrowRight className="w-3 h-3 text-[#1D4ED8]" />
                      </span>
                    </div>
                  </div>
                );
              })}

              <div
                onClick={() => navigateTo('contact')}
                className="group h-52 sm:h-56 rounded-2xl bg-gradient-to-br from-[#0B1F3A] to-[#1D4ED8] p-5 text-white flex flex-col items-center justify-center text-center shadow-xs cursor-pointer hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
              >
                <div className="w-11 h-11 rounded-xl bg-white/15 flex items-center justify-center mb-3 group-hover:scale-110 transition">
                  <Globe className="w-5 h-5 text-white" />
                </div>
                <h3 className="text-lg font-extrabold">{t.home.manyMoreTitle}</h3>
                <p className="text-[11px] text-blue-100 mt-1 leading-snug">
                  {t.home.manyMoreSub}
                </p>
                <span className="mt-3.5 inline-flex items-center gap-1 bg-white text-[#0B1F3A] text-[11px] font-bold px-3.5 py-1.5 rounded-full group-hover:bg-blue-50 transition">
                  {t.home.freeAdvice} <ArrowRight className="w-3 h-3 text-[#1D4ED8]" />
                </span>
              </div>
            </div>
          </section>

          {/* 4. STEP-BY-STEP ADMISSION JOURNEY */}
          <section className="py-20 bg-[#F8FAFC] border-y border-slate-100">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="mb-12 text-center max-w-2xl mx-auto">
                <span className="text-xs font-bold uppercase tracking-widest text-[#1D4ED8]">
                  {t.home.stepsBadge}
                </span>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0B1F3A] mt-2 tracking-tight">
                  {t.home.stepsTitle}
                </h2>
                <p className="text-sm sm:text-base text-slate-600 mt-2">
                  {t.home.stepsSub}
                </p>
              </div>

              <div className="relative">
                <div className="hidden lg:block absolute top-[26px] left-[8%] right-[8%] h-1 bg-slate-200 rounded-full overflow-hidden z-0">
                  <div
                    className="h-full bg-[#1D4ED8] transition-all duration-500 ease-out rounded-full"
                    style={{ width: `${(activeStep / 4) * 100}%` }}
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5 relative z-10">
                  {[MessageCircle, ClipboardCheck, FileCheck, ShieldCheck, Plane].map((Icon, idx) => {
                    const item = t.home.steps[idx];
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
                              {t.home.stepLabel} {item.step}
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

                        <div className="mt-5 pt-3 border-t border-slate-100 flex items-center justify-between text-[11px] font-semibold">
                          <span className={isActive ? 'text-[#1D4ED8]' : isCompleted ? 'text-blue-500' : 'text-slate-400'}>
                            {isActive ? t.home.activeStep : isCompleted ? t.home.completedStep : t.home.nextStep}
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

          {/* 5. HOW SQUARE EDUTRUST CAN HELP YOU */}
          <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="mb-10">
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0B1F3A] tracking-tight">
                {t.home.helpTitle}
              </h2>
              <div className="w-12 h-1 bg-[#1D4ED8] rounded-full mt-2.5" />
              <p className="text-sm sm:text-base text-slate-600 mt-2.5">
                {t.home.helpSub}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {[
                Languages, Cpu, Stethoscope, Zap,
                Database, Shield, Wrench, FlaskConical,
                Briefcase, Building2, Award, FileCheck
              ].map((Icon, idx) => {
                const card = t.home.helpCards[idx];
                if (!card) return null;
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
                        {t.home.explore} <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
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
                  {t.home.faqBadge}
                </span>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0B1F3A] mt-2">
                  {t.home.faqTitle}
                </h2>
              </div>

              <div className="space-y-3">
                {t.home.faqs.map((item, idx) => (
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
                {t.programsUI.badge}
              </span>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#0B1F3A] mt-2">
                {t.programsUI.title}
              </h1>
              <p className="text-slate-600 text-sm sm:text-base lg:text-lg max-w-2xl mt-3 leading-relaxed">
                {t.programsUI.subtitle}
              </p>
            </div>
          </section>

          {/* Filter & Grid */}
          <section className="py-12 sm:py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-wrap gap-2 mb-8 sm:mb-10">
              {[
                { id: 'all', label: t.programsUI.filters.all },
                { id: 'medical', label: t.programsUI.filters.medical },
                { id: 'tech', label: t.programsUI.filters.tech },
                { id: 'conventional', label: t.programsUI.filters.conventional },
                { id: 'business', label: t.programsUI.filters.business },
                { id: 'language', label: t.programsUI.filters.language }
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
                      {t.programsUI.viewDetails} <ArrowRight className="w-3.5 h-3.5" />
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
                className="bg-white rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-slate-200"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="relative h-48 sm:h-52 bg-slate-100 shrink-0">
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
                  <span className="absolute bottom-3 left-5 bg-[#1D4ED8] text-white text-xs font-bold px-3 py-1 rounded-full">
                    {selectedProgram.code}
                  </span>
                </div>

                <div className="p-6 sm:p-7 space-y-5">
                  <div>
                    <h2 className="text-xl sm:text-2xl font-extrabold text-[#0B1F3A]">
                      {selectedProgram.title}
                    </h2>
                    <p className="text-sm text-slate-600 leading-relaxed mt-2">
                      {selectedProgram.summary}
                    </p>
                  </div>

                  {/* Quick Facts */}
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 text-xs">
                    <div className="bg-slate-50 rounded-xl p-3 border border-slate-100">
                      <div className="text-slate-400 font-semibold">{t.programsUI.duration}</div>
                      <div className="text-[#0B1F3A] font-bold mt-0.5">{selectedProgram.duration}</div>
                    </div>
                    <div className="bg-slate-50 rounded-xl p-3 border border-slate-100">
                      <div className="text-slate-400 font-semibold">{t.programsUI.intake}</div>
                      <div className="text-[#0B1F3A] font-bold mt-0.5">{selectedProgram.intake}</div>
                    </div>
                    <div className="bg-slate-50 rounded-xl p-3 border border-slate-100">
                      <div className="text-slate-400 font-semibold">{t.programsUI.level}</div>
                      <div className="text-[#0B1F3A] font-bold mt-0.5">{selectedProgram.level}</div>
                    </div>
                    <div className="bg-slate-50 rounded-xl p-3 border border-slate-100">
                      <div className="text-slate-400 font-semibold">{t.programsUI.medium}</div>
                      <div className="text-[#0B1F3A] font-bold mt-0.5">{selectedProgram.medium}</div>
                    </div>
                  </div>

                  {/* What You Will Learn */}
                  {selectedProgram.highlights && (
                    <div className="bg-slate-50 rounded-2xl p-4 border border-slate-200/80">
                      <h3 className="text-xs font-extrabold uppercase tracking-wider text-[#0B1F3A] mb-2.5">
                        {t.programsUI.whatYouLearn}
                      </h3>
                      <ul className="space-y-1.5">
                        {selectedProgram.highlights.map((item, i) => (
                          <li key={i} className="flex items-start gap-2 text-xs text-slate-700">
                            <CheckCircle2 className="w-3.5 h-3.5 text-[#1D4ED8] shrink-0 mt-0.5" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {/* Eligibility & Career */}
                  <div className="grid sm:grid-cols-2 gap-3 text-xs">
                    {selectedProgram.eligibility && (
                      <div className="bg-blue-50/60 border border-blue-100 rounded-xl p-3.5 text-slate-700">
                        <div className="font-extrabold text-[#1D4ED8] mb-1">{t.programsUI.whoCanApply}</div>
                        <p className="leading-relaxed">{selectedProgram.eligibility}</p>
                      </div>
                    )}
                    {selectedProgram.careers && (
                      <div className="bg-emerald-50/60 border border-emerald-100 rounded-xl p-3.5 text-slate-700">
                        <div className="font-extrabold text-emerald-700 mb-1">{t.programsUI.futureCareers}</div>
                        <p className="leading-relaxed">{selectedProgram.careers}</p>
                      </div>
                    )}
                  </div>

                  <div className="bg-blue-50/70 border border-blue-100 rounded-xl p-3.5 text-xs text-slate-700">
                    <strong className="text-[#1D4ED8]">{t.programsUI.whyChoose} </strong>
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
                    {t.programsUI.askFees} <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          )}
        </main>
      )}

      {/* ==================== PAGE 3: ABOUT US ==================== */}
      {activePage === 'about' && (
        <main className="flex-grow bg-[#F4F7FB]">
          {/* 1. Dark Navy Header */}
          <section className="bg-[#0B1F3A] text-white py-14 sm:py-16">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="text-xs font-bold tracking-[0.16em] uppercase text-sky-300">
                {t.about.badge}
              </div>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold mt-3 leading-tight max-w-3xl text-white">
                {t.about.title}
              </h1>
              <p className="text-slate-100 mt-4 text-sm sm:text-base max-w-2xl leading-relaxed">
                {t.about.subtitle}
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
                      {t.about.parentBadge}
                    </span>
                  </div>

                  <div className="mt-5 mb-3 flex items-center gap-2 text-xs font-extrabold text-[#0B1F3A]">
                    <Stethoscope className="w-4 h-4 text-[#1D4ED8]" />
                    <span>{t.about.teamTitle}</span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {t.about.specialties.map((specialty, i) => (
                      <div
                        key={i}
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
                    {t.about.parentAboutBadge}
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0B1F3A] mt-2 leading-snug">
                    {t.about.parentAboutTitle}
                  </h2>
                  <div className="mt-5 space-y-4 text-sm sm:text-base text-slate-800 leading-relaxed">
                    <p>{t.about.parentP1}</p>
                    <p>{t.about.parentP2}</p>
                    <p>{t.about.parentP3}</p>
                  </div>
                </div>

                <div className="mt-8 pt-5 border-t border-slate-200 flex flex-wrap items-center justify-between gap-4 text-xs sm:text-sm">
                  <span className="font-bold text-slate-900">
                    {t.about.hq}
                  </span>
                  <a
                    href="https://www.squaremedtech.com"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 font-bold text-[#1D4ED8] hover:text-[#0B1F3A] transition"
                  >
                    {t.about.visitWebsite} <ArrowUpRight className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </div>
          </section>

          {/* 3. 5 Specialized Subsidiaries Grid */}
          <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
            <div className="flex items-center justify-center mb-10">
              <div className="h-px bg-slate-300 flex-1 max-w-[140px]" />
              <span className="mx-4 text-[11px] font-extrabold uppercase tracking-wider text-slate-900 bg-white border border-slate-300 px-4 py-1.5 rounded-full text-center">
                {t.about.divisionsDivider}
              </span>
              <div className="h-px bg-slate-300 flex-1 max-w-[140px]" />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                {
                  alt: 'SQUARE MEDTRUST',
                  logo: '/logos/square-medtrust.png',
                  imgClass: 'h-10 sm:h-11 w-auto max-w-[230px] scale-[1.05]',
                  domain: 'www.squaremedtrust.com',
                  url: 'https://www.squaremedtrust.com',
                  current: false
                },
                {
                  alt: 'SQUARE ADVISORY',
                  logo: '/logos/square-advisory.png',
                  imgClass: 'h-16 w-auto max-w-[260px] scale-[4.4]',
                  domain: 'www.squareadvisory.org',
                  url: 'https://www.squareadvisory.org',
                  current: false
                },
                {
                  alt: 'JNLSMT JOURNAL',
                  logo: '/logos/jismt.png',
                  imgClass: 'h-11 w-[94%] max-w-[290px] scale-[1.15]',
                  domain: 'www.jnlsmt.org',
                  url: 'https://www.jnlsmt.org',
                  current: false
                },
                {
                  alt: 'GREAT SQUARE',
                  logo: '/logos/great-square.png',
                  imgClass: 'h-9 sm:h-10 w-auto max-w-[230px]',
                  domain: 'www.greatsquaremed.com',
                  url: 'https://www.greatsquaremed.com',
                  current: false
                },
                {
                  alt: 'SQUARE EDUTRUST',
                  logo: '/logos/square-edutrust.png',
                  imgClass: 'h-16 w-auto max-w-[260px] scale-[4.4]',
                  domain: 'www.squareedutrust.com',
                  url: 'https://www.squareedutrust.com',
                  current: true
                }
              ].map((sub, idx) => {
                const subText = t.about.subsidiaries[idx];
                return (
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
                        <span className="text-xs font-extrabold text-[#1D4ED8]">{subText.category}</span>
                        {sub.current && (
                          <span className="inline-flex items-center gap-1 text-[10px] font-bold bg-blue-50 text-[#1D4ED8] border border-blue-200 px-2.5 py-0.5 rounded-full">
                            <CheckCircle2 className="w-3 h-3" /> {t.about.thisWebsite}
                          </span>
                        )}
                      </div>

                      <div className="my-5 h-16 flex items-center justify-center overflow-hidden">
                        <img
                          src={sub.logo}
                          alt={sub.alt}
                          className={`${sub.imgClass} object-contain mx-auto`}
                        />
                      </div>

                      <p className="text-xs sm:text-sm text-slate-800 leading-relaxed">
                        {subText.desc}
                      </p>
                    </div>

                    <div className="mt-6 pt-4 border-t border-slate-200 flex items-center justify-between gap-2 text-xs font-bold">
                      <span className="flex items-center gap-1.5 text-slate-900 truncate">
                        <Globe className="w-3.5 h-3.5 text-[#1D4ED8] shrink-0" />
                        <span className="truncate">{sub.domain}</span>
                      </span>
                      {sub.current ? (
                        <span className="text-[#1D4ED8] shrink-0">{t.about.currentWebsite}</span>
                      ) : (
                        <a
                          href={sub.url}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1 text-[#1D4ED8] hover:text-[#0B1F3A] shrink-0"
                        >
                          {t.about.visitWebsite} <ArrowUpRight className="w-3.5 h-3.5" />
                        </a>
                      )}
                    </div>
                  </div>
                );
              })}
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
                    {t.about.eduDivisionBadge}
                  </span>
                </div>
                <span className="text-xs sm:text-sm font-extrabold text-[#0B1F3A]">
                  www.squareedutrust.com
                </span>
              </div>

              <div className="grid lg:grid-cols-12 gap-10 items-start">
                <div className="lg:col-span-7 space-y-5">
                  <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0B1F3A] leading-tight">
                    {t.about.howTitle}
                  </h2>
                  <p className="text-sm sm:text-base text-slate-800 leading-relaxed">
                    {t.about.howP1}
                  </p>
                  <p className="text-sm sm:text-base text-slate-800 leading-relaxed">
                    {t.about.howP2}
                  </p>
                  <p className="text-sm sm:text-base text-slate-800 leading-relaxed">
                    {t.about.howP3}
                  </p>

                  <div className="flex flex-wrap items-center gap-3 pt-4">
                    <button
                      onClick={() => navigateTo('programs')}
                      className="bg-[#1D4ED8] hover:bg-[#1E40AF] text-white text-xs sm:text-sm font-semibold px-6 py-3 rounded-xl transition cursor-pointer inline-flex items-center gap-2"
                    >
                      {t.home.explorePrograms} <ArrowRight className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => navigateTo('contact')}
                      className="bg-[#0B1F3A] hover:bg-slate-800 text-white text-xs sm:text-sm font-semibold px-6 py-3 rounded-xl transition cursor-pointer"
                    >
                      {t.nav.cta}
                    </button>
                  </div>
                </div>

                <div className="lg:col-span-5 space-y-4">
                  {[ShieldCheck, Languages, Award, Plane].map((Icon, idx) => {
                    const item = t.about.features[idx];
                    return (
                      <div
                        key={idx}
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
                {t.contact.badge}
              </span>
              <h1 className="text-3xl sm:text-4xl font-extrabold mt-2">
                {t.contact.title}
              </h1>
              <p className="text-slate-300 mt-2 max-w-xl text-sm sm:text-base">
                {t.contact.subtitle}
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
                    <h3 className="text-2xl font-bold text-[#0B1F3A]">{t.contact.sentTitle}</h3>
                    <p className="text-sm text-slate-600 max-w-md mx-auto">
                      {t.contact.sentDesc}
                    </p>
                    <button
                      onClick={() => setFormSubmitted(false)}
                      className="mt-2 px-6 py-2.5 rounded-full bg-[#1D4ED8] text-white text-sm font-semibold cursor-pointer"
                    >
                      {t.contact.sendAnother}
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleFormSubmit} className="space-y-5">
                    <div className="grid sm:grid-cols-2 gap-5">
                      <div>
                        <label className="block text-xs font-bold uppercase text-slate-700 mb-2">
                          {t.contact.fullName}
                        </label>
                        <input
                          type="text"
                          required
                          placeholder={t.contact.fullNamePh}
                          value={formData.fullName}
                          onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                          className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-sm focus:outline-none focus:border-[#1D4ED8]"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-bold uppercase text-slate-700 mb-2">
                          {t.contact.email}
                        </label>
                        <input
                          type="email"
                          required
                          placeholder={t.contact.emailPh}
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-sm focus:outline-none focus:border-[#1D4ED8]"
                        />
                      </div>
                    </div>

                    <div className="grid sm:grid-cols-2 gap-5">
                      <div>
                        <label className="block text-xs font-bold uppercase text-slate-700 mb-2">
                          {t.contact.phone}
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
                            placeholder={t.contact.phonePh}
                            value={formData.phone}
                            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                            className="flex-1 px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-sm focus:outline-none focus:border-[#1D4ED8]"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-xs font-bold uppercase text-slate-700 mb-2">
                          {t.contact.programLabel}
                        </label>
                        <select
                          value={formData.targetProgram}
                          onChange={(e) => setFormData({ ...formData, targetProgram: e.target.value })}
                          className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-sm focus:outline-none focus:border-[#1D4ED8]"
                        >
                          {programsList.map((p, i) => (
                            <option key={i} value={p.title}>{p.title}</option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-bold uppercase text-slate-700 mb-2">
                        {t.contact.cityLabel}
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
                        {t.contact.messageLabel}
                      </label>
                      <textarea
                        rows={3}
                        placeholder={t.contact.messagePh}
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-sm focus:outline-none focus:border-[#1D4ED8]"
                      />
                    </div>

                    <button
                      type="submit"
                      className="inline-flex items-center gap-2 bg-[#1D4ED8] hover:bg-[#1E40AF] text-white font-semibold px-8 py-3.5 rounded-full transition cursor-pointer"
                    >
                      <Send className="w-4 h-4" /> {t.contact.submitBtn}
                    </button>
                  </form>
                )}
              </div>

              {/* Right: Direct China Inquiry Only */}
              <div className="lg:col-span-5">
                <div className="bg-[#0B1F3A] text-white rounded-2xl p-8">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-blue-400">
                    {t.contact.directInquiry}
                  </span>
                  <h3 className="text-xl font-bold mt-1">{t.contact.deskTitle}</h3>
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
                      {t.footer.chinaHqAddress}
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
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-24">
          <div className="grid md:grid-cols-2 lg:grid-cols-12 gap-10">
            {/* Column 1: Brand & Parent Holding */}
            <div className="lg:col-span-4 space-y-5">
              <div className="h-10 sm:h-12 w-36 sm:w-56 overflow-hidden flex items-center justify-center select-none shrink-0">
                <img
                  src="/logos/Image_20261220164241_467_1.png"
                  alt="SQUARE EDUTRUST"
                  className="w-full h-full object-contain scale-[4.2] sm:scale-[5] origin-center"
                />
              </div>
              <p className="text-sm text-slate-300/90 leading-relaxed max-w-sm">
                {t.footer.desc}
              </p>
              <div className="pt-4 border-t border-slate-800">
                <div className="text-[11px] font-bold uppercase tracking-wider text-blue-400">
                  {t.footer.parentLabel}
                </div>
                <div className="text-xs sm:text-sm font-extrabold text-white mt-1 tracking-wide">
                  SQUARE MEDICAL TECHNOLOGY (SHENZHEN) CO., LTD
                </div>
              </div>
            </div>

            {/* Column 2: Global Offices & Direct Inquiry */}
            <div className="lg:col-span-4 space-y-4">
              <h4 className="text-white font-extrabold text-xs sm:text-sm uppercase tracking-wider">
                {t.footer.officesTitle}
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
                    <strong className="text-white">{t.footer.chinaHqLabel}</strong> {t.footer.chinaHqAddress}
                  </span>
                </div>
                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-sky-400 shrink-0 mt-1" />
                  <span>
                    <strong className="text-white">{t.footer.dhakaOfficeLabel}</strong> {t.footer.dhakaOfficeAddress}
                  </span>
                </div>

              </div>
            </div>

            {/* Column 3: Official Websites */}
            <div className="lg:col-span-4 space-y-4">
              <h4 className="text-white font-extrabold text-xs sm:text-sm uppercase tracking-wider">
                {t.footer.websitesTitle}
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
                          {t.footer.thisWebsite}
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
              {t.footer.whatsappSupport}
            </a>
          </div>
        </div>
      </footer>
      {/* Floating WhatsApp Button (Bottom Right) */}
      <a
        href="https://wa.me/8619512736464"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        className="fixed bottom-6 right-6 z-50 w-14 h-14 bg-[#25D366] hover:bg-[#1ebe57] text-white rounded-full shadow-lg hover:shadow-xl flex items-center justify-center transition-all duration-300 hover:scale-110"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="currentColor"
          className="w-7 h-7"
        >
          <path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.582 2.128 2.182-.573c.978.58 1.911.928 3.145.929 3.178 0 5.767-2.587 5.768-5.766.001-3.187-2.575-5.77-5.764-5.771zm3.392 8.244c-.144.405-.837.774-1.17.824-.299.045-.677.063-1.092-.069-.252-.08-.575-.187-.988-.365-1.739-.751-2.874-2.502-2.961-2.617-.087-.116-.708-.94-.708-1.793s.448-1.273.607-1.446c.159-.173.346-.217.462-.217l.332.006c.106.005.249-.04.39.298.144.347.491 1.2.534 1.287.043.087.072.188.014.304-.058.116-.087.188-.173.289l-.26.304c-.087.086-.177.18-.076.354.101.174.449.741.964 1.201.662.591 1.221.774 1.394.86s.274.072.376-.043c.101-.116.433-.506.549-.68.116-.173.231-.145.39-.087s1.011.477 1.184.564.289.13.332.202c.045.072.045.419-.1.824zm-3.423-14.416c-6.627 0-12 5.373-12 12s5.373 12 12 12 12-5.373 12-12-5.373-12-12-12zm.029 18.88c-1.161 0-2.305-.292-3.318-.844l-3.677.964.984-3.595c-.607-1.052-.927-2.246-.926-3.468.001-3.825 3.113-6.937 6.937-6.937 1.856.001 3.598.723 4.907 2.034 1.31 1.311 2.031 3.054 2.03 4.908-.001 3.825-3.113 6.938-6.937 6.938z" />
        </svg>
      </a>
    </div>
  );
}