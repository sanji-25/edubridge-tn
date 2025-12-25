import { useRef, useEffect, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float } from '@react-three/drei';
import * as THREE from 'three';

interface MousePosition {
  x: number;
  y: number;
}

interface RobotProps {
  mousePosition: MousePosition;
  isHoveringButton: boolean;
  isBlinking: boolean;
}

function Robot({ mousePosition, isHoveringButton, isBlinking }: RobotProps) {
  const leftPupilRef = useRef<THREE.Mesh>(null);
  const rightPupilRef = useRef<THREE.Mesh>(null);
  const headRef = useRef<THREE.Group>(null);
  const leftEyelidRef = useRef<THREE.Mesh>(null);
  const rightEyelidRef = useRef<THREE.Mesh>(null);
  const mouthRef = useRef<THREE.Group>(null);

  useFrame(() => {
    if (!leftPupilRef.current || !rightPupilRef.current || !headRef.current) return;

    // Calculate target position for pupils based on mouse
    const targetX = mousePosition.x * 0.15;
    const targetY = mousePosition.y * 0.1;

    // Smoothly move pupils
    leftPupilRef.current.position.x = THREE.MathUtils.lerp(
      leftPupilRef.current.position.x,
      -0.45 + targetX,
      0.1
    );
    leftPupilRef.current.position.y = THREE.MathUtils.lerp(
      leftPupilRef.current.position.y,
      0.15 + targetY,
      0.1
    );
    rightPupilRef.current.position.x = THREE.MathUtils.lerp(
      rightPupilRef.current.position.x,
      0.45 + targetX,
      0.1
    );
    rightPupilRef.current.position.y = THREE.MathUtils.lerp(
      rightPupilRef.current.position.y,
      0.15 + targetY,
      0.1
    );

    // Subtle head movement
    headRef.current.rotation.y = THREE.MathUtils.lerp(
      headRef.current.rotation.y,
      mousePosition.x * 0.2,
      0.05
    );
    headRef.current.rotation.x = THREE.MathUtils.lerp(
      headRef.current.rotation.x,
      -mousePosition.y * 0.1,
      0.05
    );

    // Blink animation
    if (leftEyelidRef.current && rightEyelidRef.current) {
      const targetScale = isBlinking ? 1 : 0;
      leftEyelidRef.current.scale.y = THREE.MathUtils.lerp(
        leftEyelidRef.current.scale.y,
        targetScale,
        0.3
      );
      rightEyelidRef.current.scale.y = THREE.MathUtils.lerp(
        rightEyelidRef.current.scale.y,
        targetScale,
        0.3
      );
    }

    // Smile animation
    if (mouthRef.current) {
      const targetRotation = isHoveringButton ? 0.15 : 0;
      mouthRef.current.rotation.x = THREE.MathUtils.lerp(
        mouthRef.current.rotation.x,
        targetRotation,
        0.1
      );
    }
  });

  return (
    <Float speed={2} rotationIntensity={0.2} floatIntensity={0.5}>
      <group ref={headRef}>
        {/* Robot Head */}
        <mesh position={[0, 0, 0]}>
          <boxGeometry args={[1.8, 1.4, 1.2]} />
          <meshStandardMaterial color="#6366f1" metalness={0.8} roughness={0.2} />
        </mesh>

        {/* Head top detail */}
        <mesh position={[0, 0.85, 0]}>
          <cylinderGeometry args={[0.15, 0.2, 0.3, 8]} />
          <meshStandardMaterial color="#818cf8" metalness={0.9} roughness={0.1} />
        </mesh>

        {/* Antenna */}
        <mesh position={[0, 1.1, 0]}>
          <sphereGeometry args={[0.12, 16, 16]} />
          <meshStandardMaterial 
            color={isHoveringButton ? "#22d3ee" : "#f472b6"} 
            emissive={isHoveringButton ? "#22d3ee" : "#f472b6"} 
            emissiveIntensity={isHoveringButton ? 1 : 0.5} 
          />
        </mesh>

        {/* Left Eye Socket */}
        <mesh position={[-0.45, 0.15, 0.55]}>
          <cylinderGeometry args={[0.32, 0.32, 0.15, 32]} />
          <meshStandardMaterial color="#1e1b4b" />
        </mesh>

        {/* Left Eye White */}
        <mesh position={[-0.45, 0.15, 0.63]}>
          <circleGeometry args={[0.28, 32]} />
          <meshStandardMaterial color="#ffffff" />
        </mesh>

        {/* Left Pupil */}
        <mesh position={[-0.45, 0.15, 0.65]} ref={leftPupilRef}>
          <circleGeometry args={[0.12, 32]} />
          <meshStandardMaterial color="#1e1b4b" />
        </mesh>

        {/* Left Eye Highlight */}
        <mesh position={[-0.38, 0.22, 0.66]}>
          <circleGeometry args={[0.04, 16]} />
          <meshStandardMaterial color="#ffffff" />
        </mesh>

        {/* Left Eyelid (for blinking) */}
        <mesh position={[-0.45, 0.15, 0.64]} ref={leftEyelidRef} scale={[1, 0, 1]}>
          <planeGeometry args={[0.65, 0.65]} />
          <meshStandardMaterial color="#6366f1" side={THREE.DoubleSide} />
        </mesh>

        {/* Right Eye Socket */}
        <mesh position={[0.45, 0.15, 0.55]}>
          <cylinderGeometry args={[0.32, 0.32, 0.15, 32]} />
          <meshStandardMaterial color="#1e1b4b" />
        </mesh>

        {/* Right Eye White */}
        <mesh position={[0.45, 0.15, 0.63]}>
          <circleGeometry args={[0.28, 32]} />
          <meshStandardMaterial color="#ffffff" />
        </mesh>

        {/* Right Pupil */}
        <mesh position={[0.45, 0.15, 0.65]} ref={rightPupilRef}>
          <circleGeometry args={[0.12, 32]} />
          <meshStandardMaterial color="#1e1b4b" />
        </mesh>

        {/* Right Eye Highlight */}
        <mesh position={[0.52, 0.22, 0.66]}>
          <circleGeometry args={[0.04, 16]} />
          <meshStandardMaterial color="#ffffff" />
        </mesh>

        {/* Right Eyelid (for blinking) */}
        <mesh position={[0.45, 0.15, 0.64]} ref={rightEyelidRef} scale={[1, 0, 1]}>
          <planeGeometry args={[0.65, 0.65]} />
          <meshStandardMaterial color="#6366f1" side={THREE.DoubleSide} />
        </mesh>

        {/* Mouth Group */}
        <group ref={mouthRef} position={[0, -0.35, 0.55]}>
          {/* Mouth base - changes based on hover */}
          {isHoveringButton ? (
            // Happy smile
            <>
              <mesh position={[0, 0, 0.02]}>
                <torusGeometry args={[0.25, 0.06, 8, 16, Math.PI]} />
                <meshStandardMaterial color="#22d3ee" emissive="#22d3ee" emissiveIntensity={0.3} />
              </mesh>
            </>
          ) : (
            // Normal mouth/speaker grill
            <>
              <mesh position={[0, 0, 0]}>
                <boxGeometry args={[0.8, 0.25, 0.1]} />
                <meshStandardMaterial color="#1e1b4b" />
              </mesh>
              {/* Mouth Lines */}
              {[-0.25, 0, 0.25].map((x, i) => (
                <mesh key={i} position={[x, 0, 0.06]}>
                  <boxGeometry args={[0.08, 0.18, 0.02]} />
                  <meshStandardMaterial color="#4f46e5" metalness={0.5} />
                </mesh>
              ))}
            </>
          )}
        </group>

        {/* Ear Pieces */}
        <mesh position={[-0.95, 0.1, 0]}>
          <boxGeometry args={[0.15, 0.4, 0.4]} />
          <meshStandardMaterial color="#818cf8" metalness={0.8} roughness={0.2} />
        </mesh>
        <mesh position={[0.95, 0.1, 0]}>
          <boxGeometry args={[0.15, 0.4, 0.4]} />
          <meshStandardMaterial color="#818cf8" metalness={0.8} roughness={0.2} />
        </mesh>

        {/* Cheek lights - glow more when happy */}
        <mesh position={[-0.7, -0.1, 0.5]}>
          <sphereGeometry args={[0.08, 16, 16]} />
          <meshStandardMaterial 
            color={isHoveringButton ? "#f472b6" : "#22d3ee"} 
            emissive={isHoveringButton ? "#f472b6" : "#22d3ee"} 
            emissiveIntensity={isHoveringButton ? 1.2 : 0.8} 
          />
        </mesh>
        <mesh position={[0.7, -0.1, 0.5]}>
          <sphereGeometry args={[0.08, 16, 16]} />
          <meshStandardMaterial 
            color={isHoveringButton ? "#f472b6" : "#22d3ee"} 
            emissive={isHoveringButton ? "#f472b6" : "#22d3ee"} 
            emissiveIntensity={isHoveringButton ? 1.2 : 0.8} 
          />
        </mesh>

        {/* Eyebrows - raise when happy */}
        <mesh position={[-0.45, isHoveringButton ? 0.5 : 0.45, 0.58]} rotation={[0, 0, isHoveringButton ? 0.1 : 0]}>
          <boxGeometry args={[0.35, 0.08, 0.05]} />
          <meshStandardMaterial color="#4f46e5" />
        </mesh>
        <mesh position={[0.45, isHoveringButton ? 0.5 : 0.45, 0.58]} rotation={[0, 0, isHoveringButton ? -0.1 : 0]}>
          <boxGeometry args={[0.35, 0.08, 0.05]} />
          <meshStandardMaterial color="#4f46e5" />
        </mesh>
      </group>
    </Float>
  );
}

export function RobotCompanion() {
  const [mousePosition, setMousePosition] = useState<MousePosition>({ x: 0, y: 0 });
  const [isHoveringButton, setIsHoveringButton] = useState(false);
  const [isBlinking, setIsBlinking] = useState(false);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      // Normalize mouse position to -1 to 1 range
      const x = (e.clientX / window.innerWidth) * 2 - 1;
      const y = -(e.clientY / window.innerHeight) * 2 + 1;
      setMousePosition({ x, y });

      // Check if hovering over interactive element
      const target = e.target as HTMLElement;
      const isInteractive = 
        target.tagName === 'BUTTON' ||
        target.tagName === 'A' ||
        !!target.closest('button') ||
        !!target.closest('a') ||
        window.getComputedStyle(target).cursor === 'pointer';
      
      setIsHoveringButton(isInteractive);
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  // Random blinking
  useEffect(() => {
    const blinkInterval = setInterval(() => {
      // Random chance to blink
      if (Math.random() > 0.7) {
        setIsBlinking(true);
        setTimeout(() => setIsBlinking(false), 150);
      }
    }, 2000);

    return () => clearInterval(blinkInterval);
  }, []);

  return (
    <div className="w-full h-64 md:h-80 lg:h-96 pointer-events-none">
      <Canvas camera={{ position: [0, 0, 4], fov: 50 }}>
        <ambientLight intensity={0.6} />
        <directionalLight position={[5, 5, 5]} intensity={1} />
        <directionalLight position={[-5, -5, 5]} intensity={0.3} />
        <pointLight position={[0, 0, 3]} intensity={0.5} color="#f472b6" />
        <Robot 
          mousePosition={mousePosition} 
          isHoveringButton={isHoveringButton}
          isBlinking={isBlinking}
        />
      </Canvas>
    </div>
  );
}
