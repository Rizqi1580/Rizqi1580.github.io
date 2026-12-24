import Bag from "./components/Bag";
import Dialogue from "./components/Dialogue";
import Gate from "./components/Gate";
import Harvest from "./components/Harvest";
import Header from "./components/Header";
import T from "./components/T";
import ToTop from "./components/ToTop";
import { about, education, experiences, featured, focus, profile, projects, socialLinks, softSkills } from "./data";

const github = socialLinks.find((link) => link.label === "GitHub");

// satu bentuk data untuk semua petak ladang: proyek unggulan, proyek lain, lalu tunas ke GitHub
const plots = [
  { ...featured, category: featured.tag, links: [{ href: featured.link, label: featured.linkLabel }] },
  ...projects.map((project) => ({
    ...project,
    facts: [{ label: { en: "Built with", id: "Dibuat dengan" }, value: project.tech.replaceAll(" · ", ", ") }],
    links: [
      project.demo && { href: project.demo, label: { en: "Live site", id: "Lihat web" } },
      project.repo && { href: project.repo, label: { en: "Source code", id: "Kode sumber" } },
    ].filter(Boolean),
  })),
  {
    title: "GitHub",
    crop: "tunas",
    plot: { en: "More on GitHub", id: "Lainnya di GitHub" },
    category: { en: "Still growing", id: "Masih tumbuh" },
    description: {
      en: "My other repositories live on GitHub, including the ones I am still working on.",
      id: "Repositori saya yang lain ada di GitHub, termasuk yang masih saya kerjakan.",
    },
    links: [{ href: github.href, label: { en: "See all repositories", id: "Lihat semua repositori" } }],
  },
];

const bag = [
  ...focus,
  { tool: "keranjang", title: { en: "Working with people", id: "Bekerja dengan orang" }, text: about[1], tools: softSkills },
];

const journal = [
  ...experiences,
  ...education.map((edu) => ({ role: edu.major, organization: edu.institution, period: edu.period, highlights: [] })),
];

// rumah, lumbung, kandang, kotak surat, dan ladang di gambar pembuka adalah tautan
const spots = [
  { className: "spot-house", href: "#about", en: "About", id: "Tentang" },
  { className: "spot-barn", href: "#skills", en: "Skills", id: "Keahlian" },
  { className: "spot-pen", href: "#experience", en: "Experience", id: "Pengalaman" },
  { className: "spot-mail", href: "#contact", en: "Contact", id: "Kontak" },
  { className: "spot-field", href: "#projects", en: "See the harvest", id: "Lihat hasil panen" },
];

export default function Home() {
  const year = new Date().getFullYear();
  const [primary, ...otherLinks] = socialLinks;

  return (
    <>
      <Gate name={profile.name} />

      <a href="#projects" className="skip-link btn">
        <T en="Skip to projects" id="Langsung ke proyek" />
      </a>

      <Header handle={profile.handle} />

      <div id="top" className="farm">
        <div className="posts" aria-hidden="true" />
        <div className="board title-board">
          <h1>{profile.name}</h1>
          <p>
            <T t={profile.intro} />
          </p>
        </div>
        {spots.map((spot) => (
          <a key={spot.href} href={spot.href} className={`spot ${spot.className}`}>
            <span className="sign pixel">
              <T en={spot.en} id={spot.id} />
            </span>
          </a>
        ))}
        <div className="chicken" aria-hidden="true" />
      </div>

      <main>
        <section id="projects" className="lawn">
          <div className="wrap">
            <div className="board intro-board">
              <h2>
                <T en="The harvest" id="Hasil panen" />
              </h2>
              <p>
                <T
                  en="Each ripe crop is a finished project. Pick one to see what is inside."
                  id="Setiap tanaman yang berbuah adalah proyek yang sudah selesai. Pilih satu untuk melihat isinya."
                />
              </p>
            </div>
            <Harvest projects={plots} />
          </div>
        </section>

        <section className="shed">
          <div className="wrap">
            <div id="skills">
              <Bag items={bag} />
            </div>
            <div id="experience" className="board journal">
              <h2>
                <T en="Seasons so far" id="Musim yang sudah dilalui" />
              </h2>
              <p>
                <T en="Work, organizations, and education." id="Pekerjaan, organisasi, dan pendidikan." />
              </p>
              <ol>
                {journal.map((entry, i) => (
                  <li key={entry.organization + entry.role.en}>
                    {entry.highlights.length > 0 ? (
                      <details open={i === 0}>
                        <summary>
                          <Entry entry={entry} />
                        </summary>
                        <ul>
                          {entry.highlights.map((h) => (
                            <li key={h.en}>
                              <T t={h} />
                            </li>
                          ))}
                        </ul>
                      </details>
                    ) : (
                      <div className="plain">
                        <Entry entry={entry} />
                      </div>
                    )}
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>

        <section id="about" className="dusk">
          <div className="wrap narrow">
            <Dialogue greeting={profile.greeting} name={profile.handle} lines={about} />
          </div>
        </section>
      </main>

      <footer id="contact" className="night">
        <div className="wrap letter">
          <div className="board">
            <h2>
              <T en="Send a letter to the farm" id="Kirim surat ke kebun" />
            </h2>
            <p>
              <T
                en="Have an idea to grow together, or a role that fits? Let me know."
                id="Punya ide yang ingin ditanam bersama, atau lowongan yang cocok? Kabari saya."
              />
            </p>
            <a className="btn pixel" href={primary.href} target="_blank" rel="noreferrer">
              <T en={`Message me on ${primary.label}`} id={`Hubungi lewat ${primary.label}`} />
            </a>
            <p className="other-links">
              {otherLinks.map((link) => (
                <a key={link.label} href={link.href} target="_blank" rel="noreferrer">
                  {link.label}
                </a>
              ))}
            </p>
          </div>
        </div>
        <p className="copyright">
          © {year} {profile.name}
        </p>
      </footer>

      <ToTop />
    </>
  );
}

function Entry({ entry }) {
  return (
    <span className="entry">
      <span className="entry-role pixel">
        <T t={entry.role} />
      </span>
      <span className="entry-org">{entry.organization}</span>
      <span className="entry-period">{typeof entry.period === "string" ? entry.period : <T t={entry.period} />}</span>
    </span>
  );
}
