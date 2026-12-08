"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { ArrowDown, ArrowRight, ArrowUpRight, Menu, X, Plus, Minus, Accessibility, Cross, Heart, Users, BookOpen, Music2, HandHeart, CalendarDays, MapPin, Phone, Mail, Youtube, Instagram, Facebook, Play, ChevronRight } from "lucide-react";
import type { SiteContent } from "@/lib/content";

const rise = { hidden: { opacity: 0, y: 28 }, visible: { opacity: 1, y: 0 } };
const valueItems: { number: string; title: string; desc: string; Icon: LucideIcon }[] = [
  { number: "01", title: "Worship", desc: "Making room to encounter God together.", Icon: Cross },
  { number: "02", title: "Growth", desc: "Learning, asking questions and growing in faith through every season of life.", Icon: BookOpen },
  { number: "03", title: "Community", desc: "Building relationships where every generation has a place.", Icon: Users },
  { number: "04", title: "Service", desc: "Sharing the love of Christ through care and practical action.", Icon: HandHeart }
];

export default function ChurchSite({ content }: { content: SiteContent }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [fontScale, setFontScale] = useState(1);
  const [reduceMotion, setReduceMotion] = useState(false);
  const systemReduced = useReducedMotion();
  const calm = reduceMotion || systemReduced;
  const reveal = calm ? { hidden: { opacity: 1 }, visible: { opacity: 1 } } : rise;
  const nav = [["Home", "#home"], ["Our Church", "#about"], ["Ministries", "#ministries"], ["Messages", "#messages"], ["Events", "#events"], ["Visit", "#visit"]];
  const closeMenu = () => setMenuOpen(false);
  const phoneHref = content.phone && !content.phone.toLowerCase().includes("confirm") ? "tel:" + content.phone.replace(/[^+\d]/g, "") : "#visit";
  const emailHref = content.email && !content.email.toLowerCase().includes("confirm") ? "mailto:" + content.email : "#visit";

  return <div className="site-shell" style={{ fontSize: `${fontScale}rem` }}>
    <a className="skip-link" href="#main">Skip to content</a>
    {content.announcements?.length > 0 && <div className="announcement"><span className="announcement-dot" />{content.announcements[0]}</div>}
    <header className="site-header" id="top">
      <a className="brand" href="#home" aria-label="FBMMC Ikate home" onClick={closeMenu}>
        <span className="brand-mark"><Cross size={22} strokeWidth={1.5}/></span>
        <span className="brand-copy"><strong>FBMMC</strong><small>IKATE · LAGOS</small></span>
      </a>
      <button className="menu-toggle" aria-label={menuOpen ? "Close navigation" : "Open navigation"} aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X/> : <Menu/>}</button>
      <nav className={`primary-nav ${menuOpen ? "open" : ""}`} aria-label="Main navigation">
        {nav.map(([label, href]) => <a key={href} href={href} onClick={closeMenu}>{label}</a>)}
        <a className="nav-cta" href="#visit" onClick={closeMenu}>Plan your visit <ArrowUpRight size={15}/></a>
      </nav>
    </header>

    <main id="main">
      <section className="hero" id="home">
        <div className="hero-image" role="img" aria-label="Warm light falling across a church sanctuary" />
        <div className="hero-shade" />
        <motion.div className="hero-content" initial={calm ? false : { opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, ease: [0.22,0.75,0.25,1] }}>
          <p className="eyebrow"><span className="eyebrow-line"/>{content.eyebrow}</p>
          <h1>{content.heroTitle.split("\n").map((line, i) => <span key={i} className={i === 1 ? "hero-accent" : ""}>{line}<br/></span>)}</h1>
          <p className="hero-lede">{content.heroText}</p>
          <div className="hero-actions"><a className="button button-orange" href="#visit">Plan your visit <ArrowUpRight size={16}/></a><a className="text-link" href="#about">Discover our church <ArrowDown size={15}/></a></div>
        </motion.div>
        <div className="hero-caption"><span>FOLAWIYO BANKOLE MEMORIAL METHODIST CHURCH</span><span>IKATE · SURULERE · LAGOS</span></div>
        <a className="scroll-cue" href="#welcome"><span/><span>SCROLL TO EXPLORE</span></a>
      </section>

      <section className="welcome section-pad" id="welcome">
        <motion.div className="section-kicker" variants={reveal} initial="hidden" whileInView="visible" viewport={{ once: true }}><span>01</span> YOU ARE WELCOME HERE</motion.div>
        <div className="welcome-grid">
          <motion.div variants={reveal} initial="hidden" whileInView="visible" viewport={{ once: true }}><p className="overline">A church for every generation</p><h2>Faith is better<br/><em>when shared.</em></h2></motion.div>
          <motion.div className="welcome-copy" variants={reveal} initial="hidden" whileInView="visible" viewport={{ once: true }}><p>{content.welcomeMessage}</p><a className="underlined-link" href="#about">Get to know us <ArrowUpRight size={16}/></a></motion.div>
        </div>
        <div className="service-strip">
          <div className="service-intro"><span className="live-dot"/> GATHER WITH US</div>
          <div className="service-times">{content.serviceTimes.map((service) => <div key={service.label}><strong>{service.label}</strong><span>{service.time}</span></div>)}</div>
          <a href="#visit" className="service-arrow" aria-label="See visit information"><ArrowUpRight/></a>
        </div>
      </section>

      <section className="story section-pad" id="about">
        <motion.div className="story-photo" initial="hidden" whileInView="visible" viewport={{ once: true }} variants={reveal}><img src="https://images.unsplash.com/photo-1438032005730-c779502df39b?auto=format&fit=crop&w=1500&q=85" alt="Sunlight illuminating rows of seats inside a church" loading="lazy"/><span className="photo-note">A COMMUNITY OF FAITH</span></motion.div>
        <motion.div className="story-copy" initial="hidden" whileInView="visible" viewport={{ once: true }} variants={reveal}><div className="section-kicker"><span>02</span> OUR CHURCH</div><p className="overline">More than a Sunday gathering</p><h2>A place to<br/><em>belong.</em></h2><p>{content.aboutIntro}</p><a className="button button-outline" href="#our-heart">Our story & values <ArrowUpRight size={16}/></a></motion.div>
      </section>

      <section className="values section-pad" id="our-heart">
        <motion.div className="values-heading" initial="hidden" whileInView="visible" viewport={{ once: true }} variants={reveal}><div className="section-kicker"><span>03</span> WHAT GUIDES US</div><h2>Faith in action.<br/><em>Love in community.</em></h2><p className="values-intro">A living faith expressed through worship, growth, fellowship and service.</p></motion.div>
        <div className="values-list">
          {valueItems.map(({ number, title, desc, Icon }) => <motion.article className="value-item" key={number} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={reveal}><span>{number}</span><div><h3>{title}</h3><p>{desc}</p></div><Icon size={21} strokeWidth={1.3} className="value-symbol"/></motion.article>)}
        </div>
        <p className="verification-note">Our official mission, vision and church history will be added after confirmation by church leadership.</p>
      </section>

      <section className="ministries section-pad" id="ministries">
        <div className="section-topline"><div><div className="section-kicker"><span>04</span> FIND YOUR PLACE</div><h2>Life is richer<br/><em>together.</em></h2></div><p>There is room to connect, contribute and grow. Explore the life of our church community.</p></div>
        <div className="ministry-grid">{content.ministries.map((ministry, i) => <motion.article className="ministry-card" key={ministry.name} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={reveal} transition={{ delay: calm ? 0 : i * 0.05 }}><span className="card-no">0{i+1}</span><h3>{ministry.name}</h3><p>{ministry.description}</p>{ministry.status && <small>{ministry.status}</small>}</motion.article>)}</div>
      </section>

      <section className="media-feature" id="messages">
        <div className="media-backdrop"/>
        <motion.div className="media-content" initial="hidden" whileInView="visible" viewport={{ once: true }} variants={reveal}><div className="section-kicker"><span>05</span> WORDS THAT STAY WITH YOU</div><p className="overline">Listen. Reflect. Grow.</p><h2>Take the message<br/><em>with you.</em></h2><p>Explore sermons, worship moments and messages from the FBMMC community.</p><a className="button button-orange" href="#sermon-library">Explore messages <ArrowUpRight size={16}/></a></motion.div>
        <div className="media-art" aria-hidden="true"><div className="media-ring"/><Cross size={118} strokeWidth={0.8}/></div>
      </section>

      <section className="sermons section-pad" id="sermon-library"><div className="section-topline"><div><div className="section-kicker"><span>06</span> THE MESSAGE LIBRARY</div><h2>Listen &<br/><em>be renewed.</em></h2></div><p>Messages and media will appear here as they are shared by the church.</p></div>
        <div className="sermon-list">{content.sermons.length ? content.sermons.map((sermon) => <article className="sermon-row" key={sermon.title}><span className="sermon-date">{sermon.date}</span><div><h3>{sermon.title}</h3><p>{sermon.speaker || "FBMMC Ikate"}{sermon.description ? " · " + sermon.description : ""}</p></div>{sermon.url && <a href={sermon.url} target="_blank" rel="noreferrer" aria-label={`Play ${sermon.title}`}><Play size={18}/></a>}</article>) : <div className="empty-state">Sermons and recordings will be published here soon.</div>}</div>
      </section>

      <section className="events section-pad" id="events"><div className="section-topline"><div><div className="section-kicker"><span>07</span> WHAT'S HAPPENING</div><h2>Life at<br/><em>FBMMC.</em></h2></div><p>Gatherings, celebrations and opportunities to grow together.</p></div><div className="event-grid">{content.events.length ? content.events.map((event) => <article className="event-card" key={event.title}><span className="event-date"><CalendarDays size={14}/>{event.date}</span><h3>{event.title}</h3><p>{event.description}</p>{event.link && <a href={event.link}>More details <ArrowUpRight size={14}/></a>}</article>) : <div className="empty-state">Church events and announcements will be shared here.</div>}</div></section>

      <section className="prayer section-pad" id="prayer"><motion.div className="prayer-inner" initial="hidden" whileInView="visible" viewport={{ once: true }} variants={reveal}><div className="section-kicker"><span>08</span> WE WOULD LOVE TO HEAR FROM YOU</div><h2>How can we<br/><em>pray with you?</em></h2><p>Life can bring joy, questions and difficult seasons. If you would like someone from the church to pray with you, reach out privately.</p><a className="button button-light" href={emailHref}>Contact the church <ArrowUpRight size={16}/></a></motion.div><Heart className="prayer-mark" strokeWidth={0.7}/></section>

      <section className="visit section-pad" id="visit"><motion.div className="visit-main" initial="hidden" whileInView="visible" viewport={{ once: true }} variants={reveal}><div className="section-kicker"><span>09</span> YOUR NEXT STEP</div><p className="overline">Your seat is waiting</p><h2>Come as you are.<br/><em>We'll welcome you.</em></h2><p>We would be glad to welcome you at FBMMC Ikate. Get in touch before your visit for the latest service information.</p><a className="button button-orange" href={emailHref}>Get in touch <ArrowUpRight size={16}/></a></motion.div>
        <motion.div className="visit-details" initial="hidden" whileInView="visible" viewport={{ once: true }} variants={reveal}><div className="detail-block"><span><MapPin size={14}/> FIND US</span><strong>{content.address}</strong><a href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(content.address)}`} target="_blank" rel="noreferrer">Open directions <ArrowUpRight size={14}/></a></div><div className="detail-block"><span><Phone size={14}/> CALL OR WRITE</span><strong>{content.phone}</strong><strong>{content.email}</strong></div><div className="detail-block"><span><CalendarDays size={14}/> GATHER WITH US</span>{content.serviceTimes.map((service) => <p key={service.label}><b>{service.label}:</b> {service.time}</p>)}</div></motion.div>
      </section>

      <section className="giving section-pad" id="giving"><motion.div className="giving-copy" initial="hidden" whileInView="visible" viewport={{ once: true }} variants={reveal}><div className="section-kicker"><span>10</span> GENEROSITY & SERVICE</div><h2>Giving is an act<br/><em>of love.</em></h2><p>{content.giving.intro}</p></motion.div><motion.div className="giving-note" initial="hidden" whileInView="visible" viewport={{ once: true }} variants={reveal}><HandHeart size={36} strokeWidth={1.2} className="giving-star"/><p>For verified giving details, please speak directly with the church office. We do not publish unconfirmed account information.</p><a className="underlined-link" href="#visit">Contact the church <ArrowUpRight size={16}/></a></motion.div></section>
    </main>

    <footer className="site-footer"><div className="footer-top"><a className="brand brand-footer" href="#home"><span className="brand-mark"><Cross size={22}/></span><span className="brand-copy"><strong>FBMMC</strong><small>IKATE · LAGOS</small></span></a><p>Rooted in faith.<br/><em>Growing in love.</em></p><a className="back-top" href="#top">BACK TO TOP ↑</a></div><div className="footer-bottom"><span>© {new Date().getFullYear()} {content.churchName}.</span><span>IKATE · SURULERE · LAGOS</span><a href="/admin">Content admin</a></div><div className="social-links">{content.youtube && <a href={content.youtube} aria-label="YouTube"><Youtube/></a>}{content.instagram && <a href={content.instagram} aria-label="Instagram"><Instagram/></a>}{content.facebook && <a href={content.facebook} aria-label="Facebook"><Facebook/></a>}</div></footer>

    <div className="access-tools" aria-label="Display preferences"><span><Accessibility size={16}/> Display</span><button onClick={() => setFontScale(v => Math.max(.9, +(v-.05).toFixed(2)))} aria-label="Decrease text size"><Minus size={14}/></button><button onClick={() => setFontScale(v => Math.min(1.2, +(v+.05).toFixed(2)))} aria-label="Increase text size"><Plus size={14}/></button><button className={reduceMotion ? "active" : ""} onClick={() => setReduceMotion(v => !v)} aria-pressed={reduceMotion}>Motion {reduceMotion ? "off" : "on"}</button></div>
  </div>;
}
