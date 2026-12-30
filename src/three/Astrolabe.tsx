import { useLayoutEffect, useRef } from 'react';
import { AdditiveBlending, Color, DoubleSide, InstancedMesh, Object3D } from 'three';

const tau = Math.PI * 2;

// A single instanced mesh keeps the fine scale markings inexpensive.
function Dial({ count }: { count: number }) {
  const marks = useRef<InstancedMesh>(null);
  useLayoutEffect(() => {
    const tick = new Object3D();
    for (let i = 0; i < count; i++) {
      const angle = i * tau / count;
      tick.position.set(.825 * Math.cos(angle), .825 * Math.sin(angle), 0);
      tick.rotation.z = angle;
      tick.scale.set(i % 6 ? .018 : .055, count === 72 ? .008 : .004, .006);
      tick.updateMatrix();
      marks.current!.setMatrixAt(i, tick.matrix);
    }
    marks.current!.instanceMatrix.needsUpdate = true;
  }, [count]);

  return (
    <instancedMesh ref={marks} args={[undefined, undefined, count]}>
      <boxGeometry />
      <meshBasicMaterial color="#acdfff" transparent opacity={.72} />
    </instancedMesh>
  );
}

function Planet({ radius, color }: { radius: number; color: string }) {
  return (
    <group>
      <mesh>
        <planeGeometry args={[radius * 6, radius * 6]} />
        <shaderMaterial transparent depthWrite={false} side={DoubleSide} blending={AdditiveBlending}
          uniforms={{ tint: { value: new Color(color) } }}
          vertexShader="varying vec2 v; void main(){ v=uv; vec4 p=modelViewMatrix*vec4(0.,0.,0.,1.); p.xy+=position.xy*length(modelViewMatrix[0].xyz); gl_Position=projectionMatrix*p; }"
          fragmentShader="varying vec2 v; uniform vec3 tint; void main(){ float r=length(v-.5); gl_FragColor=vec4(tint,.55*exp(-23.*r*r)); }"
        />
      </mesh>
      <mesh>
        <sphereGeometry args={[radius, 24, 16]} />
        <meshStandardMaterial color={color} metalness={.38} roughness={.33} />
      </mesh>
      <mesh rotation={[1.3, .2, -.35]}>
        <ringGeometry args={[radius * 1.28, radius * 1.68, 48]} />
        <meshBasicMaterial color={color} side={DoubleSide} transparent opacity={.58} />
      </mesh>
    </group>
  );
}

export default function Astrolabe({ compact }: { compact: boolean }) {
  const segments = compact ? 96 : 180;
  return (
    <>
      <Dial count={compact ? 72 : 144} />
      <mesh>
        <torusGeometry args={[.77, .012, 8, segments]} />
        <meshStandardMaterial color="#8fadd8" metalness={.65} roughness={.24} />
      </mesh>
      <mesh>
        <torusGeometry args={[.79, compact ? .006 : .0035, 5, segments]} />
        <meshBasicMaterial color="#85ecff" />
      </mesh>
      <group rotation={[.33, -.23, .1]}>
        <mesh>
          <torusGeometry args={[.98, compact ? .005 : .003, 5, segments]} />
          <meshBasicMaterial color="#928bff" transparent opacity={.71} />
        </mesh>
        <group position={[.98, 0, 0]}>
          <Planet radius={.069} color="#a480ff" />
        </group>
        <mesh position={[-.98, 0, 0]}>
          <icosahedronGeometry args={[.032, 1]} />
          <meshBasicMaterial color="#b7faff" />
        </mesh>
      </group>
      <mesh rotation={[0, 0, 1.9]}>
        <torusGeometry args={[.89, .009, 6, segments, 1.25]} />
        <meshBasicMaterial color="#55dbff" />
      </mesh>
      <mesh rotation={[0, 0, -1.4]}>
        <torusGeometry args={[.89, .008, 6, segments, .76]} />
        <meshBasicMaterial color="#bb91ff" />
      </mesh>
    </>
  );
}

export function Orbit({ compact }: { compact: boolean }) {
  return (
    <>
      <mesh>
        <torusGeometry args={[1.19, compact ? .006 : .004, 6, compact ? 96 : 192]} />
        <meshBasicMaterial color="#91cdff" transparent opacity={.84} />
      </mesh>
      <group position={[1.19, 0, 0]}>
        <Planet radius={.087} color="#64f5ff" />
      </group>
      <mesh position={[-1.19, 0, 0]}>
        <sphereGeometry args={[.035, 12, 8]} />
        <meshBasicMaterial color="#f0dbff" />
      </mesh>
    </>
  );
}
