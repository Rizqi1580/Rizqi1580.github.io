import Header from "./components/Header";
import PixelArt from "./components/PixelArt";
import ProjectList from "./components/ProjectList";
import Reveal from "./components/Reveal";
import { Hills } from "./components/Scenery";
import T from "./components/T";
import { about, education, experiences, featured, focus, profile, projects, socialLinks, softSkills } from "./data";
import { sprites } from "./sprites";

function Banner() {
  return (
    <div className="banner" aria-hidden="true">
      <PixelArt className="banner-cloud cloud-1" sprite={sprites.cloud} scale={5} />
      <PixelArt className="banner-cloud cloud-2" sprite={sprites.cloud} scale={4} />
      <PixelArt className="banner-sun" sprite={sprites.sun} scale={6} />
      <Hills className="banner-hills hills-back" color="#5fa83a" base={20} amp={6} seed={3} />
      <Hills className="banner-hills hills-front" color="#4f9a3a" base={26} amp={4} seed={7} />
      <PixelArt className="banner-house" sprite={sprites.house} scale={6} />
      <div className="field">
        <div className="crops">
          {Array.from({ length: 7 }, (_, i) => (
            <span key={i} className="crop" />
          ))}
        </div>
        <div className="crops crops-low">
          {Array.from({ length: 6 }, (_, i) => (
            <span key={i} className="crop crop-red" />
          ))}
        </div>
      </div>
    </div>
  );
}

export default function Home() {
  const year = new Date().getFullYear();
  const [primary, ...otherLinks] = socialLinks;
  const github = socialLinks.find((link) => link.label === "GitHub");

  return (
    <>
      <a href="#case-study" className="skip-link">
        Skip to content
      </a>
      <Header handle={profile.handle} />
      <Reveal />

      <main id="top">
        <section className="hero container">
          <div>
            <p className="label">
              <T t={profile.eyebrow} />
            </p>
            <h1 className="headline">
              <T t={profile.greeting} /> <span className="accent">{profile.name}</span>
            </h1>
          </div>
          <div className="hero-side">
            <p>
              <T t={profile.intro} />
            </p>
            <a className="btn" href="#contact">
              <T en="Get in touch" id="Hubungi saya" /> ▸
            </a>
          </div>
        </section>

        <div className="container">
          <Banner />
        </div>

        <section className="container intro" aria-labelledby="about-title">
          <div className="about" data-reveal>
            <h2 id="about-title" className="label">
              <T en="About" id="Tentang" />
            </h2>
            <div className="about-text">
              {about.map((p) => (
                <p key={p.en}>
                  <T t={p} />
                </p>
              ))}
              <p className="label">
                {softSkills.map((s, i) => (
                  <span key={s.en}>
                    {i > 0 && " · "}
                    <T t={s} />
                  </span>
                ))}
              </p>
            </div>
          </div>

          <div className="focus-grid">
            {focus.map((item, i) => (
              <article key={item.title.en} className="focus" data-reveal>
                <p className="label focus-label">
                  <PixelArt sprite={sprites[item.icon]} scale={3} />
                  {String(i + 1).padStart(2, "0")} · <T t={item.stage} />
                </p>
                <h3>
                  <T t={item.title} />
                </h3>
                <p>
                  <T t={item.text} />
                </p>
                <p className="label focus-tools">{item.tools.join(" · ")}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="case-study" className="container section">
          <div className="section-head" data-reveal>
            <h2>
              <T en="Featured case study" id="Studi kasus utama" />
            </h2>
            <p className="label tag">
              <span className="tag-dot" /> <T t={featured.tag} />
            </p>
          </div>

          <div className="case">
            <div className="frame case-frame" data-reveal>
              <div className="frame-inner">
                {featured.image ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={featured.image} alt={`Screenshot of ${featured.title}`} />
                ) : (
                  <PixelArt sprite={sprites[featured.icon]} scale={20} />
                )}
              </div>
            </div>

            <div className="case-body" data-reveal>
              <p className="label">{featured.title}</p>
              <h3>
                <T t={featured.heading} />
              </h3>
              <p>
                <T t={featured.description} />
              </p>
              <div className="facts">
                {featured.facts.map((fact) => (
                  <div key={fact.label.en} className="fact">
                    <p className="label">
                      <T t={fact.label} />
                    </p>
                    <p className="fact-value">{typeof fact.value === "string" ? fact.value : <T t={fact.value} />}</p>
                    <p className="fact-note">
                      <T t={fact.note} />
                    </p>
                  </div>
                ))}
                <a className="fact fact-wide" href={featured.link} target="_blank" rel="noreferrer">
                  <p className="label">
                    <T en="Write-up" id="Tulisan" />
                  </p>
                  <p className="fact-value">
                    <T t={featured.linkLabel} /> ↗
                  </p>
                  <p className="fact-note">Medium</p>
                </a>
              </div>
            </div>
          </div>
        </section>

        <section id="projects" className="container section">
          <h2 className="section-title" data-reveal>
            <T en="Other projects" id="Proyek lain" />
          </h2>
          <div data-reveal>
            <ProjectList projects={projects}>
              <a className="btn github-btn" href={github.href} target="_blank" rel="noreferrer">
                <T en="See all repositories on GitHub" id="Lihat semua repositori di GitHub" /> ▸
              </a>
            </ProjectList>
          </div>
        </section>

        <section id="experience" className="container section">
          <h2 className="section-title" data-reveal>
            <T en="Experience" id="Pengalaman" />
          </h2>
          <ol className="timeline" data-reveal>
            {experiences.map((exp) => (
              <li key={exp.organization + exp.period}>
                <p className="label">{exp.period}</p>
                <div>
                  <h3>
                    <T t={exp.role} />, {exp.organization}
                  </h3>
                  <ul>
                    {exp.highlights.map((h) => (
                      <li key={h.en}>
                        <T t={h} />
                      </li>
                    ))}
                  </ul>
                </div>
              </li>
            ))}
            {education.map((edu) => (
              <li key={edu.institution}>
                <p className="label">
                  <T t={edu.period} />
                </p>
                <div>
                  <h3>
                    <T t={edu.major} />, {edu.institution}
                  </h3>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section id="contact" className="container cta">
          <h2 className="cta-title" data-reveal>
            <T en="Let's" id="Mari" />{" "}
            <span className="accent">
              <T en="connect" id="terhubung" />
            </span>
          </h2>
          <div className="cta-side" data-reveal>
            <a className="btn btn-wide" href={primary.href} target="_blank" rel="noreferrer">
              {primary.label} <span aria-hidden="true">▸</span>
            </a>
            <p className="cta-links">
              {otherLinks.map((link) => (
                <a key={link.label} href={link.href} target="_blank" rel="noreferrer">
                  {link.label}
                </a>
              ))}
            </p>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="container footer-inner">
          <span>
            © {year} {profile.handle}
          </span>
          <a href="#top">
            <T en="Back to top" id="Kembali ke atas" /> ▴
          </a>
        </div>
      </footer>
    </>
  );
}
