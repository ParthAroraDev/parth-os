import { imageSet } from '../data/images';
import { createContext, useContext, useEffect, useLayoutEffect, useRef, useState, type ReactNode } from 'react';
import { photos, type PhotoId } from '../data/journey';

const gallery = Object.keys(photos) as PhotoId[];
const OpenPhoto = createContext<(id: PhotoId) => void>(() => {});
const source = (id: PhotoId) => import.meta.env.BASE_URL + 'assets/aistudio/' + photos[id].file;

export function JourneyPhoto({ id }: { id: PhotoId }) {
  const open = useContext(OpenPhoto);
  const photo = photos[id];
  const button = useRef<HTMLButtonElement>(null);
  // Native lazy loading can fetch the large About photo alongside the hero.
  const [nearby, setNearby] = useState(() => id !== 'google' || !!location.hash ||
    !('IntersectionObserver' in window) || !matchMedia('(max-width: 900px), (pointer: coarse)').matches);
  useEffect(() => {
    if (nearby) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) setNearby(true);
    }, { rootMargin: '240px' });
    observer.observe(button.current!);
    return () => observer.disconnect();
  }, [nearby]);
  return (
    <button ref={button} type="button" className={'journey-photo photo-' + id} onClick={() => open(id)}
      aria-label={'View full photo · ' + photo.title} aria-haspopup="dialog">
      {nearby && <img src={source(id)} alt={photo.alt} width={photo.width} height={photo.height}
        srcSet={import.meta.env.PROD ? imageSet(id, import.meta.env.BASE_URL) : undefined}
        sizes={id === 'google' ? '(max-width: 1024px) 92vw, 520px' : '(max-width: 620px) 78vw, 380px'}
        loading="lazy" decoding="async" />}
      <span className="expand-photo" aria-hidden="true">
        <svg width="17" height="17" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" fill="none">
          <path d="M14 4h6v6M20 4l-7 7M10 20H4v-6M4 20l7-7" />
        </svg>
      </span>
      {id !== 'codex' && <span className="photo-caption">{photo.title}</span>}
    </button>
  );
}

export default function PhotoGallery({ children }: { children: ReactNode }) {
  const [active, setActive] = useState<PhotoId | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const start = useRef<{x: number; y: number} | null>(null);
  const opened = active !== null;
  useLayoutEffect(() => {
    if (!opened) return;
    const viewer = dialog.current!;
    const overflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    viewer.showModal();
    return () => {
      start.current = null;
      viewer.close();
      document.body.style.overflow = overflow;
    };
  }, [opened]);

  function step(delta: number) {
    setActive(id => id && gallery[(gallery.indexOf(id) + delta + gallery.length) % gallery.length]);
  }

  return (
    <OpenPhoto.Provider value={setActive}>
      {children}
      <dialog ref={dialog} id="photo-viewer" aria-label="Journey photographs"
        onCancel={event => { event.preventDefault(); setActive(null); }}
        onClick={event => { if (event.target === event.currentTarget) setActive(null); }}
        onKeyDown={event => {
          if (event.key === 'ArrowLeft') step(-1);
          if (event.key === 'ArrowRight') step(1);
        }}>
        {active && <>
          <button className="photo-close" aria-label="Close photo" onClick={() => setActive(null)}>×</button>
          <img key={active} src={source(active)} alt={photos[active].alt} draggable={false}
            onPointerDown={event => {
              if (!event.isPrimary) return;
              event.currentTarget.setPointerCapture(event.pointerId);
              start.current = { x: event.clientX, y: event.clientY };
            }}
            onPointerCancel={() => { start.current = null; }}
            onPointerUp={event => {
              if (!event.isPrimary || !start.current) return;
              const dx = event.clientX - start.current.x;
              const dy = event.clientY - start.current.y;
              start.current = null;
              if (Math.abs(dx) > Math.max(45, Math.abs(dy))) step(dx < 0 ? 1 : -1);
            }} />
          <div className="photo-controls">
            <button aria-label="Previous photo" onClick={() => step(-1)}>←</button>
            <div aria-live="polite" aria-atomic="true">
              <span>{gallery.indexOf(active) + 1} / {gallery.length}</span>
              {photos[active].title}
            </div>
            <button aria-label="Next photo" onClick={() => step(1)}>→</button>
          </div>
        </>}
      </dialog>
    </OpenPhoto.Provider>
  );
}
