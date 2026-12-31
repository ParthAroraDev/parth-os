import { useEffect, useRef, useState } from 'react';
import { JourneyPhoto } from '../components/PhotoGallery';
import { milestones } from '../data/journey';
import '../styles/journey.css';

function ChapterIndex() {
  const [current, setCurrent] = useState(0);
  const index = useRef<HTMLElement>(null);
  useEffect(() => {
    const chapters = milestones.map(item => document.getElementById(item.id)!);
    let frame = 0;
    function update() {
      frame = 0;
      // Keep the linked chapter active even when several short entries fit onscreen.
      const readingLine = Math.min(innerHeight * .32, 220);
      const next = chapters.findIndex(el => el.getBoundingClientRect().top > readingLine);
      setCurrent(next < 0 ? chapters.length - 1 : Math.max(0, next - 1));
    }
    function schedule() {
      if (!frame) frame = requestAnimationFrame(update);
    }
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        schedule();
        window.addEventListener('scroll', schedule, { passive: true });
      } else window.removeEventListener('scroll', schedule);
    });
    observer.observe(index.current!);
    window.addEventListener('resize', schedule);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
    };
  }, []);

  return (
    <aside className="journey-index" ref={index}>
      <div className="section-kicker">04. Journey</div>
      <h2 className="section-heading" id="journey-heading">My learning log.</h2>
      <nav aria-label="Journey milestones">
        {milestones.map((item, i) => (
          <a href={'#' + item.id} key={item.id} aria-current={current === i ? 'step' : undefined}>
            <span>0{i + 1}</span>{item.label}
          </a>
        ))}
      </nav>
      <a href="#build-with-codex" className="workshop-jump">Build with Codex ↓</a>
    </aside>
  );
}

export default function Journey() {
  return (
    <section id="journey" className="section-wrapper" aria-labelledby="journey-heading">
      <div className="container journey-layout">
        <ChapterIndex />
        <ol className="journey-timeline">
          {milestones.map(({id, title, chapter, text, images}, i) => (
            <li key={id} id={id} className="timeline-entry" tabIndex={-1}>
              <span className="timeline-node" aria-hidden="true" />
              <article className={id === 'build-with-codex' ? 'log-panel workshop-card' : 'log-panel'}>
                <div className="log-copy">
                  <div className="log-chapter">0{i + 1} <span>/</span> {chapter}</div>
                  <h3>{title}</h3>
                  <p>{text}</p>
                  {id === 'build-with-codex' && (
                    <div className="workshop-steps" aria-hidden="true">
                      <span>Shortlisted</span><span>Attended in person</span>
                    </div>
                  )}
                </div>
                {images && <div className="log-images">
                  {images.map(image => <JourneyPhoto key={image} id={image} />)}
                </div>}
                {id === 'visits' && <div className="visit-photos">
                  <JourneyPhoto id="campus" />
                  <JourneyPhoto id="paytm" />
                </div>}
                {id === 'build-with-codex' && <JourneyPhoto id="codex" />}
              </article>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
