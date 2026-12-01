import type { LeadAnswers } from '../types/lead'

export type LeadField = keyof LeadAnswers

export function validateLeadField(field: LeadField, value: string): string | undefined {
  if (field === 'name' && value.trim().length < 2) {
    return 'Informe seu nome para continuar.'
  }
  if (field === 'downPayment') {
    const amount = value.trim().replace(/^R\$\s*/i, '')
    const normalizedAmount = amount.includes(',')
      ? amount.replace(/\./g, '').replace(',', '.')
      : amount
    if (!Number.isFinite(Number(normalizedAmount)) || Number(normalizedAmount) <= 0) {
      return 'Informe um valor disponível maior que zero.'
    }
  }
  if (field !== 'model' && field !== 'downPayment' && !value.trim()) {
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
  const interestError = validateLeadField('downPaymentInterest', answers.downPaymentInterest)
  if (interestError) errors.downPaymentInterest = interestError
  if (answers.downPaymentInterest === 'Sim') {
    const error = validateLeadField('downPayment', answers.downPayment)
    if (error) errors.downPayment = error
  }
  return errors
}
