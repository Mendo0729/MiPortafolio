import { FaAws, FaLinkedinIn, FaLinux } from 'react-icons/fa'
import { SiOracle, SiReact, SiNodedotjs, SiGit, SiDocker, SiVmware, SiRender, SiNginx, SiPostgresql } from 'react-icons/si'
import { Database, Bot } from 'lucide-react'
import { motion, MotionConfig } from 'framer-motion'
import {
  ArrowRight,
  ArrowUp,
  ArrowUpRight,
  BookOpen,
  Code2,
  Download,
  Lightbulb,
  Mail,
  MapPin,
  Menu,
  MessageCircle,
  Phone,
  Rocket,
  Users,
  X,
} from 'lucide-react'
import { useEffect, useState } from 'react'
import logoImage from '../assets/web/logo.webp'
import cvUrl from '../assets/CV Abdiel Mendoza.pdf?url'
import closetImage from '../assets/web/closet.webp'
import heroImage from '../assets/web/hero-abdiel-animado.webp'
import bakeryImage from '../assets/web/Casita-Bakery.webp'
import sharedWalletImage from '../assets/web/sharedwallet.webp'
import coinpsiImage from '../assets/web/coinpsi.webp'
import htmlIcon from '../assets/icon/html5.png'
import cssIcon from '../assets/icon/css3.png'
import jsIcon from '../assets/icon/js.png'
import pythonIcon from '../assets/icon/python.png'
import javaIcon from '../assets/icon/java.png'
import sqlIcon from '../assets/icon/sql.png'
import githubIcon from '../assets/icon/github.png'
import emailIcon from '../assets/icon/correo.png'

const navItems = [
  ['Inicio', '#inicio'],
  ['Sobre mí', '#sobre-mi'],
  ['Proyectos', '#proyectos'],
  ['Experiencia', '#experiencia'],
  ['Certificaciones', '#certificaciones'],
  ['Habilidades', '#habilidades'],
  ['Contacto', '#contacto'],
]

const values = [
  { icon: Code2, title: 'Desarrollo', text: 'Creo aplicaciones web, automatizaciones y soluciones digitales funcionales y mantenibles.' },
  { icon: Rocket, title: 'Infraestructura', text: 'Administro plataformas empresariales on-premise y cloud con enfoque en continuidad y seguridad.' },
  { icon: Lightbulb, title: 'Integración', text: 'Combino desarrollo, datos e infraestructura para resolver necesidades reales del negocio.' },
]

const programmingLanguages = [
  { name: 'HTML', image: htmlIcon },
  { name: 'CSS', image: cssIcon },
  { name: 'JavaScript', image: jsIcon },
  { name: 'Python', image: pythonIcon },
  { name: 'Java', image: javaIcon },
  { name: 'SQL', image: sqlIcon },
]

const technologies = [
  ['Oracle Database', SiOracle, '#ff675c'],
  ['Oracle Cloud', SiOracle, '#ff675c'],
  ['AWS', FaAws, '#ffb341'],
  ['Linux', FaLinux, '#ffdb75'],
  ['Docker', SiDocker, '#49afff'],
  ['NGINX', SiNginx, '#49cd80'],
  ['PostgreSQL', SiPostgresql, '#80b7de'],
  ['React', SiReact, '#61dafb'],
  ['Node.js', SiNodedotjs, '#84cd69'],
  ['Git', SiGit, '#ff795f'],
  ['VMware', SiVmware, '#e2e2f2'],
  ['Render', SiRender, '#cbb7ff'],
].map(([name, icon, color]) => ({ name, icon, color }))

const credentials = [
  { title: 'AWS Certified AI Practitioner', issuer: 'Amazon Web Services', date: 'Dic. 2026', icon: FaAws, color: '#ffb341' },
  { title: 'Oracle Data Platform 2025 Certified Foundations Associate', issuer: 'Oracle', date: 'Oct. 2025', icon: SiOracle, color: '#ff776d' },
  { title: 'Oracle Cloud Infrastructure 2025 Certified AI Foundations Associate', issuer: 'Oracle', date: 'Oct. 2025', icon: SiOracle, color: '#ff776d' },
  { title: 'Oracle Cloud Infrastructure 2025 Certified Foundations Associate', issuer: 'Oracle', date: 'Oct. 2025', icon: SiOracle, color: '#ff776d' },
  { title: 'Linux Essentials', issuer: 'Linux', icon: FaLinux, color: '#ffdb75' },
]

const categories = ['Todos', 'Desarrollo web', 'Infraestructura y cloud', 'Bases de datos', 'Automatización']

const projects = [
  {
    title: 'Migración de AWS a OCI',
    categories: ['Infraestructura y cloud', 'Bases de datos'],
    description: 'Participé en la migración de una plataforma Oracle. Trabajé en la importación de la base de datos y en la configuración de WebLogic, Forms y Reports en OCI.',
    icon: Database,
    stack: ['Oracle Database', 'WebLogic', 'OCI'],
  },
  {
    title: 'Asistente personal en Telegram',
    categories: ['Automatización', 'Bases de datos'],
    description: 'Desarrollé un servicio que sincroniza tareas de Notion con PostgreSQL para consultar mi agenda desde Telegram. Lo despliego en mi servidor con Docker Compose.',
    icon: Bot,
    stack: ['Python', 'PostgreSQL', 'Docker'],
  },
  {
    title: 'Casita Bakery',
    categories: ['Desarrollo web'],
    description: 'Emprendimiento propio de repostería con presencia digital y sistema web para mostrar productos, recibir pedidos y facilitar la comunicación con los clientes.',
    image: bakeryImage,
    stack: ['Emprendimiento', 'E-commerce', 'Web'],
    site: 'https://casitabakery.online',
  },
  {
    title: 'SharedWallet',
    categories: ['Desarrollo web'],
    description: 'Aplicación web para administrar gastos y finanzas compartidas, registrar movimientos, organizar balances y facilitar el control financiero entre varios usuarios.',
    image: sharedWalletImage,
    stack: ['Finanzas', 'Aplicación web', 'Cloud'],
    site: 'https://sharedwallet.mendotech.lat',
  },
  {
    title: 'Coinpsi',
    categories: ['Desarrollo web'],
    description: 'Plataforma web corporativa orientada a presentar servicios, programas y recursos de psicología de forma clara, accesible y profesional para sus usuarios.',
    image: coinpsiImage,
    stack: ['Plataforma web', 'Servicios', 'Producción'],
    site: 'https://www.coinpsi.org',
  },
  {
    title: 'My Virtual Closet',
    categories: ['Desarrollo web'],
    description: 'Aplicación web progresiva para organizar prendas, crear outfits y gestionar un armario virtual desde el móvil o escritorio, incorporando procesamiento de imágenes y funciones asistidas por IA.',
    image: closetImage,
    stack: ['PWA', 'React', 'IA'],
    site: 'https://closet.mendotech.lat',
  },
]

const contactMethods = [
  {
    title: 'Correo electrónico',
    value: 'abdielmendoza2906@gmail.com',
    href: 'mailto:abdielmendoza2906@gmail.com',
    icon: <img src={emailIcon} alt="" />,
    className: 'email',
  },
  {
    title: 'WhatsApp',
    value: '+507 6888-3551',
    href: 'https://wa.me/50768883551',
    icon: <MessageCircle size={22} />,
    className: 'whatsapp',
    external: true,
  },
  {
    title: 'Teléfono',
    value: '+507 6888-3551',
    href: 'tel:+50768883551',
    icon: <Phone size={22} />,
    className: 'phone',
  },
  {
    title: 'LinkedIn',
    value: 'Abdiel Mendoza',
    href: 'https://www.linkedin.com/in/abdiel-mendoza-8b476b320/',
    icon: <FaLinkedinIn size={22} aria-hidden />,
    className: 'linkedin',
    external: true,
  },
  {
    title: 'GitHub',
    value: '@Mendo0729',
    href: 'https://github.com/Mendo0729',
    icon: <img src={githubIcon} alt="" />,
    className: 'github',
    external: true,
  },
]

function Label({ children }) {
  return <div className="section-label"><span />{children}</div>
}

function SkillGrid({ items }) {
  return (
    <div className="skills-grid">
      {items.map(skill => (
        <div className="skill-card" key={skill.name}>
          {skill.image ? <img src={skill.image} alt="" /> : <skill.icon size={34} color={skill.color} aria-hidden />}
          <span>{skill.name}</span>
        </div>
      ))}
    </div>
  )
}

export default function App() {
  const [category, setCategory] = useState('Todos')
  const visibleProjects = projects.filter(project => category === 'Todos' || project.categories.includes(category))
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('inicio')

  useEffect(() => {
    const sections = navItems
      .map(([, href]) => document.querySelector(href))
      .filter(Boolean)

    const observer = new IntersectionObserver(
      entries => {
        const visibleEntry = entries
          .filter(entry => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0]

        if (visibleEntry) setActiveSection(visibleEntry.target.id)
      },
      { rootMargin: '-24% 0px -58% 0px', threshold: 0 },
    )

    sections.forEach(section => observer.observe(section))
    return () => observer.disconnect()
  }, [])

  const handleNavClick = href => {
    setActiveSection(href.slice(1))
    setMenuOpen(false)
  }

  return (
    <MotionConfig reducedMotion="user"><div className="page-shell">
      <header className="topbar">
        <a href="#inicio" className="logo" aria-label="Inicio" onClick={() => handleNavClick('#inicio')}>
          <img src={logoImage} alt="Logo de Abdiel Mendoza" />
        </a>
        <nav className={menuOpen ? 'main-nav open' : 'main-nav'}>
          {navItems.map(([label, href]) => {
            const sectionId = href.slice(1)
            return (
              <a
                key={href}
                href={href}
                className={activeSection === sectionId ? 'active' : ''}
                onClick={() => handleNavClick(href)}
              >
                {label}
              </a>
            )
          })}
        </nav>
        <a className="cv-button desktop-cv" href={cvUrl} download="CV Abdiel Mendoza.pdf">
          Descargar CV <Download size={15} />
        </a>
        <button className="mobile-menu" onClick={() => setMenuOpen(!menuOpen)} aria-label={menuOpen ? 'Cerrar menú' : 'Abrir menú'} aria-expanded={menuOpen}>
          {menuOpen ? <X /> : <Menu />}
        </button>
      </header>

      <main>
        <section className="hero" id="inicio">
          <motion.div className="hero-content" initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .65 }}>
            <span className="hello">¡Hola! Soy</span>
            <h1>Abdiel Mendoza</h1>
            <h2>Analista de sistemas y desarrollador</h2>
            <p>Administro bases de datos Oracle e infraestructura en OCI y AWS. Desarrollo aplicaciones web y automatizo tareas de operación con Python y SQL.</p>
            <div className="hero-buttons">
              <a href="#proyectos" className="primary-button">Ver proyectos <ArrowRight size={17} /></a>
              <a href="#contacto" className="outline-button">Contáctame <Mail size={17} /></a>
              <a className="outline-button mobile-cv" href={cvUrl} download="CV Abdiel Mendoza.pdf">
                Descargar CV <Download size={17} />
              </a>
            </div>
            <div className="social-icons">
              <a href="https://github.com/Mendo0729" target="_blank" rel="noreferrer" aria-label="GitHub"><img src={githubIcon} alt="GitHub" /></a>
              <a href="https://www.linkedin.com/in/abdiel-mendoza-8b476b320/" target="_blank" rel="noreferrer" aria-label="LinkedIn"><FaLinkedinIn aria-hidden /></a>
              <a href="mailto:abdielmendoza2906@gmail.com" aria-label="Correo"><img src={emailIcon} alt="Correo" /></a>
              <a href="tel:+50768883551" aria-label="Llamar"><Phone size={20} /></a>
              <a href="https://wa.me/50768883551" target="_blank" rel="noreferrer" aria-label="WhatsApp"><MessageCircle size={20} /></a>
            </div>
          </motion.div>

          <motion.div className="hero-visual hero-illustration" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: .75, delay: .12 }}>
            <img src={heroImage} fetchPriority="high" alt="Ilustración de Abdiel Mendoza trabajando" />
          </motion.div>
        </section>

        <section className="about section-block" id="sobre-mi">
          <div className="about-copy">
            <Label>Sobre mí</Label>
            <h2>Desarrollo e infraestructura en un mismo perfil</h2>
            <p>En Solusoft administro, monitoreo y brindo soporte a plataformas Oracle en centros de datos y en la nube. Cuando una aplicación se vuelve lenta, reviso las consultas, los recursos del servidor y la conexión entre servicios para identificar la causa.</p>
            <p>Trabajo con Oracle Linux, ASM y Data Guard para mantener los datos disponibles y comprobar que las bases de contingencia estén sincronizadas.</p>
            <p>Como desarrollador independiente, creo aplicaciones con React y Python y me encargo de desplegarlas y mantenerlas.</p>
          </div>
          <div className="value-grid">
            {values.map(({ icon: Icon, title, text }) => (
              <article className="value-card" key={title}>
                <div className="icon-box"><Icon size={23} /></div>
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="projects section-block" id="proyectos">
          <Label>Proyectos</Label>
          <h2>Infraestructura, automatización y web</h2>
          <div className="project-filters" role="group" aria-label="Filtrar proyectos por categoría">
            {categories.map(item => (
              <button type="button" key={item} aria-pressed={category === item}
                onClick={() => setCategory(item)}>{item}</button>
            ))}
            <span role="status">{visibleProjects.length} {visibleProjects.length === 1 ? 'proyecto' : 'proyectos'}</span>
          </div>
          <div className="project-grid">
            {visibleProjects.map((project) => (
              <motion.article className="project-card" key={project.title} initial={{ y: 12 }} whileInView={{ y: 0 }} viewport={{ once: true }}>
                {project.icon ? (
                  <div className="project-cover system-cover" data-bot={project.icon === Bot} aria-hidden="true">
                    <project.icon size={64} strokeWidth={1.4} />
                  </div>
                ) : <img className="project-cover" data-logo={project.image === closetImage} src={project.image} alt="" loading="lazy" />}
                <div className="project-body">
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>
                  <div className="project-tags">{project.stack.map(tag => <span key={tag}>{tag}</span>)}</div>
                  {project.site && <div className="project-actions">
                    <a href={project.site} target="_blank" rel="noreferrer">Visitar sitio <ArrowUpRight size={16} /></a>
                  </div>}
                </div>
              </motion.article>
            ))}
          </div>
        </section>

        <section className="experience section-block" id="experiencia">
          <Label>Experiencia</Label>
          <h2>Mi trayectoria</h2>
          <div className="timeline">
            <div className="timeline-item">
              <span className="timeline-dot" />
              <div>
                <h3>Analista de Sistemas</h3>
                <p><strong>Solusoft · Jornada completa</strong></p>
                <p>Administración, soporte y monitoreo de plataformas tecnológicas empresariales en entornos on-premise y cloud. Gestión de Oracle Linux, Oracle Database, Oracle WebLogic Server, Oracle Forms & Reports, OCI y AWS.</p>
                <p>Participación en migraciones, implementaciones, actualizaciones, aplicación de parches, resolución de incidencias y soporte de soluciones de alta disponibilidad, Oracle ASM, Data Guard y middleware Oracle.</p>
              </div>
              <time>Sept. 2025 — actualidad</time>
            </div>
            <div className="timeline-item">
              <span className="timeline-dot" />
              <div>
                <h3>Desarrollador Freelancer</h3>
                <p><strong>Trabajo independiente</strong></p>
                <p>Desarrollo de aplicaciones web, automatizaciones y soluciones digitales para proyectos personales, pequeños negocios y clientes independientes. También realizo mantenimiento, soporte técnico, despliegues y mejoras evolutivas sobre sistemas existentes.</p>
              </div>
              <time>2022 — actualidad</time>
            </div>
            <div className="timeline-item">
              <span className="timeline-dot" />
              <div>
                <h3>Extractor de Datos</h3>
                <p><strong>Multipuntos Tecnologías S.A. · Jornada completa</strong></p>
                <p>Extracción y validación de datos geográficos utilizando software especializado, asegurando la integridad, precisión y calidad de la información recopilada.</p>
              </div>
              <time>Sept. 2024 — dic. 2024</time>
            </div>
          </div>
        </section>

        <section className="section-block" id="certificaciones">
          <Label>Certificaciones</Label>
          <h2>Cloud, datos e inteligencia artificial</h2>
          <div className="credential-grid">
            {credentials.map(({ title, issuer, date, icon: Icon, color }, index) => (
              <motion.article key={title} className="credential" initial={{ y: 12 }}
                whileInView={{ y: 0 }} viewport={{ once: true }} transition={{ delay: index * .05 }}>
                <div className="issuer-logo" style={{ color }}><Icon size={36} aria-hidden /></div>
                <div>
                  <span>{issuer}{date && ' · ' + date}</span>
                  <h3>{title}</h3>
                </div>
              </motion.article>
            ))}
          </div>
        </section>

        <section className="skills section-block" id="habilidades">
          <Label>Habilidades</Label>
          <h2>Conocimientos técnicos</h2>

          <div className="skill-group">
            <div className="skill-group-heading">
              <Code2 size={19} />
              <div>
                <h3>Lenguajes que manejo</h3>
                <p>Lenguajes utilizados para desarrollar interfaces, aplicaciones, automatizaciones y consultas de datos.</p>
              </div>
            </div>
            <SkillGrid items={programmingLanguages} />
          </div>

          <div className="skill-group">
            <div className="skill-group-heading">
              <BookOpen size={19} />
              <div>
                <h3>Tecnologías y plataformas</h3>
                <p>Frameworks, herramientas de desarrollo, plataformas cloud, bases de datos, virtualización y sistemas operativos con los que he trabajado.</p>
              </div>
            </div>
            <SkillGrid items={technologies} />
          </div>
        </section>

        <section className="contact section-block" id="contacto">
          <div className="contact-heading">
            <Label>Contacto</Label>
            <h2>Construyamos una solución</h2>
            <p>Estoy disponible para proyectos, colaboraciones y nuevas oportunidades. Puedes contactarme directamente por cualquiera de estos medios.</p>
            <div className="availability-badge"><Users size={17} /> Disponible para colaborar</div>
            <div className="location-note"><MapPin size={17} /> Colón, Panamá</div>
          </div>

          <div className="contact-grid">
            {contactMethods.map(method => (
              <a
                className={`contact-card ${method.className}`}
                href={method.href}
                key={method.title}
                target={method.external ? '_blank' : undefined}
                rel={method.external ? 'noreferrer' : undefined}
              >
                <span className="contact-card-icon">{method.icon}</span>
                <span className="contact-card-copy">
                  <strong>{method.title}</strong>
                  <small>{method.value}</small>
                </span>
                <ArrowUpRight className="contact-card-arrow" size={18} />
              </a>
            ))}
          </div>
        </section>
      </main>

      <footer>
        <span>© 2026 Abdiel Mendoza. Todos los derechos reservados.</span>
      </footer>
      <a className="back-top" href="#inicio" aria-label="Volver arriba"><ArrowUp size={17} /></a>
    </div></MotionConfig>
  )
}