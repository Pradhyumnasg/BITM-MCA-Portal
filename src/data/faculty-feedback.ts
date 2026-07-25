export interface FeedbackEntry {
  slNo: number
  subjectCode: string
  subjectName: string
  faculty: string
  scores?: number[]
  gpa: number
}

export interface SectionFeedback {
  section: 'Section A' | 'Section B' | 'All Sections'
  entries: FeedbackEntry[]
}

export interface SemesterFeedback {
  semester: string // 'Semester 1', 'Semester 2', 'Semester 3', 'Semester 4'
  term: string // e.g. 'Odd Term 2023', 'Even Term 2024'
  sections: SectionFeedback[]
}

export interface BatchFeedback {
  batch: '2023-2025' | '2024-2026' | '2025-2027'
  semesters: SemesterFeedback[]
}

export const subjectNameMap: Record<string, string> = {
  // 2023 Scheme (23MCAxx)
  '23MCA11': 'Mathematical Foundations of Computer Applications',
  '23MCA12': 'UNIX Programming & Shell Scripting',
  '23MCA13': 'Web Technologies',
  '23MCA14': 'Computer Organization & Architecture',
  '23MCA15': 'Data Structures & Algorithms',
  '23MCAL16': 'Web Technologies Laboratory',
  '23MCA17': 'Software Engineering',
  '23MCA18': 'Research Methodology & IPR',
  '23MCA110 - BC': 'Mathematics Bridge Course',
  '23MCA110-BC': 'Mathematics Bridge Course',
  '23MCA21': 'Data Analytics using Python',
  '23MCA22': 'Object Oriented Programming using Java',
  '23MCA23': 'Database Management Systems',
  '23MCA24': 'Operating Systems & Linux',
  '23MCAL27': 'Java Programming Laboratory',
  '23MCAL28': 'Database Management Systems Laboratory',
  '23MCA29': 'Agile Software Development',
  '23MCA31': 'Machine Learning & Artificial Intelligence',
  '23MCA32': 'Data Mining & Data Analytics',
  '23MCA333': 'Cloud Computing & DevOps',
  '23MCA342': 'Mobile Application Development',
  '23MCAP35': 'Mini Project Work',
  '23MCAL36': 'Machine Learning Laboratory',
  '23MCAL37': 'Data Analytics Laboratory',
  '23MCAMP38': 'Major Project Seminar',
  '23MCA411': 'Deep Learning & Neural Networks',
  '23MCA413': 'Agentic AI & Large Language Models',
  '23MCA421': 'Full Stack Web Development',
  '23MCA422': 'Advanced Cyber Security',
  '23MCAS43': 'Technical Seminar',
  '23MCAP44': 'Industry Internship & Major Project',

  // 2024 Scheme (MMCxxx / MCxxx)
  'MMC101': 'Problem Solving using C',
  'MMC102': 'Discrete Mathematics, Graph Theory, Probability and Statistics',
  'MMC103': 'Database Management Systems',
  'MMC104': 'Operating System',
  'MMC105': 'Web Technologies',
  'MMCL106': 'DBMS and Web Technologies Laboratory',
  'MRMI107': 'Research Methodology and IPR',
  'MMAT108': 'Mathematics Bridge Course',
  'MMC201': 'Data Analytics using Python',
  'MMC202': 'Object Oriented Programming using JAVA',
  'MMC203': 'Data Structure and Algorithms',
  'MMC204': 'Software Engineering',
  'MMC205': 'Web Application Development',
  'MMCL206': 'Object Oriented Programming using JAVA Laboratory',
  'MMCL207': 'Data Structure and Algorithms Laboratory',
  'MAEC258': 'Ability Enhancement Course with Seminar',
  'MMCA311A': 'Machine Learning',
  'MMCA311C': 'Deep Learning',
  'MMCA311D': 'Computer Vision',
  'MMCB311A': 'Data Mining & Warehousing',
  'MMCB311C': 'Social Media Analytics',
  'MMCB311D': 'Statistical Analysis Using R',
  'MPRJ384': 'Project Work (25-30 hours per week)',
  'MMC4112': 'Data Engineering',
  'MMC4113': 'Agentic AI',
  'MMC452': 'Technical Seminar',
  'MINT483': 'Research / Industry / Startup Internship'
}

export const facultyFeedbackData: BatchFeedback[] = [
  {
    batch: '2023-2025',
    semesters: [
      {
        semester: 'Semester 1',
        term: 'Odd Term 2023',
        sections: [
          {
            section: 'Section A',
            entries: [
              { slNo: 1, subjectCode: '23MCA11', subjectName: 'Mathematical Foundations of Computer Applications', faculty: 'Karuna Prasad M', gpa: 9.71 },
              { slNo: 2, subjectCode: '23MCA12', subjectName: 'UNIX Programming & Shell Scripting', faculty: 'Sharvani Channappa', gpa: 9.58 },
              { slNo: 3, subjectCode: '23MCA13', subjectName: 'Web Technologies', faculty: 'SDN Hayath Ali', gpa: 9.82 },
              { slNo: 4, subjectCode: '23MCA14', subjectName: 'Computer Organization & Architecture', faculty: 'Sharvani Channappa', gpa: 9.59 },
              { slNo: 5, subjectCode: '23MCA17', subjectName: 'Software Engineering', faculty: 'Subhashree D. C.', gpa: 9.43 },
              { slNo: 6, subjectCode: '23MCAL16', subjectName: 'Web Technologies Laboratory', faculty: 'SDN Hayath Ali', gpa: 9.82 },
              { slNo: 7, subjectCode: '23MCA18', subjectName: 'Research Methodology & IPR', faculty: 'DR. GIRISH KUMAR D', gpa: 9.86 },
              { slNo: 8, subjectCode: '23MCA110 - BC', subjectName: 'Mathematics Bridge Course', faculty: 'Nandini G', gpa: 8.60 },
              { slNo: 9, subjectCode: '23MCA110 - BC', subjectName: 'Mathematics Bridge Course', faculty: 'Nandini G', gpa: 8.67 },
              { slNo: 10, subjectCode: '23MCA15', subjectName: 'Data Structures & Algorithms', faculty: 'Subhashree D. C.', gpa: 9.29 },
            ]
          }
        ]
      },
      {
        semester: 'Semester 2',
        term: 'Even Term 2024',
        sections: [
          {
            section: 'Section A',
            entries: [
              { slNo: 1, subjectCode: '23MCA22', subjectName: 'Object Oriented Programming using Java', faculty: 'SDN Hayath Ali', gpa: 9.78 },
              { slNo: 2, subjectCode: '23MCA23', subjectName: 'Database Management Systems', faculty: 'SDN Hayath Ali', gpa: 9.77 },
              { slNo: 3, subjectCode: '23MCA24', subjectName: 'Operating Systems & Linux', faculty: 'DR. GIRISH KUMAR D', gpa: 9.86 },
              { slNo: 4, subjectCode: '23MCA24', subjectName: 'Operating Systems & Linux', faculty: 'Subhashree D. C.', gpa: 9.69 },
              { slNo: 5, subjectCode: '23MCA29', subjectName: 'Agile Software Development', faculty: 'Subhashree D. C.', gpa: 9.73 },
              { slNo: 6, subjectCode: '23MCAL28', subjectName: 'Database Management Systems Laboratory', faculty: 'SDN Hayath Ali', gpa: 9.85 },
              { slNo: 7, subjectCode: '23MCAL27', subjectName: 'Java Programming Laboratory', faculty: 'Sharvani Channappa', gpa: 9.86 },
              { slNo: 8, subjectCode: '23MCAL28', subjectName: 'Database Management Systems Laboratory', faculty: 'Jennifer S', gpa: 9.86 },
              { slNo: 9, subjectCode: '23MCA21', subjectName: 'Data Analytics using Python', faculty: 'Sharvani Channappa', gpa: 9.73 },
              { slNo: 10, subjectCode: '23MCAL27', subjectName: 'Java Programming Laboratory', faculty: 'Subhashree D. C.', gpa: 9.82 },
            ]
          }
        ]
      },
      {
        semester: 'Semester 3',
        term: 'Odd Term 2024',
        sections: [
          {
            section: 'Section A',
            entries: [
              { slNo: 1, subjectCode: '23MCA31', subjectName: 'Machine Learning & Artificial Intelligence', faculty: 'DR. GIRISH KUMAR D', gpa: 9.67 },
              { slNo: 2, subjectCode: '23MCA32', subjectName: 'Data Mining & Data Analytics', faculty: 'Sharvani Channappa', gpa: 9.78 },
              { slNo: 3, subjectCode: '23MCA333', subjectName: 'Cloud Computing & DevOps', faculty: 'Jennifer S', gpa: 9.80 },
              { slNo: 4, subjectCode: '23MCA342', subjectName: 'Mobile Application Development', faculty: 'Prakash O S', gpa: 9.78 },
              { slNo: 5, subjectCode: '23MCAP35', subjectName: 'Mini Project Work', faculty: 'SDN Hayath Ali', gpa: 9.83 },
              { slNo: 6, subjectCode: '23MCAL36', subjectName: 'Machine Learning Laboratory', faculty: 'Sharvani Channappa', gpa: 9.54 },
              { slNo: 7, subjectCode: '23MCAL36', subjectName: 'Machine Learning Laboratory', faculty: 'Prakash O S', gpa: 9.48 },
              { slNo: 8, subjectCode: '23MCAL37', subjectName: 'Data Analytics Laboratory', faculty: 'Subhashree D. C.', gpa: 9.67 },
              { slNo: 9, subjectCode: '23MCAL37', subjectName: 'Data Analytics Laboratory', faculty: 'MM Harshitha', gpa: 9.81 },
              { slNo: 10, subjectCode: '23MCAMP38', subjectName: 'Major Project Seminar', faculty: 'Jennifer S', gpa: 9.81 },
            ]
          }
        ]
      },
      {
        semester: 'Semester 4',
        term: 'Even Term 2025',
        sections: [
          {
            section: 'Section A',
            entries: [
              { slNo: 1, subjectCode: '23MCA411', subjectName: 'Deep Learning & Neural Networks', faculty: 'SDN Hayath Ali', gpa: 9.48 },
              { slNo: 2, subjectCode: '23MCA413', subjectName: 'Agentic AI & Large Language Models', faculty: 'DR. GIRISH KUMAR D', gpa: 9.93 },
              { slNo: 3, subjectCode: '23MCA421', subjectName: 'Full Stack Web Development', faculty: 'Jennifer S', gpa: 9.97 },
              { slNo: 4, subjectCode: '23MCA422', subjectName: 'Advanced Cyber Security', faculty: 'Prakash O S', gpa: 9.76 },
              { slNo: 5, subjectCode: '23MCAS43', subjectName: 'Technical Seminar', faculty: 'Sharvani Channappa', gpa: 9.94 },
              { slNo: 6, subjectCode: '23MCAP44', subjectName: 'Industry Internship & Major Project', faculty: 'Subhashree D. C.', gpa: 9.84 },
            ]
          }
        ]
      }
    ]
  },
  {
    batch: '2024-2026',
    semesters: [
      {
        semester: 'Semester 1',
        term: 'Odd Term 2024',
        sections: [
          {
            section: 'Section A',
            entries: [
              { slNo: 1, subjectCode: 'MMC101', subjectName: 'Problem Solving using C', faculty: 'DR. GIRISH KUMAR D', gpa: 9.94 },
              { slNo: 2, subjectCode: 'MMC101', subjectName: 'Problem Solving using C', faculty: 'Subhashree D. C.', gpa: 9.49 },
              { slNo: 3, subjectCode: 'MMC102', subjectName: 'Discrete Mathematics, Graph Theory, Probability and Statistics', faculty: 'Mr. Veeresh S M', gpa: 9.62 },
              { slNo: 4, subjectCode: 'MMC103', subjectName: 'Database Management Systems', faculty: 'Sharvani Channappa', gpa: 9.52 },
              { slNo: 5, subjectCode: 'MMC104', subjectName: 'Operating System', faculty: 'Jennifer S', gpa: 9.83 },
              { slNo: 6, subjectCode: 'MMC105', subjectName: 'Web Technologies', faculty: 'SDN Hayath Ali', gpa: 9.92 },
              { slNo: 7, subjectCode: 'MMCL106', subjectName: 'DBMS and Web Technologies Laboratory', faculty: 'Subhashree D. C.', gpa: 9.71 },
              { slNo: 8, subjectCode: 'MMCL106', subjectName: 'DBMS and Web Technologies Laboratory', faculty: 'SDN Hayath Ali', gpa: 9.92 },
              { slNo: 9, subjectCode: 'MRMI107', subjectName: 'Research Methodology and IPR', faculty: 'DR. GIRISH KUMAR D', gpa: 9.91 },
            ]
          }
        ]
      },
      {
        semester: 'Semester 2',
        term: 'Even Term 2025',
        sections: [
          {
            section: 'Section A',
            entries: [
              { slNo: 1, subjectCode: 'MMC201', subjectName: 'Data Analytics using Python', faculty: 'DR. GIRISH KUMAR D', gpa: 9.63 },
              { slNo: 2, subjectCode: 'MMC201', subjectName: 'Data Analytics using Python', faculty: 'Subhashree D. C.', gpa: 8.92 },
              { slNo: 3, subjectCode: 'MMC202', subjectName: 'Object Oriented Programming using JAVA', faculty: 'Jennifer S', gpa: 9.78 },
              { slNo: 4, subjectCode: 'MMC203', subjectName: 'Data Structure and Algorithms', faculty: 'Sharvani Channappa', gpa: 9.56 },
              { slNo: 5, subjectCode: 'MMC204', subjectName: 'Software Engineering', faculty: 'Prakash O S', gpa: 9.37 },
              { slNo: 6, subjectCode: 'MMC205', subjectName: 'Web Application Development', faculty: 'SDN Hayath Ali', gpa: 9.72 },
              { slNo: 7, subjectCode: 'MMCL206', subjectName: 'Object Oriented Programming using JAVA Laboratory', faculty: 'Jennifer S', gpa: 9.88 },
              { slNo: 8, subjectCode: 'MMCL206', subjectName: 'Object Oriented Programming using JAVA Laboratory', faculty: 'Prakash O S', gpa: 9.47 },
              { slNo: 9, subjectCode: 'MMCL207', subjectName: 'Data Structure and Algorithms Laboratory', faculty: 'Sharvani Channappa', gpa: 9.66 },
              { slNo: 10, subjectCode: 'MMCL207', subjectName: 'Data Structure and Algorithms Laboratory', faculty: 'MM Harshitha', gpa: 9.20 },
              { slNo: 11, subjectCode: 'MAEC258', subjectName: 'Ability Enhancement Course with Seminar', faculty: 'MM Harshitha', gpa: 9.15 },
            ]
          }
        ]
      },
      {
        semester: 'Semester 3',
        term: 'Odd Term 2025',
        sections: [
          {
            section: 'Section A',
            entries: [
              { slNo: 1, subjectCode: 'MMCA311A', subjectName: 'Machine Learning', faculty: 'Sharvani Channappa', gpa: 9.53 },
              { slNo: 2, subjectCode: 'MMCA311C', subjectName: 'Deep Learning', faculty: 'Pradhyumn S G', gpa: 9.50 },
              { slNo: 3, subjectCode: 'MMCA311D', subjectName: 'Computer Vision', faculty: 'Prakash O S', gpa: 9.60 },
              { slNo: 4, subjectCode: 'MMCB311A', subjectName: 'Data Mining & Warehousing', faculty: 'MM Harshitha', gpa: 9.57 },
              { slNo: 5, subjectCode: 'MMCB311C', subjectName: 'Social Media Analytics', faculty: 'Subhashree D. C.', gpa: 9.81 },
              { slNo: 6, subjectCode: 'MMCB311D', subjectName: 'Statistical Analysis Using R', faculty: 'SDN Hayath Ali', gpa: 9.65 },
              { slNo: 7, subjectCode: 'MPRJ384', subjectName: 'Project Work (25-30 hours per week)', faculty: 'Jennifer S', gpa: 9.70 },
              { slNo: 8, subjectCode: 'MPRJ384', subjectName: 'Project Work (25-30 hours per week)', faculty: 'Prakash O S', gpa: 9.64 },
              { slNo: 9, subjectCode: 'MPRJ384', subjectName: 'Project Work (25-30 hours per week)', faculty: 'Sree Lakshmi', gpa: 9.40 },
            ]
          }
        ]
      },
      {
        semester: 'Semester 4',
        term: 'Even Term 2026',
        sections: [
          {
            section: 'Section A',
            entries: [
              { slNo: 1, subjectCode: 'MMC4112', subjectName: 'Data Engineering', faculty: 'DR. GIRISH KUMAR D', gpa: 9.90 },
              { slNo: 2, subjectCode: 'MMC4113', subjectName: 'Agentic AI', faculty: 'DR. GIRISH KUMAR D', gpa: 9.67 },
              { slNo: 3, subjectCode: 'MMC452', subjectName: 'Technical Seminar', faculty: 'Prakash O S', gpa: 9.50 },
              { slNo: 4, subjectCode: 'MINT483', subjectName: 'Research / Industry / Startup Internship', faculty: 'Subhashree D. C.', gpa: 9.29 },
            ]
          },
          {
            section: 'Section B',
            entries: [
              { slNo: 1, subjectCode: 'MMC452', subjectName: 'Technical Seminar', faculty: 'Prakash O S', gpa: 9.65 },
              { slNo: 2, subjectCode: 'MINT483', subjectName: 'Research / Industry / Startup Internship', faculty: 'Subhashree D. C.', gpa: 9.68 },
            ]
          }
        ]
      }
    ]
  },
  {
    batch: '2025-2027',
    semesters: [
      {
        semester: 'Semester 1',
        term: 'Odd Term 2025',
        sections: [
          {
            section: 'Section A',
            entries: [
              { slNo: 1, subjectCode: 'MMC101', subjectName: 'Problem Solving using C', faculty: 'DR. GIRISH KUMAR D', gpa: 9.69 },
              { slNo: 2, subjectCode: 'MMC102', subjectName: 'Discrete Mathematics, Graph Theory, Probability and Statistics', faculty: 'DR. M PRALHAD', gpa: 8.82 },
              { slNo: 3, subjectCode: 'MMC103', subjectName: 'Database Management Systems', faculty: 'Sharvani Channappa', gpa: 9.29 },
              { slNo: 4, subjectCode: 'MMC104', subjectName: 'Operating System', faculty: 'Jennifer S', gpa: 9.82 },
              { slNo: 5, subjectCode: 'MMC105', subjectName: 'Web Technologies', faculty: 'SDN Hayath Ali', gpa: 9.69 },
              { slNo: 6, subjectCode: 'MMCL106', subjectName: 'DBMS and Web Technologies Laboratory', faculty: 'Subhashree D. C.', gpa: 9.19 },
              { slNo: 7, subjectCode: 'MRMI107', subjectName: 'Research Methodology and IPR', faculty: 'Prakash O S', gpa: 9.15 },
            ]
          },
          {
            section: 'Section B',
            entries: [
              { slNo: 1, subjectCode: 'MMC101', subjectName: 'Problem Solving using C', faculty: 'SDN Hayath Ali', gpa: 9.35 },
              { slNo: 2, subjectCode: 'MMC102', subjectName: 'Discrete Mathematics, Graph Theory, Probability and Statistics', faculty: 'Mr. Swamy J S T', gpa: 9.52 },
              { slNo: 3, subjectCode: 'MMC103', subjectName: 'Database Management Systems', faculty: 'Sharvani Channappa', gpa: 9.20 },
              { slNo: 4, subjectCode: 'MMC104', subjectName: 'Operating System', faculty: 'Jennifer S', gpa: 9.45 },
              { slNo: 5, subjectCode: 'MMC105', subjectName: 'Web Technologies', faculty: 'Sree Lakshmi', gpa: 9.04 },
              { slNo: 6, subjectCode: 'MMCL106', subjectName: 'DBMS and Web Technologies Laboratory', faculty: 'Subhashree D. C.', gpa: 9.22 },
              { slNo: 7, subjectCode: 'MRMI107', subjectName: 'Research Methodology and IPR', faculty: 'DR. GIRISH KUMAR D', gpa: 9.26 },
            ]
          }
        ]
      },
      {
        semester: 'Semester 2',
        term: 'Even Term 2026',
        sections: [
          {
            section: 'Section A',
            entries: [
              { slNo: 1, subjectCode: 'MMC201', subjectName: 'Data Analytics using Python', faculty: 'Subhashree D. C.', gpa: 7.91 },
              { slNo: 2, subjectCode: 'MMC201', subjectName: 'Data Analytics using Python', faculty: 'SDN Hayath Ali', gpa: 9.57 },
              { slNo: 3, subjectCode: 'MMC202', subjectName: 'Object Oriented Programming using JAVA', faculty: 'Jennifer S', gpa: 9.54 },
              { slNo: 4, subjectCode: 'MMC203', subjectName: 'Data Structure and Algorithms', faculty: 'Sharvani Channappa', gpa: 9.41 },
              { slNo: 5, subjectCode: 'MMC204', subjectName: 'Software Engineering', faculty: 'Prakash O S', gpa: 8.82 },
              { slNo: 6, subjectCode: 'MMC205', subjectName: 'Web Application Development', faculty: 'Pradhyumn S G', gpa: 9.34 },
              { slNo: 7, subjectCode: 'MMCL206', subjectName: 'Object Oriented Programming using JAVA Laboratory', faculty: 'Jennifer S', gpa: 9.53 },
              { slNo: 8, subjectCode: 'MMCL206', subjectName: 'Object Oriented Programming using JAVA Laboratory', faculty: 'Nida Fatima', gpa: 9.80 },
              { slNo: 9, subjectCode: 'MMCL207', subjectName: 'Data Structure and Algorithms Laboratory', faculty: 'Sree Lakshmi', gpa: 8.95 },
              { slNo: 10, subjectCode: 'MMCL207', subjectName: 'Data Structure and Algorithms Laboratory', faculty: 'Nida Fatima', gpa: 9.81 },
              { slNo: 11, subjectCode: 'MAEC258', subjectName: 'Ability Enhancement Course with Seminar', faculty: 'MM Harshitha', gpa: 8.50 },
            ]
          },
          {
            section: 'Section B',
            entries: [
              { slNo: 1, subjectCode: 'MMC201', subjectName: 'Data Analytics using Python', faculty: 'Subhashree D. C.', gpa: 8.61 },
              { slNo: 2, subjectCode: 'MMC201', subjectName: 'Data Analytics using Python', faculty: 'SDN Hayath Ali', gpa: 9.38 },
              { slNo: 3, subjectCode: 'MMC202', subjectName: 'Object Oriented Programming using JAVA', faculty: 'Jennifer S', gpa: 9.67 },
              { slNo: 4, subjectCode: 'MMC203', subjectName: 'Data Structure and Algorithms', faculty: 'Sharvani Channappa', gpa: 9.24 },
              { slNo: 5, subjectCode: 'MMC204', subjectName: 'Software Engineering', faculty: 'Prakash O S', gpa: 9.03 },
              { slNo: 6, subjectCode: 'MMC205', subjectName: 'Web Application Development', faculty: 'Sree Lakshmi', gpa: 9.20 },
              { slNo: 7, subjectCode: 'MMCL206', subjectName: 'Object Oriented Programming using JAVA Laboratory', faculty: 'SDN Hayath Ali', gpa: 9.48 },
              { slNo: 8, subjectCode: 'MMCL206', subjectName: 'Object Oriented Programming using JAVA Laboratory', faculty: 'Nida Fatima', gpa: 9.62 },
              { slNo: 9, subjectCode: 'MMCL207', subjectName: 'Data Structure and Algorithms Laboratory', faculty: 'Sharvani Channappa', gpa: 9.21 },
              { slNo: 10, subjectCode: 'MMCL207', subjectName: 'Data Structure and Algorithms Laboratory', faculty: 'MM Harshitha', gpa: 9.03 },
              { slNo: 11, subjectCode: 'MAEC258', subjectName: 'Ability Enhancement Course with Seminar', faculty: 'MM Harshitha', gpa: 9.05 },
            ]
          }
        ]
      }
    ]
  }
]
