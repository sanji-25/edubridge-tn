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
  const leftEyeRef = useRef<THREE.Mesh>(null);
  const rightEyeRef = useRef<THREE.Mesh>(null);
  const headRef = useRef<THREE.Group>(null);
  const bodyRef = useRef<THREE.Group>(null);
  const smileRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (!headRef.current) return;

    // Calculate target position for eyes based on mouse
    const targetX = mousePosition.x * 0.08;
    const targetY = mousePosition.y * 0.05;

    // Move eyes to follow cursor
    if (leftEyeRef.current) {
      leftEyeRef.current.position.x = THREE.MathUtils.lerp(
        leftEyeRef.current.position.x,
        -0.28 + targetX,
        0.08
      );
      leftEyeRef.current.position.y = THREE.MathUtils.lerp(
        leftEyeRef.current.position.y,
        0.05 + targetY,
        0.08
      );
    }
    if (rightEyeRef.current) {
      rightEyeRef.current.position.x = THREE.MathUtils.lerp(
        rightEyeRef.current.position.x,
        0.28 + targetX,
        0.08
      );
      rightEyeRef.current.position.y = THREE.MathUtils.lerp(
        rightEyeRef.current.position.y,
        0.05 + targetY,
        0.08
      );
    }

    // Subtle head tilt following cursor
    headRef.current.rotation.y = THREE.MathUtils.lerp(
      headRef.current.rotation.y,
      mousePosition.x * 0.15,
      0.04
    );
    headRef.current.rotation.x = THREE.MathUtils.lerp(
      headRef.current.rotation.x,
      -mousePosition.y * 0.08,
      0.04
    );
    headRef.current.rotation.z = THREE.MathUtils.lerp(
      headRef.current.rotation.z,
      mousePosition.x * 0.05,
      0.04
    );

    // Body follows head slightly
    if (bodyRef.current) {
      bodyRef.current.rotation.y = THREE.MathUtils.lerp(
        bodyRef.current.rotation.y,
        mousePosition.x * 0.08,
        0.03
      );
    }

    // Eye blink - scale Y
    const blinkScale = isBlinking ? 0.1 : 1;
    if (leftEyeRef.current) {
      leftEyeRef.current.scale.y = THREE.MathUtils.lerp(
        leftEyeRef.current.scale.y,
        blinkScale,
        0.4
      );
    }
    if (rightEyeRef.current) {
      rightEyeRef.current.scale.y = THREE.MathUtils.lerp(
        rightEyeRef.current.scale.y,
        blinkScale,
        0.4
      );
    }

    // Smile gets bigger when hovering buttons
    if (smileRef.current) {
      const smileScale = isHoveringButton ? 1.3 : 1;
      smileRef.current.scale.x = THREE.MathUtils.lerp(
        smileRef.current.scale.x,
        smileScale,
        0.1
      );
      smileRef.current.scale.y = THREE.MathUtils.lerp(
        smileRef.current.scale.y,
        smileScale,
        0.1
      );
    }
  });

  return (
    <Float speed={1.5} rotationIntensity={0.15} floatIntensity={0.4}>
      <group position={[0, 0, 0]}>
        {/* Shadow */}
        <mesh position={[0, -1.6, 0]} rotation={[-Math.PI / 2, 0, 0]} scale={[1, 0.5, 1]}>
          <circleGeometry args={[0.5, 32]} />
          <meshBasicMaterial color="#1a1a2e" transparent opacity={0.3} />
        </mesh>

        {/* Body Group */}
        <group ref={bodyRef} position={[0, -0.9, 0]}>
          {/* Main Body - egg/oval shape */}
          <mesh>
            <sphereGeometry args={[0.55, 32, 32]} />
            <meshStandardMaterial 
              color="#f0f4f8" 
              metalness={0.1} 
              roughness={0.3}
            />
          </mesh>
          
          {/* Body top connection */}
          <mesh position={[0, 0.45, 0]}>
            <cylinderGeometry args={[0.18, 0.25, 0.2, 16]} />
            <meshStandardMaterial color="#e2e8f0" metalness={0.2} roughness={0.3} />
          </mesh>

          {/* Body highlight/shine */}
          <mesh position={[-0.2, 0.15, 0.4]}>
            <sphereGeometry args={[0.08, 16, 16]} />
            <meshStandardMaterial color="#ffffff" transparent opacity={0.6} />
          </mesh>

          {/* Cyan belt/accent line */}
          <mesh position={[0, -0.15, 0.48]}>
            <boxGeometry args={[0.5, 0.04, 0.08]} />
            <meshStandardMaterial 
              color="#67e8f9" 
              emissive="#67e8f9" 
              emissiveIntensity={isHoveringButton ? 0.8 : 0.4} 
            />
          </mesh>
          <mesh position={[-0.22, -0.15, 0.44]}>
            <boxGeometry args={[0.08, 0.04, 0.12]} />
            <meshStandardMaterial 
              color="#67e8f9" 
              emissive="#67e8f9" 
              emissiveIntensity={isHoveringButton ? 0.8 : 0.4} 
            />
          </mesh>
          <mesh position={[0.22, -0.15, 0.44]}>
            <boxGeometry args={[0.08, 0.04, 0.12]} />
            <meshStandardMaterial 
              color="#67e8f9" 
              emissive="#67e8f9" 
              emissiveIntensity={isHoveringButton ? 0.8 : 0.4} 
            />
          </mesh>

          {/* Left Arm */}
          <group position={[-0.55, 0.05, 0]}>
            <mesh>
              <sphereGeometry args={[0.18, 16, 16]} />
              <meshStandardMaterial color="#f0f4f8" metalness={0.1} roughness={0.3} />
            </mesh>
          </group>

          {/* Right Arm */}
          <group position={[0.55, 0.05, 0]}>
            <mesh>
              <sphereGeometry args={[0.18, 16, 16]} />
              <meshStandardMaterial color="#f0f4f8" metalness={0.1} roughness={0.3} />
            </mesh>
          </group>
        </group>

        {/* Head Group */}
        <group ref={headRef} position={[0, 0.35, 0]}>
          {/* Head - rounded pill shape */}
          <mesh>
            <capsuleGeometry args={[0.5, 0.4, 16, 32]} />
            <meshStandardMaterial 
              color="#f0f4f8" 
              metalness={0.15} 
              roughness={0.25}
            />
          </mesh>
          
          {/* Head outline/border */}
          <mesh>
            <capsuleGeometry args={[0.52, 0.42, 16, 32]} />
            <meshStandardMaterial 
              color="#334155" 
              metalness={0.3} 
              roughness={0.4}
              transparent
              opacity={0.15}
            />
          </mesh>

          {/* Head highlight */}
          <mesh position={[-0.25, 0.35, 0.35]}>
            <sphereGeometry args={[0.12, 16, 16]} />
            <meshStandardMaterial color="#ffffff" transparent opacity={0.5} />
          </mesh>

          {/* Visor/Face screen - dark rounded rectangle */}
          <mesh position={[0, 0.05, 0.42]}>
            <capsuleGeometry args={[0.28, 0.55, 8, 16]} />
            <meshStandardMaterial 
              color="#1e3a5f" 
              metalness={0.5} 
              roughness={0.1}
            />
          </mesh>

          {/* Visor inner glow */}
          <mesh position={[0, 0.05, 0.43]}>
            <capsuleGeometry args={[0.26, 0.5, 8, 16]} />
            <meshStandardMaterial 
              color="#0f2847" 
              metalness={0.6} 
              roughness={0.05}
            />
          </mesh>

          {/* Left Eye - half circle/cute style */}
          <mesh ref={leftEyeRef} position={[-0.28, 0.05, 0.52]}>
            <sphereGeometry args={[0.12, 16, 8, 0, Math.PI * 2, 0, Math.PI / 2]} />
            <meshStandardMaterial 
              color="#67e8f9" 
              emissive="#67e8f9" 
              emissiveIntensity={isHoveringButton ? 1 : 0.6}
            />
          </mesh>

          {/* Right Eye - half circle/cute style */}
          <mesh ref={rightEyeRef} position={[0.28, 0.05, 0.52]}>
            <sphereGeometry args={[0.12, 16, 8, 0, Math.PI * 2, 0, Math.PI / 2]} />
            <meshStandardMaterial 
              color="#67e8f9" 
              emissive="#67e8f9" 
              emissiveIntensity={isHoveringButton ? 1 : 0.6}
            />
          </mesh>

          {/* Smile */}
          <mesh ref={smileRef} position={[0, -0.12, 0.52]} rotation={[0, 0, Math.PI]}>
            <torusGeometry args={[0.12, 0.025, 8, 16, Math.PI]} />
            <meshStandardMaterial 
              color="#67e8f9" 
              emissive="#67e8f9" 
              emissiveIntensity={isHoveringButton ? 1.2 : 0.5}
            />
          </mesh>

          {/* Left Ear */}
          <mesh position={[-0.58, 0.1, 0]}>
            <capsuleGeometry args={[0.12, 0.15, 8, 16]} />
            <meshStandardMaterial color="#e2e8f0" metalness={0.2} roughness={0.3} />
          </mesh>

          {/* Right Ear */}
          <mesh position={[0.58, 0.1, 0]}>
            <capsuleGeometry args={[0.12, 0.15, 8, 16]} />
            <meshStandardMaterial color="#e2e8f0" metalness={0.2} roughness={0.3} />
          </mesh>

          {/* Antenna base */}
          <mesh position={[0, 0.72, 0]}>
            <cylinderGeometry args={[0.06, 0.08, 0.12, 8]} />
            <meshStandardMaterial color="#e2e8f0" metalness={0.3} roughness={0.3} />
          </mesh>

          {/* Antenna ball */}
          <mesh position={[0, 0.85, 0]}>
            <sphereGeometry args={[0.08, 16, 16]} />
            <meshStandardMaterial 
              color={isHoveringButton ? "#f472b6" : "#67e8f9"} 
              emissive={isHoveringButton ? "#f472b6" : "#67e8f9"} 
              emissiveIntensity={isHoveringButton ? 1.5 : 0.8}
            />
          </mesh>
        </group>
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

  // Random blinking with varying intervals
  useEffect(() => {
    const scheduleBlink = () => {
      const delay = 1500 + Math.random() * 3000; // 1.5s to 4.5s
      return setTimeout(() => {
        setIsBlinking(true);
        setTimeout(() => {
          setIsBlinking(false);
          scheduleBlink();
        }, 120);
      }, delay);
    };

    const timeout = scheduleBlink();
    return () => clearTimeout(timeout);
  }, []);

  // Double blink occasionally
  useEffect(() => {
    const doubleBlinkInterval = setInterval(() => {
      if (Math.random() > 0.85) {
        setIsBlinking(true);
        setTimeout(() => {
          setIsBlinking(false);
          setTimeout(() => {
            setIsBlinking(true);
            setTimeout(() => setIsBlinking(false), 100);
          }, 150);
        }, 100);
      }
    }, 5000);

    return () => clearInterval(doubleBlinkInterval);
  }, []);

  return (
    <div className="w-full h-64 md:h-80 lg:h-96 pointer-events-none">
      <Canvas camera={{ position: [0, 0, 3.5], fov: 45 }}>
        <ambientLight intensity={0.8} />
        <directionalLight position={[5, 5, 5]} intensity={1.2} />
        <directionalLight position={[-3, 3, 2]} intensity={0.4} />
        <pointLight position={[0, 0, 2]} intensity={0.3} color="#67e8f9" />
        <Robot 
          mousePosition={mousePosition} 
          isHoveringButton={isHoveringButton}
          isBlinking={isBlinking}
        />
      </Canvas>
    </div>
  );
}
