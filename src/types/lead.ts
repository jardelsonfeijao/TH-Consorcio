export type LeadAnswers = {
  objective: string
  use: string
  budget: string
  model: string
  name: string
}

export const emptyLeadAnswers: LeadAnswers = {
  objective: '',
  use: '',
  budget: '',
  model: '',
  name: '',
}

export const leadLabels = {
  objective: 'Objetivo',
  use: 'Utilização principal',
  budget: 'Orçamento mensal estimado',
  model: 'Modelo de interesse',
  name: 'Nome',
} as const
