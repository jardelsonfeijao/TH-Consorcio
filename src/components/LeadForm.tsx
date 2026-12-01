import { useState } from 'react'
import { ArrowLeft, ArrowRight, Check, ChevronRight, LockKeyhole, Send } from 'lucide-react'
import { budgets, objectives, uses } from '../data/content'
import { site } from '../config/site'
import { emptyLeadAnswers, leadLabels, type LeadAnswers } from '../types/lead'
import { buildLeadMessage, createWhatsAppUrl } from '../utils/whatsapp'
import { validateLeadField, validateLeadAnswers, type LeadField } from '../utils/validation'

const steps: { field: LeadField; eyebrow: string; title: string; options?: string[] }[] = [
  { field: 'objective', eyebrow: '01 / SEU OBJETIVO', title: 'O que você quer conquistar?', options: objectives },
  { field: 'use', eyebrow: '02 / SUA ROTINA', title: 'Como a moto vai fazer parte do seu dia?', options: uses },
  { field: 'budget', eyebrow: '03 / SEU PLANEJAMENTO', title: 'Que valor mensal cabe no seu planejamento?', options: budgets },
  { field: 'model', eyebrow: '04 / SEU INTERESSE', title: 'Tem algum modelo em mente?', options: undefined },
  { field: 'name', eyebrow: '05 / PARA CONVERSARMOS', title: 'Como podemos chamar você?', options: undefined },
]

export function LeadForm() {
  const [answers, setAnswers] = useState<LeadAnswers>(emptyLeadAnswers)
  const [step, setStep] = useState(0)
  const [error, setError] = useState('')
  const review = step === steps.length
  const current = steps[Math.min(step, steps.length - 1)]
  const progress = review ? 100 : Math.round(((step + 1) / (steps.length + 1)) * 100)

  function update(field: LeadField, value: string) {
    setAnswers((previous) => {
      const nextAnswers = { ...previous, [field]: value }
      if (field === 'downPaymentInterest' && value !== 'Sim') nextAnswers.downPayment = ''
      return nextAnswers
    })
    setError('')
  }

  function next() {
    if (step < steps.length) {
      const field = steps[step].field
      const message = validateLeadField(field, answers[field])
      if (message) {
        setError(message)
        return
      }
      if (field === 'model') {
        const interestError = validateLeadField('downPaymentInterest', answers.downPaymentInterest)
        if (interestError) {
          setError('Informe se você tem interesse em dar entrada ou ofertar um lance.')
          return
        }
        if (answers.downPaymentInterest === 'Sim') {
          const downPaymentError = validateLeadField('downPayment', answers.downPayment)
          if (downPaymentError) {
            setError(downPaymentError)
            return
          }
        }
      }
    }
    setError('')
    setStep((previous) => Math.min(previous + 1, steps.length))
  }

  function back() {
    setError('')
    setStep((previous) => Math.max(previous - 1, 0))
  }

  function sendToWhatsApp() {
    const errors = validateLeadAnswers(answers)
    if (Object.keys(errors).length > 0) {
      setError('Revise as respostas obrigatórias antes de continuar.')
      return
    }
    const url = createWhatsAppUrl(site.phone, buildLeadMessage(answers, site.responsible))
    if (url) window.location.assign(url)
  }

  return (
    <div className="lead-form" aria-label="Formulário de atendimento">
      <div className="form-topline">
        <span>{review ? '06 / REVISÃO' : current.eyebrow}</span>
        <span>{progress}%</span>
      </div>
      <div className="progress-track" role="progressbar" aria-label="Progresso do formulário" aria-valuemin={0} aria-valuemax={100} aria-valuenow={progress}>
        <span style={{ width: `${progress}%` }} />
      </div>

      {review ? (
        <section className="form-step" aria-live="polite">
          <span className="step-kicker">TUDO CERTO ATÉ AQUI?</span>
          <h3>Revise seus dados antes de conversar.</h3>
          <p className="review-intro">Você poderá ajustar qualquer resposta antes de abrir o WhatsApp.</p>
          <dl className="review-list">
            {(Object.keys(leadLabels) as LeadField[])
              .filter((field) => field !== 'downPayment' || answers.downPaymentInterest === 'Sim')
              .map((field) => (
              <div className="review-row" key={field}>
                <dt>{leadLabels[field]}</dt>
                <dd>{field === 'downPaymentInterest'
                  ? answers.downPaymentInterest || 'Ainda não informado'
                  : field === 'downPayment'
                    ? `R$ ${answers.downPayment}`
                    : answers[field].trim() || (field === 'model' ? 'Ainda não defini' : '—')}</dd>
                <button type="button" className="edit-answer" onClick={() => setStep(steps.findIndex((item) => item.field === (field === 'downPaymentInterest' || field === 'downPayment' ? 'model' : field)))} aria-label={`Editar ${leadLabels[field]}`}>
                  Editar
                </button>
              </div>
            ))}
          </dl>
          <p className="privacy-note"><LockKeyhole size={15} aria-hidden="true" /> Seus dados só serão usados para preparar esta conversa.</p>
          {!site.phone && <p className="config-note" role="status">O atendimento pelo WhatsApp será ativado quando o telefone for configurado no arquivo .env.</p>}
          <div className="form-actions">
            <button className="button button-quiet" type="button" onClick={back}><ArrowLeft size={17} /> Voltar</button>
            <button className="button button-primary" type="button" onClick={sendToWhatsApp} disabled={!site.phone}>
              Enviar pelo WhatsApp <Send size={16} aria-hidden="true" />
            </button>
          </div>
        </section>
      ) : (
        <section className="form-step" aria-live="polite" key={current.field}>
          <span className="step-kicker">{current.eyebrow}</span>
          <h3>{current.title}</h3>

          {current.options ? (
            <div className="option-list" role="group" aria-label={current.title}>
              {current.options.map((option) => (
                <button
                  className={`option-button${answers[current.field] === option ? ' is-selected' : ''}`}
                  type="button"
                  aria-pressed={answers[current.field] === option}
                  key={option}
                  onClick={() => update(current.field, option)}
                >
                  <span>{option}</span>
                  <span className="option-indicator" aria-hidden="true">{answers[current.field] === option ? <Check size={15} /> : <ChevronRight size={16} />}</span>
                </button>
              ))}
            </div>
          ) : current.field === 'model' ? (
            <>
              <div className="field-wrap">
                <label htmlFor="lead-model">Modelo que você tem em mente <span>(opcional)</span></label>
                <input id="lead-model" type="text" placeholder="Ex.: Pop, CG Fan, Bros, CB ou outro" value={answers.model} onChange={(event) => update('model', event.target.value)} />
                <p className="field-hint">Ainda está pesquisando? Tudo bem deixar em branco.</p>
              </div>
              <div className="entry-interest">
                <label>Tem interesse em dar entrada ou ofertar um lance?</label>
                <div className="option-list" role="group" aria-label="Interesse em dar entrada ou ofertar um lance" aria-describedby={error && !answers.downPaymentInterest ? 'down-payment-error' : undefined}>
                  {['Sim', 'Não'].map((option) => (
                    <button
                      className={`option-button${answers.downPaymentInterest === option ? ' is-selected' : ''}`}
                      type="button"
                      aria-pressed={answers.downPaymentInterest === option}
                      key={option}
                      onClick={() => update('downPaymentInterest', option)}
                    >
                      <span>{option}</span>
                      <span className="option-indicator" aria-hidden="true">{answers.downPaymentInterest === option ? <Check size={15} /> : <ChevronRight size={16} />}</span>
                    </button>
                  ))}
                </div>
                {answers.downPaymentInterest === 'Sim' && (
                  <div className="field-wrap down-payment-field">
                    <label htmlFor="lead-down-payment">Quanto você tem disponível?</label>
                    <div className="currency-input">
                      <span aria-hidden="true">R$</span>
                      <input
                        id="lead-down-payment"
                        type="text"
                        inputMode="decimal"
                        placeholder="Ex.: 5.000,00"
                        value={answers.downPayment}
                        onChange={(event) => update('downPayment', event.target.value)}
                        aria-describedby={error ? 'down-payment-error' : 'down-payment-hint'}
                        aria-invalid={Boolean(error)}
                      />
                    </div>
                    <p className="field-hint" id="down-payment-hint">Informe um valor aproximado. A oferta e a contemplação dependem das regras do grupo.</p>
                  </div>
                )}
              </div>
            </>
          ) : (
            <div className="field-wrap">
              <label htmlFor="lead-name">Seu nome</label>
              <input id="lead-name" type="text" autoComplete="name" placeholder="Como você gostaria de ser chamado?" value={answers.name} onChange={(event) => update('name', event.target.value)} onKeyDown={(event) => { if (event.key === 'Enter') next() }} aria-describedby={error ? 'name-error' : undefined} aria-invalid={Boolean(error)} />
            </div>
          )}

          {current.field === 'budget' && <p className="budget-disclaimer">Esse valor é só uma referência de orçamento informada por você. Não representa uma parcela ou oferta disponível.</p>}
          {error && <p className="field-error" id={current.field === 'name' ? 'name-error' : current.field === 'model' ? 'down-payment-error' : undefined} role="alert">{error}</p>}

          <div className="form-actions">
            {step > 0 ? <button className="button button-quiet" type="button" onClick={back}><ArrowLeft size={17} /> Voltar</button> : <span />}
            {current.field === 'model' ? (
              <button className="button button-primary" type="button" onClick={next}>Continuar <ArrowRight size={17} /></button>
            ) : current.field === 'name' ? (
              <button className="button button-primary" type="button" onClick={next}>Revisar respostas <ArrowRight size={17} /></button>
            ) : <button className="button button-primary" type="button" onClick={next}>Continuar <ArrowRight size={17} /></button>}
          </div>
        </section>
      )}
    </div>
  )
}
