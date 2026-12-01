import { useEffect, type ReactNode } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";

const iconShapes: Record<string, ReactNode> = {
  "arrow-right": <path d="M5 12h14m-7-7 7 7-7 7" />,
  "arrow-up": <path d="M12 19V5m-7 7 7-7 7 7" />,
  "arrow-up-right": <path d="M7 17 17 7M7 7h10v10" />,
  brain: <><path d="M12 18V5a3 3 0 0 0-5.8-1A4 4 0 0 0 4 11a4 4 0 0 0 2 7.5A3.5 3.5 0 0 0 12 18Z" /><path d="M12 18V5a3 3 0 0 1 5.8-1A4 4 0 0 1 20 11a4 4 0 0 1-2 7.5A3.5 3.5 0 0 1 12 18ZM8 9h.01M16 9h.01M8 14h.01M16 14h.01" /></>,
  calendar: <><rect x="3" y="5" width="18" height="16" rx="2" /><path d="M16 3v4M8 3v4M3 11h18" /></>,
  check: <path d="m5 12 4 4L19 6" />,
  cloud: <path d="M20 16.2A4.5 4.5 0 0 0 18 7.5a6 6 0 0 0-11.6 1.8A4 4 0 0 0 7 17h12" />,
  code: <><path d="m16 18 6-6-6-6M8 6l-6 6 6 6m5-16-2 20" /></>,
  cpu: <><rect x="5" y="5" width="14" height="14" rx="2" /><path d="M9 9h6v6H9zM9 1v4m6-4v4M9 19v4m6-4v4M19 9h4m-4 6h4M1 9h4m-4 6h4" /></>,
  globe: <><circle cx="12" cy="12" r="10" /><path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10Z" /></>,
  linkedin: <><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6ZM2 9h4v12H2z" /><circle cx="4" cy="4" r="2" /></>,
  map: <><path d="m3 6 6-3 6 3 6-3v15l-6 3-6-3-6 3zM9 3v15m6-12v15" /></>,
  menu: <><path d="M4 6h16M4 12h16M4 18h16" /></>,
  mic: <><rect x="9" y="2" width="6" height="12" rx="3" /><path d="M5 10v2a7 7 0 0 0 14 0v-2m-7 9v3m-4 0h8" /></>,
  network: <><circle cx="12" cy="5" r="3" /><circle cx="5" cy="19" r="3" /><circle cx="19" cy="19" r="3" /><path d="m10.5 7.5-4 8.5m7-8.5 4 8.5M8 19h8" /></>,
  pin: <><path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" /><circle cx="12" cy="10" r="2.5" /></>,
  rocket: <><path d="M4.5 16.5c-1.5 1.3-2 5-2 5s3.7-.5 5-2c1.3-1.5.8-3.5-.5-4.5s-3-0-4 1.5Z" /><path d="m12 15-3-3a22 22 0 0 1 2-3c3-4 7-5 11-6-1 4-2 8-6 11a22 22 0 0 1-4 2Z" /><path d="M9 12H5l-2 3m9 0v4l3 2" /><circle cx="15" cy="9" r="1" /></>,
  shield: <><path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Z" /><path d="m9 12 2 2 4-4" /></>,
  sparkles: <><path d="m12 3 1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3Z" /><path d="m19 14 .9 2.1L22 17l-2.1.9L19 20l-.9-2.1L16 17l2.1-.9L19 14ZM5 3l.7 1.8L7.5 5.5l-1.8.7L5 8l-.7-1.8L2.5 5.5l1.8-.7L5 3Z" /></>,
  users: <><path d="M16 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2m16 0v-2a4 4 0 0 0-3-3.9M14 3.1a4 4 0 0 1 0 7.8" /><circle cx="10" cy="7" r="4" /></>,
  x: <><path d="M18.9 2H22l-6.8 7.8L23.2 22h-6.3L12 14.8 5.7 22H2.5l7.3-8.4L2 2h6.5l4.4 6.6L18.9 2Z" /></>,
};

function Icon({ name }: { name: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
      {iconShapes[name] ?? iconShapes["sparkles"]}
    </svg>
  );
}

const topics = [
  { icon: "brain", number: "01", name: "Artificial intelligence", detail: "From frontier models to practical, responsible systems." },
  { icon: "cpu", number: "02", name: "Machine learning", detail: "Ideas that turn data into decisions and momentum." },
  { icon: "code", number: "03", name: "Future of the web", detail: "Building the next generation of digital experiences." },
  { icon: "shield", number: "04", name: "Cybersecurity", detail: "Trust, resilience and a safer connected world." },
  { icon: "cloud", number: "05", name: "Cloud computing", detail: "The infrastructure powering ambitious ideas." },
  { icon: "sparkles", number: "06", name: "Emerging technology", detail: "A first look at what comes next." },
];

const schedule = [
  { time: "09:00 AM", title: "Registration & Welcome Coffee", description: "Attendee check-in and networking", type: "Welcome", icon: "users" },
  { time: "09:45 AM", title: "Opening Ceremony", description: "Welcome address and conference introduction", type: "Opening", icon: "mic" },
  { time: "10:15 AM", title: "Keynote: Future of AI", description: "Exploring the next generation of artificial intelligence", type: "Keynote", icon: "brain" },
  { time: "11:00 AM", title: "AI & Machine Learning", description: "Practical applications and innovations", type: "Session", icon: "cpu" },
  { time: "12:00 PM", title: "Cloud & Cybersecurity", description: "Building secure digital infrastructure", type: "Session", icon: "shield" },
  { time: "01:00 PM", title: "Networking Lunch", description: "Networking and refreshments", type: "Networking", icon: "users" },
  { time: "02:00 PM", title: "Future of Web Development", description: "Modern web technologies and development trends", type: "Session", icon: "code" },
  { time: "03:00 PM", title: "Startup Innovation Panel", description: "Entrepreneurship and technology-driven businesses", type: "Panel", icon: "network" },
  { time: "04:00 PM", title: "Live Technology Workshop", description: "Interactive hands-on technology session", type: "Workshop", icon: "cpu" },
  { time: "05:00 PM", title: "Closing Ceremony", description: "Awards, acknowledgements and closing remarks", type: "Closing", icon: "sparkles" },
];

const speakers = [
  { name: "Dr. Arjun Mehta", role: "AI Research Scientist", company: "Centre for Responsible AI", image: "arjun-mehta", bio: "Arjun explores how foundational AI can solve meaningful problems while keeping people at the centre." },
  { name: "Sarah Williams", role: "Cloud Solutions Architect", company: "Northstar Cloud", image: "sarah-williams", bio: "Sarah designs resilient cloud platforms for teams building products at global scale." },
  { name: "Rahul Verma", role: "Cybersecurity Specialist", company: "Sentinel Labs", image: "rahul-verma", bio: "Rahul helps organisations make security an everyday part of building, not an afterthought." },
  { name: "Emily Carter", role: "Technology Entrepreneur", company: "Foundry Ventures", image: "emily-carter", bio: "Emily backs bold founders turning emerging technology into ideas people can use." },
  { name: "Daniel Kim", role: "Machine Learning Engineer", company: "Open Systems Studio", image: "daniel-kim", bio: "Daniel builds practical machine-learning systems that make complex work feel simple." },
  { name: "Priya Sharma", role: "Full Stack Development Expert", company: "Digital Futures Lab", image: "priya-sharma", bio: "Priya creates accessible, human-first web experiences and mentors the next generation of builders." },
];

const highlights = [
  { icon: "mic", number: "01", title: "Expert-led keynotes", copy: "Big ideas and hard-won lessons from the people moving technology forward." },
  { icon: "cpu", number: "02", title: "Hands-on workshops", copy: "Get closer to the tools and techniques shaping tomorrow's products." },
  { icon: "users", number: "03", title: "Meaningful connections", copy: "Meet makers, researchers and leaders who are asking the same questions." },
  { icon: "rocket", number: "04", title: "Startup conversations", copy: "Fresh perspectives on turning ambitious concepts into real businesses." },
  { icon: "sparkles", number: "05", title: "Live demonstrations", copy: "See emerging ideas move beyond the slide deck and into the world." },
  { icon: "globe", number: "06", title: "Industry insight", copy: "Leave with a clearer view of where the technology landscape is heading." },
];

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "InnoTech 2025 | Technology Conference in New Delhi" },
      { name: "description", content: "Join innovators, researchers and industry leaders for InnoTech 2025, a one-day international technology conference in New Delhi." },
      { property: "og:title", content: "InnoTech 2025 | Technology Conference in New Delhi" },
      { property: "og:description", content: "A day of ideas, people and technology shaping what comes next. 15 December 2025 · New Delhi, India." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      { rel: "stylesheet", href: "https://fonts.googleapis.com/css2?family=Manrope:wght@400;500;600;700;800&family=Space+Grotesk:wght@400;500;600;700&display=swap" },
    ],
  }),
  component: Index,
});

export function Index() {
  useEffect(() => {
    const script = document.createElement("script");
    script.src = "/conference.js";
    script.dataset["conferenceInteractions"] = "true";
    script.defer = true;
    document.body.appendChild(script);
    return () => script.remove();
  }, []);

  return (
    <div className="conference-site">
      <a className="skip-link" href="#main-content">Skip to content</a>
      <header className="site-header" data-header>
        <div className="nav-shell">
          <a className="brand" href="#home" aria-label="InnoTech 2025 home">
            <span className="brand-mark" aria-hidden="true"><span /><span /><span /></span>
            <span className="brand-name">INNO<span>TECH</span></span>
            <span className="brand-year">25</span>
          </a>
          <nav className="desktop-nav" aria-label="Main navigation">
            <a href="#home" data-nav-link>Home</a>
            <a href="#about" data-nav-link>About</a>
            <a href="#schedule" data-nav-link>Schedule</a>
            <a href="#speakers" data-nav-link>Speakers</a>
            <a href="#registration" data-nav-link>Registration</a>
          </nav>
          <div className="nav-actions">
            <Button type="button" variant="ghost" size="icon" className="theme-toggle" data-theme-toggle aria-label="Switch to light theme" title="Switch to light theme">
              <span className="theme-sun"><Icon name="sparkles" /></span>
              <span className="theme-moon"><Icon name="sparkles" /></span>
            </Button>
            <Button asChild className="nav-register-button"><a href="#registration">Register now <Icon name="arrow-up-right" /></a></Button>
            <Button type="button" variant="ghost" size="icon" className="menu-toggle" data-menu-toggle aria-expanded="false" aria-controls="mobile-menu" aria-label="Open navigation menu">
              <span className="menu-glyph"><Icon name="menu" /></span><span className="close-glyph">×</span>
            </Button>
          </div>
        </div>
        <nav className="mobile-nav" id="mobile-menu" data-mobile-menu aria-label="Mobile navigation">
          <a href="#home" data-nav-link>Home <span>01</span></a>
          <a href="#about" data-nav-link>About <span>02</span></a>
          <a href="#schedule" data-nav-link>Schedule <span>03</span></a>
          <a href="#speakers" data-nav-link>Speakers <span>04</span></a>
          <a href="#registration" data-nav-link>Registration <span>05</span></a>
        </nav>
      </header>

      <main id="main-content">
        <section className="hero-section" id="home" role="region" aria-labelledby="hero-title">
          <div className="hero-image" aria-hidden="true" />
          <div className="hero-grid-mark" aria-hidden="true" />
          <div className="hero-shell">
            <div className="hero-copy">
              <div className="hero-kicker"><span className="live-dot" /> INTERNATIONAL TECHNOLOGY CONFERENCE <span className="kicker-divider">/</span> NEW DELHI</div>
              <h1 id="hero-title">INNOVATE TODAY.<br /><span>DEFINE TOMORROW.</span></h1>
              <p className="hero-description">Where technology meets imagination. Join innovators, developers, researchers, and industry leaders to explore the future of technology.</p>
              <div className="hero-actions">
                <Button asChild className="button-primary"><a href="#registration">Reserve your seat <Icon name="arrow-up-right" /></a></Button>
                <a className="text-link" href="#schedule">Explore schedule <Icon name="arrow-right" /></a>
              </div>
              <div className="hero-facts">
                <div><Icon name="calendar" /><span><b>15 December 2025</b><small>One full day of ideas</small></span></div>
                <div><Icon name="pin" /><span><b>New Delhi, India</b><small>In-person + online</small></span></div>
              </div>
            </div>
            <aside className="countdown-panel" aria-label="Demonstration countdown to the next edition">
              <div className="countdown-topline"><span>LOOKING AHEAD</span><span className="countdown-dot" /></div>
              <p className="countdown-label">NEXT EDITION PREVIEW <span>DEMO</span></p>
              <p className="countdown-date">15 DEC <b>2026</b></p>
              <div className="countdown-values" data-countdown aria-live="off">
                <div><strong data-time-days>14</strong><span>days</span></div><i>:</i>
                <div><strong data-time-hours>00</strong><span>hours</span></div><i>:</i>
                <div><strong data-time-minutes>00</strong><span>mins</span></div><i>:</i>
                <div><strong data-time-seconds>00</strong><span>secs</span></div>
              </div>
              <p className="countdown-note">A configurable preview — not a live 2025 countdown.</p>
            </aside>
          </div>
          <div className="hero-bottomline"><span>IDEAS WITHOUT BORDERS</span><span>EST. 2025 <i>—</i> BUILT FOR WHAT'S NEXT</span><a href="#about">Scroll to explore <span>↓</span></a></div>
        </section>

        <div className="topic-ribbon" aria-label="Conference themes">
          <div className="topic-ribbon-track"><span>ARTIFICIAL INTELLIGENCE</span><i>✳</i><span>HUMAN-CENTRED INNOVATION</span><i>✳</i><span>THE FUTURE OF WEB</span><i>✳</i><span>SECURE BY DESIGN</span><i>✳</i><span>ARTIFICIAL INTELLIGENCE</span><i>✳</i><span>HUMAN-CENTRED INNOVATION</span></div>
        </div>

        <section className="about-section section-pad" id="about" role="region" aria-labelledby="about-title">
          <div className="section-shell">
            <div className="section-heading about-heading" data-reveal>
              <div><p className="eyebrow"><span>01</span> THE GATHERING</p><h2 id="about-title">Where innovation<br /><em>meets possibility.</em></h2></div>
              <div className="section-intro"><p>InnoTech brings technology enthusiasts, students, developers, entrepreneurs, and industry professionals into one room — to question the present and shape what comes next.</p><a className="text-link" href="#speakers">Meet the people leading it <Icon name="arrow-right" /></a></div>
            </div>
            <div className="topic-grid">
              {topics.map((topic, index) => (
                <article className="topic-item" data-reveal key={topic.number} style={{ "--reveal-delay": `${index * 65}ms` } as React.CSSProperties}>
                  <div className="topic-item-top"><span>{topic.number}</span><Icon name={topic.icon} /></div>
                  <h3>{topic.name}</h3><p>{topic.detail}</p>
                </article>
              ))}
            </div>
            <div className="stat-strip" aria-label="InnoTech at a glance" data-reveal>
              <div className="stat-item"><strong aria-label="2,000 or more attendees"><span data-counter="2000" data-format="comma" data-suffix="+">2,000+</span></strong><span>Attendees</span></div>
              <div className="stat-item"><strong aria-label="25 or more industry speakers"><span data-counter="25" data-suffix="+">25+</span></strong><span>Industry speakers</span></div>
              <div className="stat-item"><strong aria-label="15 or more sessions"><span data-counter="15" data-suffix="+">15+</span></strong><span>Sessions</span></div>
              <div className="stat-item"><strong aria-label="10 or more technology partners"><span data-counter="10" data-suffix="+">10+</span></strong><span>Technology partners</span></div>
            </div>
          </div>
        </section>

        <section className="schedule-section section-pad" id="schedule" role="region" aria-labelledby="schedule-title">
          <div className="section-shell">
            <div className="section-heading schedule-heading" data-reveal>
              <div><p className="eyebrow"><span>02</span> ONE DAY. BIG IDEAS.</p><h2 id="schedule-title">Event <em>schedule.</em></h2></div>
              <div className="schedule-date"><Icon name="calendar" /><span>MONDAY, 15 DECEMBER 2025</span><span className="schedule-zone">ALL TIMES IST</span></div>
            </div>
            <div className="schedule-layout">
              <div className="timeline" aria-label="Conference agenda">
                {schedule.map((item, index) => (
                  <article className={`timeline-item timeline-${item.type.toLowerCase()}`} data-reveal key={item.time} style={{ "--reveal-delay": `${Math.min(index, 6) * 55}ms` } as React.CSSProperties}>
                    <time className="timeline-time">{item.time}</time>
                    <span className="timeline-marker" aria-hidden="true"><Icon name={item.icon} /></span>
                    <div className="timeline-card"><div className="timeline-card-top"><span className="session-type">{item.type}</span><span className="session-index">{String(index + 1).padStart(2, "0")}</span></div><h3>{item.title}</h3><p>{item.description}</p></div>
                  </article>
                ))}
              </div>
              <aside className="schedule-aside" data-reveal>
                <span className="aside-cross" aria-hidden="true">✳</span>
                <p className="eyebrow"><span>IN ONE DAY</span></p>
                <h3>One room.<br /><em>Many futures.</em></h3>
                <p>Ten thoughtful moments to challenge assumptions, share what works and leave with new ways of seeing.</p>
                <a className="text-link" href="#registration">Save your seat <Icon name="arrow-up-right" /></a>
                <div className="aside-time"><span>09:00</span><div /><span>17:30</span><small>A DAY WELL SPENT</small></div>
              </aside>
            </div>
          </div>
        </section>

        <section className="speakers-section section-pad" id="speakers" role="region" aria-labelledby="speakers-title">
          <div className="section-shell">
            <div className="section-heading speakers-heading" data-reveal>
              <div><p className="eyebrow"><span>03</span> PEOPLE OF INNOTECH</p><h2 id="speakers-title">Meet the <em>visionaries.</em></h2></div>
              <p className="section-sidecopy">The best conversations start with the people in the room. Get to know a few of the voices leading ours.</p>
            </div>
            <div className="speaker-grid">
              {speakers.map((speaker, index) => (
                <article className="speaker-card" data-reveal key={speaker.name} style={{ "--reveal-delay": `${index * 60}ms` } as React.CSSProperties}>
                  <div className="speaker-image-wrap"><img src={`/images/${speaker.image}.webp`} alt={`Portrait of ${speaker.name}`} loading="lazy" width="512" height="512" /><span className="speaker-number">INN / {String(index + 1).padStart(2, "0")}</span><span className="speaker-image-arrow"><Icon name="arrow-up-right" /></span></div>
                  <div className="speaker-card-content"><div className="speaker-role">{speaker.role}</div><h3>{speaker.name}</h3><p className="speaker-company">{speaker.company}</p><p className="speaker-bio">{speaker.bio}</p><div className="speaker-socials"><a href="https://www.linkedin.com/" target="_blank" rel="noreferrer" aria-label={`LinkedIn home, ${speaker.name}`}><Icon name="linkedin" /></a><a href="https://x.com/" target="_blank" rel="noreferrer" aria-label={`X home, ${speaker.name}`}><Icon name="x" /></a><span>FEATURED SPEAKER</span></div></div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="highlights-section section-pad" id="experience" role="region" aria-labelledby="highlights-title">
          <div className="section-shell">
            <div className="highlights-intro" data-reveal><div><p className="eyebrow"><span>04</span> BEYOND THE STAGE</p><h2 id="highlights-title">A day that moves<br /><em>you forward.</em></h2></div><p>More than a conference. A catalyst for the next conversation, collaboration or idea.</p></div>
            <div className="highlight-grid">
              {highlights.map((item, index) => (
                <article className="highlight-item" data-reveal key={item.number} style={{ "--reveal-delay": `${index * 55}ms` } as React.CSSProperties}>
                  <div className="highlight-top"><span>{item.number}</span><Icon name={item.icon} /></div><h3>{item.title}</h3><p>{item.copy}</p><span className="highlight-rule" />
                </article>
              ))}
            </div>
            <div className="highlight-note" data-reveal><span>THE INNOTECH PROMISE</span><p>Leave with new ideas. Leave with new people. Leave with a bigger sense of what is possible.</p><a href="#registration" aria-label="Register for InnoTech"><Icon name="arrow-up-right" /></a></div>
          </div>
        </section>

        <section className="registration-section section-pad" id="registration" role="region" aria-labelledby="registration-title">
          <div className="registration-shell">
            <div className="registration-copy" data-reveal>
              <p className="eyebrow"><span>05</span> YOUR NEXT CHAPTER</p>
              <h2 id="registration-title">Be part of<br /><em>the future.</em></h2>
              <p className="registration-lead">Secure your place at InnoTech 2025 and connect with the people shaping tomorrow's technology.</p>
              <div className="registration-detail"><span><Icon name="calendar" /> 15 DECEMBER 2025</span><span><Icon name="pin" /> NEW DELHI, INDIA</span></div>
              <div className="registration-quote"><span>“</span><p>The future belongs to those willing to build it together.</p></div>
            </div>
            <div className="registration-form-wrap" data-reveal>
              <div className="form-heading"><span>ATTENDEE REGISTRATION</span><span>01 — 06</span></div>
              <form className="registration-form" data-registration-form noValidate>
                <div className="form-row">
                  <div className="form-field"><label htmlFor="fullName">Full name <span>*</span></label><input id="fullName" name="fullName" type="text" placeholder="Your full name" autoComplete="name" maxLength={100} required data-validate aria-describedby="error-fullName" /><small className="field-error" id="error-fullName" data-error-for="fullName" /></div>
                  <div className="form-field"><label htmlFor="email">Email address <span>*</span></label><input id="email" name="email" type="email" placeholder="you@example.com" autoComplete="email" maxLength={254} required data-validate aria-describedby="error-email" /><small className="field-error" id="error-email" data-error-for="email" /></div>
                </div>
                <div className="form-row">
                  <div className="form-field"><label htmlFor="phone">Phone number <span>*</span></label><input id="phone" name="phone" type="tel" placeholder="+91 98765 43210" autoComplete="tel" maxLength={24} required data-validate aria-describedby="error-phone" /><small className="field-error" id="error-phone" data-error-for="phone" /></div>
                  <div className="form-field"><label htmlFor="organization">Organization / college</label><input id="organization" name="organization" type="text" placeholder="Where you work or study" autoComplete="organization" maxLength={120} data-validate aria-describedby="error-organization" /><small className="field-error" id="error-organization" data-error-for="organization" /></div>
                </div>
                <div className="form-row">
                  <div className="form-field"><label htmlFor="role">Professional role <span>*</span></label><select id="role" name="role" required data-validate aria-describedby="error-role"><option value="">Select your role</option><option>Student</option><option>Developer</option><option>Entrepreneur</option><option>Researcher</option><option>Other</option></select><small className="field-error" id="error-role" data-error-for="role" /></div>
                  <div className="form-field"><label htmlFor="interest">Area of interest <span>*</span></label><select id="interest" name="interest" required data-validate aria-describedby="error-interest"><option value="">Choose a topic</option><option>Artificial Intelligence</option><option>Machine Learning</option><option>Future of Web Development</option><option>Cybersecurity</option><option>Cloud Computing</option><option>Emerging Technologies</option></select><small className="field-error" id="error-interest" data-error-for="interest" /></div>
                </div>
                <fieldset className="attendance-fieldset" data-attendance-group>
                  <legend>Attendance preference <span>*</span></legend>
                  <div className="attendance-options"><label className="attendance-choice"><input type="radio" name="attendance" value="In-person" /><span>In-person</span></label><label className="attendance-choice"><input type="radio" name="attendance" value="Online" /><span>Online</span></label></div>
                  <small className="field-error" id="error-attendance" data-error-for="attendance" />
                </fieldset>
                <label className="consent-row"><input type="checkbox" name="terms" required data-validate aria-describedby="error-terms" /><span className="custom-check"><Icon name="check" /></span><span className="consent-copy">I agree to the event terms and privacy notice.</span><small className="field-error" id="error-terms" data-error-for="terms" /></label>
                <Button type="submit" className="submit-button">Complete registration preview <Icon name="arrow-up-right" /></Button>
                <p className="form-demo-note"><span /> Demo only. Your details are not sent or stored; accepting registrations requires a connected service.</p>
                <p className="form-success" data-form-success tabIndex={-1} role="status" hidden><Icon name="check" /> Preview complete. Your details were not sent or stored.</p>
              </form>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer" role="region" aria-label="Conference contact and site links">
        <div className="footer-main section-shell">
          <div className="footer-brand-column"><a className="brand footer-brand" href="#home" aria-label="InnoTech 2025 home"><span className="brand-mark" aria-hidden="true"><span /><span /><span /></span><span className="brand-name">INNO<span>TECH</span></span><span className="brand-year">25</span></a><p>Where technology meets imagination. One day in New Delhi to explore the ideas shaping tomorrow.</p><div className="footer-socials"><a href="https://www.linkedin.com/" target="_blank" rel="noreferrer" aria-label="LinkedIn"><Icon name="linkedin" /></a><a href="https://x.com/" target="_blank" rel="noreferrer" aria-label="X"><Icon name="x" /></a><a href="https://www.instagram.com/" target="_blank" rel="noreferrer" aria-label="Instagram"><Icon name="sparkles" /></a></div></div>
          <div className="footer-link-column"><h2>EXPLORE</h2><a href="#about">About InnoTech</a><a href="#schedule">Event schedule</a><a href="#speakers">Our speakers</a><a href="#experience">The experience</a></div>
          <div className="footer-link-column"><h2>THE DETAILS</h2><a href="#registration">Registration</a><span>15 December 2025</span><span>New Delhi, India</span><a href="mailto:hello@innotech.example">hello@innotech.example</a></div>
          <div className="footer-note"><span>MAKE SOMETHING<br />MATTER.</span><a href="#registration" aria-label="Register for InnoTech"><Icon name="arrow-up-right" /></a></div>
        </div>
        <div className="footer-bottom section-shell"><span>© 2025 INNOTECH CONFERENCE. ALL RIGHTS RESERVED.</span><span>MADE FOR THE NEXT BIG IDEA.</span><a href="#home">BACK TO THE TOP ↑</a></div>
      </footer>
      <Button type="button" variant="ghost" size="icon" className="back-to-top" data-back-to-top aria-label="Back to top" title="Back to top"><Icon name="arrow-up" /></Button>
    </div>
  );
}
