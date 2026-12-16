export const metadata = { title: "About BITM | Department of MCA" };

export default function AboutBitm() {
  return <article>
    <header className="portal-masthead">
      <div className="container px-4 md:px-8">
        <h1>About BITM</h1>
        <p className="mt-4">Ballari Institute of Technology &amp; Management · Ballari, Karnataka</p>
      </div>
    </header>
    <div className="mx-auto max-w-3xl space-y-8 px-5 py-10 leading-relaxed">
      <section>
        <h2 className="mb-3 text-2xl">The institute</h2>
        <p>BITM is an autonomous institute offering undergraduate, postgraduate and doctoral programmes. Its engineering and management students combine classroom study with laboratory work, internships and industry workshops.</p>
      </section>
      <section>
        <h2 className="mb-3 text-2xl">Accreditation</h2>
        <p>BITM reports a NAAC A+ grade and ISO 9001:2015 certification. Its overview lists NBA accreditation for computer science, mechanical, civil, electrical and electronics engineering programmes, as well as the MBA.</p>
      </section>
      <section>
        <h2 className="mb-3 text-2xl">Campus and student support</h2>
        <p>The Jnana Gangotri campus is on Ballari–Hosapete Road near Allipura. Students have access to laboratories, a library with print and digital collections, hostels and sports facilities. Faculty mentors provide academic guidance, while the incubation and startup centre supports student entrepreneurs.</p>
      </section>
      <section>
        <h2 className="mb-3 text-2xl">Vision and mission</h2>
        <p>BITM’s vision centres on sustainability and its role in society. Its mission connects technical and management education with ethics, partnerships with industry and academia, and research that supports sustainable development.</p>
      </section>
      <a className="inline-block font-semibold text-primary underline" href="https://www.bitm.edu.in/about/overview">Read BITM’s official overview</a>
    </div>
  </article>;
}
