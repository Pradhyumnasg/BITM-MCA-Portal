import Image from "next/image";

import styles from "./Alumni.module.css";

const caption = "Proud and delighted to meet the 2010 Master of Computer Applications (MCA) Batch Alumni of Ballari Institute of Technology and Management (BITM), Ballari! It was a wonderful opportunity to interact with them and have a fruitful discussion about their professional journeys, industry experiences, workplace culture, emerging trends, and the expectations of the IT industry from graduating students.\n\nTheir valuable insights highlighted the importance of technical skills, practical exposure, communication, adaptability, and continuous learning to succeed in today's competitive industry. Such alumni interactions strengthen the bond between academia and industry while inspiring our current students to become future-ready professionals. Our alumni are our pride and our strongest connection to the industry!";

export default function AlumniPage() {
  return <main className={styles.page}>
    <section className={styles.hero}>
      <p className={styles.eyebrow}>BITM MCA · Alumni</p>
      <h1>Alumni Network</h1>
      <p className={styles.intro}>Celebrating the people who carry BITM MCA learning into the world.</p>
    </section>
    <article className={styles.card}>
      <div className={styles.imageFrame}>
        <Image src="/alumni/2010-mca-batch.jpg" alt="2010 MCA batch alumni at BITM" fill sizes="(max-width: 900px) 100vw, 62vw" priority />
      </div>
      <div className={styles.copy}>
        <p className={styles.label}>2010 MCA Batch</p>
        <h2>Alumni interaction at BITM</h2>
        <div className={styles.caption}>{caption.split("\n\n").map(paragraph => <p key={paragraph}>{paragraph}</p>)}</div>
      </div>
    </article>
  </main>;
}
