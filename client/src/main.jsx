import React, { useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter, useParams, Routes, Route, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import './original.css';
import './app.css';

const fallback = {
  about: {
    name: 'Maurice Korletey',
    title: 'Software Engineer',
bio: "I'm Maurice Korletey, a Full-Stack Software Engineer based in Accra, Ghana. I enjoy building practical web applications and turning ideas into reliable, easy-to-use products. I work mainly with Node.js, React, PostgreSQL, and AWS, and I'm always looking for better ways to improve my skills, write cleaner code, and build software that solves real problems. You can reach me at korleteymaurice@gmail.com.",    profile_image: '/images/Melly.jpg',
    location: 'Accra, Ghana',
    email: 'korleteymaurice@gmail.com',
    github_url: 'https://github.com/korleteymaurice-netizen',
    linkedin_url: 'https://www.linkedin.com/in/korletey-maurice'
  },
  skills: [
    ['JavaScript', 'Frontend', 90],
    ['React', 'Frontend', 85],
    ['Node.js', 'Backend', 88],
    ['Express', 'Backend', 88],
    ['PostgreSQL', 'Database', 85],
    ['AWS', 'Cloud', 75],
    ['Git & GitHub', 'Tools', 90]
  ].map(([name, category, proficiency], i) => ({
    id: i,
    name,
    category,
    proficiency
  })),
  projects: [
    {
      id: '1',
      title: 'NSA Evaluation Appointment System',
      slug: 'nsa-evaluation-system',
      short_description:
        'A digital appointment and evaluation workflow for students and administrators.',
      case_study:
        'A full-stack platform that replaces manual appointment scheduling with structured student booking, admin scheduling and evaluation management.',
      technologies: ['Node.js', 'Express', 'PostgreSQL', 'EJS'],
      status: 'Completed',
      featured: true,
      image_url: '/images/nsa-system.png'
    },
    {
      id: '2',
      title: 'Expense Tracker',
      slug: 'expense-tracker',
      short_description:
        'Income, expense and financial summary application.',
      case_study:
        'A database-backed expense tracker with authentication, transaction management and dashboard summaries.',
      technologies: ['Node.js', 'Express', 'PostgreSQL'],
      status: 'Completed',
      featured: true
    },
    {
      id: '3',
      title: 'Student Management System',
      slug: 'student-management-system',
      short_description:
        'CRUD student management backed by PostgreSQL.',
      case_study:
        'A clean CRUD system for managing student records.',
      technologies: ['Node.js', 'PostgreSQL', 'JavaScript'],
      status: 'Completed'
    }
  ],
  experience: [],
  education: [],
  certifications: [],
  services: [
    {
      id: 1,
      title: 'Full Stack Development',
      description:
        'Responsive web applications with clean APIs, authentication and PostgreSQL.',
      icon: '01'
    },
    {
      id: 2,
      title: 'Backend Development',
      description:
        'Node.js and Express services designed around reliable data flows.',
      icon: '02'
    },
    {
      id: 3,
      title: 'Cloud & DevOps',
      description:
        'Practical AWS, deployment and serverless-ready architectures.',
      icon: '03'
    }
  ]
};

function readCachedData(key, fallbackValue) {
  try {
    const raw = localStorage.getItem(`portfolio:${key}`);
    return raw === null ? fallbackValue : JSON.parse(raw);
  } catch {
    return fallbackValue;
  }
}

function useData(key) {
  const fallbackValue = fallback[key] ?? [];
  const [data, setData] = useState(() =>
    readCachedData(key, fallbackValue)
  );

  useEffect(() => {
    setData(readCachedData(key, fallbackValue));
  }, [key]);

  return data;
}

function Theme() {
  const [dark, setDark] = useState(
    () => localStorage.getItem('oc-theme') !== 'light'
  );

  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark);
    document.documentElement.dataset.theme = dark ? 'dark' : 'light';
    localStorage.setItem('oc-theme', dark ? 'dark' : 'light');
  }, [dark]);

  return (
    <button
      className="theme-btn"
      onClick={() => setDark((value) => !value)}
      aria-label="Toggle theme"
    >
      {dark ? '☀' : '◐'}
    </button>
  );
}

function getInitials(name = 'Portfolio') {
  return (
    (name || 'Portfolio')
      .split(/\s+/)
      .filter(Boolean)
      .slice(0, 2)
      .map((x) => x[0])
      .join('')
      .toUpperCase() || 'P'
  );
}

function resolveImageUrl(url) {
  if (!url) return '';
  if (/^(https?:|data:|blob:)/i.test(url)) return url;
  if (url.startsWith('/uploads')) return url;
  if (url.startsWith('/')) return `${window.location.origin}${url}`;
  return url;
}

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const links = [
    ['/', 'Home'],
    ['/about', 'About'],
    ['/skills', 'Skills'],
    ['/experience', 'Experience'],
    ['/projects', 'Projects'],
    ['/services', 'Services'],
    ['/contact', 'Contact']
  ];

  return (
    <nav className="oc-nav">
      <div className="oc-nav-inner">
        <Link
          to="/"
          className="logo"
          onClick={() => setMenuOpen(false)}
        >
          <span
            className="brand-mark"
            aria-label="Home"
          ></span>
        </Link>

        <div className={`nav-links ${menuOpen ? 'mobile-open' : ''}`}>
          {links.map(([u, l]) => (
            <Link
              key={u}
              to={u}
              onClick={() => setMenuOpen(false)}
            >
              {l}
            </Link>
          ))}
        </div>

        <div className="nav-actions">
          <Theme />

          <button
            className={`mobile-menu-btn ${
              menuOpen ? 'active' : ''
            }`}
            onClick={() => setMenuOpen((value) => !value)}
            aria-label={
              menuOpen
                ? 'Close navigation menu'
                : 'Open navigation menu'
            }
            aria-expanded={menuOpen}
          >
            <span></span>
            <span></span>
            <span></span>
          </button>
        </div>
      </div>
    </nav>
  );
}

function Shell({ children }) {
  return (
    <>
      <Navbar />
      <main>{children}</main>
      <footer className="footer">
        © {new Date().getFullYear()} • Built with React
      </footer>
    </>
  );
}

const fade = {
  initial: { opacity: 0, y: 20 },
  animate: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55 }
  }
};

function Section({ title, kicker, children }) {
  return (
    <section className="section">
      <div className="container">
        <motion.div {...fade}>
          <div className="kicker">{kicker}</div>
          <h2>{title}</h2>
        </motion.div>

        {children}
      </div>
    </section>
  );
}

function Stat({ n, l }) {
  return (
    <div className="stat glass">
      <strong>{n}</strong>
      <span>{l}</span>
    </div>
  );
}

function ProjectCard({ p }) {
  return (
    <motion.article
      className="glass project-card"
      whileHover={{ y: -5 }}
    >
      {p.image_url && (
        <div className="project-card-image">
          <img
            src={resolveImageUrl(p.image_url)}
            alt={`${p.title} - software project by Maurice Korletey`}
          />
        </div>
      )}

      <div className="project-top">
        <span>{p.status}</span>
        {p.featured && <b>Featured</b>}
      </div>

      <h3>{p.title}</h3>

      <p>{p.short_description}</p>

      <div className="tags">
        {(p.technologies || []).map((t) => (
          <span key={t}>{t}</span>
        ))}
      </div>

      <Link
        to={'/projects/' + p.slug}
        className="text-link"
      >
        View case study →
      </Link>
    </motion.article>
  );
}

function Home() {
  const about = useData('about');
  const projects = useData('projects');
  const skills = useData('skills');
  const services = useData('services');

  return (
    <Shell>
      <section className="hero">
        <div className="hero-copy">
          <div className="kicker">
            SOFTWARE ENGINEER · CLOUD · SECURITY
          </div>

          <motion.h1 {...fade}>
            Full-Stack Software Engineer building{' '}
            <span>useful web applications.</span>
          </motion.h1>

          <p>{about.bio}</p>

          <div className="actions">
            <Link
              className="btn primary"
              to="/projects"
            >
              Explore projects
            </Link>

            <Link
              className="btn ghost"
              to="/contact"
            >
              Let's connect
            </Link>
          </div>

          <div className="tech-orbit">
            {['React', 'Node.js', 'PostgreSQL', 'AWS', 'Git'].map(
              (x, i) => (
                <span
                  style={{ '--i': i }}
                  key={x}
                >
                  {x}
                </span>
              )
            )}
          </div>
        </div>

        <div className="hero-card glass">
          {about.profile_image ? (
            <img
              src={resolveImageUrl(about.profile_image)}
              alt={`${about.name} - Full-Stack Software Engineer`}
            />
          ) : (
            <div className="avatar-badge">
              {getInitials(about.name)}
            </div>
          )}

          <div>
            <strong>{about.name}</strong>
            <small>{about.title}</small>
          </div>
        </div>
      </section>

      <Section
        kicker="ABOUT"
        title="About Maurice Korletey"
      >
        <div className="split">
          <div className="glass card">
            <p>{about.bio}</p>

            <div className="mini-grid">
              <span>
                Location
                <strong>{about.location}</strong>
              </span>

              <span>
                Focus
                <strong>Full Stack</strong>
              </span>
            </div>
          </div>

          <div className="stats">
            <Stat
              n={projects.length}
              l="Projects"
            />

            <Stat
              n={skills.length}
              l="Skills"
            />

            <Stat
              n={services.length}
              l="Services"
            />

            <Stat
              n="24/7"
              l="Curiosity"
            />
          </div>
        </div>
      </Section>

      <Section
        kicker="SELECTED WORK"
        title="Projects"
      >
        <div className="project-grid">
          {projects
            .filter((p) => p.published !== false)
            .slice(0, 3)
            .map((p) => (
              <ProjectCard
                p={p}
                key={p.id}
              />
            ))}
        </div>
      </Section>

      
    </Shell>
  );
}

function About() {
  const a = useData('about');

  return (
    <Shell>
      <Section
        kicker="ABOUT ME"
        title={a.title}
      >
        <div className="profile-layout">
          {a.profile_image ? (
            <img
              className="profile"
              src={resolveImageUrl(a.profile_image)}
              alt={`${a.name} - Full-Stack Software Engineer`}
            />
          ) : (
            <div className="profile-badge">
              {getInitials(a.name)}
            </div>
          )}

          <div className="glass card">
            <h3>{a.name}</h3>

            <p>{a.bio}</p>

            <p>
              {a.location} · {a.email}
            </p>

            <div className="actions">
              <a
                className="btn ghost"
                href={a.github_url || '#'}
                target="_blank"
                rel="noreferrer"
              >
                GitHub
              </a>

              <a
                className="btn ghost"
                href={a.linkedin_url || '#'}
                target="_blank"
                rel="noreferrer"
              >
                LinkedIn
              </a>
            </div>
          </div>
        </div>
      </Section>
    </Shell>
  );
}

function Skills() {
  const skills = useData('skills');
  const groups = [
    ...new Set(skills.map((s) => s.category))
  ];

  return (
    <Shell>
      <Section
        kicker="CAPABILITIES"
        title="Skills"
      >
        <div className="skill-groups">
          {groups.map((g) => (
            <div
              className="glass card"
              key={g}
            >
              <h3>{g}</h3>

              {skills
                .filter((s) => s.category === g)
                .map((s) => (
                  <div
                    className="skill"
                    key={s.id || s.name}
                  >
                    <div>
                      <span>{s.name}</span>
                      <b>{s.proficiency}%</b>
                    </div>

                    <div className="bar">
                      <i
                        style={{
                          width: `${s.proficiency}%`
                        }}
                      />
                    </div>
                  </div>
                ))}
            </div>
          ))}
        </div>
      </Section>
    </Shell>
  );
}

function Experience() {
  const items = useData('experience');

  return (
    <Shell>
      <Section
        kicker="JOURNEY"
        title="Experience"
      >
        <div className="timeline">
          {items.length ? (
            items.map((x) => (
              <div
                className="timeline-item"
                key={x.id}
              >
                <div className="dot" />

                <div className="glass card">
                  <span>
                    {x.start_date} —{' '}
                    {x.current
                      ? 'Present'
                      : x.end_date || 'Now'}
                  </span>

                  <h3>{x.job_title}</h3>

                  <b>{x.company}</b>

                  <p>{x.description}</p>

                  {(x.achievements || []).map(
                    (a) => (
                      <li key={a}>{a}</li>
                    )
                  )}
                </div>
              </div>
            ))
          ) : (
            <Empty
              text="I have hands-on experience building and maintaining full-stack web applications, developing backend APIs, working with PostgreSQL databases, implementing authentication and security, and deploying applications to cloud platforms. I have also worked on digital forensics and cybersecurity projects, as well as SAP and educational content development, giving me a strong combination of software engineering, cloud, security, and technical communication skills."
            />
          )}
        </div>
      </Section>
    </Shell>
  );
}

function Education() {
  const items = useData('education');

  return (
    <Shell>
      <Section
        kicker="EDUCATION"
        title="Education"
      >
        <div className="project-grid">
          {items.length ? (
            items.map((x) => (
              <div
                className="glass card"
                key={x.id}
              >
                <h3>{x.degree}</h3>

                <b>{x.institution}</b>

                <p>{x.field}</p>

                <span>
                  {x.start_date} — {x.end_date}
                </span>

                <p>{x.description}</p>
              </div>
            ))
          ) : (
            <Empty text="Education details coming soon." />
          )}
        </div>
      </Section>
    </Shell>
  );
}

function Certifications() {
  const items = useData('certifications');

  return (
    <Shell>
      <Section
        kicker="CERTIFICATIONS"
        title="Certifications"
      >
        <div className="project-grid">
          {items.length ? (
            items.map((x) => (
              <div
                className="glass card"
                key={x.id}
              >
                <h3>{x.name}</h3>

                <b>{x.issuer}</b>

                <p>{x.issue_date}</p>

                {x.credential_url && (
                  <a
                    className="text-link"
                    href={x.credential_url}
                    target="_blank"
                    rel="noreferrer"
                  >
                    Verify credential →
                  </a>
                )}
              </div>
            ))
          ) : (
            <Empty text="Certification details coming soon." />
          )}
        </div>
      </Section>
    </Shell>
  );
}

function Services() {
  const items = useData('services');

  return (
    <Shell>
      <Section
        kicker="SERVICES"
        title="How I help"
      >
        <p className="section-intro">
          I help businesses and teams turn ideas into reliable
          digital solutions by building responsive full-stack
          applications, scalable APIs, secure systems, and
          user-friendly interfaces. I combine software
          engineering, cloud technologies, cybersecurity, and
          problem-solving to create solutions that are
          practical, maintainable, and built to deliver real
          value.
        </p>

        <div className="service-grid">
          {items
            .filter((x) => x.published !== false)
            .map((x) => (
              <div
                className="glass service"
                key={x.id}
              >
                <span>{x.icon || '01'}</span>

                <h3>{x.title}</h3>

                <p>{x.description}</p>
              </div>
            ))}
        </div>
      </Section>
    </Shell>
  );
}

function Projects() {
  const items = useData('projects');

  return (
    <Shell>
      <Section
        kicker="PORTFOLIO"
        title="Projects"
      >
        <div className="project-grid">
          {items
            .filter((x) => x.published !== false)
            .map((p) => (
              <ProjectCard
                p={p}
                key={p.id}
              />
            ))}
        </div>
      </Section>
    </Shell>
  );
}

function ProjectDetails() {
  const { slug } = useParams();
  const projects = useData('projects');

  const project = projects.find(
    (p) => p.slug === slug
  );

  if (!project) {
    return <Empty />;
  }

  return (
    <Section
      eyebrow="Project"
      title={project.title}
      intro={project.short_description}
    >
      <div className="glass case-study">
        {project.image_url && (
          <div className="project-card-image">
            <img
              src={resolveImageUrl(project.image_url)}
              alt={`${project.title} - software project by Maurice Korletey`}
            />
          </div>
        )}

        <p>{project.case_study}</p>

        <div className="tags">
          {(project.technologies || []).map(
            (tech) => (
              <span key={tech}>{tech}</span>
            )
          )}
        </div>
      </div>
    </Section>
  );
}

function Contact() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const [state, setState] = useState('');

  const submit = async (e) => {
    e.preventDefault();
    setState('Sending…');

    const recipient = 'korleteymaurice@gmail.com';

    const body = `Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`;

    window.location.href =
      `mailto:${recipient}?subject=${encodeURIComponent(
        form.subject || 'Portfolio enquiry'
      )}&body=${encodeURIComponent(body)}`;

    setState('Your email app has been opened.');
  };

  return (
    <Shell>
      <Section
        kicker="CONTACT"
        title="Let's talk"
      >
        <div className="contact-layout">
          <div className="glass card">
            <h3>Have an idea?</h3>

            <p>
              Tell me what you are building, what problem you
              are solving and where you need help.
            </p>
          </div>

          <form
            className="glass form"
            onSubmit={submit}
          >
            {['name', 'email', 'subject'].map((k) => (
              <input
                key={k}
                required
                type={
                  k === 'email'
                    ? 'email'
                    : 'text'
                }
                placeholder={
                  k[0].toUpperCase() +
                  k.slice(1)
                }
                value={form[k]}
                onChange={(e) =>
                  setForm({
                    ...form,
                    [k]: e.target.value
                  })
                }
              />
            ))}

            <textarea
              required
              rows="7"
              placeholder="Message"
              value={form.message}
              onChange={(e) =>
                setForm({
                  ...form,
                  message: e.target.value
                })
              }
            />

            <button className="btn primary">
              Send message
            </button>

            <small>{state}</small>
          </form>
        </div>
      </Section>
    </Shell>
  );
}

function Empty({ text }) {
  return (
    <div className="glass card">
      <p>{text}</p>
    </div>
  );
}

class AppErrorBoundary extends React.Component {
  constructor(props) {
    super(props);

    this.state = {
      error: null
    };
  }

  static getDerivedStateFromError(error) {
    return {
      error
    };
  }

  render() {
    if (this.state.error) {
      return (
        <div className="admin-page">
          <div className="glass auth-card">
            <h2>Something went wrong</h2>

            <p>
              Please refresh the page. If the problem
              continues, check the browser console and
              server logs.
            </p>

            <button
              className="btn primary"
              onClick={() =>
                window.location.reload()
              }
            >
              Refresh
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

function App() {
  return (
    <Routes>
      <Route
        path="/"
        element={<Home />}
      />

      <Route
        path="/about"
        element={<About />}
      />

      <Route
        path="/skills"
        element={<Skills />}
      />

      <Route
        path="/experience"
        element={<Experience />}
      />

      <Route
        path="/education"
        element={<Education />}
      />

      <Route
        path="/certifications"
        element={<Certifications />}
      />

      <Route
        path="/projects"
        element={<Projects />}
      />

      <Route
        path="/projects/:slug"
        element={<ProjectDetails />}
      />

      <Route
        path="/services"
        element={<Services />}
      />

      <Route
        path="/contact"
        element={<Contact />}
      />

      <Route
        path="*"
        element={<Home />}
      />
    </Routes>
  );
}

createRoot(
  document.getElementById('root')
).render(
  <AppErrorBoundary>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </AppErrorBoundary>
);