import { Component, lazy, Suspense, useLayoutEffect, useRef, type ReactNode } from 'react';
import { PROJECT_DATA, type ProjectId } from '../../data/projects';

const Demo = lazy(() => import('./Demo'));

class DemoBoundary extends Component<{ children: ReactNode }> {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  render() {
    return this.state.failed
      ? <p role="alert">The demo could not load. Refresh to retry or visit the repository below.</p>
      : this.props.children;
  }
}

export default function ProjectModal({ id, onClose }: { id: ProjectId | null; onClose: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const project = id && PROJECT_DATA[id];
  useLayoutEffect(() => {
    if (!id) return;
    const el = dialog.current!;
    const overflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    el.showModal();
    el.querySelector<HTMLButtonElement>('.modal-close-btn')?.focus({ preventScroll: true });
    return () => {
      el.close();
      document.body.style.overflow = overflow;
    };
  }, [id]);

  return (
    <dialog id="project-modal" ref={dialog} className={id ? 'modal-overlay open' : 'modal-overlay'}
      aria-labelledby="demo-title" onCancel={e => { e.preventDefault(); onClose(); }}
      onClick={e => { if (e.target === e.currentTarget) onClose(); }}>
      {id && project && (
        <div className="modal-dialog">
          <header className="modal-header">
            <div className="modal-title-group">
              <span className="modal-category-kicker">{project.category}</span>
              <h3 id="demo-title" className="modal-title">{project.title}</h3>
            </div>
            <button className="modal-close-btn" aria-label="Close project" onClick={onClose}>×</button>
          </header>
          <div className="modal-body">
            <div className="modal-interactive-canvas-container">
              <DemoBoundary>
                <Suspense fallback={<p role="status">Loading demo…</p>}>
                  <Demo id={id} />
                </Suspense>
              </DemoBoundary>
            </div>
            <p className="modal-desc">{project.description}</p>
            <div className="project-tech-tags modal-tech-tags">
              {project.tech.map(tag => <span key={tag} className="tech-tag">{tag}</span>)}
            </div>
            <h4>What I learned</h4>
            <ul className="modal-learnings-list">
              {project.learnings.map(item => {
                const [topic, explanation] = item.split(': ');
                return <li key={topic}><strong>{topic}</strong> · {explanation}</li>;
              })}
            </ul>
            <a href={project.github} className="btn-primary modal-github-btn" target="_blank" rel="noopener noreferrer">
              GitHub repository ↗
            </a>
          </div>
        </div>
      )}
    </dialog>
  );
}
