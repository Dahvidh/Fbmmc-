"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { ArrowRight, ArrowUpRight, Menu, X, Cross, Heart, Users, BookOpen, Music2, HandHeart, CalendarDays, MapPin, Phone, Mail, Youtube, Instagram, Facebook, Play, Accessibility, Plus, Minus, Clock3, Church, ChevronRight } from "lucide-react";
import type { SiteContent } from "@/lib/content";

const fadeUp = { hidden: { opacity: 0, y: 22 }, visible: { opacity: 1, y: 0 } };

export default function ChurchSite({ content }: { content: SiteContent }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [fontScale, setFontScale] = useState(1);
  const [reduceMotion, setReduceMotion] = useState(false);
  const systemReduced = useReducedMotion();
  const calm = reduceMotion || systemReduced;
  const reveal = calm ? { hidden: { opacity: 1 }, visible: { opacity: 1 } } : fadeUp;
  const nav = [["Home", "#home"], ["About", "#about"], ["Administration", "#administration"], ["Notices", "#notices"]];
  const closeMenu = () => setMenuOpen(false);
  const emailHref = content.email && !content.email.toLowerCase().includes("confirm") ? "mailto:" + content.email : "#contact";
  const phoneHref = content.phone && !content.phone.toLowerCase().includes("confirm") ? "tel:" + content.phone.replace(/[^+\\d]/g, "") : "#contact";
  const alertItems = [
    ...(content.announcements || []).map(text => ({ label: "ANNOUNCEMENT", text, href: "#notices" })),
    ...(content.events || []).map(event => ({ label: "UPCOMING EVENT", text: `${event.date} — ${event.title}`, href: "#notices" })),
  ];

  return <div className="site-shell new-site" style={{ fontSize: `${fontScale}rem` }}>
    <a className="skip-link" href="#main">Skip to content</a>
    {alertItems.length > 0 && <section className="church-alert-ticker" aria-label="Church alerts"><div className="ticker-label"><span className="ticker-live-dot"/> CHURCH ALERTS</div><div className="ticker-window"><div className="ticker-track">{[...alertItems, ...alertItems].map((item, i) => <a className="ticker-item" href={item.href} key={`${item.label}-${i}`} aria-hidden={i >= alertItems.length} tabIndex={i >= alertItems.length ? -1 : 0}><strong>{item.label}</strong><span>{item.text}</span><ArrowUpRight size={14}/></a>)}</div></div><a className="ticker-view-all" href="#notices">ALL NOTICES <ArrowRight size={14}/></a></section>}
    <header className="site-header" id="top">
      <a className="brand" href="#home" aria-label="FBMMC Ikate home" onClick={closeMenu}>
        <span className="brand-mark"><Cross size={23}/></span>
        <span className="brand-copy"><strong>FBMMC</strong><small>IKATE · LAGOS</small></span>
      </a>
      <button className="menu-toggle" aria-label={menuOpen ? "Close navigation" : "Open navigation"} aria-expanded={menuOpen} onClick={() => setMenuOpen(v => !v)}>{menuOpen ? <X/> : <Menu/>}</button>
      <nav className={`primary-nav ${menuOpen ? "open" : ""}`} aria-label="Main navigation">
        {nav.map(([label, href]) => <a key={href} href={href} onClick={closeMenu}>{label}</a>)}
        <a className="nav-cta" href="#visit" onClick={closeMenu}>Plan a visit <ArrowUpRight size={16}/></a>
      </nav>
    </header>

    <main id="main">
      <section className="fresh-hero" id="home">
        <div className="fresh-hero-copy">
          <div className="fresh-eyebrow"><span/> FOLAWIYO BANKOLE MEMORIAL METHODIST CHURCH</div>
          <h1>Worship.<br/>Learn.<br/><em>Belong.</em></h1>
          <p>Join us for Sunday worship, Bible teaching and practical ways to serve our community.</p>
          <div className="fresh-hero-actions"><a className="fresh-button" href="#visit">Join us this Sunday <ArrowRight size={17}/></a><a className="fresh-link" href="#about">Get to know us <ArrowUpRight size={16}/></a></div>
          <div className="hero-trust"><span><Cross size={16}/> CHRIST-CENTRED</span><span><Users size={16}/> COMMUNITY-FOCUSED</span></div>
        </div>
        <div className="fresh-hero-visual">
          <img src="https://images.unsplash.com/photo-1519683109079-d5f539e1542f?auto=format&fit=crop&w=1800&q=85" alt="Sunlight streaming into a peaceful church sanctuary"/>
          <div className="hero-photo-label"><span className="label-icon"><Church size={20}/></span><span><strong>Welcome home.</strong><small>There's a place for you here.</small></span></div>
          <div className="hero-orange-shape"/>
        </div>
        <div className="hero-bottom-note">IKATE <span>•</span> SURULERE <span>•</span> LAGOS, NIGERIA</div>
      </section>

      <section className="welcome-band" id="welcome">
        <div className="welcome-band-heading"><span className="section-tag">YOU ARE WELCOME</span><h2>A church for worship,<br/>learning and <em>service.</em></h2></div>
        <p>At FBMMC Ikate, people of different ages and backgrounds gather to worship, study Scripture and support one another through everyday life.</p>
        <a href="#visit" className="round-arrow" aria-label="Plan your visit"><ArrowUpRight/></a>
      </section>

      <section className="service-panel" aria-label="Service information">
        <div className="service-panel-title"><span className="service-icon"><Clock3 size={21}/></span><div><small>COME WORSHIP WITH US</small><strong>Gather with us</strong></div></div>
        <div className="service-panel-times">{content.serviceTimes.map(service => <div key={service.label}><span>{service.label}</span><strong>{service.time}</strong></div>)}</div>
        <a href="#visit" className="service-more">VISITOR INFORMATION <ArrowRight size={15}/></a>
      </section>

      <section className="fresh-about" id="about">
        <div className="about-image-wrap"><img src="https://images.unsplash.com/photo-1438032005730-c779502df39b?auto=format&fit=crop&w=1300&q=85" alt="Warm, welcoming church interior"/><div className="about-image-stamp"><Cross size={25}/><span>FAITH<br/>HOPE<br/>LOVE</span></div></div>
        <div className="about-copy"><span className="section-tag">A LITTLE ABOUT US</span><h2>Our Methodist<br/>heritage. Our<br/><em>shared purpose.</em></h2><p>Folawiyo Bankole Memorial Methodist Church is a Methodist congregation in Ikate, Surulere, Lagos.</p><p className="about-extra">We welcome individuals and families to take part in worship, join a ministry and contribute to the life of the church.</p><a className="text-arrow" href="#our-values">Discover what guides us <ArrowRight size={17}/></a></div>
      </section>

      <section className="values-ribbon" id="our-values"><div><span>OUR HEART</span><h2>What we practise<br/>as a church.</h2></div><div className="value-ribbon-items"><article><Cross/><h3>Worship</h3><p>Honouring God together.</p></article><article><BookOpen/><h3>Growth</h3><p>Learning and living the Word.</p></article><article><Users/><h3>Fellowship</h3><p>Doing life as one family.</p></article><article><HandHeart/><h3>Service</h3><p>Showing Christ's love in action.</p></article></div></section>

      <section className="fresh-ministries" id="administration">
        <div className="fresh-section-heading"><div><span className="section-tag">CHURCH ADMINISTRATION</span><h2>Serving the church<br/>at <em>FBMMC Ikate.</em></h2></div><p>Meet the groups and teams that support the life and work of the church. Contact the church for further information.</p></div>
        <div className="fresh-ministry-grid">{content.ministries.map((ministry, i) => <motion.article className="fresh-ministry-card" key={ministry.name} initial="hidden" whileInView="visible" viewport={{ once: true, amount: .15 }} variants={reveal} transition={{ delay: calm ? 0 : i * .06 }}><span className="ministry-index">0{i+1}</span><div className="ministry-card-icon">{i % 4 === 0 ? <Users/> : i % 4 === 1 ? <Heart/> : i % 4 === 2 ? <Music2/> : <BookOpen/>}</div><h3>{ministry.name}</h3><p>{ministry.description}</p>{ministry.status && <small>{ministry.status}</small>}<ArrowUpRight className="ministry-arrow"/></motion.article>)}</div>
      </section>

      <section className="fresh-events fresh-notices" id="notices">
        <div className="fresh-section-heading"><div><span className="section-tag">CHURCH INFORMATION</span><h2>Announcements<br/>& <em>events.</em></h2></div><p>Important church updates, upcoming services, programmes and activities in one place.</p></div>
        <div className="notices-layout">
          <div className="notices-column">
            <div className="notices-column-heading"><span className="section-tag">LATEST UPDATES</span><h3>Announcements</h3></div>
            {content.announcements?.length ? <div className="announcement-list">{content.announcements.map((notice, i) => <article className="announcement-item" key={i}><span className="notice-number">{String(i + 1).padStart(2, "0")}</span><p>{notice}</p></article>)}</div> : <div className="fresh-empty">There are no announcements at the moment. Please check back for church updates.</div>}
          </div>
          <div className="notices-column">
            <div className="notices-column-heading"><span className="section-tag">SAVE THE DATE</span><h3>Upcoming events</h3></div>
            {content.events?.length ? <div className="notice-event-list">{content.events.map(event => <article className="notice-event-item" key={event.title}><span className="notice-event-date"><CalendarDays size={17}/>{event.date}</span><div><h4>{event.title}</h4><p>{event.description}</p>{event.link && <a href={event.link} target="_blank" rel="noreferrer">Event details <ArrowUpRight size={15}/></a>}</div></article>)}</div> : <div className="fresh-empty">No upcoming events have been published yet. Check back for dates and programme details.</div>}
          </div>
        </div>
      </section>

      <section className="prayer-callout" id="prayer"><div className="prayer-icon"><Heart size={27}/></div><div><span>YOU DON'T HAVE TO WALK ALONE</span><h2>Can we pray with you?</h2><p>Whatever season of life you're in, we'd be honoured to stand with you in prayer.</p></div><a href={emailHref}>Share a prayer request <ArrowUpRight size={17}/></a></section>

      <section className="fresh-visit" id="visit"><div className="visit-copy"><span className="section-tag">YOUR FIRST SUNDAY</span><h2>Plan your<br/>first <em>visit.</em></h2><p>Join us for a service at Ikate. Check the service times and contact details here before you travel.</p><a className="fresh-button" href={emailHref}>Let us know you're coming <ArrowRight size={17}/></a></div><div className="visit-card"><div className="visit-card-heading"><span><MapPin size={18}/></span><div><small>COME FIND US</small><strong>Visit FBMMC Ikate</strong></div></div><p>{content.address}</p><a href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(content.address)}`} target="_blank" rel="noreferrer" className="text-arrow">Get directions <ArrowUpRight size={16}/></a><div className="visit-divider"/><div className="visit-contact"><a href={phoneHref}><Phone size={17}/>{content.phone}</a><a href={emailHref}><Mail size={17}/>{content.email}</a></div><div className="visit-divider"/><small className="visit-service-label">SERVICE TIMES</small>{content.serviceTimes.map(service => <div className="visit-time" key={service.label}><span>{service.label}</span><strong>{service.time}</strong></div>)}</div></section>

      <section className="fresh-giving" id="giving"><div className="giving-icon"><HandHeart size={28}/></div><div><span className="section-tag">GENEROSITY IN ACTION</span><h2>Support the<br/><em>work of the church.</em></h2><p>{content.giving.intro}</p></div><a href="#contact" className="fresh-link">Speak with the church <ArrowUpRight size={16}/></a></section>

      <section className="fresh-contact" id="contact"><div><span className="section-tag">STAY CONNECTED</span><h2>Contact<br/><em>the church.</em></h2><p>Have a question, need directions or want to know more about church life? Reach out to us.</p></div><div className="contact-links"><a href={phoneHref}><Phone/> <span><small>CALL US</small><strong>{content.phone}</strong></span><ArrowUpRight/></a><a href={emailHref}><Mail/> <span><small>EMAIL US</small><strong>{content.email}</strong></span><ArrowUpRight/></a></div></section>
    </main>

    <footer className="fresh-footer"><div className="fresh-footer-top"><a className="brand fresh-footer-brand" href="#home"><span className="brand-mark"><Cross size={23}/></span><span className="brand-copy"><strong>FBMMC</strong><small>IKATE · LAGOS</small></span></a><p>Folawiyo Bankole Memorial Methodist Church.<br/><em>Ikate, Surulere, Lagos.</em></p><a href="#top" className="footer-top-link">BACK TO TOP ↑</a></div><div className="fresh-footer-bottom"><span>© {new Date().getFullYear()} {content.churchName}.</span><span>IKATE · SURULERE · LAGOS</span><a href="/admin">Content admin</a></div><div className="fresh-social">{content.youtube && <a href={content.youtube} aria-label="YouTube"><Youtube/></a>}{content.instagram && <a href={content.instagram} aria-label="Instagram"><Instagram/></a>}{content.facebook && <a href={content.facebook} aria-label="Facebook"><Facebook/></a>}</div></footer>

    <div className="access-tools" aria-label="Display preferences"><span><Accessibility size={16}/> Display</span><button onClick={() => setFontScale(v => Math.max(.9, +(v-.05).toFixed(2)))} aria-label="Decrease text size"><Minus size={14}/></button><button onClick={() => setFontScale(v => Math.min(1.2, +(v+.05).toFixed(2)))} aria-label="Increase text size"><Plus size={14}/></button><button className={reduceMotion ? "active" : ""} onClick={() => setReduceMotion(v => !v)} aria-pressed={reduceMotion}>Motion {reduceMotion ? "off" : "on"}</button></div>
  </div>;
}
