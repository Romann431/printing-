import { ArrowUpRight, BriefcaseBusiness, Camera, MapPin } from 'lucide-react'
import { Link } from 'react-router-dom'

export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-top" data-reveal>
          <div className="footer-callout">
            <p className="eyebrow"><span className="eyebrow-dot" /> GOOD IDEAS LOOK GOOD IN PRINT</p>
            <h2>Let’s make<br /><span>something matter.</span></h2>
            <Link to="/contact" className="button button-orange">Start a project <ArrowUpRight size={16} /></Link>
          </div>
          <div className="footer-links">
            <div><p className="footer-label">Explore</p><Link to="/about">About us</Link><Link to="/services">Our services</Link><Link to="/portfolio">Selected work</Link></div>
            <div><p className="footer-label">Say hello</p><a href="mailto:hello@blackfaceprinting.com">hello@blackfaceprinting.com</a><a href="tel:+254700000000">+254 700 000 000</a><p className="footer-location"><MapPin size={14} /> Nairobi, Kenya</p></div>
            <div><p className="footer-label">Follow along</p><a href="https://www.instagram.com/" target="_blank" rel="noreferrer">Instagram <Camera size={14} /></a><a href="https://www.linkedin.com/" target="_blank" rel="noreferrer">LinkedIn <BriefcaseBusiness size={14} /></a></div>
          </div>
        </div>
        <div className="footer-bottom"><Link className="footer-wordmark" to="/">bf<span>.</span></Link><p>© {new Date().getFullYear()} Black Face Printing. Made with intention.</p><a href="#top">Back to top <ArrowUpRight size={13} /></a></div>
      </div>
    </footer>
  )
}
