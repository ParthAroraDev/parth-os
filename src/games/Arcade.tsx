import { useEffect, useRef, useState, type PointerEvent } from 'react';
import { createPong, createSnake, type Direction, type Game } from './engines';

const keys: Record<string, Direction> = {
  ArrowUp: 'up', ArrowDown: 'down', ArrowLeft: 'left', ArrowRight: 'right',
  KeyW: 'up', KeyS: 'down', KeyA: 'left', KeyD: 'right',
};
const arrows = { left: '←', up: '↑', down: '↓', right: '→' };
const bestKey = 'parth-snake-best';

export default function Arcade({ game }: { game: 'snake' | 'pong' }) {
  const snake = game === 'snake';
  const canvas = useRef<HTMLCanvasElement>(null);
  const engine = useRef<Game | null>(null);
  const swipe = useRef<{ x: number; y: number } | null>(null);
  const [round, restart] = useState(0);
  const [status, setStatus] = useState('Ready');
  const [score, setScore] = useState([0, 0]);
  const [best, setBest] = useState(() => {
    try { return Number(localStorage.getItem(bestKey)) || 0; } catch { return 0; }
  });
  const [difficulty, setDifficulty] = useState(175);
  const playing = status === 'Playing';
  const finished = status === 'Game over' || status === 'Board cleared';

  useEffect(() => {
    const current = snake ? createSnake(points => {
      setScore([points, 0]);
      setBest(previous => Math.max(previous, points));
    }, setStatus) : createPong((you, cpu) => setScore([you, cpu]));
    engine.current = current;
    current.draw(canvas.current!.getContext('2d')!);
    return () => { engine.current = null; };
  }, [round, snake]);

  useEffect(() => {
    if (!snake || !best) return;
    try { localStorage.setItem(bestKey, String(best)); } catch { /* Session only. */ }
  }, [best, snake]);

  useEffect(() => { engine.current?.difficulty?.(difficulty); }, [difficulty, round]);

  useEffect(() => {
    if (!playing) return;
    const current = engine.current!;
    const ctx = canvas.current!.getContext('2d')!;
    let frame = 0, elapsed = 0, previous = performance.now();
    function draw(now: number) {
      elapsed += Math.min(100, Math.max(0, now - previous));
      previous = now;
      if (elapsed >= current.interval) {
        while (elapsed >= current.interval) {
          current.step();
          elapsed -= current.interval;
        }
        current.draw(ctx);
      }
      frame = requestAnimationFrame(draw);
    }
    frame = requestAnimationFrame(draw);
    const pause = () => setStatus('Paused');
    const visibility = () => { if (document.hidden) pause(); };
    window.addEventListener('blur', pause);
    document.addEventListener('visibilitychange', visibility);
    return () => {
      cancelAnimationFrame(frame);
      current.move(null);
      window.removeEventListener('blur', pause);
      document.removeEventListener('visibilitychange', visibility);
    };
  }, [playing, round]);

  useEffect(() => {
    const key = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLSelectElement || e.ctrlKey || e.altKey || e.metaKey) return;
      const direction = keys[e.code];
      if (!direction || (!snake && ['left', 'right'].includes(direction))) return;
      e.preventDefault();
      if (e.repeat || finished) return;
      if (e.type === 'keydown') {
        engine.current?.move(direction);
        setStatus('Playing');
      } else if (!snake) engine.current?.move(null);
    };
    window.addEventListener('keydown', key);
    window.addEventListener('keyup', key);
    return () => {
      window.removeEventListener('keydown', key);
      window.removeEventListener('keyup', key);
    };
  }, [snake, finished]);

  function startOver() {
    swipe.current = null;
    setScore([0, 0]);
    restart(value => value + 1);
    setStatus('Playing');
  }

  function move(direction: Direction) {
    if (finished) return;
    engine.current?.move(direction);
    setStatus('Playing');
  }

  function steer(e: PointerEvent<HTMLCanvasElement>) {
    if (!e.isPrimary) return;
    if (!snake) {
      if (!swipe.current && e.pointerType !== 'mouse') return;
      const box = e.currentTarget.getBoundingClientRect();
      engine.current?.aim?.((e.clientY - box.top) / box.height);
    } else if (swipe.current) {
      const dx = e.clientX - swipe.current.x, dy = e.clientY - swipe.current.y;
      if (Math.max(Math.abs(dx), Math.abs(dy)) < 15) return;
      move(Math.abs(dx) > Math.abs(dy) ? (dx > 0 ? 'right' : 'left') : (dy > 0 ? 'down' : 'up'));
      swipe.current = null;
    }
  }

  return (
    <div className="arcade">
      <div className="scoreboard">
        <span>{snake ? 'Score' : 'You'} <b id={snake ? 'snake-score' : 'player-score'}>{score[0]}</b></span>
        <span role="status">{status}</span>
        <span>{snake ? 'Best' : 'CPU'} <b id={snake ? 'snake-best' : 'ai-score'}>{snake ? best : score[1]}</b></span>
      </div>
      <canvas ref={canvas} id={game + '-canvas'} width={snake ? 400 : 440} height={snake ? 272 : 260}
        aria-label={snake ? 'Snake board' : 'Pong court, player on the left'} aria-describedby="controls-help"
        onPointerDown={e => {
          if (!e.isPrimary || finished) return;
          e.currentTarget.setPointerCapture(e.pointerId);
          swipe.current = { x: e.clientX, y: e.clientY };
          if (!snake) { steer(e); setStatus('Playing'); }
        }}
        onPointerMove={steer} onLostPointerCapture={() => { swipe.current = null; }} />
      <div className="arcade-controls">
        <button className="play" onClick={() => finished ? startOver() : setStatus(playing ? 'Paused' : 'Playing')}>
          {playing ? 'Pause' : finished ? 'Play again' : status === 'Ready' ? 'Start' : 'Resume'}
        </button>
        <button id={game + '-restart-btn'} onClick={startOver}>Restart</button>
        {!snake && <select aria-label="Opponent difficulty" value={difficulty}
          onChange={e => setDifficulty(Number(e.target.value))}>
          <option value={85}>Easy</option><option value={175}>Normal</option><option value={245}>Hard</option>
        </select>}
      </div>
      <div className="direction-pad" role="group" aria-label="Movement controls">
        {(Object.keys(arrows) as Direction[]).filter(dir => snake || dir === 'up' || dir === 'down').map(dir =>
          <button key={dir} aria-label={'Move ' + dir} disabled={finished}
            onPointerDown={e => {
              e.currentTarget.setPointerCapture(e.pointerId);
              move(dir);
            }}
            onLostPointerCapture={() => { if (!snake) engine.current?.move(null); }}
            onClick={e => {
              if (e.detail === 0) {
                move(dir);
                if (!snake) engine.current?.move(null);
              }
            }}>{arrows[dir]}</button>
        )}
      </div>
      <p id="controls-help">{snake
        ? 'Swipe, tap the controls or use arrow keys / WASD. Edges wrap. Avoid your tail.'
        : 'Drag anywhere on the court, move your mouse or hold ↑ / ↓ to steer the left paddle.'}</p>
    </div>
  );
}
