import { useState } from 'react'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import { site } from '../config/site'

const links = [
  ['Como funciona', '#como-funciona'],
  ['Motocicletas', '#categorias'],
  ['Sobre', '#sobre'],
  ['Dúvidas', '#duvidas'],
] as const

export function BrandMark() {
  return (
    <a className="brand" href="#inicio" aria-label={`${site.brand}, início`}>
      <span className="brand-mark" aria-hidden="true"><span>TH</span><i /></span>
      <span className="brand-name">TH <b>CONSÓRCIO</b></span>
    </a>
  )
}

export function Header() {
  const [open, setOpen] = useState(false)

  return (
    <header className="site-header">
      <div className="header-inner">
        <BrandMark />
        <button
          className="menu-toggle"
          type="button"
          aria-label={open ? 'Fechar menu' : 'Abrir menu'}
          aria-expanded={open}
          aria-controls="primary-navigation"
          onClick={() => setOpen(!open)}
        >
          {open ? <X size={21} /> : <Menu size={21} />}
        </button>
        <nav id="primary-navigation" className={`primary-nav${open ? ' is-open' : ''}`} aria-label="Navegação principal">
          <a href="#inicio" onClick={() => setOpen(false)}>Início</a>
          {links.map(([label, href]) => (
            <a href={href} key={href} onClick={() => setOpen(false)}>{label}</a>
          ))}
        </nav>
        <a className="header-cta" href="#conversa">
          Vamos conversar <ArrowUpRight size={16} aria-hidden="true" />
        </a>
      </div>
    </header>
  )
}
