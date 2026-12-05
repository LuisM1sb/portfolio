import { useRef, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { contactEmail, corporate, photoUrl, portraits } from './photos.js'
import './styles.css'

function Gallery({ title, sectionId, photos, priority = false }) {
  const dialog = useRef(null)
  const opener = useRef(null)
  const [selected, setSelected] = useState(0)
  const [viewerOpen, setViewerOpen] = useState(false)
  const photo = photos[selected]

  function move(step) {
    setSelected((current) => (current + step + photos.length) % photos.length)
  }

  function openPhoto(index, trigger) {
    opener.current = trigger
    setSelected(index)
    setViewerOpen(true)
    dialog.current.showModal()
  }

  function closePhoto() {
    setViewerOpen(false)
    opener.current?.focus()
  }

  function handleKeys(event) {
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault()
      move(event.key === 'ArrowLeft' ? -1 : 1)
    }
  }

  return (
    <section className="gallery" id={sectionId} aria-labelledby={`${sectionId}-title`}>
      <h2 id={`${sectionId}-title`}>{title}</h2>
      {photos.length > 0 ? (
        <>
          <ul className="photo-grid">
            {photos.map((item, index) => (
              <li key={item.file}>
                <button className="photo-button" type="button" aria-label={`Ampliar foto. ${item.alt}`}
                  onClick={(event) => openPhoto(index, event.currentTarget)}>
                  <img
                    src={photoUrl(item, 640)}
                    srcSet={`${photoUrl(item, 640)} 640w, ${photoUrl(item)} 1200w`}
                    sizes="(max-width: 680px) calc(100vw - 40px), (max-width: 960px) 46vw, (max-width: 1380px) 30vw, 401px"
                    width={item.width}
                    height={item.height}
                    alt={item.alt}
                    loading={priority && index < 3 ? 'eager' : 'lazy'}
                    fetchPriority={priority && index === 0 ? 'high' : undefined}
                    decoding="async"
                  />
                </button>
              </li>
            ))}
          </ul>
          <dialog ref={dialog} className="viewer" aria-label={`Galería ampliada de ${title.toLowerCase()}`}
            onClose={closePhoto} onKeyDown={handleKeys}>
            <button className="viewer-close" type="button" aria-label="Cerrar foto" autoFocus
              onClick={() => dialog.current.close()}>×</button>
            <figure className="viewer-figure">
              {viewerOpen && (
                <img src={photoUrl(photo)} width={photo.width} height={photo.height} alt={photo.alt} />
              )}
              <figcaption className="viewer-controls">
                <button type="button" aria-label="Foto anterior" disabled={photos.length < 2}
                  onClick={() => move(-1)}>←</button>
                <span aria-live="polite">{selected + 1} / {photos.length}</span>
                <button type="button" aria-label="Foto siguiente" disabled={photos.length < 2}
                  onClick={() => move(1)}>→</button>
              </figcaption>
            </figure>
          </dialog>
        </>
      ) : <p className="note">Selección corporativa en preparación.</p>}
    </section>
  )
}

function App() {
  return (
    <>
      <a className="skip-link" href="#contenido">Saltar a las fotografías</a>
      <header className="site-header frame" id="inicio">
        <a className="wordmark" href="#inicio" aria-label="Luis Méndez, inicio">Luis Méndez<span>.</span></a>
        <nav className="site-nav" aria-label="Navegación principal">
          <a href="#retrato">Retrato</a>
          <a href="#corporativa">Corporativa</a>
          <a href="#contacto">Contacto</a>
        </nav>
      </header>
      <main className="frame" id="contenido">
        <div className="intro">
          <h1>Retrato y fotografía <em>corporativa.</em></h1>
          <p>Santiago, Chile</p>
        </div>
        <Gallery title="Retrato" sectionId="retrato" photos={portraits} priority />
        <Gallery title="Corporativa" sectionId="corporativa" photos={corporate} />
        <section className="contact gallery" id="contacto" aria-labelledby="contact-title">
          <h2 id="contact-title">Contacto</h2>
          <p>
            <a
              href="https://www.instagram.com/luismendez.ph/"
              aria-label="Instagram: @luismendez.ph"
              style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <rect x="3" y="3" width="18" height="18" rx="5" stroke="currentColor" strokeWidth="1.7" />
                <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="1.7" />
                <circle cx="17.5" cy="6.5" r="1" fill="currentColor" />
              </svg>
              <span>@luismendez.ph</span>
            </a>
          </p>
          <p>
            <a
              href="https://wa.me/56942555908?text=Hola%20Luis"
              aria-label="WhatsApp: +56942555908"
              style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="M5 17.1 3.5 21l4.2-1.2a8.6 8.6 0 1 0-2.7-2.7Z"
                  stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
                <path d="M9.1 7.4c-.5 0-1.5.7-1.5 2.1 0 2.1 2.8 5.2 5.7 6.2 1.3.5 2.5 0 2.9-.7.2-.4.3-.9.2-1.1-.1-.2-2.2-1.2-2.4-1.2-.3 0-.6.8-1 1-.3.2-1.3-.4-2.1-1.1-.7-.7-1.3-1.6-1.1-1.9.2-.3.8-.7.8-1 0-.3-.8-2.1-1-2.2-.1-.1-.4-.1-.5-.1Z"
                  fill="currentColor" />
              </svg>
              <span>+56942555908</span>
            </a>
          </p>
          {contactEmail && <p><a href={`mailto:${contactEmail}`}>{contactEmail}</a></p>}
        </section>
      </main>
      <footer className="site-footer frame">
        <span>© Luis Méndez</span>
        <a href="#inicio">Volver arriba ↑</a>
      </footer>
    </>
  )
}

createRoot(document.getElementById('root')).render(<App />)
