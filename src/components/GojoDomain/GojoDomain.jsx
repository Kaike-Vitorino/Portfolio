import fractal1 from "./fractal1.webp";
import * as THREE from 'three'
import { Suspense, useEffect, useRef } from 'react'
import { Canvas, useFrame, useLoader, useThree } from '@react-three/fiber'
import { WaveMaterial } from './DomainExp'
import { OrbitControls } from 'three/addons/controls/OrbitControls.js'

function SceneControls() {
    const { camera, gl } = useThree();
    const controlsRef = useRef(null);

    useEffect(() => {
        const controls = new OrbitControls(camera, gl.domElement);
        controls.enableDamping = true;
        controlsRef.current = controls;

        return () => {
            controls.dispose();
            controlsRef.current = null;
        };
    }, [camera, gl]);

    useFrame(() => controlsRef.current?.update(), -1);

    return null;
}

function ShaderPlane() {
    const ref = useRef();
    const noiseImg = useLoader(THREE.TextureLoader, fractal1);

    useFrame((state, delta) => {
        ref.current.time += delta;
        ref.current.factor += delta / 4;
    });

    return (
        <mesh scale={[100, 100, 100]} rotation-y={Math.PI / 1.9}>
            {/* Substitua SphereBufferGeometry por sphereGeometry */}
            <sphereGeometry args={[1, 32, 32]} />
            <waveMaterial
            uniforms-noiseImg-value={noiseImg}
            side={THREE.BackSide}
            ref={ref}
            key={WaveMaterial.key}
        />
    </mesh>
    );
}


export default function GojoDomain() {
  return (
    <Canvas dpr={[1, 2]} style={{ width: '100%', height: '100vh', backgroundColor: 'black' }}>
      <Suspense fallback={null}>
        <SceneControls />
        <ShaderPlane />
      </Suspense>
    </Canvas>
  )
}
