export interface CourseItem {
  id: string;
  title: string;
  category: "JEE" | "NEET" | "Boards" | "Foundation" | "Competitive";
  badge: string;
  tagline: string;
  faculty: string;
  facultyImage: string;
  duration: string;
  lecturesCount: number;
  liveAvailable: boolean;
  samplePrice: number;
  originalPrice: number;
  accentColor: string;
  thumbnailBg: string;
  highlights: string[];
  syllabus: { module: string; topics: string }[];
}

export interface LiveClassItem {
  id: string;
  subject: string;
  topic: string;
  teacherName: string;
  teacherRole: string;
  teacherImage: string;
  scheduledDate: string;
  scheduledTime: string;
  duration: string;
  status: "Live" | "Upcoming";
  studentsWatching: number;
  batchName: string;
}

export interface RecordedLectureItem {
  id: string;
  title: string;
  chapter: string;
  subject: "Physics" | "Chemistry" | "Mathematics" | "Biology";
  duration: string;
  durationSeconds: number;
  instructor: string;
  freePreview: boolean;
  progress: number;
  thumbnailAccent: string;
  summary: string;
  notesFile: string;
}

export interface FacultyMember {
  id: string;
  name: string;
  subject: string;
  experience: string;
  qualifications: string;
  image: string;
  bio: string;
}

export interface ExamQuestion {
  id: number;
  subject: "Physics" | "Chemistry" | "Mathematics";
  topic: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  marks: number;
  negativeMarks: number;
}

export const coursesData: CourseItem[] = [
  {
    id: "jee-preparation",
    title: "JEE Preparation (Main & Advanced)",
    category: "JEE",
    badge: "Flagship Target Batch",
    tagline:
      "Concept-first Physics, Chemistry & Mathematics with daily practice sheets and rank-booster test series.",
    faculty: "Prof. Arvind Kulkarni & Team",
    facultyImage: "/images/faculty-2.jpg",
    duration: "12 Months",
    lecturesCount: 420,
    liveAvailable: true,
    samplePrice: 14999,
    originalPrice: 24000,
    accentColor: "#4F46E5",
    thumbnailBg: "from-[#14213D] to-[#263C6B]",
    highlights: [
      "Daily live interactive problem-solving classes",
      "420+ HD recorded revision lectures",
      "Chapter-wise DPP sheets & PDF notes",
      "24 full-length CBT pattern mock tests",
    ],
    syllabus: [
      { module: "Physics", topics: "Mechanics, Electrodynamics, Optics, Modern Physics" },
      { module: "Chemistry", topics: "Physical, Organic Mechanisms & Coordination Compounds" },
      { module: "Mathematics", topics: "Calculus, Coordinate Geometry, Algebra & Vectors" },
    ],
  },
  {
    id: "neet-preparation",
    title: "NEET Preparation (UG Medical)",
    category: "NEET",
    badge: "NCERT Line-by-Line",
    tagline:
      "Focused Biology, Chemistry & Physics coaching mapped strictly to NCERT concepts and assertion-reason practice.",
    faculty: "Dr. Ananya Deshmukh & Team",
    facultyImage: "/images/faculty-3.jpg",
    duration: "12 Months",
    lecturesCount: 390,
    liveAvailable: true,
    samplePrice: 13999,
    originalPrice: 22000,
    accentColor: "#0EA5E9",
    thumbnailBg: "from-[#133A52] to-[#1D5B79]",
    highlights: [
      "Live NCERT diagram & concept walkthroughs",
      "390+ structured video lectures for revision",
      "Weekly OMR-style timed biology drills",
      "Doubt-clearing clinics after every module",
    ],
    syllabus: [
      { module: "Botany & Zoology", topics: "Genetics, Human Physiology, Ecology & Biotech" },
      { module: "Physics", topics: "Kinematics, Thermodynamics, Electrostatics & Semiconductors" },
      { module: "Chemistry", topics: "Equilibrium, Hydrocarbons, Biomolecules & Solutions" },
    ],
  },
  {
    id: "class-10-foundation",
    title: "Class 10 Foundation & Board Mastery",
    category: "Foundation",
    badge: "Boards + NTSE Prep",
    tagline:
      "Build crystal-clear Science and Mathematics fundamentals for Board excellence and early competitive readiness.",
    faculty: "Prof. Meenakshi Iyer",
    facultyImage: "/images/faculty-1.jpg",
    duration: "10 Months",
    lecturesCount: 240,
    liveAvailable: true,
    samplePrice: 7499,
    originalPrice: 12000,
    accentColor: "#FFB703",
    thumbnailBg: "from-[#1B2A4A] to-[#304775]",
    highlights: [
      "Evening live batches designed around school timings",
      "Complete NCERT + exemplar solved video library",
      "Subjective answer-writing feedback & sample papers",
      "Monthly parent progress summary reports",
    ],
    syllabus: [
      { module: "Mathematics", topics: "Quadratic Equations, Trigonometry, Triangles & Statistics" },
      { module: "Science", topics: "Light, Electricity, Chemical Reactions & Life Processes" },
    ],
  },
  {
    id: "class-12-boards",
    title: "Class 12 Boards Excellence Batch",
    category: "Boards",
    badge: "CBSE & State Boards",
    tagline:
      "Comprehensive Class 12 PCM/PCB coverage with derivation banks, case-study questions and pre-board evaluation.",
    faculty: "Prof. Meenakshi Iyer & Faculty",
    facultyImage: "/images/faculty-1.jpg",
    duration: "9 Months",
    lecturesCount: 280,
    liveAvailable: true,
    samplePrice: 8999,
    originalPrice: 14500,
    accentColor: "#4F46E5",
    thumbnailBg: "from-[#1E293B] to-[#334155]",
    highlights: [
      "Step-by-step board marking scheme guidance",
      "280+ recorded topic modules for fast revision",
      "Chapter-wise formula & derivation handbooks",
      "5 full-syllabus pre-board mock series",
    ],
    syllabus: [
      { module: "Physics & Chemistry", topics: "Electrostatics, Ray Optics, Electrochemistry, Aldehydes" },
      { module: "Math / Biology", topics: "Integrals, Differential Equations / Molecular Inheritance" },
    ],
  },
  {
    id: "competitive-exam-prep",
    title: "Competitive Exam Preparation (CUET & State CET)",
    category: "Competitive",
    badge: "Fast-Track Hybrid",
    tagline:
      "Speed, accuracy and domain-subject mastery for CUET, MHT-CET, KCET and state engineering/science entrances.",
    faculty: "Prof. Arvind Kulkarni",
    facultyImage: "/images/faculty-2.jpg",
    duration: "6 Months",
    lecturesCount: 195,
    liveAvailable: true,
    samplePrice: 6499,
    originalPrice: 10500,
    accentColor: "#4F46E5",
    thumbnailBg: "from-[#14213D] to-[#2B3A67]",
    highlights: [
      "Speed-math and MCQ elimination workshops",
      "General Aptitude + Domain Subject coverage",
      "15 CBT simulated mock examinations",
      "Time-management analytics per section",
    ],
    syllabus: [
      { module: "Domain Subjects", topics: "Rapid Physics, Chemistry & Quantitative Revision" },
      { module: "General Test", topics: "Logical Reasoning, Numerical Ability & Data Interpretation" },
    ],
  },
  {
    id: "foundation-courses",
    title: "Early Foundation Courses (Classes 8 & 9)",
    category: "Foundation",
    badge: "Olympiad Ready",
    tagline:
      "Spark scientific curiosity and logical thinking early with visual experiments, math puzzles and Olympiad prep.",
    faculty: "Dr. Ananya Deshmukh",
    facultyImage: "/images/faculty-3.jpg",
    duration: "10 Months",
    lecturesCount: 180,
    liveAvailable: false,
    samplePrice: 5499,
    originalPrice: 9000,
    accentColor: "#10B981",
    thumbnailBg: "from-[#16304B] to-[#244D73]",
    highlights: [
      "Interactive concept modules + recorded library",
      "Weekly reasoning & mental ability challenges",
      "Olympiad & scholarship test readiness",
      "Downloadable illustrated study booklets",
    ],
    syllabus: [
      { module: "Core Math & Logic", topics: "Number Theory, Algebraic Identities & Geometry" },
      { module: "Conceptual Science", topics: "Force, Motion, Atoms, Cell Biology & Environment" },
    ],
  },
];

export const liveClassesData: LiveClassItem[] = [
  {
    id: "live-electrostatics",
    subject: "Physics",
    topic: "Gauss's Law & Electric Flux Applications (JEE/Boards)",
    teacherName: "Prof. Meenakshi Iyer",
    teacherRole: "Senior Physics Faculty · 14+ Yrs Exp.",
    teacherImage: "/images/faculty-1.jpg",
    scheduledDate: "Today",
    scheduledTime: "5:00 PM – 6:15 PM IST",
    duration: "75 mins",
    status: "Live",
    studentsWatching: 184,
    batchName: "JEE & Class 12 Target Batch",
  },
  {
    id: "live-calculus",
    subject: "Mathematics",
    topic: "Definite Integrals & Area Under Curves — Problem Solving",
    teacherName: "Prof. Arvind Kulkarni",
    teacherRole: "Head of Mathematics · 16+ Yrs Exp.",
    teacherImage: "/images/faculty-2.jpg",
    scheduledDate: "Today",
    scheduledTime: "7:00 PM – 8:15 PM IST",
    duration: "75 mins",
    status: "Upcoming",
    studentsWatching: 0,
    batchName: "JEE Preparation Batch",
  },
  {
    id: "live-genetics",
    subject: "Biology",
    topic: "Molecular Basis of Inheritance — NCERT Diagram Marathon",
    teacherName: "Dr. Ananya Deshmukh",
    teacherRole: "NEET Biology Mentor · 10+ Yrs Exp.",
    teacherImage: "/images/faculty-3.jpg",
    scheduledDate: "Tomorrow",
    scheduledTime: "4:30 PM – 5:30 PM IST",
    duration: "60 mins",
    status: "Upcoming",
    studentsWatching: 0,
    batchName: "NEET UG Target Batch",
  },
];

export const recordedLecturesData: RecordedLectureItem[] = [
  {
    id: "lec-1",
    title: "Projectile Motion & Relative Velocity in 2D",
    chapter: "Chapter 04 · Kinematics",
    subject: "Physics",
    duration: "48:20",
    durationSeconds: 2900,
    instructor: "Prof. Meenakshi Iyer",
    freePreview: true,
    progress: 100,
    thumbnailAccent: "#4F46E5",
    summary:
      "Master trajectory equations, range maximization, and rain-umbrella relative velocity problems with step-by-step solved numericals.",
    notesFile: "Kinematics_Ch04_Annotated_Notes.pdf",
  },
  {
    id: "lec-2",
    title: "Definite Integration Properties & King's Rule",
    chapter: "Chapter 07 · Integral Calculus",
    subject: "Mathematics",
    duration: "54:10",
    durationSeconds: 3250,
    instructor: "Prof. Arvind Kulkarni",
    freePreview: true,
    progress: 65,
    thumbnailAccent: "#14213D",
    summary:
      "Learn key definite integral symmetry properties, reduction shortcuts, and previous JEE Main problems solved in under 90 seconds.",
    notesFile: "Integral_Calculus_Ch07_DPP.pdf",
  },
  {
    id: "lec-3",
    title: "Human Circulatory System & Cardiac Cycle",
    chapter: "Chapter 18 · Body Fluids",
    subject: "Biology",
    duration: "42:45",
    durationSeconds: 2565,
    instructor: "Dr. Ananya Deshmukh",
    freePreview: true,
    progress: 35,
    thumbnailAccent: "#0EA5E9",
    summary:
      "High-yield NCERT walkthrough covering double circulation, ECG waveforms, and cardiac output equations for NEET UG.",
    notesFile: "Cardiac_Cycle_NCERT_Mindmap.pdf",
  },
  {
    id: "lec-4",
    title: "Chemical Equilibrium & Le Chatelier's Principle",
    chapter: "Chapter 06 · Physical Chemistry",
    subject: "Chemistry",
    duration: "46:15",
    durationSeconds: 2775,
    instructor: "Prof. Rohan Verma",
    freePreview: false,
    progress: 10,
    thumbnailAccent: "#FFB703",
    summary:
      "Understand Kp, Kc relationships, degree of dissociation, and pressure/temperature shift rules with board and entrance examples.",
    notesFile: "Chemical_Equilibrium_Formula_Sheet.pdf",
  },
];

export const facultyData: FacultyMember[] = [
  {
    id: "fac-1",
    name: "Prof. Meenakshi Iyer",
    subject: "Physics",
    experience: "14+ Years Teaching Experience",
    qualifications: "M.Sc. Physics (Delhi University), B.Ed.",
    image: "/images/faculty-1.jpg",
    bio: "Specializes in visual mechanics and electromagnetism, helping students build intuitive problem-solving speed.",
  },
  {
    id: "fac-2",
    name: "Prof. Arvind Kulkarni",
    subject: "Mathematics",
    experience: "16+ Years Teaching Experience",
    qualifications: "M.Tech, IIT Roorkee (Illustrative Profile)",
    image: "/images/faculty-2.jpg",
    bio: "Known for structured calculus and coordinate geometry frameworks tailored for JEE Main, Advanced and Boards.",
  },
  {
    id: "fac-3",
    name: "Dr. Ananya Deshmukh",
    subject: "Biology (NEET)",
    experience: "10+ Years Teaching Experience",
    qualifications: "Ph.D. Life Sciences, M.Sc. Biotechnology",
    image: "/images/faculty-3.jpg",
    bio: "Focuses on line-by-line NCERT conceptual clarity, visual mind-maps, and high-accuracy MCQ strategies.",
  },
];

export const whyChooseUsData = [
  {
    title: "Experienced Teachers",
    description:
      "Learn from dedicated subject mentors who simplify complex concepts into clear, repeatable frameworks.",
    icon: "GraduationCap",
  },
  {
    title: "Interactive Live Learning",
    description:
      "Attend live doubt-clearing sessions with real-time chat, hand-raise requests, and interactive polls.",
    icon: "Video",
  },
  {
    title: "Unlimited Lecture Revision",
    description:
      "Revisit recorded HD lectures anytime with adjustable playback speed, bookmarks, and topic timestamps.",
    icon: "PlayCircle",
  },
  {
    title: "Structured Study Materials",
    description:
      "Download chapter-wise class notes, formula booklets, and Daily Practice Problems (DPPs) in one place.",
    icon: "BookOpenCheck",
  },
  {
    title: "Online Mock Tests",
    description:
      "Practise in a real CBT exam simulator with section navigation, question palettes, and negative marking.",
    icon: "ClipboardCheck",
  },
  {
    title: "Detailed Performance Analytics",
    description:
      "Track weekly study hours, accuracy trends, and subject-wise strengths to improve systematically.",
    icon: "BarChart3",
  },
];

export const learningJourneySteps = [
  {
    step: "01",
    title: "Discover Course",
    description: "Explore structured batches for JEE, NEET, Boards, or Foundation with transparent syllabi.",
  },
  {
    step: "02",
    title: "Enrol",
    description: "Select your target batch and get instant access to live schedules, notes, and test series.",
  },
  {
    step: "03",
    title: "Attend Classes",
    description: "Join live interactive sessions or revise flexibly with recorded HD video lectures anytime.",
  },
  {
    step: "04",
    title: "Practise Tests",
    description: "Attempt timed CBT mock exams with instant scoring and step-by-step answer explanations.",
  },
  {
    step: "05",
    title: "Track Progress",
    description: "Monitor completion, attendance, and accuracy insights on your personal student dashboard.",
  },
];

export const faqsData = [
  {
    question: "How does course enrolment work for students?",
    answer:
      "Students can browse batches on the platform, review the syllabus and schedule, register an account, and enrol online. Once enrolled in the production platform, access to live classes, recorded lectures, and tests unlocks automatically.",
  },
  {
    question: "What happens if I miss a live class?",
    answer:
      "Every live session is archived and added to your batch's Recorded Lectures library shortly after completion, along with annotated teacher PDF notes so you never miss a topic.",
  },
  {
    question: "How long do recorded lectures remain available?",
    answer:
      "Recorded lectures remain accessible throughout the full validity period of your enrolled batch, allowing unlimited revisions before unit tests and final examinations.",
  },
  {
    question: "Which payment methods will be supported in the live platform?",
    answer:
      "The production platform integrates with Razorpay to support UPI (GPay, PhonePe, Paytm), Debit/Credit Cards, Net Banking, and standard EMI options, with automated fee receipts.",
  },
  {
    question: "Can students attend classes on mobile phones and tablets?",
    answer:
      "Yes. The entire platform — including the landing page, student dashboard, live classroom, recorded video player, and online test series — is fully responsive across smartphones, tablets, laptops, and desktops.",
  },
  {
    question: "Are downloadable study materials and DPPs included?",
    answer:
      "Yes. Each chapter includes teacher class notes, Daily Practice Problems (DPPs), and formula sheets accessible from both the lecture player and the Study Materials tab in the student dashboard.",
  },
  {
    question: "What is the typical course validity period?",
    answer:
      "Course validity depends on the selected batch — typically 6 to 12 months, or until the completion of the target examination cycle (such as JEE Main/Advanced, NEET UG, or Board Exams).",
  },
];

export const studentDashboardMock = {
  student: {
    name: "Aarav Sharma",
    rollId: "EDU-2026-1048",
    batch: "JEE Preparation (Target 2027)",
    email: "aarav.sharma@student.personalpatshala.in",
    phone: "+91 98112 45890",
    city: "New Delhi",
    attendancePercent: 92,
    overallCompletion: 68,
    streakDays: 14,
  },
  enrolledCourses: [
    {
      id: "jee-preparation",
      title: "JEE Preparation (Main & Advanced)",
      batch: "Lakshya Batch · Evening",
      progress: 68,
      completedLectures: 112,
      totalLectures: 165,
      nextClass: "Today, 5:00 PM IST",
    },
    {
      id: "class-12-boards",
      title: "Class 12 Boards Physics & Math Booster",
      batch: "Boards Special Batch",
      progress: 74,
      completedLectures: 52,
      totalLectures: 70,
      nextClass: "Tomorrow, 6:00 PM IST",
    },
  ],
  weeklyActivity: [
    { day: "Mon", hours: 2.5, target: 3 },
    { day: "Tue", hours: 3.2, target: 3 },
    { day: "Wed", hours: 2.0, target: 3 },
    { day: "Thu", hours: 3.8, target: 3 },
    { day: "Fri", hours: 3.1, target: 3 },
    { day: "Sat", hours: 4.5, target: 4 },
    { day: "Sun", hours: 3.6, target: 4 },
  ],
  subjectPerformance: [
    { subject: "Physics", score: 84, accuracy: 86 },
    { subject: "Chemistry", score: 78, accuracy: 80 },
    { subject: "Mathematics", score: 88, accuracy: 89 },
  ],
  recentTests: [
    {
      id: "t-1",
      name: "Part Test 04 — Electrostatics & Current",
      date: "04 Dec 2026",
      score: "82 / 100",
      accuracy: "86%",
      rank: "14 / 184 (Demo Cohort)",
    },
    {
      id: "t-2",
      name: "Calculus Weekly Speed Drill #09",
      date: "29 Nov 2026",
      score: "88 / 100",
      accuracy: "91%",
      rank: "9 / 184 (Demo Cohort)",
    },
    {
      id: "t-3",
      name: "Physical Chemistry Full Module Quiz",
      date: "22 Nov 2026",
      score: "76 / 100",
      accuracy: "79%",
      rank: "23 / 184 (Demo Cohort)",
    },
  ],
  studyMaterials: [
    {
      id: "m-1",
      title: "Gauss's Law & Electric Field — Class Notes",
      subject: "Physics",
      type: "PDF Notes",
      size: "2.4 MB",
      updated: "Today",
    },
    {
      id: "m-2",
      title: "Definite Integrals — 40 Solved JEE Problems (DPP)",
      subject: "Mathematics",
      type: "DPP Sheet",
      size: "1.8 MB",
      updated: "Yesterday",
    },
    {
      id: "m-3",
      title: "Chemical Equilibrium Quick Formula Handbook",
      subject: "Chemistry",
      type: "Formula Sheet",
      size: "1.1 MB",
      updated: "3 days ago",
    },
    {
      id: "m-4",
      title: "Kinematics & Laws of Motion Question Bank",
      subject: "Physics",
      type: "Practice Bank",
      size: "3.2 MB",
      updated: "Last week",
    },
  ],
  notifications: [
    {
      id: "n-1",
      title: "Live Physics Class starts at 5:00 PM IST",
      time: "20 mins ago",
      unread: true,
      category: "Live Class",
    },
    {
      id: "n-2",
      title: "Part Test 04 Result & Detailed Analysis Published",
      time: "Yesterday",
      unread: true,
      category: "Test Series",
    },
    {
      id: "n-3",
      title: "New DPP Sheet uploaded for Definite Integrals",
      time: "2 days ago",
      unread: false,
      category: "Study Material",
    },
  ],
};

export const demoExamQuestions: ExamQuestion[] = [
  {
    id: 1,
    subject: "Physics",
    topic: "Kinematics · Projectile Motion",
    question:
      "A ball is projected from ground with speed 20 m/s at an angle of 30° above the horizontal. Taking g = 10 m/s², what is the maximum height reached by the ball?",
    options: ["5 m", "10 m", "15 m", "20 m"],
    correctIndex: 0,
    explanation:
      "Maximum height H = (u² sin²θ) / (2g) = (20² × (1/2)²) / (2 × 10) = (400 × 0.25) / 20 = 100 / 20 = 5 m.",
    marks: 4,
    negativeMarks: 1,
  },
  {
    id: 2,
    subject: "Physics",
    topic: "Electrostatics · Gauss's Law",
    question:
      "A point charge q is placed at the centre of a cube of side a. What is the total electric flux passing through any one face of the cube?",
    options: ["q / ε₀", "q / (4ε₀)", "q / (6ε₀)", "q / (8ε₀)"],
    correctIndex: 2,
    explanation:
      "By Gauss's law, total flux through all 6 symmetrical faces is q/ε₀. Therefore, flux through one face is q/(6ε₀).",
    marks: 4,
    negativeMarks: 1,
  },
  {
    id: 3,
    subject: "Chemistry",
    topic: "Chemical Equilibrium",
    question:
      "For an endothermic equilibrium reaction N₂O₄(g) ⇌ 2NO₂(g), increasing the temperature at constant pressure will:",
    options: [
      "Shift equilibrium towards N₂O₄",
      "Shift equilibrium towards NO₂",
      "Leave the equilibrium constant Kc unchanged",
      "Stop the forward reaction completely",
    ],
    correctIndex: 1,
    explanation:
      "According to Le Chatelier's principle, raising temperature favours the endothermic direction, shifting equilibrium forward towards NO₂.",
    marks: 4,
    negativeMarks: 1,
  },
  {
    id: 4,
    subject: "Mathematics",
    topic: "Calculus · Definite Integrals",
    question:
      "What is the value of the definite integral ∫₀^(π/2) [sin(x) / (sin(x) + cos(x))] dx?",
    options: ["π / 2", "π / 4", "π / 6", "1"],
    correctIndex: 1,
    explanation:
      "Using King's property ∫₀ᵃ f(x)dx = ∫₀ᵃ f(a-x)dx, adding I + I gives 2I = ∫₀^(π/2) 1 dx = π/2, hence I = π/4.",
    marks: 4,
    negativeMarks: 1,
  },
  {
    id: 5,
    subject: "Mathematics",
    topic: "Algebra · Quadratic Equations",
    question:
      "If α and β are the roots of x² - 5x + 6 = 0, what is the value of α² + β²?",
    options: ["11", "13", "19", "25"],
    correctIndex: 1,
    explanation:
      "Sum of roots α + β = 5 and product αβ = 6. Thus α² + β² = (α + β)² - 2αβ = 25 - 12 = 13.",
    marks: 4,
    negativeMarks: 1,
  },
];

export const adminMockData = {
  revenueSeries: [
    { month: "Jul", revenue: 145000, students: 42 },
    { month: "Aug", revenue: 198000, students: 58 },
    { month: "Sep", revenue: 242000, students: 71 },
    { month: "Oct", revenue: 289000, students: 84 },
    { month: "Nov", revenue: 334000, students: 96 },
    { month: "Dec", revenue: 382000, students: 112 },
  ],
  batches: [
    {
      id: "B-101",
      name: "JEE Lakshya 2027",
      course: "JEE Preparation",
      students: 48,
      faculty: "Prof. Arvind Kulkarni",
      timing: "Mon–Sat · 5:00 PM",
      status: "Active",
    },
    {
      id: "B-102",
      name: "NEET Sankalp 2027",
      course: "NEET Preparation",
      students: 36,
      faculty: "Dr. Ananya Deshmukh",
      timing: "Mon–Sat · 4:30 PM",
      status: "Active",
    },
    {
      id: "B-103",
      name: "Class 12 Boards Mastery",
      course: "Class 12 Boards",
      students: 28,
      faculty: "Prof. Meenakshi Iyer",
      timing: "Tue/Thu/Sat · 6:30 PM",
      status: "Active",
    },
  ],
  students: [
    {
      id: "EDU-1048",
      name: "Aarav Sharma",
      batch: "JEE Lakshya 2027",
      attendance: "92%",
      feeStatus: "Paid",
      joined: "12 Aug 2026",
    },
    {
      id: "EDU-1052",
      name: "Priya Nair",
      batch: "NEET Sankalp 2027",
      attendance: "95%",
      feeStatus: "Paid",
      joined: "19 Aug 2026",
    },
    {
      id: "EDU-1064",
      name: "Rohan Malhotra",
      batch: "Class 12 Boards Mastery",
      attendance: "86%",
      feeStatus: "Installment Due",
      joined: "04 Sep 2026",
    },
    {
      id: "EDU-1071",
      name: "Sneha Gupta",
      batch: "JEE Lakshya 2027",
      attendance: "90%",
      feeStatus: "Paid",
      joined: "15 Sep 2026",
    },
    {
      id: "EDU-1089",
      name: "Kabir Verma",
      batch: "NEET Sankalp 2027",
      attendance: "88%",
      feeStatus: "Paid",
      joined: "02 Oct 2026",
    },
  ],
  payments: [
    {
      txnId: "RZP_DEMO_99421",
      student: "Sneha Gupta",
      course: "JEE Preparation",
      amount: 14999,
      method: "UPI (GPay)",
      date: "06 Dec 2026",
      status: "Captured",
    },
    {
      txnId: "RZP_DEMO_99388",
      student: "Priya Nair",
      course: "NEET Preparation",
      amount: 13999,
      method: "Credit Card",
      date: "04 Dec 2026",
      status: "Captured",
    },
    {
      txnId: "RZP_DEMO_99310",
      student: "Rohan Malhotra",
      course: "Class 12 Boards (Inst. 1)",
      amount: 4500,
      method: "Net Banking",
      date: "01 Dec 2026",
      status: "Captured",
    },
    {
      txnId: "RZP_DEMO_99245",
      student: "Kabir Verma",
      course: "NEET Preparation",
      amount: 13999,
      method: "UPI (PhonePe)",
      date: "27 Nov 2026",
      status: "Captured",
    },
  ],
};
