import { useMemo } from 'react';
import { AdditiveBlending } from 'three';

// One draw call for the sky. Positions are in fractions of the viewport.
export default function Starfield({ compact }: { compact: boolean }) {
  const [positions, tints] = useMemo(() => {
    const count = compact ? 460 : 1450;
    const positions = new Float32Array(count * 3);
    const tints = new Float32Array(count * 3);
    let seed = 123;
    const random = () => (seed = seed * 16807 % 2147483647) / 2147483647;
    for (let i = 0; i < count; i++) {
      const x = random() - .5;
      const y = i % 3 ? random() - .5 : x * .42 + (random() + random() - 1) * .21;
      positions.set([x, y, random() - .5], i * 3);
      tints.set([random(), random(), random()], i * 3);
    }
    return [positions, tints];
  }, [compact]);

  return (
    <points frustumCulled={false}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-tint" args={[tints, 3]} />
      </bufferGeometry>
      <shaderMaterial transparent depthWrite={false} blending={AdditiveBlending}
        vertexShader={`
          attribute vec3 tint;
          varying vec3 shade;
          void main() {
            gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.);
            gl_PointSize = 2. + 8. * pow(tint.x, 12.);
            shade = mix(vec3(.34,.85,1.), vec3(.78,.65,1.), tint.y) * (.35 + tint.z * .65);
          }`}
        fragmentShader={`
          varying vec3 shade;
          void main() {
            float r = length(gl_PointCoord - .5);
            gl_FragColor = vec4(shade, .85 * exp(-110.*r*r) + .24 * exp(-15.*r*r));
          }`}
      />
    </points>
  );
}
