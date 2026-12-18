import React, { useRef, useState, useEffect, useMemo } from "react";
import * as THREE from "three";
import { Canvas, useFrame } from "@react-three/fiber";
import {
  Float,
  Environment,
  RoundedBox,
  Sparkles,
} from "@react-three/drei";
import "./HeroScene.css";

// First available artwork from public/images/artwork
const ARTWORK_SRC = "/images/artwork/chanchal-featured-1%20(10).jpeg";

/* =========================================================
   3D SKETCHBOOK – open book with artwork on the right page
   ========================================================= */
function Sketchbook({ mouseRef }) {
  const groupRef = useRef();
  const [texture, setTexture] = useState(null);

  useEffect(() => {
    const loader = new THREE.TextureLoader();
    loader.load(
      ARTWORK_SRC,
      (loadedTex) => {
        loadedTex.colorSpace = THREE.SRGBColorSpace;
        loadedTex.generateMipmaps = true;
        loadedTex.minFilter = THREE.LinearMipmapLinearFilter;
        loadedTex.magFilter = THREE.LinearFilter;
        setTexture(loadedTex);
      },
      undefined,
      (err) => {
        console.warn("Hero artwork texture could not be loaded:", err);
      }
    );
  }, []);

  // Keep natural aspect ratio inside the page area
  const aspect = texture?.image
    ? texture.image.width / texture.image.height
    : 1.196;

  const pageW = 2.8;
  const pageH = 3.6;
  let artW = pageW - 0.4;
  let artH = pageH - 0.5;
  if (aspect > artW / artH) {
    artH = artW / aspect;
  } else {
    artW = artH * aspect;
  }

  // Smooth mouse-follow parallax
  useFrame(() => {
    if (!groupRef.current) return;
    const mx = mouseRef?.current ? mouseRef.current.x : 0;
    const my = mouseRef?.current ? mouseRef.current.y : 0;

    groupRef.current.rotation.y +=
      (mx * 0.14 - groupRef.current.rotation.y) * 0.035;
    groupRef.current.rotation.x +=
      (-my * 0.08 - groupRef.current.rotation.x) * 0.035;
  });

  // Spiral binding geometry data
  const spirals = useMemo(() => {
    const arr = [];
    const count = 14;
    const startY = pageH / 2 - 0.22;
    const spacing = (pageH - 0.44) / (count - 1);
    for (let i = 0; i < count; i++) {
      arr.push(startY - i * spacing);
    }
    return arr;
  }, []);

  return (
    <Float speed={1.0} rotationIntensity={0.12} floatIntensity={0.28}>
      <group ref={groupRef} scale={0.72} position={[0, 0.1, 0]}>

        {/* ===== LEFT COVER (angled open) ===== */}
        <group position={[-pageW / 2 - 0.04, 0, 0]} rotation={[0, 0.38, 0]}>
          {/* Hard cover */}
          <RoundedBox args={[pageW, pageH, 0.12]} radius={0.04} smoothness={4}>
            <meshStandardMaterial
              color="#1a1613"
              roughness={0.7}
              metalness={0.08}
            />
          </RoundedBox>

          {/* Cover texture – leather grain emboss */}
          <mesh position={[0, 0, 0.065]}>
            <planeGeometry args={[pageW - 0.06, pageH - 0.06]} />
            <meshStandardMaterial
              color="#231e19"
              roughness={0.85}
              metalness={0.03}
            />
          </mesh>

          {/* Gold foil title emboss on cover */}
          <mesh position={[0, 0.2, 0.068]}>
            <planeGeometry args={[1.6, 0.06]} />
            <meshStandardMaterial
              color="#c9a54e"
              metalness={0.85}
              roughness={0.18}
              emissive="#c9a54e"
              emissiveIntensity={0.12}
            />
          </mesh>
          <mesh position={[0, 0, 0.068]}>
            <planeGeometry args={[1.2, 0.04]} />
            <meshStandardMaterial
              color="#c9a54e"
              metalness={0.85}
              roughness={0.18}
              emissive="#c9a54e"
              emissiveIntensity={0.08}
            />
          </mesh>

          {/* Blank page on left inside */}
          <mesh position={[0.02, 0, 0.07]}>
            <planeGeometry args={[pageW - 0.14, pageH - 0.16]} />
            <meshStandardMaterial color="#f5efe3" roughness={0.92} />
          </mesh>

          {/* Faint pencil sketch lines on left page */}
          {[-0.8, -0.4, 0, 0.4, 0.8].map((yy, i) => (
            <mesh key={i} position={[0.02, yy, 0.072]}>
              <planeGeometry args={[pageW - 0.8, 0.008]} />
              <meshStandardMaterial
                color="#c8bfb2"
                roughness={0.95}
                transparent
                opacity={0.35}
              />
            </mesh>
          ))}
        </group>

        {/* ===== RIGHT COVER / PAGE (flat, holds artwork) ===== */}
        <group position={[pageW / 2 + 0.04, 0, 0]} rotation={[0, -0.06, 0]}>
          {/* Hard cover back */}
          <RoundedBox args={[pageW, pageH, 0.12]} radius={0.04} smoothness={4}>
            <meshStandardMaterial
              color="#1a1613"
              roughness={0.7}
              metalness={0.08}
            />
          </RoundedBox>

          {/* White page on right side */}
          <mesh position={[-0.02, 0, 0.065]}>
            <planeGeometry args={[pageW - 0.14, pageH - 0.16]} />
            <meshStandardMaterial color="#f8f4eb" roughness={0.9} />
          </mesh>

          {/* Shadow behind artwork (recessed look) */}
          <mesh position={[-0.02, 0.06, 0.068]}>
            <planeGeometry args={[artW + 0.08, artH + 0.08]} />
            <meshStandardMaterial
              color="#1d1915"
              roughness={0.85}
              transparent
              opacity={0.5}
            />
          </mesh>

          {/* REAL ARTWORK – natural aspect ratio */}
          <mesh position={[-0.02, 0.06, 0.072]}>
            <planeGeometry args={[artW, artH]} />
            {texture ? (
              <meshStandardMaterial
                map={texture}
                roughness={0.65}
                metalness={0.04}
              />
            ) : (
              <meshStandardMaterial color="#d8cfc0" roughness={0.95} />
            )}
          </mesh>

          {/* Subtle glass/varnish reflection */}
          <mesh position={[-0.02, 0.06, 0.076]}>
            <planeGeometry args={[artW - 0.02, artH - 0.02]} />
            <meshStandardMaterial
              color="#ffffff"
              transparent
              opacity={0.03}
              roughness={0.12}
              metalness={0.15}
            />
          </mesh>
        </group>

        {/* ===== SPINE ===== */}
        <mesh position={[0, 0, -0.08]}>
          <boxGeometry args={[0.16, pageH - 0.1, 0.14]} />
          <meshStandardMaterial
            color="#181410"
            roughness={0.75}
            metalness={0.06}
          />
        </mesh>

        {/* ===== SPIRAL WIRE BINDING ===== */}
        {spirals.map((yPos, i) => (
          <group key={i} position={[0, yPos, 0.05]}>
            <mesh>
              <torusGeometry args={[0.1, 0.018, 8, 24, Math.PI]} />
              <meshStandardMaterial
                color="#a08a60"
                metalness={0.88}
                roughness={0.2}
              />
            </mesh>
          </group>
        ))}

        {/* Page edge stack illusion (multiple thin layers) */}
        {[0.02, 0.04, 0.055].map((z, i) => (
          <mesh key={i} position={[pageW / 2 + 0.04, 0, -z - 0.06]}>
            <planeGeometry args={[pageW - 0.06, pageH - 0.08]} />
            <meshStandardMaterial
              color="#ede7db"
              roughness={0.95}
              transparent
              opacity={0.7 - i * 0.15}
            />
          </mesh>
        ))}
      </group>
    </Float>
  );
}

/* =========================================================
   FLOATING PENCIL
   ========================================================= */
function Pencil() {
  const pencilRef = useRef();

  useFrame((state) => {
    if (!pencilRef.current) return;
    pencilRef.current.rotation.z =
      -0.48 + Math.sin(state.clock.elapsedTime * 0.7) * 0.06;
  });

  return (
    <Float speed={1.6} rotationIntensity={0.25} floatIntensity={0.32}>
      <group
        ref={pencilRef}
        position={[-2.0, -1.2, 1.0]}
        rotation={[0.08, 0.12, -0.48]}
        scale={0.65}
      >
        {/* Pencil body – warm cedar */}
        <mesh>
          <cylinderGeometry args={[0.09, 0.09, 2.6, 6]} />
          <meshStandardMaterial
            color="#d5b88a"
            roughness={0.4}
            metalness={0.1}
          />
        </mesh>

        {/* Paint band */}
        <mesh position={[0, 0.4, 0]}>
          <cylinderGeometry args={[0.092, 0.092, 0.8, 6]} />
          <meshStandardMaterial
            color="#2d2520"
            roughness={0.3}
            metalness={0.15}
          />
        </mesh>

        {/* Gold stamp text area */}
        <mesh position={[0, 0.42, 0.07]}>
          <planeGeometry args={[0.04, 0.5]} />
          <meshStandardMaterial
            color="#c9a54e"
            metalness={0.9}
            roughness={0.15}
            emissive="#c9a54e"
            emissiveIntensity={0.1}
          />
        </mesh>

        {/* Gold ferrule */}
        <mesh position={[0, 1.18, 0]}>
          <cylinderGeometry args={[0.095, 0.095, 0.18, 16]} />
          <meshStandardMaterial
            color="#dfb26a"
            metalness={0.85}
            roughness={0.18}
          />
        </mesh>

        {/* Eraser */}
        <mesh position={[0, 1.36, 0]}>
          <cylinderGeometry args={[0.085, 0.088, 0.2, 16]} />
          <meshStandardMaterial
            color="#c47a6b"
            roughness={0.8}
            metalness={0.02}
          />
        </mesh>

        {/* Sharpened wood cone */}
        <mesh position={[0, -1.42, 0]}>
          <coneGeometry args={[0.09, 0.35, 6]} />
          <meshStandardMaterial color="#e0c6a3" roughness={0.7} />
        </mesh>

        {/* Graphite tip */}
        <mesh position={[0, -1.62, 0]}>
          <coneGeometry args={[0.03, 0.1, 16]} />
          <meshStandardMaterial
            color="#181512"
            metalness={0.6}
            roughness={0.3}
          />
        </mesh>
      </group>
    </Float>
  );
}

/* =========================================================
   STUDIO SPOTLIGHT CONE (volumetric-style)
   ========================================================= */
function SpotlightCone({ position, rotation, color, opacity = 0.04 }) {
  return (
    <mesh position={position} rotation={rotation}>
      <coneGeometry args={[2.5, 7, 32, 1, true]} />
      <meshBasicMaterial
        color={color}
        transparent
        opacity={opacity}
        side={THREE.DoubleSide}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </mesh>
  );
}

/* =========================================================
   SHADOW PLANE (ground contact shadow)
   ========================================================= */
function ShadowPlane() {
  return (
    <mesh
      rotation={[-Math.PI / 2, 0, 0]}
      position={[0, -2.4, -0.5]}
      receiveShadow
    >
      <planeGeometry args={[12, 8]} />
      <meshStandardMaterial
        color="#090807"
        roughness={1}
        metalness={0}
        transparent
        opacity={0.85}
      />
    </mesh>
  );
}

/* =========================================================
   COMPOSITE SCENE OBJECTS
   ========================================================= */
function HeroObjects({ mouseRef }) {
  return (
    <>
      <Sketchbook mouseRef={mouseRef} />
      <Pencil />

      {/* Warm studio spotlight cones */}
      <SpotlightCone
        position={[2.5, 4, 2]}
        rotation={[0.25, -0.15, 0.1]}
        color="#f5d9a0"
        opacity={0.035}
      />
      <SpotlightCone
        position={[-3, 4.5, 1.5]}
        rotation={[0.3, 0.2, -0.08]}
        color="#e8c882"
        opacity={0.025}
      />

      {/* Primary dust particles – gold */}
      <Sparkles
        count={70}
        scale={[8, 7, 5]}
        size={1.4}
        speed={0.2}
        color="#dfb26a"
        opacity={0.35}
      />

      {/* Secondary dust – warm white, finer */}
      <Sparkles
        count={40}
        scale={[6, 5, 3]}
        size={0.6}
        speed={0.35}
        color="#f5efe3"
        opacity={0.18}
      />

      {/* Shadow catcher */}
      <ShadowPlane />
    </>
  );
}

/* =========================================================
   HERO SCENE CANVAS
   ========================================================= */
export default function HeroScene() {
  const containerRef = useRef(null);
  const mouseRef = useRef({ x: 0, y: 0 });
  const [inView, setInView] = useState(true);

  // Window-wide pointer tracking for fluid rotation everywhere in Hero section
  useEffect(() => {
    const handlePointerMove = (e) => {
      mouseRef.current = {
        x: (e.clientX / window.innerWidth) * 2 - 1,
        y: -(e.clientY / window.innerHeight) * 2 + 1,
      };
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    return () => window.removeEventListener("pointermove", handlePointerMove);
  }, []);

  // Isolate canvas rendering to Hero section only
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
      className="hero-scene"
      style={{
        visibility: inView ? "visible" : "hidden",
        opacity: inView ? 1 : 0,
        transition: "opacity 0.25s ease",
      }}
    >
      <Canvas
        camera={{
          position: [0, 0.3, 8.5],
          fov: 38,
        }}
        dpr={[1, 1.5]}
        gl={{ antialias: true, alpha: true }}
        shadows
      >
        {/* Cinematic fog for depth */}
        <fog attach="fog" args={["#090807", 10, 22]} />

        {/* Ambient fill – low for cinematic contrast */}
        <ambientLight intensity={0.6} color="#f5efe3" />

        {/* KEY LIGHT – warm studio spotlight from upper-right */}
        <spotLight
          position={[5, 6, 5]}
          intensity={4}
          angle={0.5}
          penumbra={0.7}
          color="#f5d9a0"
          castShadow
          shadow-mapSize-width={1024}
          shadow-mapSize-height={1024}
        />

        {/* FILL LIGHT – softer from left */}
        <pointLight
          position={[-4, 3, 3]}
          intensity={1.8}
          color="#e8c882"
          distance={12}
        />

        {/* RIM / ACCENT – warm gold from below-right for edge separation */}
        <pointLight
          position={[3, -2, 2]}
          intensity={0.9}
          color="#b08d57"
          distance={9}
        />

        {/* Subtle backlight for cinematic rim */}
        <pointLight
          position={[0, 2, -3]}
          intensity={0.5}
          color="#8a7550"
          distance={8}
        />

        <HeroObjects mouseRef={mouseRef} />

        <Environment preset="studio" />
      </Canvas>
    </div>
  );
}