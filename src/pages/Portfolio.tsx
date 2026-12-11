import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { ArrowLeft, ArrowRight, ArrowUpRight, X } from 'lucide-react'
import { projects, type Project } from '../data'

const filters = ['All', 'Print', 'Packaging', 'Signage', 'Branding'] as const
type Filter = typeof filters[number]

export default function Portfolio() {
  const [filter, setFilter] = useState<Filter>('All')
  const [selected, setSelected] = useState<Project | null>(null)
  const reducedMotion = useReducedMotion()
  const visible = filter === 'All' ? projects : projects.filter((project) => project.category === filter)

  useEffect(() => {
    if (!selected) return
    const handleKey = (event: KeyboardEvent) => { if (event.key === 'Escape') setSelected(null) }
    document.addEventListener('keydown', handleKey)
    document.body.classList.add('modal-open')
    return () => { document.removeEventListener('keydown', handleKey); document.body.classList.remove('modal-open') }
  }, [selected])

  return <>
    <section className="page-hero portfolio-hero"><div className="wrap portfolio-title" data-reveal><p className="eyebrow"><span className="eyebrow-dot" /> SELECTED INSPIRATION</p><h1>Ideas, made<br /><span>visible.</span></h1><p className="page-hero-lede">A collection of visual directions and concept studies from the studio—exploring what print can feel like.</p></div><div className="portfolio-hero-art" data-reveal="image"><img src={projects[0].image} alt="Editorial design inspiration" /><span>THE STUFF THAT<br />STAYS WITH YOU.</span></div></section>
    <section className="portfolio-section section-pad"><div className="wrap"><div className="portfolio-topline" data-reveal><p className="eyebrow"><span className="eyebrow-dot" /> THE PROJECT WALL</p><span className="portfolio-count">{visible.length.toString().padStart(2, '0')} / VISUAL STUDIES</span></div><div className="filter-list" role="group" aria-label="Filter portfolio by category" data-reveal>{filters.map((item) => <button key={item} className={`filter-button ${filter === item ? 'selected' : ''}`} onClick={() => setFilter(item)} aria-pressed={filter === item}>{item}<span>{item === 'All' ? projects.length : projects.filter((project) => project.category === item).length}</span></button>)}</div>
      <div className="portfolio-grid"><AnimatePresence initial={false} mode="popLayout">{visible.map((project, i) => <motion.button layout={!reducedMotion} initial={reducedMotion ? false : { opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.14 }} exit={reducedMotion ? undefined : { opacity: 0, y: 10 }} transition={{ duration: reducedMotion ? 0 : 0.34, delay: reducedMotion ? 0 : Math.min(i * 0.045, 0.2), ease: [0.22, 1, 0.36, 1] }} className={`portfolio-card ${project.shape}`} key={project.title} onClick={() => setSelected(project)} aria-label={`View ${project.title} concept study`}><div className="portfolio-card-image"><img src={project.image} alt="" loading="lazy" /><span className="portfolio-card-open"><ArrowUpRight size={19} /></span><span className="portfolio-card-index">{String(i + 1).padStart(2, '0')}</span></div><div className="portfolio-card-meta"><div><span>{project.category} · Concept study</span><h3>{project.title}</h3></div><ArrowRight size={17} /></div></motion.button>)}</AnimatePresence></div>
      <p className="demo-note portfolio-demo-note">These are concept studies paired with demonstration photography, not a record of commissioned client projects.</p>
    </div></section>
    <AnimatePresence>
      {selected && <motion.div className="lightbox" role="dialog" aria-modal="true" aria-label={`${selected.title} concept study`} onClick={() => setSelected(null)} initial={reducedMotion ? false : { opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: reducedMotion ? 0 : 0.2 }}>
        <motion.button className="lightbox-close" onClick={() => setSelected(null)} aria-label="Close image" initial={reducedMotion ? false : { opacity: 0, rotate: 35 }} animate={{ opacity: 1, rotate: 0 }} exit={reducedMotion ? undefined : { opacity: 0, rotate: 35 }} transition={{ duration: reducedMotion ? 0 : 0.24 }}><X size={22} /></motion.button>
        <motion.button className="lightbox-back" onClick={() => setSelected(null)} initial={reducedMotion ? false : { opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }} exit={reducedMotion ? undefined : { opacity: 0 }} transition={{ duration: reducedMotion ? 0 : 0.25 }}><ArrowLeft size={16} /> Back to studies</motion.button>
        <motion.div className="lightbox-content" onClick={(event) => event.stopPropagation()} initial={reducedMotion ? false : { opacity: 0, y: 14, scale: 0.985 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={reducedMotion ? undefined : { opacity: 0, y: 6, scale: 0.99 }} transition={{ duration: reducedMotion ? 0 : 0.32, ease: [0.22, 1, 0.36, 1] }}><img src={selected.image} alt={selected.title} /><div className="lightbox-caption"><span>{selected.category} · Concept study</span><h2>{selected.title}</h2><p>{selected.description}</p></div></motion.div>
      </motion.div>}
    </AnimatePresence>
  </>
}
