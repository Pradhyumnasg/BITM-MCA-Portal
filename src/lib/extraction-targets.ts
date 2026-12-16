const researchRoutes: Record<string, string> = {
  'R&D': '/research/rnd', Journal: '/research/journal', Conference: '/research/conference',
  Patent: '/research/patent', 'Book Publication': '/research/books', Certificates: '/research/certificates', 'FDP/SDP': '/research/fdp-sdp',
}
const eventRoutes: Record<string, string> = {
  TechKriti: '/events', Codex: '/events/codex', Pratibimba: '/events/pratibimba', Kridaashakti: '/events/kridaashakti',
  'Food Fiesta (Kala vaibhava)': '/events/food-fiesta', Nirvana: '/events/nirvana', Samvid: '/events/samvid',
}
const lmsRoutes: Record<string, string> = { Students: '/lms/students', Notes: '/lms/notes', 'Time table': '/lms/timetable', Result: '/lms/result' }
const curriculumRoutes: Record<string, string> = { 'Scheme & Syllabus': '/curriculum/syllabus', 'Event Calendar': '/curriculum/event-calendar' }
const placementRoutes: Record<string, string> = { 'Year wise placement': '/placement/year-wise', Testimonial: '/placement/testimonial' }
const achievementRoutes: Record<string, string> = { Internship: '/achievements/internship', Project: '/achievements/project' }
const facultyRoutes: Record<string, string> = { Profiles: '/faculty', 'Awards and Recognitions': '/faculty' }

const routeMaps: Record<string, Record<string, string>> = {
  rd: researchRoutes,
  events: eventRoutes,
  lms: lmsRoutes,
  curriculum: curriculumRoutes,
  placement: placementRoutes,
  achievements: achievementRoutes,
  faculty: facultyRoutes,
}

export function resolveExtractionTarget(targetId: string, section: string) {
  const targetPath = routeMaps[targetId]?.[section]
  if (!targetPath) throw new Error('Unsupported extraction destination.')
  return { targetId, targetPath, section }
}

export function canPublishToTarget(role: string, targetId: string, targetPath: string) {
  if (role === 'admin' || role === 'hod') return true
  return role === 'faculty' && targetId === 'lms' && targetPath === '/lms/notes'
}
