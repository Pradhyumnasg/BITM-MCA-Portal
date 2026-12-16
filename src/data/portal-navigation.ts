import { navLinks } from '@/review/data/review-sections'

export type PortalNavItem = {
  title: string
  href: string
  hasYears?: boolean
  indent?: boolean
  isParent?: boolean
}

export type PortalNavGroup = {
  title: string
  href?: string
  prefixes: string[]
  items: PortalNavItem[]
  upcoming?: boolean
}

export const primaryNavigation: PortalNavGroup[] = [
  {
    title: 'Home',
    href: '/',
    prefixes: ['/about-bitm', '/about', '/vision-mission', '/po-pso', '/hod-desk'],
    items: [
      { title: 'About BITM', href: '/about-bitm' },
      { title: 'About MCA', href: '/about' },
      { title: 'Vision & Mission', href: '/vision-mission' },
      { title: 'PO & PSO', href: '/po-pso' },
      { title: 'HOD Desk', href: '/hod-desk' },
    ],
  },
  {
    title: 'Curriculum',
    href: '/curriculum',
    prefixes: ['/curriculum'],
    items: [
      { title: 'Scheme & Syllabus', href: '/curriculum/syllabus' },
      { title: 'Event Calendar', href: '/curriculum/event-calendar' },
      { title: 'Admission', href: '/curriculum/admission' },
    ],
  },
  {
    title: 'Infrastructure',
    href: '/infrastructure/labs',
    prefixes: ['/infrastructure'],
    items: []
  },
  {
    title: 'Placement Details',
    href: '/placement',
    prefixes: ['/placement'],
    items: [
      { title: 'Placement Overview', href: '/placement' },
      { title: 'Testimonials', href: '/placement/testimonial' },
      { title: 'Year-wise Placement', href: '/placement/year-wise' },
    ],
  },
]

export const quickLinkNavigation: PortalNavGroup[] = [
  {
    title: 'Review Meeting',
    href: '/review-meeting/agenda',
    prefixes: ['/review-meeting'],
    items: navLinks.map(({ name, path }) => ({ title: name, href: path })),
  },
  {
    title: 'Research Activity',
    href: '/research/rnd',
    prefixes: ['/research'],
    items: [
      { title: 'R&D', href: '/research/rnd', hasYears: true },
      { title: 'Journal', href: '/research/journal', hasYears: true },
      { title: 'Conference', href: '/research/conference', hasYears: true },
      { title: 'Patent', href: '/research/patent', hasYears: true },
      { title: 'Book Publication', href: '/research/books', hasYears: true },
      { title: 'Certificates', href: '/research/certificates', hasYears: true },
      { title: 'FDP/SDP', href: '/research/fdp-sdp', hasYears: true },
    ],
  },
  {
    title: 'Events & Forum',
    href: '/events',
    prefixes: ['/events'],
    items: [
      { title: 'Codex', href: '/events/codex' },
      { title: 'Pratibimba', href: '/events/pratibimba' },
      { title: 'Kridaashakti', href: '/events/kridaashakti' },
      { title: 'Food Fiesta', href: '/events/food-fiesta' },
      { title: 'Nirvana', href: '/events/nirvana' },
      { title: 'Samvid', href: '/events/samvid' },
    ],
  },
  {
    title: 'LMS',
    href: '/lms/students',
    prefixes: ['/lms'],
    items: [
      { title: 'Students', href: '/lms/students' },
      { title: 'Notes', href: '/lms/notes' },
      { title: 'Time Table', href: '/lms/timetable' },
      { title: 'Result', href: '/lms/result' },
    ],
  },
  {
    title: 'Feedback',
    href: '/feedback/subject-feedback',
    prefixes: ['/feedback'],
    items: [{ title: 'Subject Feedback', href: '/feedback/subject-feedback' }],
  },
  {
    title: 'Achievements',
    href: '/achievements/internship',
    prefixes: ['/achievements'],
    items: [
      { title: 'Internship', href: '/achievements/internship' },
      { title: 'Project', href: '/achievements/project' },
    ],
  },
  {
    title: 'Faculty',
    href: '/faculty',
    prefixes: ['/faculty'],
    items: [{ title: 'Faculty Profiles', href: '/faculty' }],
  },
  {
    title: 'Alumni',
    href: '/alumni',
    prefixes: ['/alumni'],
    items: [
      { title: 'Alumni Network', href: '/alumni' },
    ],
  },
]

export const allNavigation = [...primaryNavigation, ...quickLinkNavigation]
