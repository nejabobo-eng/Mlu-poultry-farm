import { useEffect, useState } from 'react'

const photos = [
  { src: '/images/products/broiler-chickens/broiler-chickens-01.png', alt: 'Healthy broiler chickens in a poultry house', title: 'Broiler chickens' },
  { src: '/images/products/day-old-chicks/day-old-chicks-01.jpg', alt: 'A group of healthy day-old chicks', title: 'Day-old chicks' },
  { src: '/images/products/fertile-eggs/fertile-eggs-01.jpg', alt: 'Fresh fertile eggs ready for incubation', title: 'Fertile eggs' },
  { src: '/images/products/organic-fertilizer/organic-fertilizer-01.webp', alt: 'Organic poultry fertilizer for crop production', title: 'Organic fertilizer' }
]

export default function Gallery() {
  const [active, setActive] = useState(0)

  useEffect(() => {
    const timer = window.setInterval(() => setActive((current) => (current + 1) % photos.length), 5500)
    return () => window.clearInterval(timer)
  }, [])

  const show = (index) => setActive((index + photos.length) % photos.length)

  return (
    <section className="gallery" aria-labelledby="gallery-title">
      <div className="section-header">
        <p className="section-kicker">From our range</p>
        <h2 id="gallery-title">Poultry in focus</h2>
        <p>A closer look at the quality products we supply to our communities.</p>
      </div>

      <div className="gallery-frame" aria-roledescription="carousel" aria-label="Mlu Poultry Farm photo gallery">
        <div className="gallery-stage" aria-live="polite">
          {photos.map((photo, index) => (
            <figure className={`gallery-slide ${index === active ? 'is-active' : ''}`} key={photo.src} aria-hidden={index !== active}>
              <img src={photo.src} alt={index === active ? photo.alt : ''} loading={index === 0 ? 'eager' : 'lazy'} />
              <figcaption>{photo.title}</figcaption>
            </figure>
          ))}
          <button className="gallery-arrow gallery-prev" onClick={() => show(active - 1)} aria-label="Previous photo">‹</button>
          <button className="gallery-arrow gallery-next" onClick={() => show(active + 1)} aria-label="Next photo">›</button>
        </div>
        <div className="gallery-dots" aria-label="Choose a photo">
          {photos.map((photo, index) => (
            <button key={photo.src} className={index === active ? 'is-active' : ''} onClick={() => show(index)} aria-label={`Show ${photo.title}`} aria-current={index === active ? 'true' : undefined} />
          ))}
        </div>
      </div>
    </section>
  )
}
