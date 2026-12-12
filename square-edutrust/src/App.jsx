import React, { useState, useEffect } from 'react';
import {
  GraduationCap,
  Globe,
  Award,
  BookOpen,
  Stethoscope,
  Microscope,
  ArrowRight,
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
  ShieldCheck,
  Clock,
  Sparkles,
  Calendar
} from 'lucide-react';

// Square EduTrust Brand Logo (White & Royal Blue)
const EduTrustLogo = ({ light = false }) => (
  <div className="flex items-center gap-3 select-none">
    <div className="w-10 h-10 rounded-xl bg-[#1D4ED8] flex items-center justify-center shadow-xs">
      <svg viewBox="0 0 36 36" className="w-6 h-6" fill="none">
        <path
          d="M18 6L4 13L18 20L32 13L18 6Z"
          stroke="#FFFFFF"
          strokeWidth="2.3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M9 16V24.5C9 26.5 13 29 18 29C23 29 27 26.5 27 24.5V16"
          stroke="#FFFFFF"
          strokeWidth="2.3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path d="M31 14V22" stroke="#93C5FD" strokeWidth="2.3" strokeLinecap="round" />
      </svg>
    </div>
    <div className="leading-tight text-left">
      <div className={`font-extrabold tracking-wide text-base sm:text-lg ${light ? 'text-white' : 'text-[#0B1F3A]'}`}>
        SQUARE <span className={light ? 'text-blue-400' : 'text-[#1D4ED8]'}>EDUTRUST</span>
      </div>
      <div className={`text-[10px] tracking-[0.16em] uppercase font-semibold ${light ? 'text-blue-200/80' : 'text-slate-500'}`}>
        Global Study Pathways
      </div>
    </div>
  </div>
);

export default function App() {
  const [activePage, setActivePage] = useState('home');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [hoveredDestination, setHoveredDestination] = useState(null);
  const [programFilter, setProgramFilter] = useState('all');
  const [openFaq, setOpenFaq] = useState(0);

  // Contact Form State
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    whatsapp: '',
    currentQualification: 'HSC / A-Levels (Science)',
    targetProgram: 'MBBS (English Medium)',
    message: ''
  });
  const [formSubmitted, setFormSubmitted] = useState(false);

  const navigateTo = (page) => {
    setActivePage(page);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  useEffect(() => {
    document.title = 'Square EduTrust | Study Medicine & Health Sciences Abroad';
  }, []);

  // IDP-style Destination Cards with High-Resolution Visuals
  const destinations = [
    {
      id: 'china',
      name: 'China',
      tagline: 'China: Hub of Medical & MedTech Innovation',
      desc: 'Study English-medium MBBS, BDS, and Biomedical Engineering at MOE-listed universities with Class-A teaching hospitals.',
      image: 'https://images.unsplash.com/photo-1547981609-4b6bfe67ca0b?auto=format&fit=crop&w=800&q=80'
    },
    {
      id: 'malaysia',
      name: 'Malaysia',
      tagline: 'Malaysia: Global Twinning & Clinical Degrees',
      desc: 'Internationally accredited medical, pharmacy, and public health campuses with seamless credit transfer pathways.',
      image: 'https://images.unsplash.com/photo-1596422846543-75c6fc197f07?auto=format&fit=crop&w=800&q=80'
    },
    {
      id: 'uk',
      name: 'United Kingdom',
      tagline: 'United Kingdom: World-Class Research & NHS Exposure',
      desc: 'Postgraduate Master’s (MSc/MPH), clinical fellowships, and biomedical research in globally ranked UK institutions.',
      image: 'https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?auto=format&fit=crop&w=800&q=80'
    },
    {
      id: 'europe',
      name: 'Europe',
      tagline: 'Europe: Affordable & Accredited Medical Campuses',
      desc: 'EU-recognized medical and biotechnology programs offering modern simulation labs and global mobility.',
      image: 'https://images.unsplash.com/photo-1467269204594-9661b134dd2b?auto=format&fit=crop&w=800&q=80'
    }
  ];

  const programsList = [
    {
      category: 'undergraduate',
      code: 'MBBS',
      title: 'Bachelor of Medicine & Surgery (MBBS)',
      duration: '5 + 1 Years',
      intake: 'September / March',
      image: 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=700&q=80',
      summary: 'English-medium clinical degree at WHO-listed universities with affiliated teaching hospitals.'
    },
    {
      category: 'undergraduate',
      code: 'BDS & Nursing',
      title: 'Dental Surgery (BDS) & Nursing Science',
      duration: '4 – 5 Years',
      intake: 'September',
      image: 'https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&w=700&q=80',
      summary: 'Modern digital dentistry and clinical nursing programs with hands-on simulation training.'
    },
    {
      category: 'biotech',
      code: 'Biomedical',
      title: 'Biomedical Engineering & Medical AI',
      duration: '4 Years (B.Sc.) / 2–3 Years (M.Sc.)',
      intake: 'September',
      image: 'https://images.unsplash.com/photo-1581093458791-9f3c3900df4b?auto=format&fit=crop&w=700&q=80',
      summary: 'Learn medical robotics, diagnostic imaging, and healthcare AI in leading tech campuses.'
    },
    {
      category: 'postgraduate',
      code: 'MD / MS / PhD',
      title: 'Clinical Master’s & Doctoral Fellowships',
      duration: '3 Years',
      intake: 'September',
      image: 'https://images.unsplash.com/photo-1551076805-e1869033e561?auto=format&fit=crop&w=700&q=80',
      summary: 'Specialized postgraduate training in Cardiology, Oncology, Orthopedics & Neurology.'
    },
    {
      category: 'postgraduate',
      code: 'MPH & Pharm',
      title: 'Master of Public Health & Pharmacy',
      duration: '2 Years',
      intake: 'September / March',
      image: 'https://images.unsplash.com/photo-1587854692152-cbe660dbde88?auto=format&fit=crop&w=700&q=80',
      summary: 'Global health leadership and pharmaceutical R&D tracks with merit scholarships.'
    },
    {
      category: 'biotech',
      code: 'Observership',
      title: 'Short-Term Hospital Clinical Exchange',
      duration: '4 – 8 Weeks',
      intake: 'Quarterly',
      image: 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=700&q=80',
      summary: 'Departmental hospital rotations and international medical workshops for students.'
    }
  ];

  const filteredPrograms =
    programFilter === 'all'
      ? programsList
      : programsList.filter((item) => item.category === programFilter);

  const faqs = [
    {
      q: 'How is Square EduTrust different from regular student agencies?',
      a: 'Square EduTrust is Division 05 of Square MedTech—founded by clinical doctors and biomedical engineers. Students get verified university admissions plus hospital observership and research mentorship.'
    },
    {
      q: 'Are the partner medical universities recognized internationally?',
      a: 'Yes. We exclusively work with Ministry of Education (MOE) approved and WHO/WDOMS-listed universities so graduates qualify for BMDC, USMLE, PLAB, and AMC exams.'
    },
    {
      q: 'Do I need to know Chinese before applying?',
      a: 'No. All recommended MBBS and Master’s tracks are taught 100% in English. Conversational medical Mandarin is taught during your course for hospital rotations.'
    },
    {
      q: 'Are scholarships available for deserving students?',
      a: 'Yes. Based on SSC/HSC or Bachelor CGPA, we guide students for Chinese Government Scholarships (CSC), Provincial Awards, and University Tuition Waivers.'
    }
  ];

  const handleFormSubmit = (e) => {
    e.preventDefault();
    setFormSubmitted(true);
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-slate-900 selection:bg-[#1D4ED8] selection:text-white">
      {/* Clean White Top Navbar (IDP Style Clean Spacing + Square EduTrust Brand) */}
      <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          <button onClick={() => navigateTo('home')} className="focus:outline-none cursor-pointer">
            <EduTrustLogo />
          </button>

          {/* Clean 3-Page Tabs with Active Royal Blue Bottom Indicator (Inspired by IDP) */}
          <nav className="hidden md:flex items-center gap-8 h-full">
            {[
              { id: 'home', label: 'Home' },
              { id: 'about', label: 'Programs & About' },
              { id: 'contact', label: 'Contact & Advisory' }
            ].map((item) => (
              <button
                key={item.id}
                onClick={() => navigateTo(item.id)}
                className={`relative h-full inline-flex items-center text-sm font-semibold transition cursor-pointer ${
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

          {/* Right Pill CTA */}
          <div className="hidden md:flex items-center gap-4">
            <button
              onClick={() => navigateTo('contact')}
              className="bg-[#1D4ED8] hover:bg-[#1E40AF] text-white text-sm font-semibold px-6 py-2.5 rounded-full shadow-xs transition cursor-pointer"
            >
              Avail FREE Counselling
            </button>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 rounded-lg text-[#0B1F3A] hover:bg-slate-100"
            aria-label="Toggle Menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Dropdown */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-white border-b border-slate-200 px-4 pt-3 pb-6 space-y-2">
            {[
              { id: 'home', label: 'Home' },
              { id: 'about', label: 'Programs & About' },
              { id: 'contact', label: 'Contact & Advisory' }
            ].map((item) => (
              <button
                key={item.id}
                onClick={() => navigateTo(item.id)}
                className={`block w-full text-left px-4 py-3 rounded-xl text-sm font-semibold ${
                  activePage === item.id ? 'bg-blue-50 text-[#1D4ED8]' : 'text-slate-700'
                }`}
              >
                {item.label}
              </button>
            ))}
            <div className="pt-2">
              <button
                onClick={() => navigateTo('contact')}
                className="w-full bg-[#1D4ED8] text-white text-sm font-semibold py-3 rounded-full"
              >
                Avail FREE Counselling
              </button>
            </div>
          </div>
        )}
      </header>

      {/* ==================== PAGE 1: HOME (IDP-INSPIRED IMAGE-FIRST & CLEAN) ==================== */}
      {activePage === 'home' && (
        <main className="flex-grow">
          {/* 1. CLEAN IMAGE-BASED HERO SECTION (Less Text, Big Visual, Geometric Royal Blue Accents) */}
          <section className="relative bg-[#F4F7FB] overflow-hidden">
            {/* Decorative Royal Blue Geometric Shapes (Inspired by IDP's clean colour blocks) */}
            <div className="hidden lg:block absolute -top-20 right-[18%] w-72 h-72 rounded-full bg-[#1D4ED8] opacity-90" />
            <div className="hidden lg:block absolute -bottom-24 -left-16 w-64 h-64 rounded-tr-[80px] bg-[#0B1F3A]" />

            <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-20 lg:py-20">
              <div className="grid lg:grid-cols-12 gap-10 items-center">
                {/* Left Side: Minimal, Crisp Headline & Single Primary Action */}
                <div className="lg:col-span-6 space-y-6 z-10">
                  <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#1D4ED8] bg-white px-3.5 py-1.5 rounded-full shadow-2xs border border-blue-100">
                    <span className="w-2 h-2 rounded-full bg-[#1D4ED8]" />
                    Square MedTech • Education Wing
                  </div>

                  <h1 className="text-4xl sm:text-5xl lg:text-[52px] font-extrabold text-[#0B1F3A] tracking-tight leading-[1.12]">
                    Study medicine & health sciences abroad
                  </h1>

                  <p className="text-lg text-slate-600 max-w-lg leading-relaxed">
                    Guided by doctors and academic mentors to help you enter top accredited universities with confidence.
                  </p>

                  <div className="flex flex-wrap items-center gap-4 pt-2">
                    <button
                      onClick={() => navigateTo('contact')}
                      className="bg-[#1D4ED8] hover:bg-[#1E40AF] text-white font-semibold px-8 py-4 rounded-full shadow-md shadow-blue-600/20 transition cursor-pointer text-sm sm:text-base"
                    >
                      Avail FREE Counselling
                    </button>
                    <button
                      onClick={() => navigateTo('about')}
                      className="text-[#0B1F3A] hover:text-[#1D4ED8] font-semibold px-4 py-3 inline-flex items-center gap-1.5 transition cursor-pointer text-sm sm:text-base"
                    >
                      Explore Programs <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                {/* Right Side: Large Clean Student & Campus Visual */}
                <div className="lg:col-span-6 z-10">
                  <div className="relative mx-auto max-w-lg lg:max-w-none">
                    <div className="rounded-3xl overflow-hidden shadow-2xl border-4 border-white bg-white">
                      <img
                        src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=1000&q=85"
                        alt="International Medical and University Students"
                        className="w-full h-[360px] sm:h-[430px] object-cover"
                      />
                    </div>

                    {/* Floating Minimal Badge on Image */}
                    <div className="absolute -bottom-5 left-6 sm:left-8 bg-white rounded-2xl px-5 py-3.5 shadow-lg border border-slate-100 flex items-center gap-3.5">
                      <div className="w-10 h-10 rounded-full bg-blue-50 text-[#1D4ED8] flex items-center justify-center shrink-0">
                        <GraduationCap className="w-5 h-5" />
                      </div>
                      <div>
                        <div className="text-sm font-extrabold text-[#0B1F3A]">2026–2027 Intake Open</div>
                        <div className="text-xs text-slate-500">MBBS • Biomedical • Master’s & PhD</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* 2. IDP-STYLE FLOATING STATS & QUICK LINKS BAR */}
          <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 -mt-10 relative z-20">
            <div className="bg-white rounded-2xl shadow-xl shadow-slate-900/5 border border-slate-100 overflow-hidden">
              {/* Top 4 Icon Metrics */}
              <div className="grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-slate-100 py-7 px-4">
                {[
                  {
                    icon: GraduationCap,
                    stat: '100% Verified',
                    label: 'MOE & WHO listed medical campuses'
                  },
                  {
                    icon: Award,
                    stat: 'Up to 100%',
                    label: 'CSC & merit scholarship guidance'
                  },
                  {
                    icon: Globe,
                    stat: '2 Hubs',
                    label: 'Direct support in Dhaka & Shenzhen'
                  },
                  {
                    icon: Users,
                    stat: 'FREE',
                    label: '1-on-1 counselling for students & parents'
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

              {/* Bottom Soft Blue Quick Action Links Strip */}
              <div className="bg-[#EFF6FF] px-6 py-4 flex flex-wrap items-center justify-center gap-6 sm:gap-10 border-t border-blue-100/70">
                {[
                  { label: 'MBBS & Dentistry', action: () => navigateTo('about') },
                  { label: 'Scholarships', action: () => navigateTo('contact') },
                  { label: 'Biomedical & AI', action: () => navigateTo('about') },
                  { label: 'Clinical Exchange', action: () => navigateTo('about') },
                  { label: 'Free Evaluation', action: () => navigateTo('contact') }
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

          {/* 3. IMAGE-BASED STUDY DESTINATIONS GRID (IDP Style Photo Cards with Hover Reveal) */}
          <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="mb-10">
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0B1F3A] tracking-tight">
                Popular Study Destinations
              </h2>
              <div className="w-12 h-1 bg-[#1D4ED8] rounded-full mt-2.5" />
              <p className="text-sm sm:text-base text-slate-600 mt-3">
                Start your inspiring academic journey in leading medical and innovation hubs.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {destinations.map((dest) => {
                const isHovered = hoveredDestination === dest.id;
                return (
                  <div
                    key={dest.id}
                    onMouseEnter={() => setHoveredDestination(dest.id)}
                    onMouseLeave={() => setHoveredDestination(null)}
                    onClick={() => navigateTo('about')}
                    className="group relative h-80 rounded-2xl overflow-hidden shadow-sm border border-slate-200 cursor-pointer"
                  >
                    <img
                      src={dest.image}
                      alt={dest.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0B1F3A]/85 via-[#0B1F3A]/20 to-transparent" />

                    {/* Default Centered Title */}
                    <div
                      className={`absolute inset-0 flex items-center justify-center p-6 transition-opacity duration-300 ${
                        isHovered ? 'opacity-0' : 'opacity-100'
                      }`}
                    >
                      <h3 className="text-2xl font-extrabold text-white tracking-wide drop-shadow">
                        {dest.name}
                      </h3>
                    </div>

                    {/* Hover White Info Overlay (Inspired by IDP's Ireland card in screenshot) */}
                    <div
                      className={`absolute inset-0 bg-white/95 p-6 flex flex-col justify-between transition-opacity duration-300 border-2 border-[#1D4ED8] rounded-2xl ${
                        isHovered ? 'opacity-100' : 'opacity-0 pointer-events-none'
                      }`}
                    >
                      <div>
                        <h4 className="text-lg font-extrabold text-[#1D4ED8] leading-snug">
                          {dest.tagline}
                        </h4>
                        <p className="text-xs text-slate-600 mt-3 leading-relaxed">{dest.desc}</p>
                      </div>
                      <span className="inline-flex items-center gap-1 text-xs font-bold text-[#0B1F3A]">
                        Explore Universities <ArrowRight className="w-3.5 h-3.5 text-[#1D4ED8]" />
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>

          {/* 4. CLEAN 6-CARD SERVICE GRID ("How Square EduTrust Can Help You" - IDP Style) */}
          <section className="py-20 bg-[#F8FAFC] border-y border-slate-100">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="mb-12">
                <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0B1F3A] tracking-tight">
                  How Square EduTrust can help you
                </h2>
                <div className="w-12 h-1 bg-[#1D4ED8] rounded-full mt-2.5" />
              </div>

              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {[
                  {
                    icon: Stethoscope,
                    title: 'MBBS & Medical Admissions',
                    desc: 'Direct entry into WHO-listed, English-medium medical universities with affiliated teaching hospitals.'
                  },
                  {
                    icon: Award,
                    title: 'Scholarships & Fee Waivers',
                    desc: 'Structured application support for CSC, Provincial, and Presidential merit scholarships.'
                  },
                  {
                    icon: Microscope,
                    title: 'Postgraduate & Research',
                    desc: 'Supervisor matching for MD, MS, PhD, and Biomedical Engineering programs across top labs.'
                  },
                  {
                    icon: FileCheck,
                    title: 'JW202 & Visa Assistance',
                    desc: 'Step-by-step documentation review, embassy filing, and pre-departure medical checkup guidance.'
                  },
                  {
                    icon: BookOpen,
                    title: 'Research & Paper Mentorship',
                    desc: 'Academic writing support in collaboration with our sister division JNLSMT Peer-Reviewed Journal.'
                  },
                  {
                    icon: Plane,
                    title: 'Arrival & Campus Care',
                    desc: 'Airport pickup in China, hostel registration, and ongoing student care from our Shenzhen team.'
                  }
                ].map((card, idx) => {
                  const Icon = card.icon;
                  return (
                    <div
                      key={idx}
                      onClick={() => navigateTo('about')}
                      className="bg-white rounded-2xl p-7 border border-slate-200/90 hover:border-[#1D4ED8] shadow-2xs hover:shadow-md transition cursor-pointer flex flex-col justify-between"
                    >
                      <div>
                        <Icon className="w-7 h-7 text-[#1D4ED8] mb-5 stroke-[1.8]" />
                        <h3 className="text-lg font-bold text-[#0B1F3A] mb-2.5">{card.title}</h3>
                        <p className="text-sm text-slate-600 leading-relaxed">{card.desc}</p>
                      </div>
                      <div className="pt-6">
                        <span className="text-xs font-bold text-[#1D4ED8] inline-flex items-center gap-1">
                          Learn More <ArrowRight className="w-3.5 h-3.5" />
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </section>

          {/* 5. IDP-STYLE HORIZONTAL IMAGE STRIPS ("You should also know") */}
          <section className="py-20 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="mb-10">
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0B1F3A] tracking-tight">
                You should also know
              </h2>
              <div className="w-12 h-1 bg-[#1D4ED8] rounded-full mt-2.5" />
            </div>

            <div className="space-y-4">
              {[
                {
                  title: 'Clinical Hospital Observerships',
                  desc: 'Gain hands-on hospital exposure in China through our clinical sister wing Square MedTrust.',
                  btn: 'Explore Programs',
                  image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=300&q=80',
                  action: () => navigateTo('about')
                },
                {
                  title: 'Free Academic Profile Evaluation',
                  desc: 'Get an instant university shortlist and scholarship assessment based on your SSC/HSC or Bachelor GPA.',
                  btn: 'Check Eligibility',
                  image: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=300&q=80',
                  action: () => navigateTo('contact')
                },
                {
                  title: 'Dhaka & Shenzhen Student Support',
                  desc: 'Meet our counselors in Mohakhali, Dhaka or connect directly with our academic desk in Shenzhen.',
                  btn: 'Book a Visit',
                  image: 'https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=300&q=80',
                  action: () => navigateTo('contact')
                }
              ].map((row, idx) => (
                <div
                  key={idx}
                  className="bg-[#F0F7FF] rounded-2xl p-5 sm:p-6 border border-blue-100 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6"
                >
                  <div className="flex items-center gap-5">
                    <div className="w-20 h-20 rounded-2xl overflow-hidden shrink-0 border-2 border-white shadow-xs bg-[#1D4ED8]">
                      <img src={row.image} alt={row.title} className="w-full h-full object-cover" />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-[#0B1F3A]">{row.title}</h3>
                      <p className="text-sm text-slate-600 mt-1 max-w-xl">{row.desc}</p>
                    </div>
                  </div>

                  <button
                    onClick={row.action}
                    className="shrink-0 bg-white hover:bg-[#1D4ED8] text-[#0B1F3A] hover:text-white border border-slate-300 hover:border-[#1D4ED8] text-xs sm:text-sm font-semibold px-6 py-2.5 rounded-full transition cursor-pointer inline-flex items-center gap-1.5"
                  >
                    {row.btn} <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))}
            </div>
          </section>

          {/* 6. COMPACT PARENT HOLDING ECOSYSTEM STRIP */}
          <section className="py-12 bg-[#0B1F3A] text-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
              <div>
                <div className="text-[11px] font-bold tracking-[0.18em] uppercase text-blue-400">
                  SQUARE MEDTECH PARENT ECOSYSTEM • 5 DIVISIONS
                </div>
                <p className="text-sm text-slate-300 mt-1">
                  MedTrust (Clinical Care) • Advisory (CRO) • JNLSMT (Journal) • Great Square (MedTech) •{' '}
                  <strong className="text-white">EduTrust (Global Education)</strong>
                </p>
              </div>
              <button
                onClick={() => navigateTo('contact')}
                className="bg-[#1D4ED8] hover:bg-[#2563EB] text-white text-xs sm:text-sm font-semibold px-6 py-3 rounded-full transition cursor-pointer shrink-0"
              >
                Talk to an Academic Advisor
              </button>
            </div>
          </section>
        </main>
      )}

      {/* ==================== PAGE 2: PROGRAMS & ABOUT ==================== */}
      {activePage === 'about' && (
        <main className="flex-grow">
          {/* Clean Image Split Header */}
          <section className="bg-[#F4F7FB] border-b border-slate-200/70 py-14">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-10 items-center">
              <div className="lg:col-span-7 space-y-4">
                <span className="text-xs font-bold tracking-widest uppercase text-[#1D4ED8]">
                  DIVISION 05 OF SQUARE MEDTECH
                </span>
                <h1 className="text-3xl sm:text-5xl font-extrabold text-[#0B1F3A] leading-tight">
                  Programs & Academic Pathways
                </h1>
                <p className="text-slate-600 text-base sm:text-lg max-w-2xl leading-relaxed">
                  Led by a multidisciplinary board of clinicians and biomedical engineers, Square EduTrust guides students into verified medical and health-science programs.
                </p>
              </div>
              <div className="lg:col-span-5">
                <img
                  src="https://images.unsplash.com/photo-1582719471384-894fbb16e074?auto=format&fit=crop&w=800&q=80"
                  alt="Medical University Laboratory"
                  className="w-full h-64 object-cover rounded-2xl shadow-md border-4 border-white"
                />
              </div>
            </div>
          </section>

          {/* Image-Based Program Cards Grid */}
          <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-10">
              <div>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0B1F3A]">Available Courses</h2>
                <div className="w-12 h-1 bg-[#1D4ED8] rounded-full mt-2" />
              </div>

              <div className="flex flex-wrap gap-2">
                {[
                  { id: 'all', label: 'All Programs' },
                  { id: 'undergraduate', label: 'MBBS & BDS' },
                  { id: 'postgraduate', label: 'Master’s & PhD' },
                  { id: 'biotech', label: 'Biomedical & Exchange' }
                ].map((f) => (
                  <button
                    key={f.id}
                    onClick={() => setProgramFilter(f.id)}
                    className={`px-4 py-2 rounded-full text-xs font-semibold transition cursor-pointer ${
                      programFilter === f.id
                        ? 'bg-[#1D4ED8] text-white'
                        : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                    }`}
                  >
                    {f.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-7">
              {filteredPrograms.map((prog, idx) => (
                <div
                  key={idx}
                  className="bg-white rounded-2xl overflow-hidden border border-slate-200 hover:border-[#1D4ED8] shadow-2xs hover:shadow-md transition flex flex-col justify-between"
                >
                  <div>
                    <div className="relative h-48 overflow-hidden">
                      <img
                        src={prog.image}
                        alt={prog.title}
                        className="w-full h-full object-cover"
                      />
                      <span className="absolute top-3 left-3 bg-[#1D4ED8] text-white text-xs font-bold px-3 py-1 rounded-full">
                        {prog.code}
                      </span>
                    </div>
                    <div className="p-6">
                      <div className="text-xs font-semibold text-[#1D4ED8] flex items-center gap-1.5 mb-2">
                        <Clock className="w-3.5 h-3.5" /> {prog.duration} • Intake: {prog.intake}
                      </div>
                      <h3 className="text-lg font-bold text-[#0B1F3A] mb-2">{prog.title}</h3>
                      <p className="text-sm text-slate-600 leading-relaxed">{prog.summary}</p>
                    </div>
                  </div>

                  <div className="px-6 pb-6 pt-2">
                    <button
                      onClick={() => navigateTo('contact')}
                      className="w-full py-2.5 px-4 rounded-full bg-blue-50 hover:bg-[#1D4ED8] text-[#1D4ED8] hover:text-white text-xs font-bold transition cursor-pointer inline-flex items-center justify-center gap-1.5"
                    >
                      Request University & Fee Details <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Compact FAQ Section */}
          <section className="py-16 bg-[#F8FAFC] border-t border-slate-100">
            <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="text-center mb-10">
                <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0B1F3A]">
                  Frequently Asked Questions
                </h2>
              </div>

              <div className="space-y-3">
                {faqs.map((item, idx) => (
                  <div key={idx} className="bg-white rounded-xl border border-slate-200 overflow-hidden">
                    <button
                      onClick={() => setOpenFaq(openFaq === idx ? -1 : idx)}
                      className="w-full px-6 py-4 text-left flex items-center justify-between gap-4 font-bold text-sm sm:text-base text-[#0B1F3A] cursor-pointer"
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

      {/* ==================== PAGE 3: CONTACT & ADVISORY ==================== */}
      {activePage === 'contact' && (
        <main className="flex-grow">
          <section className="bg-[#0B1F3A] text-white py-14">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <span className="text-xs font-bold tracking-widest uppercase text-blue-400">
                FREE STUDENT COUNSELLING
              </span>
              <h1 className="text-3xl sm:text-4xl font-extrabold mt-2">
                Book Your Free Academic Evaluation
              </h1>
              <p className="text-slate-300 mt-2 max-w-xl text-sm sm:text-base">
                Get personalized university options, tuition fees, and scholarship eligibility within 24 hours.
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
                      Thank you, <strong>{formData.fullName}</strong>. Our counselor will reach out to you on WhatsApp or Email shortly.
                    </p>
                    <button
                      onClick={() => setFormSubmitted(false)}
                      className="mt-2 px-6 py-2.5 rounded-full bg-[#1D4ED8] text-white text-sm font-semibold cursor-pointer"
                    >
                      Send Another Inquiry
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
                          WhatsApp Number *
                        </label>
                        <input
                          type="tel"
                          required
                          placeholder="+880 1XXX-XXXXXX"
                          value={formData.whatsapp}
                          onChange={(e) => setFormData({ ...formData, whatsapp: e.target.value })}
                          className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-sm focus:outline-none focus:border-[#1D4ED8]"
                        />
                      </div>
                    </div>

                    <div className="grid sm:grid-cols-2 gap-5">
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
                      <div>
                        <label className="block text-xs font-bold uppercase text-slate-700 mb-2">
                          Program of Interest *
                        </label>
                        <select
                          value={formData.targetProgram}
                          onChange={(e) => setFormData({ ...formData, targetProgram: e.target.value })}
                          className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-sm focus:outline-none focus:border-[#1D4ED8]"
                        >
                          <option>MBBS (English Medium)</option>
                          <option>BDS / Nursing Science</option>
                          <option>Biomedical Engineering / Medical AI</option>
                          <option>Master’s (MD / MS / MPH) or PhD</option>
                          <option>Clinical Hospital Observership</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-bold uppercase text-slate-700 mb-2">
                        Your GPA / Message
                      </label>
                      <textarea
                        rows={3}
                        placeholder="Share your SSC/HSC GPA or any questions..."
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-sm focus:outline-none focus:border-[#1D4ED8]"
                      />
                    </div>

                    <button
                      type="submit"
                      className="inline-flex items-center gap-2 bg-[#1D4ED8] hover:bg-[#1E40AF] text-white font-semibold px-8 py-3.5 rounded-full transition cursor-pointer"
                    >
                      <Send className="w-4 h-4" /> Submit Free Evaluation
                    </button>
                  </form>
                )}
              </div>

              {/* Right Offices */}
              <div className="lg:col-span-5 space-y-5">
                <div className="bg-[#F8FAFC] rounded-2xl p-6 border border-slate-200">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#1D4ED8]">
                    DHAKA REGIONAL OFFICE
                  </span>
                  <h3 className="text-lg font-bold text-[#0B1F3A] mt-1">Bangladesh Counseling Hub</h3>
                  <p className="text-sm text-slate-600 mt-2 flex items-start gap-2.5">
                    <MapPin className="w-4 h-4 text-[#1D4ED8] shrink-0 mt-1" />
                    Room No: 4, Level 11, Medona Tower, 28 Mohakhali C/A, Dhaka-1213
                  </p>
                </div>

                <div className="bg-[#0B1F3A] text-white rounded-2xl p-6">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-blue-400">
                    CHINA HEADQUARTERS
                  </span>
                  <h3 className="text-lg font-bold mt-1">Shenzhen University Desk</h3>
                  <div className="space-y-2.5 mt-3 text-sm text-slate-300">
                    <p className="flex items-start gap-2.5">
                      <MapPin className="w-4 h-4 text-blue-400 shrink-0 mt-1" />
                      436, Building D, No. 48 Gaofu Center, Bao’an District, Shenzhen, China (518000)
                    </p>
                    <p className="flex items-center gap-2.5">
                      <Phone className="w-4 h-4 text-blue-400 shrink-0" />
                      +86 198 1197 6744
                    </p>
                    <p className="flex items-center gap-2.5">
                      <Mail className="w-4 h-4 text-blue-400 shrink-0" />
                      edutrust@squaremedtech.com
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </main>
      )}

      {/* ==================== FOOTER ==================== */}
      <footer className="bg-[#0B1F3A] text-slate-300 border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8 pb-8 border-b border-slate-800">
            <EduTrustLogo light />
            <div className="flex flex-wrap gap-6 text-sm">
              <button onClick={() => navigateTo('home')} className="hover:text-white cursor-pointer">
                Home
              </button>
              <button onClick={() => navigateTo('about')} className="hover:text-white cursor-pointer">
                Programs & About
              </button>
              <button onClick={() => navigateTo('contact')} className="hover:text-white cursor-pointer">
                Free Counselling
              </button>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
            <div>© {new Date().getFullYear()} Square EduTrust • Division 05 of Square MedTech.</div>
            <div>www.squareedutrust.com • Shenzhen & Dhaka</div>
          </div>
        </div>
      </footer>
    </div>
  );
}