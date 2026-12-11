import { useState } from 'react'
import { useEffect } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { ArrowUpRight, Menu, X } from 'lucide-react'

const links = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/services', label: 'Services' },
  { to: '/portfolio', label: 'Portfolio' },
  { to: '/contact', label: 'Contact' },
]

export default function SiteHeader() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const reducedMotion = useReducedMotion()
  const closeMenu = () => setOpen(false)

  useEffect(() => {
    const sentinel = document.getElementById('top-sentinel')
    if (!sentinel || !('IntersectionObserver' in window)) return

    const observer = new IntersectionObserver(([entry]) => setScrolled(!entry.isIntersecting), { threshold: 0 })
    observer.observe(sentinel)
    return () => observer.disconnect()
  }, [])

  return (
    <header className={`site-header ${scrolled ? 'is-scrolled' : ''}`}>
      <div className="header-inner wrap">
        <Link className="brand" to="/" aria-label="Black Face Printing home" onClick={closeMenu}>
          <span className="brand-mark">bf<span>.</span></span>
          <span className="brand-name">BLACK FACE<span>PRINTING STUDIO</span></span>
        </Link>
        <button className="menu-toggle" onClick={() => setOpen(!open)} aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} aria-controls="main-nav">
          <AnimatePresence mode="wait" initial={false}>
            <motion.span key={open ? 'close' : 'menu'} initial={reducedMotion ? false : { opacity: 0, rotate: open ? 45 : -45, scale: 0.8 }} animate={{ opacity: 1, rotate: 0, scale: 1 }} exit={reducedMotion ? undefined : { opacity: 0, rotate: open ? -45 : 45, scale: 0.8 }} transition={{ duration: reducedMotion ? 0 : 0.16 }}>
              {open ? <X size={23} /> : <Menu size={23} />}
            </motion.span>
          </AnimatePresence>
        </button>
        <nav id="main-nav" className={`main-nav ${open ? 'is-open' : ''}`} aria-label="Main navigation">
          {links.map(({ to, label }) => (
            <NavLink key={to} to={to} end={to === '/'} onClick={closeMenu} className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>{label}</NavLink>
          ))}
          <Link className="button button-orange nav-cta" to="/contact" onClick={closeMenu}>Let’s talk <ArrowUpRight size={16} /></Link>
        </nav>
      </div>
    </header>
  )
}
