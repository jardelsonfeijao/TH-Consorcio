import type { LeadAnswers } from '../types/lead'

const PHONE_DIGITS_MINIMUM = 10

export function buildLeadMessage(answers: LeadAnswers, consultant = 'Thaysom'): string {
  return [
    `Olá, ${consultant}! Vim pelo site da TH Consórcio e gostaria de conversar sobre minha próxima motocicleta.`,
    '',
    `Meu nome: ${answers.name.trim()}`,
    '',
    `Meu objetivo: ${answers.objective}`,
    '',
    `Utilização: ${answers.use}`,
    '',
    `Orçamento mensal estimado: ${answers.budget}`,
    '',
    `Modelo de interesse: ${answers.model.trim() || 'Ainda não defini'}`,
    '',
    'Gostaria de conhecer as possibilidades e entender como funciona.',
  ].join('\n')
}

export function createWhatsAppUrl(phone: string, message: string): string | null {
  const digits = phone.replace(/\D/g, '')
  if (digits.length < PHONE_DIGITS_MINIMUM) return null

  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`
}
