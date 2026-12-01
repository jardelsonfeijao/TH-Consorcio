import { useState } from 'react'
import {
  ArrowDown, ArrowRight, ArrowUpRight, Bike, Camera, Check, CircleHelp,
  Mail, MessageCircle, MoveUpRight, ShieldCheck, Sparkles, WalletCards,
} from 'lucide-react'
import { Header, BrandMark } from './components/Header'
import { LeadForm } from './components/LeadForm'
import { articles, faqItems, motorcycleCategories } from './data/content'
import { instagramUrl, site } from './config/site'
import { createWhatsAppUrl } from './utils/whatsapp'

const emailUrl = site.email
  ? `mailto:${site.email}?subject=${encodeURIComponent('Conversa sobre minha próxima motocicleta')}&body=${encodeURIComponent('Olá, Thaysom! Vim pelo site da TH Consórcio e gostaria de conversar sobre minha próxima motocicleta.')}`
  : undefined

export default function App() {
  const [activeFaq, setActiveFaq] = useState<number | null>(0)
  const whatsappUrl = createWhatsAppUrl(site.phone, site.firstMessage)

  return (
    <div className="app-shell min-h-screen">
      <a className="skip-link" href="#conteudo">Pular para o conteúdo</a>
      <Header />

      <main id="conteudo">
        <section className="hero" id="inicio">
          <div className="hero-image" role="img" aria-label="Motociclista ao lado de uma motocicleta em um mirante urbano ao amanhecer" />
          <div className="hero-overlay" />
          <div className="hero-content page-wrap">
            <span className="eyebrow eyebrow-light"><i /> ORIENTAÇÃO INDEPENDENTE PARA SUA PRÓXIMA MOTO</span>
            <h1>Sua primeira moto pode estar <em>mais perto</em> do que você imagina.</h1>
            <p>Conheça o consórcio sem complicação e organize seus próximos passos com orientação próxima, no seu ritmo.</p>
            <div className="hero-actions">
              <a className="button button-accent" href="#conversa">Quero planejar minha conquista <ArrowUpRight size={18} /></a>
              <a className="hero-text-link" href="#entenda">Entenda como funciona <ArrowDown size={16} /></a>
            </div>
            <div className="hero-footnote"><span className="hero-seal"><Bike size={17} /></span><span>Uma conversa clara.<br /><b>Uma escolha consciente.</b></span></div>
          </div>
          <div className="hero-caption"><span>LIBERDADE EM MOVIMENTO</span><span>01 — TH CONSÓRCIO</span></div>
          <a className="scroll-cue" href="#por-que" aria-label="Role para conhecer a TH Consórcio"><ArrowDown size={17} /></a>
        </section>

        <section className="intro-section section-pad" id="por-que">
          <div className="page-wrap intro-layout">
            <div className="intro-mark"><span>TH</span><i /></div>
            <div className="intro-copy">
              <span className="eyebrow">MOBILIDADE MUDA ROTINAS</span>
              <h2>Uma moto não é só o destino.<br /><em>É tudo o que fica mais possível.</em></h2>
              <p>O caminho até a sua próxima motocicleta começa com perguntas reais: o que você precisa, quanto pode planejar e quais condições fazem sentido para sua vida.</p>
              <a className="text-link" href="#como-funciona">Conheça a orientação <ArrowRight size={17} /></a>
            </div>
            <div className="intro-note"><span>01</span><p>Sem pressa para decidir.<br />Com clareza para escolher.</p><ArrowDown size={17} /></div>
          </div>
        </section>

        <section className="audience-section" aria-labelledby="audience-title">
          <div className="page-wrap audience-wrap">
            <div className="section-heading audience-heading">
              <span className="eyebrow">A SUA HISTÓRIA, DO SEU JEITO</span>
              <h2 id="audience-title">Qual é o próximo passo<br /><em>que você quer dar?</em></h2>
            </div>
            <div className="audience-list">
              {[
                ['01', 'Quero começar', 'Minha primeira motocicleta, com planejamento desde o início.'],
                ['02', 'Quero chegar mais longe', 'Uma moto que acompanhe trabalho, deslocamentos e novos caminhos.'],
                ['03', 'Quero mudar de fase', 'Estou pensando em trocar de moto ou conhecer outra categoria.'],
                ['04', 'Quero entender antes', 'Tenho dúvidas e quero conhecer as possibilidades com calma.'],
              ].map(([number, title, detail]) => (
                <article className="audience-row" key={number}>
                  <span className="row-number">{number}</span><h3>{title}</h3><p>{detail}</p><ArrowUpRight size={18} aria-hidden="true" />
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="categories-section section-pad" id="categorias">
          <div className="page-wrap">
            <div className="categories-heading">
              <div><span className="eyebrow">PARA CADA RITMO, UM CAMINHO</span><h2>O que combina<br /><em>com a sua rotina?</em></h2></div>
              <p>De modelos urbanos a categorias intermediárias e superiores, o ponto de partida é entender como você quer usar sua próxima moto.</p>
            </div>
            <div className="category-showcase">
              <div className="category-art" aria-hidden="true">
                <div className="art-orbit orbit-one" /><div className="art-orbit orbit-two" />
                <div className="art-bike-mark"><Bike size={108} strokeWidth={0.8} /></div>
                <span className="art-word art-word-one">CIDADE</span><span className="art-word art-word-two">CAMINHO</span>
                <span className="art-small-label">A SUA PRÓXIMA<br />POSSIBILIDADE</span>
                <span className="art-stamp">TH <b>01</b></span>
              </div>
              <div className="category-list">
                {motorcycleCategories.map((category) => (
                  <article className="category-row" key={category.number}>
                    <span className="category-number">{category.number}</span>
                    <div className="category-main"><h3>{category.name}</h3><span>{category.reference}</span></div>
                    <p>{category.note}</p>
                    <MoveUpRight size={17} aria-hidden="true" />
                  </article>
                ))}
                <p className="category-disclaimer">Pop, CG Fan, Bros e CB são referências ilustrativas. A TH Consórcio é uma consultoria independente; não representa fabricantes ou administradoras.</p>
              </div>
            </div>
          </div>
        </section>

        <section className="explainer-section section-pad" id="entenda">
          <div className="page-wrap explainer-layout">
            <div className="explainer-intro">
              <span className="eyebrow eyebrow-light">ANTES DE ESCOLHER</span>
              <h2>Consórcio,<br /><em>sem mistério.</em></h2>
              <p>Uma forma de compra planejada em grupo. Entender as regras, os custos e o tempo envolvido ajuda você a avaliar se esse caminho combina com seus planos.</p>
              <a className="text-link text-link-light" href="#duvidas">Ver perguntas frequentes <ArrowRight size={17} /></a>
            </div>
            <div className="consortium-map">
              <div className="map-line" aria-hidden="true" />
              <article className="map-step">
                <span className="map-icon"><WalletCards size={20} /></span><span className="map-number">01</span>
                <h3>Contribuições</h3><p>Participantes contribuem com valores previstos no contrato para formar o fundo comum do grupo.</p>
              </article>
              <article className="map-step">
                <span className="map-icon"><Sparkles size={20} /></span><span className="map-number">02</span>
                <h3>Assembleias</h3><p>Podem ocorrer contemplações por sorteio ou lance, conforme as regras e a disponibilidade do grupo.</p>
              </article>
              <article className="map-step">
                <span className="map-icon"><Check size={20} /></span><span className="map-number">03</span>
                <h3>Carta de crédito</h3><p>Após a contemplação e demais etapas contratuais, a carta pode ser usada segundo as regras da administradora.</p>
              </article>
              <div className="cost-note"><ShieldCheck size={18} /><span><b>Leia todos os custos.</b> Taxa de administração, fundo de reserva, seguro e outras cobranças variam por contrato.</span></div>
            </div>
          </div>
          <div className="page-wrap caution-strip"><CircleHelp size={17} /><span>Contemplação não tem data garantida. Consórcio não é financiamento e não significa crédito imediato.</span></div>
        </section>

        <section className="steps-section section-pad" id="como-funciona">
          <div className="page-wrap steps-layout">
            <div className="steps-heading"><span className="eyebrow">SIMPLES PARA COMEÇAR</span><h2>Três passos.<br /><em>Uma conversa de cada vez.</em></h2><p>Sem compromisso de contratar. Primeiro, a gente entende o que você está buscando.</p></div>
            <div className="steps-list">
              {[
                ['01', 'Converse com Thaysom', 'Conte o que você procura e tire suas primeiras dúvidas.'],
                ['02', 'Conheça as possibilidades', 'Entenda modalidades, custos e pontos para conferir no contrato.'],
                ['03', 'Avalie e planeje', 'Com informação em mãos, decida se esse caminho combina com você.'],
              ].map(([num, title, detail]) => <article className="step-row" key={num}><span className="step-num">{num}</span><div><h3>{title}</h3><p>{detail}</p></div><ArrowUpRight size={19} /></article>)}
            </div>
          </div>
        </section>

        <section className="about-section" id="sobre">
          <div className="about-visual">
            <div className="portrait-placeholder" aria-label="Espaço reservado para uma fotografia oficial de Thaysom">
              <img src="../images/hero-mobility.png" alt="Thaysom" />
            </div>
            <div className="about-index"><span>TH</span><span>CONSULTORIA INDEPENDENTE</span></div>
          </div>
          <div className="about-copy">
            <span className="eyebrow">QUEM VAI CONVERSAR COM VOCÊ</span>
            <h2>Por trás de cada conquista,<br /><em>uma boa orientação.</em></h2>
            <p className="about-lead">Oi, eu sou o Thaysom.</p>
            <p>Meu papel é ouvir o que você procura, explicar os pontos que merecem atenção e ajudar você a organizar as perguntas antes de qualquer decisão.</p>
            <p>A TH Consórcio é uma consultoria independente. A conversa começa pelo seu objetivo e segue com transparência, sem promessas de contemplação ou condições que ainda não foram confirmadas.</p>
            {whatsappUrl ? <a className="button button-dark" href={whatsappUrl} target="_blank" rel="noreferrer">Fale com Thaysom <MessageCircle size={17} /></a> : <a className="text-link" href="#conversa">Comece contando o que procura <ArrowRight size={17} /></a>}
          </div>
        </section>

        <section className="journal-section section-pad" id="conteudos">
          <div className="page-wrap">
            <div className="journal-heading"><div><span className="eyebrow">INFORMAÇÃO PARA ESCOLHER MELHOR</span><h2>Um pouco de clareza<br /><em>muda a conversa.</em></h2></div><a className="text-link" href="#duvidas">Tire suas dúvidas <ArrowRight size={17} /></a></div>
            <div className="journal-list">
              {articles.map((article) => <article className="journal-row" key={article.number}><span className="journal-number">{article.number}</span><span className="journal-tag">{article.tag}</span><div className="journal-copy"><h3>{article.title}</h3><p>{article.text}</p></div><ArrowUpRight size={19} aria-hidden="true" /></article>)}
            </div>
          </div>
        </section>

        <section className="faq-section section-pad" id="duvidas">
          <div className="page-wrap faq-layout">
            <div className="faq-heading"><span className="eyebrow">PERGUNTAS QUE VALEM A PENA FAZER</span><h2>Antes de decidir,<br /><em>pergunte.</em></h2><p>Consórcio envolve compromisso e regras específicas. Aqui estão alguns pontos para começar a conversa.</p><a className="text-link" href="#conversa">Tenho outra dúvida <ArrowRight size={17} /></a></div>
            <div className="faq-list">
              {faqItems.map((item, index) => {
                const expanded = activeFaq === index
                return <article className={`faq-item${expanded ? ' is-open' : ''}`} key={item.question}>
                  <h3><button type="button" aria-expanded={expanded} aria-controls={`faq-answer-${index}`} onClick={() => setActiveFaq(expanded ? null : index)}><span>{item.question}</span><span className="faq-toggle" aria-hidden="true">{expanded ? '−' : '+'}</span></button></h3>
                  <div className="faq-answer" id={`faq-answer-${index}`} hidden={!expanded}><p>{item.answer}</p></div>
                </article>
              })}
            </div>
          </div>
        </section>

        <section className="conversion-section" id="contato">
          <div className="page-wrap conversion-top">
            <span className="eyebrow eyebrow-light">O PRÓXIMO PASSO PODE SER UMA CONVERSA</span>
            <h2>Vamos conversar sobre<br /><em>sua próxima conquista?</em></h2>
            <p>Conte um pouco sobre seu objetivo. Thaysom pode ajudar você a entender o que vale a pena avaliar.</p>
            <a className="button button-accent" href="#conversa">Começar meu atendimento <ArrowDown size={17} /></a>
          </div>
          <div className="contact-band page-wrap">
            <div className="contact-label"><span>CONTATO DIRETO</span><h3>Escolha como<br />prefere conversar.</h3></div>
            <div className="contact-option"><MessageCircle size={21} /><span>WHATSAPP</span>{whatsappUrl ? <a href={whatsappUrl} target="_blank" rel="noreferrer">Falar com Thaysom <ArrowUpRight size={15} /></a> : <p>Disponível após configurar o telefone comercial.</p>}</div>
            <div className="contact-option"><Mail size={21} /><span>E-MAIL</span>{emailUrl ? <a href={emailUrl}>{site.email} <ArrowUpRight size={15} /></a> : <p>Endereço comercial ainda não configurado.</p>}</div>
            <div className="contact-option"><Camera size={21} /><span>INSTAGRAM</span>{instagramUrl ? <a href={instagramUrl} target="_blank" rel="noreferrer">@{site.instagram} <ArrowUpRight size={15} /></a> : <p>Perfil pode ser adicionado nas configurações.</p>}</div>
          </div>
        </section>

        <section className="form-section section-pad" id="conversa">
          <div className="page-wrap form-layout">
            <div className="form-intro">
              <span className="eyebrow">UM POUCO SOBRE VOCÊ</span>
              <h2>Vamos planejar<br /><em>sua conquista?</em></h2>
              <p>Responda algumas perguntas rápidas para que a conversa comece pelo que realmente importa para você.</p>
              <div className="form-promise"><span><Check size={15} /></span><p>Você revisa tudo antes de abrir o WhatsApp.<br /><b>Nada é enviado automaticamente.</b></p></div>
              <div className="form-side-note">01 — ATENDIMENTO INDIVIDUAL<br />02 — SEM PROMESSA DE CONTEMPLAÇÃO</div>
            </div>
            <LeadForm />
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="page-wrap footer-main"><div><BrandMark /><p>{site.slogan}</p></div><div className="footer-links"><a href="#entenda">Entenda o consórcio</a><a href="#categorias">Motocicletas</a><a href="#sobre">Sobre</a><a href="#duvidas">Dúvidas</a><a href="#conversa">Contato</a></div><a className="footer-top" href="#inicio">Voltar ao início <ArrowUpRight size={15} /></a></div>
        <div className="page-wrap footer-bottom"><span>© {new Date().getFullYear()} TH Consórcio · Consultoria independente</span><span>Planeje hoje. Conquiste amanhã.</span><span>Marcas e modelos citados pertencem aos seus respectivos titulares.</span></div>
      </footer>

      {whatsappUrl && <a className="whatsapp-float" href={whatsappUrl} target="_blank" rel="noreferrer" aria-label="Falar com Thaysom pelo WhatsApp"><MessageCircle size={21} /><span>Fale com a gente</span></a>}
    </div>
  )
}
