import Image from "next/image";
import { company, leadership, services } from "@/data/site";
import { SiteHeader } from "@/components/site-header";
import { InquiryForm } from "@/components/inquiry-form";

type ServiceIconName = (typeof services)[number]["icon"];

function SectionIntro({
  eyebrow,
  title,
  description,
  light = false,
  titleId,
}: {
  eyebrow: string;
  title: string;
  description?: string;
  light?: boolean;
  titleId?: string;
}) {
  return (
    <div className={`section-intro${light ? " section-intro--light" : ""}`}>
      <p className="eyebrow">{eyebrow}</p>
      <h2 id={titleId}>{title}</h2>
      {description ? <p className="section-intro__description">{description}</p> : null}
    </div>
  );
}

function ServiceIcon({ kind }: { kind: ServiceIconName }) {
  const common = {
    fill: "none",
    stroke: "currentColor",
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    strokeWidth: 1.5,
  };

  return (
    <svg aria-hidden="true" viewBox="0 0 48 48" {...common}>
      {kind === "capacitor" ? (
        <><path d="M24 6v12m0 12v12M12 18h24v12H12z" /><path d="M16 22h16m-16 4h16" /></>
      ) : null}
      {kind === "substation" ? (
        <><path d="M7 39h34M11 39V17h26v22M17 17V9h14v8M8 13h32M14 23h20M16 29h16M18 34h12" /><path d="M24 9V5" /></>
      ) : null}
      {kind === "line" ? (
        <><path d="m10 40 7-31 7 31m-12-21h10m-12 8h14m-15 8h16M31 11h9m-6 0v26m-3 0h7" /><path d="M6 16c8 5 17 5 27-2" /></>
      ) : null}
      {kind === "railway" ? (
        <><path d="m15 7 7 34m11-34-7 34M13 15h23m-21 9h19m-17 9h15M9 41h30" /><path d="M7 12h5m24 0h5" /></>
      ) : null}
      {kind === "hdd" ? (
        <><path d="M7 34h34M10 39h28M14 34V19h18v15M19 19v-7h9v7M32 24h7l3 10" /><path d="M6 28h8m-2-4 4 4-4 4M20 25h7m-7 5h7" /></>
      ) : null}
    </svg>
  );
}

export function HeroSection() {
  return (
    <section aria-labelledby="hero-title" className="hero" id="home">
      <Image
        alt="High-voltage transmission lines crossing the evening sky"
        className="hero__image"
        fill
        priority
        sizes="100vw"
        src="/images/transmission-at-dusk.jpeg"
      />
      <div aria-hidden="true" className="hero__shade" />
      <SiteHeader />
      <div className="site-container hero__content">
        <p className="eyebrow eyebrow--hero">Power infrastructure · Engineering works</p>
        <h1 id="hero-title">Building the connections that <em>power progress.</em></h1>
        <p className="hero__summary">
          Electrical infrastructure and engineering construction for the systems that keep communities and industry moving.
        </p>
        <div className="hero__actions">
          <a className="button button--primary" href="#contact">Discuss Your Project <span aria-hidden="true">↗</span></a>
          <a className="button button--text" href="#services">Explore Our Services <span aria-hidden="true">↓</span></a>
        </div>
        <div className="hero__location"><span className="hero__location-mark" /> {company.location}</div>
      </div>
      <div aria-hidden="true" className="hero__index">SL / 01</div>
    </section>
  );
}

export function AboutSection() {
  return (
    <section aria-labelledby="about-title" className="section about-section" id="about">
      <div className="site-container about-grid">
        <div className="about-copy">
          <SectionIntro
            description="SHREE LEELA – Engineering Construction & Works is an electrical infrastructure and engineering construction company based in Khandwa, Madhya Pradesh, India."
            eyebrow="About SHREE LEELA"
            title="Engineering the power infrastructure."
            titleId="about-title"
          />
          <p className="about-copy__note">
            With 10 years of experience, the company works across substations, transmission lines, capacitor banks and specialized crossings.
          </p>
          <a className="button button--text about-services-link" href="#services">
            Explore Our Services <span aria-hidden="true">↗</span>
          </a>
          <div className="about-leadership">
            <h3>Engineering leadership</h3>
            <ul>
              {leadership.map((leader) => (
                <li key={leader.name}>
                  <span>{leader.name}</span>
                  <span>{leader.role}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <figure className="about-visual">
          <Image
            alt="Electrical substation with transformers and transmission structures at sunset"
            className="about-visual__image"
            fill
            sizes="(max-width: 760px) 100vw, 48vw"
            src="/images/about-substation.png"
          />
          <span aria-hidden="true" className="about-visual__frame" />
          <figcaption className="about-visual__caption">
            <span>10</span>
            <span>Years of Experience</span>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}

export function ServicesSection() {
  return (
    <section aria-labelledby="services-title" className="section services-section" id="services">
      <div className="site-container">
        <div className="services-heading">
          <SectionIntro
            description="Specialized electrical infrastructure and engineering construction services, delivered across key parts of the power network."
            eyebrow="What we do"
            title="Expertise across the network."
            titleId="services-title"
          />
          <span aria-hidden="true" className="services-heading__marker">01—05</span>
        </div>
        <div className="service-grid">
          {services.map((service) => (
            <article className="service-card" key={service.number}>
              <div className="service-card__top"><span>{service.number}</span><ServiceIcon kind={service.icon} /></div>
              <div className="service-card__body">
                <h3>{service.title}</h3>
                <p>{service.description}</p>
              </div>
              <a aria-label={`Discuss ${service.title}`} className="service-card__link" href="#contact"><span>Discuss this service</span><span aria-hidden="true">↗</span></a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function ProjectsSection() {
  return (
    <section aria-labelledby="projects-title" className="section projects-section" id="projects">
      <div className="site-container">
        <SectionIntro
          description="A portfolio of verified project work will be added as project details and photographs become available."
          eyebrow="Project work"
          light
          title="Infrastructure is built one connection at a time."
          titleId="projects-title"
        />
        <div className="projects-feature">
          <div className="projects-feature__art">
            <Image alt="Illustrative electrical infrastructure artwork; not a SHREE LEELA project photograph" className="projects-feature__image" fill sizes="(max-width: 760px) 100vw, 70vw" src="/images/grid-infrastructure.svg" />
            <span className="projects-feature__badge">Illustrative infrastructure visual</span>
          </div>
          <div className="projects-feature__caption">
            <div><span className="eyebrow">A considered approach</span><h3>Built around the requirements of each project.</h3></div>
            <p>Verified project details and photography will appear here when available.</p>
          </div>
        </div>
      </div>
    </section>
  );
}

export function StrengthsSection() {
  const strengths = [
    { number: "01", title: "A decade of experience", text: "10 years of experience in engineering construction and electrical works." },
    { number: "02", title: "Electrical infrastructure focus", text: "Work centered on power infrastructure, substations and electrical lines." },
    { number: "03", title: "Connected capabilities", text: "Five specialized service areas across erection, commissioning and crossings." },
    { number: "04", title: "Rooted in Khandwa", text: "Based in Khandwa, Madhya Pradesh, India." },
  ];

  return (
    <section aria-labelledby="strengths-title" className="section strengths-section">
      <div className="site-container strengths-grid">
        <div className="strengths-intro">
          <SectionIntro eyebrow="Why SHREE LEELA" title="Experience with a practical point of view." titleId="strengths-title" />
          <p>Electrical projects call for clear coordination across equipment, sites and infrastructure. SHREE LEELA brings focused experience to that work.</p>
        </div>
        <div className="strength-list">
          {strengths.map((item) => (
            <article className="strength-item" key={item.number}>
              <span className="strength-item__number">{item.number}</span>
              <div><h3>{item.title}</h3><p>{item.text}</p></div>
              <span aria-hidden="true" className="strength-item__arrow">↗</span>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function ContactSection() {
  return (
    <section aria-labelledby="contact-title" className="section contact-section" id="contact">
      <div className="site-container contact-grid">
        <div className="contact-copy">
          <p className="eyebrow eyebrow--hero">Start a conversation</p>
          <h2 id="contact-title">Let&apos;s discuss what you&apos;re building.</h2>
          <p>Share a little about your electrical infrastructure requirement. Reach out directly by phone or WhatsApp, or leave a message in the form.</p>
          <div className="contact-details">
            <a className="contact-detail" href={`tel:+${company.phoneInternational}`}><span className="contact-detail__label">Call us</span><span className="contact-detail__value">+91 {company.phone}</span><span aria-hidden="true">↗</span></a>
            <a className="contact-detail" href={`https://wa.me/${company.phoneInternational}`} rel="noreferrer" target="_blank"><span className="contact-detail__label">WhatsApp</span><span className="contact-detail__value">Start a conversation</span><span aria-hidden="true">↗</span></a>
            <div className="contact-detail"><span className="contact-detail__label">Find us</span><span className="contact-detail__value">{company.location}</span></div>
          </div>
        </div>
        <InquiryForm />
      </div>
    </section>
  );
}

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="site-container">
        <div className="site-footer__main">
          <a className="wordmark wordmark--footer" href="#home"><span className="wordmark__name">{company.name}</span><span className="wordmark__descriptor">Engineering Construction &amp; Works</span></a>
          <p>Electrical infrastructure and engineering construction.<br />Khandwa, Madhya Pradesh, India.</p>
          <nav aria-label="Footer navigation" className="site-footer__nav">
            <a href="#about">About</a><a href="#services">Services</a><a href="#projects">Projects</a><a href="#contact">Contact</a>
          </nav>
          <div className="site-footer__services"><span>Services</span>{services.map((service) => <a href="#services" key={service.number}>{service.title}</a>)}</div>
          <a className="site-footer__phone" href={`tel:+${company.phoneInternational}`}>+91 {company.phone}<span aria-hidden="true">↗</span></a>
        </div>
        <div className="site-footer__bottom"><span>© {company.name}. All rights reserved.</span><a href="#home">Back to top ↑</a></div>
      </div>
    </footer>
  );
}
