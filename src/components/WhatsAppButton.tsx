import { MessageCircle } from 'lucide-react'
import { whatsappNumber } from '../data'

export default function WhatsAppButton() {
  const message = encodeURIComponent('Hello Black Face Printing! I’d like to enquire about a print project.')
  return <a className="whatsapp-float" href={`https://wa.me/${whatsappNumber}?text=${message}`} target="_blank" rel="noreferrer" aria-label="Chat with us on WhatsApp"><MessageCircle size={23} /><span>Let’s chat</span></a>
}
