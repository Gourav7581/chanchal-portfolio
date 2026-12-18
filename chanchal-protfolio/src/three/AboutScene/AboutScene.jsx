import React, { useRef, useState, useEffect } from "react";
import * as THREE from "three";
import { Canvas, useFrame } from "@react-three/fiber";
import {
  Float,
  Environment,
  RoundedBox,
  Sparkles,
} from "@react-three/drei";
import "./AboutScene.css";

// Real artist photograph from public/images
const ARTIST_PHOTO_SRC = "/images/awards/chanchal-featured-1%20(16).jpeg";

/* =========================================================
   STUDIO DRAWING BOARD & EASEL PORTRAIT COMPOSITION
   - Rich dark walnut wooden board with brass corner accents
   - Archival cotton passe-partout matting
   - Real artist photograph displayed with natural aspect ratio
   - Subtle paper depth relief, beveled aperture, and glass sheen
   - Floating companion sketching sheets at varying depths
   - Precision drafting pencil
   - Warm overhead gallery spotlight & ambient dust
   ========================================================= */

function DrawingBoard({ texture }) {
  const boardRef = useRef();

  useFrame((state) => {
    if (!boardRef.current) return;
    const t = state.clock.elapsedTime;
    boardRef.current.rotation.z = Math.sin(t * 0.5) * 0.015;
  });

  // Calculate natural aspect ratio to prevent stretching
  const aspect = texture?.image
    ? texture.image.width / texture.image.height
    : 1.0;

  // Max dimensions available inside the easel matting opening
  const maxW = 2.65;
  const maxH = 3.2;

  let planeW = maxW;
  let planeH = maxH;

  if (aspect > maxW / maxH) {
    planeW = maxW;
    planeH = maxW / aspect;
  } else {
    planeH = maxH;
    planeW = maxH * aspect;
  }

  // Slightly offset vertically to leave space for the brass artist plaque
  const photoY = 0.12;

  return (
    <group ref={boardRef} position={[0, 0, 0]} rotation={[0.08, -0.05, 0]}>
      {/* Studio Wooden Board (Rich Dark Walnut) */}
      <RoundedBox args={[3.4, 4.6, 0.12]} radius={0.06} smoothness={3}>
        <meshStandardMaterial
          color="#1e1814"
          roughness={0.7}
          metalness={0.14}
        />
      </RoundedBox>

      {/* Brass Corner Brackets */}
      {/* Top Left */}
      <mesh position={[-1.55, 2.15, 0.065]}>
        <boxGeometry args={[0.22, 0.22, 0.02]} />
        <meshStandardMaterial color="#dfb26a" metalness={0.85} roughness={0.2} />
      </mesh>
      {/* Top Right */}
      <mesh position={[1.55, 2.15, 0.065]}>
        <boxGeometry args={[0.22, 0.22, 0.02]} />
        <meshStandardMaterial color="#dfb26a" metalness={0.85} roughness={0.2} />
      </mesh>
      {/* Bottom Left */}
      <mesh position={[-1.55, -2.15, 0.065]}>
        <boxGeometry args={[0.22, 0.22, 0.02]} />
        <meshStandardMaterial color="#dfb26a" metalness={0.85} roughness={0.2} />
      </mesh>
      {/* Bottom Right */}
      <mesh position={[1.55, -2.15, 0.065]}>
        <boxGeometry args={[0.22, 0.22, 0.02]} />
        <meshStandardMaterial color="#dfb26a" metalness={0.85} roughness={0.2} />
      </mesh>

      {/* Brass Top Paper Clamp */}
      <group position={[0, 2.15, 0.08]}>
        <RoundedBox args={[2.2, 0.14, 0.06]} radius={0.02} smoothness={2}>
          <meshStandardMaterial
            color="#dfb26a"
            metalness={0.82}
            roughness={0.22}
          />
        </RoundedBox>
        <mesh position={[-0.8, 0, 0.04]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.04, 0.04, 0.06, 12]} />
          <meshStandardMaterial color="#b08d57" metalness={0.9} roughness={0.2} />
        </mesh>
        <mesh position={[0.8, 0, 0.04]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.04, 0.04, 0.06, 12]} />
          <meshStandardMaterial color="#b08d57" metalness={0.9} roughness={0.2} />
        </mesh>
      </group>

      {/* Archival Cotton Paper Mount / Passe-Partout */}
      <mesh position={[0, -0.04, 0.07]}>
        <planeGeometry args={[3.0, 4.15]} />
        <meshStandardMaterial
          color="#f4eee4"
          roughness={0.92}
        />
      </mesh>

      {/* Inner Bevel Shadow Frame around the photo aperture */}
      <mesh position={[0, photoY, 0.075]}>
        <planeGeometry args={[planeW + 0.08, planeH + 0.08]} />
        <meshStandardMaterial
          color="#1b1713"
          roughness={0.85}
        />
      </mesh>

      {/* Paper Depth Relief Plate */}
      <mesh position={[0, photoY, 0.08]}>
        <planeGeometry args={[planeW + 0.02, planeH + 0.02]} />
        <meshStandardMaterial
          color="#0f0d0b"
          roughness={0.9}
        />
      </mesh>

      {/* Real Artist Photo Plane */}
      <mesh position={[0, photoY, 0.085]}>
        <planeGeometry args={[planeW, planeH]} />
        {texture ? (
          <meshStandardMaterial
            map={texture}
            roughness={0.65}
            metalness={0.03}
          />
        ) : (
          <meshStandardMaterial
            color="#ede3d2"
            roughness={0.95}
          />
        )}
      </mesh>

      {/* Subtle Photographic Glass / Sheen Layer */}
      <mesh position={[0, photoY, 0.09]}>
        <planeGeometry args={[planeW, planeH]} />
        <meshStandardMaterial
          color="#ffffff"
          transparent
          opacity={0.04}
          roughness={0.12}
          metalness={0.1}
        />
      </mesh>

      {/* Elegant Brass Nameplate / Plaque below photo */}
      <group position={[0, -1.65, 0.08]}>
        <RoundedBox args={[2.0, 0.32, 0.03]} radius={0.015} smoothness={2}>
          <meshStandardMaterial
            color="#dfb26a"
            metalness={0.8}
            roughness={0.22}
          />
        </RoundedBox>
        {/* Nameplate inner dark inlay */}
        <mesh position={[0, 0, 0.02]}>
          <planeGeometry args={[1.86, 0.22]} />
          <meshStandardMaterial color="#1a1612" roughness={0.9} />
        </mesh>
      </group>

      {/* Wooden Bottom Ledge / Pencil Rest */}
      <mesh position={[0, -2.35, 0.12]}>
        <boxGeometry args={[3.6, 0.1, 0.22]} />
        <meshStandardMaterial
          color="#1a1511"
          roughness={0.65}
          metalness={0.15}
        />
      </mesh>
    </group>
  );
}

/* =========================================================
   FLOATING COMPANION SHEETS
   Surrounding sketch sheets evoking the artist's studio
   ========================================================= */
function FloatingSheets() {
  const sheetLeftRef = useRef();
  const sheetRightRef = useRef();

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    if (sheetLeftRef.current) {
      sheetLeftRef.current.position.y = 0.55 + Math.sin(t * 0.7) * 0.08;
      sheetLeftRef.current.rotation.z = 0.16 + Math.cos(t * 0.5) * 0.02;
    }
    if (sheetRightRef.current) {
      sheetRightRef.current.position.y = -0.75 + Math.cos(t * 0.8) * 0.07;
      sheetRightRef.current.rotation.z = -0.14 + Math.sin(t * 0.6) * 0.02;
    }
  });

  return (
    <>
      {/* Upper-Left Floating Sheet (Depth Behind) */}
      <group
        ref={sheetLeftRef}
        position={[-1.75, 0.55, -0.65]}
        rotation={[-0.08, 0.22, 0.16]}
      >
        <RoundedBox args={[2.0, 2.7, 0.015]} radius={0.02} smoothness={2}>
          <meshStandardMaterial
            color="#ede3d2"
            roughness={0.9}
            metalness={0.02}
          />
        </RoundedBox>
        <mesh position={[0, 0, 0.01]}>
          <planeGeometry args={[1.75, 2.45]} />
          <meshStandardMaterial color="#e2d6c2" roughness={0.93} />
        </mesh>
      </group>

      {/* Lower-Right Floating Sheet (Foreground Depth) */}
      <group
        ref={sheetRightRef}
        position={[1.8, -0.75, 0.45]}
        rotation={[0.12, -0.24, -0.14]}
      >
        <RoundedBox args={[1.8, 2.4, 0.015]} radius={0.02} smoothness={2}>
          <meshStandardMaterial
            color="#f2eae0"
            roughness={0.9}
            metalness={0.02}
          />
        </RoundedBox>
        <mesh position={[0, 0, 0.01]}>
          <planeGeometry args={[1.58, 2.18]} />
          <meshStandardMaterial color="#e7dcce" roughness={0.94} />
        </mesh>
      </group>
    </>
  );
}

/* =========================================================
   ARTIST GRAPHITE PENCIL
   ========================================================= */
function DraftingPencil() {
  const pencilRef = useRef();

  useFrame((state) => {
    if (!pencilRef.current) return;
    const t = state.clock.elapsedTime;
    pencilRef.current.rotation.z = -0.48 + Math.sin(t * 0.85) * 0.035;
    pencilRef.current.position.y = -1.2 + Math.cos(t * 0.75) * 0.05;
  });

  return (
    <group
      ref={pencilRef}
      position={[-1.4, -1.2, 0.65]}
      rotation={[0.12, 0.25, -0.48]}
    >
      {/* Hexagonal Matte Charcoal Pencil Body */}
      <mesh>
        <cylinderGeometry args={[0.07, 0.07, 2.8, 6]} />
        <meshStandardMaterial
          color="#1e1b18"
          roughness={0.4}
          metalness={0.15}
        />
      </mesh>

      {/* Gold Band Ferrule */}
      <mesh position={[0, 1.25, 0]}>
        <cylinderGeometry args={[0.075, 0.075, 0.14, 16]} />
        <meshStandardMaterial
          color="#d6b878"
          metalness={0.8}
          roughness={0.2}
        />
      </mesh>

      {/* Sharpened Cedar Wood Cone */}
      <mesh position={[0, -1.52, 0]}>
        <coneGeometry args={[0.07, 0.28, 16]} />
        <meshStandardMaterial
          color="#dfcca6"
          roughness={0.7}
        />
      </mesh>

      {/* Solid Pure Graphite Core Lead Tip */}
      <mesh position={[0, -1.68, 0]}>
        <coneGeometry args={[0.024, 0.09, 16]} />
        <meshStandardMaterial
          color="#0d0d0d"
          metalness={0.7}
          roughness={0.25}
        />
      </mesh>
    </group>
  );
}

/* =========================================================
   COMPOSITION ROOT WITH FLUID MOUSE PARALLAX
   ========================================================= */
function StudioComposition({ texture }) {
  const groupRef = useRef();

  useFrame((state) => {
    if (!groupRef.current) return;
    // Mouse follow parallax
    const targetRotX = -state.pointer.y * 0.16;
    const targetRotY = state.pointer.x * 0.24;

    groupRef.current.rotation.x +=
      (targetRotX - groupRef.current.rotation.x) * 0.04;
    groupRef.current.rotation.y +=
      (targetRotY - groupRef.current.rotation.y) * 0.04;
  });

  return (
    <Float speed={1.2} rotationIntensity={0.14} floatIntensity={0.35}>
      <group ref={groupRef}>
        <DrawingBoard texture={texture} />
        <FloatingSheets />
        <DraftingPencil />

        {/* Ambient Warm Golden Dust & Graphite Particles */}
        <Sparkles
          count={55}
          scale={[6.5, 5.5, 4.5]}
          size={1.2}
          speed={0.22}
          opacity={0.42}
          color="#dfb76c"
        />
      </group>
    </Float>
  );
}

/* =========================================================
   CANVAS VIEWPORT
   ========================================================= */
export default function AboutScene() {
  const containerRef = useRef(null);
  const [texture, setTexture] = useState(null);
  const [inView, setInView] = useState(true);

  // Load real artist photograph
  useEffect(() => {
    const loader = new THREE.TextureLoader();
    loader.load(
      ARTIST_PHOTO_SRC,
      (loadedTex) => {
        loadedTex.colorSpace = THREE.SRGBColorSpace;
        loadedTex.generateMipmaps = true;
        loadedTex.minFilter = THREE.LinearMipmapLinearFilter;
        loadedTex.magFilter = THREE.LinearFilter;
        setTexture(loadedTex);
      },
      undefined,
      (err) => {
        console.warn("About artist photo texture failed to load:", err);
      }
    );
  }, []);

  // Performance optimization: observe visibility
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        setInView(entry.isIntersecting);
      },
      {
        threshold: 0,
        rootMargin: "50px 0px 50px 0px",
      }
    );

    if (containerRef.current) {
      observer.observe(containerRef.current);
    }

    return () => {
      if (containerRef.current) {
        observer.unobserve(containerRef.current);
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="about-scene"
      style={{
        visibility: inView ? "visible" : "hidden",
        opacity: inView ? 1 : 0,
        transition: "opacity 0.25s ease",
      }}
    >
      {/* Overhead Spotlight Beam Flare Effect */}
      <div className="spotlight-beam" />

      <Canvas
        camera={{
          position: [0, 0, 7.6],
          fov: 38,
        }}
        dpr={[1, 1.5]}
        gl={{ antialias: true, alpha: true }}
      >
        {/* Gallery Ambient Fill */}
        <ambientLight intensity={1.1} color="#fbf4ea" />

        {/* Warm Focused Overhead Spotlight Cone (like in reference) */}
        <spotLight
          position={[0, 6.5, 3.5]}
          angle={0.52}
          penumbra={0.8}
          intensity={3.6}
          color="#ffe7bf"
          castShadow
        />

        {/* Directional Key Light */}
        <directionalLight
          position={[3.5, 4.5, 4.0]}
          intensity={2.4}
          color="#fff5e6"
        />

        {/* Golden Rim Accent */}
        <pointLight
          position={[-3.5, 1.5, 2.5]}
          intensity={1.8}
          color="#d6b878"
          distance={9}
        />

        {/* Subtle Bottom Bounce */}
        <pointLight
          position={[2.0, -3.2, 2.0]}
          intensity={0.9}
          color="#b08d57"
          distance={7}
        />

        <StudioComposition texture={texture} />

        <Environment preset="studio" />
      </Canvas>
    </div>
  );
}
