export const programsData = {
  en: [
    // MEDICAL, BDS & MEDTECH (4)
    {
      category: 'medical', code: 'Medical', badge: 'Classic Choice',
      title: 'MBBS (Medicine & Surgery)', duration: '5 Years Study + 1 Year Internship',
      intake: 'September / March', level: 'Bachelor’s Degree', medium: 'English',
      image: '/images/program-mbbs.jpg',
      summary: 'Become a qualified doctor at MOE-approved, WHO-listed Chinese universities with modern labs and real hospital clinical training.',
      whyStudy: 'Internationally recognized medical degree at affordable tuition fees.',
      highlights: [
        'Anatomy, Physiology, Pathology, Pharmacology & Surgery',
        'Hands-on hospital rotations with experienced doctors',
        'English-medium classes with basic Chinese for patient talk',
        'Guidance for licensing exams (BMDC, NMC, USMLE, PLAB)'
      ],
      eligibility: 'HSC / A-Level / 12th with strong grades in Biology, Chemistry & Physics.',
      careers: 'Hospital Physician, Surgeon, Medical Researcher, Public Health Specialist.'
    },
    {
      category: 'medical', code: 'Dentistry', badge: 'High Demand',
      title: 'BDS (Dentistry & Oral Care)', duration: '5 Years Study + 1 Year Internship',
      intake: 'September', level: 'Bachelor’s Degree', medium: 'English',
      image: '/images/program-bds.jpg',
      summary: 'Train as a dentist with modern dental simulation labs, oral surgery exposure, and clinical practice in university hospitals.',
      whyStudy: 'Strong global demand for skilled dental surgeons with high earning potential.',
      highlights: [
        'Dental Anatomy, Orthodontics, Oral Surgery & Prosthodontics',
        'Practical training with modern 3D dental chairs & X-ray labs',
        'Patient care internship in the final year',
        'Recognized pathway for dental licensing exams'
      ],
      eligibility: 'HSC / A-Level / 12th with Biology, Chemistry & Physics.',
      careers: 'Dental Surgeon, Orthodontist, Cosmetic Dentist, Private Clinic Owner.'
    },
    {
      category: 'medical', code: 'Pharmacy', badge: 'Popular Choice',
      title: 'Pharmacy (B.Pharm)', duration: '4 Years (B.Pharm) / 2–3 Years (M.Pharm)',
      intake: 'September', level: 'Bachelor’s & Master’s', medium: 'English',
      image: '/images/program-pharmacy.jpg',
      summary: 'Learn medicine formulation, drug safety, clinical pharmacy, and pharmaceutical research in China’s booming pharma industry.',
      whyStudy: 'Fast-growing global healthcare sector with opportunities in hospitals and pharma companies.',
      highlights: [
        'Pharmacology, Medicinal Chemistry & Drug Delivery',
        'Clinical pharmacy & hospital medication management',
        'Quality control & regulatory standards (GMP)',
        'Laboratory formulation & research projects'
      ],
      eligibility: 'HSC / A-Level / 12th with Chemistry and Biology.',
      careers: 'Clinical Pharmacist, Drug Safety Officer, Pharma R&D Scientist, Quality Assurance Manager.'
    },
    {
      category: 'medical', code: 'MedTech', badge: 'Trending',
      title: 'Biomedical Engineering', duration: '4 Years (B.Sc.) / 2–3 Years (M.Sc.)',
      intake: 'September', level: 'Bachelor’s & Master’s', medium: 'English',
      image: '/images/program-biomed.jpg',
      summary: 'Combine healthcare and engineering to design hospital machines, MRI/CT imaging tools, and smart diagnostic devices.',
      whyStudy: 'Perfect for students who love both medicine and modern technology.',
      highlights: [
        'Medical imaging, sensors, diagnostics & ICU equipment',
        'Biomaterials, prosthetics & wearable health devices',
        'Electronics, signal processing & human physiology',
        'Lab projects with real medical device technologies'
      ],
      eligibility: 'Science background with Physics, Math, and Chemistry (Biology is a plus).',
      careers: 'Biomedical Engineer, Medical Device Specialist, Hospital Tech Manager, R&D Engineer.'
    },
    // TRENDING TECH & AI (8)
    {
      category: 'tech', code: 'AI', badge: 'Most Popular',
      title: 'Artificial Intelligence (AI)', duration: '4 Years (B.Sc.) / 2–3 Years (M.Sc.)',
      intake: 'September', level: 'Bachelor’s & Master’s', medium: 'English',
      image: '/images/program-ai.jpg',
      summary: 'Master machine learning, deep learning, computer vision, and smart AI applications in one of the world’s top AI research countries.',
      whyStudy: 'Highest-growth tech field worldwide with top salaries and global remote jobs.',
      highlights: [
        'Python, Machine Learning, Neural Networks & NLP',
        'Computer vision & generative AI systems',
        'Real-world AI datasets & model deployment',
        'Research & internship opportunities in tech hubs'
      ],
      eligibility: 'Science background with Mathematics and Physics.',
      careers: 'AI Engineer, Machine Learning Developer, NLP Specialist, AI Researcher.'
    },
    {
      category: 'tech', code: 'Robotics', badge: 'High Demand',
      title: 'Robotics & Automation', duration: '4 Years (B.Sc.) / 2–3 Years (M.Sc.)',
      intake: 'September', level: 'Bachelor’s & Master’s', medium: 'English',
      image: '/images/program-robotics.jpg',
      summary: 'Build intelligent robots, drones, and automated smart-factory systems in China—the global leader in industrial robotics.',
      whyStudy: 'Hands-on future engineering career powering modern factories and smart machines.',
      highlights: [
        'Robotic arms, sensors, actuators & embedded systems',
        'Control theory, mechatronics & drone navigation',
        'Industrial automation & PLC programming',
        'Practical lab building & robotics competitions'
      ],
      eligibility: 'Science background with Mathematics and Physics.',
      careers: 'Robotics Engineer, Automation Specialist, Mechatronics Engineer, Drone Developer.'
    },
    {
      category: 'tech', code: 'Future Tech', badge: 'Fast Growing',
      title: 'EV & New Energy Engineering', duration: '4 Years (B.Sc.) / 2–3 Years (M.Sc.)',
      intake: 'September', level: 'Bachelor’s & Master’s', medium: 'English',
      image: '/images/program-ev.jpg',
      summary: 'Study electric cars, modern battery systems, solar power, and green energy directly from the global leader in EV technology.',
      whyStudy: 'Massive future job demand as the world shifts to electric vehicles and clean energy.',
      highlights: [
        'Electric vehicle motors, powertrains & charging systems',
        'Lithium-ion battery engineering & energy storage',
        'Solar, wind & smart green power grids',
        'Hands-on exposure to modern EV technology'
      ],
      eligibility: 'Science background with Mathematics, Physics & Chemistry.',
      careers: 'EV Design Engineer, Battery Specialist, Renewable Energy Engineer, Energy Consultant.'
    },
    {
      category: 'tech', code: 'Hardware', badge: 'Top Salary',
      title: 'Semiconductor & Chip Design', duration: '4 Years (B.Sc.) / 2–3 Years (M.Sc.)',
      intake: 'September', level: 'Bachelor’s & Master’s', medium: 'English',
      image: '/images/program-chip.jpg',
      summary: 'Learn how computer chips, processors, and electronic hardware are designed and manufactured for phones, cars, and AI servers.',
      whyStudy: 'Worldwide shortage of chip engineers makes this one of the highest-paying fields.',
      highlights: [
        'Microelectronics, circuit design & integrated chips (IC)',
        'Semiconductor physics & fabrication processes',
        'Hardware systems for AI, 5G & smart devices',
        'Chip simulation & electronic lab training'
      ],
      eligibility: 'Science background with strong Mathematics and Physics.',
      careers: 'IC Design Engineer, Semiconductor Process Engineer, Hardware Architect, R&D Specialist.'
    },
    {
      category: 'tech', code: 'Data', badge: 'Global Demand',
      title: 'Data Science', duration: '4 Years (B.Sc.) / 2 Years (M.Sc.)',
      intake: 'September / March', level: 'Bachelor’s & Master’s', medium: 'English',
      image: '/images/program-data.jpg',
      summary: 'Turn big data into smart business decisions using statistics, Python, SQL, visualization, and predictive analytics.',
      whyStudy: 'Every modern bank, hospital, and tech company hires data scientists.',
      highlights: [
        'Python, R, SQL & Big Data analytics',
        'Statistics, probability & predictive modeling',
        'Data visualization dashboards & business intelligence',
        'Real-world industry dataset projects'
      ],
      eligibility: 'Science or Commerce/IT background with Mathematics.',
      careers: 'Data Scientist, Data Analyst, BI Developer, Analytics Consultant.'
    },
    {
      category: 'tech', code: 'Security', badge: 'High Security',
      title: 'Cybersecurity', duration: '4 Years (B.Sc.) / 2 Years (M.Sc.)',
      intake: 'September / March', level: 'Bachelor’s & Master’s', medium: 'English',
      image: '/images/program-cyber.jpg',
      summary: 'Learn ethical hacking, network defense, and digital security to protect banks, apps, and websites from cyber attacks.',
      whyStudy: 'Zero unemployment risk globally with strong remote and international career options.',
      highlights: [
        'Ethical hacking, penetration testing & defense',
        'Cryptography, network security & firewalls',
        'Digital forensics & incident response',
        'Hands-on cybersecurity lab simulations'
      ],
      eligibility: 'Science or IT background with Mathematics.',
      careers: 'Cybersecurity Analyst, Ethical Hacker, Security Architect, SOC Engineer.'
    },
    {
      category: 'tech', code: 'Cloud', badge: 'Trending',
      title: 'Cloud Computing', duration: '4 Years (B.Sc.) / 2–3 Years (M.Sc.)',
      intake: 'September / March', level: 'Bachelor’s & Master’s', medium: 'English',
      image: '/images/program-cloud.jpg',
      summary: 'Learn how global apps, websites, and AI tools run on cloud servers, virtualization, Docker, and modern distributed systems.',
      whyStudy: 'Core backbone of modern internet businesses with high-paying DevOps roles.',
      highlights: [
        'Cloud architecture, virtualization & server clusters',
        'Containers (Docker/Kubernetes) & DevOps pipelines',
        'Scalable storage, load balancing & high availability',
        'Hands-on deployment of cloud web systems'
      ],
      eligibility: 'HSC / A-Level / 12th with Mathematics.',
      careers: 'Cloud Engineer, DevOps Engineer, Site Reliability Engineer (SRE), Solutions Architect.'
    },
    {
      category: 'tech', code: 'Smart Tech', badge: 'Emerging',
      title: 'Internet of Things (IoT)', duration: '4 Years (B.Sc.) / 2–3 Years (M.Sc.)',
      intake: 'September', level: 'Bachelor’s & Master’s', medium: 'English',
      image: '/images/program-iot.jpg',
      summary: 'Connect smart sensors, appliances, wearables, and city infrastructure to the internet for real-time monitoring and control.',
      whyStudy: 'Powering smart homes, smart hospitals, agriculture, and next-gen cities.',
      highlights: [
        'Embedded sensors, microcontrollers & wireless protocols',
        'Smart home, smart agriculture & industrial IoT systems',
        'Edge computing & cloud data integration',
        'Hands-on hardware + software prototype building'
      ],
      eligibility: 'Science background with Mathematics and Physics.',
      careers: 'IoT Engineer, Embedded Systems Developer, Smart Device Architect, Network Specialist.'
    },
    // ENGINEERING & CS/IT (8)
    {
      category: 'conventional', code: 'Core Tech', badge: 'Popular',
      title: 'Computer Science (CS)', duration: '4 Years (B.Sc.) / 2–3 Years (M.Sc.)',
      intake: 'September / March', level: 'Bachelor’s & Master’s', medium: 'English',
      image: '/images/program-cs.jpg',
      summary: 'Build a strong foundation in programming, algorithms, data structures, and computing theory at top Chinese universities.',
      whyStudy: 'The most versatile tech degree with job opportunities in every country.',
      highlights: [
        'C/C++, Java, Python & problem solving',
        'Data structures, algorithms & operating systems',
        'Computer architecture & database systems',
        'Team coding projects & final-year thesis'
      ],
      eligibility: 'HSC / A-Level / 12th with Mathematics.',
      careers: 'Software Developer, Computer Scientist, Systems Engineer, Tech Lead.'
    },
    {
      category: 'conventional', code: 'Core IT', badge: 'Global Career',
      title: 'Information Technology (IT)', duration: '4 Years (B.Sc.) / 2–3 Years (M.Sc.)',
      intake: 'September / March', level: 'Bachelor’s & Master’s', medium: 'English',
      image: '/images/program-it.jpg',
      summary: 'Focus on computer networks, enterprise databases, web systems, and managing IT infrastructure for modern companies.',
      whyStudy: 'Practical degree with high global demand for skilled IT administrators and analysts.',
      highlights: [
        'Computer networking, routing & server administration',
        'Database management & web application deployment',
        'IT project management & system troubleshooting',
        'Practical lab work with enterprise tools'
      ],
      eligibility: 'HSC / A-Level / 12th with Mathematics.',
      careers: 'Network Engineer, System Administrator, IT Consultant, Database Admin.'
    },
    {
      category: 'conventional', code: 'Software', badge: 'High Demand',
      title: 'Software Engineering', duration: '4 Years (B.Sc.) / 2–3 Years (M.Sc.)',
      intake: 'September / March', level: 'Bachelor’s & Master’s', medium: 'English',
      image: '/images/program-software.jpg',
      summary: 'Focused on real-world app development, full-stack web engineering, software testing, and building scalable digital products.',
      whyStudy: 'Direct, practical pathway to becoming a professional software developer.',
      highlights: [
        'Full-stack web & mobile app development',
        'Software architecture, Agile & team workflows',
        'Automated testing, QA & debugging techniques',
        'Industry-style capstone software projects'
      ],
      eligibility: 'HSC / A-Level / 12th with Mathematics.',
      careers: 'Full-Stack Developer, Mobile App Engineer, QA Engineer, Product Engineer.'
    },
    {
      category: 'conventional', code: 'Engineering', badge: 'Classic Choice',
      title: 'Electrical Engineering (EEE)', duration: '4 Years (B.Sc.) / 2–3 Years (M.Sc.)',
      intake: 'September', level: 'Bachelor’s & Master’s', medium: 'English',
      image: '/images/program-eee.jpg',
      summary: 'Study power systems, electronics, circuit design, and control engineering for industries, telecom, and energy grids.',
      whyStudy: 'Strong, respected foundation for careers across energy, tech, and manufacturing.',
      highlights: [
        'Electrical circuits, power generation & smart grids',
        'Analog/digital electronics & microcontrollers',
        'Signal processing, telecom & control systems',
        'Hands-on electrical lab & testing practice'
      ],
      eligibility: 'Science background with Mathematics and Physics.',
      careers: 'Electrical Engineer, Power Plant Engineer, Electronics Engineer, Telecom Specialist.'
    },
    {
      category: 'conventional', code: 'Engineering', badge: 'Evergreen',
      title: 'Mechanical Engineering', duration: '4 Years (B.Sc.) / 2–3 Years (M.Sc.)',
      intake: 'September', level: 'Bachelor’s & Master’s', medium: 'English',
      image: '/images/program-mechanical.jpg',
      summary: 'Learn how machines, engines, and industrial systems are designed, modeled, and manufactured.',
      whyStudy: 'Evergreen engineering field with demand in automotive, aerospace, and factories.',
      highlights: [
        'CAD/CAM 3D design, drafting & machine drawing',
        'Thermodynamics, fluid mechanics & materials science',
        'Manufacturing processes & CNC machinery',
        'Workshop & industrial design projects'
      ],
      eligibility: 'Science background with Mathematics and Physics.',
      careers: 'Mechanical Engineer, Design Engineer, Automotive Engineer, Operations Manager.'
    },
    {
      category: 'conventional', code: 'Engineering', badge: 'Infrastructure',
      title: 'Civil Engineering', duration: '4 Years (B.Sc.) / 2–3 Years (M.Sc.)',
      intake: 'September', level: 'Bachelor’s & Master’s', medium: 'English',
      image: '/images/program-civil.jpg',
      summary: 'Study structural design, bridges, skyscrapers, highways, and smart urban infrastructure in China.',
      whyStudy: 'China is world-renowned for mega-projects, bridges, and modern cities.',
      highlights: [
        'Structural analysis, concrete & steel design',
        'Surveying, geotechnical & highway engineering',
        'CAD/BIM modeling & construction management',
        'Site engineering & sustainable city planning'
      ],
      eligibility: 'Science background with Mathematics and Physics.',
      careers: 'Civil Engineer, Structural Engineer, Construction Manager, Urban Planner.'
    },
    {
      category: 'conventional', code: 'Engineering', badge: 'Industrial',
      title: 'Chemical Engineering', duration: '4 Years (B.Sc.) / 2–3 Years (M.Sc.)',
      intake: 'September', level: 'Bachelor’s & Master’s', medium: 'English',
      image: '/images/program-chemical.jpg',
      summary: 'Learn industrial chemistry, materials science, pharmaceuticals, and clean chemical process engineering.',
      whyStudy: 'Key degree for pharma, energy, polymers, and sustainable manufacturing.',
      highlights: [
        'Chemical reaction engineering & thermodynamics',
        'Pharmaceutical & polymer processing',
        'Environmental safety & green chemical processes',
        'Modern laboratory experiments & plant simulation'
      ],
      eligibility: 'Science background with Mathematics, Physics & Chemistry.',
      careers: 'Process Engineer, Pharma Production Engineer, Materials Scientist, Safety Officer.'
    },
    {
      category: 'conventional', code: 'Design', badge: 'Creative Tech',
      title: 'Architecture & Urban Design', duration: '5 Years (B.Arch) / 2–3 Years (M.Arch)',
      intake: 'September', level: 'Bachelor’s & Master’s', medium: 'English',
      image: '/images/program-architecture.jpg',
      summary: 'Design modern buildings, eco-friendly campuses, and smart city spaces inspired by China’s iconic skyline.',
      whyStudy: 'Great blend of creativity, engineering, and 3D digital design.',
      highlights: [
        'Architectural drawing, 3D modeling & BIM software',
        'Sustainable green buildings & interior planning',
        'Urban landscape & smart city design studios',
        'Portfolio-based studio projects & reviews'
      ],
      eligibility: 'HSC / A-Level / 12th (basic drawing/design interest is a plus).',
      careers: 'Architect, Urban Designer, Interior Architect, 3D Visualization Specialist.'
    },
    // BUSINESS, TRADE & TOURISM (4)
    {
      category: 'business', code: 'Bachelor’s', badge: 'Popular',
      title: 'BBA (Business Administration)', duration: '4 Years (Bachelor’s)',
      intake: 'September / March', level: 'Undergraduate (Bachelor’s)', medium: 'English',
      image: '/images/program-bba.jpg',
      summary: 'Build a strong undergraduate business foundation in Marketing, Finance, Accounting, and Human Resource Management.',
      whyStudy: 'Ideal first degree for college graduates aiming for corporate careers or startups.',
      highlights: [
        'Core majors: Marketing, Finance, Accounting & HR',
        'Business communication, economics & leadership',
        'Digital business & practical case studies',
        'Team presentations & startup project pitching'
      ],
      eligibility: 'HSC / A-Level / 12th from any background (Commerce, Science, or Arts).',
      careers: 'Marketing Executive, Financial Analyst, HR Officer, Business Development Executive.'
    },
    {
      category: 'business', code: 'Master’s', badge: 'Leadership',
      title: 'MBA (Master of Business Admin)', duration: '2 Years (Master’s)',
      intake: 'September / March', level: 'Postgraduate (Master’s)', medium: 'English',
      image: '/images/program-mba.jpg',
      summary: 'Advance your career with a global Master’s in Strategic Management, Corporate Finance, International Marketing, or Supply Chain.',
      whyStudy: 'Designed for graduates and professionals moving into senior management roles.',
      highlights: [
        'Specializations: Strategy, Finance, Marketing & Supply Chain',
        'Global business case studies & executive decision-making',
        'Cross-border business networking in China',
        'Master’s thesis & practical consulting project'
      ],
      eligibility: 'Bachelor’s degree in any discipline (some universities prefer 1–2 years work experience).',
      careers: 'Business Manager, Operations Director, Strategy Consultant, Corporate Entrepreneur.'
    },
    {
      category: 'business', code: 'Trade', badge: 'High Demand',
      title: 'International Business & Trade', duration: '4 Years (Bachelor’s) / 2 Years (Master’s)',
      intake: 'September / March', level: 'Bachelor’s & Master’s', medium: 'English',
      image: '/images/program-business.jpg',
      summary: 'Learn global import/export, supply chain, and cross-border e-commerce directly inside the world’s largest manufacturing hub.',
      whyStudy: 'Perfect for future exporters, importers, and global trade managers.',
      highlights: [
        'Import/Export rules, customs & global logistics',
        'Cross-border E-Commerce & Alibaba-style trade',
        'International finance, pricing & negotiation',
        'Supply chain & sourcing strategies in China'
      ],
      eligibility: 'HSC / A-Level / 12th from any background.',
      careers: 'Export-Import Manager, Supply Chain Analyst, E-Commerce Specialist, Trade Executive.'
    },
    {
      category: 'business', code: 'Hospitality', badge: 'Global Service',
      title: 'Tourism & Hospitality Management', duration: '4 Years (Bachelor’s) / 2 Years (Master’s)',
      intake: 'September / March', level: 'Bachelor’s & Master’s', medium: 'English',
      image: '/images/program-tourism.jpg',
      summary: 'Study international hotel management, tourism operations, event planning, and luxury customer service.',
      whyStudy: 'Fast-growing global industry with exciting international travel and career paths.',
      highlights: [
        'Hotel & resort operations, front-office & F&B management',
        'International tourism planning & airline hospitality',
        'Event, conference & luxury service management',
        'Practical communication & guest-service training'
      ],
      eligibility: 'HSC / A-Level / 12th from any background.',
      careers: 'Hotel Manager, Tourism Officer, Event Coordinator, Airline Hospitality Executive.'
    },
    // CHINESE LANGUAGE (1)
    {
      category: 'language', code: 'Language', badge: 'Most Popular',
      title: 'Chinese Language Program', duration: '6 Months or 1 Year',
      intake: 'March / September', level: 'Non-Degree / Foundation', medium: 'Chinese (Beginner Friendly)',
      image: '/images/program-language.jpg',
      summary: 'Learn to speak, read, and write Mandarin easily from zero. The best first step before starting a degree or winning a scholarship in China.',
      whyStudy: 'Opens doors to scholarships, part-time opportunities, and top Chinese universities.',
      highlights: [
        'Daily speaking, listening, reading & writing practice',
        'HSK exam preparation (Level 1 to Level 4/5)',
        'Chinese culture, campus tours & real-life communication',
        'Easy pathway to upgrade into a degree with scholarship'
      ],
      eligibility: 'High school graduate (HSC / A-Level / 12th) or college student. No prior Chinese needed.',
      careers: 'Translator, International Trade Coordinator, Scholarship Degree Student, Corporate Liaison.'
    }
  ],

  bn: [
    // MEDICAL, BDS & MEDTECH (4)
    {
      category: 'medical', code: 'মেডিকেল', badge: 'ক্লাসিক চয়েস',
      title: 'MBBS (মেডিসিন ও সার্জারি)', duration: '৫ বছর পড়াশোনা + ১ বছর ইন্টার্নশিপ',
      intake: 'সেপ্টেম্বর / মার্চ', level: 'ব্যাচেলর ডিগ্রি', medium: 'ইংরেজি',
      image: '/images/program-mbbs.jpg',
      summary: 'আধুনিক ল্যাব ও বাস্তব হাসপাতাল ক্লিনিক্যাল ট্রেনিংসহ চীনের MOE অনুমোদিত ও WHO তালিকাভুক্ত বিশ্ববিদ্যালয়ে দক্ষ ডাক্তার হন।',
      whyStudy: 'সাশ্রয়ী টিউশন ফিতে আন্তর্জাতিকভাবে স্বীকৃত মেডিকেল ডিগ্রি।',
      highlights: [
        'অ্যানাটমি, ফিজিওলজি, প্যাথলজি, ফার্মাকোলজি ও সার্জারি',
        'অভিজ্ঞ ডাক্তারদের সাথে হাতে-কলমে হাসপাতাল রোটেশন',
        'ইংরেজি মাধ্যমে ক্লাস ও রোগীর সাথে কথা বলার জন্য বেসিক চাইনিজ',
        'লাইসেন্সিং পরীক্ষার গাইডলাইন (BMDC, NMC, USMLE, PLAB)'
      ],
      eligibility: 'জীববিজ্ঞান, রসায়ন ও পদার্থবিজ্ঞানসহ HSC / A-Level / দ্বাদশ শ্রেণি।',
      careers: 'হাসপাতাল চিকিৎসক, সার্জন, মেডিকেল গবেষক, জনস্বাস্থ্য বিশেষজ্ঞ।'
    },
    {
      category: 'medical', code: 'ডেন্টিস্ট্রি', badge: 'হাই ডিমান্ড',
      title: 'BDS (ডেন্টিস্ট্রি ও ওরাল কেয়ার)', duration: '৫ বছর পড়াশোনা + ১ বছর ইন্টার্নশিপ',
      intake: 'সেপ্টেম্বর', level: 'ব্যাচেলর ডিগ্রি', medium: 'ইংরেজি',
      image: '/images/program-bds.jpg',
      summary: 'আধুনিক ডেন্টাল সিমুলেশন ল্যাব, ওরাল সার্জারি এবং বিশ্ববিদ্যালয় হাসপাতালে ক্লিনিক্যাল প্র্যাকটিসের মাধ্যমে ডেন্টিস্ট হন।',
      whyStudy: 'বিশ্বজুড়ে দক্ষ ডেন্টাল সার্জনদের ব্যাপক চাহিদা ও উচ্চ আয়ের সুযোগ।',
      highlights: [
        'ডেন্টাল অ্যানাটমি, অর্থোডন্টিকস, ওরাল সার্জারি ও প্রোস্থোডন্টিকস',
        'আধুনিক 3D ডেন্টাল চেয়ার ও এক্স-রে ল্যাবে প্র্যাকটিক্যাল ট্রেনিং',
        'শেষ বছরে সরাসরি রোগী সেবার ইন্টার্নশিপ',
        'ডেন্টাল লাইসেন্সিং পরীক্ষার স্বীকৃত পথ'
      ],
      eligibility: 'জীববিজ্ঞান, রসায়ন ও পদার্থবিজ্ঞানসহ HSC / A-Level / দ্বাদশ শ্রেণি।',
      careers: 'ডেন্টাল সার্জন, অর্থোডন্টিস্ট, কসমেটিক ডেন্টিস্ট, প্রাইভেট ক্লিনিক মালিক।'
    },
    {
      category: 'medical', code: 'ফার্মেসি', badge: 'জনপ্রিয় পছন্দ',
      title: 'ফার্মেসি (B.Pharm)', duration: '৪ বছর (B.Pharm) / ২–৩ বছর (M.Pharm)',
      intake: 'সেপ্টেম্বর', level: 'ব্যাচেলর ও মাস্টার্স', medium: 'ইংরেজি',
      image: '/images/program-pharmacy.jpg',
      summary: 'চীনের দ্রুত বর্ধনশীল ফার্মা ইন্ডাস্ট্রিতে ওষুধ তৈরি, ড্রাগ সেফটি, ক্লিনিক্যাল ফার্মেসি ও ফার্মাসিউটিক্যাল রিসার্চ শিখুন।',
      whyStudy: 'হাসপাতাল ও ফার্মা কোম্পানিতে দ্রুত বর্ধনশীল গ্লোবাল হেলথকেয়ার সেক্টর।',
      highlights: [
        'ফার্মাকোলজি, মেডিসিনাল কেমিস্ট্রি ও ড্রাগ ডেলিভারি',
        'ক্লিনিক্যাল ফার্মেসি ও হাসপাতাল মেডিকেশন ম্যানেজমেন্ট',
        'কোয়ালিটি কন্ট্রোল ও রেগুলেটরি স্ট্যান্ডার্ড (GMP)',
        'ল্যাবরেটরি ফর্মুলেশন ও রিসার্চ প্রজেক্ট'
      ],
      eligibility: 'রসায়ন ও জীববিজ্ঞানসহ HSC / A-Level / দ্বাদশ শ্রেণি।',
      careers: 'ক্লিনিক্যাল ফার্মাসিস্ট, ড্রাগ সেফটি অফিসার, ফার্মা R&D বিজ্ঞানী, কোয়ালিটি অ্যাস্যুরেন্স ম্যানেজার।'
    },
    {
      category: 'medical', code: 'মেডটেক', badge: 'ট্রেন্ডিং',
      title: 'বায়োমেডিকেল ইঞ্জিনিয়ারিং', duration: '৪ বছর (B.Sc.) / ২–৩ বছর (M.Sc.)',
      intake: 'সেপ্টেম্বর', level: 'ব্যাচেলর ও মাস্টার্স', medium: 'ইংরেজি',
      image: '/images/program-biomed.jpg',
      summary: 'হাসপাতালের মেশিন, MRI/CT ইমেজিং টুল ও স্মার্ট ডায়াগনস্টিক ডিভাইস ডিজাইন করতে স্বাস্থ্যসেবা ও ইঞ্জিনিয়ারিং যুক্ত করুন।',
      whyStudy: 'যারা চিকিৎসা ও আধুনিক প্রযুক্তি দুটোই ভালোবাসেন তাদের জন্য সেরা।',
      highlights: [
        'মেডিকেল ইমেজিং, সেন্সর, ডায়াগনস্টিক ও ICU যন্ত্রপাতি',
        'বায়োম্যাটেরিয়াল, প্রস্থেটিক্স ও ওয়্যারেবল হেলথ ডিভাইস',
        'ইলেকট্রনিক্স, সিগন্যাল প্রসেসিং ও হিউম্যান ফিজিওলজি',
        'বাস্তব মেডিকেল ডিভাইস নিয়ে ল্যাব প্রজেক্ট'
      ],
      eligibility: 'পদার্থবিজ্ঞান, গণিত ও রসায়নসহ বিজ্ঞান বিভাগ (জীববিজ্ঞান থাকলে ভালো)।',
      careers: 'বায়োমেডিকেল ইঞ্জিনিয়ার, মেডিকেল ডিভাইস স্পেশালিস্ট, হাসপাতাল টেক ম্যানেজার, R&D ইঞ্জিনিয়ার।'
    },
    // TRENDING TECH & AI (8)
    {
      category: 'tech', code: 'AI', badge: 'সর্বাধিক জনপ্রিয়',
      title: 'আর্টিফিশিয়াল ইন্টেলিজেন্স (AI)', duration: '৪ বছর (B.Sc.) / ২–৩ বছর (M.Sc.)',
      intake: 'সেপ্টেম্বর', level: 'ব্যাচেলর ও মাস্টার্স', medium: 'ইংরেজি',
      image: '/images/program-ai.jpg',
      summary: 'বিশ্বের শীর্ষ AI গবেষণা দেশগুলোর একটিতে মেশিন লার্নিং, ডিপ লার্নিং, কম্পিউটার ভিশন ও স্মার্ট AI অ্যাপ্লিকেশন শিখুন।',
      whyStudy: 'সর্বোচ্চ বেতন ও গ্লোবাল রিমোট জবসহ বিশ্বের সবচেয়ে দ্রুত বর্ধনশীল টেক ফিল্ড।',
      highlights: [
        'পাইথন, মেশিন লার্নিং, নিউরাল নেটওয়ার্ক ও NLP',
        'কম্পিউটার ভিশন ও জেনারেটিভ AI সিস্টেম',
        'বাস্তব AI ডেটাসেট ও মডেল ডেপ্লয়মেন্ট',
        'টেক হাবে রিসার্চ ও ইন্টার্নশিপের সুযোগ'
      ],
      eligibility: 'গণিত ও পদার্থবিজ্ঞানসহ বিজ্ঞান বিভাগ।',
      careers: 'AI ইঞ্জিনিয়ার, মেশিন লার্নিং ডেভেলপার, NLP স্পেশালিস্ট, AI গবেষক।'
    },
    {
      category: 'tech', code: 'রোবোটিক্স', badge: 'হাই ডিমান্ড',
      title: 'রোবোটিক্স ও অটোমেশন', duration: '৪ বছর (B.Sc.) / ২–৩ বছর (M.Sc.)',
      intake: 'সেপ্টেম্বর', level: 'ব্যাচেলর ও মাস্টার্স', medium: 'ইংরেজি',
      image: '/images/program-robotics.jpg',
      summary: 'ইন্ডাস্ট্রিয়াল রোবোটিক্সে বিশ্বনেতা চীনে বসে বুদ্ধিমান রোবট, ড্রোন ও অটোমেটেড স্মার্ট-ফ্যাক্টরি সিস্টেম তৈরি করুন।',
      whyStudy: 'আধুনিক ফ্যাক্টরি ও স্মার্ট মেশিন পরিচালনার হাতে-কলমে ফিউচার ইঞ্জিনিয়ারিং ক্যারিয়ার।',
      highlights: [
        'রোবোটিক আর্ম, সেন্সর, অ্যাকচুয়েটর ও এমবেডেড সিস্টেম',
        'কন্ট্রোল থিওরি, মেকাট্রনিক্স ও ড্রোন নেভিগেশন',
        'ইন্ডাস্ট্রিয়াল অটোমেশন ও PLC প্রোগ্রামিং',
        'প্র্যাকটিক্যাল ল্যাব বিল্ডিং ও রোবোটিক্স প্রতিযোগিতা'
      ],
      eligibility: 'গণিত ও পদার্থবিজ্ঞানসহ বিজ্ঞান বিভাগ।',
      careers: 'রোবোটিক্স ইঞ্জিনিয়ার, অটোমেশন স্পেশালিস্ট, মেকাট্রনিক্স ইঞ্জিনিয়ার, ড্রোন ডেভেলপার।'
    },
    {
      category: 'tech', code: 'ফিউচার টেক', badge: 'দ্রুত বর্ধনশীল',
      title: 'EV ও নিউ এনার্জি ইঞ্জিনিয়ারিং', duration: '৪ বছর (B.Sc.) / ২–৩ বছর (M.Sc.)',
      intake: 'সেপ্টেম্বর', level: 'ব্যাচেলর ও মাস্টার্স', medium: 'ইংরেজি',
      image: '/images/program-ev.jpg',
      summary: 'EV প্রযুক্তির বিশ্বনেতার কাছ থেকে সরাসরি ইলেকট্রিক গাড়ি, আধুনিক ব্যাটারি সিস্টেম, সোলার পাওয়ার ও গ্রিন এনার্জি পড়ুন।',
      whyStudy: 'বিশ্ব ইলেকট্রিক গাড়ি ও ক্লিন এনার্জির দিকে যাওয়ায় বিশাল চাকরির চাহিদা।',
      highlights: [
        'ইলেকট্রিক গাড়ির মোটর, পাওয়ারট্রেন ও চার্জিং সিস্টেম',
        'লিথিয়াম-আয়ন ব্যাটারি ইঞ্জিনিয়ারিং ও এনার্জি স্টোরেজ',
        'সোলার, বায়ু ও স্মার্ট গ্রিন পাওয়ার গ্রিড',
        'আধুনিক EV প্রযুক্তির হাতে-কলমে অভিজ্ঞতা'
      ],
      eligibility: 'গণিত, পদার্থবিজ্ঞান ও রসায়নসহ বিজ্ঞান বিভাগ।',
      careers: 'EV ডিজাইন ইঞ্জিনিয়ার, ব্যাটারি স্পেশালিস্ট, নবায়নযোগ্য শক্তি ইঞ্জিনিয়ার, এনার্জি কনসালটেন্ট।'
    },
    {
      category: 'tech', code: 'হার্ডওয়্যার', badge: 'সর্বোচ্চ বেতন',
      title: 'সেমিকন্ডাক্টর ও চিপ ডিজাইন', duration: '৪ বছর (B.Sc.) / ২–৩ বছর (M.Sc.)',
      intake: 'সেপ্টেম্বর', level: 'ব্যাচেলর ও মাস্টার্স', medium: 'ইংরেজি',
      image: '/images/program-chip.jpg',
      summary: 'ফোন, গাড়ি ও AI সার্ভারের জন্য কম্পিউটার চিপ, প্রসেসর ও ইলেকট্রনিক হার্ডওয়্যার কীভাবে ডিজাইন ও তৈরি হয় তা শিখুন।',
      whyStudy: 'বিশ্বজুড়ে চিপ ইঞ্জিনিয়ারের সংকট থাকায় এটি সর্বোচ্চ আয়ের একটি ক্ষেত্র।',
      highlights: [
        'মাইক্রোইলেকট্রনিক্স, সার্কিট ডিজাইন ও ইন্টিগ্রেটেড চিপ (IC)',
        'সেমিকন্ডাক্টর ফিজিক্স ও ফ্যাব্রিকেশন প্রক্রিয়া',
        'AI, 5G ও স্মার্ট ডিভাইসের জন্য হার্ডওয়্যার সিস্টেম',
        'চিপ সিমুলেশন ও ইলেকট্রনিক ল্যাব ট্রেনিং'
      ],
      eligibility: 'গণিত ও পদার্থবিজ্ঞানে ভালো দক্ষতাসহ বিজ্ঞান বিভাগ।',
      careers: 'IC ডিজাইন ইঞ্জিনিয়ার, সেমিকন্ডাক্টর প্রসেস ইঞ্জিনিয়ার, হার্ডওয়্যার আর্কিটেক্ট, R&D স্পেশালিস্ট।'
    },
    {
      category: 'tech', code: 'ডেটা', badge: 'গ্লোবাল ডিমান্ড',
      title: 'ডেটা সায়েন্স', duration: '৪ বছর (B.Sc.) / ২ বছর (M.Sc.)',
      intake: 'সেপ্টেম্বর / মার্চ', level: 'ব্যাচেলর ও মাস্টার্স', medium: 'ইংরেজি',
      image: '/images/program-data.jpg',
      summary: 'পরিসংখ্যান, পাইথন, SQL, ভিজ্যুয়ালাইজেশন ও প্রেডিক্টিভ অ্যানালিটিক্স ব্যবহার করে বিগ ডেটাকে স্মার্ট বিজনেস সিদ্ধান্তে রূপান্তর করুন।',
      whyStudy: 'প্রতিটি আধুনিক ব্যাংক, হাসপাতাল ও টেক কোম্পানি ডেটা সায়েন্টিস্ট নিয়োগ দেয়।',
      highlights: [
        'পাইথন, R, SQL ও বিগ ডেটা অ্যানালিটিক্স',
        'পরিসংখ্যান, প্রবাবিলিটি ও প্রেডিক্টিভ মডেলিং',
        'ডেটা ভিজ্যুয়ালাইজেশন ড্যাশবোর্ড ও বিজনেস ইন্টেলিজেন্স',
        'বাস্তব ইন্ডাস্ট্রি ডেটাসেট প্রজেক্ট'
      ],
      eligibility: 'গণিতসহ বিজ্ঞান বা কমার্স/IT বিভাগ।',
      careers: 'ডেটা সায়েন্টিস্ট, ডেটা অ্যানালিস্ট, BI ডেভেলপার, অ্যানালিটিক্স কনসালটেন্ট।'
    },
    {
      category: 'tech', code: 'সিকিউরিটি', badge: 'হাই সিকিউরিটি',
      title: 'সাইবার সিকিউরিটি', duration: '৪ বছর (B.Sc.) / ২ বছর (M.Sc.)',
      intake: 'সেপ্টেম্বর / মার্চ', level: 'ব্যাচেলর ও মাস্টার্স', medium: 'ইংরেজি',
      image: '/images/program-cyber.jpg',
      summary: 'সাইবার হামলা থেকে ব্যাংক, অ্যাপ ও ওয়েবসাইট সুরক্ষিত রাখতে এথিক্যাল হ্যাকিং, নেটওয়ার্ক ডিফেন্স ও ডিজিটাল সিকিউরিটি শিখুন।',
      whyStudy: 'রিমোট ও আন্তর্জাতিক ক্যারিয়ারের সুযোগসহ বিশ্বজুড়ে শূন্য বেকারত্ব ঝুঁকি।',
      highlights: [
        'এথিক্যাল হ্যাকিং, পেনিট্রেশন টেস্টিং ও ডিফেন্স',
        'ক্রিপ্টোগ্রাফি, নেটওয়ার্ক সিকিউরিটি ও ফায়ারওয়াল',
        'ডিজিটাল ফরেনসিক্স ও ইনসিডেন্ট রেসপন্স',
        'হাতে-কলমে সাইবার সিকিউরিটি ল্যাব সিমুলেশন'
      ],
      eligibility: 'গণিতসহ বিজ্ঞান বা IT বিভাগ।',
      careers: 'সাইবার সিকিউরিটি অ্যানালিস্ট, এথিক্যাল হ্যাকার, সিকিউরিটি আর্কিটেক্ট, SOC ইঞ্জিনিয়ার।'
    },
    {
      category: 'tech', code: 'ক্লাউড', badge: 'ট্রেন্ডিং',
      title: 'ক্লাউড কম্পিউটিং', duration: '৪ বছর (B.Sc.) / ২–৩ বছর (M.Sc.)',
      intake: 'সেপ্টেম্বর / মার্চ', level: 'ব্যাচেলর ও মাস্টার্স', medium: 'ইংরেজি',
      image: '/images/program-cloud.jpg',
      summary: 'বিশ্বের অ্যাপ, ওয়েবসাইট ও AI টুলগুলো কীভাবে ক্লাউড সার্ভার, ভার্চুয়ালাইজেশন, Docker ও ডিস্ট্রিবিউটেড সিস্টেমে চলে তা শিখুন।',
      whyStudy: 'উচ্চ বেতনের DevOps রোলের সাথে আধুনিক ইন্টারনেট ব্যবসার মূল মেরুদণ্ড।',
      highlights: [
        'ক্লাউড আর্কিটেকচার, ভার্চুয়ালাইজেশন ও সার্ভার ক্লাস্টার',
        'কন্টেইনার (Docker/Kubernetes) ও DevOps পাইপলাইন',
        'স্কেলেবল স্টোরেজ, লোড ব্যালেন্সিং ও হাই অ্যাভেইলেবিলিটি',
        'ক্লাউড ওয়েব সিস্টেমের হাতে-কলমে ডেপ্লয়মেন্ট'
      ],
      eligibility: 'গণিতসহ HSC / A-Level / দ্বাদশ শ্রেণি।',
      careers: 'ক্লাউড ইঞ্জিনিয়ার, DevOps ইঞ্জিনিয়ার, SRE, সলিউশন আর্কিটেক্ট।'
    },
    {
      category: 'tech', code: 'স্মার্ট টেক', badge: 'উদীয়মান',
      title: 'ইন্টারনেট অফ থিংস (IoT)', duration: '৪ বছর (B.Sc.) / ২–৩ বছর (M.Sc.)',
      intake: 'সেপ্টেম্বর', level: 'ব্যাচেলর ও মাস্টার্স', medium: 'ইংরেজি',
      image: '/images/program-iot.jpg',
      summary: 'রিয়েল-টাইম মনিটরিং ও কন্ট্রোলের জন্য স্মার্ট সেন্সর, যন্ত্রপাতি ও শহরের অবকাঠামোকে ইন্টারনেটের সাথে যুক্ত করুন।',
      whyStudy: 'স্মার্ট হোম, স্মার্ট হাসপাতাল, কৃষি ও আগামী প্রজন্মের শহরের মূল শক্তি।',
      highlights: [
        'এমবেডেড সেন্সর, মাইক্রোকন্ট্রোলার ও ওয়্যারলেস প্রোটোকল',
        'স্মার্ট হোম, স্মার্ট কৃষি ও ইন্ডাস্ট্রিয়াল IoT সিস্টেম',
        'এজ কম্পিউটিং ও ক্লাউড ডেটা ইন্টিগ্রেশন',
        'হাতে-কলমে হার্ডওয়্যার + সফটওয়্যার প্রোটোটাইপ তৈরি'
      ],
      eligibility: 'গণিত ও পদার্থবিজ্ঞানসহ বিজ্ঞান বিভাগ।',
      careers: 'IoT ইঞ্জিনিয়ার, এমবেডেড সিস্টেম ডেভেলপার, স্মার্ট ডিভাইস আর্কিটেক্ট, নেটওয়ার্ক স্পেশালিস্ট।'
    },
    // ENGINEERING & CS/IT (8)
    {
      category: 'conventional', code: 'কোর টেক', badge: 'জনপ্রিয়',
      title: 'কম্পিউটার সায়েন্স (CS)', duration: '৪ বছর (B.Sc.) / ২–৩ বছর (M.Sc.)',
      intake: 'সেপ্টেম্বর / মার্চ', level: 'ব্যাচেলর ও মাস্টার্স', medium: 'ইংরেজি',
      image: '/images/program-cs.jpg',
      summary: 'চীনের শীর্ষ বিশ্ববিদ্যালয়ে প্রোগ্রামিং, অ্যালগরিদম, ডেটা স্ট্রাকচার ও কম্পিউটিং থিওরির শক্ত ভিত্তি গড়ে তুলুন।',
      whyStudy: 'প্রতিটি দেশে চাকরির সুযোগসহ সবচেয়ে বহুমুখী টেক ডিগ্রি।',
      highlights: [
        'C/C++, Java, Python ও প্রবলেম সলভিং',
        'ডেটা স্ট্রাকচার, অ্যালগরিদম ও অপারেটিং সিস্টেম',
        'কম্পিউটার আর্কিটেকচার ও ডেটাবেস সিস্টেম',
        'টিম কোডিং প্রজেক্ট ও ফাইনাল-ইয়ার থিসিস'
      ],
      eligibility: 'গণিতসহ HSC / A-Level / দ্বাদশ শ্রেণি।',
      careers: 'সফটওয়্যার ডেভেলপার, কম্পিউটার সায়েন্টিস্ট, সিস্টেম ইঞ্জিনিয়ার, টেক লিড।'
    },
    {
      category: 'conventional', code: 'কোর IT', badge: 'গ্লোবাল ক্যারিয়ার',
      title: 'ইনফরমেশন টেকনোলজি (IT)', duration: '৪ বছর (B.Sc.) / ২–৩ বছর (M.Sc.)',
      intake: 'সেপ্টেম্বর / মার্চ', level: 'ব্যাচেলর ও মাস্টার্স', medium: 'ইংরেজি',
      image: '/images/program-it.jpg',
      summary: 'কম্পিউটার নেটওয়ার্ক, এন্টারপ্রাইজ ডেটাবেস, ওয়েব সিস্টেম ও আধুনিক কোম্পানির IT অবকাঠামো ব্যবস্থাপনায় দক্ষ হন।',
      whyStudy: 'দক্ষ IT অ্যাডমিনিস্ট্রেটর ও অ্যানালিস্টদের বিশ্বব্যাপী উচ্চ চাহিদাসম্পন্ন প্র্যাকটিক্যাল ডিগ্রি।',
      highlights: [
        'কম্পিউটার নেটওয়ার্কিং, রাউটিং ও সার্ভার অ্যাডমিনিস্ট্রেশন',
        'ডেটাবেস ম্যানেজমেন্ট ও ওয়েব অ্যাপ্লিকেশন ডেপ্লয়মেন্ট',
        'IT প্রজেক্ট ম্যানেজমেন্ট ও সিস্টেম ট্রাবলশুটিং',
        'এন্টারপ্রাইজ টুলসের সাথে প্র্যাকটিক্যাল ল্যাব কাজ'
      ],
      eligibility: 'গণিতসহ HSC / A-Level / দ্বাদশ শ্রেণি।',
      careers: 'নেটওয়ার্ক ইঞ্জিনিয়ার, সিস্টেম অ্যাডমিনিস্ট্রেটর, IT কনসালটেন্ট, ডেটাবেস অ্যাডমিন।'
    },
    {
      category: 'conventional', code: 'সফটওয়্যার', badge: 'হাই ডিমান্ড',
      title: 'সফটওয়্যার ইঞ্জিনিয়ারিং', duration: '৪ বছর (B.Sc.) / ২–৩ বছর (M.Sc.)',
      intake: 'সেপ্টেম্বর / মার্চ', level: 'ব্যাচেলর ও মাস্টার্স', medium: 'ইংরেজি',
      image: '/images/program-software.jpg',
      summary: 'বাস্তব অ্যাপ ডেভেলপমেন্ট, ফুল-স্ট্যাক ওয়েব ইঞ্জিনিয়ারিং, সফটওয়্যার টেস্টিং ও স্কেলেবল ডিজিটাল প্রোডাক্ট তৈরিতে দক্ষতা।',
      whyStudy: 'পেশাদার সফটওয়্যার ডেভেলপার হওয়ার সরাসরি ও প্র্যাকটিক্যাল পথ।',
      highlights: [
        'ফুল-স্ট্যাক ওয়েব ও মোবাইল অ্যাপ ডেভেলপমেন্ট',
        'সফটওয়্যার আর্কিটেকচার, Agile ও টিম ওয়ার্কফ্লো',
        'অটোমেটেড টেস্টিং, QA ও ডিবাগিং টেকনিক',
        'ইন্ডাস্ট্রি-স্টাইল ক্যাপস্টোন সফটওয়্যার প্রজেক্ট'
      ],
      eligibility: 'গণিতসহ HSC / A-Level / দ্বাদশ শ্রেণি।',
      careers: 'ফুল-স্ট্যাক ডেভেলপার, মোবাইল অ্যাপ ইঞ্জিনিয়ার, QA ইঞ্জিনিয়ার, প্রোডাক্ট ইঞ্জিনিয়ার।'
    },
    {
      category: 'conventional', code: 'ইঞ্জিনিয়ারিং', badge: 'ক্লাসিক চয়েস',
      title: 'ইলেকট্রিক্যাল ইঞ্জিনিয়ারিং (EEE)', duration: '৪ বছর (B.Sc.) / ২–৩ বছর (M.Sc.)',
      intake: 'সেপ্টেম্বর', level: 'ব্যাচেলর ও মাস্টার্স', medium: 'ইংরেজি',
      image: '/images/program-eee.jpg',
      summary: 'শিল্পকারখানা, টেলিকম ও এনার্জি গ্রিডের জন্য পাওয়ার সিস্টেম, ইলেকট্রনিক্স, সার্কিট ডিজাইন ও কন্ট্রোল ইঞ্জিনিয়ারিং পড়ুন।',
      whyStudy: 'এনার্জি, টেক ও ম্যানুফ্যাকচারিং ক্যারিয়ারের জন্য শক্তিশালী ও সম্মানজনক ভিত্তি।',
      highlights: [
        'ইলেকট্রিক্যাল সার্কিট, পাওয়ার জেনারেশন ও স্মার্ট গ্রিড',
        'অ্যানালগ/ডিজিটাল ইলেকট্রনিক্স ও মাইক্রোকন্ট্রোলার',
        'সিগন্যাল প্রসেসিং, টেলিকম ও কন্ট্রোল সিস্টেম',
        'হাতে-কলমে ইলেকট্রিক্যাল ল্যাব ও টেস্টিং প্র্যাকটিস'
      ],
      eligibility: 'গণিত ও পদার্থবিজ্ঞানসহ বিজ্ঞান বিভাগ।',
      careers: 'ইলেকট্রিক্যাল ইঞ্জিনিয়ার, পাওয়ার প্ল্যান্ট ইঞ্জিনিয়ার, ইলেকট্রনিক্স ইঞ্জিনিয়ার, টেলিকম স্পেশালিস্ট।'
    },
    {
      category: 'conventional', code: 'ইঞ্জিনিয়ারিং', badge: 'এভারগ্রিন',
      title: 'মেকানিক্যাল ইঞ্জিনিয়ারিং', duration: '৪ বছর (B.Sc.) / ২–৩ বছর (M.Sc.)',
      intake: 'সেপ্টেম্বর', level: 'ব্যাচেলর ও মাস্টার্স', medium: 'ইংরেজি',
      image: '/images/program-mechanical.jpg',
      summary: 'মেশিন, ইঞ্জিন ও ইন্ডাস্ট্রিয়াল সিস্টেম কীভাবে ডিজাইন, মডেল ও তৈরি করা হয় তা শিখুন।',
      whyStudy: 'অটোমোটিভ, অ্যারোস্পেস ও ফ্যাক্টরিতে চাহিদাসম্পন্ন চিরসবুজ ইঞ্জিনিয়ারিং ফিল্ড।',
      highlights: [
        'CAD/CAM 3D ডিজাইন, ড্রাফটিং ও মেশিন ড্রয়িং',
        'থার্মোডাইনামিক্স, ফ্লুইড মেকানিক্স ও ম্যাটেরিয়াল সায়েন্স',
        'ম্যানুফ্যাকচারিং প্রক্রিয়া ও CNC মেশিনারি',
        'ওয়ার্কশপ ও ইন্ডাস্ট্রিয়াল ডিজাইন প্রজেক্ট'
      ],
      eligibility: 'গণিত ও পদার্থবিজ্ঞানসহ বিজ্ঞান বিভাগ।',
      careers: 'মেকানিক্যাল ইঞ্জিনিয়ার, ডিজাইন ইঞ্জিনিয়ার, অটোমোটিভ ইঞ্জিনিয়ার, অপারেশনস ম্যানেজার।'
    },
    {
      category: 'conventional', code: 'ইঞ্জিনিয়ারিং', badge: 'অবকাঠামো',
      title: 'সিভিল ইঞ্জিনিয়ারিং', duration: '৪ বছর (B.Sc.) / ২–৩ বছর (M.Sc.)',
      intake: 'সেপ্টেম্বর', level: 'ব্যাচেলর ও মাস্টার্স', medium: 'ইংরেজি',
      image: '/images/program-civil.jpg',
      summary: 'চীনে স্ট্রাকচারাল ডিজাইন, সেতু, আকাশচুম্বী ভবন, মহাসড়ক ও স্মার্ট নগর অবকাঠামো নিয়ে পড়াশোনা করুন।',
      whyStudy: 'মেগা-প্রজেক্ট, সেতু ও আধুনিক শহরের জন্য চীন বিশ্বজুড়ে খ্যাত।',
      highlights: [
        'স্ট্রাকচারাল অ্যানালাইসিস, কংক্রিট ও স্টিল ডিজাইন',
        'সার্ভেয়িং, জিওটেকনিক্যাল ও হাইওয়ে ইঞ্জিনিয়ারিং',
        'CAD/BIM মডেলিং ও কনস্ট্রাকশন ম্যানেজমেন্ট',
        'সাইট ইঞ্জিনিয়ারিং ও টেকসই শহর পরিকল্পনা'
      ],
      eligibility: 'গণিত ও পদার্থবিজ্ঞানসহ বিজ্ঞান বিভাগ।',
      careers: 'সিভিল ইঞ্জিনিয়ার, স্ট্রাকচারাল ইঞ্জিনিয়ার, কনস্ট্রাকশন ম্যানেজার, নগর পরিকল্পনাবিদ।'
    },
    {
      category: 'conventional', code: 'ইঞ্জিনিয়ারিং', badge: 'ইন্ডাস্ট্রিয়াল',
      title: 'কেমিক্যাল ইঞ্জিনিয়ারিং', duration: '৪ বছর (B.Sc.) / ২–৩ বছর (M.Sc.)',
      intake: 'সেপ্টেম্বর', level: 'ব্যাচেলর ও মাস্টার্স', medium: 'ইংরেজি',
      image: '/images/program-chemical.jpg',
      summary: 'ইন্ডাস্ট্রিয়াল কেমিস্ট্রি, ম্যাটেরিয়াল সায়েন্স, ফার্মাসিউটিক্যালস ও ক্লিন কেমিক্যাল প্রসেস ইঞ্জিনিয়ারিং শিখুন।',
      whyStudy: 'ফার্মা, এনার্জি, পলিমার ও টেকসই উৎপাদনের জন্য গুরুত্বপূর্ণ ডিগ্রি।',
      highlights: [
        'কেমিক্যাল রিঅ্যাকশন ইঞ্জিনিয়ারিং ও থার্মোডাইনামিক্স',
        'ফার্মাসিউটিক্যাল ও পলিমার প্রসেসিং',
        'পরিবেশগত নিরাপত্তা ও গ্রিন কেমিক্যাল প্রক্রিয়া',
        'আধুনিক ল্যাবরেটরি পরীক্ষা ও প্ল্যান্ট সিমুলেশন'
      ],
      eligibility: 'গণিত, পদার্থবিজ্ঞান ও রসায়নসহ বিজ্ঞান বিভাগ।',
      careers: 'প্রসেস ইঞ্জিনিয়ার, ফার্মা প্রোডাকশন ইঞ্জিনিয়ার, ম্যাটেরিয়াল সায়েন্টিস্ট, সেফটি অফিসার।'
    },
    {
      category: 'conventional', code: 'ডিজাইন', badge: 'ক্রিয়েটিভ টেক',
      title: 'আর্কিটেকচার ও আরবান ডিজাইন', duration: '৫ বছর (B.Arch) / ২–৩ বছর (M.Arch)',
      intake: 'সেপ্টেম্বর', level: 'ব্যাচেলর ও মাস্টার্স', medium: 'ইংরেজি',
      image: '/images/program-architecture.jpg',
      summary: 'চীনের আধুনিক স্কাইলাইন থেকে অনুপ্রাণিত হয়ে আধুনিক ভবন, ইকো-ফ্রেন্ডলি ক্যাম্পাস ও স্মার্ট সিটির নকশা করুন।',
      whyStudy: 'সৃজনশীলতা, ইঞ্জিনিয়ারিং ও 3D ডিজিটাল ডিজাইনের চমৎকার সমন্বয়।',
      highlights: [
        'আর্কিটেকচারাল ড্রয়িং, 3D মডেলিং ও BIM সফটওয়্যার',
        'টেকসই গ্রিন বিল্ডিং ও ইন্টেরিয়র প্ল্যানিং',
        'আরবান ল্যান্ডস্কেপ ও স্মার্ট সিটি ডিজাইন স্টুডিও',
        'পোর্টফোলিও-ভিত্তিক স্টুডিও প্রজেক্ট ও রিভিউ'
      ],
      eligibility: 'HSC / A-Level / দ্বাদশ শ্রেণি (ড্রয়িং/ডিজাইনে আগ্রহ থাকলে ভালো)।',
      careers: 'স্থপতি, আরবান ডিজাইনার, ইন্টেরিয়র আর্কিটেক্ট, 3D ভিজ্যুয়ালাইজেশন স্পেশালিস্ট।'
    },
    // BUSINESS, TRADE & TOURISM (4)
    {
      category: 'business', code: 'ব্যাচেলর', badge: 'জনপ্রিয়',
      title: 'BBA (বিজনেস অ্যাডমিনিস্ট্রেশন)', duration: '৪ বছর (ব্যাচেলর)',
      intake: 'সেপ্টেম্বর / মার্চ', level: 'স্নাতক (ব্যাচেলর)', medium: 'ইংরেজি',
      image: '/images/program-bba.jpg',
      summary: 'মার্কেটিং, ফিন্যান্স, অ্যাকাউন্টিং ও হিউম্যান রিসোর্স ম্যানেজমেন্টে শক্তিশালী স্নাতক ভিত্তি গড়ে তুলুন।',
      whyStudy: 'কর্পোরেট ক্যারিয়ার বা স্টার্টআপ গড়ার লক্ষ্যে কলেজ পাস শিক্ষার্থীদের জন্য আদর্শ প্রথম ডিগ্রি।',
      highlights: [
        'মূল মেজর: মার্কেটিং, ফিন্যান্স, অ্যাকাউন্টিং ও HR',
        'বিজনেস কমিউনিকেশন, অর্থনীতি ও নেতৃত্ব',
        'ডিজিটাল বিজনেস ও প্র্যাকটিক্যাল কেস স্টাডি',
        'টিম প্রেজেন্টেশন ও স্টার্টআপ প্রজেক্ট পিচিং'
      ],
      eligibility: 'যেকোনো বিভাগ থেকে HSC / A-Level / দ্বাদশ শ্রেণি।',
      careers: 'মার্কেটিং এক্সিকিউটিভ, ফিন্যান্সিয়াল অ্যানালিস্ট, HR অফিসার, বিজনেস ডেভেলপমেন্ট এক্সিকিউটিভ।'
    },
    {
      category: 'business', code: 'মাস্টার্স', badge: 'নেতৃত্ব',
      title: 'MBA (মাস্টার অফ বিজনেস অ্যাডমিন)', duration: '২ বছর (মাস্টার্স)',
      intake: 'সেপ্টেম্বর / মার্চ', level: 'স্নাতকোত্তর (মাস্টার্স)', medium: 'ইংরেজি',
      image: '/images/program-mba.jpg',
      summary: 'স্ট্র্যাটেজিক ম্যানেজমেন্ট, কর্পোরেট ফিন্যান্স, ইন্টারন্যাশনাল মার্কেটিং বা সাপ্লাই চেইনে গ্লোবাল মাস্টার্স করে ক্যারিয়ার এগিয়ে নিন।',
      whyStudy: 'সিনিয়র ম্যানেজমেন্ট পদে যেতে আগ্রহী গ্র্যাজুয়েট ও পেশাজীবীদের জন্য তৈরি।',
      highlights: [
        'স্পেশালাইজেশন: স্ট্র্যাটেজি, ফিন্যান্স, মার্কেটিং ও সাপ্লাই চেইন',
        'গ্লোবাল বিজনেস কেস স্টাডি ও সিদ্ধান্ত গ্রহণ',
        'চীনে ক্রস-বর্ডার বিজনেস নেটওয়ার্কিং',
        'মাস্টার্স থিসিস ও প্র্যাকটিক্যাল কনসালটিং প্রজেক্ট'
      ],
      eligibility: 'যেকোনো বিষয়ে স্নাতক ডিগ্রি (কিছু বিশ্ববিদ্যালয়ে ১–২ বছরের অভিজ্ঞতা পছন্দ করে)।',
      careers: 'বিজনেস ম্যানেজার, অপারেশনস ডিরেক্টর, স্ট্র্যাটেজি কনসালটেন্ট, কর্পোরেট উদ্যোক্তা।'
    },
    {
      category: 'business', code: 'ট্রেড', badge: 'হাই ডিমান্ড',
      title: 'ইন্টারন্যাশনাল বিজনেস ও ট্রেড', duration: '৪ বছর (ব্যাচেলর) / ২ বছর (মাস্টার্স)',
      intake: 'সেপ্টেম্বর / মার্চ', level: 'ব্যাচেলর ও মাস্টার্স', medium: 'ইংরেজি',
      image: '/images/program-business.jpg',
      summary: 'বিশ্বের বৃহত্তম ম্যানুফ্যাকচারিং হাব থেকে সরাসরি আমদানি/রপ্তানি, সাপ্লাই চেইন ও ক্রস-বর্ডার ই-কমার্স শিখুন।',
      whyStudy: 'ভবিষ্যৎ এক্সপোর্টার, ইমপোর্টার ও গ্লোবাল ট্রেড ম্যানেজারদের জন্য পারফেক্ট।',
      highlights: [
        'আমদানি/রপ্তানি নিয়ম, কাস্টমস ও গ্লোবাল লজিস্টিকস',
        'ক্রস-বর্ডার ই-কমার্স ও আলিবাবা-স্টাইল ট্রেড',
        'আন্তর্জাতিক অর্থায়ন, প্রাইসিং ও নেগোসিয়েশন',
        'চীনে সাপ্লাই চেইন ও সোর্সিং কৌশল'
      ],
      eligibility: 'যেকোনো বিভাগ থেকে HSC / A-Level / দ্বাদশ শ্রেণি।',
      careers: 'এক্সপোর্ট-ইমপোর্ট ম্যানেজার, সাপ্লাই চেইন অ্যানালিস্ট, ই-কমার্স স্পেশালিস্ট, ট্রেড এক্সিকিউটিভ।'
    },
    {
      category: 'business', code: 'হসপিটালিটি', badge: 'গ্লোবাল সার্ভিস',
      title: 'ট্যুরিজম ও হসপিটালিটি ম্যানেজমেন্ট', duration: '৪ বছর (ব্যাচেলর) / ২ বছর (মাস্টার্স)',
      intake: 'সেপ্টেম্বর / মার্চ', level: 'ব্যাচেলর ও মাস্টার্স', medium: 'ইংরেজি',
      image: '/images/program-tourism.jpg',
      summary: 'আন্তর্জাতিক হোটেল ম্যানেজমেন্ট, ট্যুরিজম অপারেশনস, ইভেন্ট প্ল্যানিং ও লাক্সারি কাস্টমার সার্ভিস পড়ুন।',
      whyStudy: 'আন্তর্জাতিক ভ্রমণ ও আকর্ষণীয় ক্যারিয়ারের সুযোগসহ দ্রুত বর্ধনশীল খাত।',
      highlights: [
        'হোটেল ও রিসোর্ট অপারেশনস, ফ্রন্ট-অফিস ও F&B ম্যানেজমেন্ট',
        'আন্তর্জাতিক ট্যুরিজম প্ল্যানিং ও এয়ারলাইন হসপিটালিটি',
        'ইভেন্ট, কনফারেন্স ও লাক্সারি সার্ভিস ম্যানেজমেন্ট',
        'প্র্যাকটিক্যাল কমিউনিকেশন ও গেস্ট-সার্ভিস ট্রেনিং'
      ],
      eligibility: 'যেকোনো বিভাগ থেকে HSC / A-Level / দ্বাদশ শ্রেণি।',
      careers: 'হোটেল ম্যানেজার, ট্যুরিজম অফিসার, ইভেন্ট কো-অর্ডিনেটর, এয়ারলাইন হসপিটালিটি এক্সিকিউটিভ।'
    },
    // CHINESE LANGUAGE (1)
    {
      category: 'language', code: 'ল্যাঙ্গুয়েজ', badge: 'সর্বাধিক জনপ্রিয়',
      title: 'চাইনিজ ল্যাঙ্গুয়েজ প্রোগ্রাম', duration: '৬ মাস বা ১ বছর',
      intake: 'মার্চ / সেপ্টেম্বর', level: 'নন-ডিগ্রি / ফাউন্ডেশন', medium: 'চাইনিজ (বিগিনার ফ্রেন্ডলি)',
      image: '/images/program-language.jpg',
      summary: 'শূন্য থেকে সহজেই ম্যান্ডারিন বলা, পড়া ও লেখা শিখুন। চীনে ডিগ্রি শুরু করা বা স্কলারশিপ পাওয়ার সেরা প্রথম ধাপ।',
      whyStudy: 'স্কলারশিপ, পার্ট-টাইম সুযোগ ও চীনের শীর্ষ বিশ্ববিদ্যালয়ের দরজা খুলে দেয়।',
      highlights: [
        'প্রতিদিন বলা, শোনা, পড়া ও লেখার অনুশীলন',
        'HSK পরীক্ষার প্রস্তুতি (লেভেল ১ থেকে লেভেল ৪/৫)',
        'চাইনিজ সংস্কৃতি, ক্যাম্পাস ট্যুর ও বাস্তব যোগাযোগ',
        'স্কলারশিপসহ ডিগ্রি প্রোগ্রামে আপগ্রেড করার সহজ পথ'
      ],
      eligibility: 'HSC / A-Level / দ্বাদশ শ্রেণি পাস বা কলেজ শিক্ষার্থী। পূর্বের চাইনিজ জানার দরকার নেই।',
      careers: 'অনুবাদক, ইন্টারন্যাশনাল ট্রেড কো-অর্ডিনেটর, স্কলারশিপ ডিগ্রি স্টুডেন্ট, কর্পোরেট লিয়াজোঁ।'
    }
  ]
  ,
  zh: [
    // MEDICAL, BDS & MEDTECH (4)
    {
      category: 'medical', code: '医学', badge: '经典选择',
      title: 'MBBS（临床医学与外科学）', duration: '5年学习 + 1年实习',
      intake: '9月 / 3月', level: '学士学位', medium: '英语授课',
      image: '/images/program-mbbs.jpg',
      summary: '在中国教育部批准、世界卫生组织名录内的高校学习，配备现代实验室和真实医院临床培训，成为合格医生。',
      whyStudy: '学费合理且获国际认可的医学学位。',
      highlights: [
        '解剖学、生理学、病理学、药理学与外科学',
        '由经验丰富的医生指导的医院临床轮转',
        '全英文授课，附带用于医患沟通的基础中文',
        '执业医师考试指导（BMDC、NMC、USMLE、PLAB）'
      ],
      eligibility: '高中毕业（HSC / A-Level / 高中），生物、化学和物理成绩优异。',
      careers: '医院医师、外科医生、医学研究员、公共卫生专家。'
    },
    {
      category: 'medical', code: '口腔医学', badge: '高需求',
      title: 'BDS（口腔医学与护理）', duration: '5年学习 + 1年实习',
      intake: '9月', level: '学士学位', medium: '英语授课',
      image: '/images/program-bds.jpg',
      summary: '通过现代口腔模拟实验室、口腔外科实训和大学附属医院临床实习，培养专业牙科医生。',
      whyStudy: '全球对高技能牙科医生需求强劲，收入潜力高。',
      highlights: [
        '口腔解剖学、正畸学、口腔外科学与修复学',
        '现代3D牙科综合治疗椅与X光实验室实操',
        '最后一年进行真实患者护理临床实习',
        '符合国际口腔执业医师考试路径'
      ],
      eligibility: '高中毕业（HSC / A-Level / 高中），选修生物、化学与物理。',
      careers: '牙科医生、正畸医生、美容牙医、私人诊所创始人。'
    },
    {
      category: 'medical', code: '药学', badge: '热门选择',
      title: '药学（B.Pharm）', duration: '4年（本科）/ 2–3年（硕士）',
      intake: '9月', level: '本科与硕士', medium: '英语授课',
      image: '/images/program-pharmacy.jpg',
      summary: '在中国蓬勃发展的医药产业中学习药物制剂、用药安全、临床药学及新药研发。',
      whyStudy: '全球医疗健康行业高速发展，医院与药企机会众多。',
      highlights: [
        '药理学、药物化学与药物递送系统',
        '临床药学与医院用药管理',
        '质量控制与法规标准（GMP）',
        '实验室制剂开发与科研项目'
      ],
      eligibility: '高中毕业（HSC / A-Level / 高中），选修化学与生物。',
      careers: '临床药师、药物安全官、医药研发科学家、质量保证经理。'
    },
    {
      category: 'medical', code: '医工结合', badge: '趋势专业',
      title: '生物医学工程', duration: '4年（本科）/ 2–3年（硕士）',
      intake: '9月', level: '本科与硕士', medium: '英语授课',
      image: '/images/program-biomed.jpg',
      summary: '结合医学与工程学，设计医院设备、MRI/CT影像工具及智能诊断仪器。',
      whyStudy: '非常适合同时热爱医学与现代科技的学生。',
      highlights: [
        '医学影像、传感器、诊断设备与ICU仪器',
        '生物材料、假肢与可穿戴健康设备',
        '电子技术、信号处理与人体生理学',
        '基于真实医疗设备的实验项目'
      ],
      eligibility: '理科背景，含物理、数学与化学（有生物基础更佳）。',
      careers: '生物医学工程师、医疗器械专家、医院技术主管、研发工程师。'
    },
    // TRENDING TECH & AI (8)
    {
      category: 'tech', code: 'AI', badge: '最受欢迎',
      title: '人工智能（AI）', duration: '4年（本科）/ 2–3年（硕士）',
      intake: '9月', level: '本科与硕士', medium: '英语授课',
      image: '/images/program-ai.jpg',
      summary: '在全球顶尖的AI研究国家之一掌握机器学习、深度学习、计算机视觉和智能AI应用。',
      whyStudy: '全球增长最快的技术领域，高薪且支持全球远程就业。',
      highlights: [
        'Python、机器学习、神经网络与自然语言处理',
        '计算机视觉与生成式AI系统',
        '真实AI数据集处理与模型部署',
        '科技中心的科研与实习机会'
      ],
      eligibility: '理科背景，含数学与物理。',
      careers: 'AI工程师、机器学习开发者、NLP专家、AI研究员。'
    },
    {
      category: 'tech', code: '机器人', badge: '高需求',
      title: '机器人与自动化', duration: '4年（本科）/ 2–3年（硕士）',
      intake: '9月', level: '本科与硕士', medium: '英语授课',
      image: '/images/program-robotics.jpg',
      summary: '在工业机器人全球领先的中国制造智能机器人、无人机及自动化智能工厂系统。',
      whyStudy: '驱动现代工厂与智能设备的实操型未来工程职业。',
      highlights: [
        '机械臂、传感器、执行器与嵌入式系统',
        '控制理论、机电一体化与无人机导航',
        '工业自动化与PLC编程',
        '实验室实操与机器人竞赛'
      ],
      eligibility: '理科背景，含数学与物理。',
      careers: '机器人工程师、自动化专家、机电工程师、无人机开发者。'
    },
    {
      category: 'tech', code: '未来科技', badge: '高速增长',
      title: '新能源汽车与新能源工程', duration: '4年（本科）/ 2–3年（硕士）',
      intake: '9月', level: '本科与硕士', medium: '英语授课',
      image: '/images/program-ev.jpg',
      summary: '直接向全球电动汽车技术领导者学习新能源汽车、现代电池系统、太阳能与绿色能源。',
      whyStudy: '随着全球向电动车与清洁能源转型，人才需求巨大。',
      highlights: [
        '电动汽车电机、动力总成与充电系统',
        '锂离子电池工程与储能技术',
        '太阳能、风能与智能绿色电网',
        '接触最新EV技术的实践机会'
      ],
      eligibility: '理科背景，含数学、物理与化学。',
      careers: 'EV设计工程师、电池专家、可再生能源工程师、能源顾问。'
    },
    {
      category: 'tech', code: '硬件', badge: '高薪领域',
      title: '半导体与芯片设计', duration: '4年（本科）/ 2–3年（硕士）',
      intake: '9月', level: '本科与硕士', medium: '英语授课',
      image: '/images/program-chip.jpg',
      summary: '学习手机、汽车和AI服务器中的计算机芯片、处理器与电子硬件的设计和制造。',
      whyStudy: '全球芯片工程师短缺，使其成为薪资最高的工程领域之一。',
      highlights: [
        '微电子学、电路设计与集成电路（IC）',
        '半导体物理与芯片制造工艺',
        '面向AI、5G与智能设备的硬件系统',
        '芯片仿真与电子实验室训练'
      ],
      eligibility: '理科背景，数学与物理基础扎实。',
      careers: 'IC设计工程师、半导体工艺工程师、硬件架构师、研发专家。'
    },
    {
      category: 'tech', code: '数据', badge: '全球需求',
      title: '数据科学', duration: '4年（本科）/ 2年（硕士）',
      intake: '9月 / 3月', level: '本科与硕士', medium: '英语授课',
      image: '/images/program-data.jpg',
      summary: '运用统计学、Python、SQL、可视化和预测分析，将大数据转化为明智的商业决策。',
      whyStudy: '每家现代银行、医院和科技公司都在招聘数据科学家。',
      highlights: [
        'Python、R、SQL与大数据分析',
        '统计学、概率论与预测建模',
        '数据可视化仪表盘与商业智能',
        '真实行业数据集实战项目'
      ],
      eligibility: '理科、商科或IT背景，含数学课程。',
      careers: '数据科学家、数据分析师、BI开发者、分析顾问。'
    },
    {
      category: 'tech', code: '安全', badge: '高保障',
      title: '网络安全', duration: '4年（本科）/ 2年（硕士）',
      intake: '9月 / 3月', level: '本科与硕士', medium: '英语授课',
      image: '/images/program-cyber.jpg',
      summary: '学习道德黑客、网络防御和数字安全，保护银行、应用和网站免受网络攻击。',
      whyStudy: '全球零失业风险，拥有强劲的远程及国际就业前景。',
      highlights: [
        '道德黑客、渗透测试与安全防御',
        '密码学、网络安全与防火墙技术',
        '数字取证与应急响应',
        '网络安全实验室模拟演练'
      ],
      eligibility: '理科或IT背景，含数学课程。',
      careers: '网络安全分析师、白帽黑客、安全架构师、SOC工程师。'
    },
    {
      category: 'tech', code: '云计算', badge: '趋势专业',
      title: '云计算', duration: '4年（本科）/ 2–3年（硕士）',
      intake: '9月 / 3月', level: '本科与硕士', medium: '英语授课',
      image: '/images/program-cloud.jpg',
      summary: '学习全球应用、网站和AI工具如何在云服务器、虚拟化、Docker及分布式系统上运行。',
      whyStudy: '现代互联网企业的核心支柱，DevOps岗位薪资优厚。',
      highlights: [
        '云架构、虚拟化与服务器集群',
        '容器技术（Docker/Kubernetes）与DevOps流水线',
        '可扩展存储、负载均衡与高可用性',
        '云端Web系统实战部署'
      ],
      eligibility: '高中毕业（HSC / A-Level / 高中），含数学。',
      careers: '云计算工程师、DevOps工程师、SRE工程师、解决方案架构师。'
    },
    {
      category: 'tech', code: '智能科技', badge: '新兴领域',
      title: '物联网（IoT）', duration: '4年（本科）/ 2–3年（硕士）',
      intake: '9月', level: '本科与硕士', medium: '英语授课',
      image: '/images/program-iot.jpg',
      summary: '将智能传感器、家电、可穿戴设备与城市基础设施接入互联网，实现实时监控与控制。',
      whyStudy: '赋能智能家居、智慧医院、智慧农业和下一代城市。',
      highlights: [
        '嵌入式传感器、微控制器与无线协议',
        '智能家居、智慧农业与工业物联网系统',
        '边缘计算与云数据集成',
        '软硬件结合原型开发实操'
      ],
      eligibility: '理科背景，含数学与物理。',
      careers: '物联网工程师、嵌入式开发者、智能设备架构师、网络专家。'
    },
    // ENGINEERING & CS/IT (8)
    {
      category: 'conventional', code: '核心科技', badge: '热门',
      title: '计算机科学（CS）', duration: '4年（本科）/ 2–3年（硕士）',
      intake: '9月 / 3月', level: '本科与硕士', medium: '英语授课',
      image: '/images/program-cs.jpg',
      summary: '在中国顶尖高校夯实编程、算法、数据结构与计算理论基础。',
      whyStudy: '适用性最广的技术学位，各国均有就业机会。',
      highlights: [
        'C/C++、Java、Python与问题求解',
        '数据结构、算法与操作系统',
        '计算机体系结构与数据库系统',
        '团队编程项目与毕业论文'
      ],
      eligibility: '高中毕业（HSC / A-Level / 高中），含数学。',
      careers: '软件开发者、计算机科学家、系统工程师、技术主管。'
    },
    {
      category: 'conventional', code: '核心IT', badge: '全球职业',
      title: '信息技术（IT）', duration: '4年（本科）/ 2–3年（硕士）',
      intake: '9月 / 3月', level: '本科与硕士', medium: '英语授课',
      image: '/images/program-it.jpg',
      summary: '专注于计算机网络、企业数据库、Web系统以及现代企业的IT基础设施管理。',
      whyStudy: '注重实践的学位，全球对IT管理员与分析师需求旺盛。',
      highlights: [
        '计算机网络、路由与服务器管理',
        '数据库管理与Web应用部署',
        'IT项目管理与系统故障排除',
        '企业级工具实验室实训'
      ],
      eligibility: '高中毕业（HSC / A-Level / 高中），含数学。',
      careers: '网络工程师、系统管理员、IT顾问、数据库管理员。'
    },
    {
      category: 'conventional', code: '软件', badge: '高需求',
      title: '软件工程', duration: '4年（本科）/ 2–3年（硕士）',
      intake: '9月 / 3月', level: '本科与硕士', medium: '英语授课',
      image: '/images/program-software.jpg',
      summary: '聚焦真实应用开发、全栈Web工程、软件测试及可扩展数字产品的构建。',
      whyStudy: '成为专业软件开发工程师的直接且实用的途径。',
      highlights: [
        '全栈Web与移动应用开发',
        '软件架构、敏捷开发与团队协作',
        '自动化测试、质量保证与调试技术',
        '工业级毕业综合软件项目'
      ],
      eligibility: '高中毕业（HSC / A-Level / 高中），含数学。',
      careers: '全栈开发者、移动应用工程师、QA工程师、产品工程师。'
    },
    {
      category: 'conventional', code: '工程', badge: '经典选择',
      title: '电气工程（EEE）', duration: '4年（本科）/ 2–3年（硕士）',
      intake: '9月', level: '本科与硕士', medium: '英语授课',
      image: '/images/program-eee.jpg',
      summary: '面向工业、电信与能源电网学习电力系统、电子技术、电路设计与控制工程。',
      whyStudy: '能源、科技和制造业领域坚实且受人尊敬的职业基础。',
      highlights: [
        '电路原理、发电技术与智能电网',
        '模拟/数字电子与微控制器',
        '信号处理、通信与控制系统',
        '电气实验室实操与测试训练'
      ],
      eligibility: '理科背景，含数学与物理。',
      careers: '电气工程师、电厂工程师、电子工程师、通信专家。'
    },
    {
      category: 'conventional', code: '工程', badge: '常青专业',
      title: '机械工程', duration: '4年（本科）/ 2–3年（硕士）',
      intake: '9月', level: '本科与硕士', medium: '英语授课',
      image: '/images/program-mechanical.jpg',
      summary: '学习机器、发动机与工业系统的设计、建模及制造工艺。',
      whyStudy: '汽车、航空航天与制造业长期需求的常青工程领域。',
      highlights: [
        'CAD/CAM 3D设计、制图与机械绘图',
        '热力学、流体力学与材料科学',
        '制造工艺与CNC数控机床',
        '车间实训与工业设计项目'
      ],
      eligibility: '理科背景，含数学与物理。',
      careers: '机械工程师、设计工程师、汽车工程师、运营经理。'
    },
    {
      category: 'conventional', code: '工程', badge: '基础设施',
      title: '土木工程', duration: '4年（本科）/ 2–3年（硕士）',
      intake: '9月', level: '本科与硕士', medium: '英语授课',
      image: '/images/program-civil.jpg',
      summary: '在中国学习结构设计、桥梁、摩天大楼、高速公路及智能城市基础设施。',
      whyStudy: '中国以超级工程、桥梁和现代化城市闻名世界。',
      highlights: [
        '结构分析、混凝土与钢结构设计',
        '工程测量、岩土与道路工程',
        'CAD/BIM建模与施工管理',
        '现场工程与可持续城市规划'
      ],
      eligibility: '理科背景，含数学与物理。',
      careers: '土木工程师、结构工程师、施工经理、城市规划师。'
    },
    {
      category: 'conventional', code: '工程', badge: '工业领域',
      title: '化学工程', duration: '4年（本科）/ 2–3年（硕士）',
      intake: '9月', level: '本科与硕士', medium: '英语授课',
      image: '/images/program-chemical.jpg',
      summary: '学习工业化学、材料科学、制药工程与清洁化工工艺。',
      whyStudy: '制药、能源、高分子与可持续制造的关键学位。',
      highlights: [
        '化学反应工程与热力学',
        '制药与高分子材料加工',
        '环境安全与绿色化工工艺',
        '现代实验室实验与工厂仿真'
      ],
      eligibility: '理科背景，含数学、物理与化学。',
      careers: '工艺工程师、制药生产工程师、材料科学家、安全主管。'
    },
    {
      category: 'conventional', code: '设计', badge: '创意科技',
      title: '建筑与城市设计', duration: '5年（本科）/ 2–3年（硕士）',
      intake: '9月', level: '本科与硕士', medium: '英语授课',
      image: '/images/program-architecture.jpg',
      summary: '受中国标志性城市天际线启发，设计现代建筑、生态校园与智慧城市空间。',
      whyStudy: '创意、工程与3D数字设计的绝佳融合。',
      highlights: [
        '建筑绘图、3D建模与BIM软件',
        '可持续绿色建筑与室内规划',
        '城市景观与智慧城市设计工作室',
        '基于作品集的工作室项目与评审'
      ],
      eligibility: '高中毕业（HSC / A-Level / 高中），有绘画或设计兴趣更佳。',
      careers: '建筑师、城市设计师、室内建筑师、3D可视化专家。'
    },
    // BUSINESS, TRADE & TOURISM (4)
    {
      category: 'business', code: '本科', badge: '热门',
      title: 'BBA（工商管理学士）', duration: '4年（本科）',
      intake: '9月 / 3月', level: '本科（学士）', medium: '英语授课',
      image: '/images/program-bba.jpg',
      summary: '在市场营销、金融、会计与人力资源管理方面打下坚实的商业本科基础。',
      whyStudy: '志在企业职业发展或创业的高中毕业生的理想第一学位。',
      highlights: [
        '核心方向：营销、金融、会计与人力资源',
        '商务沟通、经济学与领导力',
        '数字商业与实战案例分析',
        '团队演讲与创业项目路演'
      ],
      eligibility: '任何背景的高中毕业（HSC / A-Level / 高中）。',
      careers: '市场专员、金融分析师、HR专员、商务拓展经理。'
    },
    {
      category: 'business', code: '硕士', badge: '领导力',
      title: 'MBA（工商管理硕士）', duration: '2年（硕士）',
      intake: '9月 / 3月', level: '研究生（硕士）', medium: '英语授课',
      image: '/images/program-mba.jpg',
      summary: '通过战略管理、公司金融、国际营销或供应链方向的全球硕士学位提升职业高度。',
      whyStudy: '专为迈向高级管理岗位的毕业生和职场人士设计。',
      highlights: [
        '方向：战略、金融、营销与供应链',
        '全球商业案例分析与高管决策',
        '在华跨境商业人脉拓展',
        '硕士论文与实战咨询项目'
      ],
      eligibility: '任何专业本科学位（部分高校偏好1–2年工作经验）。',
      careers: '企业经理、运营总监、战略顾问、企业创业者。'
    },
    {
      category: 'business', code: '贸易', badge: '高需求',
      title: '国际商务与贸易', duration: '4年（本科）/ 2年（硕士）',
      intake: '9月 / 3月', level: '本科与硕士', medium: '英语授课',
      image: '/images/program-business.jpg',
      summary: '在全球最大制造中心直接学习国际进出口、供应链与跨境电子商务。',
      whyStudy: '未来进出口商与全球贸易经理的理想选择。',
      highlights: [
        '进出口法规、报关与全球物流',
        '跨境电商与阿里巴巴模式贸易',
        '国际金融、定价与商务谈判',
        '中国供应链与采购策略'
      ],
      eligibility: '任何背景的高中毕业（HSC / A-Level / 高中）。',
      careers: '进出口经理、供应链分析师、电商专家、贸易主管。'
    },
    {
      category: 'business', code: '酒店管理', badge: '全球服务',
      title: '旅游与酒店管理', duration: '4年（本科）/ 2年（硕士）',
      intake: '9月 / 3月', level: '本科与硕士', medium: '英语授课',
      image: '/images/program-tourism.jpg',
      summary: '学习国际酒店管理、旅游运营、活动策划与高端客户服务。',
      whyStudy: '发展迅速的全球产业，拥有丰富的国际交流与职业机会。',
      highlights: [
        '酒店与度假村运营、前厅与餐饮管理',
        '国际旅游规划与航空服务管理',
        '会展、会议与高端服务管理',
        '实用沟通与宾客服务培训'
      ],
      eligibility: '任何背景的高中毕业（HSC / A-Level / 高中）。',
      careers: '酒店经理、旅游主管、活动协调员、航空服务主管。'
    },
    // CHINESE LANGUAGE (1)
    {
      category: 'language', code: '语言', badge: '最受欢迎',
      title: '中文语言项目', duration: '6个月或1年',
      intake: '3月 / 9月', level: '非学位 / 预科', medium: '中文（零基础友好）',
      image: '/images/program-language.jpg',
      summary: '从零开始轻松学习中文听、说、读、写。是在中国攻读学位或申请奖学金的最佳第一步。',
      whyStudy: '为您打开奖学金、兼职机会及中国顶尖高校的大门。',
      highlights: [
        '日常口语、听力、阅读与写作练习',
        'HSK考试辅导（1级至4/5级）',
        '中国文化、校园参观与真实生活交流',
        '轻松衔接奖学金学位课程'
      ],
      eligibility: '高中毕业生或在校大学生，无需任何中文基础。',
      careers: '翻译、国际贸易协调员、奖学金学位生、企业联络官。'
    }
  ],

  ar: [
    // MEDICAL, BDS & MEDTECH (4)
    {
      category: 'medical', code: 'الطب', badge: 'خيار كلاسيكي',
      title: 'MBBS (الطب والجراحة)', duration: '5 سنوات دراسة + سنة امتياز',
      intake: 'سبتمبر / مارس', level: 'درجة البكالوريوس', medium: 'الإنجليزية',
      image: '/images/program-mbbs.jpg',
      summary: 'أصبح طبيباً مؤهلاً في جامعات صينية معتمدة من وزارة التعليم ومدرجة في منظمة الصحة العالمية مع تدريب سريري بالمستشفيات.',
      whyStudy: 'شهادة طبية معترف بها دولياً برسوم دراسية ميسورة.',
      highlights: [
        'التشريح، علم وظائف الأعضاء، الأمراض، الأدوية والجراحة',
        'تدريب عملي في المستشفيات مع أطباء ذوي خبرة',
        'دراسة بالإنجليزية مع أساسيات الصينية للتواصل مع المرضى',
        'توجيه لاختبارات الترخيص (BMDC, NMC, USMLE, PLAB)'
      ],
      eligibility: 'شهادة الثانوية العامة بدرجات قوية في الأحياء والكيمياء والفيزياء.',
      careers: 'طبيب مستشفى، جراح، باحث طبي، أخصائي صحة عامة.'
    },
    {
      category: 'medical', code: 'طب الأسنان', badge: 'طلب مرتفع',
      title: 'BDS (طب وجراحة الفم والأسنان)', duration: '5 سنوات دراسة + سنة امتياز',
      intake: 'سبتمبر', level: 'درجة البكالوريوس', medium: 'الإنجليزية',
      image: '/images/program-bds.jpg',
      summary: 'تدرب كطبيب أسنان باستخدام مختبرات محاكاة حديثة وجراحة الفم والممارسة السريرية في مستشفيات الجامعة.',
      whyStudy: 'طلب عالمي قوي على أطباء الأسنان المهرة مع دخل مرتفع.',
      highlights: [
        'تشريح الأسنان، التقويم، جراحة الفم والتركيبات',
        'تدريب عملي على كراسي أسنان ثلاثية الأبعاد وأجهزة أشعة حديثة',
        'امتياز رعاية المرضى في السنة النهائية',
        'مسار معتمد لاختبارات ترخيص طب الأسنان'
      ],
      eligibility: 'الثانوية العامة مع الأحياء والكيمياء والفيزياء.',
      careers: 'جراح أسنان، أخصائي تقويم، طبيب تجميل أسنان، صاحب عيادة خاصة.'
    },
    {
      category: 'medical', code: 'الصيدلة', badge: 'خيار شائع',
      title: 'الصيدلة (B.Pharm)', duration: '4 سنوات (بكالوريوس) / 2–3 سنوات (ماجستير)',
      intake: 'سبتمبر', level: 'بكالوريوس وماجستير', medium: 'الإنجليزية',
      image: '/images/program-pharmacy.jpg',
      summary: 'تعلم تركيب الأدوية وسلامتها والصيدلة السريرية والبحث الدوائي في صناعة الدواء المزدهرة في الصين.',
      whyStudy: 'قطاع رعاية صحية عالمي سريع النمو مع فرص في المستشفيات وشركات الأدوية.',
      highlights: [
        'علم الأدوية والكيمياء الدوائية وأنظمة توصيل الدواء',
        'الصيدلة السريرية وإدارة الأدوية بالمستشفيات',
        'مراقبة الجودة والمعايير التنظيمية (GMP)',
        'مشاريع بحثية ومخبرية في تركيب الأدوية'
      ],
      eligibility: 'الثانوية العامة مع الكيمياء والأحياء.',
      careers: 'صيدلي سريري، مسؤول سلامة أدوية، باحث دوائي، مدير ضمان جودة.'
    },
    {
      category: 'medical', code: 'التقنية الطبية', badge: 'رائج',
      title: 'الهندسة الطبية الحيوية', duration: '4 سنوات (بكالوريوس) / 2–3 سنوات (ماجستير)',
      intake: 'سبتمبر', level: 'بكالوريوس وماجستير', medium: 'الإنجليزية',
      image: '/images/program-biomed.jpg',
      summary: 'ادمج بين الرعاية الصحية والهندسة لتصميم أجهزة المستشفيات والتصوير الطبي وأدوات التشخيص الذكية.',
      whyStudy: 'مثالي للطلاب الذين يحبون الطب والتكنولوجيا الحديثة معاً.',
      highlights: [
        'التصوير الطبي، المستشعرات، التشخيص وأجهزة العناية المركزة',
        'المواد الحيوية، الأطراف الصناعية والأجهزة الصحية القابلة للارتداء',
        'الإلكترونيات ومعالجة الإشارات وعلم وظائف الأعضاء',
        'مشاريع مخبرية على تقنيات الأجهزة الطبية الحقيقية'
      ],
      eligibility: 'خلفية علمية تشمل الفيزياء والرياضيات والكيمياء (الأحياء ميزة إضافية).',
      careers: 'مهندس طبي حيوي، أخصائي أجهزة طبية، مدير تقنية مستشفيات، مهندس تطوير.'
    },
    // TRENDING TECH & AI (8)
    {
      category: 'tech', code: 'الذكاء الاصطناعي', badge: 'الأكثر شعبية',
      title: 'الذكاء الاصطناعي (AI)', duration: '4 سنوات (بكالوريوس) / 2–3 سنوات (ماجستير)',
      intake: 'سبتمبر', level: 'بكالوريوس وماجستير', medium: 'الإنجليزية',
      image: '/images/program-ai.jpg',
      summary: 'أتقن تعلم الآلة والتعلم العميق والرؤية الحاسوبية وتطبيقات الذكاء الاصطناعي في إحدى أبرز دول أبحاث AI.',
      whyStudy: 'المجال التقني الأسرع نمواً عالمياً بأعلى الرواتب وفرص العمل عن بُعد.',
      highlights: [
        'بايثون، تعلم الآلة، الشبكات العصبية ومعالجة اللغة الطبيعية',
        'الرؤية الحاسوبية وأنظمة الذكاء الاصطناعي التوليدي',
        'العمل على بيانات حقيقية ونشر النماذج',
        'فرص بحث وتدريب في مراكز التكنولوجيا'
      ],
      eligibility: 'خلفية علمية مع الرياضيات والفيزياء.',
      careers: 'مهندس ذكاء اصطناعي، مطور تعلم آلة، أخصائي NLP، باحث AI.'
    },
    {
      category: 'tech', code: 'الروبوتات', badge: 'طلب مرتفع',
      title: 'الروبوتات والأتمتة', duration: '4 سنوات (بكالوريوس) / 2–3 سنوات (ماجستير)',
      intake: 'سبتمبر', level: 'بكالوريوس وماجستير', medium: 'الإنجليزية',
      image: '/images/program-robotics.jpg',
      summary: 'ابنِ روبوتات ذكية وطائرات مسيرة وأنظمة مصانع مؤتمتة في الصين الرائدة عالمياً في الروبوتات الصناعية.',
      whyStudy: 'مسار هندسي عملي للمستقبل يشغّل المصانع الحديثة والآلات الذكية.',
      highlights: [
        'الأذرع الروبوتية، المستشعرات والأنظمة المدمجة',
        'نظرية التحكم والميكاترونيكس وملاحة الطائرات المسيرة',
        'الأتمتة الصناعية وبرمجة PLC',
        'بناء مخبري عملي ومسابقات روبوتات'
      ],
      eligibility: 'خلفية علمية مع الرياضيات والفيزياء.',
      careers: 'مهندس روبوتات، أخصائي أتمتة، مهندس ميكاترونيكس، مطور طائرات مسيرة.'
    },
    {
      category: 'tech', code: 'تقنية المستقبل', badge: 'نمو سريع',
      title: 'المركبات الكهربائية والطاقة الجديدة', duration: '4 سنوات (بكالوريوس) / 2–3 سنوات (ماجستير)',
      intake: 'سبتمبر', level: 'بكالوريوس وماجستير', medium: 'الإنجليزية',
      image: '/images/program-ev.jpg',
      summary: 'ادرس السيارات الكهربائية وأنظمة البطاريات والطاقة الشمسية والنظيفة مباشرة من الرائد العالمي في EV.',
      whyStudy: 'طلب وظيفي ضخم مع تحول العالم نحو السيارات الكهربائية والطاقة النظيفة.',
      highlights: [
        'محركات السيارات الكهربائية وأنظمة الشحن',
        'هندسة بطاريات الليثيوم وتخزين الطاقة',
        'الطاقة الشمسية والرياح والشبكات الذكية',
        'اطلاع عملي على أحدث تقنيات المركبات الكهربائية'
      ],
      eligibility: 'خلفية علمية مع الرياضيات والفيزياء والكيمياء.',
      careers: 'مهندس تصميم EV، أخصائي بطاريات، مهندس طاقة متجددة، مستشار طاقة.'
    },
    {
      category: 'tech', code: 'الأجهزة', badge: 'راتب مرتفع',
      title: 'أشباه الموصلات وتصميم الرقائق', duration: '4 سنوات (بكالوريوس) / 2–3 سنوات (ماجستير)',
      intake: 'سبتمبر', level: 'بكالوريوس وماجستير', medium: 'الإنجليزية',
      image: '/images/program-chip.jpg',
      summary: 'تعلم كيفية تصميم وتصنيع الرقائق الإلكترونية والمعالجات للهواتف والسيارات وخوادم الذكاء الاصطناعي.',
      whyStudy: 'نقص عالمي في مهندسي الرقائق يجعله من أعلى المجالات دخلاً.',
      highlights: [
        'الإلكترونيات الدقيقة وتصميم الدوائر المتكاملة (IC)',
        'فيزياء أشباه الموصلات وعمليات التصنيع',
        'أنظمة الأجهزة للذكاء الاصطناعي و5G والأجهزة الذكية',
        'محاكاة الرقائق والتدريب في مختبرات الإلكترونيات'
      ],
      eligibility: 'خلفية علمية قوية في الرياضيات والفيزياء.',
      careers: 'مهندس تصميم IC، مهندس عمليات أشباه موصلات، مهندس أجهزة، باحث تطوير.'
    },
    {
      category: 'tech', code: 'البيانات', badge: 'طلب عالمي',
      title: 'علوم البيانات', duration: '4 سنوات (بكالوريوس) / سنتان (ماجستير)',
      intake: 'سبتمبر / مارس', level: 'بكالوريوس وماجستير', medium: 'الإنجليزية',
      image: '/images/program-data.jpg',
      summary: 'حوّل البيانات الضخمة إلى قرارات ذكية باستخدام الإحصاء وبايثون وSQL والتصوير التحليلي.',
      whyStudy: 'كل بنك ومستشفى وشركة تقنية حديثة توظف علماء بيانات.',
      highlights: [
        'Python وR وSQL وتحليل البيانات الضخمة',
        'الإحصاء والاحتمالات والنمذجة التنبؤية',
        'لوحات البيانات المرئية وذكاء الأعمال',
        'مشاريع على مجموعات بيانات صناعية حقيقية'
      ],
      eligibility: 'خلفية علمية أو تجارية/تقنية مع الرياضيات.',
      careers: 'عالم بيانات، محلل بيانات، مطور ذكاء أعمال، مستشار تحليلات.'
    },
    {
      category: 'tech', code: 'الأمن', badge: 'أمان وظيفي عالٍ',
      title: 'الأمن السيبراني', duration: '4 سنوات (بكالوريوس) / سنتان (ماجستير)',
      intake: 'سبتمبر / مارس', level: 'بكالوريوس وماجستير', medium: 'الإنجليزية',
      image: '/images/program-cyber.jpg',
      summary: 'تعلم الاختراق الأخلاقي والدفاع عن الشبكات والأمن الرقمي لحماية البنوك والتطبيقات والمواقع.',
      whyStudy: 'مخاطر بطالة شبه معدومة عالمياً مع فرص عمل دولية وعن بُعد.',
      highlights: [
        'الاختراق الأخلاقي واختبار الاختراق والدفاع',
        'التشفير وأمن الشبكات وجدران الحماية',
        'التحقيق الرقمي والاستجابة للحوادث',
        'محاكاة عملية في مختبرات الأمن السيبراني'
      ],
      eligibility: 'خلفية علمية أو تقنية مع الرياضيات.',
      careers: 'محلل أمن سيبراني، مختبر اختراق، مهندس أمن شبكات، مهندس SOC.'
    },
    {
      category: 'tech', code: 'السحابة', badge: 'رائج',
      title: 'الحوسبة السحابية', duration: '4 سنوات (بكالوريوس) / 2–3 سنوات (ماجستير)',
      intake: 'سبتمبر / مارس', level: 'بكالوريوس وماجستير', medium: 'الإنجليزية',
      image: '/images/program-cloud.jpg',
      summary: 'تعلم كيف تعمل التطبيقات والمواقع وأدوات الذكاء الاصطناعي على الخوادم السحابية والحاويات والأنظمة الموزعة.',
      whyStudy: 'العمود الفقري لأعمال الإنترنت الحديثة برواتب DevOps مرتفعة.',
      highlights: [
        'هندسة السحابة والافتراضية وعناقيد الخوادم',
        'الحاويات (Docker/Kubernetes) وخطوط DevOps',
        'التخزين القابل للتوسع وموازنة الأحمال',
        'نشر عملي لأنظمة الويب السحابية'
      ],
      eligibility: 'الثانوية العامة مع الرياضيات.',
      careers: 'مهندس سحابة، مهندس DevOps، مهندس SRE، مهندس حلول.'
    },
    {
      category: 'tech', code: 'تقنية ذكية', badge: 'ناشئ',
      title: 'إنترنت الأشياء (IoT)', duration: '4 سنوات (بكالوريوس) / 2–3 سنوات (ماجستير)',
      intake: 'سبتمبر', level: 'بكالوريوس وماجستير', medium: 'الإنجليزية',
      image: '/images/program-iot.jpg',
      summary: 'اربط المستشعرات الذكية والأجهزة والبنية التحتية بالإنترنت للمراقبة والتحكم الفوري.',
      whyStudy: 'المحرك الأساسي للمنازل الذكية والمستشفيات الذكية ومدن المستقبل.',
      highlights: [
        'المستشعرات المدمجة والمتحكمات الدقيقة والبروتوكولات اللاسلكية',
        'أنظمة المنزل والزراعة والصناعة الذكية',
        'الحوسبة الطرفية وتكامل البيانات السحابية',
        'بناء نماذج أولية تجمع بين العتاد والبرمجيات'
      ],
      eligibility: 'خلفية علمية مع الرياضيات والفيزياء.',
      careers: 'مهندس IoT، مطور أنظمة مدمجة، مهندس أجهزة ذكية، أخصائي شبكات.'
    },
    // ENGINEERING & CS/IT (8)
    {
      category: 'conventional', code: 'تقنية أساسية', badge: 'شائع',
      title: 'علوم الحاسوب (CS)', duration: '4 سنوات (بكالوريوس) / 2–3 سنوات (ماجستير)',
      intake: 'سبتمبر / مارس', level: 'بكالوريوس وماجستير', medium: 'الإنجليزية',
      image: '/images/program-cs.jpg',
      summary: 'ابنِ أساساً قوياً في البرمجة والخوارزميات وهياكل البيانات ونظرية الحوسبة في أفضل جامعات الصين.',
      whyStudy: 'أكثر الدرجات التقنية مرونة بفرص عمل في كل دولة.',
      highlights: [
        'C/C++ وJava وPython وحل المشكلات',
        'هياكل البيانات والخوارزميات وأنظمة التشغيل',
        'معمارية الحاسوب وقواعد البيانات',
        'مشاريع برمجية جماعية ومشروع تخرج'
      ],
      eligibility: 'الثانوية العامة مع الرياضيات.',
      careers: 'مطور برمجيات، عالم حاسوب، مهندس أنظمة، قائد تقني.'
    },
    {
      category: 'conventional', code: 'تقنية معلومات', badge: 'مسار عالمي',
      title: 'تقنية المعلومات (IT)', duration: '4 سنوات (بكالوريوس) / 2–3 سنوات (ماجستير)',
      intake: 'سبتمبر / مارس', level: 'بكالوريوس وماجستير', medium: 'الإنجليزية',
      image: '/images/program-it.jpg',
      summary: 'ركّز على شبكات الحاسوب وقواعد البيانات المؤسسية وأنظمة الويب وإدارة البنية التحتية التقنية.',
      whyStudy: 'درجة عملية ذات طلب عالمي مرتفع على مسؤولي ومحللي IT.',
      highlights: [
        'شبكات الحاسوب والتوجيه وإدارة الخوادم',
        'إدارة قواعد البيانات ونشر تطبيقات الويب',
        'إدارة مشاريع IT واستكشاف الأخطاء',
        'عمل مخبري عملي بأدوات مؤسسية'
      ],
      eligibility: 'الثانوية العامة مع الرياضيات.',
      careers: 'مهندس شبكات، مدير أنظمة، مستشار IT، مدير قواعد بيانات.'
    },
    {
      category: 'conventional', code: 'برمجيات', badge: 'طلب مرتفع',
      title: 'هندسة البرمجيات', duration: '4 سنوات (بكالوريوس) / 2–3 سنوات (ماجستير)',
      intake: 'سبتمبر / مارس', level: 'بكالوريوس وماجستير', medium: 'الإنجليزية',
      image: '/images/program-software.jpg',
      summary: 'يركز على تطوير التطبيقات العملية وتطوير الويب المتكامل واختبار البرمجيات وبناء منتجات رقمية.',
      whyStudy: 'مسار مباشر وعملي لتصبح مطور برمجيات محترفاً.',
      highlights: [
        'تطوير تطبيقات الويب والهاتف المتكاملة',
        'معمارية البرمجيات ومنهجية Agile',
        'الاختبار الآلي وضمان الجودة',
        'مشاريع برمجية تحاكي بيئة العمل'
      ],
      eligibility: 'الثانوية العامة مع الرياضيات.',
      careers: 'مطور Full-Stack، مطور تطبيقات جوال، مهندس جودة، مهندس منتجات.'
    },
    {
      category: 'conventional', code: 'هندسة', badge: 'خيار كلاسيكي',
      title: 'الهندسة الكهربائية (EEE)', duration: '4 سنوات (بكالوريوس) / 2–3 سنوات (ماجستير)',
      intake: 'سبتمبر', level: 'بكالوريوس وماجستير', medium: 'الإنجليزية',
      image: '/images/program-eee.jpg',
      summary: 'ادرس أنظمة الطاقة والإلكترونيات وتصميم الدوائر وهندسة التحكم للصناعات والاتصالات.',
      whyStudy: 'أساس قوي ومحترم لمهن الطاقة والتكنولوجيا والتصنيع.',
      highlights: [
        'الدوائر الكهربائية وتوليد الطاقة والشبكات الذكية',
        'الإلكترونيات التناظرية والرقمية والمتحكمات',
        'معالجة الإشارات والاتصالات وأنظمة التحكم',
        'تدريب عملي في المختبرات الكهربائية'
      ],
      eligibility: 'خلفية علمية مع الرياضيات والفيزياء.',
      careers: 'مهندس كهربائي، مهندس محطات طاقة، مهندس إلكترونيات، أخصائي اتصالات.'
    },
    {
      category: 'conventional', code: 'هندسة', badge: 'طلب مستمر',
      title: 'الهندسة الميكانيكية', duration: '4 سنوات (بكالوريوس) / 2–3 سنوات (ماجستير)',
      intake: 'سبتمبر', level: 'بكالوريوس وماجستير', medium: 'الإنجليزية',
      image: '/images/program-mechanical.jpg',
      summary: 'تعلم كيفية تصميم ونمذجة وتصنيع الآلات والمحركات والأنظمة الصناعية.',
      whyStudy: 'تخصص هندسي دائم الطلب في السيارات والطيران والمصانع.',
      highlights: [
        'التصميم ثلاثي الأبعاد CAD/CAM والرسم الهندسي',
        'الديناميكا الحرارية وميكانيكا الموائع وعلم المواد',
        'عمليات التصنيع وماكينات CNC',
        'ورش عمل ومشاريع تصميم صناعي'
      ],
      eligibility: 'خلفية علمية مع الرياضيات والفيزياء.',
      careers: 'مهندس ميكانيكي، مهندس تصميم، مهندس سيارات، مدير عمليات.'
    },
    {
      category: 'conventional', code: 'هندسة', badge: 'بنية تحتية',
      title: 'الهندسة المدنية', duration: '4 سنوات (بكالوريوس) / 2–3 سنوات (ماجستير)',
      intake: 'سبتمبر', level: 'بكالوريوس وماجستير', medium: 'الإنجليزية',
      image: '/images/program-civil.jpg',
      summary: 'ادرس التصميم الإنشائي والجسور وناطحات السحاب والطرق والبنية التحتية الذكية في الصين.',
      whyStudy: 'تشتهر الصين عالمياً بالمشاريع العملاقة والجسور والمدن الحديثة.',
      highlights: [
        'التحليل الإنشائي وتصميم الخرسانة والفولاذ',
        'المساحة والجيوتقنية وهندسة الطرق',
        'نمذجة CAD/BIM وإدارة التشييد',
        'الهندسة الميدانية وتخطيط المدن المستدامة'
      ],
      eligibility: 'خلفية علمية مع الرياضيات والفيزياء.',
      careers: 'مهندس مدني، مهندس إنشائي، مدير إنشاءات، مخطط مدن.'
    },
    {
      category: 'conventional', code: 'هندسة', badge: 'صناعي',
      title: 'الهندسة الكيميائية', duration: '4 سنوات (بكالوريوس) / 2–3 سنوات (ماجستير)',
      intake: 'سبتمبر', level: 'بكالوريوس وماجستير', medium: 'الإنجليزية',
      image: '/images/program-chemical.jpg',
      summary: 'تعلم الكيمياء الصناعية وعلم المواد والصناعات الدوائية والعمليات الكيميائية النظيفة.',
      whyStudy: 'درجة أساسية للصناعات الدوائية والطاقة والبوليمرات.',
      highlights: [
        'هندسة التفاعلات الكيميائية والديناميكا الحرارية',
        'معالجة الأدوية والبوليمرات',
        'السلامة البيئية والعمليات الخضراء',
        'تجارب مخبرية حديثة ومحاكاة مصانع'
      ],
      eligibility: 'خلفية علمية مع الرياضيات والفيزياء والكيمياء.',
      careers: 'مهندس عمليات، مهندس إنتاج دوائي، عالم مواد، مسؤول سلامة.'
    },
    {
      category: 'conventional', code: 'التصميم', badge: 'تقنية إبداعية',
      title: 'العمارة والتصميم العمراني', duration: '5 سنوات (بكالوريوس) / 2–3 سنوات (ماجستير)',
      intake: 'سبتمبر', level: 'بكالوريوس وماجستير', medium: 'الإنجليزية',
      image: '/images/program-architecture.jpg',
      summary: 'صمّم مباني حديثة وحرماً صديقاً للبيئة ومساحات مدن ذكية مستوحاة من أفق الصين المعماري.',
      whyStudy: 'مزيج رائع بين الإبداع والهندسة والتصميم الرقمي ثلاثي الأبعاد.',
      highlights: [
        'الرسم المعماري والنمذجة 3D وبرامج BIM',
        'المباني الخضراء المستدامة والتخطيط الداخلي',
        'استوديوهات تصميم المناظر الحضرية والمدن الذكية',
        'مشاريع استوديو مبنية على ملف الأعمال'
      ],
      eligibility: 'الثانوية العامة (الاهتمام بالرسم والتصميم ميزة إضافية).',
      careers: 'مهندس معماري، مصمم عمراني، مهندس داخلي، أخصائي إظهار 3D.'
    },
    // BUSINESS, TRADE & TOURISM (4)
    {
      category: 'business', code: 'بكالوريوس', badge: 'شائع',
      title: 'BBA (إدارة الأعمال)', duration: '4 سنوات (بكالوريوس)',
      intake: 'سبتمبر / مارس', level: 'بكالوريوس', medium: 'الإنجليزية',
      image: '/images/program-bba.jpg',
      summary: 'ابنِ أساساً قوياً في التسويق والمالية والمحاسبة وإدارة الموارد البشرية.',
      whyStudy: 'الدرجة الأولى المثالية لخريجي الثانوية الطامحين لمهن الشركات أو ريادة الأعمال.',
      highlights: [
        'تخصصات أساسية: التسويق، المالية، المحاسبة وHR',
        'التواصل التجاري والاقتصاد والقيادة',
        'الأعمال الرقمية ودراسات الحالة العملية',
        'عروض جماعية ومشاريع ناشئة'
      ],
      eligibility: 'الثانوية العامة من أي تخصص (علمي أو أدبي أو تجاري).',
      careers: 'تنفيذي تسويق، محلل مالي، موظف موارد بشرية، مطور أعمال.'
    },
    {
      category: 'business', code: 'ماجستير', badge: 'قيادة',
      title: 'MBA (ماجستير إدارة الأعمال)', duration: 'سنتان (ماجستير)',
      intake: 'سبتمبر / مارس', level: 'ماجستير', medium: 'الإنجليزية',
      image: '/images/program-mba.jpg',
      summary: 'ارتقِ بمسارك المهني مع ماجستير عالمي في الإدارة الاستراتيجية أو المالية أو التسويق الدولي أو سلاسل الإمداد.',
      whyStudy: 'مصمم للخريجين والمهنيين المتجهين نحو الأدوار الإدارية العليا.',
      highlights: [
        'تخصصات: الاستراتيجية، المالية، التسويق وسلاسل الإمداد',
        'دراسات حالة عالمية واتخاذ القرار التنفيذي',
        'شبكات أعمال عابرة للحدود في الصين',
        'رسالة ماجستير ومشروع استشاري عملي'
      ],
      eligibility: 'درجة بكالوريوس في أي تخصص (بعض الجامعات تفضل خبرة 1–2 سنة).',
      careers: 'مدير أعمال، مدير عمليات، مستشار استراتيجي، رائد أعمال.'
    },
    {
      category: 'business', code: 'التجارة', badge: 'طلب مرتفع',
      title: 'الأعمال والتجارة الدولية', duration: '4 سنوات (بكالوريوس) / سنتان (ماجستير)',
      intake: 'سبتمبر / مارس', level: 'بكالوريوس وماجستير', medium: 'الإنجليزية',
      image: '/images/program-business.jpg',
      summary: 'تعلم الاستيراد والتصدير وسلاسل الإمداد والتجارة الإلكترونية من داخل أكبر مركز تصنيع في العالم.',
      whyStudy: 'مثالي للمصدرين والمستوردين ومديري التجارة العالمية المستقبليين.',
      highlights: [
        'قواعد الاستيراد والتصدير والجمارك واللوجستيات العالمية',
        'التجارة الإلكترونية العابرة للحدود',
        'التمويل الدولي والتسعير والتفاوض',
        'استراتيجيات سلسلة الإمداد والتوريد من الصين'
      ],
      eligibility: 'الثانوية العامة من أي تخصص.',
      careers: 'مدير استيراد وتصدير، محلل سلاسل إمداد، أخصائي تجارة إلكترونية.'
    },
    {
      category: 'business', code: 'الضيافة', badge: 'خدمة عالمية',
      title: 'إدارة السياحة والضيافة', duration: '4 سنوات (بكالوريوس) / سنتان (ماجستير)',
      intake: 'سبتمبر / مارس', level: 'بكالوريوس وماجستير', medium: 'الإنجليزية',
      image: '/images/program-tourism.jpg',
      summary: 'ادرس إدارة الفنادق الدولية والعمليات السياحية وتنظيم الفعاليات وخدمة العملاء الفاخرة.',
      whyStudy: 'قطاع عالمي سريع النمو مع فرص سفر ومسارات مهنية شيقة.',
      highlights: [
        'عمليات الفنادق والمنتجعات والمكاتب الأمامية والأغذية والمشروبات',
        'التخطيط السياحي الدولي وضيافة الطيران',
        'إدارة الفعاليات والمؤتمرات والخدمات الفاخرة',
        'تدريب عملي على التواصل وخدمة الضيوف'
      ],
      eligibility: 'الثانوية العامة من أي تخصص.',
      careers: 'مدير فندق، مسؤول سياحة، منسق فعاليات، تنفيذي ضيافة طيران.'
    },
    // CHINESE LANGUAGE (1)
    {
      category: 'language', code: 'اللغة', badge: 'الأكثر شعبية',
      title: 'برنامج اللغة الصينية', duration: '6 أشهر أو سنة واحدة',
      intake: 'مارس / سبتمبر', level: 'غير جامعي / تأسيسي', medium: 'الصينية (مناسب للمبتدئين)',
      image: '/images/program-language.jpg',
      summary: 'تعلم التحدث والقراءة والكتابة باللغة الصينية بسهولة من الصفر. أفضل خطوة أولى قبل الدراسة أو المنحة في الصين.',
      whyStudy: 'يفتح أبواب المنح الدراسية وفرص العمل وأفضل الجامعات الصينية.',
      highlights: [
        'تدريب يومي على المحادثة والاستماع والقراءة والكتابة',
        'إعداد لاختبار HSK (من المستوى 1 إلى 4/5)',
        'الثقافة الصينية وجولات الحرم الجامعي والتواصل الواقعي',
        'مسار سهل للترقية إلى برنامج درجة مع منحة دراسية'
      ],
      eligibility: 'خريج ثانوية عامة أو طالب جامعي. لا يشترط معرفة مسبقة بالصينية.',
      careers: 'مترجم، منسق تجارة دولية، طالب منحة جامعية، مسؤول تواصل مؤسسي.'
    }
  ]
  ,
  fr: [
    // MEDICAL, BDS & MEDTECH (4)
    {
      category: 'medical', code: 'Médecine', badge: 'Choix classique',
      title: 'MBBS (Médecine et Chirurgie)', duration: '5 ans d’études + 1 an de stage',
      intake: 'Septembre / Mars', level: 'Licence (Bachelor)', medium: 'Anglais',
      image: '/images/program-mbbs.jpg',
      summary: 'Devenez médecin qualifié dans des universités chinoises approuvées par le MOE et listées par l’OMS avec des laboratoires modernes et une formation clinique à l’hôpital.',
      whyStudy: 'Diplôme de médecine reconnu à l’international à des frais de scolarité abordables.',
      highlights: [
        'Anatomie, physiologie, pathologie, pharmacologie et chirurgie',
        'Stages hospitaliers pratiques avec des médecins expérimentés',
        'Cours en anglais avec chinois de base pour parler aux patients',
        'Préparation aux examens d’agrément (BMDC, NMC, USMLE, PLAB)'
      ],
      eligibility: 'Baccalauréat / A-Level / 12e année avec de bonnes notes en biologie, chimie et physique.',
      careers: 'Médecin hospitalier, chirurgien, chercheur médical, spécialiste en santé publique.'
    },
    {
      category: 'medical', code: 'Dentisterie', badge: 'Forte demande',
      title: 'BDS (Chirurgie dentaire)', duration: '5 ans d’études + 1 an de stage',
      intake: 'Septembre', level: 'Licence (Bachelor)', medium: 'Anglais',
      image: '/images/program-bds.jpg',
      summary: 'Formez-vous comme dentiste grâce à des laboratoires de simulation modernes, la chirurgie buccale et la pratique clinique en hôpital universitaire.',
      whyStudy: 'Forte demande mondiale pour des chirurgiens-dentistes qualifiés avec un fort potentiel de revenus.',
      highlights: [
        'Anatomie dentaire, orthodontie, chirurgie buccale et prothèses',
        'Formation pratique avec fauteuils 3D modernes et laboratoires radiologiques',
        'Stage clinique auprès des patients en dernière année',
        'Parcours reconnu pour les examens d’exercice dentaire'
      ],
      eligibility: 'Baccalauréat / A-Level / 12e année avec biologie, chimie et physique.',
      careers: 'Chirurgien-dentiste, orthodontiste, dentiste esthétique, propriétaire de clinique.'
    },
    {
      category: 'medical', code: 'Pharmacie', badge: 'Choix populaire',
      title: 'Pharmacie (B.Pharm)', duration: '4 ans (B.Pharm) / 2–3 ans (M.Pharm)',
      intake: 'Septembre', level: 'Licence & Master', medium: 'Anglais',
      image: '/images/program-pharmacy.jpg',
      summary: 'Apprenez la formulation des médicaments, la pharmacovigilance, la pharmacie clinique et la recherche pharmaceutique en Chine.',
      whyStudy: 'Secteur de la santé mondial en pleine croissance avec des débouchés à l’hôpital et en laboratoire.',
      highlights: [
        'Pharmacologie, chimie médicinale et vectorisation des médicaments',
        'Pharmacie clinique et gestion médicamenteuse hospitalière',
        'Contrôle qualité et normes réglementaires (BPF / GMP)',
        'Formulation en laboratoire et projets de recherche'
      ],
      eligibility: 'Baccalauréat / A-Level / 12e année avec chimie et biologie.',
      careers: 'Pharmacien clinicien, chargé de pharmacovigilance, chercheur R&D, responsable qualité.'
    },
    {
      category: 'medical', code: 'MedTech', badge: 'Tendance',
      title: 'Génie biomédical', duration: '4 ans (B.Sc.) / 2–3 ans (M.Sc.)',
      intake: 'Septembre', level: 'Licence & Master', medium: 'Anglais',
      image: '/images/program-biomed.jpg',
      summary: 'Combinez santé et ingénierie pour concevoir des équipements hospitaliers, l’imagerie IRM/CT et des dispositifs de diagnostic intelligents.',
      whyStudy: 'Idéal pour les étudiants passionnés à la fois par la médecine et la technologie.',
      highlights: [
        'Imagerie médicale, capteurs, diagnostic et équipements de réanimation',
        'Biomatériaux, prothèses et dispositifs de santé connectés',
        'Électronique, traitement du signal et physiologie humaine',
        'Projets en laboratoire sur de véritables technologies médicales'
      ],
      eligibility: 'Filière scientifique avec physique, mathématiques et chimie (biologie recommandée).',
      careers: 'Ingénieur biomédical, spécialiste dispositifs médicaux, responsable technique hospitalier, ingénieur R&D.'
    },
    // TRENDING TECH & AI (8)
    {
      category: 'tech', code: 'IA', badge: 'Le plus populaire',
      title: 'Intelligence Artificielle (IA)', duration: '4 ans (B.Sc.) / 2–3 ans (M.Sc.)',
      intake: 'Septembre', level: 'Licence & Master', medium: 'Anglais',
      image: '/images/program-ai.jpg',
      summary: 'Maîtrisez le machine learning, le deep learning, la vision par ordinateur et les applications d’IA dans l’un des pays leaders de la recherche.',
      whyStudy: 'Le domaine technologique à la plus forte croissance mondiale avec des salaires élevés.',
      highlights: [
        'Python, Machine Learning, réseaux de neurones et NLP',
        'Vision par ordinateur et systèmes d’IA générative',
        'Jeux de données réels et déploiement de modèles',
        'Opportunités de recherche et de stages en pôles technologiques'
      ],
      eligibility: 'Filière scientifique avec mathématiques et physique.',
      careers: 'Ingénieur IA, développeur Machine Learning, spécialiste NLP, chercheur en IA.'
    },
    {
      category: 'tech', code: 'Robotique', badge: 'Forte demande',
      title: 'Robotique et Automatisation', duration: '4 ans (B.Sc.) / 2–3 ans (M.Sc.)',
      intake: 'Septembre', level: 'Licence & Master', medium: 'Anglais',
      image: '/images/program-robotics.jpg',
      summary: 'Construisez des robots intelligents, des drones et des systèmes d’usine automatisés en Chine, leader mondial de la robotique industrielle.',
      whyStudy: 'Une carrière d’ingénierie pratique tournée vers l’avenir des usines intelligentes.',
      highlights: [
        'Bras robotisés, capteurs, actionneurs et systèmes embarqués',
        'Théorie du contrôle, mécatronique et navigation de drones',
        'Automatisation industrielle et programmation PLC',
        'Travaux pratiques en laboratoire et compétitions de robotique'
      ],
      eligibility: 'Filière scientifique avec mathématiques et physique.',
      careers: 'Ingénieur en robotique, spécialiste automatisation, ingénieur mécatronique, développeur drones.'
    },
    {
      category: 'tech', code: 'Tech d’avenir', badge: 'Croissance rapide',
      title: 'Véhicules électriques et énergies nouvelles', duration: '4 ans (B.Sc.) / 2–3 ans (M.Sc.)',
      intake: 'Septembre', level: 'Licence & Master', medium: 'Anglais',
      image: '/images/program-ev.jpg',
      summary: 'Étudiez les voitures électriques, les batteries modernes, l’énergie solaire et verte directement auprès du leader mondial.',
      whyStudy: 'Demande massive liée à la transition mondiale vers la mobilité électrique et l’énergie propre.',
      highlights: [
        'Moteurs électriques, groupes motopropulseurs et recharge',
        'Ingénierie des batteries lithium-ion et stockage d’énergie',
        'Énergie solaire, éolienne et réseaux électriques intelligents',
        'Immersion pratique dans les technologies VE modernes'
      ],
      eligibility: 'Filière scientifique avec mathématiques, physique et chimie.',
      careers: 'Ingénieur VE, spécialiste batteries, ingénieur énergies renouvelables, consultant énergie.'
    },
    {
      category: 'tech', code: 'Matériel', badge: 'Salaire élevé',
      title: 'Semi-conducteurs et conception de puces', duration: '4 ans (B.Sc.) / 2–3 ans (M.Sc.)',
      intake: 'Septembre', level: 'Licence & Master', medium: 'Anglais',
      image: '/images/program-chip.jpg',
      summary: 'Apprenez à concevoir et fabriquer les puces et processeurs pour smartphones, voitures et serveurs d’IA.',
      whyStudy: 'La pénurie mondiale d’ingénieurs en puces en fait l’un des domaines les mieux rémunérés.',
      highlights: [
        'Microélectronique, conception de circuits et circuits intégrés (IC)',
        'Physique des semi-conducteurs et procédés de fabrication',
        'Systèmes matériels pour l’IA, la 5G et les objets connectés',
        'Simulation de puces et formation en laboratoire électronique'
      ],
      eligibility: 'Filière scientifique avec solides bases en mathématiques et physique.',
      careers: 'Ingénieur conception IC, ingénieur procédés semi-conducteurs, architecte matériel, R&D.'
    },
    {
      category: 'tech', code: 'Données', badge: 'Demande mondiale',
      title: 'Science des données (Data Science)', duration: '4 ans (B.Sc.) / 2 ans (M.Sc.)',
      intake: 'Septembre / Mars', level: 'Licence & Master', medium: 'Anglais',
      image: '/images/program-data.jpg',
      summary: 'Transformez les mégadonnées en décisions stratégiques grâce aux statistiques, Python, SQL et l’analyse prédictive.',
      whyStudy: 'Toutes les banques, hôpitaux et entreprises tech recrutent des data scientists.',
      highlights: [
        'Python, R, SQL et analyse Big Data',
        'Statistiques, probabilités et modélisation prédictive',
        'Tableaux de bord de visualisation et Business Intelligence',
        'Projets sur des jeux de données industriels réels'
      ],
      eligibility: 'Filière scientifique, commerce ou IT avec mathématiques.',
      careers: 'Data Scientist, analyste de données, développeur BI, consultant analytique.'
    },
    {
      category: 'tech', code: 'Sécurité', badge: 'Haute sécurité',
      title: 'Cybersécurité', duration: '4 ans (B.Sc.) / 2 ans (M.Sc.)',
      intake: 'Septembre / Mars', level: 'Licence & Master', medium: 'Anglais',
      image: '/images/program-cyber.jpg',
      summary: 'Apprenez le piratage éthique, la défense réseau et la sécurité numérique pour protéger banques et applications.',
      whyStudy: 'Risque de chômage quasi nul dans le monde avec de fortes opportunités internationales.',
      highlights: [
        'Piratage éthique, tests d’intrusion et cyberdéfense',
        'Cryptographie, sécurité réseau et pare-feu',
        'Investigation numérique et réponse aux incidents',
        'Simulations pratiques en laboratoire de cybersécurité'
      ],
      eligibility: 'Filière scientifique ou IT avec mathématiques.',
      careers: 'Analyste cybersécurité, hacker éthique, architecte sécurité, ingénieur SOC.'
    },
    {
      category: 'tech', code: 'Cloud', badge: 'Tendance',
      title: 'Cloud Computing', duration: '4 ans (B.Sc.) / 2–3 ans (M.Sc.)',
      intake: 'Septembre / Mars', level: 'Licence & Master', medium: 'Anglais',
      image: '/images/program-cloud.jpg',
      summary: 'Apprenez comment les applications, sites web et outils d’IA tournent sur les serveurs cloud, la virtualisation et Docker.',
      whyStudy: 'Pilier central des entreprises web modernes avec des postes DevOps très bien payés.',
      highlights: [
        'Architecture cloud, virtualisation et clusters de serveurs',
        'Conteneurs (Docker/Kubernetes) et pipelines DevOps',
        'Stockage évolutif, équilibrage de charge et haute disponibilité',
        'Déploiement pratique de systèmes web dans le cloud'
      ],
      eligibility: 'Baccalauréat / A-Level / 12e année avec mathématiques.',
      careers: 'Ingénieur Cloud, ingénieur DevOps, SRE, architecte solutions.'
    },
    {
      category: 'tech', code: 'Smart Tech', badge: 'Émergent',
      title: 'Internet des objets (IoT)', duration: '4 ans (B.Sc.) / 2–3 ans (M.Sc.)',
      intake: 'Septembre', level: 'Licence & Master', medium: 'Anglais',
      image: '/images/program-iot.jpg',
      summary: 'Connectez capteurs intelligents, appareils et infrastructures urbaines à Internet pour le suivi et le contrôle en temps réel.',
      whyStudy: 'Au cœur des maisons intelligentes, hôpitaux connectés et villes de demain.',
      highlights: [
        'Capteurs embarqués, microcontrôleurs et protocoles sans fil',
        'Maison intelligente, agriculture connectée et IoT industriel',
        'Edge computing et intégration de données cloud',
        'Prototypage pratique matériel et logiciel'
      ],
      eligibility: 'Filière scientifique avec mathématiques et physique.',
      careers: 'Ingénieur IoT, développeur systèmes embarqués, architecte objets connectés, spécialiste réseau.'
    },
    // ENGINEERING & CS/IT (8)
    {
      category: 'conventional', code: 'Tech de base', badge: 'Populaire',
      title: 'Informatique (Computer Science)', duration: '4 ans (B.Sc.) / 2–3 ans (M.Sc.)',
      intake: 'Septembre / Mars', level: 'Licence & Master', medium: 'Anglais',
      image: '/images/program-cs.jpg',
      summary: 'Acquérez des bases solides en programmation, algorithmes, structures de données et théorie informatique en Chine.',
      whyStudy: 'Le diplôme technologique le plus polyvalent avec des débouchés dans tous les pays.',
      highlights: [
        'C/C++, Java, Python et résolution de problèmes',
        'Structures de données, algorithmes et systèmes d’exploitation',
        'Architecture des ordinateurs et bases de données',
        'Projets de code en équipe et mémoire de fin d’études'
      ],
      eligibility: 'Baccalauréat / A-Level / 12e année avec mathématiques.',
      careers: 'Développeur logiciel, informaticien, ingénieur systèmes, responsable technique.'
    },
    {
      category: 'conventional', code: 'IT', badge: 'Carrière mondiale',
      title: 'Technologies de l’information (IT)', duration: '4 ans (B.Sc.) / 2–3 ans (M.Sc.)',
      intake: 'Septembre / Mars', level: 'Licence & Master', medium: 'Anglais',
      image: '/images/program-it.jpg',
      summary: 'Concentrez-vous sur les réseaux informatiques, les bases de données d’entreprise et la gestion des infrastructures IT.',
      whyStudy: 'Diplôme pratique très demandé pour les administrateurs et analystes IT.',
      highlights: [
        'Réseaux informatiques, routage et administration serveur',
        'Gestion de bases de données et déploiement web',
        'Gestion de projets IT et dépannage système',
        'Travaux pratiques avec des outils d’entreprise'
      ],
      eligibility: 'Baccalauréat / A-Level / 12e année avec mathématiques.',
      careers: 'Ingénieur réseau, administrateur système, consultant IT, administrateur bases de données.'
    },
    {
      category: 'conventional', code: 'Logiciel', badge: 'Forte demande',
      title: 'Génie logiciel', duration: '4 ans (B.Sc.) / 2–3 ans (M.Sc.)',
      intake: 'Septembre / Mars', level: 'Licence & Master', medium: 'Anglais',
      image: '/images/program-software.jpg',
      summary: 'Axé sur le développement d’applications réelles, le web full-stack, les tests et la création de produits numériques évolutifs.',
      whyStudy: 'Voie directe et pratique pour devenir développeur logiciel professionnel.',
      highlights: [
        'Développement web et mobile full-stack',
        'Architecture logicielle, Agile et travail en équipe',
        'Tests automatisés, assurance qualité et débogage',
        'Projets logiciels de synthèse orientés industrie'
      ],
      eligibility: 'Baccalauréat / A-Level / 12e année avec mathématiques.',
      careers: 'Développeur Full-Stack, ingénieur mobile, ingénieur QA, ingénieur produit.'
    },
    {
      category: 'conventional', code: 'Ingénierie', badge: 'Choix classique',
      title: 'Génie électrique (EEE)', duration: '4 ans (B.Sc.) / 2–3 ans (M.Sc.)',
      intake: 'Septembre', level: 'Licence & Master', medium: 'Anglais',
      image: '/images/program-eee.jpg',
      summary: 'Étudiez les systèmes électriques, l’électronique, la conception de circuits et l’automatique pour l’industrie et les télécoms.',
      whyStudy: 'Base solide et respectée dans l’énergie, la tech et l’industrie.',
      highlights: [
        'Circuits électriques, production d’énergie et réseaux intelligents',
        'Électronique analogique/numérique et microcontrôleurs',
        'Traitement du signal, télécoms et systèmes de contrôle',
        'Travaux pratiques et tests en laboratoire électrique'
      ],
      eligibility: 'Filière scientifique avec mathématiques et physique.',
      careers: 'Ingénieur électricien, ingénieur centrale, ingénieur électronique, spécialiste télécoms.'
    },
    {
      category: 'conventional', code: 'Ingénierie', badge: 'Intemporel',
      title: 'Génie mécanique', duration: '4 ans (B.Sc.) / 2–3 ans (M.Sc.)',
      intake: 'Septembre', level: 'Licence & Master', medium: 'Anglais',
      image: '/images/program-mechanical.jpg',
      summary: 'Apprenez comment les machines, moteurs et systèmes industriels sont conçus, modélisés et fabriqués.',
      whyStudy: 'Domaine indémodable recherché dans l’automobile, l’aérospatiale et l’industrie.',
      highlights: [
        'Conception 3D CAD/CAM, dessin technique et modélisation',
        'Thermodynamique, mécanique des fluides et science des matériaux',
        'Procédés de fabrication et machines CNC',
        'Ateliers et projets de conception industrielle'
      ],
      eligibility: 'Filière scientifique avec mathématiques et physique.',
      careers: 'Ingénieur mécanique, ingénieur conception, ingénieur automobile, responsable opérations.'
    },
    {
      category: 'conventional', code: 'Ingénierie', badge: 'Infrastructure',
      title: 'Génie civil', duration: '4 ans (B.Sc.) / 2–3 ans (M.Sc.)',
      intake: 'Septembre', level: 'Licence & Master', medium: 'Anglais',
      image: '/images/program-civil.jpg',
      summary: 'Étudiez la conception structurelle, les ponts, gratte-ciel, autoroutes et infrastructures urbaines intelligentes en Chine.',
      whyStudy: 'La Chine est mondialement reconnue pour ses mégaprojets et ses villes modernes.',
      highlights: [
        'Analyse structurelle, béton et charpente métallique',
        'Topographie, géotechnique et génie routier',
        'Modélisation CAD/BIM et gestion de chantier',
        'Ingénierie de site et urbanisme durable'
      ],
      eligibility: 'Filière scientifique avec mathématiques et physique.',
      careers: 'Ingénieur civil, ingénieur structure, chef de chantier, urbaniste.'
    },
    {
      category: 'conventional', code: 'Ingénierie', badge: 'Industriel',
      title: 'Génie chimique', duration: '4 ans (B.Sc.) / 2–3 ans (M.Sc.)',
      intake: 'Septembre', level: 'Licence & Master', medium: 'Anglais',
      image: '/images/program-chemical.jpg',
      summary: 'Apprenez la chimie industrielle, la science des matériaux, la pharmacie et les procédés chimiques propres.',
      whyStudy: 'Diplôme clé pour la pharmacie, l’énergie, les polymères et la fabrication durable.',
      highlights: [
        'Génie des réactions chimiques et thermodynamique',
        'Procédés pharmaceutiques et polymères',
        'Sécurité environnementale et chimie verte',
        'Expériences en laboratoire moderne et simulation'
      ],
      eligibility: 'Filière scientifique avec mathématiques, physique et chimie.',
      careers: 'Ingénieur procédés, ingénieur production pharma, spécialiste matériaux, responsable sécurité.'
    },
    {
      category: 'conventional', code: 'Design', badge: 'Tech créative',
      title: 'Architecture et design urbain', duration: '5 ans (B.Arch) / 2–3 ans (M.Arch)',
      intake: 'Septembre', level: 'Licence & Master', medium: 'Anglais',
      image: '/images/program-architecture.jpg',
      summary: 'Concevez des bâtiments modernes, des campus écologiques et des espaces urbains inspirés de l’architecture chinoise.',
      whyStudy: 'Un excellent mélange de créativité, d’ingénierie et de design numérique 3D.',
      highlights: [
        'Dessin architectural, modélisation 3D et logiciels BIM',
        'Bâtiments verts durables et aménagement intérieur',
        'Ateliers de paysage urbain et de ville intelligente',
        'Projets en studio basés sur un portfolio'
      ],
      eligibility: 'Baccalauréat / A-Level / 12e année (intérêt pour le dessin/design apprécié).',
      careers: 'Architecte, urbaniste, architecte d’intérieur, spécialiste visualisation 3D.'
    },
    // BUSINESS, TRADE & TOURISM (4)
    {
      category: 'business', code: 'Licence', badge: 'Populaire',
      title: 'BBA (Administration des affaires)', duration: '4 ans (Licence)',
      intake: 'Septembre / Mars', level: 'Premier cycle (Licence)', medium: 'Anglais',
      image: '/images/program-bba.jpg',
      summary: 'Acquérez des bases solides en marketing, finance, comptabilité et gestion des ressources humaines.',
      whyStudy: 'Premier diplôme idéal pour viser une carrière en entreprise ou lancer une startup.',
      highlights: [
        'Majeures : Marketing, Finance, Comptabilité et RH',
        'Communication d’entreprise, économie et leadership',
        'Commerce numérique et études de cas pratiques',
        'Présentations d’équipe et pitch de projets'
      ],
      eligibility: 'Baccalauréat / A-Level / 12e année toutes filières.',
      careers: 'Chargé marketing, analyste financier, chargé RH, responsable développement.'
    },
    {
      category: 'business', code: 'Master', badge: 'Leadership',
      title: 'MBA (Master of Business Admin)', duration: '2 ans (Master)',
      intake: 'Septembre / Mars', level: 'Deuxième cycle (Master)', medium: 'Anglais',
      image: '/images/program-mba.jpg',
      summary: 'Faites évoluer votre carrière avec un Master en stratégie, finance d’entreprise, marketing international ou supply chain.',
      whyStudy: 'Conçu pour les diplômés et professionnels visant des postes de direction.',
      highlights: [
        'Spécialisations : Stratégie, Finance, Marketing & Supply Chain',
        'Études de cas mondiales et prise de décision exécutive',
        'Réseautage d’affaires international en Chine',
        'Mémoire de master et projet de conseil pratique'
      ],
      eligibility: 'Licence dans toute discipline (1–2 ans d’expérience appréciés).',
      careers: 'Directeur commercial, directeur opérations, consultant stratégie, entrepreneur.'
    },
    {
      category: 'business', code: 'Commerce', badge: 'Forte demande',
      title: 'Commerce et affaires internationales', duration: '4 ans (Licence) / 2 ans (Master)',
      intake: 'Septembre / Mars', level: 'Licence & Master', medium: 'Anglais',
      image: '/images/program-business.jpg',
      summary: 'Apprenez l’import-export, la supply chain et l’e-commerce transfrontalier au cœur du plus grand pôle industriel mondial.',
      whyStudy: 'Parfait pour les futurs exportateurs, importateurs et managers commerciaux.',
      highlights: [
        'Règles d’import/export, douanes et logistique mondiale',
        'E-commerce transfrontalier et commerce digital',
        'Finance internationale, tarification et négociation',
        'Stratégies d’approvisionnement en Chine'
      ],
      eligibility: 'Baccalauréat / A-Level / 12e année toutes filières.',
      careers: 'Responsable import-export, analyste supply chain, spécialiste e-commerce.'
    },
    {
      category: 'business', code: 'Hôtellerie', badge: 'Service mondial',
      title: 'Tourisme et gestion hôtelière', duration: '4 ans (Licence) / 2 ans (Master)',
      intake: 'Septembre / Mars', level: 'Licence & Master', medium: 'Anglais',
      image: '/images/program-tourism.jpg',
      summary: 'Étudiez la gestion hôtelière internationale, le tourisme, l’événementiel et le service client de luxe.',
      whyStudy: 'Secteur mondial dynamique offrant de belles opportunités de voyage.',
      highlights: [
        'Exploitation hôtelière, réception et restauration (F&B)',
        'Planification touristique et accueil aérien',
        'Gestion d’événements, conférences et services de luxe',
        'Formation pratique en communication et accueil'
      ],
      eligibility: 'Baccalauréat / A-Level / 12e année toutes filières.',
      careers: 'Directeur d’hôtel, chargé de tourisme, coordinateur événements, hôte aérien.'
    },
    // CHINESE LANGUAGE (1)
    {
      category: 'language', code: 'Langue', badge: 'Le plus populaire',
      title: 'Programme de langue chinoise', duration: '6 mois ou 1 an',
      intake: 'Mars / Septembre', level: 'Non-diplômant / Fondation', medium: 'Chinois (débutants bienvenus)',
      image: '/images/program-language.jpg',
      summary: 'Apprenez facilement à parler, lire et écrire le mandarin à partir de zéro. La meilleure étape avant un diplôme ou une bourse en Chine.',
      whyStudy: 'Ouvre les portes des bourses et des meilleures universités chinoises.',
      highlights: [
        'Pratique quotidienne de l’oral, de l’écoute, de la lecture et de l’écriture',
        'Préparation à l’examen HSK (Niveau 1 à 4/5)',
        'Culture chinoise, visites de campus et échanges réels',
        'Passerelle simple vers un diplôme avec bourse'
      ],
      eligibility: 'Diplômé du secondaire ou étudiant. Aucun prérequis en chinois.',
      careers: 'Traducteur, coordinateur commerce international, étudiant boursier, chargé de liaison.'
    }
  ],

  hi: [
    // MEDICAL, BDS & MEDTECH (4)
    {
      category: 'medical', code: 'मेडिकल', badge: 'क्लासिक विकल्प',
      title: 'MBBS (मेडिसिन और सर्जरी)', duration: '5 वर्ष अध्ययन + 1 वर्ष इंटर्नशिप',
      intake: 'सितंबर / मार्च', level: 'बैचलर डिग्री', medium: 'अंग्रेज़ी',
      image: '/images/program-mbbs.jpg',
      summary: 'आधुनिक लैब और वास्तविक अस्पताल क्लिनिकल प्रशिक्षण के साथ MOE-स्वीकृत व WHO-सूचीबद्ध चीनी विश्वविद्यालयों में डॉक्टर बनें।',
      whyStudy: 'किफायती ट्यूशन फीस में अंतरराष्ट्रीय स्तर पर मान्यता प्राप्त मेडिकल डिग्री।',
      highlights: [
        'एनाटॉमी, फिजियोलॉजी, पैथोलॉजी, फार्माकोलॉजी और सर्जरी',
        'अनुभवी डॉक्टरों के साथ व्यावहारिक अस्पताल रोटेशन',
        'रोगियों से बात करने के लिए बेसिक चीनी के साथ अंग्रेज़ी माध्यम',
        'लाइसेंसिंग परीक्षाओं (BMDC, NMC, USMLE, PLAB) के लिए मार्गदर्शन'
      ],
      eligibility: 'जीव विज्ञान, रसायन और भौतिकी में अच्छे अंकों के साथ 12वीं / HSC।',
      careers: 'अस्पताल चिकित्सक, सर्जन, मेडिकल शोधकर्ता, जन स्वास्थ्य विशेषज्ञ।'
    },
    {
      category: 'medical', code: 'डेंटिस्ट्री', badge: 'उच्च मांग',
      title: 'BDS (डेंटिस्ट्री और ओरल केयर)', duration: '5 वर्ष अध्ययन + 1 वर्ष इंटर्नशिप',
      intake: 'सितंबर', level: 'बैचलर डिग्री', medium: 'अंग्रेज़ी',
      image: '/images/program-bds.jpg',
      summary: 'आधुनिक डेंटल सिमुलेशन लैब, ओरल सर्जरी और यूनिवर्सिटी अस्पतालों में क्लिनिकल अभ्यास के साथ डेंटिस्ट बनें।',
      whyStudy: 'कुशल डेंटल सर्जनों की वैश्विक मांग और उच्च आय की संभावना।',
      highlights: [
        'डेंटल एनाटॉमी, ऑर्थोडॉन्टिक्स, ओरल सर्जरी और प्रोस्थोडॉन्टिक्स',
        'आधुनिक 3D डेंटल चेयर और एक्स-रे लैब में व्यावहारिक प्रशिक्षण',
        'अंतिम वर्ष में रोगी देखभाल इंटर्नशिप',
        'डेंटल लाइसेंसिंग परीक्षाओं के लिए मान्यता प्राप्त मार्ग'
      ],
      eligibility: 'जीव विज्ञान, रसायन और भौतिकी के साथ 12वीं / HSC।',
      careers: 'डेंटल सर्जन, ऑर्थोडॉन्टिस्ट, कॉस्मेटिक डेंटिस्ट, निजी क्लिनिक स्वामी।'
    },
    {
      category: 'medical', code: 'फार्मेसी', badge: 'लोकप्रिय विकल्प',
      title: 'फार्मेसी (B.Pharm)', duration: '4 वर्ष (B.Pharm) / 2–3 वर्ष (M.Pharm)',
      intake: 'सितंबर', level: 'बैचलर और मास्टर', medium: 'अंग्रेज़ी',
      image: '/images/program-pharmacy.jpg',
      summary: 'चीन के बढ़ते फार्मा उद्योग में दवा निर्माण, सुरक्षा, क्लिनिकल फार्मेसी और फार्मास्युटिकल शोध सीखें।',
      whyStudy: 'अस्पतालों और फार्मा कंपनियों में तेजी से बढ़ता वैश्विक हेल्थकेयर क्षेत्र।',
      highlights: [
        'फार्माकोलॉजी, मेडिसिनल केमिस्ट्री और ड्रग डिलीवरी',
        'क्लिनिकल फार्मेसी और अस्पताल दवा प्रबंधन',
        'गुणवत्ता नियंत्रण और नियामक मानक (GMP)',
        'लैब फॉर्मूलेशन और शोध परियोजनाएं'
      ],
      eligibility: 'रसायन और जीव विज्ञान के साथ 12वीं / HSC।',
      careers: 'क्लिनिकल फार्मासिस्ट, ड्रग सेफ्टी ऑफिसर, R&D वैज्ञानिक, गुणवत्ता प्रबंधक।'
    },
    {
      category: 'medical', code: 'मेडटेक', badge: 'ट्रेंडिंग',
      title: 'बायोमेडिकल इंजीनियरिंग', duration: '4 वर्ष (B.Sc.) / 2–3 वर्ष (M.Sc.)',
      intake: 'सितंबर', level: 'बैचलर और मास्टर', medium: 'अंग्रेज़ी',
      image: '/images/program-biomed.jpg',
      summary: 'अस्पताल की मशीनें, MRI/CT इमेजिंग और स्मार्ट डायग्नोस्टिक उपकरण डिजाइन करने के लिए हेल्थकेयर और इंजीनियरिंग जोड़ें।',
      whyStudy: 'जो छात्र चिकित्सा और आधुनिक तकनीक दोनों पसंद करते हैं उनके लिए श्रेष्ठ।',
      highlights: [
        'मेडिकल इमेजिंग, सेंसर, डायग्नोस्टिक्स और ICU उपकरण',
        'बायोमैटेरियल्स, प्रोस्थेटिक्स और वियरेबल हेल्थ डिवाइस',
        'इलेक्ट्रॉनिक्स, सिग्नल प्रोसेसिंग और मानव शरीर क्रिया विज्ञान',
        'वास्तविक चिकित्सा उपकरणों के साथ लैब प्रोजेक्ट'
      ],
      eligibility: 'भौतिकी, गणित और रसायन के साथ विज्ञान पृष्ठभूमि (जीव विज्ञान प्लस पॉइंट)।',
      careers: 'बायोमेडिकल इंजीनियर, मेडिकल डिवाइस विशेषज्ञ, अस्पताल टेक प्रबंधक, R&D इंजीनियर।'
    },
    // TRENDING TECH & AI (8)
    {
      category: 'tech', code: 'AI', badge: 'सबसे लोकप्रिय',
      title: 'आर्टिफिशियल इंटेलिजेंस (AI)', duration: '4 वर्ष (B.Sc.) / 2–3 वर्ष (M.Sc.)',
      intake: 'सितंबर', level: 'बैचलर और मास्टर', medium: 'अंग्रेज़ी',
      image: '/images/program-ai.jpg',
      summary: 'दुनिया के शीर्ष AI शोध देशों में से एक में मशीन लर्निंग, डीप लर्निंग और कंप्यूटर विज़न में महारत हासिल करें।',
      whyStudy: 'उच्च वेतन और ग्लोबल रिमोट जॉब्स वाला सबसे तेजी से बढ़ता टेक क्षेत्र।',
      highlights: [
        'Python, मशीन लर्निंग, न्यूरल नेटवर्क और NLP',
        'कंप्यूटर विज़न और जनरेटिव AI सिस्टम',
        'वास्तविक AI डेटासेट और मॉडल डिप्लॉयमेंट',
        'टेक हब में शोध और इंटर्नशिप के अवसर'
      ],
      eligibility: 'गणित और भौतिकी के साथ विज्ञान पृष्ठभूमि।',
      careers: 'AI इंजीनियर, मशीन लर्निंग डेवलपर, NLP विशेषज्ञ, AI शोधकर्ता।'
    },
    {
      category: 'tech', code: 'रोबोटिक्स', badge: 'उच्च मांग',
      title: 'रोबोटिक्स और ऑटोमेशन', duration: '4 वर्ष (B.Sc.) / 2–3 वर्ष (M.Sc.)',
      intake: 'सितंबर', level: 'बैचलर और मास्टर', medium: 'अंग्रेज़ी',
      image: '/images/program-robotics.jpg',
      summary: 'औद्योगिक रोबोटिक्स में वैश्विक अग्रणी चीन में बुद्धिमान रोबोट, ड्रोन और ऑटोमेटेड स्मार्ट-फैक्ट्री सिस्टम बनाएं।',
      whyStudy: 'आधुनिक फैक्ट्रियों और स्मार्ट मशीनों को संचालित करने वाला व्यावहारिक करियर।',
      highlights: [
        'रोबोटिक आर्म, सेंसर, एक्चुएटर और एम्बेडेड सिस्टम',
        'कंट्रोल थ्योरी, मेकाट्रॉनिक्स और ड्रोन नेविगेशन',
        'औद्योगिक ऑटोमेशन और PLC प्रोग्रामिंग',
        'व्यावहारिक लैब निर्माण और रोबोटिक्स प्रतियोगिताएं'
      ],
      eligibility: 'गणित और भौतिकी के साथ विज्ञान पृष्ठभूमि।',
      careers: 'रोबोटिक्स इंजीनियर, ऑटोमेशन विशेषज्ञ, मेकाट्रॉनिक्स इंजीनियर, ड्रोन डेवलपर।'
    },
    {
      category: 'tech', code: 'भविष्य तकनीक', badge: 'तेजी से बढ़ता',
      title: 'EV और न्यू एनर्जी इंजीनियरिंग', duration: '4 वर्ष (B.Sc.) / 2–3 वर्ष (M.Sc.)',
      intake: 'सितंबर', level: 'बैचलर और मास्टर', medium: 'अंग्रेज़ी',
      image: '/images/program-ev.jpg',
      summary: 'EV तकनीक के वैश्विक लीडर से सीधे इलेक्ट्रिक कारें, बैटरी सिस्टम, सौर और हरित ऊर्जा सीखें।',
      whyStudy: 'इलेक्ट्रिक वाहनों और स्वच्छ ऊर्जा की ओर वैश्विक बदलाव से भारी मांग।',
      highlights: [
        'इलेक्ट्रिक वाहन मोटर, पावरट्रेन और चार्जिंग सिस्टम',
        'लिथियम-आयन बैटरी इंजीनियरिंग और ऊर्जा भंडारण',
        'सौर, पवन और स्मार्ट ग्रीन पावर ग्रिड',
        'आधुनिक EV तकनीक का व्यावहारिक अनुभव'
      ],
      eligibility: 'गणित, भौतिकी और रसायन के साथ विज्ञान पृष्ठभूमि।',
      careers: 'EV डिजाइन इंजीनियर, बैटरी विशेषज्ञ, नवीकरणीय ऊर्जा इंजीनियर, ऊर्जा सलाहकार।'
    },
    {
      category: 'tech', code: 'हार्डवेयर', badge: 'शीर्ष वेतन',
      title: 'सेमीकंडक्टर और चिप डिजाइन', duration: '4 वर्ष (B.Sc.) / 2–3 वर्ष (M.Sc.)',
      intake: 'सितंबर', level: 'बैचलर और मास्टर', medium: 'अंग्रेज़ी',
      image: '/images/program-chip.jpg',
      summary: 'सीखें कि फोन, कारों और AI सर्वरों के लिए कंप्यूटर चिप्स, प्रोसेसर और इलेक्ट्रॉनिक हार्डवेयर कैसे डिजाइन किए जाते हैं।',
      whyStudy: 'दुनिया भर में चिप इंजीनियरों की कमी से यह सबसे अधिक वेतन वाले क्षेत्रों में है।',
      highlights: [
        'माइक्रोइलेक्ट्रॉनिक्स, सर्किट डिजाइन और इंटीग्रेटेड चिप्स (IC)',
        'सेमीकंडक्टर फिजिक्स और निर्माण प्रक्रियाएं',
        'AI, 5G और स्मार्ट डिवाइस के लिए हार्डवेयर सिस्टम',
        'चिप सिमुलेशन और इलेक्ट्रॉनिक लैब प्रशिक्षण'
      ],
      eligibility: 'गणित और भौतिकी में मजबूत पकड़ के साथ विज्ञान पृष्ठभूमि।',
      careers: 'IC डिजाइन इंजीनियर, सेमीकंडक्टर प्रोसेस इंजीनियर, हार्डवेयर आर्किटेक्ट, R&D विशेषज्ञ।'
    },
    {
      category: 'tech', code: 'डेटा', badge: 'वैश्विक मांग',
      title: 'डेटा साइंस', duration: '4 वर्ष (B.Sc.) / 2 वर्ष (M.Sc.)',
      intake: 'सितंबर / मार्च', level: 'बैचलर और मास्टर', medium: 'अंग्रेज़ी',
      image: '/images/program-data.jpg',
      summary: 'सांख्यिकी, Python, SQL और विज़ुअलाइज़ेशन का उपयोग करके बड़े डेटा को स्मार्ट व्यावसायिक निर्णयों में बदलें।',
      whyStudy: 'हर आधुनिक बैंक, अस्पताल और टेक कंपनी डेटा साइंटिस्ट नियुक्त करती है।',
      highlights: [
        'Python, R, SQL और बिग डेटा एनालिटिक्स',
        'सांख्यिकी, प्रायिकता और प्रेडिक्टिव मॉडलिंग',
        'डेटा विज़ुअलाइज़ेशन डैशबोर्ड और बिजनेस इंटेलिजेंस',
        'वास्तविक उद्योग डेटासेट प्रोजेक्ट'
      ],
      eligibility: 'गणित के साथ विज्ञान या कॉमर्स/IT पृष्ठभूमि।',
      careers: 'डेटा साइंटिस्ट, डेटा एनालिस्ट, BI डेवलपर, एनालिटिक्स कंसल्टेंट।'
    },
    {
      category: 'tech', code: 'सुरक्षा', badge: 'उच्च सुरक्षा',
      title: 'साइबर सुरक्षा (Cybersecurity)', duration: '4 वर्ष (B.Sc.) / 2 वर्ष (M.Sc.)',
      intake: 'सितंबर / मार्च', level: 'बैचलर और मास्टर', medium: 'अंग्रेज़ी',
      image: '/images/program-cyber.jpg',
      summary: 'बैंकों, ऐप्स और वेबसाइटों को साइबर हमलों से बचाने के लिए एथिकल हैकिंग, नेटवर्क डिफेंस और डिजिटल सुरक्षा सीखें।',
      whyStudy: 'मजबूत रिमोट व अंतरराष्ट्रीय करियर के साथ शून्य बेरोजगारी जोखिम।',
      highlights: [
        'एथिकल हैकिंग, पेनेट्रेशन टेस्टिंग और डिफेंस',
        'क्रिप्टोग्राफी, नेटवर्क सुरक्षा और फ़ायरवॉल',
        'डिजिटल फोरेंसिक और इंसिडेंट रिस्पॉन्स',
        'व्यावहारिक साइबर सुरक्षा लैब सिमुलेशन'
      ],
      eligibility: 'गणित के साथ विज्ञान या IT पृष्ठभूमि।',
      careers: 'साइबर सुरक्षा विश्लेषक, एथिकल हैकर, सुरक्षा आर्किटेक्ट, SOC इंजीनियर।'
    },
    {
      category: 'tech', code: 'क्लाउड', badge: 'ट्रेंडिंग',
      title: 'क्लाउड कंप्यूटिंग', duration: '4 वर्ष (B.Sc.) / 2–3 वर्ष (M.Sc.)',
      intake: 'सितंबर / मार्च', level: 'बैचलर और मास्टर', medium: 'अंग्रेज़ी',
      image: '/images/program-cloud.jpg',
      summary: 'सीखें कि वैश्विक ऐप्स, वेबसाइट और AI टूल क्लाउड सर्वर, वर्चुअलाइज़ेशन और Docker पर कैसे चलते हैं।',
      whyStudy: 'उच्च वेतन वाली DevOps भूमिकाओं के साथ आधुनिक इंटरनेट व्यवसायों की रीढ़।',
      highlights: [
        'क्लाउड आर्किटेक्चर, वर्चुअलाइज़ेशन और सर्वर क्लस्टर',
        'कंटेनर (Docker/Kubernetes) और DevOps पाइपलाइन',
        'स्केलेबल स्टोरेज, लोड बैलेंसिंग और उच्च उपलब्धता',
        'क्लाउड वेब सिस्टम का व्यावहारिक डिप्लॉयमेंट'
      ],
      eligibility: 'गणित के साथ 12वीं / HSC।',
      careers: 'क्लाउड इंजीनियर, DevOps इंजीनियर, SRE, सॉल्यूशन आर्किटेक्ट।'
    },
    {
      category: 'tech', code: 'स्मार्ट टेक', badge: 'उभरता हुआ',
      title: 'इंटरनेट ऑफ थिंग्स (IoT)', duration: '4 वर्ष (B.Sc.) / 2–3 वर्ष (M.Sc.)',
      intake: 'सितंबर', level: 'बैचलर और मास्टर', medium: 'अंग्रेज़ी',
      image: '/images/program-iot.jpg',
      summary: 'रियल-टाइम मॉनिटरिंग और नियंत्रण के लिए स्मार्ट सेंसर, उपकरण और शहरी बुनियादी ढांचे को इंटरनेट से जोड़ें।',
      whyStudy: 'स्मार्ट होम, स्मार्ट अस्पताल, कृषि और अगली पीढ़ी के शहरों की नींव।',
      highlights: [
        'एम्बेडेड सेंसर, माइक्रोकंट्रोलर और वायरलेस प्रोटोकॉल',
        'स्मार्ट होम, स्मार्ट कृषि और औद्योगिक IoT सिस्टम',
        'एज कंप्यूटिंग और क्लाउड डेटा एकीकरण',
        'हार्डवेयर + सॉफ्टवेयर प्रोटोटाइप निर्माण'
      ],
      eligibility: 'गणित और भौतिकी के साथ विज्ञान पृष्ठभूमि।',
      careers: 'IoT इंजीनियर, एम्बेडेड सिस्टम डेवलपर, स्मार्ट डिवाइस आर्किटेक्ट, नेटवर्क विशेषज्ञ।'
    },
    // ENGINEERING & CS/IT (8)
    {
      category: 'conventional', code: 'कोर टेक', badge: 'लोकप्रिय',
      title: 'कंप्यूटर साइंस (CS)', duration: '4 वर्ष (B.Sc.) / 2–3 वर्ष (M.Sc.)',
      intake: 'सितंबर / मार्च', level: 'बैचलर और मास्टर', medium: 'अंग्रेज़ी',
      image: '/images/program-cs.jpg',
      summary: 'शीर्ष चीनी विश्वविद्यालयों में प्रोग्रामिंग, एल्गोरिदम, डेटा स्ट्रक्चर और कंप्यूटिंग थ्योरी में मजबूत नींव बनाएं।',
      whyStudy: 'हर देश में नौकरी के अवसरों के साथ सबसे बहुमुखी टेक डिग्री।',
      highlights: [
        'C/C++, Java, Python और प्रॉब्लम सॉल्विंग',
        'डेटा स्ट्रक्चर, एल्गोरिदम और ऑपरेटिंग सिस्टम',
        'कंप्यूटर आर्किटेक्चर और डेटाबेस सिस्टम',
        'टीम कोडिंग प्रोजेक्ट और अंतिम वर्ष की थीसिस'
      ],
      eligibility: 'गणित के साथ 12वीं / HSC।',
      careers: 'सॉफ्टवेयर डेवलपर, कंप्यूटर वैज्ञानिक, सिस्टम इंजीनियर, टेक लीड।'
    },
    {
      category: 'conventional', code: 'कोर IT', badge: 'वैश्विक करियर',
      title: 'सूचना प्रौद्योगिकी (IT)', duration: '4 वर्ष (B.Sc.) / 2–3 वर्ष (M.Sc.)',
      intake: 'सितंबर / मार्च', level: 'बैचलर और मास्टर', medium: 'अंग्रेज़ी',
      image: '/images/program-it.jpg',
      summary: 'कंप्यूटर नेटवर्क, एंटरप्राइज डेटाबेस, वेब सिस्टम और आधुनिक कंपनियों के IT ढांचे के प्रबंधन पर ध्यान दें।',
      whyStudy: 'कुशल IT प्रशासकों और विश्लेषकों की उच्च वैश्विक मांग वाली व्यावहारिक डिग्री।',
      highlights: [
        'कंप्यूटर नेटवर्किंग, रूटिंग और सर्वर प्रशासन',
        'डेटाबेस प्रबंधन और वेब एप्लिकेशन डिप्लॉयमेंट',
        'IT प्रोजेक्ट प्रबंधन और सिस्टम ट्रबलशूटिंग',
        'एंटरप्राइज टूल के साथ व्यावहारिक लैब कार्य'
      ],
      eligibility: 'गणित के साथ 12वीं / HSC।',
      careers: 'नेटवर्क इंजीनियर, सिस्टम एडमिनिस्ट्रेटर, IT कंसल्टेंट, डेटाबेस एडमिन।'
    },
    {
      category: 'conventional', code: 'सॉफ्टवेयर', badge: 'उच्च मांग',
      title: 'सॉफ्टवेयर इंजीनियरिंग', duration: '4 वर्ष (B.Sc.) / 2–3 वर्ष (M.Sc.)',
      intake: 'सितंबर / मार्च', level: 'बैचलर और मास्टर', medium: 'अंग्रेज़ी',
      image: '/images/program-software.jpg',
      summary: 'वास्तविक ऐप डेवलपमेंट, फुल-स्टैक वेब इंजीनियरिंग, सॉफ्टवेयर टेस्टिंग और डिजिटल उत्पाद निर्माण पर केंद्रित।',
      whyStudy: 'पेशेवर सॉफ्टवेयर डेवलपर बनने का सीधा और व्यावहारिक रास्ता।',
      highlights: [
        'फुल-स्टैक वेब और मोबाइल ऐप डेवलपमेंट',
        'सॉफ्टवेयर आर्किटेक्चर, Agile और टीम वर्कफ़्लो',
        'ऑटोमेटेड टेस्टिंग, QA और डिबगिंग तकनीक',
        'उद्योग-स्तरीय कैपस्टोन सॉफ्टवेयर प्रोजेक्ट'
      ],
      eligibility: 'गणित के साथ 12वीं / HSC।',
      careers: 'फुल-स्टैक डेवलपर, मोबाइल ऐप इंजीनियर, QA इंजीनियर, प्रोडक्ट इंजीनियर।'
    },
    {
      category: 'conventional', code: 'इंजीनियरिंग', badge: 'क्लासिक विकल्प',
      title: 'इलेक्ट्रिकल इंजीनियरिंग (EEE)', duration: '4 वर्ष (B.Sc.) / 2–3 वर्ष (M.Sc.)',
      intake: 'सितंबर', level: 'बैचलर और मास्टर', medium: 'अंग्रेज़ी',
      image: '/images/program-eee.jpg',
      summary: 'उद्योगों, टेलीकॉम और ऊर्जा ग्रिड के लिए पावर सिस्टम, इलेक्ट्रॉनिक्स, सर्किट डिजाइन और कंट्रोल इंजीनियरिंग पढ़ें।',
      whyStudy: 'ऊर्जा, तकनीक और विनिर्माण करियर के लिए मजबूत और प्रतिष्ठित नींव।',
      highlights: [
        'इलेक्ट्रिकल सर्किट, पावर जनरेशन और स्मार्ट ग्रिड',
        'एनालॉग/डिजिटल इलेक्ट्रॉनिक्स और माइक्रोकंट्रोलर',
        'सिग्नल प्रोसेसिंग, टेलीकॉम और कंट्रोल सिस्टम',
        'व्यावहारिक इलेक्ट्रिकल लैब और टेस्टिंग अभ्यास'
      ],
      eligibility: 'गणित और भौतिकी के साथ विज्ञान पृष्ठभूमि।',
      careers: 'इलेक्ट्रिकल इंजीनियर, पावर प्लांट इंजीनियर, इलेक्ट्रॉनिक्स इंजीनियर, टेलीकॉम विशेषज्ञ।'
    },
    {
      category: 'conventional', code: 'इंजीनियरिंग', badge: 'सदाबहार',
      title: 'मैकेनिकल इंजीनियरिंग', duration: '4 वर्ष (B.Sc.) / 2–3 वर्ष (M.Sc.)',
      intake: 'सितंबर', level: 'बैचलर और मास्टर', medium: 'अंग्रेज़ी',
      image: '/images/program-mechanical.jpg',
      summary: 'सीखें कि मशीनें, इंजन और औद्योगिक सिस्टम कैसे डिजाइन, मॉडल और निर्मित किए जाते हैं।',
      whyStudy: 'ऑटोमोटिव, एयरोस्पेस और फैक्ट्रियों में मांग वाला सदाबहार इंजीनियरिंग क्षेत्र।',
      highlights: [
        'CAD/CAM 3D डिजाइन, ड्राफ्टिंग और मशीन ड्राइंग',
        'थर्मोडायनामिक्स, फ्लुइड मैकेनिक्स और सामग्री विज्ञान',
        'विनिर्माण प्रक्रियाएं और CNC मशीनरी',
        'कार्यशाला और औद्योगिक डिजाइन प्रोजेक्ट'
      ],
      eligibility: 'गणित और भौतिकी के साथ विज्ञान पृष्ठभूमि।',
      careers: 'मैकेनिकल इंजीनियर, डिजाइन इंजीनियर, ऑटोमोटिव इंजीनियर, ऑपरेशंस मैनेजर।'
    },
    {
      category: 'conventional', code: 'इंजीनियरिंग', badge: 'बुनियादी ढांचा',
      title: 'सिविल इंजीनियरिंग', duration: '4 वर्ष (B.Sc.) / 2–3 वर्ष (M.Sc.)',
      intake: 'सितंबर', level: 'बैचलर और मास्टर', medium: 'अंग्रेज़ी',
      image: '/images/program-civil.jpg',
      summary: 'चीन में स्ट्रक्चरल डिजाइन, पुल, गगनचुंबी इमारतें, राजमार्ग और स्मार्ट शहरी बुनियादी ढांचे का अध्ययन करें।',
      whyStudy: 'चीन मेगा-प्रोजेक्ट, पुलों और आधुनिक शहरों के लिए विश्व प्रसिद्ध है।',
      highlights: [
        'स्ट्रक्चरल विश्लेषण, कंक्रीट और स्टील डिजाइन',
        'सर्वेक्षण, जियोटेक्निकल और हाईवे इंजीनियरिंग',
        'CAD/BIM मॉडलिंग और निर्माण प्रबंधन',
        'साइट इंजीनियरिंग और टिकाऊ शहरी योजना'
      ],
      eligibility: 'गणित और भौतिकी के साथ विज्ञान पृष्ठभूमि।',
      careers: 'सिविल इंजीनियर, स्ट्रक्चरल इंजीनियर, निर्माण प्रबंधक, शहरी योजनाकार।'
    },
    {
      category: 'conventional', code: 'इंजीनियरिंग', badge: 'औद्योगिक',
      title: 'केमिकल इंजीनियरिंग', duration: '4 वर्ष (B.Sc.) / 2–3 वर्ष (M.Sc.)',
      intake: 'सितंबर', level: 'बैचलर और मास्टर', medium: 'अंग्रेज़ी',
      image: '/images/program-chemical.jpg',
      summary: 'औद्योगिक रसायन विज्ञान, सामग्री विज्ञान, फार्मास्युटिकल्स और स्वच्छ रासायनिक प्रक्रिया इंजीनियरिंग सीखें।',
      whyStudy: 'फार्मा, ऊर्जा, पॉलिमर और टिकाऊ विनिर्माण के लिए प्रमुख डिग्री।',
      highlights: [
        'रासायनिक प्रतिक्रिया इंजीनियरिंग और थर्मोडायनामिक्स',
        'फार्मास्युटिकल और पॉलिमर प्रोसेसिंग',
        'पर्यावरण सुरक्षा और ग्रीन केमिकल प्रक्रियाएं',
        'आधुनिक प्रयोगशाला प्रयोग और प्लांट सिमुलेशन'
      ],
      eligibility: 'गणित, भौतिकी और रसायन के साथ विज्ञान पृष्ठभूमि।',
      careers: 'प्रोसेस इंजीनियर, फार्मा प्रोडक्शन इंजीनियर, मैटेरियल्स साइंटिस्ट, सुरक्षा अधिकारी।'
    },
    {
      category: 'conventional', code: 'डिज़ाइन', badge: 'क्रिएटिव टेक',
      title: 'आर्किटेक्चर और अर्बन डिजाइन', duration: '5 वर्ष (B.Arch) / 2–3 वर्ष (M.Arch)',
      intake: 'सितंबर', level: 'बैचलर और मास्टर', medium: 'अंग्रेज़ी',
      image: '/images/program-architecture.jpg',
      summary: 'चीन की आधुनिक स्काईलाइन से प्रेरित होकर आधुनिक इमारतें, इको-फ्रेंडली कैंपस और स्मार्ट सिटी स्थान डिजाइन करें।',
      whyStudy: 'रचनात्मकता, इंजीनियरिंग और 3D डिजिटल डिजाइन का शानदार संगम।',
      highlights: [
        'आर्किटेक्चरल ड्राइंग, 3D मॉडलिंग और BIM सॉफ्टवेयर',
        'टिकाऊ ग्रीन बिल्डिंग और इंटीरियर प्लानिंग',
        'अर्बन लैंडस्केप और स्मार्ट सिटी डिजाइन स्टूडियो',
        'पोर्टफोलियो-आधारित स्टूडियो प्रोजेक्ट और समीक्षा'
      ],
      eligibility: '12वीं / HSC (ड्राइंग/डिजाइन में रुचि अतिरिक्त लाभ)।',
      careers: 'आर्किटेक्ट, अर्बन डिजाइनर, इंटीरियर आर्किटेक्ट, 3D विज़ुअलाइज़ेशन विशेषज्ञ।'
    },
    // BUSINESS, TRADE & TOURISM (4)
    {
      category: 'business', code: 'बैचलर', badge: 'लोकप्रिय',
      title: 'BBA (बिजनेस एडमिनिस्ट्रेशन)', duration: '4 वर्ष (बैचलर)',
      intake: 'सितंबर / मार्च', level: 'स्नातक (बैचलर)', medium: 'अंग्रेज़ी',
      image: '/images/program-bba.jpg',
      summary: 'मार्केटिंग, फाइनेंस, अकाउंटिंग और मानव संसाधन प्रबंधन में मजबूत स्नातक आधार बनाएं।',
      whyStudy: 'कॉर्पोरेट करियर या स्टार्टअप का लक्ष्य रखने वाले छात्रों के लिए आदर्श प्रथम डिग्री।',
      highlights: [
        'मुख्य मेजर: मार्केटिंग, फाइनेंस, अकाउंटिंग और HR',
        'व्यावसायिक संचार, अर्थशास्त्र और नेतृत्व',
        'डिजिटल बिजनेस और व्यावहारिक केस स्टडी',
        'टीम प्रस्तुतियां और स्टार्टअप प्रोजेक्ट पिचिंग'
      ],
      eligibility: 'किसी भी विषय से 12वीं / HSC।',
      careers: 'मार्केटिंग एक्जीक्यूटिव, वित्तीय विश्लेषक, HR अधिकारी, बिजनेस डेवलपमेंट एक्जीक्यूटिव।'
    },
    {
      category: 'business', code: 'मास्टर', badge: 'नेतृत्व',
      title: 'MBA (मास्टर ऑफ बिजनेस एडमिन)', duration: '2 वर्ष (मास्टर)',
      intake: 'सितंबर / मार्च', level: 'स्नातकोत्तर (मास्टर)', medium: 'अंग्रेज़ी',
      image: '/images/program-mba.jpg',
      summary: 'स्ट्रैटेजिक मैनेजमेंट, कॉर्पोरेट फाइनेंस, इंटरनेशनल मार्केटिंग या सप्लाई चेन में ग्लोबल मास्टर्स के साथ करियर आगे बढ़ाएं।',
      whyStudy: 'वरिष्ठ प्रबंधन भूमिकाओं की ओर बढ़ने वाले स्नातकों और पेशेवरों के लिए।',
      highlights: [
        'विशेषज्ञता: रणनीति, वित्त, विपणन और आपूर्ति श्रृंखला',
        'वैश्विक व्यापार केस स्टडी और कार्यकारी निर्णय लेना',
        'चीन में क्रॉस-बॉर्डर बिजनेस नेटवर्किंग',
        'मास्टर थीसिस और व्यावहारिक परामर्श परियोजना'
      ],
      eligibility: 'किसी भी विषय में स्नातक डिग्री (1–2 वर्ष का अनुभव वरीयता)।',
      careers: 'बिजनेस मैनेजर, ऑपरेशंस डायरेक्टर, स्ट्रैटेजी कंसल्टेंट, उद्यमी।'
    },
    {
      category: 'business', code: 'व्यापार', badge: 'उच्च मांग',
      title: 'अंतर्राष्ट्रीय व्यापार और ट्रेड', duration: '4 वर्ष (बैचलर) / 2 वर्ष (मास्टर)',
      intake: 'सितंबर / मार्च', level: 'बैचलर और मास्टर', medium: 'अंग्रेज़ी',
      image: '/images/program-business.jpg',
      summary: 'दुनिया के सबसे बड़े विनिर्माण केंद्र के अंदर से सीधे आयात/निर्यात, सप्लाई चेन और ई-कॉमर्स सीखें।',
      whyStudy: 'भविष्य के निर्यातकों, आयातकों और वैश्विक व्यापार प्रबंधकों के लिए श्रेष्ठ।',
      highlights: [
        'आयात/निर्यात नियम, कस्टम और वैश्विक लॉजिस्टिक्स',
        'क्रॉस-बॉर्डर ई-कॉमर्स और अलीबाबा-शैली व्यापार',
        'अंतर्राष्ट्रीय वित्त, मूल्य निर्धारण और बातचीत',
        'चीन में सप्लाई चेन और सोर्सिंग रणनीतियां'
      ],
      eligibility: 'किसी भी विषय से 12वीं / HSC।',
      careers: 'एक्सपोर्ट-इंपोर्ट मैनेजर, सप्लाई चेन एनालिस्ट, ई-कॉमर्स विशेषज्ञ, ट्रेड एक्जीक्यूटिव।'
    },
    {
      category: 'business', code: 'हॉस्पिटैलिटी', badge: 'ग्लोबल सर्विस',
      title: 'पर्यटन और आतिथ्य प्रबंधन', duration: '4 वर्ष (बैचलर) / 2 वर्ष (मास्टर)',
      intake: 'सितंबर / मार्च', level: 'बैचलर और मास्टर', medium: 'अंग्रेज़ी',
      image: '/images/program-tourism.jpg',
      summary: 'अंतरराष्ट्रीय होटल प्रबंधन, पर्यटन संचालन, इवेंट प्लानिंग और लक्ज़री ग्राहक सेवा का अध्ययन करें।',
      whyStudy: 'रोमांचक अंतरराष्ट्रीय यात्रा और करियर पथों के साथ तेजी से बढ़ता उद्योग।',
      highlights: [
        'होटल और रिसॉर्ट संचालन, फ्रंट-ऑफिस और F&B प्रबंधन',
        'अंतरराष्ट्रीय पर्यटन योजना और एयरलाइन आतिथ्य',
        'इवेंट, कॉन्फ्रेंस और लक्ज़री सर्विस प्रबंधन',
        'व्यावहारिक संचार और अतिथि-सेवा प्रशिक्षण'
      ],
      eligibility: 'किसी भी विषय से 12वीं / HSC।',
      careers: 'होटल मैनेजर, पर्यटन अधिकारी, इवेंट कोऑर्डिनेटर, एयरलाइन हॉस्पिटैलिटी एक्जीक्यूटिव।'
    },
    // CHINESE LANGUAGE (1)
    {
      category: 'language', code: 'भाषा', badge: 'सबसे लोकप्रिय',
      title: 'चीनी भाषा कार्यक्रम', duration: '6 महीने या 1 वर्ष',
      intake: 'मार्च / सितंबर', level: 'नॉन-डिग्री / फाउंडेशन', medium: 'चीनी (शुरुआती लोगों के लिए)',
      image: '/images/program-language.jpg',
      summary: 'शून्य से आसानी से मंदारिन बोलना, पढ़ना और लिखना सीखें। चीन में डिग्री या छात्रवृत्ति से पहले का सबसे अच्छा पहला कदम।',
      whyStudy: 'छात्रवृत्ति, पार्ट-टाइम अवसरों और शीर्ष चीनी विश्वविद्यालयों के द्वार खोलता है।',
      highlights: [
        'रोजाना बोलने, सुनने, पढ़ने और लिखने का अभ्यास',
        'HSK परीक्षा की तैयारी (लेवल 1 से लेवल 4/5)',
        'चीनी संस्कृति, कैंपस टूर और वास्तविक जीवन संवाद',
        'छात्रवृत्ति के साथ डिग्री में अपग्रेड करने का आसान रास्ता'
      ],
      eligibility: 'हाई स्कूल स्नातक (12वीं / HSC) या कॉलेज छात्र। पूर्व चीनी ज्ञान आवश्यक नहीं।',
      careers: 'अनुवादक, अंतर्राष्ट्रीय व्यापार समन्वयक, छात्रवृत्ति डिग्री छात्र, कॉर्पोरेट संपर्क अधिकारी।'
    }
  ]
  ,
  id: [
    // MEDICAL, BDS & MEDTECH (4)
    {
      category: 'medical', code: 'Kedokteran', badge: 'Pilihan Klasik',
      title: 'MBBS (Kedokteran & Bedah)', duration: '5 Tahun Studi + 1 Tahun Magang',
      intake: 'September / Maret', level: 'Gelar Sarjana', medium: 'Bahasa Inggris',
      image: '/images/program-mbbs.jpg',
      summary: 'Jadilah dokter berkualitas di universitas Tiongkok yang disetujui MOE dan terdaftar di WHO dengan laboratorium modern dan praktik klinis rumah sakit.',
      whyStudy: 'Gelar kedokteran yang diakui secara internasional dengan biaya kuliah terjangkau.',
      highlights: [
        'Anatomi, Fisiologi, Patologi, Farmakologi & Bedah',
        'Rotasi klinis langsung di rumah sakit bersama dokter berpengalaman',
        'Kelas berbahasa Inggris dengan bahasa Mandarin dasar untuk pasien',
        'Panduan ujian lisensi (BMDC, NMC, USMLE, PLAB)'
      ],
      eligibility: 'SMA / A-Level / Kelas 12 dengan nilai kuat di Biologi, Kimia & Fisika.',
      careers: 'Dokter Rumah Sakit, Ahli Bedah, Peneliti Medis, Spesialis Kesehatan Masyarakat.'
    },
    {
      category: 'medical', code: 'Kedokteran Gigi', badge: 'Permintaan Tinggi',
      title: 'BDS (Kedokteran Gigi & Mulut)', duration: '5 Tahun Studi + 1 Tahun Magang',
      intake: 'September', level: 'Gelar Sarjana', medium: 'Bahasa Inggris',
      image: '/images/program-bds.jpg',
      summary: 'Berlatih sebagai dokter gigi dengan lab simulasi modern, eksposur bedah mulut, dan praktik klinis di rumah sakit universitas.',
      whyStudy: 'Permintaan global yang kuat untuk dokter gigi terampil dengan potensi penghasilan tinggi.',
      highlights: [
        'Anatomi Gigi, Ortodonti, Bedah Mulut & Prostodonti',
        'Pelatihan praktis dengan kursi gigi 3D modern & lab X-ray',
        'Magang perawatan pasien di tahun terakhir',
        'Jalur yang diakui untuk ujian lisensi kedokteran gigi'
      ],
      eligibility: 'SMA / A-Level / Kelas 12 dengan Biologi, Kimia & Fisika.',
      careers: 'Dokter Gigi Bedah, Ortodontis, Dokter Gigi Estetika, Pemilik Klinik.'
    },
    {
      category: 'medical', code: 'Farmasi', badge: 'Pilihan Populer',
      title: 'Farmasi (B.Pharm)', duration: '4 Tahun (S1) / 2–3 Tahun (S2)',
      intake: 'September', level: 'Sarjana & Magister', medium: 'Bahasa Inggris',
      image: '/images/program-pharmacy.jpg',
      summary: 'Pelajari formulasi obat, keamanan obat, farmasi klinis, dan riset farmasi di industri farmasi Tiongkok yang berkembang pesat.',
      whyStudy: 'Sektor kesehatan global yang tumbuh cepat dengan peluang di rumah sakit dan perusahaan farmasi.',
      highlights: [
        'Farmakologi, Kimia Medisinal & Sistem Penghantaran Obat',
        'Farmasi klinis & manajemen obat rumah sakit',
        'Kontrol kualitas & standar regulasi (GMP)',
        'Formulasi laboratorium & proyek penelitian'
      ],
      eligibility: 'SMA / A-Level / Kelas 12 dengan Kimia dan Biologi.',
      careers: 'Apoteker Klinis, Petugas Keamanan Obat, Ilmuwan R&D Farmasi, Manajer QA.'
    },
    {
      category: 'medical', code: 'MedTech', badge: 'Sedang Tren',
      title: 'Teknik Biomedis', duration: '4 Tahun (S1) / 2–3 Tahun (S2)',
      intake: 'September', level: 'Sarjana & Magister', medium: 'Bahasa Inggris',
      image: '/images/program-biomed.jpg',
      summary: 'Gabungkan kesehatan dan teknik untuk merancang mesin rumah sakit, alat pencitraan MRI/CT, dan perangkat diagnostik pintar.',
      whyStudy: 'Sempurna bagi siswa yang menyukai kedokteran sekaligus teknologi modern.',
      highlights: [
        'Pencitraan medis, sensor, diagnostik & peralatan ICU',
        'Biomaterial, prostetik & perangkat kesehatan wearable',
        'Elektronika, pemrosesan sinyal & fisiologi manusia',
        'Proyek lab dengan teknologi perangkat medis nyata'
      ],
      eligibility: 'Latar belakang IPA dengan Fisika, Matematika, dan Kimia.',
      careers: 'Insinyur Biomedis, Spesialis Alat Medis, Manajer Teknologi RS, Insinyur R&D.'
    },
    // TRENDING TECH & AI (8)
    {
      category: 'tech', code: 'AI', badge: 'Paling Populer',
      title: 'Kecerdasan Buatan (AI)', duration: '4 Tahun (S1) / 2–3 Tahun (S2)',
      intake: 'September', level: 'Sarjana & Magister', medium: 'Bahasa Inggris',
      image: '/images/program-ai.jpg',
      summary: 'Kuasai machine learning, deep learning, computer vision, dan aplikasi AI pintar di salah satu negara riset AI teratas dunia.',
      whyStudy: 'Bidang teknologi dengan pertumbuhan tercepat di dunia dengan gaji tinggi dan kerja jarak jauh.',
      highlights: [
        'Python, Machine Learning, Neural Networks & NLP',
        'Computer vision & sistem AI generatif',
        'Dataset AI dunia nyata & penerapan model',
        'Peluang riset & magang di pusat teknologi'
      ],
      eligibility: 'Latar belakang IPA dengan Matematika dan Fisika.',
      careers: 'Insinyur AI, Pengembang Machine Learning, Spesialis NLP, Peneliti AI.'
    },
    {
      category: 'tech', code: 'Robotika', badge: 'Permintaan Tinggi',
      title: 'Robotika & Otomasi', duration: '4 Tahun (S1) / 2–3 Tahun (S2)',
      intake: 'September', level: 'Sarjana & Magister', medium: 'Bahasa Inggris',
      image: '/images/program-robotics.jpg',
      summary: 'Bangun robot pintar, drone, dan sistem pabrik otomatis di Tiongkok—pemimpin global dalam robotika industri.',
      whyStudy: 'Karier teknik masa depan yang praktis untuk menggerakkan pabrik dan mesin pintar modern.',
      highlights: [
        'Lengan robotik, sensor, aktuator & sistem tertanam',
        'Teori kontrol, mekatronika & navigasi drone',
        'Otomasi industri & pemrograman PLC',
        'Praktik laboratorium & kompetisi robotika'
      ],
      eligibility: 'Latar belakang IPA dengan Matematika dan Fisika.',
      careers: 'Insinyur Robotika, Spesialis Otomasi, Insinyur Mekatronika, Pengembang Drone.'
    },
    {
      category: 'tech', code: 'Teknologi Masa Depan', badge: 'Tumbuh Cepat',
      title: 'Teknik EV & Energi Baru', duration: '4 Tahun (S1) / 2–3 Tahun (S2)',
      intake: 'September', level: 'Sarjana & Magister', medium: 'Bahasa Inggris',
      image: '/images/program-ev.jpg',
      summary: 'Pelajari mobil listrik, sistem baterai modern, tenaga surya, dan energi hijau langsung dari pemimpin global teknologi EV.',
      whyStudy: 'Permintaan kerja masa depan yang besar seiring peralihan dunia ke kendaraan listrik dan energi bersih.',
      highlights: [
        'Motor kendaraan listrik, powertrain & sistem pengisian daya',
        'Teknik baterai lithium-ion & penyimpanan energi',
        'Tenaga surya, angin & jaringan listrik hijau pintar',
        'Eksposur langsung ke teknologi EV modern'
      ],
      eligibility: 'Latar belakang IPA dengan Matematika, Fisika & Kimia.',
      careers: 'Insinyur Desain EV, Spesialis Baterai, Insinyur Energi Terbarukan, Konsultan Energi.'
    },
    {
      category: 'tech', code: 'Perangkat Keras', badge: 'Gaji Tertinggi',
      title: 'Semikonduktor & Desain Chip', duration: '4 Tahun (S1) / 2–3 Tahun (S2)',
      intake: 'September', level: 'Sarjana & Magister', medium: 'Bahasa Inggris',
      image: '/images/program-chip.jpg',
      summary: 'Pelajari cara chip komputer, prosesor, dan perangkat keras elektronik dirancang dan diproduksi untuk ponsel, mobil, dan server AI.',
      whyStudy: 'Kekurangan insinyur chip global menjadikan bidang ini salah satu yang bergaji tertinggi.',
      highlights: [
        'Mikroelektronika, desain sirkuit & chip terpadu (IC)',
        'Fisika semikonduktor & proses fabrikasi',
        'Sistem perangkat keras untuk AI, 5G & perangkat pintar',
        'Simulasi chip & pelatihan lab elektronik'
      ],
      eligibility: 'Latar belakang IPA dengan Matematika dan Fisika yang kuat.',
      careers: 'Insinyur Desain IC, Insinyur Proses Semikonduktor, Arsitek Perangkat Keras, R&D.'
    },
    {
      category: 'tech', code: 'Data', badge: 'Permintaan Global',
      title: 'Ilmu Data (Data Science)', duration: '4 Tahun (S1) / 2 Tahun (S2)',
      intake: 'September / Maret', level: 'Sarjana & Magister', medium: 'Bahasa Inggris',
      image: '/images/program-data.jpg',
      summary: 'Ubah big data menjadi keputusan bisnis cerdas menggunakan statistik, Python, SQL, visualisasi, dan analitik prediktif.',
      whyStudy: 'Setiap bank, rumah sakit, dan perusahaan teknologi modern merekrut data scientist.',
      highlights: [
        'Python, R, SQL & analitik Big Data',
        'Statistik, probabilitas & pemodelan prediktif',
        'Dasbor visualisasi data & business intelligence',
        'Proyek dataset industri dunia nyata'
      ],
      eligibility: 'Latar belakang IPA atau Ekonomi/IT dengan Matematika.',
      careers: 'Data Scientist, Analis Data, Pengembang BI, Konsultan Analitik.'
    },
    {
      category: 'tech', code: 'Keamanan', badge: 'Keamanan Tinggi',
      title: 'Keamanan Siber (Cybersecurity)', duration: '4 Tahun (S1) / 2 Tahun (S2)',
      intake: 'September / Maret', level: 'Sarjana & Magister', medium: 'Bahasa Inggris',
      image: '/images/program-cyber.jpg',
      summary: 'Pelajari peretasan etis, pertahanan jaringan, dan keamanan digital untuk melindungi bank, aplikasi, dan situs web dari serangan siber.',
      whyStudy: 'Risiko pengangguran hampir nol secara global dengan peluang kerja jarak jauh.',
      highlights: [
        'Peretasan etis, uji penetrasi & pertahanan siber',
        'Kriptografi, keamanan jaringan & firewall',
        'Forensik digital & respons insiden',
        'Simulasi laboratorium keamanan siber praktis'
      ],
      eligibility: 'Latar belakang IPA atau IT dengan Matematika.',
      careers: 'Analis Keamanan Siber, Ethical Hacker, Arsitek Keamanan, Insinyur SOC.'
    },
    {
      category: 'tech', code: 'Cloud', badge: 'Sedang Tren',
      title: 'Komputasi Awan (Cloud Computing)', duration: '4 Tahun (S1) / 2–3 Tahun (S2)',
      intake: 'September / Maret', level: 'Sarjana & Magister', medium: 'Bahasa Inggris',
      image: '/images/program-cloud.jpg',
      summary: 'Pelajari bagaimana aplikasi global, situs web, dan alat AI berjalan di server cloud, virtualisasi, Docker, dan sistem terdistribusi.',
      whyStudy: 'Tulang punggung bisnis internet modern dengan peran DevOps bergaji tinggi.',
      highlights: [
        'Arsitektur cloud, virtualisasi & klaster server',
        'Container (Docker/Kubernetes) & pipeline DevOps',
        'Penyimpanan terukur, load balancing & ketersediaan tinggi',
        'Penerapan praktis sistem web cloud'
      ],
      eligibility: 'SMA / A-Level / Kelas 12 dengan Matematika.',
      careers: 'Insinyur Cloud, Insinyur DevOps, SRE, Arsitek Solusi.'
    },
    {
      category: 'tech', code: 'Teknologi Pintar', badge: 'Berkembang',
      title: 'Internet of Things (IoT)', duration: '4 Tahun (S1) / 2–3 Tahun (S2)',
      intake: 'September', level: 'Sarjana & Magister', medium: 'Bahasa Inggris',
      image: '/images/program-iot.jpg',
      summary: 'Hubungkan sensor pintar, peralatan, perangkat wearable, dan infrastruktur kota ke internet untuk pemantauan dan kontrol real-time.',
      whyStudy: 'Menggerakkan rumah pintar, rumah sakit pintar, pertanian, dan kota generasi berikutnya.',
      highlights: [
        'Sensor tertanam, mikrokontroler & protokol nirkabel',
        'Sistem rumah pintar, pertanian pintar & IoT industri',
        'Edge computing & integrasi data cloud',
        'Pembuatan prototipe perangkat keras + perangkat lunak'
      ],
      eligibility: 'Latar belakang IPA dengan Matematika dan Fisika.',
      careers: 'Insinyur IoT, Pengembang Sistem Tertanam, Arsitek Perangkat Pintar, Spesialis Jaringan.'
    },
    // ENGINEERING & CS/IT (8)
    {
      category: 'conventional', code: 'Teknologi Inti', badge: 'Populer',
      title: 'Ilmu Komputer (CS)', duration: '4 Tahun (S1) / 2–3 Tahun (S2)',
      intake: 'September / Maret', level: 'Sarjana & Magister', medium: 'Bahasa Inggris',
      image: '/images/program-cs.jpg',
      summary: 'Bangun fondasi kuat dalam pemrograman, algoritma, struktur data, dan teori komputasi di universitas top Tiongkok.',
      whyStudy: 'Gelar teknologi paling fleksibel dengan peluang kerja di setiap negara.',
      highlights: [
        'C/C++, Java, Python & pemecahan masalah',
        'Struktur data, algoritma & sistem operasi',
        'Arsitektur komputer & sistem basis data',
        'Proyek pemrograman tim & tesis akhir'
      ],
      eligibility: 'SMA / A-Level / Kelas 12 dengan Matematika.',
      careers: 'Pengembang Perangkat Lunak, Ilmuwan Komputer, Insinyur Sistem, Tech Lead.'
    },
    {
      category: 'conventional', code: 'IT Inti', badge: 'Karier Global',
      title: 'Teknologi Informasi (IT)', duration: '4 Tahun (S1) / 2–3 Tahun (S2)',
      intake: 'September / Maret', level: 'Sarjana & Magister', medium: 'Bahasa Inggris',
      image: '/images/program-it.jpg',
      summary: 'Fokus pada jaringan komputer, basis data perusahaan, sistem web, dan pengelolaan infrastruktur IT untuk perusahaan modern.',
      whyStudy: 'Gelar praktis dengan permintaan global tinggi untuk administrator dan analis IT terampil.',
      highlights: [
        'Jaringan komputer, routing & administrasi server',
        'Manajemen basis data & penerapan aplikasi web',
        'Manajemen proyek IT & pemecahan masalah sistem',
        'Praktik lab dengan perangkat tingkat perusahaan'
      ],
      eligibility: 'SMA / A-Level / Kelas 12 dengan Matematika.',
      careers: 'Insinyur Jaringan, Administrator Sistem, Konsultan IT, Admin Basis Data.'
    },
    {
      category: 'conventional', code: 'Perangkat Lunak', badge: 'Permintaan Tinggi',
      title: 'Rekayasa Perangkat Lunak', duration: '4 Tahun (S1) / 2–3 Tahun (S2)',
      intake: 'September / Maret', level: 'Sarjana & Magister', medium: 'Bahasa Inggris',
      image: '/images/program-software.jpg',
      summary: 'Fokus pada pengembangan aplikasi dunia nyata, web engineering full-stack, pengujian perangkat lunak, dan produk digital terukur.',
      whyStudy: 'Jalur langsung dan praktis untuk menjadi pengembang perangkat lunak profesional.',
      highlights: [
        'Pengembangan aplikasi web & mobile full-stack',
        'Arsitektur perangkat lunak, Agile & alur kerja tim',
        'Pengujian otomatis, QA & teknik debugging',
        'Proyek perangkat lunak capstone bergaya industri'
      ],
      eligibility: 'SMA / A-Level / Kelas 12 dengan Matematika.',
      careers: 'Pengembang Full-Stack, Insinyur Aplikasi Mobile, Insinyur QA, Insinyur Produk.'
    },
    {
      category: 'conventional', code: 'Teknik', badge: 'Pilihan Klasik',
      title: 'Teknik Elektro (EEE)', duration: '4 Tahun (S1) / 2–3 Tahun (S2)',
      intake: 'September', level: 'Sarjana & Magister', medium: 'Bahasa Inggris',
      image: '/images/program-eee.jpg',
      summary: 'Pelajari sistem tenaga, elektronika, desain sirkuit, dan teknik kontrol untuk industri, telekomunikasi, dan jaringan energi.',
      whyStudy: 'Fondasi kuat dan dihormati untuk karier di energi, teknologi, dan manufaktur.',
      highlights: [
        'Sirkuit listrik, pembangkitan daya & smart grid',
        'Elektronika analog/digital & mikrokontroler',
        'Pemrosesan sinyal, telekomunikasi & sistem kontrol',
        'Praktik lab listrik & pengujian langsung'
      ],
      eligibility: 'Latar belakang IPA dengan Matematika dan Fisika.',
      careers: 'Insinyur Listrik, Insinyur Pembangkit Listrik, Insinyur Elektronika, Spesialis Telekomunikasi.'
    },
    {
      category: 'conventional', code: 'Teknik', badge: 'Selalu Dibutuhkan',
      title: 'Teknik Mesin', duration: '4 Tahun (S1) / 2–3 Tahun (S2)',
      intake: 'September', level: 'Sarjana & Magister', medium: 'Bahasa Inggris',
      image: '/images/program-mechanical.jpg',
      summary: 'Pelajari bagaimana mesin, motor, dan sistem industri dirancang, dimodelkan, dan diproduksi.',
      whyStudy: 'Bidang teknik sepanjang masa dengan permintaan di otomotif, dirgantara, dan pabrik.',
      highlights: [
        'Desain 3D CAD/CAM, perancangan & gambar mesin',
        'Termodinamika, mekanika fluida & ilmu material',
        'Proses manufaktur & mesin CNC',
        'Lokakarya & proyek desain industri'
      ],
      eligibility: 'Latar belakang IPA dengan Matematika dan Fisika.',
      careers: 'Insinyur Mesin, Insinyur Desain, Insinyur Otomotif, Manajer Operasi.'
    },
    {
      category: 'conventional', code: 'Teknik', badge: 'Infrastruktur',
      title: 'Teknik Sipil', duration: '4 Tahun (S1) / 2–3 Tahun (S2)',
      intake: 'September', level: 'Sarjana & Magister', medium: 'Bahasa Inggris',
      image: '/images/program-civil.jpg',
      summary: 'Pelajari desain struktur, jembatan, gedung pencakar langit, jalan raya, dan infrastruktur kota pintar di Tiongkok.',
      whyStudy: 'Tiongkok terkenal di dunia karena proyek mega, jembatan, dan kota modernnya.',
      highlights: [
        'Analisis struktur, desain beton & baja',
        'Survei, geoteknik & teknik jalan raya',
        'Pemodelan CAD/BIM & manajemen konstruksi',
        'Teknik lapangan & perencanaan kota berkelanjutan'
      ],
      eligibility: 'Latar belakang IPA dengan Matematika dan Fisika.',
      careers: 'Insinyur Sipil, Insinyur Struktur, Manajer Konstruksi, Perencana Kota.'
    },
    {
      category: 'conventional', code: 'Teknik', badge: 'Industri',
      title: 'Teknik Kimia', duration: '4 Tahun (S1) / 2–3 Tahun (S2)',
      intake: 'September', level: 'Sarjana & Magister', medium: 'Bahasa Inggris',
      image: '/images/program-chemical.jpg',
      summary: 'Pelajari kimia industri, ilmu material, farmasi, dan teknik proses kimia bersih.',
      whyStudy: 'Gelar kunci untuk farmasi, energi, polimer, dan manufaktur berkelanjutan.',
      highlights: [
        'Teknik reaksi kimia & termodinamika',
        'Pemrosesan farmasi & polimer',
        'Keamanan lingkungan & proses kimia hijau',
        'Eksperimen laboratorium modern & simulasi pabrik'
      ],
      eligibility: 'Latar belakang IPA dengan Matematika, Fisika & Kimia.',
      careers: 'Insinyur Proses, Insinyur Produksi Farmasi, Ilmuwan Material, Petugas K3.'
    },
    {
      category: 'conventional', code: 'Desain', badge: 'Teknologi Kreatif',
      title: 'Arsitektur & Desain Perkotaan', duration: '5 Tahun (B.Arch) / 2–3 Tahun (M.Arch)',
      intake: 'September', level: 'Sarjana & Magister', medium: 'Bahasa Inggris',
      image: '/images/program-architecture.jpg',
      summary: 'Rancang bangunan modern, kampus ramah lingkungan, dan ruang kota pintar yang terinspirasi oleh arsitektur ikonik Tiongkok.',
      whyStudy: 'Perpaduan hebat antara kreativitas, teknik, dan desain digital 3D.',
      highlights: [
        'Gambar arsitektur, pemodelan 3D & perangkat lunak BIM',
        'Bangunan hijau berkelanjutan & perencanaan interior',
        'Studio lanskap perkotaan & desain kota pintar',
        'Proyek studio berbasis portofolio & tinjauan'
      ],
      eligibility: 'SMA / A-Level / Kelas 12 (minat menggambar/desain menjadi nilai tambah).',
      careers: 'Arsitek, Desainer Kota, Arsitek Interior, Spesialis Visualisasi 3D.'
    },
    // BUSINESS, TRADE & TOURISM (4)
    {
      category: 'business', code: 'Sarjana', badge: 'Populer',
      title: 'BBA (Administrasi Bisnis)', duration: '4 Tahun (Sarjana)',
      intake: 'September / Maret', level: 'Sarjana (S1)', medium: 'Bahasa Inggris',
      image: '/images/program-bba.jpg',
      summary: 'Bangun fondasi bisnis sarjana yang kuat di Pemasaran, Keuangan, Akuntansi, dan Manajemen SDM.',
      whyStudy: 'Gelar pertama yang ideal bagi lulusan SMA yang mengincar karier korporat atau startup.',
      highlights: [
        'Jurusan inti: Pemasaran, Keuangan, Akuntansi & HR',
        'Komunikasi bisnis, ekonomi & kepemimpinan',
        'Bisnis digital & studi kasus praktis',
        'Presentasi tim & pitching proyek startup'
      ],
      eligibility: 'SMA / A-Level / Kelas 12 dari semua jurusan.',
      careers: 'Eksekutif Pemasaran, Analis Keuangan, Staf HR, Pengembangan Bisnis.'
    },
    {
      category: 'business', code: 'Magister', badge: 'Kepemimpinan',
      title: 'MBA (Master of Business Admin)', duration: '2 Tahun (Magister)',
      intake: 'September / Maret', level: 'Pascasarjana (S2)', medium: 'Bahasa Inggris',
      image: '/images/program-mba.jpg',
      summary: 'Tingkatkan karier Anda dengan gelar Magister global di Manajemen Strategis, Keuangan Perusahaan, Pemasaran, atau Rantai Pasok.',
      whyStudy: 'Dirancang untuk lulusan dan profesional yang menuju peran manajemen senior.',
      highlights: [
        'Spesialisasi: Strategi, Keuangan, Pemasaran & Rantai Pasok',
        'Studi kasus bisnis global & pengambilan keputusan eksekutif',
        'Jejaring bisnis lintas batas di Tiongkok',
        'Tesis magister & proyek konsultasi praktis'
      ],
      eligibility: 'Gelar Sarjana dari jurusan apa pun (pengalaman 1–2 tahun diutamakan).',
      careers: 'Manajer Bisnis, Direktur Operasi, Konsultan Strategi, Pengusaha.'
    },
    {
      category: 'business', code: 'Perdagangan', badge: 'Permintaan Tinggi',
      title: 'Bisnis & Perdagangan Internasional', duration: '4 Tahun (S1) / 2 Tahun (S2)',
      intake: 'September / Maret', level: 'Sarjana & Magister', medium: 'Bahasa Inggris',
      image: '/images/program-business.jpg',
      summary: 'Pelajari ekspor/impor global, rantai pasok, dan e-commerce lintas batas langsung di pusat manufaktur terbesar dunia.',
      whyStudy: 'Sempurna bagi calon eksportir, importir, dan manajer perdagangan global.',
      highlights: [
        'Aturan Impor/Ekspor, bea cukai & logistik global',
        'E-Commerce lintas batas & perdagangan ala Alibaba',
        'Keuangan internasional, penetapan harga & negosiasi',
        'Strategi rantai pasok & sourcing di Tiongkok'
      ],
      eligibility: 'SMA / A-Level / Kelas 12 dari semua jurusan.',
      careers: 'Manajer Ekspor-Impor, Analis Rantai Pasok, Spesialis E-Commerce, Eksekutif Perdagangan.'
    },
    {
      category: 'business', code: 'Perhotelan', badge: 'Layanan Global',
      title: 'Manajemen Pariwisata & Perhotelan', duration: '4 Tahun (S1) / 2 Tahun (S2)',
      intake: 'September / Maret', level: 'Sarjana & Magister', medium: 'Bahasa Inggris',
      image: '/images/program-tourism.jpg',
      summary: 'Pelajari manajemen hotel internasional, operasional pariwisata, perencanaan acara, dan layanan pelanggan mewah.',
      whyStudy: 'Industri global yang berkembang pesat dengan jalur karier dan perjalanan internasional.',
      highlights: [
        'Operasional hotel & resor, front-office & manajemen F&B',
        'Perencanaan pariwisata internasional & perhotelan penerbangan',
        'Manajemen acara, konferensi & layanan mewah',
        'Pelatihan komunikasi praktis & layanan tamu'
      ],
      eligibility: 'SMA / A-Level / Kelas 12 dari semua jurusan.',
      careers: 'Manajer Hotel, Petugas Pariwisata, Koordinator Acara, Eksekutif Perhotelan Maskapai.'
    },
    // CHINESE LANGUAGE (1)
    {
      category: 'language', code: 'Bahasa', badge: 'Paling Populer',
      title: 'Program Bahasa Mandarin', duration: '6 Bulan atau 1 Tahun',
      intake: 'Maret / September', level: 'Non-Gelar / Persiapan', medium: 'Mandarin (Ramah Pemula)',
      image: '/images/program-language.jpg',
      summary: 'Belajar berbicara, membaca, dan menulis bahasa Mandarin dengan mudah dari nol. Langkah pertama terbaik sebelum kuliah atau beasiswa di Tiongkok.',
      whyStudy: 'Membuka pintu ke beasiswa, peluang paruh waktu, dan universitas top Tiongkok.',
      highlights: [
        'Latihan berbicara, mendengar, membaca & menulis setiap hari',
        'Persiapan ujian HSK (Level 1 hingga Level 4/5)',
        'Budaya Tiongkok, tur kampus & komunikasi nyata',
        'Jalur mudah untuk melanjutkan ke program gelar dengan beasiswa'
      ],
      eligibility: 'Lulusan SMA / Kelas 12 atau mahasiswa. Tidak perlu bisa Mandarin sebelumnya.',
      careers: 'Penerjemah, Koordinator Perdagangan Internasional, Mahasiswa Beasiswa, Penghubung Perusahaan.'
    }
  ],

  ru: [
    // MEDICAL, BDS & MEDTECH (4)
    {
      category: 'medical', code: 'Медицина', badge: 'Классический выбор',
      title: 'MBBS (Лечебное дело и хирургия)', duration: '5 лет обучения + 1 год интернатуры',
      intake: 'Сентябрь / Март', level: 'Бакалавриат', medium: 'Английский',
      image: '/images/program-mbbs.jpg',
      summary: 'Станьте квалифицированным врачом в одобренных MOE и внесённых в список ВОЗ китайских университетах с современными лабораториями и практикой в больницах.',
      whyStudy: 'Международно признанный медицинский диплом по доступной стоимости.',
      highlights: [
        'Анатомия, физиология, патология, фармакология и хирургия',
        'Практические ротации в больницах с опытными врачами',
        'Обучение на английском + базовый китайский для общения с пациентами',
        'Подготовка к лицензионным экзаменам (BMDC, NMC, USMLE, PLAB)'
      ],
      eligibility: 'Аттестат о среднем образовании (11/12 класс) с высокими оценками по биологии, химии и физике.',
      careers: 'Врач, хирург, медицинский исследователь, специалист общественного здравоохранения.'
    },
    {
      category: 'medical', code: 'Стоматология', badge: 'Высокий спрос',
      title: 'BDS (Стоматология)', duration: '5 лет обучения + 1 год интернатуры',
      intake: 'Сентябрь', level: 'Бакалавриат', medium: 'Английский',
      image: '/images/program-bds.jpg',
      summary: 'Обучение стоматологии с современными симуляционными лабораториями, челюстно-лицевой хирургией и клинической практикой в университетских клиниках.',
      whyStudy: 'Высокий мировой спрос на квалифицированных стоматологов и достойный доход.',
      highlights: [
        'Анатомия зубов, ортодонтия, хирургия и ортопедическая стоматология',
        'Практика на современных 3D-установках и рентген-оборудовании',
        'Клиническая интернатура с пациентами на выпускном курсе',
        'Признанная программа для сдачи лицензионных экзаменов'
      ],
      eligibility: 'Среднее образование (биология, химия, физика).',
      careers: 'Врач-стоматолог, ортодонт, эстетический стоматолог, владелец клиники.'
    },
    {
      category: 'medical', code: 'Фармация', badge: 'Популярный выбор',
      title: 'Фармация (B.Pharm)', duration: '4 года (бакалавриат) / 2–3 года (магистратура)',
      intake: 'Сентябрь', level: 'Бакалавриат и магистратура', medium: 'Английский',
      image: '/images/program-pharmacy.jpg',
      summary: 'Изучайте разработку лекарств, фармаконадзор, клиническую фармацию и исследования в быстрорастущей фарминдустрии Китая.',
      whyStudy: 'Быстрорастущий мировой сектор здравоохранения с карьерой в клиниках и фармкомпаниях.',
      highlights: [
        'Фармакология, медицинская химия и доставка лекарств',
        'Клиническая фармация и управление лекарственной терапией',
        'Контроль качества и регуляторные стандарты (GMP)',
        'Лабораторные разработки и научные проекты'
      ],
      eligibility: 'Среднее образование с химией и биологией.',
      careers: 'Клинический фармацевт, специалист по безопасности лекарств, R&D учёный, менеджер качества.'
    },
    {
      category: 'medical', code: 'МедТех', badge: 'В тренде',
      title: 'Биомедицинская инженерия', duration: '4 года (бакалавриат) / 2–3 года (магистратура)',
      intake: 'Сентябрь', level: 'Бакалавриат и магистратура', medium: 'Английский',
      image: '/images/program-biomed.jpg',
      summary: 'Объедините медицину и инженерию для создания больничного оборудования, систем МРТ/КТ и умных диагностических приборов.',
      whyStudy: 'Идеально для тех, кто любит одновременно медицину и современные технологии.',
      highlights: [
        'Медицинская визуализация, датчики, диагностика и аппараты ИВЛ',
        'Биоматериалы, протезирование и носимые устройства',
        'Электроника, обработка сигналов и физиология человека',
        'Лабораторные проекты с реальной медтехникой'
      ],
      eligibility: 'Естественно-научный профиль (физика, математика, химия).',
      careers: 'Биомедицинский инженер, специалист по медтехнике, технический менеджер клиники, R&D инженер.'
    },
    // TRENDING TECH & AI (8)
    {
      category: 'tech', code: 'ИИ', badge: 'Самый популярный',
      title: 'Искусственный интеллект (AI)', duration: '4 года (бакалавриат) / 2–3 года (магистратура)',
      intake: 'Сентябрь', level: 'Бакалавриат и магистратура', medium: 'Английский',
      image: '/images/program-ai.jpg',
      summary: 'Освойте машинное обучение, глубокое обучение, компьютерное зрение и AI-приложения в одной из ведущих стран мира по исследованиям ИИ.',
      whyStudy: 'Самая быстрорастущая IT-сфера в мире с высокими зарплатами и удалённой работой.',
      highlights: [
        'Python, Machine Learning, нейросети и NLP',
        'Компьютерное зрение и генеративный ИИ',
        'Реальные датасеты и развёртывание моделей',
        'Стажировки и исследования в технохабах'
      ],
      eligibility: 'Физико-математический профиль.',
      careers: 'AI-инженер, ML-разработчик, NLP-специалист, исследователь ИИ.'
    },
    {
      category: 'tech', code: 'Робототехника', badge: 'Высокий спрос',
      title: 'Робототехника и автоматизация', duration: '4 года (бакалавриат) / 2–3 года (магистратура)',
      intake: 'Сентябрь', level: 'Бакалавриат и магистратура', medium: 'Английский',
      image: '/images/program-robotics.jpg',
      summary: 'Создавайте умных роботов, дроны и автоматизированные производства в Китае — мировом лидере промышленной робототехники.',
      whyStudy: 'Практическая профессия будущего для современных заводов и умной техники.',
      highlights: [
        'Роборуки, датчики, приводы и встраиваемые системы',
        'Теория управления, мехатроника и навигация дронов',
        'Промышленная автоматизация и программирование ПЛК',
        'Лабораторная практика и соревнования по робототехнике'
      ],
      eligibility: 'Физико-математический профиль.',
      careers: 'Инженер-робототехник, специалист по автоматизации, мехатроник, разработчик дронов.'
    },
    {
      category: 'tech', code: 'Технологии будущего', badge: 'Быстрый рост',
      title: 'Электромобили и новая энергетика', duration: '4 года (бакалавриат) / 2–3 года (магистратура)',
      intake: 'Сентябрь', level: 'Бакалавриат и магистратура', medium: 'Английский',
      image: '/images/program-ev.jpg',
      summary: 'Изучайте электромобили, современные аккумуляторы, солнечную и зелёную энергетику у мирового лидера в области EV.',
      whyStudy: 'Огромный спрос на специалистов в связи с глобальным переходом на электротранспорт.',
      highlights: [
        'Электродвигатели, трансмиссии и зарядные станции EV',
        'Литий-ионные аккумуляторы и накопление энергии',
        'Солнечная, ветровая энергетика и умные сети',
        'Практическое знакомство с передовыми EV-технологиями'
      ],
      eligibility: 'Профиль с математикой, физикой и химией.',
      careers: 'Инженер EV, специалист по батареям, инженер ВИЭ, энергетический консультант.'
    },
    {
      category: 'tech', code: 'Аппаратура', badge: 'Высокая зарплата',
      title: 'Полупроводники и дизайн чипов', duration: '4 года (бакалавриат) / 2–3 года (магистратура)',
      intake: 'Сентябрь', level: 'Бакалавриат и магистратура', medium: 'Английский',
      image: '/images/program-chip.jpg',
      summary: 'Узнайте, как проектируются и производятся компьютерные чипы, процессоры и электроника для смартфонов, авто и AI-серверов.',
      whyStudy: 'Мировой дефицит инженеров по чипам делает эту сферу одной из самых высокооплачиваемых.',
      highlights: [
        'Микроэлектроника, схемотехника и интегральные схемы (IC)',
        'Физика полупроводников и техпроцессы производства',
        'Аппаратные системы для ИИ, 5G и умных устройств',
        'Моделирование чипов и лабораторная практика'
      ],
      eligibility: 'Сильная база по математике и физике.',
      careers: 'IC-инженер, технолог полупроводников, аппаратный архитектор, R&D специалист.'
    },
    {
      category: 'tech', code: 'Данные', badge: 'Мировой спрос',
      title: 'Наука о данных (Data Science)', duration: '4 года (бакалавриат) / 2 года (магистратура)',
      intake: 'Сентябрь / Март', level: 'Бакалавриат и магистратура', medium: 'Английский',
      image: '/images/program-data.jpg',
      summary: 'Превращайте большие данные в умные бизнес-решения с помощью статистики, Python, SQL, визуализации и прогнозной аналитики.',
      whyStudy: 'Каждый современный банк, клиника и IT-компания нанимают специалистов по данным.',
      highlights: [
        'Python, R, SQL и аналитика Big Data',
        'Статистика, теория вероятностей и моделирование',
        'Дашборды визуализации и бизнес-аналитика (BI)',
        'Проекты на реальных индустриальных датасетах'
      ],
      eligibility: 'Технический или экономический профиль с математикой.',
      careers: 'Data Scientist, аналитик данных, BI-разработчик, консультант по аналитике.'
    },
    {
      category: 'tech', code: 'Безопасность', badge: 'Стабильный спрос',
      title: 'Кибербезопасность', duration: '4 года (бакалавриат) / 2 года (магистратура)',
      intake: 'Сентябрь / Март', level: 'Бакалавриат и магистратура', medium: 'Английский',
      image: '/images/program-cyber.jpg',
      summary: 'Освойте этичный хакинг, защиту сетей и цифровую безопасность для защиты банков, приложений и сайтов от кибератак.',
      whyStudy: 'Нулевой риск безработицы во всём мире и отличные возможности удалённой работы.',
      highlights: [
        'Этичный хакинг, пентест и киберзащита',
        'Криптография, сетевая безопасность и межсетевые экраны',
        'Цифровая криминалистика и реагирование на инциденты',
        'Практические симуляции в лаборатории безопасности'
      ],
      eligibility: 'Технический или IT-профиль с математикой.',
      careers: 'Аналитик ИБ, пентестер, архитектор безопасности, SOC-инженер.'
    },
    {
      category: 'tech', code: 'Облако', badge: 'В тренде',
      title: 'Облачные вычисления', duration: '4 года (бакалавриат) / 2–3 года (магистратура)',
      intake: 'Сентябрь / Март', level: 'Бакалавриат и магистратура', medium: 'Английский',
      image: '/images/program-cloud.jpg',
      summary: 'Узнайте, как глобальные приложения, сайты и AI-инструменты работают на облачных серверах, виртуализации и Docker.',
      whyStudy: 'Основа современного интернета с высокими зарплатами DevOps-инженеров.',
      highlights: [
        'Облачная архитектура, виртуализация и кластеры',
        'Контейнеры (Docker/Kubernetes) и пайплайны DevOps',
        'Масштабируемые хранилища и балансировка нагрузки',
        'Практическое развёртывание облачных систем'
      ],
      eligibility: 'Среднее образование с математикой.',
      careers: 'Cloud-инженер, DevOps-инженер, SRE, архитектор решений.'
    },
    {
      category: 'tech', code: 'Умные технологии', badge: 'Новое направление',
      title: 'Интернет вещей (IoT)', duration: '4 года (бакалавриат) / 2–3 года (магистратура)',
      intake: 'Сентябрь', level: 'Бакалавриат и магистратура', medium: 'Английский',
      image: '/images/program-iot.jpg',
      summary: 'Подключайте умные датчики, технику и городскую инфраструктуру к интернету для мониторинга и управления в реальном времени.',
      whyStudy: 'Фундамент умных домов, больниц, сельского хозяйства и городов будущего.',
      highlights: [
        'Встраиваемые датчики, микроконтроллеры и беспроводные сети',
        'Умный дом, агротех и промышленный IoT',
        'Edge-вычисления и интеграция с облаком',
        'Создание прототипов (железо + софт)'
      ],
      eligibility: 'Физико-математический профиль.',
      careers: 'IoT-инженер, разработчик встраиваемых систем, архитектор умных устройств.'
    },
    // ENGINEERING & CS/IT (8)
    {
      category: 'conventional', code: 'Базовое IT', badge: 'Популярный',
      title: 'Компьютерные науки (CS)', duration: '4 года (бакалавриат) / 2–3 года (магистратура)',
      intake: 'Сентябрь / Март', level: 'Бакалавриат и магистратура', medium: 'Английский',
      image: '/images/program-cs.jpg',
      summary: 'Создайте прочную базу в программировании, алгоритмах, структурах данных и теории вычислений в ведущих вузах Китая.',
      whyStudy: 'Самый универсальный технический диплом с работой в любой стране.',
      highlights: [
        'C/C++, Java, Python и решение задач',
        'Структуры данных, алгоритмы и ОС',
        'Архитектура ЭВМ и базы данных',
        'Командные проекты и выпускная работа'
      ],
      eligibility: 'Среднее образование с математикой.',
      careers: 'Разработчик ПО, системный инженер, тимлид.'
    },
    {
      category: 'conventional', code: 'IT', badge: 'Международная карьера',
      title: 'Информационные технологии (IT)', duration: '4 года (бакалавриат) / 2–3 года (магистратура)',
      intake: 'Сентябрь / Март', level: 'Бакалавриат и магистратура', medium: 'Английский',
      image: '/images/program-it.jpg',
      summary: 'Фокус на компьютерных сетях, корпоративных базах данных, веб-системах и управлении IT-инфраструктурой.',
      whyStudy: 'Практический диплом с высоким спросом на системных администраторов и аналитиков.',
      highlights: [
        'Компьютерные сети, маршрутизация и серверы',
        'Управление базами данных и веб-развёртывание',
        'Управление IT-проектами и траблшутинг',
        'Лабораторная работа с корпоративным ПО'
      ],
      eligibility: 'Среднее образование с математикой.',
      careers: 'Сетевой инженер, системный администратор, IT-консультант, DBA.'
    },
    {
      category: 'conventional', code: 'Разработка', badge: 'Высокий спрос',
      title: 'Программная инженерия', duration: '4 года (бакалавриат) / 2–3 года (магистратура)',
      intake: 'Сентябрь / Март', level: 'Бакалавриат и магистратура', medium: 'Английский',
      image: '/images/program-software.jpg',
      summary: 'Упор на реальную разработку приложений, full-stack веб-инженерию, тестирование и создание масштабируемых продуктов.',
      whyStudy: 'Прямой и практичный путь к профессии разработчика ПО.',
      highlights: [
        'Full-stack веб и мобильная разработка',
        'Архитектура ПО, Agile и командные процессы',
        'Автоматизированное тестирование, QA и отладка',
        'Индустриальные дипломные проекты'
      ],
      eligibility: 'Среднее образование с математикой.',
      careers: 'Full-Stack разработчик, мобильный разработчик, QA-инженер, продуктовый инженер.'
    },
    {
      category: 'conventional', code: 'Инженерия', badge: 'Классический выбор',
      title: 'Электротехника (EEE)', duration: '4 года (бакалавриат) / 2–3 года (магистратура)',
      intake: 'Сентябрь', level: 'Бакалавриат и магистратура', medium: 'Английский',
      image: '/images/program-eee.jpg',
      summary: 'Изучайте энергосистемы, электронику, схемотехнику и системы управления для промышленности и телекома.',
      whyStudy: 'Надёжный фундамент для карьеры в энергетике, технологиях и производстве.',
      highlights: [
        'Электрические цепи, генерация энергии и умные сети',
        'Аналоговая/цифровая электроника и микроконтроллеры',
        'Обработка сигналов, телеком и автоматика',
        'Практика и испытания в лабораториях'
      ],
      eligibility: 'Физико-математический профиль.',
      careers: 'Инженер-электрик, инженер электростанции, электронщик, специалист телекома.'
    },
    {
      category: 'conventional', code: 'Инженерия', badge: 'Всегда актуально',
      title: 'Машиностроение', duration: '4 года (бакалавриат) / 2–3 года (магистратура)',
      intake: 'Сентябрь', level: 'Бакалавриат и магистратура', medium: 'Английский',
      image: '/images/program-mechanical.jpg',
      summary: 'Узнайте, как проектируются, моделируются и производятся машины, двигатели и промышленные системы.',
      whyStudy: 'Классическая инженерия со стабильным спросом в автопроме, авиации и на заводах.',
      highlights: [
        '3D-проектирование CAD/CAM и инженерная графика',
        'Термодинамика, гидромеханика и материаловедение',
        'Технологии производства и станки с ЧПУ',
        'Мастерские и проекты промдизайна'
      ],
      eligibility: 'Физико-математический профиль.',
      careers: 'Инженер-механик, конструктор, автоинженер, руководитель производства.'
    },
    {
      category: 'conventional', code: 'Инженерия', badge: 'Инфраструктура',
      title: 'Гражданское строительство', duration: '4 года (бакалавриат) / 2–3 года (магистратура)',
      intake: 'Сентябрь', level: 'Бакалавриат и магистратура', medium: 'Английский',
      image: '/images/program-civil.jpg',
      summary: 'Изучайте проектирование зданий, мостов, небоскрёбов, дорог и умной городской инфраструктуры в Китае.',
      whyStudy: 'Китай всемирно известен своими мегапроектами, мостами и современными городами.',
      highlights: [
        'Расчёт конструкций, бетон и металлоконструкции',
        'Геодезия, геотехника и дорожное строительство',
        'Моделирование CAD/BIM и управление строительством',
        'Площадочная инженерия и устойчивое градостроительство'
      ],
      eligibility: 'Физико-математический профиль.',
      careers: 'Инженер-строитель, конструктор, руководитель стройки, градостроитель.'
    },
    {
      category: 'conventional', code: 'Инженерия', badge: 'Промышленность',
      title: 'Химическая инженерия', duration: '4 года (бакалавриат) / 2–3 года (магистратура)',
      intake: 'Сентябрь', level: 'Бакалавриат и магистратура', medium: 'Английский',
      image: '/images/program-chemical.jpg',
      summary: 'Изучайте промышленную химию, материаловедение, фармацевтику и экологически чистые химические процессы.',
      whyStudy: 'Ключевой диплом для фармы, энергетики, полимеров и устойчивого производства.',
      highlights: [
        'Химические реакторы и термодинамика',
        'Переработка фармацевтики и полимеров',
        'Экологическая безопасность и зелёная химия',
        'Современные лаборатории и симуляция заводов'
      ],
      eligibility: 'Профиль с математикой, физикой и химией.',
      careers: 'Инженер-технолог, инженер фармпроизводства, материаловед, специалист по ТБ.'
    },
    {
      category: 'conventional', code: 'Дизайн', badge: 'Креатив + Tech',
      title: 'Архитектура и городской дизайн', duration: '5 лет (B.Arch) / 2–3 года (M.Arch)',
      intake: 'Сентябрь', level: 'Бакалавриат и магистратура', medium: 'Английский',
      image: '/images/program-architecture.jpg',
      summary: 'Проектируйте современные здания, эко-кампусы и пространства умных городов, вдохновляясь архитектурой Китая.',
      whyStudy: 'Отличное сочетание творчества, инженерии и 3D-дизайна.',
      highlights: [
        'Архитектурный рисунок, 3D-моделирование и BIM',
        'Зелёное строительство и планирование интерьеров',
        'Ландшафтная архитектура и студии умного города',
        'Проектное обучение и защита портфолио'
      ],
      eligibility: 'Среднее образование (интерес к рисунку и дизайну приветствуется).',
      careers: 'Архитектор, урбанист, дизайнер интерьеров, 3D-визуализатор.'
    },
    // BUSINESS, TRADE & TOURISM (4)
    {
      category: 'business', code: 'Бакалавриат', badge: 'Популярный',
      title: 'BBA (Бизнес-администрирование)', duration: '4 года (бакалавриат)',
      intake: 'Сентябрь / Март', level: 'Бакалавриат', medium: 'Английский',
      image: '/images/program-bba.jpg',
      summary: 'Сформируйте сильную базу в маркетинге, финансах, бухгалтерии и управлении персоналом.',
      whyStudy: 'Идеальное первое образование для карьеры в корпорациях или запуска стартапа.',
      highlights: [
        'Профили: маркетинг, финансы, учёт и HR',
        'Деловые коммуникации, экономика и лидерство',
        'Цифровой бизнес и практические кейсы',
        'Командные презентации и питчинг стартапов'
      ],
      eligibility: 'Среднее образование любого профиля.',
      careers: 'Маркетолог, финансовый аналитик, HR-специалист, менеджер по развитию.'
    },
    {
      category: 'business', code: 'Магистратура', badge: 'Лидерство',
      title: 'MBA (Магистр делового администрирования)', duration: '2 года (магистратура)',
      intake: 'Сентябрь / Март', level: 'Магистратура', medium: 'Английский',
      image: '/images/program-mba.jpg',
      summary: 'Продвиньте карьеру с международной степенью в стратегии, корпоративных финансах, маркетинге или логистике.',
      whyStudy: 'Создано для выпускников и специалистов, нацеленных на руководящие роли.',
      highlights: [
        'Специализации: стратегия, финансы, маркетинг и цепочки поставок',
        'Глобальные бизнес-кейсы и управленческие решения',
        'Международный бизнес-нетворкинг в Китае',
        'Магистерская диссертация и консалтинговый проект'
      ],
      eligibility: 'Диплом бакалавра (желателен опыт работы 1–2 года).',
      careers: 'Бизнес-менеджер, операционный директор, консультант по стратегии, предприниматель.'
    },
    {
      category: 'business', code: 'Торговля', badge: 'Высокий спрос',
      title: 'Международный бизнес и торговля', duration: '4 года (бакалавриат) / 2 года (магистратура)',
      intake: 'Сентябрь / Март', level: 'Бакалавриат и магистратура', medium: 'Английский',
      image: '/images/program-business.jpg',
      summary: 'Изучайте экспорт/импорт, цепочки поставок и трансграничную электронную коммерцию в мировом центре производства.',
      whyStudy: 'Идеально для будущих экспортёров, импортёров и менеджеров ВЭД.',
      highlights: [
        'Экспорт/импорт, таможня и мировая логистика',
        'Трансграничный e-commerce и торговля',
        'Международные финансы, ценообразование и переговоры',
        'Стратегии закупок и поставок в Китае'
      ],
      eligibility: 'Среднее образование любого профиля.',
      careers: 'Менеджер ВЭД, аналитик цепочек поставок, специалист e-commerce.'
    },
    {
      category: 'business', code: 'Гостеприимство', badge: 'Глобальный сервис',
      title: 'Туризм и гостиничный менеджмент', duration: '4 года (бакалавриат) / 2 года (магистратура)',
      intake: 'Сентябрь / Март', level: 'Бакалавриат и магистратура', medium: 'Английский',
      image: '/images/program-tourism.jpg',
      summary: 'Изучайте управление международными отелями, туризмом, организацией мероприятий и премиальным сервисом.',
      whyStudy: 'Динамичная мировая отрасль с возможностями путешествий и карьерного роста.',
      highlights: [
        'Операции отелей и курортов, front-office и F&B',
        'Международный туризм и авиационный сервис',
        'Организация мероприятий, конференций и люкс-сервис',
        'Практическое обучение коммуникациям и гостеприимству'
      ],
      eligibility: 'Среднее образование любого профиля.',
      careers: 'Управляющий отелем, менеджер по туризму, event-координатор.'
    },
    // CHINESE LANGUAGE (1)
    {
      category: 'language', code: 'Язык', badge: 'Самый популярный',
      title: 'Программа китайского языка', duration: '6 месяцев или 1 год',
      intake: 'Март / Сентябрь', level: 'Недипломная / Подготовка', medium: 'Китайский (с нуля)',
      image: '/images/program-language.jpg',
      summary: 'Легко научитесь говорить, читать и писать на китайском языке с нуля. Лучший первый шаг перед поступлением или грантом в Китае.',
      whyStudy: 'Открывает двери к стипендиям, подработке и ведущим вузам Китая.',
      highlights: [
        'Ежедневная практика речи, аудирования, чтения и письма',
        'Подготовка к экзамену HSK (уровни 1–4/5)',
        'Культура Китая, экскурсии и живое общение',
        'Простой переход на программу бакалавриата со стипендией'
      ],
      eligibility: 'Выпускник школы или студент. Знание китайского не требуется.',
      careers: 'Переводчик, координатор ВЭД, стипендиат вуза, специалист по связям.'
    }
  ]

};
