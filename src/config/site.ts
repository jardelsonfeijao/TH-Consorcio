const instagramHandle = import.meta.env.VITE_INSTAGRAM_HANDLE?.trim().replace(/^@/, '') ?? ''

export const site = {
  brand: 'TH Consórcio',
  responsible: 'Thaysom',
  phone: import.meta.env.VITE_WHATSAPP_PHONE?.replace(/\D/g, '') ?? '',
  email: import.meta.env.VITE_CONTACT_EMAIL?.trim() ?? '',
  instagram: instagramHandle,
  slogan: 'Sua próxima conquista começa com uma escolha.',
  complement: 'Planeje hoje. Conquiste amanhã.',
  firstMessage:
    'Olá, Thaysom! Vim pelo site da TH Consórcio e gostaria de entender melhor as possibilidades para minha próxima motocicleta.',
} as const

export const instagramUrl = site.instagram
  ? `https://instagram.com/${site.instagram}`
  : undefined
