import { Quote, Sparkles } from 'lucide-react'
import styles from './Testimonial.module.css'

const testimonial = `I would like to take a moment to thank the college and everyone who has played a role in my education. The commitment and support of the faculty and staff have significantly enhanced my learning experience. I am grateful for the encouragement that has nurtured my growth and built my confidence, setting the stage for my future achievements. Thank you for all the hard work that has helped shape my career and for the priceless experiences I’ve had.`

export default function TestimonialPage() {
  return (
    <main className={styles.page}>
      <div className={styles.shell}>
        <header className={styles.heading}>
          <p><Sparkles size={16} aria-hidden="true" /> Placement Details</p>
          <h1>Student Testimonials</h1>
          <span>Stories from our MCA graduates</span>
        </header>

        <article className={styles.testimonial}>
          <div className={styles.studentVisual} aria-label="Student testimonial from Ms. Archana K">
            <div className={styles.avatar}>AK</div>
            <span>BITM MCA graduate</span>
          </div>
          <div className={styles.quoteBlock}>
            <Quote className={styles.quoteIcon} size={64} fill="currentColor" aria-hidden="true" />
            <blockquote>{testimonial}</blockquote>
            <p className={styles.name}>Ms. Archana K</p>
            <div className={styles.accent} aria-hidden="true"><span /><i /></div>
          </div>
        </article>
      </div>
    </main>
  )
}
