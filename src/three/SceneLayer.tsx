import { hasMotionBudget } from '../motion/usePortfolioMotion';
import { createPortal } from 'react-dom';
import { Component, useCallback, lazy, Suspense, useEffect, useState, type ReactNode } from 'react';
import './experience.css';

const Experience = lazy(() => import('./Experience'));

class SceneBoundary extends Component<{ children: ReactNode; onFail: () => void }> {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  componentDidCatch() { this.props.onFail(); }
  render() { return this.state.failed ? null : this.props.children; }
}


// Skip the deferred graphics bundle when the browser exposes WebGL but blocks contexts.
function supportsWebGL() {
  const probe = document.createElement('canvas');
  probe.width = probe.height = 1;
  const context = probe.getContext('webgl2', { powerPreference: 'low-power' });
  context?.getExtension('WEBGL_lose_context')?.loseContext();
  return !!context;
}

export default function SceneLayer() {
  const [available, setAvailable] = useState(false);
  const [enabled, setEnabled] = useState(() => {
    const automatic = !matchMedia('(pointer: coarse), (max-width: 900px)').matches &&
      navigator.hardwareConcurrency > 4;
    try {
      const saved = localStorage.getItem('parth-motion');
      return saved === null ? automatic : saved === 'on';
    } catch { return automatic; }
  });
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (!hasMotionBudget() || !('WebGL2RenderingContext' in window)) return;
    const preference = matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => {
      setAvailable(!preference.matches);
      setReady(false);
    };
    const timer = window.setTimeout(update, 350);
    preference.addEventListener('change', update);
    return () => {
      clearTimeout(timer);
      preference.removeEventListener('change', update);
    };
  }, []);

  const fail = useCallback(() => setAvailable(false), []);
  const show = useCallback(() => setReady(true), []);
  const [supported, setSupported] = useState(false);
  useEffect(() => {
    if (available && enabled && !supported) {
      if (supportsWebGL()) setSupported(true);
      else fail();
    }
  }, [available, enabled, supported, fail]);

  if (!available) return null;
  function toggle() {
    setReady(false);
    setEnabled(!enabled);
    try { localStorage.setItem('parth-motion', enabled ? 'off' : 'on'); }
    catch { /* Preferences remain in memory when storage is unavailable. */ }
  }

  return (
    <>
      {enabled && supported && (
        <div className="scene-layer" data-ready={ready} aria-hidden="true">
          <SceneBoundary onFail={fail}>
            <Suspense fallback={null}>
              <Experience onReady={show} onFail={fail} />
            </Suspense>
          </SceneBoundary>
        </div>
      )}
      {createPortal(<button className="scene-toggle" type="button" aria-pressed={enabled}
        aria-label={enabled ? '3D on' : '3D off'} onClick={toggle}>
        <svg aria-hidden="true" width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="var(--accent-cyan)" strokeWidth="1.4">
          <path d={enabled ? 'M4 1v10M8 1v10' : 'M2 1l8 5-8 5Z'} />
        </svg> 3D {enabled ? 'on' : 'off'}
      </button>, document.querySelector('.hero-base')!)}
    </>
  );
}
