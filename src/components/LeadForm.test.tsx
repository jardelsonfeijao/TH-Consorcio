import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import { LeadForm } from './LeadForm'

describe('LeadForm', () => {
  it('moves through the questions, reviews all answers, and allows edits', async () => {
    const user = userEvent.setup()
    render(<LeadForm />)

    await user.click(screen.getByRole('button', { name: /quero minha primeira motocicleta/i }))
    expect(screen.getByRole('heading', { name: /o que você quer conquistar/i })).toBeInTheDocument()
    await user.click(screen.getByRole('button', { name: 'Continuar' }))

    await user.click(screen.getByRole('button', { name: /trabalho e deslocamento/i }))
    await user.click(screen.getByRole('button', { name: 'Continuar' }))

    await user.click(screen.getByRole('button', { name: /entre r\$ 300 e r\$ 500/i }))
    expect(screen.getByText(/não representa uma parcela/i)).toBeInTheDocument()
    await user.click(screen.getByRole('button', { name: 'Continuar' }))

    await user.type(screen.getByLabelText(/modelo que você tem em mente/i), 'Bros')
    await user.click(screen.getByRole('button', { name: 'Continuar' }))
    await user.type(screen.getByLabelText('Seu nome'), 'Marina Silva')
    await user.click(screen.getByRole('button', { name: /revisar respostas/i }))

    expect(screen.getByRole('heading', { name: /revise seus dados/i })).toBeInTheDocument()
    expect(screen.getByText('Marina Silva')).toBeInTheDocument()
    expect(screen.getByText('Bros')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /enviar pelo whatsapp/i })).toBeDisabled()

    await user.click(screen.getByRole('button', { name: 'Editar Objetivo' }))
    expect(screen.getByRole('heading', { name: /o que você quer conquistar/i })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /quero minha primeira motocicleta/i })).toHaveAttribute('aria-pressed', 'true')
  })

  it('does not advance from a required choice or name when the answer is missing', async () => {
    const user = userEvent.setup()
    render(<LeadForm />)

    await user.click(screen.getByRole('button', { name: 'Continuar' }))
    expect(screen.getByRole('alert')).toHaveTextContent('Escolha uma opção')

    await user.click(screen.getByRole('button', { name: /quero minha primeira motocicleta/i }))
    await user.click(screen.getByRole('button', { name: 'Continuar' }))
    await user.click(screen.getByRole('button', { name: /uso pessoal/i }))
    await user.click(screen.getByRole('button', { name: 'Continuar' }))
    await user.click(screen.getByRole('button', { name: /ainda não sei/i }))
    await user.click(screen.getByRole('button', { name: 'Continuar' }))
    await user.click(screen.getByRole('button', { name: 'Continuar' }))
    await user.click(screen.getByRole('button', { name: /revisar respostas/i }))
    expect(screen.getByRole('alert')).toHaveTextContent('Informe seu nome')
  })
})
