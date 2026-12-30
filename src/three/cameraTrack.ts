import { gsap } from 'gsap';

// Camera offsets are in viewport units. The hero stays aligned to the HTML
// portrait until it leaves view, then each section frames the exposed core.
const shots = [
  { id: 'about',    pan: -.39, lift:  .08, zoom: 1.12, roll: -.14, pitch:  .25, turn: .35 },
  { id: 'stack',    pan:  .29, lift: -.13, zoom: 1.31, roll:  .17, pitch: -.48, turn: 1.7 },
  { id: 'projects', pan: -.32, lift:  .05, zoom: 1.48, roll: -.18, pitch:  .58, turn: 3.2 },
  { id: 'journey',  pan:  .38, lift:  .12, zoom: 1.09, roll:  .13, pitch: -.26, turn: 4.7 },
  { id: 'contact',  pan: -.28, lift: -.06, zoom: 1.35, roll: -.08, pitch:  .16, turn: 6.28 },
];

export function createCameraTrack() {
  const sections = shots.map(shot => document.getElementById(shot.id)!);
  const { pan, lift, zoom, roll, pitch, turn } = shots[0];
  const pose = { pan, lift, zoom, roll, pitch, turn };
  const timeline = gsap.timeline({ paused: true, defaults: { duration: 1, ease: 'power2.inOut' } });
  for (const shot of shots.slice(1)) {
    const { pan, lift, zoom, roll, pitch, turn } = shot;
    timeline.to(pose, { pan, lift, zoom, roll, pitch, turn });
  }

  let cuts: number[] = [];
  function measure() {
    const maxScroll = document.documentElement.scrollHeight - innerHeight;
    cuts = sections.map(section => Math.min(maxScroll,
      section.getBoundingClientRect().top + scrollY - innerHeight * .1));
  }

  // Seek directly from the existing R3F loop. No independent camera ticker,
  // and scrolling back up follows precisely the same path.
  function sample(y: number) {
    let time = 0;
    for (let i = 1; i < cuts.length; i++) {
      const span = Math.max(1, Math.min(innerHeight * .95, cuts[i] - cuts[i - 1]));
      time += gsap.utils.clamp(0, 1, 1 + (y - cuts[i]) / span);
    }
    timeline.time(time);
    return pose;
  }

  return { measure, sample, sections, dispose: () => timeline.kill() };
}
