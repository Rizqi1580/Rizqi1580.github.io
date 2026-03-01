import Image from "next/image";

const socialLinks = [
  { label: "LinkedIn", href: "https://www.linkedin.com/in/rizqi1580/" },
  { label: "GitHub", href: "https://github.com/Rizqi1580" },
  { label: "X", href: "https://x.com/RizqiAR17" },
  { label: "Instagram", href: "https://www.instagram.com/rizqiarr_15/" },
];

const educationHistory = [
  {
    major: "Computer Science",
    institution: "Institut Teknologi Sepuluh Nopember",
    period: "2023 - Present",
  },
  {
    major: "Science",
    institution: "MAN 2 Kota Malang",
    period: "2020 - 2023",
  },
];

const projects = [
  {
    title: "To do list web",
    category: "Web Development",
    description:
      "A to-do list web application built with Next.js and Nest.js for final project Framework Programming.",
    link: "https://github.com/Rizqi1580/to-do-list-web",
  },
  {
    title: "Multiplayer Rock-Paper-Scissors",
    category: "Game and Networking",
    description:
      "A client-server multiplayer game that uses SMTP integration to send game email notifications.",
    link: "https://github.com/Rizqi1580/rps-multiplayer",
  },
  {
    title: "PlastiCraft",
    category: "Web Development",
    description:
      "A recycled crafts website built with Next.js to promote sustainable and creative products.",
    link: "https://github.com/tamamfb/PlastiCraft",
  },
  {
    title: "FinalProjectPBO-Tetris",
    category: "Desktop Game",
    description: "A Tetris game with GUI implementation in Java using object-oriented design principles.",
    link: "https://github.com/Rizqi1580/FinalProjectPBO-Tetris",
  },
  {
    title: "Electricity Demand Prediction",
    category: "Data Science",
    description: "Predictive analysis of electricity demand using Random Forest and feature-driven modeling.",
    link: "https://medium.com/@rizqiarrasyid08/predictive-analysis-on-electricity-demand-75566131b02c",
  },
];

const experiences = [
  {
    role: "Web Development Intern",
    organization: "PT. Aptikma Teknologi Indonesia",
    period: "2025 - 2026",
    highlights: [
      "Worked as a Backend Developer in the development of company projects using PHP and Laravel framework.",
      "Used GitLab for version control, collaboration, and code management.",
      "Collaborated with team members to implement features based on project requirements.",
    ],
  },
  {
    role: "Staff of Student Resource Development",
    organization: "Himpunan Mahasiswa Teknik Computer-Informatika ITS",
    period: "2025",
    highlights: [
      "Welcoming new students to the ITS Informatics Engineering department.",
      "Training students' organizational and leadership skills.",
      "Nurturing individual student potential through guided activities.",
    ],
  },
  {
    role: "Vice Project Officer Internal",
    organization: "Schematics ITS",
    period: "2025",
    highlights: [
      "Managing internal coordination across divisions.",
      "Ensuring event execution aligns with planning and timeline.",
      "Overseeing internal preparation and implementation details.",
    ],
  },
  {
    role: "Chief Marketing Officer",
    organization: "ANJEMIN ITS",
    period: "2024",
    highlights: [
      "Anjemin's Instagram has reached 12,448 accounts, garnered impressions on 42,377 accounts, generated 2,349 content interactions and 1,502 reel interactions, recorded 3,384 profile activities, and had 3,369 profile visitors.",
      "Achieved a total of 41,502+ views on Anjemin's Tiktok.",
      "Reaching 8 campuses in Indonesia during the Anjemin's campus roadshow event",
    ],
  }
];

export default function Home() {
  const year = new Date().getFullYear();

  return (
    <div className="site-shell">
      <main>
        <section className="intro-screen">
          <div className="intro-inner reveal delay-1">
            <div className="profile-photo-frame">
              <Image
                src="/profile.png"
                alt="Profile photo of Rizqi Ar Rasyid"
                width={240}
                height={240}
                className="profile-photo"
                priority
              />
            </div>
            <h1>
              Hi, I&apos;m <span>Rizqi Ar Rasyid</span>
            </h1>
            <p className="intro-description">
              Informatics Engineering student focused on web development, Artificial Intelligence, and data analytics.
            </p>
            <div className="social-buttons">
              {socialLinks.map((link) => (
                <a key={link.label} className="social-button" href={link.href} target="_blank" rel="noreferrer">
                  {link.label}
                </a>
              ))}
            </div>
          </div>
        </section>

        <section className="about-screen">
          <div className="about-grid">
            <article className="glass-card reveal delay-1">
              <p className="eyebrow">ABOUT ME</p>
              <h2>About Me</h2>
              <p>
                I am an Informatics Engineering student at Institut Teknologi Sepuluh Nopember with strong curiosity
                and a growth mindset. I enjoy turning ideas into digital products and using data to make better
                decisions.
              </p>
              <p>
                Beyond technical work, I value communication, teamwork, and leadership through student organizations
                and project coordination.
              </p>
            </article>

            <article className="glass-card reveal delay-2">
              <p className="eyebrow">EDUCATION HISTORY</p>
              <h2>Education</h2>
              <ul className="education-list">
                {educationHistory.map((item) => (
                  <li key={item.institution} className="education-item">
                    <h3>{item.major}</h3>
                    <p>{item.institution}</p>
                    <span>{item.period}</span>
                  </li>
                ))}
              </ul>
            </article>
          </div>
        </section>

        <section className="projects-screen">
          <div className="projects-head reveal delay-1">
            <h2>Projects</h2>
          </div>
          <div className="projects-grid">
            {projects.map((project) => (
              <article key={project.title} className="project-card reveal delay-2">
                <p className="project-category">{project.category}</p>
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <a href={project.link} target="_blank" rel="noreferrer">
                  View Project
                </a>
              </article>
            ))}
          </div>
        </section>

        <section className="experience-screen">
          <div className="experience-head reveal delay-1">
            <h2>Experience</h2>
          </div>
          <div className="experience-list">
            {experiences.map((experience) => (
              <article key={experience.role} className="experience-card reveal delay-2">
                <h3>{experience.role}</h3>
                <p className="experience-meta">
                  {experience.organization} | {experience.period}
                </p>
                <ul className="experience-points">
                  {experience.highlights.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>
      </main>

      <footer className="footer">{year} Rizqi Ar Rasyid. Built with Next.js.</footer>
    </div>
  );
}
