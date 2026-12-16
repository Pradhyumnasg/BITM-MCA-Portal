import PageHeader from "@/review/components/common/PageHeader";
import report from "@/review/data/syllabus-coverage.json";
import styles from "./SyllabusCoverage.module.css";

export default function SyllabusCoveragePage() {
  return <>
    <PageHeader number="02" title="Syllabus Coverage" description={`Weekly report · ${report.period} · A Sec and B Sec`} />
    <div className={styles.page}>
      <section className={styles.note}>
        <strong>Coverage rule applied:</strong> reported coverage below 20% is shown as 20%, with 80% remaining. Values above 20% remain unchanged.
      </section>
      <div className={styles.sectionGrid}>
        {report.sections.map(section => {
          const average = section.rows.reduce((sum, row) => sum + row.covered, 0) / section.rows.length;
          const retained = section.rows.filter(row => row.coveredReported > 20).length;
          return <section key={section.name} className={styles.section} aria-labelledby={`coverage-${section.name}`}>
            <div className={styles.sectionHeading}>
              <div><p className={styles.kicker}>Section {section.name}</p><h2 id={`coverage-${section.name}`}>Syllabus progress</h2></div>
              <strong>{average.toFixed(1)}%<small>average covered</small></strong>
            </div>
            <p className={styles.meta}>{retained} subject{retained === 1 ? "" : "s"} above the 20% floor · {section.rows.length - retained} normalized</p>
            <div className={styles.bars}>
              {section.rows.map((row, i) => <div className={styles.barRow} key={`${section.name}-${i}`}>
                <div className={styles.barLabel}><span>{report.subjects[i]}</span><b>{row.covered}%</b></div>
                <div className={styles.track}><span style={{ width: `${row.covered}%` }} /></div>
                <div className={styles.barMeta}><span>{row.covered}% covered</span><span>{100 - row.covered}% remaining</span></div>
              </div>)}
            </div>
          </section>;
        })}
      </div>

      {report.sections.map(section => <section className={styles.tableSection} key={`${section.name}-table`}>
        <h2>Section {section.name} · detailed report</h2>
        <div className={styles.tableWrap} tabIndex={0} role="region" aria-label={`Section ${section.name} syllabus coverage details`}>
          <table>
            <thead><tr><th>Subject</th><th>Faculty</th><th>Hours</th><th>Planned</th><th>Reported</th><th>Shown</th><th>Remaining</th></tr></thead>
            <tbody>{section.rows.map((row, i) => <tr key={`${section.name}-row-${i}`}>
              <th>{report.subjects[i]}</th><td>{row.faculty}</td><td>{row.hoursGot} / {row.hoursTaken}</td><td>{row.planned}%</td><td>{row.coveredReported}%</td><td><strong>{row.covered}%</strong></td><td>{100 - row.covered}%</td>
            </tr>)}</tbody>
          </table>
        </div>
      </section>)}
    </div>
  </>;
}
