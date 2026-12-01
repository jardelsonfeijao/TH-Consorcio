import { useState } from 'react'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { motorcycleCategories } from '../data/content'

export function MotorcycleCarousel() {
  const [activeIndex, setActiveIndex] = useState(0)
  const category = motorcycleCategories[activeIndex]

  const showPrevious = () => {
    setActiveIndex((current) => (current - 1 + motorcycleCategories.length) % motorcycleCategories.length)
  }

  const showNext = () => {
    setActiveIndex((current) => (current + 1) % motorcycleCategories.length)
  }

  return (
    <div className="motorcycle-carousel" role="region" aria-label="Sugestões de motocicletas" aria-roledescription="carrossel">
      <div className="carousel-photo-stage">
        <img key={category.image} src={category.image} alt={category.imageAlt} />
        <span className="carousel-photo-label">{category.imageLabel}</span>
        <span className="carousel-photo-count">TH <b>{category.number}</b></span>
      </div>

      <div className="carousel-copy" aria-live="polite">
        <span className="carousel-number">{category.number} <i>/</i> {String(motorcycleCategories.length).padStart(2, '0')}</span>
        <h3>{category.name}</h3>
        <p className="carousel-reference">{category.reference}</p>
        <p className="carousel-note">{category.note}</p>

        <div className="carousel-controls" role="group" aria-label="Controles do carrossel">
          <button className="carousel-arrow" type="button" onClick={showPrevious} aria-label="Mostrar sugestão anterior">
            <ArrowLeft size={18} aria-hidden="true" />
          </button>
          <div className="carousel-dots" role="group" aria-label="Escolher sugestão">
            {motorcycleCategories.map((item, index) => (
              <button
                className={`carousel-dot${activeIndex === index ? ' is-active' : ''}`}
                type="button"
                key={item.number}
                onClick={() => setActiveIndex(index)}
                aria-label={`Mostrar ${item.name}`}
                aria-current={activeIndex === index ? 'true' : undefined}
              />
            ))}
          </div>
          <button className="carousel-arrow" type="button" onClick={showNext} aria-label="Mostrar próxima sugestão">
            <ArrowRight size={18} aria-hidden="true" />
          </button>
        </div>

        <p className="category-disclaimer">Pop, CG Fan, Bros e CB são referências ilustrativas. A TH Consórcio é uma consultoria independente; não representa fabricantes ou administradoras.</p>
      </div>
    </div>
  )
}
