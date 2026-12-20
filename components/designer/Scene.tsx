"use client";
import { Canvas, useFrame, useThree, type ThreeEvent } from "@react-three/fiber";
import { Edges, Environment, Html, Lightformer, Line, OrbitControls } from "@react-three/drei";
import { useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";
import { RectAreaLightUniformsLib } from "three/examples/jsm/lights/RectAreaLightUniformsLib.js";
import type { OrbitControls as OrbitControlsImpl } from "three-stdlib";
import { generateTexture } from "@/lib/textures";
import { useDesign } from "@/lib/store";
import { fmtCm, tvSize } from "@/lib/calc";
import type { ColorTemp, DesignState, LightItem, MaterialSpec, Product, SectionKey } from "@/lib/types";

let rectInit = false;
if (typeof window !== "undefined" && !rectInit) { RectAreaLightUniformsLib.init(); rectInit = true; }

export const TEMP_COLOR: Record<ColorTemp, string> = { warm: "#ffb36b", neutral: "#fff0db", cool: "#d6e6ff" };

/* ── Materials ─────────────────────────────────────────────────────────── */

const texCache = new Map<string, THREE.Texture>();
function baseTexture(spec: MaterialSpec): { map: THREE.Texture; bump: THREE.Texture | null } {
  const key = `${spec.pattern}|${spec.base}|${spec.accent}`;
  let map = texCache.get(key);
  let bump = texCache.get(key + "#b") ?? null;
  if (!map) {
    const c = generateTexture(spec);
    map = new THREE.CanvasTexture(c.color);
    map.colorSpace = THREE.SRGBColorSpace;
    map.anisotropy = 4;
    texCache.set(key, map);
    if (c.bump) { bump = new THREE.CanvasTexture(c.bump); texCache.set(key + "#b", bump); }
  }
  return { map, bump };
}

/** Texture repeated by the product's real tile size → never stretched. */
function useSurfaceTextures(spec: MaterialSpec | null | undefined, w: number, h: number) {
  const [photo, setPhoto] = useState<THREE.Texture | null>(null);
  useEffect(() => {
    setPhoto(null);
    if (!spec?.textureUrl) return;
    let alive = true;
    new THREE.TextureLoader().load(spec.textureUrl, (t) => { if (!alive) return; t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; setPhoto(t); }, undefined, () => { /* fall back to procedural */ });
    return () => { alive = false; };
  }, [spec?.textureUrl]);

  return useMemo(() => {
    if (!spec) return { map: null, bump: null };
    const src = photo ? { map: photo, bump: null } : baseTexture(spec);
    const rx = w / (spec.tileWmm / 1000), ry = h / (spec.tileHmm / 1000);
    const prep = (t: THREE.Texture | null) => {
      if (!t) return null;
      const c = t.clone();
      c.wrapS = c.wrapT = THREE.RepeatWrapping;
      c.repeat.set(rx, ry);
      c.needsUpdate = true;
      return c;
    };
    return { map: prep(src.map), bump: prep(src.bump) };
  }, [spec, photo, w, h]);
}

/* ── Wall sections ─────────────────────────────────────────────────────── */

function Section({ k, x, w, H, product, molding, tint, selected }: {
  k: SectionKey; x: number; w: number; H: number; product?: Product; molding?: Product; tint: string; selected: boolean;
}) {
  const select = useDesign((s) => s.select);
  const spec = product?.material;
  const { map, bump } = useSurfaceTextures(spec, w, H);
  const t = product ? Math.max(0.008, product.thicknessMm / 1000) : 0.004;
  const onClick = (e: ThreeEvent<MouseEvent>) => { e.stopPropagation(); select({ type: "section", key: k }); };
  return (
    <group position={[x + w / 2, H / 2, 0]}>
      <mesh position={[0, 0, t / 2]} onClick={onClick}>
        <boxGeometry args={[w - 0.004, H, t]} />
        {product && spec ? (
          <meshStandardMaterial map={map} bumpMap={bump} bumpScale={1.5} color={tint} roughness={spec.roughness ?? 0.6} metalness={spec.metalness ?? 0} />
        ) : (
          <meshStandardMaterial transparent opacity={selected ? 0.18 : 0} color="#c49a6c" depthWrite={false} />
        )}
        {selected && <Edges color="#c49a6c" lineWidth={2} />}
      </mesh>
      {molding && <MoldingFrame w={w} H={H} z={t} product={molding} />}
    </group>
  );
}

function MoldingFrame({ w, H, z, product }: { w: number; H: number; z: number; product: Product }) {
  const inset = 0.06;
  const pw = Math.max(0.012, product.heightMm / 1000);
  const pd = Math.max(0.006, product.thicknessMm / 1000);
  const fw = w - inset * 2, fh = H - inset * 2;
  const m = product.material;
  const mat = <meshStandardMaterial color={m?.base ?? "#c9a45c"} roughness={m?.roughness ?? 0.4} metalness={m?.metalness ?? 0} />;
  if (fw <= pw * 2 || fh <= pw * 2) return null;
  const zz = z + pd / 2;
  return (
    <group>
      <mesh position={[0, fh / 2 - pw / 2, zz]}><boxGeometry args={[fw, pw, pd]} />{mat}</mesh>
      <mesh position={[0, -fh / 2 + pw / 2, zz]}><boxGeometry args={[fw, pw, pd]} />{mat}</mesh>
      <mesh position={[-fw / 2 + pw / 2, 0, zz]}><boxGeometry args={[pw, fh - pw * 2, pd]} />{mat}</mesh>
      <mesh position={[fw / 2 - pw / 2, 0, zz]}><boxGeometry args={[pw, fh - pw * 2, pd]} />{mat}</mesh>
    </group>
  );
}

/* ── TV and furniture ──────────────────────────────────────────────────── */

function Tv({ x, y, z, inches }: { x: number; y: number; z: number; inches: number }) {
  const { w, h } = tvSize(inches);
  return (
    <group position={[x, y, z + 0.035]}>
      <mesh><boxGeometry args={[w + 0.012, h + 0.012, 0.03]} /><meshStandardMaterial color="#0b0b0c" roughness={0.35} metalness={0.4} /></mesh>
      <mesh position={[0, 0, 0.0155]}>
        <planeGeometry args={[w, h]} />
        <meshStandardMaterial color="#050608" roughness={0.08} metalness={0.2} emissive="#0d1726" emissiveIntensity={0.35} />
      </mesh>
    </group>
  );
}

function Console({ x, w }: { x: number; w: number }) {
  const cw = Math.min(2.2, Math.max(1.2, w * 0.95));
  return (
    <group position={[x, 0.22, 0.24]}>
      <mesh><boxGeometry args={[cw, 0.4, 0.42]} /><meshStandardMaterial color="#f2eee8" roughness={0.5} /></mesh>
      <mesh position={[0, 0.205, 0]}><boxGeometry args={[cw + 0.02, 0.012, 0.44]} /><meshStandardMaterial color="#9c7650" roughness={0.45} /></mesh>
      {[-1, 0, 1].map((i) => (
        <mesh key={i} position={[(i * cw) / 3, 0, 0.211]}><boxGeometry args={[cw / 3 - 0.01, 0.38, 0.002]} /><meshStandardMaterial color="#ebe5dc" roughness={0.55} /></mesh>
      ))}
    </group>
  );
}

/* ── Lights ────────────────────────────────────────────────────────────── */

function LightObject({ item, product, wallZ, selected, tv }: {
  item: LightItem; product?: Product; wallZ: number; selected: boolean; tv: { x: number; y: number; w: number; h: number };
}) {
  const select = useDesign((s) => s.select);
  const setDragging = useDesign((s) => s.setDragging);
  const col = TEMP_COLOR[item.temp];
  const k = item.on ? item.intensity : 0;
  const dark = product?.color?.toLowerCase().includes("black");
  const bodyColor = dark ? "#1b1b1d" : product?.color?.toLowerCase().includes("brass") ? "#b08d57" : "#c8a97a";

  const down = (e: ThreeEvent<PointerEvent>) => {
    e.stopPropagation();
    select({ type: "light", id: item.id });
    if (item.kind !== "backlight") setDragging(item.id);
  };

  if (item.kind === "backlight") {
    if (!item.on) return null;
    return (
      <rectAreaLight position={[tv.x, tv.y, wallZ + 0.03]} width={tv.w * 0.95} height={tv.h * 0.9} color={col} intensity={18 * k} />
    );
  }

  const rot: [number, number, number] = [0, 0, THREE.MathUtils.degToRad(item.rotation)];

  if (item.kind === "strip" || item.kind === "linear") {
    const len = item.scale;
    const linear = item.kind === "linear";
    return (
      <group position={[item.x, item.y, wallZ]} rotation={rot}>
        <mesh position={[0, 0, 0.04]} onPointerDown={down}>
          <boxGeometry args={[len, 0.12, 0.08]} />
          <meshBasicMaterial transparent opacity={0} depthWrite={false} />
        </mesh>
        <mesh position={[0, 0, linear ? 0.015 : 0.006]}>
          <boxGeometry args={[len, linear ? 0.03 : 0.012, linear ? 0.03 : 0.012]} />
          <meshStandardMaterial color={linear ? "#151515" : "#dddddd"} emissive={col} emissiveIntensity={linear ? 0 : k * 4} />
        </mesh>
        {linear && (
          <mesh position={[0, -0.0155, 0.015]} rotation={[Math.PI / 2, 0, 0]}>
            <planeGeometry args={[len - 0.01, 0.024]} />
            <meshStandardMaterial color="#ffffff" emissive={col} emissiveIntensity={k * 5} side={THREE.DoubleSide} />
          </mesh>
        )}
        {item.on && (linear
          ? <rectAreaLight position={[0, -0.03, 0.06]} rotation={[-(Math.PI / 2 - 0.3), 0, 0]} width={len} height={0.05} color={col} intensity={28 * k} />
          : <rectAreaLight position={[0, 0, 0.035]} width={len} height={0.04} color={col} intensity={40 * k} />)}
        {selected && <Edges scale={1.15} color="#c49a6c"><boxGeometry args={[len, 0.06, 0.04]} /></Edges>}
      </group>
    );
  }

  if (item.kind === "sconce") {
    const s = item.scale;
    return (
      <group position={[item.x, item.y, wallZ]} rotation={rot} scale={s}>
        <mesh position={[0, 0, 0.05]} onPointerDown={down}>
          <boxGeometry args={[0.3, 0.3, 0.12]} />
          <meshBasicMaterial transparent opacity={0} depthWrite={false} />
        </mesh>
        <mesh position={[0, 0, 0.02]} rotation={[Math.PI / 2, 0, 0]} onPointerDown={down}>
          <cylinderGeometry args={[0.09, 0.09, 0.04, 48]} />
          <meshStandardMaterial color={bodyColor} metalness={0.85} roughness={0.3} />
        </mesh>
        <mesh position={[0, 0, 0.041]}>
          <circleGeometry args={[0.07, 48]} />
          <meshStandardMaterial color="#ffffff" emissive={col} emissiveIntensity={k * 3} />
        </mesh>
        {item.on && <pointLight position={[0, 0, 0.18]} color={col} intensity={2.2 * k} distance={2.2} decay={2} />}
        {selected && <mesh position={[0, 0, 0.002]}><ringGeometry args={[0.11, 0.122, 48]} /><meshBasicMaterial color="#c49a6c" /></mesh>}
      </group>
    );
  }

  // capsule — vertical decorative LED lamp modelled on the Mega Stroy reference photo
  const s = item.scale;
  return (
    <group position={[item.x, item.y, wallZ]} rotation={rot} scale={s}>
      <mesh position={[0, 0, 0.06]} onPointerDown={down}>
        <boxGeometry args={[0.26, 0.75, 0.14]} />
        <meshBasicMaterial transparent opacity={0} depthWrite={false} />
      </mesh>
      <mesh position={[0, 0, 0.012]} onPointerDown={down}>
        <boxGeometry args={[0.05, 0.08, 0.024]} />
        <meshStandardMaterial color={bodyColor} metalness={0.85} roughness={0.3} />
      </mesh>
      <mesh position={[0, 0, 0.055]} onPointerDown={down}>
        <capsuleGeometry args={[0.045, 0.51, 8, 24]} />
        <meshPhysicalMaterial color="#fff8ee" emissive={col} emissiveIntensity={0.4 + k * 2.6} roughness={0.25} transmission={0} clearcoat={0.6} />
      </mesh>
      {/* decorative central body */}
      <mesh position={[0, 0, 0.055]}>
        <cylinderGeometry args={[0.049, 0.049, 0.1, 32]} />
        <meshStandardMaterial color={bodyColor} metalness={0.9} roughness={0.25} />
      </mesh>
      {[0.3, -0.3].map((yy) => (
        <mesh key={yy} position={[0, yy, 0.055]}>
          <torusGeometry args={[0.012, 0.004, 8, 24]} />
          <meshStandardMaterial color={bodyColor} metalness={0.9} roughness={0.25} />
        </mesh>
      ))}
      {item.on && (
        <>
          <pointLight position={[0, 0.2, 0.12]} color={col} intensity={1.6 * k} distance={1.8} decay={2} />
          <pointLight position={[0, -0.2, 0.12]} color={col} intensity={1.6 * k} distance={1.8} decay={2} />
        </>
      )}
      {selected && <Edges scale={1.06} color="#c49a6c"><boxGeometry args={[0.11, 0.62, 0.11]} /></Edges>}
    </group>
  );
}

/* ── Drag plane: only mounted while dragging a light ───────────────────── */

function DragPlane({ W, H }: { W: number; H: number }) {
  const dragging = useDesign((s) => s.dragging);
  const updateLight = useDesign((s) => s.updateLight);
  const setDragging = useDesign((s) => s.setDragging);
  useEffect(() => {
    const up = () => setDragging(null);
    window.addEventListener("pointerup", up);
    window.addEventListener("pointercancel", up);
    return () => { window.removeEventListener("pointerup", up); window.removeEventListener("pointercancel", up); };
  }, [setDragging]);
  if (!dragging) return null;
  return (
    <mesh position={[0, H / 2, 0.06]} onPointerMove={(e) => {
      e.stopPropagation();
      updateLight(dragging, { x: Math.round(e.point.x * 100) / 100, y: Math.round(e.point.y * 100) / 100 });
    }}>
      <planeGeometry args={[W * 3, H * 3]} />
      <meshBasicMaterial transparent opacity={0} depthWrite={false} />
    </mesh>
  );
}

/* ── Dimension overlay ─────────────────────────────────────────────────── */

function Label({ position, children }: { position: [number, number, number]; children: React.ReactNode }) {
  return (
    <Html position={position} center zIndexRange={[20, 0]} style={{ pointerEvents: "none" }}>
      <div className="whitespace-nowrap rounded-full bg-navy-900/90 px-2.5 py-1 text-[11px] font-semibold text-white shadow-lg">{children}</div>
    </Html>
  );
}

function Dimensions({ d, xs }: { d: DesignState; xs: Record<SectionKey, number> }) {
  const W = d.wall.width, H = d.wall.height;
  const c = "#c49a6c";
  const top = H + 0.12;
  const tv = tvSize(d.tvInches);
  return (
    <group position={[0, 0, 0.12]}>
      <Line points={[[-W / 2, top, 0], [W / 2, top, 0]]} color={c} lineWidth={2} />
      <Label position={[0, top + 0.1, 0]}>Diywal eni {W.toFixed(2)} m</Label>
      <Line points={[[-W / 2 - 0.12, 0, 0], [-W / 2 - 0.12, H, 0]]} color={c} lineWidth={2} />
      <Label position={[-W / 2 - 0.12, H / 2, 0]}>Biyikligi {H.toFixed(2)} m</Label>
      {(["left", "center", "right"] as SectionKey[]).map((k) => (
        <group key={k}>
          <Line points={[[xs[k] + 0.02, -0.05, 0], [xs[k] + d.sections[k].width - 0.02, -0.05, 0]]} color="#12223a" lineWidth={1.5} />
          <Label position={[xs[k] + d.sections[k].width / 2, 0.12, 0]}>{fmtCm(d.sections[k].width)}</Label>
        </group>
      ))}
      {d.showTv && <Label position={[xs.center + d.sections.center.width / 2, d.tvHeight - tv.h / 2 - 0.12, 0.05]}>TV {d.tvInches}″ · {fmtCm(tv.w)} × {fmtCm(tv.h)}</Label>}
    </group>
  );
}

/* ── Camera helpers ────────────────────────────────────────────────────── */

function CanvasBridge() {
  const gl = useThree((s) => s.gl);
  const setCanvas = useDesign((s) => s.setCanvas);
  useEffect(() => { setCanvas(gl.domElement); return () => setCanvas(null); }, [gl, setCanvas]);
  return null;
}

function HeroCamera({ H }: { H: number }) {
  useFrame(({ camera, clock }) => {
    const t = clock.getElapsedTime() * 0.18;
    camera.position.set(-1.2 + Math.sin(t) * 0.9, H * 0.55, 5.6);
    camera.lookAt(-0.9 + Math.sin(t) * 0.3, H * 0.45, 0);
  });
  return null;
}

/* ── Scene ─────────────────────────────────────────────────────────────── */

export function WallScene({ products, interactive = true, autoRotate = false, resetKey = 0, design: designProp }: {
  products: Map<string, Product>; interactive?: boolean; autoRotate?: boolean; resetKey?: number; design?: DesignState;
}) {
  const storeDesign = useDesign((s) => s.design);
  const d = designProp ?? storeDesign;
  const selection = useDesign((s) => s.selection);
  const dragging = useDesign((s) => s.dragging);
  const showDims = useDesign((s) => s.showDims);
  const select = useDesign((s) => s.select);
  const controls = useRef<OrbitControlsImpl>(null);
  const W = d.wall.width, H = d.wall.height;

  const xs = {
    left: -W / 2,
    center: -W / 2 + d.sections.left.width,
    right: -W / 2 + d.sections.left.width + d.sections.center.width,
  } as Record<SectionKey, number>;

  const centerP = d.sections.center.productId ? products.get(d.sections.center.productId) : undefined;
  const panelZ = centerP ? Math.max(0.008, centerP.thicknessMm / 1000) : 0.004;
  const tvX = xs.center + d.sections.center.width / 2;
  const tvDim = tvSize(d.tvInches);
  const maxPanel = Math.max(0.004, ...(["left", "center", "right"] as SectionKey[]).map((k) => {
    const p = d.sections[k].productId ? products.get(d.sections[k].productId!) : undefined;
    return p ? p.thicknessMm / 1000 : 0.004;
  }));

  const size = useThree((s) => s.size);
  const aspect = size.width / Math.max(1, size.height);
  useEffect(() => {
    const c = controls.current;
    if (!c) return;
    // fit the whole wall into the view on any screen (portrait phones included)
    const cam = c.object as THREE.PerspectiveCamera;
    const t = Math.tan(THREE.MathUtils.degToRad(cam.fov / 2));
    const distH = (H * 0.62) / t;
    const distW = (W / 2 + 0.3) / (t * aspect);
    const dist = Math.max(2.6, distH, distW) + 0.4;
    c.target.set(0, H * 0.46, 0);
    cam.position.set(0, H * 0.52, dist);
    c.maxDistance = Math.max(10, dist * 1.6);
    c.update();
  }, [resetKey, W, H, aspect]);

  return (
    <>
      <color attach="background" args={["#e9e3d9"]} />
      <fog attach="fog" args={["#e9e3d9", 9, 18]} />
      {interactive && <CanvasBridge />}
      <ambientLight intensity={0.25} />
      <hemisphereLight args={["#fff7ea", "#8d7b66", 0.55]} />
      <directionalLight position={[2.5, 4, 5]} intensity={1.1} color="#fff4e6" />
      <Environment resolution={128} frames={1}>
        <Lightformer form="rect" intensity={2} position={[0, 3, 4]} scale={[6, 2, 1]} color="#fff6ea" />
        <Lightformer form="rect" intensity={1} position={[-4, 2, 2]} rotation={[0, Math.PI / 2, 0]} scale={[4, 2, 1]} />
        <Lightformer form="rect" intensity={1} position={[4, 2, 2]} rotation={[0, -Math.PI / 2, 0]} scale={[4, 2, 1]} />
      </Environment>

      {/* room shell */}
      <mesh position={[0, H / 2, -0.001]} onClick={(e) => { e.stopPropagation(); interactive && select({ type: "wall" }); }}>
        <planeGeometry args={[W, H]} />
        <meshStandardMaterial color={d.wall.color} roughness={0.92} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 3]}>
        <planeGeometry args={[W + 8, 8]} />
        <meshStandardMaterial color="#b9a48a" roughness={0.75} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[tvX, 0.002, 1.6]}>
        <planeGeometry args={[Math.min(3, W * 0.7), 1.8]} />
        <meshStandardMaterial color="#e8e0d3" roughness={1} />
      </mesh>
      {[-1, 1].map((sgn) => (
        <mesh key={sgn} position={[sgn * (W / 2 + 0.6), H / 2, 1.5]} rotation={[0, -sgn * Math.PI / 2, 0]}>
          <planeGeometry args={[3, H]} />
          <meshStandardMaterial color="#efe9df" roughness={0.95} />
        </mesh>
      ))}
      {[-1, 1].map((sgn) => (
        <mesh key={`c${sgn}`} position={[sgn * (W / 2 + 0.3), H / 2, 0]}>
          <planeGeometry args={[0.6, H]} />
          <meshStandardMaterial color="#efe9df" roughness={0.95} />
        </mesh>
      ))}
      <mesh position={[0, 0.04, 0.01]}><boxGeometry args={[W + 1.2, 0.08, 0.02]} /><meshStandardMaterial color="#f4f1ec" /></mesh>

      {(["left", "center", "right"] as SectionKey[]).map((k) => {
        const s = d.sections[k];
        return (
          <Section key={k} k={k} x={xs[k]} w={s.width} H={H}
            product={s.productId ? products.get(s.productId) : undefined}
            molding={s.moldingId ? products.get(s.moldingId) : undefined}
            tint={s.tint}
            selected={interactive && selection?.type === "section" && selection.key === k} />
        );
      })}

      {d.showTv && <Tv x={tvX} y={d.tvHeight} z={panelZ} inches={d.tvInches} />}
      {d.showTv && <Console x={tvX} w={d.sections.center.width} />}

      {d.lights.map((l) => (
        <LightObject key={l.id} item={l} product={products.get(l.productId)} wallZ={maxPanel}
          selected={interactive && selection?.type === "light" && selection.id === l.id}
          tv={{ x: tvX, y: d.tvHeight, w: tvDim.w, h: tvDim.h }} />
      ))}

      {interactive && <DragPlane W={W} H={H} />}
      {interactive && showDims && <Dimensions d={d} xs={xs} />}

      {autoRotate && <HeroCamera H={H} />}
      {!autoRotate && <OrbitControls ref={controls} makeDefault enabled={!dragging}
        enableDamping dampingFactor={0.08} minDistance={1.4} maxDistance={10}
        minPolarAngle={0.35} maxPolarAngle={Math.PI / 2 - 0.04}
        minAzimuthAngle={-1.15} maxAzimuthAngle={1.15} enablePan={interactive} />}
    </>
  );
}

export default function SceneCanvas(props: Parameters<typeof WallScene>[0] & { className?: string }) {
  const { className, ...rest } = props;
  const select = useDesign((s) => s.select);
  const [dpr] = useState<[number, number]>(() => [1, typeof window !== "undefined" && window.innerWidth < 768 ? 1.5 : 2]);
  return (
    <Canvas
      className={className}
      dpr={dpr}
      frameloop={props.autoRotate ? "always" : "demand"}
      camera={{ fov: 42, near: 0.05, far: 60, position: [0, 1.6, 5] }}
      gl={{ preserveDrawingBuffer: true, antialias: true, powerPreference: "high-performance" }}
      onPointerMissed={() => props.interactive !== false && select(null)}
    >
      <WallScene {...rest} />
    </Canvas>
  );
}
