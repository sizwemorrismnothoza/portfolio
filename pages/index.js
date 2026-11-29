import { useEffect } from 'react'
import Head from 'next/head'
import Image from 'next/image'
import Reveal from '../comps/Reveal'

const STACK = [
  'React',
  'Angular',
  'Next.js',
  'Node.js',
  'Express',
  'Java',
  'Spring Boot',
  'PostgreSQL',
  'MongoDB',
  'AWS',
  'CI/CD',
]

const EXPERIENCE = [
  {
    role: 'Full Stack Developer',
    company: 'Falcorp Technologies',
    dates: 'Feb 2025 – Present · Bryanston, Sandton',
    detail:
      'Angular interfaces, Node.js/Express APIs, PostgreSQL, AWS (EC2, S3, Lambda, RDS), authentication, Git/Bitbucket, and CI/CD.',
  },
  {
    role: 'Full Stack Developer',
    company: 'Muluma Management Consulting Group',
    dates: 'May 2023 – Feb 2025 · Centurion, Gauteng',
    detail: 'Delivered full stack solutions in a consulting environment across frontend and backend systems.',
  },
  {
    role: 'Full Stack Developer',
    company: 'Basic Code',
    dates: 'Feb 2020 – Apr 2023 · South Africa',
    detail: 'Built and maintained web applications across the stack for client and product work.',
  },
  {
    role: 'Software Test Engineer',
    company: 'Absa Group',
    dates: 'Feb 2018 – Jun 2018 · Johannesburg',
    detail:
      'Requirements review, Selenium test scripts, regression testing, documentation, and JIRA bug tracking.',
  },
  {
    role: 'Full Stack Developer',
    company: 'Reverside',
    dates: 'Apr 2017 – Jun 2018 · Sandton',
    detail:
      'HTML/CSS/JavaScript, AngularJS, Bootstrap, Java, Spring Boot, Hibernate, and SQL — including an e-commerce build.',
  },
]

const PROJECTS = [
  {
    name: 'Search 23',
    image: '/2 Search 23.png',
    alt: 'Search 23 app preview',
    description:
      'Business owners and professional service providers join with a monthly fee so users can browse and find services faster. Search 23 is a discovery platform — it does not own the listed businesses.',
    href: 'https://github.com/sizwemorrismnothoza/search-23',
  },
  {
    name: 'eThute',
    image: '/ethute logo.jpg',
    alt: 'eThute logo',
    description:
      'An online learning and tutoring platform that connects learners with tutors and provides quality learning content.',
    href: 'https://github.com/sizwemorrismnothoza/e-Thute',
  },
]

export default function Home() {
  useEffect(() => {
    if (typeof window === 'undefined') return
    const { hash } = window.location
    if (!hash) return
    const el = document.getElementById(hash.slice(1))
    if (el) {
      requestAnimationFrame(() => {
        el.scrollIntoView({ behavior: 'smooth' })
      })
    }
  }, [])

  return (
    <>
      <Head>
        <title>Sizwe Mnothoza | Full Stack Developer</title>
        <meta
          name="description"
          content="Full Stack Developer in Centurion, Gauteng — React, Angular, Node, and Java."
        />
      </Head>

      <section className="hero" id="top" aria-label="Introduction">
        <div className="hero-copy">
          <h1 className="hero-brand">
            Sizwe
            <br />
            Mnothoza
          </h1>
          <p className="hero-headline">
            React | Angular | Node | Java Full Stack Developer
          </p>
          <p className="hero-support">
            Building clean, scalable applications from Centurion, Gauteng —
            currently at Falcorp Technologies.
          </p>
          <div className="hero-actions">
            <a className="btn btn-primary" href="#projects">
              View work
            </a>
            <a className="btn btn-ghost" href="#contact">
              Contact
            </a>
          </div>
        </div>
        <div className="hero-visual" aria-hidden="true">
          <div className="hero-visual-frame">
            <Image
              className="hero-photo"
              src="/sizwe-profile-pic.jpg"
              alt=""
              fill
              sizes="(max-width: 900px) 100vw, 50vw"
              style={{ objectFit: 'cover', objectPosition: 'center top' }}
              priority
            />
          </div>
        </div>
      </section>

      <section className="section" id="about">
        <Reveal>
          <p className="section-label">About</p>
          <h2 className="section-title">Full stack, end to end</h2>
          <div className="about-grid">
            <div className="about-body">
              <p>
                I am a reliable and motivated Full Stack Developer who enjoys
                working both collaboratively and independently. With hands-on
                experience across the entire development stack, I focus on
                writing clean, efficient code and building scalable,
                user-centered applications.
              </p>
              <p>
                I am passionate about continuously learning new technologies,
                refining frontend and backend skills, and sharing knowledge
                with others. I thrive in dynamic environments where I can help
                solve real-world problems through technology.
              </p>
            </div>
            <div className="about-meta">
              <div className="meta-block">
                <h4>Location</h4>
                <p>Centurion, Gauteng, South Africa</p>
              </div>
              <div className="meta-block">
                <h4>Education</h4>
                <ul>
                  <li>HyperionDev — Full Stack Web Development (2022)</li>
                  <li>CTI Education Group — Diploma, IT (2016–2017)</li>
                  <li>ISTQB — Software Testing (2018)</li>
                </ul>
              </div>
              <div className="meta-block">
                <h4>Core stack</h4>
                <ul className="stack-list">
                  {STACK.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      <section className="section" id="experience">
        <Reveal>
          <p className="section-label">Experience</p>
          <h2 className="section-title">Where I&apos;ve built</h2>
          <p className="section-lead">
            Nearly a decade across product engineering, consulting, and quality
            — from Spring Boot services to Angular and React frontends on AWS.
          </p>
          <ol className="timeline">
            {EXPERIENCE.map((job) => (
              <li className="timeline-item" key={`${job.company}-${job.dates}`}>
                <h3 className="timeline-role">{job.role}</h3>
                <p className="timeline-company">{job.company}</p>
                <p className="timeline-dates">{job.dates}</p>
                <p>{job.detail}</p>
              </li>
            ))}
          </ol>
        </Reveal>
      </section>

      <section className="section" id="projects">
        <Reveal>
          <p className="section-label">Projects</p>
          <h2 className="section-title">Selected work</h2>
          <p className="section-lead">
            A few products I&apos;ve shipped — discovery, learning, and full
            stack delivery.
          </p>
          <div className="projects-list">
            {PROJECTS.map((project) => (
              <article className="project" key={project.name}>
                <div className="project-media">
                  <Image
                    src={project.image}
                    alt={project.alt}
                    width={680}
                    height={850}
                  />
                </div>
                <div>
                  <h3 className="project-name">{project.name}</h3>
                  <p className="project-desc">{project.description}</p>
                  <a
                    className="btn btn-ghost"
                    href={project.href}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    View on GitHub
                  </a>
                </div>
              </article>
            ))}
          </div>
        </Reveal>
      </section>

      <section className="section" id="contact">
        <Reveal>
          <div className="contact-panel">
            <div>
              <p className="section-label">Contact</p>
              <h2 className="section-title">Let&apos;s connect</h2>
              <p className="section-lead">
                Open to collaborating on full stack work — React, Angular,
                Node, and Java.
              </p>
            </div>
            <ul className="contact-links">
              <li>
                <a href="tel:+27649257264">
                  <span>Phone</span>
                  064 925 7264
                </a>
              </li>
              <li>
                <a href="mailto:sizwemorrismnothoza50@gmail.com">
                  <span>Email</span>
                  sizwemorrismnothoza50@gmail.com
                </a>
              </li>
              <li>
                <a
                  href="https://www.linkedin.com/in/sizwe-mnothoza-551b53127"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span>LinkedIn</span>
                  sizwe-mnothoza-551b53127
                </a>
              </li>
              <li>
                <a
                  href="https://github.com/sizwemorrismnothoza"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span>GitHub</span>
                  sizwemorrismnothoza
                </a>
              </li>
            </ul>
          </div>
        </Reveal>
      </section>
    </>
  )
}
