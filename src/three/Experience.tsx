import { createCameraTrack } from './cameraTrack';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { useEffect, useRef, useState } from 'react';
import { Group, MathUtils, NoToneMapping } from 'three';
import Astrolabe, { Orbit } from './Astrolabe';
import Starfield from './Starfield';

function pixelRatio(compact: boolean) {
  const native = Math.max(1, devicePixelRatio);
  const budget = compact ? 1_200_000 : 2_400_000;
  return Math.min(native, compact ? 1 : 1.5, Math.sqrt(budget / (innerWidth * innerHeight)));
}

type Props = { onReady: () => void; onFail: () => void };

function World({ compact, onReady, onFail }: Props & { compact: boolean }) {
  const rig = useRef<Group>(null);
  const dial = useRef<Group>(null);
  const orbit = useRef<Group>(null);
  const crystal = useRef<Group>(null);
  const sky = useRef<Group>(null);
  const motion = useRef({ x: 0, y: 0, targetX: 0, targetY: 0, time: 0, scroll: 0, pan: 0, lift: 0, pitch: 0, turn: 0, low: compact });
  const camera = useThree(s => s.camera);
  const advance = useThree(s => s.advance);
  const gl = useThree(s => s.gl);
  const setDpr = useThree(s => s.setDpr);

  useEffect(() => {
    const frame = document.querySelector<HTMLElement>('.portrait')!;
    const modal = document.querySelector('#project-modal')!;
    const viewer = document.querySelector<HTMLDialogElement>('#photo-viewer')!;
    const drawer = document.querySelector('.mobile-drawer')!;
    const layer = gl.domElement.closest<HTMLElement>('.scene-layer')!;
    const state = motion.current;
    const events = new AbortController();
    const options = { signal: events.signal, passive: true };
    const track = createCameraTrack();
    let needsMeasure = true;
    let request = 0;
    let last = 0;
    let frames = 0;
    let slow = 0;
    let lost = false;
    let dirty = true;
    let degraded = false;
    let first = true;
    let next = 0;

    // Only measure layout when it can change, never on an idle frame.
    function position() {
      const rect = frame.getBoundingClientRect();
      const w = layer.clientWidth;
      const h = layer.clientHeight;
      const x = rect.left + rect.width / 2 - w / 2;
      const y = h / 2 - rect.top - rect.height / 2;
      const exit = (h + rect.height) / 2;
      const t = MathUtils.smoothstep(y, exit, exit + h * .38);
      const progress = window.scrollY / h;
      state.scroll = progress;
      if (needsMeasure) {
        track.measure();
        needsMeasure = false;
      }
      const pose = track.sample(window.scrollY);
      const strength = state.low ? .55 : 1;
      state.pan = w * pose.pan * t;
      state.lift = h * pose.lift * t * strength;
      state.pitch = pose.pitch * t * strength;
      state.turn = pose.turn * t;
      camera.rotation.z = pose.roll * t * strength;
      const zoom = 1 + (pose.zoom - 1) * t * strength;
      if (camera.zoom !== zoom) {
        camera.zoom = zoom;
        camera.updateProjectionMatrix();
      }
      rig.current!.position.set(
        MathUtils.lerp(x, 0, t),
        MathUtils.lerp(y, 0, t), 0
      );
      rig.current!.scale.setScalar(MathUtils.lerp(rect.width / 2, Math.min(w, h) * .36, t));
      crystal.current!.visible = t > .1;
      layer.style.setProperty('--visibility', String(1 - .82 * MathUtils.smoothstep(y, h * .5, h * .85)));
      sky.current!.scale.set(w * 1.4, h * 1.5, 320);
      dirty = false;
    }

    function draw(now: number) {
      request = requestAnimationFrame(draw);
      const gap = now - last;
      const idle = state.scroll > 1 && !dirty;
      const step = 1000 / (idle ? 15 : state.low ? 30 : 60);
      // An idle frame may already be scheduled when scrolling starts.
      if (now + 1 < next && (!dirty || gap + 1 < step)) return;
      next = (next > 0 && Math.abs(now - next) < step / 2 ? next : now) + step;
      if (dirty) position();
      if (last && gap < 250 && !idle) {
        frames++;
        if (gap > step * 1.75) slow++;
        if (frames >= 60) {
          if (slow > 24) {
            if (state.low) {
              cancelAnimationFrame(request);
              onFail();
              return;
            }
            state.low = degraded = true;
            setDpr(Math.min(pixelRatio(true), .85));
          }
          frames = slow = 0;
        }
      }
      state.time += last ? Math.min(.075, gap / 1000) : 0;
      last = now;
      try {
        advance(state.time);
      } catch {
        cancelAnimationFrame(request);
        onFail();
        return;
      }
      if (first) {
        first = false;
        onReady();
      }
    }

    function schedule() {
      cancelAnimationFrame(request);
      last = next = 0;
      const paused = lost || viewer.open || document.hidden || modal.classList.contains('open') ||
        drawer.classList.contains('open');
      if (!paused) request = requestAnimationFrame(draw);
    }
    const resize = new ResizeObserver(() => {
      needsMeasure = dirty = true;
      const ratio = degraded ? Math.min(pixelRatio(true), .85) : pixelRatio(compact);
      if (gl.getPixelRatio() !== ratio) setDpr(ratio);
    });
    track.sections.forEach(section => resize.observe(section));
    resize.observe(frame);
    resize.observe(layer);
    const observer = new MutationObserver(schedule);
    observer.observe(viewer, { attributes: true, attributeFilter: ['open'] });
    for (const el of [modal, drawer]) observer.observe(el, { attributes: true, attributeFilter: ['class'] });
    document.addEventListener('visibilitychange', schedule, options);
    window.addEventListener('scroll', () => { dirty = true; }, options);
    window.addEventListener('pointermove', e => {
      state.targetX = 2 * e.clientX / innerWidth - 1;
      state.targetY = 1 - 2 * e.clientY / innerHeight;
    }, options);
    gl.domElement.addEventListener('webglcontextlost', () => {
      lost = true;
      schedule();
      onFail();
    }, options);
    schedule();
    return () => {
      cancelAnimationFrame(request);
      observer.disconnect();
      resize.disconnect();
      track.dispose();
      events.abort();
    };
  }, [advance, camera, compact, gl, onReady, onFail, setDpr]);

  useFrame(({ camera }, delta) => {
    const m = motion.current;
    const dt = Math.min(.08, delta);
    m.x = MathUtils.damp(m.x, m.targetX, 4, dt);
    m.y = MathUtils.damp(m.y, m.targetY, 4, dt);
    camera.position.x = m.pan + m.x * 5;
    camera.position.y = m.lift + m.y * 5;
    const turn = m.time * .11 + Math.min(m.scroll, 1.55) * .45 + m.turn;
    sky.current!.position.set(m.pan * .88 + m.x * 18, m.lift * .88 + m.y * 15 - Math.sin(m.scroll * .68) * 55, -800);
    sky.current!.rotation.set(-m.y * .1, m.x * .12, Math.sin(turn * .35) * .065);
    rig.current!.rotation.set(m.pitch - m.y * .18, m.x * .19, 0);
    dial.current!.rotation.z = turn + .55;
    orbit.current!.rotation.z = -turn * 1.55 + 3.45;
    crystal.current!.rotation.set(turn, turn * 1.7, turn * .8);
  });

  return (
    <>
      <ambientLight intensity={.8} />
      <directionalLight position={[-3, 4, 3]} intensity={3.8} color="#a1f6ff" />
      <directionalLight position={[2, -1, 1]} intensity={2.8} color="#ae77ff" />
      <group ref={sky}><Starfield compact={compact} /></group>
      <group ref={rig}>
        <group ref={dial}><Astrolabe compact={compact} /></group>
        <group rotation={[0, 0, .47]}>
          <group rotation={[1.23, 0, 0]}>
            <group ref={orbit}><Orbit compact={compact} /></group>
          </group>
        </group>
        <group ref={crystal}>
          <mesh>
            <icosahedronGeometry args={[.55, 0]} />
            <meshStandardMaterial color="#3043ab" metalness={.55} roughness={.28} flatShading />
          </mesh>
          <mesh>
            <icosahedronGeometry args={[.59, 0]} />
            <meshBasicMaterial wireframe color="#88eaff" />
          </mesh>
        </group>
      </group>
    </>
  );
}

export default function Experience(props: Props) {
  const [compact] = useState(() => matchMedia('(pointer: coarse), (max-width: 900px)').matches ||
    navigator.hardwareConcurrency <= 4);
  return (
    <Canvas orthographic frameloop="never" dpr={pixelRatio(compact)}
      camera={{ position: [0, 0, 1500], near: 1, far: 4000, zoom: 1 }}
      gl={{ alpha: true, antialias: !compact, powerPreference: 'low-power', toneMapping: NoToneMapping }}>
      <World compact={compact} {...props} />
    </Canvas>
  );
}
