import type { LeadAnswers } from '../types/lead'

export type LeadField = keyof LeadAnswers

export function validateLeadField(field: LeadField, value: string): string | undefined {
  if (field === 'name' && value.trim().length < 2) {
    return 'Informe seu nome para continuar.'
  }
  if (field !== 'model' && !value.trim()) {
    return 'Escolha uma opção para continuar.'
  }
  return undefined
}

export function validateLeadAnswers(answers: LeadAnswers): Partial<Record<LeadField, string>> {
  const errors: Partial<Record<LeadField, string>> = {}
  for (const field of ['objective', 'use', 'budget', 'name'] as const) {
    const error = validateLeadField(field, answers[field])
    if (error) errors[field] = error
  }
  return errors
}
