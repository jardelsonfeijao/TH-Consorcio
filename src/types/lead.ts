export type LeadAnswers = {
  objective: string
  use: string
  budget: string
  model: string
  downPaymentInterest: string
  downPayment: string
  name: string
}

export const emptyLeadAnswers: LeadAnswers = {
  objective: '',
  use: '',
  budget: '',
  model: '',
  downPaymentInterest: '',
  downPayment: '',
  name: '',
}

export const leadLabels = {
  objective: 'Objetivo',
  use: 'Utilização principal',
  budget: 'Orçamento mensal estimado',
  model: 'Modelo de interesse',
  downPaymentInterest: 'Interesse em dar entrada ou ofertar lance',
  downPayment: 'Valor disponível para entrada ou lance',
  name: 'Nome',
} as const
