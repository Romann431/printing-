import { motion, useReducedMotion } from 'motion/react'
import { ArrowDown, ArrowRight, ArrowUpRight, ChevronRight, MoveUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import SectionHeading from '../components/SectionHeading'
import { imageAssets, projects, services } from '../data'

const fadeUp = {
  hidden: { opacity: 0, y: 18 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] as const } },
}

const heroStagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1, delayChildren: 0.05 } },
}

const headlineStagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.13 } },
}

export default function Home() {
  const reducedMotion = useReducedMotion()

  return <>
    <section className="hero hero-editorial">
      <div className="hero-grid wrap">
        <motion.div className="hero-copy" variants={heroStagger} initial={reducedMotion ? false : 'hidden'} animate="visible">
          <motion.p className="eyebrow" variants={fadeUp}><span className="eyebrow-dot" /> BLACK FACE PRINTING STUDIO</motion.p>
          <motion.h1 className="hero-title" variants={headlineStagger}>
            <span className="hero-line"><motion.span variants={fadeUp}>IDEAS</motion.span></span>
            <span className="hero-line"><motion.span variants={fadeUp}>DESERVE TO</motion.span></span>
            <span className="hero-line"><motion.span className="hero-accent" variants={fadeUp}>BE SEEN.</motion.span></span>
          </motion.h1>
          <motion.p className="hero-lede" variants={fadeUp}>From concept to creation, we transform your ideas into exceptional print and branding experiences.</motion.p>
          <motion.div className="hero-actions" variants={fadeUp}><Link to="/portfolio" className="button button-orange">Explore our work <ArrowUpRight size={17} /></Link><Link to="/contact" className="button button-ghost">Start a project <ArrowRight size={16} /></Link></motion.div>
          <motion.div className="hero-proof" variants={fadeUp}><span className="hero-proof-mark">BF<span>.</span></span><p><strong>Considered from the first proof.</strong><br />Made to live beyond the screen.</p></motion.div>
        </motion.div>
        <motion.div className="hero-visual" initial={reducedMotion ? false : { opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: reducedMotion ? 0 : 0.75, delay: reducedMotion ? 0 : 0.2, ease: [0.22, 1, 0.36, 1] }}>
          <motion.div className="hero-image-frame" initial={reducedMotion ? false : { clipPath: 'inset(0 0 0 100%)' }} animate={{ clipPath: 'inset(0 0 0 0)' }} transition={{ duration: reducedMotion ? 0 : 0.9, delay: reducedMotion ? 0 : 0.22, ease: [0.22, 1, 0.36, 1] }}><img src={imageAssets.hero} alt="Screen printing ink being pulled across a sheet" fetchPriority="high" /></motion.div>
          <div className="hero-sticker"><span>IDEAS<br />IN GOOD<br />HANDS</span><span className="sticker-star">✳</span></div>
          <div className="hero-caption"><span>INK / PAPER / PROCESS</span><span>PRINT WITH PRESENCE</span></div>
          <div className="hero-side-note">MADE TO BE HELD</div>
        </motion.div>
      </div>
      <a className="scroll-cue" href="#intro"><ArrowDown size={16} /> SCROLL TO EXPLORE</a>
    </section>

    <section className="intro-section section-pad" id="intro">
      <div className="wrap intro-grid">
        <SectionHeading eyebrow="A PRINT PARTNER WITH A POINT OF VIEW" title={<>Your idea deserves<br />to be <span className="accent-text">out in the world.</span></>} />
        <div className="intro-copy" data-reveal><p>Some things just hit differently in real life. The feel of good paper. A sign that stops you in your tracks. Packaging you don’t want to throw away.</p><p>We’re Black Face Printing—a creative print studio helping ambitious people bring their ideas into focus, and into the hands of the world.</p><Link to="/about" className="text-link">A little about us <ArrowRight size={16} /></Link></div>
      </div>
      <div className="wrap intro-stats" data-reveal><div><strong>Good</strong><span>ideas, always welcome</span></div><div><strong>Thoughtful</strong><span>from first proof to finish</span></div><div><strong>Made for you</strong><span>never one-size-fits-all</span></div><div className="stats-mark">bf<span>.</span></div></div>
    </section>

    <section className="services-preview section-pad">
      <div className="wrap"><div className="section-row"><SectionHeading eyebrow="WHAT WE MAKE" title={<>From first idea<br />to <span className="accent-text">final finish.</span></>} text="A thoughtful mix of print, materials and making. Tell us where you want to go—we’ll help you get there." /><Link to="/services" className="text-link">All services <ArrowRight size={16} /></Link></div>
        <div className="service-grid">{services.map((service) => <Link className="service-card" data-reveal key={service.number} to="/services"><div className="service-card-image"><img src={service.image} alt="" loading="lazy" /><span className="service-num">{service.number}</span><span className="service-arrow"><ArrowUpRight size={18} /></span></div><h3>{service.title}</h3><p>{service.description}</p><span className="service-examples">{service.examples}</span></Link>)}</div>
      </div>
    </section>

    <section className="portfolio-preview section-pad">
      <div className="wrap"><div className="section-row"><SectionHeading eyebrow="A LITTLE INSPIRATION" title={<>Made to be<br /><span className="accent-text">remembered.</span></>} text="A few visual directions and concept studies from the studio. Every project starts with a good conversation." /><Link to="/portfolio" className="button button-outline">View the portfolio <ArrowUpRight size={16} /></Link></div>
        <div className="home-work-grid">{projects.slice(0, 3).map((project, i) => <Link to="/portfolio" className={`work-card work-${i + 1}`} data-reveal key={project.title}><div className="work-image"><img src={project.image} alt={project.title} loading="lazy" /><span className="work-open"><ArrowUpRight size={20} /></span></div><div className="work-meta"><div><span className="work-category">{project.category} · Concept study</span><h3>{project.title}</h3></div><ChevronRight size={18} /></div></Link>)}</div>
        <p className="demo-note">Visual inspiration &amp; concept studies — not client commissions.</p>
      </div>
    </section>

    <section className="process-strip">
      <div className="wrap process-inner" data-reveal><div><p className="eyebrow"><span className="eyebrow-dot" /> SIMPLE BY DESIGN</p><h2>Good work starts<br />with a <span>good conversation.</span></h2></div><div className="process-steps"><div><span>01</span><p>Tell us what<br />you’re imagining.</p></div><div><span>02</span><p>We’ll shape the<br />right solution.</p></div><div><span>03</span><p>Make it real.<br />Make it matter.</p></div></div></div>
    </section>

    <section className="closing-cta">
      <div className="closing-image" data-reveal="image"><img src={imageAssets.shop} alt="Vibrant creative installation" loading="lazy" /></div>
      <div className="closing-copy" data-reveal><p className="eyebrow"><span className="eyebrow-dot" /> YOUR NEXT IDEA STARTS HERE</p><h2>Let’s put your<br /><span>idea in motion.</span></h2><p>Tell us what you’re thinking. We’ll bring the curiosity, the craft, and the right questions.</p><Link to="/contact" className="button button-orange">Start a conversation <MoveUpRight size={16} /></Link></div>
      <div className="closing-watermark">BF.</div>
    </section>
  </>
}
