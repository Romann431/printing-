import { useState } from 'react'
import type { FormEvent } from 'react'
import { ArrowRight, CheckCircle2, Clock3, Mail, MapPin, MessageCircle, Phone } from 'lucide-react'
import { useSearchParams } from 'react-router-dom'
import { imageAssets, whatsappNumber } from '../data'

type FormValues = { name: string; email: string; service: string; message: string }
type FormErrors = Partial<Record<keyof FormValues, string>>

export default function Contact() {
  const [params] = useSearchParams()
  const [values, setValues] = useState<FormValues>({ name: '', email: '', service: params.get('service') ?? '', message: '' })
  const [errors, setErrors] = useState<FormErrors>({})
  const [submitted, setSubmitted] = useState(false)
  const [whatsappLink, setWhatsappLink] = useState('')

  function validate() {
    const next: FormErrors = {}
    if (!values.name.trim()) next.name = 'Please add your name.'
    if (!values.email.trim()) next.email = 'Please add your email address.'
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) next.email = 'Please enter a valid email address.'
    if (!values.message.trim()) next.message = 'Tell us a little about your project.'
    setErrors(next)
    return Object.keys(next).length === 0
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setSubmitted(false)
    setWhatsappLink('')
    if (!validate()) return
    const message = [
      'Hello Black Face Printing!',
      '',
      `Name: ${values.name}`,
      `Email: ${values.email}`,
      `Interested in: ${values.service || 'Not sure yet'}`,
      '',
      `Project details: ${values.message}`,
    ].join('\n')
    const link = `https://wa.me/${whatsappNumber}?${new URLSearchParams({ text: message })}`
    setWhatsappLink(link)
    window.open(link, '_blank', 'noopener,noreferrer')
    setSubmitted(true)
  }

  function update(field: keyof FormValues, value: string) {
    setValues((current) => ({ ...current, [field]: value }))
    if (errors[field]) setErrors((current) => ({ ...current, [field]: undefined }))
  }

  return <>
    <section className="contact-hero"><div className="wrap contact-hero-grid"><div data-reveal><p className="eyebrow"><span className="eyebrow-dot" /> YOUR IDEA, OUR INBOX</p><h1>Let’s make<br /><span>it happen.</span></h1><p className="page-hero-lede">Big brief or back-of-a-napkin thought—we’re all ears. Tell us what you have in mind.</p><div className="contact-details"><a href="mailto:hello@blackfaceprinting.com"><Mail size={17} /><span><small>EMAIL US</small>hello@blackfaceprinting.com</span></a><a href="tel:+254700000000"><Phone size={17} /><span><small>GIVE US A RING</small>+254 700 000 000</span></a><div><MapPin size={17} /><span><small>COME SAY HELLO</small>Nairobi, Kenya</span></div></div></div><div className="contact-visual" data-reveal="image"><img src={imageAssets.print} alt="Colorful type and rollers on a letterpress machine" /><div className="contact-shape">GOOD<br />IDEAS<br /><span>WELCOME.</span></div><p><Clock3 size={15} /> Monday–Friday · 9am–5pm EAT</p></div></div></section>
    <section className="contact-section section-pad"><div className="wrap contact-form-grid"><div className="contact-form-aside" data-reveal><p className="eyebrow"><span className="eyebrow-dot" /> START A CONVERSATION</p><h2>What are you<br /><span className="accent-text">thinking?</span></h2><p>Share whatever you know so far. We’ll get back to you with the right questions and a good next step.</p><a href={`https://wa.me/${whatsappNumber}?text=${encodeURIComponent('Hello Black Face Printing! I have a question about a print project.')}`} target="_blank" rel="noreferrer" className="text-link"><MessageCircle size={16} /> Prefer WhatsApp? Message us</a></div>
      <form className="contact-form" data-reveal onSubmit={submit} noValidate>
        <div className="form-row"><label htmlFor="name">Your name <span>*</span><input id="name" name="name" value={values.name} onChange={(e) => update('name', e.target.value)} aria-invalid={Boolean(errors.name)} aria-describedby={errors.name ? 'name-error' : undefined} placeholder="What should we call you?" autoComplete="name" />{errors.name && <span className="form-error" id="name-error">{errors.name}</span>}</label><label htmlFor="email">Email address <span>*</span><input id="email" name="email" type="email" value={values.email} onChange={(e) => update('email', e.target.value)} aria-invalid={Boolean(errors.email)} aria-describedby={errors.email ? 'email-error' : undefined} placeholder="you@somewhere.com" autoComplete="email" />{errors.email && <span className="form-error" id="email-error">{errors.email}</span>}</label></div>
        <label htmlFor="service">What are you interested in?<select id="service" name="service" value={values.service} onChange={(e) => update('service', e.target.value)}><option value="">Choose a service (optional)</option><option>Print &amp; paper</option><option>Large format</option><option>Brand essentials</option><option>Packaging</option><option>Graphic design</option><option>Promotional products</option><option>Something else</option></select></label>
        <label htmlFor="message">Tell us a little about your project <span>*</span><textarea id="message" name="message" value={values.message} onChange={(e) => update('message', e.target.value)} aria-invalid={Boolean(errors.message)} aria-describedby={errors.message ? 'message-error' : undefined} placeholder="The more we know, the better we can help..." rows={5} />{errors.message && <span className="form-error" id="message-error">{errors.message}</span>}</label>
        <div className="form-submit-row"><p>We’ll only use your details to get back to you.</p><button className="button button-orange" type="submit">Send your enquiry <ArrowRight size={16} /></button></div>
        {submitted && <p className="form-success" role="status"><CheckCircle2 size={18} /><span>Your enquiry is ready. <a href={whatsappLink} target="_blank" rel="noreferrer">Open your WhatsApp message</a> and send it there.</span></p>}
      </form>
    </div></section>
  </>
}
