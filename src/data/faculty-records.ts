export interface PaperContribution {
  type: 'Journal' | 'Conference' | 'Journal (Q1)' | 'Journal (Q2)'
  title: string
  publisher?: string
  link?: string
  month?: string
  year?: string
  isbn?: string
  vol?: string
  issue?: string
}

export interface PatentContribution {
  title: string
  appNo: string
  date: string
  link?: string
  status?: string
}

export interface FdpContribution {
  title: string
  duration: string
  type?: string
}

export interface CertificateContribution {
  title: string
  issuedBy?: string
  year?: string
}

export interface FacultyRecord {
  id: string
  name: string
  designation: string
  teachingExp: string
  email: string
  image: string
  roleTag: 'faculty' | 'admin' | 'hod'
  isDualRole?: boolean
  studentUsn?: string
  journals: PaperContribution[]
  conferences: PaperContribution[]
  patents: PatentContribution[]
  fdps: FdpContribution[]
  certificates: CertificateContribution[]
}

export const facultyRecords: FacultyRecord[] = [
  {
    id: "fac_girish",
    name: "Dr. Girish Kumar D",
    designation: "Professor & HOD",
    teachingExp: "18 Years",
    email: "girishkumar@bitm.edu.in",
    image: "/faculty/girish-kumar.jpg",
    roleTag: "admin",
    journals: [
      {
        type: "Journal",
        title: "Systematic Analysis of Artificial Intelligence-Driven Trust-based Authentication Schemes for Wireless Sensor Networks",
        publisher: "ITM Web of Conferences",
        vol: "79",
        month: "October 2025",
        isbn: "2271-2097",
        link: "https://www.itm-conferences.org/articles/itmconf/abs/2025/10/itmconf_keis2025_01015/itmconf_keis2025_01015.html"
      },
      {
        type: "Journal",
        title: "ADVANCING AGRO-CULTURE THROUGH DIGITAL INNOVATION: A SMART PLATFORM FOR SUSTAINABLE AGRICULTURAL PRACTICES",
        publisher: "BITM Academic Journal",
        month: "June 2025"
      }
    ],
    conferences: [
      {
        type: "Conference",
        title: "Road Senior Perception for Self-Driving Vehicles",
        publisher: "IEEE",
        month: "October 2024",
        isbn: "979-8-3503-8386-7",
        link: "https://ieeexplore.ieee.org/abstract/document/10690668"
      },
      {
        type: "Conference",
        title: "Optimizing AI-Driven Chess Bots: Strategies for Balancing Performance, Accuracy, and Computational Efficiency",
        publisher: "IEEE",
        month: "April 2025",
        isbn: "979-8-3315-3366-3",
        link: "https://ieeexplore.ieee.org/abstract/document/11035271"
      }
    ],
    patents: [
      {
        title: "NON-DESTRUCTIVE APPARATUS FOR AUTOMATED EGG QUALITY, FRESHNESS AND AUTHENTICITY ASSESSMENT USING MULTI-SPECTRAL IMAGING & AI",
        appNo: "202541127928",
        date: "20/02/2026",
        status: "Published",
        link: "https://iprsearch.ipindia.gov.in/PublicSearch?aspxerrorpath=/PatentSearch/PatentSearch/ViewApplicationStatus"
      },
      {
        title: "MULTI AGENT ARTIFICIAL INTELLIGENCE SYSTEM FOR AUTONOMOUS DETECTION AND MITIGATION OF ADVERSARIAL ATTACKS IN DISTRIBUTED NETWORKS",
        appNo: "202541123873",
        date: "13/02/2026",
        status: "Published",
        link: "https://iprsearch.ipindia.gov.in/PublicSearch?aspxerrorpath=/PatentSearch/PatentSearch/ViewApplicationStatus"
      },
      {
        title: "Hybrid Framework for Real-Time Hallucination Detection in Large Language Models via Fact-Checking and Adaptive Retrieval",
        appNo: "202541098619",
        date: "12/12/2025",
        status: "Published",
        link: "https://iprsearch.ipindia.gov.in/PublicSearch?aspxerrorpath=/PatentSearch/PatentSearch/ViewApplicationStatus"
      },
      {
        title: "BLOCK CHAIN FOR ENSURING CORRECTNESS OF DATA STORED IN UNTRUSTED CLOUD STORAGE",
        appNo: "202241038775",
        date: "18/07/2024",
        status: "Granted",
        link: "https://iprsearch.ipindia.gov.in/PublicSearch?aspxerrorpath=/PatentSearch/PatentSearch/ViewApplicationStatus"
      },
      {
        title: "AI-Driven Person Saree Recommendation and Inventory Management System",
        appNo: "202541018533",
        date: "21/03/2025",
        status: "Published",
        link: "https://iprsearch.ipindia.gov.in/PublicSearch?aspxerrorpath=/PatentSearch/PatentSearch/ViewApplicationStatus"
      },
      {
        title: "AI-Driven Intruder Detection with Thermal Imaging for Real-Time Monitoring",
        appNo: "202441084090",
        date: "15/11/2024",
        status: "Published",
        link: "https://iprsearch.ipindia.gov.in/PublicSearch?aspxerrorpath=/PatentSearch/PatentSearch/ViewApplicationStatus"
      },
      {
        title: "Analysis and Identification of Human Emotion Through Image Processing",
        appNo: "202441045935",
        date: "21/06/2024",
        status: "Published",
        link: "https://iprsearch.ipindia.gov.in/PublicSearch?aspxerrorpath=/PatentSearch/PatentSearch/ViewApplicationStatus"
      }
    ],
    fdps: [
      { title: "AWS Cloud Practitioner Global Certification", duration: "11th July 2025" },
      { title: "IOT Tools for Smart Applications (Workshop Organizer)", duration: "20th to 25th Jan 2025" },
      { title: "Re-Skilling: Problem Solving (Workshop Organizer)", duration: "19th to 24th Feb 2024" }
    ],
    certificates: [
      { title: "AWS Certified Cloud Practitioner", issuedBy: "Amazon Web Services (AWS)", year: "2025" }
    ]
  },
  {
    id: "fac_hayath",
    name: "Dr. Hayath Ali",
    designation: "Associate Professor",
    teachingExp: "16 Years",
    email: "dr.hayathali@bitm.edu.in",
    image: "/faculty/hayath-ali.jpg",
    roleTag: "faculty",
    journals: [
      {
        type: "Journal",
        title: "CULTURAL MEMORY, TECHNOLOGY, AND IDENTITY FORMATION RECONSTRUCTING HERITAGE NARRATIVES IN THE ERA OF GLOBAL DIGITAL SOCIETIES",
        publisher: "Science & Culture Journal",
        vol: "12",
        issue: "4",
        month: "March 2026",
        isbn: "5756-5765",
        link: "https://sci-cult.net/index.php/cult/article/view/4866/2848"
      }
    ],
    conferences: [
      {
        type: "Conference",
        title: "IOT-Based Crop Disease Detection and Management System Using Machine Learning Algorithms",
        publisher: "IEEE",
        month: "April 2024",
        isbn: "979-8-3503-7691-3",
        link: "https://ieeexplore.ieee.org/abstract/document/10561056"
      },
      {
        type: "Conference",
        title: "Fraud Detection in E-Commerce Transactions: A Machine Learning Perspective",
        publisher: "IEEE",
        month: "May 2024",
        isbn: "979-8-3503-8944-9",
        link: "https://ieeexplore.ieee.org/abstract/document/10601813"
      }
    ],
    patents: [
      {
        title: "Blockchain Technology in Marketing: Opportunities and Challenges",
        appNo: "202441057257",
        date: "02/08/2024",
        status: "Published",
        link: "https://iprsearch.ipindia.gov.in/PublicSearch?aspxerrorpath=/PatentSearch/PatentSearch/ViewApplicationStatus"
      }
    ],
    fdps: [
      { title: "Oracle Certified Foundations Associate Global Certification", duration: "31st Oct 2025" },
      { title: "Wireless Ad Hoc and Sensor Networks (NPTEL 8 Weeks)", duration: "Jan-Mar 2026" },
      { title: "Programming in Java (NPTEL 12 Weeks)", duration: "Jul-Oct 2024" },
      { title: "Exploring Data Science with Python Tools (Workshop Organizer)", duration: "25th to 30th Aug 2025" }
    ],
    certificates: [
      { title: "Oracle Certified Foundations Associate", issuedBy: "Oracle Corporation", year: "2025" },
      { title: "NPTEL Online Certification - Wireless Ad Hoc and Sensor Networks", issuedBy: "NPTEL SWAYAM", year: "2026" },
      { title: "NPTEL Online Certification - Programming in Java", issuedBy: "NPTEL SWAYAM", year: "2024" }
    ]
  },
  {
    id: "fac_sharvani",
    name: "Mrs. Sharvani V",
    designation: "Asst Professor",
    teachingExp: "11 Years",
    email: "sharvani@bitm.edu.in",
    image: "/faculty/sharvani.jpg",
    roleTag: "faculty",
    journals: [
      {
        type: "Journal (Q1)",
        title: "Explainable machine learning for predicting the mechanical strength of eco-friendly geopolymer concrete",
        publisher: "Frontiers of Structural and Civil Engineering (Springer)",
        vol: "20",
        month: "March 2026",
        link: "https://doi.org/10.1007/s11709-026-1274-z"
      }
    ],
    conferences: [],
    patents: [],
    fdps: [
      { title: "Machine Learning Foundation Proctored Certification", duration: "25th Sep 2025" },
      { title: "Introduction to Quantum Computing (NPTEL 4 Weeks)", duration: "Jan-Feb 2026" },
      { title: "Python for Data Science (NPTEL 4 Weeks)", duration: "Jul-Aug 2024" },
      { title: "Software Project Management (Workshop Organizer)", duration: "27th to 31st Oct 2025" }
    ],
    certificates: [
      { title: "Machine Learning Foundation Certification", issuedBy: "Proctored Assessment", year: "2025" },
      { title: "NPTEL Certification - Introduction to Quantum Computing", issuedBy: "NPTEL SWAYAM", year: "2026" },
      { title: "NPTEL Certification - Python for Data Science", issuedBy: "NPTEL SWAYAM", year: "2024" }
    ]
  },
  {
    id: "fac_subhashree",
    name: "Mrs. Subhashree D C",
    designation: "Asst Professor",
    teachingExp: "3 Years",
    email: "subhashree@bitm.edu.in",
    image: "/faculty/subhashree.jpg",
    roleTag: "faculty",
    journals: [
      {
        type: "Journal (Q2)",
        title: "AI-IoT-Enabled Crop Monitoring Through Crop Stage and Leaf Disease Identification Using PECFIS and DGBESCNN",
        publisher: "JOWUA",
        vol: "17",
        issue: "1",
        month: "March 2026",
        isbn: "2093-5382",
        link: "https://jowua.com/article/2026.I1.015/72849/"
      },
      {
        type: "Journal (Q2)",
        title: "Comment on “deep learning in neuroimaging for neurodegenerative diseases: State-of-the-art, challenges, and opportunities”",
        publisher: "Journal of the Neurological Sciences (Elsevier)",
        vol: "488",
        month: "May 2026",
        isbn: "0022-510X",
        link: "https://doi.org/10.1016/j.jns.2026.126003"
      },
      {
        type: "Journal",
        title: "SIGN LANGUAGE RECOGNITION USING CNN AND STORAGE OPTIMIZATION ALGORITHM",
        publisher: "Journal of Advanced Engineering Science",
        vol: "56",
        issue: "1",
        month: "April 2024",
        isbn: "2096-3246",
        link: "https://advancedengineeringscience.com/article/2024/304.html"
      }
    ],
    conferences: [
      {
        type: "Conference",
        title: "RGCNN: PRECISE FAKE NEWS DETECTION ON SOCIAL MEDIA USING RANDOM GROUP COUPLED NEURAL NETWORKS",
        publisher: "IEEE",
        month: "October 2024",
        isbn: "979-8-3315-4036-4",
        link: "https://ieeexplore.ieee.org/abstract/document/10763003"
      }
    ],
    patents: [],
    fdps: [
      { title: "Edge Computing (NPTEL 8 Weeks)", duration: "Jan-Mar 2026" },
      { title: "Big Data Computing (NPTEL 8 Weeks)", duration: "Aug-Oct 2024" },
      { title: "Exploring Data Science with Python Tools (Workshop Organizer)", duration: "25th to 30th Aug 2025" }
    ],
    certificates: [
      { title: "NPTEL Certification - Edge Computing", issuedBy: "NPTEL SWAYAM", year: "2026" },
      { title: "NPTEL Certification - Big Data Computing", issuedBy: "NPTEL SWAYAM", year: "2024" }
    ]
  },
  {
    id: "fac_jennifer",
    name: "Mrs. Jennifer Mary S",
    designation: "Asst Professor",
    teachingExp: "8 Years",
    email: "jennifermary@bitm.edu.in",
    image: "/faculty/jennifer-mary.jpg",
    roleTag: "faculty",
    journals: [],
    conferences: [],
    patents: [],
    fdps: [
      { title: "Machine Learning Foundation Proctored Certification", duration: "25th Sep 2025" },
      { title: "Python for Data Science (NPTEL 4 Weeks)", duration: "Jan-Feb 2025" },
      { title: "Exploring Data Science with Python Tools (Workshop Organizer)", duration: "25th to 30th Aug 2025" }
    ],
    certificates: [
      { title: "Machine Learning Foundation Certification", issuedBy: "Proctored Assessment", year: "2025" },
      { title: "NPTEL Certification - Python for Data Science", issuedBy: "NPTEL SWAYAM", year: "2025" }
    ]
  },
  {
    id: "fac_prakash",
    name: "Mr. Prakash Sarangamath",
    designation: "Asst Professor",
    teachingExp: "12 Years",
    email: "prakash@bitm.edu.in",
    image: "/faculty/prakash.jpg",
    roleTag: "faculty",
    journals: [
      {
        type: "Journal",
        title: "Monitoring and Mitigating Mode Collapse in GANs using KL Divergence and Jensen-Shannon Divergence-based Diversity Metrics",
        publisher: "BITM Academic Journal",
        month: "June 2025"
      }
    ],
    conferences: [],
    patents: [],
    fdps: [
      { title: "IOT Tools for Smart Applications (Workshop Organizer)", duration: "20th to 25th Jan 2025" }
    ],
    certificates: []
  },
  {
    id: "fac_harshitha",
    name: "Ms. MM Harshitha",
    designation: "Asst Professor",
    teachingExp: "3 Years",
    email: "harshitha@bitm.edu.in",
    image: "/faculty/mm-harshitha.jpg",
    roleTag: "faculty",
    journals: [],
    conferences: [],
    patents: [],
    fdps: [
      { title: "Machine Learning Foundation Proctored Certification", duration: "25th Sep 2025" },
      { title: "Python for Data Science (NPTEL 4 Weeks)", duration: "Jan-Feb 2026" }
    ],
    certificates: [
      { title: "Machine Learning Foundation Certification", issuedBy: "Proctored Assessment", year: "2025" },
      { title: "NPTEL Certification - Python for Data Science", issuedBy: "NPTEL SWAYAM", year: "2026" }
    ]
  },
  {
    id: "fac_sreelakshmi",
    name: "Ms. Sreelakshmi Joshi",
    designation: "Asst Professor",
    teachingExp: "1 Year",
    email: "sreelakshmi.j@bitm.edu.in",
    image: "/faculty/sreelakshmi.jpg",
    roleTag: "faculty",
    journals: [],
    conferences: [],
    patents: [],
    fdps: [
      { title: "Software Testing (NPTEL 4 Weeks)", duration: "Feb-Mar 2026" }
    ],
    certificates: [
      { title: "NPTEL Certification - Software Testing", issuedBy: "NPTEL SWAYAM", year: "2026" }
    ]
  },
  {
    id: "fac_nida",
    name: "Ms. Nida Fatima K",
    designation: "Asst Professor",
    teachingExp: "1 Year",
    email: "nidafatima@bitm.edu.in",
    image: "/faculty/nida-fatima.jpg",
    roleTag: "faculty",
    isDualRole: true,
    studentUsn: "3BR23MC025",
    journals: [],
    conferences: [],
    patents: [],
    fdps: [],
    certificates: []
  },
  {
    id: "fac_pradhyumn",
    name: "Mr. Pradhyumn SG",
    designation: "Asst Professor & System Admin",
    teachingExp: "1 Year",
    email: "pradhyumn@bitm.edu.in",
    image: "/faculty/pradhyumn.jpg",
    roleTag: "admin",
    isDualRole: true,
    studentUsn: "3BR23MC034",
    journals: [],
    conferences: [],
    patents: [
      {
        title: "Hybrid Framework for Real-Time Hallucination Detection in Large Language Models via Fact-Checking and Adaptive Retrieval",
        appNo: "202541098619",
        date: "12/12/2025",
        status: "Published",
        link: "https://iprsearch.ipindia.gov.in/PublicSearch?aspxerrorpath=/PatentSearch/PatentSearch/ViewApplicationStatus"
      }
    ],
    fdps: [
      { title: "Modern Project Development & Technical Writing using AI Tools (Workshop Coordinator)", duration: "27th to 31st Oct 2025" },
      { title: "Project Development & Research Writing using AI (Workshop Coordinator)", duration: "15th to 20th Dec 2025" },
      { title: "Full Stack Web Application Development with Next.js & Supabase", duration: "Jan 2025" }
    ],
    certificates: [
      { title: "Introduction to Model Context Protocol", issuedBy: "Anthropic (Skilljar)", year: "2026" },
      { title: "BITM Graduate Alumni & Faculty Appointment Certification", issuedBy: "BITM Campus Placement", year: "2025" }
    ]
  }
]
