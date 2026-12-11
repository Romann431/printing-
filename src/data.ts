export const whatsappNumber = '254700000000'

export const imageAssets = {
  hero: 'https://images.unsplash.com/photo-1773525912489-9e04df48f639?auto=format&fit=crop&w=1600&q=85',
  print: 'https://images.unsplash.com/photo-1595142571206-88f8c64a9845?auto=format&fit=crop&w=1200&q=85',
  shop: 'https://images.unsplash.com/photo-1760602672748-6a570286ce73?auto=format&fit=crop&w=1200&q=85',
  paper: 'https://images.unsplash.com/photo-1624567881801-a5a85867d990?auto=format&fit=crop&w=1200&q=85',
  signage: 'https://images.unsplash.com/photo-1618327907215-4e514efabd41?auto=format&fit=crop&w=1200&q=85',
  packaging: 'https://images.unsplash.com/photo-1585221330389-24fb30535ec7?auto=format&fit=crop&w=1200&q=85',
  team: 'https://images.unsplash.com/photo-1628891439478-c613e85af7d6?auto=format&fit=crop&w=1400&q=85',
  workspace: 'https://images.unsplash.com/photo-1522948079727-8d129da44f11?auto=format&fit=crop&w=1400&q=85',
  cards: 'https://images.unsplash.com/photo-1520764588094-8fc067746a8e?auto=format&fit=crop&w=1200&q=85',
  editorial: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?auto=format&fit=crop&w=1200&q=85',
  event: 'https://images.unsplash.com/photo-1580130775562-0ef92da028de?auto=format&fit=crop&w=1200&q=85',
  cafe: 'https://images.unsplash.com/photo-1584736286279-5d85d32ba79d?auto=format&fit=crop&w=1200&q=85',
}

export const services = [
  { number: '01', title: 'Print & paper', description: 'Beautifully finished business and general print, made to feel as good as it looks.', examples: 'Business cards · Flyers · Brochures · Invitations', image: imageAssets.paper },
  { number: '02', title: 'Large format', description: 'Make your message impossible to miss, indoors, outdoors, and everywhere in between.', examples: 'Banners · Posters · Window graphics · Wall wraps', image: imageAssets.signage },
  { number: '03', title: 'Brand essentials', description: 'The considered details that keep your brand recognisable, consistent and ready to share.', examples: 'Stationery · Labels · Stickers · Presentation kits', image: imageAssets.cards },
  { number: '04', title: 'Packaging', description: 'Thoughtful packaging and branded finishes that make every handover feel considered.', examples: 'Boxes · Sleeves · Wraps · Custom labels', image: imageAssets.packaging },
  { number: '05', title: 'Graphic design', description: 'Clear, print-ready design that gives your message a strong point of view.', examples: 'Layout · Brand collateral · Print artwork · Pre-press', image: imageAssets.editorial },
  { number: '06', title: 'Promotional products', description: 'Useful branded pieces that carry your idea beyond the page and into everyday life.', examples: 'Apparel · Notebooks · Drinkware · Branded gifts', image: imageAssets.shop },
]

export type ProjectCategory = 'Print' | 'Packaging' | 'Signage' | 'Branding'

export type Project = {
  title: string
  category: ProjectCategory
  description: string
  image: string
  shape: string
}

// Concept work and stock photography are shown as visual inspiration, not client commissions.
export const projects: Project[] = [
  { title: 'Everyday, beautifully made', category: 'Print', description: 'A print-led visual study in paper, color and confident type.', image: imageAssets.editorial, shape: 'tall' },
  { title: 'A little more shelf appeal', category: 'Packaging', description: 'An exploratory packaging concept for modern everyday goods.', image: imageAssets.packaging, shape: 'wide' },
  { title: 'Make room for good ideas', category: 'Signage', description: 'A bold, graphic approach to making a space easy to find.', image: imageAssets.event, shape: 'square' },
  { title: 'Good things, to go', category: 'Branding', description: 'A warm, tactile direction for an independent neighborhood cafe.', image: imageAssets.cafe, shape: 'tall' },
  { title: 'The art of the first hello', category: 'Print', description: 'A study of color, finish and first impressions on paper.', image: imageAssets.cards, shape: 'square' },
  { title: 'A brighter way to gather', category: 'Signage', description: 'Colorful event graphics designed to bring people together.', image: imageAssets.signage, shape: 'wide' },
]
