import React, { useRef, useState, useEffect, useMemo } from "react";
import * as THREE from "three";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { MeshReflectorMaterial, Sparkles } from "@react-three/drei";

/* =========================================================
   REAL ARTWORK DATA (public/images/artwork)
   5 real pencil sketches and drawings by Chanchal Swami
   matching the reference image composition
   ========================================================= */
export const FEATURED_ARTWORKS = [
  {
    id: "portrait-study",
    title: "Portrait Study",
    medium: "Pencil on Paper",
    src: "/images/artwork/chanchal-featured-1%20(5).jpeg",
  },
  {
    id: "boy-portrait",
    title: "Portrait of a Boy",
    medium: "Pencil Sketch",
    src: "/images/artwork/chanchal-featured-1%20(7).jpeg",
  },
  {
    id: "shiva-sketch",
    title: "Lord Shiva",
    medium: "Charcoal & Pencil",
    src: "/images/artwork/chanchal-featured-1%20(11).jpeg",
  },
  {
    id: "cat-study",
    title: "Wildlife Sketch Study",
    medium: "Pencil Sketch",
    src: "/images/artwork/chanchal-featured-3.jpeg",
  },
  {
    id: "kitten-butterfly",
    title: "Kitten & Butterfly",
    medium: "Pencil on Paper",
    src: "/images/artwork/chanchal-featured-1%20(13).jpeg",
  },
];

/* =========================================================
   RESPONSIVE CAMERA CONTROLLER
   Ensures the 5 curved panels stay framed on all viewports
   ========================================================= */
function ResponsiveCamera() {
  const { camera, size } = useThree();

  useEffect(() => {
    const aspect = size.width / size.height;
    if (aspect < 0.85) {
      // Mobile vertical view
      camera.position.set(0, 1.45, 7.4);
      camera.fov = 48;
    } else if (aspect < 1.35) {
      // Tablet view
      camera.position.set(0, 1.45, 6.4);
      camera.fov = 44;
    } else {
      // Wide desktop view
      camera.position.set(0, 1.42, 5.6);
      camera.fov = 42;
    }
    camera.lookAt(0, 1.25, 0);
    camera.updateProjectionMatrix();
  }, [size, camera]);

  return null;
}

/* =========================================================
   MUSEUM GOLD FRAMED ARTWORK PANEL
   - Metallic champagne gold bevelled frame
   - Real artwork drawing on archival paper
   - Glowing golden rim highlights on top and bottom edges
   - Glass glare reflection
   - Grounded cleanly on the reflective floor
   ========================================================= */
function FramedPanel({ item, texture, onClick }) {
  const frameW = 2.0;
  const frameH = 2.7;
  const frameD = 0.08;

  const matW = 1.86;
  const matH = 2.56;

  // Gold metallic frame material
  const goldMaterial = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: new THREE.Color("#e6c57e"),
        metalness: 0.9,
        roughness: 0.22,
      }),
    []
  );

  // Top glowing rim highlight material
  const topRimMaterial = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: new THREE.Color("#ffe59c"),
        emissive: new THREE.Color("#ffd470"),
        emissiveIntensity: 0.85,
        roughness: 0.2,
        metalness: 0.9,
      }),
    []
  );

  // Bottom glowing rim highlight material (reflects on the floor)
  const bottomRimMaterial = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: new THREE.Color("#ffe59c"),
        emissive: new THREE.Color("#ffd470"),
        emissiveIntensity: 1.35,
        roughness: 0.2,
        metalness: 0.9,
      }),
    []
  );

  // Dark charcoal backing board
  const backingMaterial = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: new THREE.Color("#120f0c"),
        roughness: 0.85,
      }),
    []
  );

  return (
    <group onClick={onClick}>
      {/* Outer frame border (main gold casing) */}
      <mesh material={goldMaterial}>
        <boxGeometry args={[frameW, frameH, frameD]} />
      </mesh>

      {/* Dark recessed interior */}
      <mesh position={[0, 0, 0.005]} material={backingMaterial}>
        <boxGeometry args={[frameW - 0.08, frameH - 0.08, frameD]} />
      </mesh>

      {/* Artwork Canvas Plane */}
      <mesh position={[0, 0, frameD / 2 + 0.005]}>
        <planeGeometry args={[matW, matH]} />
        {texture ? (
          <meshStandardMaterial
            map={texture}
            roughness={0.65}
            metalness={0.04}
          />
        ) : (
          <meshStandardMaterial color="#2a241e" roughness={0.9} />
        )}
      </mesh>

      {/* Subtle protective glass sheen */}
      <mesh position={[0, 0, frameD / 2 + 0.008]}>
        <planeGeometry args={[matW, matH]} />
        <meshStandardMaterial
          color="#ffffff"
          transparent
          opacity={0.07}
          roughness={0.05}
          metalness={0.1}
        />
      </mesh>

      {/* Top golden glowing rim highlight bar */}
      <mesh
        position={[0, frameH / 2 + 0.012, 0.005]}
        material={topRimMaterial}
      >
        <boxGeometry args={[frameW + 0.02, 0.028, frameD + 0.012]} />
      </mesh>

      {/* Bottom golden glowing rim highlight bar (touches floor & reflects) */}
      <mesh
        position={[0, -frameH / 2 + 0.016, 0.005]}
        material={bottomRimMaterial}
      >
        <boxGeometry args={[frameW + 0.02, 0.034, frameD + 0.012]} />
      </mesh>
    </group>
  );
}

/* =========================================================
   CAROUSEL ROTATION GROUP
   Positions 5 panels in a curved arc and smoothly damps rotation
   ========================================================= */
function CarouselGroup({
  items,
  textures,
  targetIndex,
  onSelect,
  isDragging,
  dragOffset,
  mousePos,
}) {
  const groupRef = useRef();
  const currentProgress = useRef(targetIndex);
  const panelRefs = useRef([]);

  // Curvature parameters
  const R = 5.0; // Radius of circular arc
  const angleStep = 0.38; // Angular spacing (~21.8 degrees)
  const frameH = 2.7;

  useFrame((state, delta) => {
    // Current target includes drag offset when swiping
    const target = targetIndex + (dragOffset.current || 0);

    // Smooth damp to target progress
    currentProgress.current = THREE.MathUtils.damp(
      currentProgress.current,
      target,
      isDragging.current ? 16 : 7.2,
      delta
    );

    const N = items.length;
    for (let i = 0; i < N; i++) {
      const panel = panelRefs.current[i];
      if (!panel) continue;

      let diff = (i - currentProgress.current) % N;
      while (diff < -N / 2) diff += N;
      while (diff > N / 2) diff -= N;

      // Hide panels wrapping around far edges
      if (Math.abs(diff) > 2.45) {
        panel.visible = false;
        continue;
      }
      panel.visible = true;

      const angle = diff * angleStep;
      const x = R * Math.sin(angle);
      const z = R * Math.cos(angle) - R;

      // Center panel is scale 1.0, side panels scale down to 0.88 and 0.76
      const scale = Math.max(0.01, 1.0 - Math.abs(diff) * 0.12);

      panel.position.x = x;
      panel.position.z = z;
      // Keep all panels grounded on the floor (y = 0)
      panel.position.y = (frameH * scale) / 2;
      panel.rotation.y = -angle;
      panel.scale.setScalar(scale);
    }

    // Subtle interactive mouse parallax tilt
    if (groupRef.current) {
      groupRef.current.rotation.y = THREE.MathUtils.lerp(
        groupRef.current.rotation.y,
        mousePos.current.x * 0.04,
        0.05
      );
      groupRef.current.rotation.x = THREE.MathUtils.lerp(
        groupRef.current.rotation.x,
        -mousePos.current.y * 0.02,
        0.05
      );
    }
  });

  return (
    <group ref={groupRef} position={[0, 0, 0]}>
      {items.map((item, i) => (
        <group
          key={item.id}
          ref={(el) => (panelRefs.current[i] = el)}
        >
          <FramedPanel
            item={item}
            texture={textures[i]}
            onClick={(e) => {
              e.stopPropagation();
              onSelect(i);
            }}
          />
        </group>
      ))}
    </group>
  );
}

/* =========================================================
   REFLECTIVE FLOOR & CIRCULAR GOLD FLOOR ACCENT RING
   ========================================================= */
function StudioFloor({ R = 5.0 }) {
  return (
    <group position={[0, 0, 0]}>
      {/* Polished dark reflective floor */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]}>
        <planeGeometry args={[32, 22]} />
        <MeshReflectorMaterial
          blur={[300, 100]}
          resolution={1024}
          mixBlur={1}
          mixStrength={42}
          roughness={0.35}
          depthScale={1.2}
          minDepthThreshold={0.4}
          maxDepthThreshold={1.4}
          color="#080706"
          metalness={0.78}
          mirror={0.65}
        />
      </mesh>

      {/* Circular gold ring on floor beneath the curved artworks */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.003, -R]}>
        <ringGeometry args={[R - 0.016, R + 0.016, 128]} />
        <meshStandardMaterial
          color="#dfb26a"
          emissive="#c99b4b"
          emissiveIntensity={0.5}
          roughness={0.3}
          metalness={0.9}
          transparent
          opacity={0.45}
        />
      </mesh>
    </group>
  );
}

/* =========================================================
   STUDIO LIGHTING SETUP
   Warm golden spotlights, rim lighting, and floating sparkles
   ========================================================= */
function StudioLighting() {
  const spotlightTarget = useMemo(() => {
    const obj = new THREE.Object3D();
    obj.position.set(0, 1.25, 0);
    return obj;
  }, []);

  return (
    <>
      <primitive object={spotlightTarget} />

      {/* Soft ambient gallery lighting */}
      <ambientLight intensity={0.5} color="#2b2116" />

      {/* Main overhead golden spotlight focused onto center piece */}
      <spotLight
        position={[0, 6.2, 2.6]}
        target={spotlightTarget}
        angle={0.68}
        penumbra={0.85}
        intensity={24}
        color="#ffe2b0"
        castShadow
      />

      {/* Overhead warm backlight for rim reflections */}
      <spotLight
        position={[0, 5.0, -3.2]}
        target={spotlightTarget}
        angle={0.95}
        penumbra={0.85}
        intensity={14}
        color="#dfa248"
      />

      {/* Left and right golden side fill lights */}
      <pointLight
        position={[-3.6, 2.4, 2.2]}
        intensity={4.5}
        color="#e5b86e"
        distance={9}
      />
      <pointLight
        position={[3.6, 2.4, 2.2]}
        intensity={4.5}
        color="#e5b86e"
        distance={9}
      />

      {/* Subtle floor-level golden light for rim and ring reflection */}
      <pointLight
        position={[0, 0.16, 0.5]}
        intensity={2.8}
        color="#dfb26a"
        distance={3.6}
      />

      {/* Golden dust particles floating in space */}
      <Sparkles
        count={45}
        scale={[11, 4.5, 7.5]}
        size={2.2}
        speed={0.35}
        opacity={0.35}
        color="#dfb26a"
      />
    </>
  );
}

/* =========================================================
   MAIN 3D CAROUSEL COMPONENT
   ========================================================= */
export default function FeaturedCarousel3D({
  activeIndex,
  onSelectIndex,
  isDragging,
  dragOffset,
  mousePos,
}) {
  const [textures, setTextures] = useState([]);

  // Preload real artwork textures safely
  useEffect(() => {
    const loader = new THREE.TextureLoader();
    let isMounted = true;

    FEATURED_ARTWORKS.forEach((art, idx) => {
      loader.load(
        art.src,
        (tex) => {
          tex.colorSpace = THREE.SRGBColorSpace;
          tex.generateMipmaps = true;
          tex.minFilter = THREE.LinearMipmapLinearFilter;
          tex.magFilter = THREE.LinearFilter;
          if (isMounted) {
            setTextures((prev) => {
              const updated = [...prev];
              updated[idx] = tex;
              return updated;
            });
          }
        },
        undefined,
        (err) => {
          console.warn(`Texture load failed for ${art.title}:`, err);
        }
      );
    });

    return () => {
      isMounted = false;
    };
  }, []);

  return (
    <div className="featured-3d-canvas-wrap">
      <Canvas
        shadows
        camera={{ position: [0, 1.42, 5.6], fov: 42 }}
        gl={{
          antialias: true,
          alpha: true,
          powerPreference: "high-performance",
        }}
        dpr={[1, 2]}
      >
        <ResponsiveCamera />
        <StudioLighting />
        <CarouselGroup
          items={FEATURED_ARTWORKS}
          textures={textures}
          targetIndex={activeIndex}
          onSelect={onSelectIndex}
          isDragging={isDragging}
          dragOffset={dragOffset}
          mousePos={mousePos}
        />
        <StudioFloor R={5.0} />
      </Canvas>
    </div>
  );
}
