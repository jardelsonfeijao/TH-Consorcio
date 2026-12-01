import { describe, expect, it } from 'vitest'
import { buildLeadMessage, createWhatsAppUrl } from './whatsapp'
import { validateLeadAnswers, validateLeadField } from './validation'
import { emptyLeadAnswers } from '../types/lead'

describe('WhatsApp utilities', () => {
  it('builds a readable lead message and fills an optional model', () => {
    const message = buildLeadMessage({
      objective: 'Quero minha primeira motocicleta',
      use: 'Uso pessoal',
      budget: 'Até R$ 300',
      model: '  ',
      name: '  Marina  ',
    })

    expect(message).toContain('Olá, Thaysom!')
    expect(message).toContain('Meu nome: Marina')
    expect(message).toContain('Orçamento mensal estimado: Até R$ 300')
    expect(message).toContain('Modelo de interesse: Ainda não defini')
  })

  it('encodes the full message in a wa.me URL and strips phone punctuation', () => {
    const url = createWhatsAppUrl('+55 (11) 99999-0000', 'Oi, Thaysom! R$ 300 & CG')

    expect(url).toBe(`https://wa.me/5511999990000?text=${encodeURIComponent('Oi, Thaysom! R$ 300 & CG')}`)
    expect(url).toContain('%26')
  })

  it('refuses to create a link for an unconfigured or incomplete phone', () => {
    expect(createWhatsAppUrl('', 'Oi')).toBeNull()
    expect(createWhatsAppUrl('1199999', 'Oi')).toBeNull()
  })
})

describe('lead validation', () => {
  it('requires a selection for mandatory choice questions and a two-character name', () => {
    expect(validateLeadField('objective', '')).toMatch(/Escolha/)
    expect(validateLeadField('name', 'A')).toMatch(/nome/)
    expect(validateLeadField('name', ' Ana ')).toBeUndefined()
    expect(validateLeadField('model', '')).toBeUndefined()
  })

  it('reports all required fields while allowing the optional model to stay empty', () => {
    const errors = validateLeadAnswers({ ...emptyLeadAnswers, model: '' })
    expect(Object.keys(errors).sort()).toEqual(['budget', 'name', 'objective', 'use'])
  })
})
