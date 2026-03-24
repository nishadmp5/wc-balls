'use client';

import { useRef } from 'react';
import { Canvas, useFrame, useLoader, useThree } from '@react-three/fiber';
import { Sphere, Environment, ContactShadows, OrbitControls } from '@react-three/drei';
import * as THREE from 'three';

export const ballAnimState = { rotationY: 0, rotationX: 0, x: 0, y: 0, scale: 1 };

function FootballMesh() {
  const groupRef = useRef<THREE.Group>(null);
  const meshRef = useRef<THREE.Mesh>(null);
  const { viewport } = useThree();

  // Load textures
  const [colorMap, normalMap, roughnessMap] = useLoader(THREE.TextureLoader, [
    '/basic_fx_baseColor.png',
    '/basic_fx_normal.png',
    '/basic_fx_metallicRoughness.png'
  ]);

  // Configure textures
  colorMap.colorSpace = THREE.SRGBColorSpace;
  normalMap.colorSpace = THREE.LinearSRGBColorSpace;
  roughnessMap.colorSpace = THREE.LinearSRGBColorSpace;

  // Animation
  useFrame((state) => {
    // GSAP Controlled animations on the Group wrapper
    if (groupRef.current) {
      groupRef.current.rotation.y = ballAnimState.rotationY;
      groupRef.current.rotation.x = ballAnimState.rotationX;
      
      // Map percentage to actual 3D viewport width
      groupRef.current.position.x = (ballAnimState.x / 100) * viewport.width;
      groupRef.current.position.y = (ballAnimState.y / 100) * viewport.height + Math.sin(state.clock.elapsedTime * 1.5) * 0.01;
      
      groupRef.current.scale.setScalar(ballAnimState.scale);
    }

    // Continuous basic rotation on the Mesh itself to prevent conflict
    if (meshRef.current) {
      meshRef.current.rotation.y = state.clock.elapsedTime * 0.4;
      meshRef.current.rotation.x = state.clock.elapsedTime * 0.2;
    }
  });

  return (
    <group ref={groupRef}>
      <Sphere ref={meshRef} args={[0.06, 64, 64]}>
        <meshPhysicalMaterial 
          map={colorMap}
          normalMap={normalMap}
          roughnessMap={roughnessMap}
          clearcoat={0.3}
          clearcoatRoughness={0.4}
          metalness={0}
          roughness={0.5}
          envMapIntensity={1.5}
        />
      </Sphere>
    </group>
  );
}

export function FootballScene() {
  return (
    <div className="w-full h-full absolute inset-0 pointer-events-auto ">
      <Canvas 
        dpr={[1, 2]}
        camera={{ position: [0, 0, 0.45], fov: 45, near: 0.01, far: 100 }} 
        gl={{ antialias: true, toneMapping: THREE.ACESFilmicToneMapping, powerPreference: "high-performance" }}
      >
        <ambientLight intensity={0.2} />
        <directionalLight 
          position={[5, 5, 5]} 
          intensity={2} 
        />
        <directionalLight 
          position={[-5, 5, -5]} 
          intensity={1} 
        />
        <spotLight
          position={[0, 5, -5]}
          intensity={2}
          angle={0.5}
          penumbra={1}
        />

        <Environment preset="studio" />

        <FootballMesh />

        <OrbitControls 
          enableZoom={false} 
          enablePan={false}
          minPolarAngle={Math.PI / 3}
          maxPolarAngle={Math.PI / 2}
          makeDefault
        />
      </Canvas>
    </div>
  );
}
