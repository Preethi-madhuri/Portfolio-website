import React, { useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';

const DigitalMesh = () => {
  const meshRef = useRef();
  const pointsRef = useRef();

  const { geometry, uniforms } = useMemo(() => {
    // 80x80 grid covers a massive area while keeping lines crisp and defined
    const geo = new THREE.PlaneGeometry(80, 80, 80, 80);
    geo.rotateX(-Math.PI / 2); // Lay the plane flat

    const uni = {
      uTime: { value: 0 },
      uColorNeon: { value: new THREE.Color("#06b6d4") }, // Cyan highlight for the data lines
    };
    
    return { geometry: geo, uniforms: uni };
  }, []);

  const sharedVertexShader = `
    uniform float uTime;
    varying float vElevation;
    varying float vScan;

    void main() {
      vec3 pos = position;
      
      // Mechanical/Digital wave: smooth large waves mixed with crisp precise shifting
      // This creates the "living data network" feel
      float wave1 = sin(pos.x * 0.15 + uTime * 1.2) * cos(pos.z * 0.15 + uTime * 0.8) * 1.5;
      float wave2 = sin(pos.x * 0.05 - uTime * 0.5) * 2.0;
      float wave3 = cos(pos.z * 0.08 - uTime * 0.6) * 1.0;
      
      pos.y += wave1 + wave2 + wave3;

      // Scanning wave traveling across the Z axis (forward/backward)
      float scanZ = mod(pos.z + uTime * 20.0, 80.0) - 40.0; 
      float scan = exp(-abs(scanZ) * 0.4); // Sharp energy decay for a laser-like scan

      // Secondary scanning wave on X axis (left/right)
      float scanX = mod(pos.x - uTime * 15.0, 80.0) - 40.0;
      scan += exp(-abs(scanX) * 0.4);
      
      // Clamp the scan brightness so it doesn't blow out
      vScan = clamp(scan, 0.0, 1.0);
      vElevation = pos.y;

      vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
      gl_Position = projectionMatrix * mvPosition;
      
      // Dynamic point sizing for the particles at the vertices
      gl_PointSize = (3.0 + vScan * 5.0) * (20.0 / -mvPosition.z);
    }
  `;

  // Fragment for the faint connecting wireframe lines
  const lineFragmentShader = `
    uniform vec3 uColorNeon;
    varying float vElevation;
    varying float vScan;

    void main() {
      // Base faint color + bright white glow during a scan
      // Higher elevations are slightly brighter
      float baseAlpha = 0.02 + smoothstep(-2.0, 3.0, vElevation) * 0.08;
      vec3 finalColor = mix(uColorNeon, vec3(1.0, 1.0, 1.0), vScan * 0.8);
      float alpha = baseAlpha + vScan * 0.4;

      // Distance fade (depth of field blurring effect for lines)
      float depth = gl_FragCoord.z / gl_FragCoord.w;
      float fade = 1.0 - smoothstep(15.0, 60.0, depth);

      gl_FragColor = vec4(finalColor, alpha * fade);
    }
  `;

  // Fragment for the bright data nodes (particles)
  const pointFragmentShader = `
    uniform vec3 uColorNeon;
    varying float vElevation;
    varying float vScan;

    void main() {
      // Keep particles soft and circular
      float dist = length(gl_PointCoord - vec2(0.5));
      if (dist > 0.5) discard;

      // Dots are brighter than lines
      float baseAlpha = 0.15 + smoothstep(-2.0, 3.0, vElevation) * 0.3;
      vec3 finalColor = mix(uColorNeon, vec3(0.8, 1.0, 1.0), vScan); // Flash white/cyan
      float alpha = baseAlpha + vScan * 0.8;

      // Distance fade
      float depth = gl_FragCoord.z / gl_FragCoord.w;
      float fade = 1.0 - smoothstep(10.0, 55.0, depth);

      gl_FragColor = vec4(finalColor, smoothstep(0.5, 0.1, dist) * alpha * fade);
    }
  `;

  useFrame((state) => {
    uniforms.uTime.value = state.clock.elapsedTime * 0.4;
    
    // Smooth cinematic pan of the entire network
    if (meshRef.current) {
      const group = meshRef.current.parent;
      // Slight mechanical swaying mimicking a breathing structure
      group.rotation.y = Math.sin(state.clock.elapsedTime * 0.1) * 0.05;
      group.rotation.z = Math.cos(state.clock.elapsedTime * 0.08) * 0.02;
    }
  });

  return (
    <group>
      {/* 2. Soft Faint Grid connecting the particles */}
      <mesh ref={meshRef} geometry={geometry}>
        <shaderMaterial
          uniforms={uniforms}
          vertexShader={sharedVertexShader}
          fragmentShader={lineFragmentShader}
          transparent={true}
          wireframe={true}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </mesh>
      
      {/* 1. Neon Glowing Particles mapping the data nodes */}
      <points ref={pointsRef} geometry={geometry}>
        <shaderMaterial
          uniforms={uniforms}
          vertexShader={sharedVertexShader}
          fragmentShader={pointFragmentShader}
          transparent={true}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </points>
    </group>
  );
};

const CosmosBackground = () => {
  return (
    <div className="fixed inset-0 -z-20 bg-[#02040a]"> {/* Dark tech background */}
      <Canvas dpr={[1, 1.5]} camera={{ position: [0, 4, 18], fov: 60 }}>
        {/* Tilting the camera down to see the flowing data surface */}
        <group rotation={[0.1, 0, 0]} position={[0, -5, 0]}>
          <DigitalMesh />
        </group>
      </Canvas>

      {/* Edge blending for text readability */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#02040a] via-transparent to-transparent pointer-events-none" />
      <div className="absolute inset-0 bg-gradient-to-b from-[#02040a]/80 via-transparent to-transparent pointer-events-none" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(6,182,212,0.03)_0%,transparent_50%)] pointer-events-none" />
    </div>
  );
};

export default CosmosBackground;
