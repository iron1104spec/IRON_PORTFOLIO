
import { Suspense, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import {
  OrbitControls,
  Environment,
  RoundedBox,
  useVideoTexture,
} from "@react-three/drei";

function PhoneScreen() {
  const videoTexture = useVideoTexture("/videos/iron.mp4", {
    muted: true,
    loop: true,
    start: true,
  });

  return (
    <mesh position={[0, 0, 0.097]}>
      <planeGeometry args={[1.38, 2.95]} />
      <meshBasicMaterial map={videoTexture} toneMapped={false} />
    </mesh>
  );
}

function CameraLens({ position }) {
  return (
    <group position={position}>
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.11, 0.11, 0.035, 48]} />
        <meshStandardMaterial color="#777C85" metalness={1} roughness={0.2} />
      </mesh>

      <mesh position={[0, 0, -0.019]}>
        <cylinderGeometry args={[0.088, 0.088, 0.018, 48]} />
        <meshStandardMaterial color="#080A10" metalness={0.9} roughness={0.12} />
      </mesh>

      <mesh position={[0, 0, -0.03]}>
        <circleGeometry args={[0.073, 48]} />
        <meshPhysicalMaterial
          color="#101B30"
          metalness={0.65}
          roughness={0.08}
          clearcoat={1}
          clearcoatRoughness={0.02}
        />
      </mesh>

      <mesh position={[0.025, 0.025, -0.032]}>
        <circleGeometry args={[0.018, 32]} />
        <meshBasicMaterial color="#6685B5" transparent opacity={0.65} />
      </mesh>
    </group>
  );
}

function BottomDetails() {
  return (
    <group position={[0, -1.56, 0]}>
      <RoundedBox args={[0.32, 0.055, 0.012]} radius={0.025} smoothness={6}>
        <meshStandardMaterial color="#08090B" metalness={0.8} roughness={0.3} />
      </RoundedBox>

      <RoundedBox
        args={[0.20, 0.018, 0.014]}
        radius={0.008}
        smoothness={4}
        position={[0, 0, 0.008]}
      >
        <meshStandardMaterial color="#777C85" metalness={1} roughness={0.2} />
      </RoundedBox>

      {Array.from({ length: 5 }, (_, i) => (
        <mesh key={`left-${i}`} position={[-0.52 + i * 0.075, 0, 0]}>
          <cylinderGeometry args={[0.018, 0.018, 0.012, 16]} />
          <meshStandardMaterial color="#08090B" />
        </mesh>
      ))}

      {Array.from({ length: 5 }, (_, i) => (
        <mesh key={`right-${i}`} position={[0.22 + i * 0.075, 0, 0]}>
          <cylinderGeometry args={[0.018, 0.018, 0.012, 16]} />
          <meshStandardMaterial color="#08090B" />
        </mesh>
      ))}
    </group>
  );
}

function AntennaLines() {
  return (
    <group>
      {[0.95, -0.95].map((y) => (
        <RoundedBox
          key={`right-${y}`}
          args={[0.008, 0.12, 0.006]}
          radius={0.004}
          smoothness={4}
          position={[0.752, y, 0]}
        >
          <meshStandardMaterial color="#A3A8B0" metalness={1} roughness={0.25} />
        </RoundedBox>
      ))}

      {[0.95, -0.95].map((y) => (
        <RoundedBox
          key={`left-${y}`}
          args={[0.008, 0.12, 0.006]}
          radius={0.004}
          smoothness={4}
          position={[-0.752, y, 0]}
        >
          <meshStandardMaterial color="#A3A8B0" metalness={1} roughness={0.25} />
        </RoundedBox>
      ))}
    </group>
  );
}

// MOVING LIGHT REFLECTIONS
function MovingReflectionLights() {
  const whiteLight = useRef();
  const blueLight = useRef();

  useFrame((state) => {
    const time = state.clock.elapsedTime;

    if (whiteLight.current) {
      whiteLight.current.position.set(
        Math.cos(time * 0.65) * 3,
        Math.sin(time * 0.45) * 2,
        Math.sin(time * 0.65) * 3 + 1
      );
    }

    if (blueLight.current) {
      blueLight.current.position.set(
        Math.cos(time * 0.65 + Math.PI) * 3,
        Math.sin(time * 0.45 + Math.PI) * 2,
        Math.sin(time * 0.65 + Math.PI) * 3 + 1
      );
    }
  });

  return (
    <>
      <pointLight
        ref={whiteLight}
        color="#FFFFFF"
        intensity={4}
        distance={6}
        decay={2}
      />

      <pointLight
        ref={blueLight}
        color="#8DAEFF"
        intensity={2.8}
        distance={5}
        decay={2}
      />
    </>
  );
}

function PhoneModel() {
  const phoneRef = useRef();

  useFrame((state) => {
    const time = state.clock.elapsedTime;

    if (phoneRef.current) {
      phoneRef.current.position.y = Math.sin(time * 1.2) * 0.08;
    }
  });

  return (
    <group ref={phoneRef} scale={1.05}>
      {/* BLACK TITANIUM BODY */}
      <RoundedBox args={[1.5, 3.1, 0.17]} radius={0.18} smoothness={8}>
        <meshStandardMaterial
          color="#25282E"
          metalness={1}
          roughness={0.16}
          envMapIntensity={1.5}
        />
      </RoundedBox>

      {/* FRONT GLASS */}
      <RoundedBox
        args={[1.39, 2.99, 0.012]}
        radius={0.14}
        smoothness={8}
        position={[0, 0, 0.088]}
      >
        <meshPhysicalMaterial
          color="#050505"
          metalness={0.25}
          roughness={0.12}
          clearcoat={1}
          clearcoatRoughness={0.05}
        />
      </RoundedBox>

      {/* VIDEO DISPLAY */}
      <PhoneScreen />

      {/* SUBTLE GLASS REFLECTION */}
      <mesh position={[0, 0, 0.099]}>
        <planeGeometry args={[1.38, 2.95]} />
        <meshPhysicalMaterial
          color="#FFFFFF"
          transparent
          opacity={0.045}
          roughness={0.12}
          metalness={0}
          clearcoat={1}
          depthWrite={false}
          polygonOffset
          polygonOffsetFactor={-1}
        />
      </mesh>

      {/* DYNAMIC ISLAND */}
      <RoundedBox
        args={[0.39, 0.105, 0.018]}
        radius={0.06}
        smoothness={8}
        position={[0, 1.35, 0.105]}
      >
        <meshBasicMaterial color="#000000" />
      </RoundedBox>

      {/* BACK PANEL */}
      <RoundedBox
        args={[1.39, 2.99, 0.012]}
        radius={0.14}
        smoothness={8}
        position={[0, 0, -0.088]}
      >
        <meshStandardMaterial color="#17191D" metalness={0.95} roughness={0.2} />
      </RoundedBox>

      {/* REAR CAMERA MODULE */}
      <RoundedBox
        args={[0.76, 0.95, 0.045]}
        radius={0.13}
        smoothness={8}
        position={[-0.29, 0.98, -0.12]}
      >
        <meshStandardMaterial color="#101216" metalness={0.9} roughness={0.18} />
      </RoundedBox>

      {/* THREE CAMERA LENSES */}
      <CameraLens position={[-0.49, 1.25, -0.15]} />
      <CameraLens position={[-0.10, 1.25, -0.15]} />
      <CameraLens position={[-0.49, 0.80, -0.15]} />

      {/* RIGHT SIDE BUTTON */}
      <RoundedBox
        args={[0.045, 0.38, 0.07]}
        radius={0.02}
        position={[0.765, 0.65, 0]}
      >
        <meshStandardMaterial color="#777C84" metalness={1} roughness={0.16} />
      </RoundedBox>

      {/* LEFT SIDE BUTTONS */}
      <RoundedBox
        args={[0.045, 0.25, 0.07]}
        radius={0.02}
        position={[-0.765, 0.85, 0]}
      >
        <meshStandardMaterial color="#777C84" metalness={1} roughness={0.16} />
      </RoundedBox>

      <RoundedBox
        args={[0.045, 0.25, 0.07]}
        radius={0.02}
        position={[-0.765, 0.48, 0]}
      >
        <meshStandardMaterial color="#777C84" metalness={1} roughness={0.16} />
      </RoundedBox>

      <BottomDetails />
      <AntennaLines />
    </group>
  );
}

function Phone3D() {
  return (
    <div className="phone-3d-container">
      <Canvas
        camera={{ position: [0, 0, 7], fov: 35 }}
        gl={{ alpha: true, antialias: true }}
      >
        {/* CINEMATIC LIGHTING */}
        <ambientLight intensity={0.8} />

        <directionalLight
          position={[4, 5, 6]}
          intensity={2.8}
          color="#FFFFFF"
        />

        <directionalLight
          position={[-5, 2, -3]}
          intensity={3}
          color="#8DAEFF"
        />

        <pointLight
          position={[3, -2, 2]}
          intensity={1.5}
          color="#C62828"
          distance={6}
        />

        <pointLight
          position={[0, 5, 1]}
          intensity={1.2}
          color="#FFFFFF"
          distance={7}
        />

        <Suspense fallback={null}>
          <Environment preset="city" />
          <PhoneModel />
        </Suspense>

        {/* ANIMATED EDGE REFLECTIONS */}
        <MovingReflectionLights />

        <OrbitControls
          enableZoom={false}
          enablePan={false}
          enableRotate={true}
          rotateSpeed={0.5}
          autoRotate={true}
          autoRotateSpeed={0.8}
          enableDamping={true}
          dampingFactor={0.08}
          minPolarAngle={0.5}
          maxPolarAngle={2.6}
        />
      </Canvas>
    </div>
  );
}

export default Phone3D;
