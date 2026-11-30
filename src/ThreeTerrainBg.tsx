import React, { useLayoutEffect, useRef } from "react";
import * as THREE from "three";
import { W } from "./geo";
import type { Beat } from "./types";

type Env = NonNullable<Beat["env"]>;
export type TerrainEnv = "banda_island" | "banda_council" | "banda_mountain" | "dark_banda" | "battlefield" | "forest";

export const is3DTerrainEnv = (env: Env): env is TerrainEnv =>
  env === "banda_island" ||
  env === "banda_council" ||
  env === "banda_mountain" ||
  env === "dark_banda" ||
  env === "battlefield" ||
  env === "forest";

export const GL_W = W; // 1080
export const GL_H = 1280; // Covers sky, horizon, 3D volcano, and 3D Banda Sea past groundY (1171px)

type ThemeConfig = {
  skyTop: string;
  skyMid: string;
  skyHorizon: string;
  sunColor: string;
  sunPos: [number, number, number];
  sunSize: number;
  fogColor: string;
  fogDensity: number;
  keyColor: string;
  keyIntensity: number;
  keyPos: [number, number, number];
  rimColor: string;
  rimIntensity: number;
  rimPos: [number, number, number];
  hemiSky: string;
  hemiGround: string;
  hemiIntensity: number;
  craterGlowColor: string;
  craterGlowIntensity: number;
  oceanDeep: string;
  oceanShallow: string;
  oceanSpec: string;
  foamOpacity: number;
  waveAmp: number;
  shoreCol: [number, number, number];
  forestLow: [number, number, number];
  forestHigh: [number, number, number];
  rockCol: [number, number, number];
  summitCol: [number, number, number];
  smokeColor: string;
  smokeOpacity: number;
  cloudColor: string;
  cloudOpacity: number;
  particleColor: string;
  particleOpacity: number;
  camStart: [number, number, number];
  camVel: [number, number, number];
  lookAt: [number, number, number];
  lookVel: [number, number, number];
  exposure: number;
  lightning?: boolean;
};

const THEMES: Record<TerrainEnv, ThemeConfig> = {
  banda_island: {
    skyTop: "#155ea1",
    skyMid: "#4aa6d6",
    skyHorizon: "#daf0ee",
    sunColor: "#fff4c2",
    sunPos: [36, 38, -85],
    sunSize: 0.042,
    fogColor: "#a6d2e0",
    fogDensity: 0.0068,
    keyColor: "#fff0c4",
    keyIntensity: 2.55,
    keyPos: [34, 17, 10],
    rimColor: "#9ee4ff",
    rimIntensity: 1.05,
    rimPos: [-26, 15, -24],
    hemiSky: "#7ec8f5",
    hemiGround: "#12382b",
    hemiIntensity: 0.82,
    craterGlowColor: "#ff9b42",
    craterGlowIntensity: 0.0,
    oceanDeep: "#093a59",
    oceanShallow: "#1e839c",
    oceanSpec: "#fff7d6",
    foamOpacity: 0.72,
    waveAmp: 0.25,
    shoreCol: [0.86, 0.74, 0.48],
    forestLow: [0.10, 0.36, 0.18],
    forestHigh: [0.22, 0.52, 0.21],
    rockCol: [0.29, 0.30, 0.27],
    summitCol: [0.21, 0.18, 0.17],
    smokeColor: "#eef5f7",
    smokeOpacity: 0.48,
    cloudColor: "#fffef8",
    cloudOpacity: 0.76,
    particleColor: "#fff2b2",
    particleOpacity: 0.65,
    camStart: [-2.1, 4.4, 27.6],
    camVel: [0.58, -0.05, -0.58],
    lookAt: [0.0, 2.8, -4.0],
    lookVel: [0.08, 0.04, 0.0],
    exposure: 1.06,
  },
  banda_council: {
    skyTop: "#1f4e84",
    skyMid: "#729cb8",
    skyHorizon: "#f7cf8f",
    sunColor: "#ffe49e",
    sunPos: [28, 22, -88],
    sunSize: 0.052,
    fogColor: "#dfc499",
    fogDensity: 0.0072,
    keyColor: "#ffd17a",
    keyIntensity: 2.6,
    keyPos: [34, 15, 8],
    rimColor: "#ffb85c",
    rimIntensity: 1.25,
    rimPos: [-20, 12, -26],
    hemiSky: "#ffd596",
    hemiGround: "#1b3a3d",
    hemiIntensity: 0.80,
    craterGlowColor: "#ff9240",
    craterGlowIntensity: 0.15,
    oceanDeep: "#0e3b59",
    oceanShallow: "#26748a",
    oceanSpec: "#ffe099",
    foamOpacity: 0.62,
    waveAmp: 0.18,
    shoreCol: [0.88, 0.72, 0.46],
    forestLow: [0.13, 0.34, 0.18],
    forestHigh: [0.28, 0.48, 0.20],
    rockCol: [0.32, 0.26, 0.22],
    summitCol: [0.24, 0.18, 0.16],
    smokeColor: "#f7e8d0",
    smokeOpacity: 0.42,
    cloudColor: "#fff0d2",
    cloudOpacity: 0.68,
    particleColor: "#ffe599",
    particleOpacity: 0.72,
    camStart: [-3.4, 3.8, 28.8],
    camVel: [0.52, 0.03, -0.45],
    lookAt: [0.8, 2.6, -4.0],
    lookVel: [-0.05, 0.03, 0.0],
    exposure: 1.08,
  },
  banda_mountain: {
    skyTop: "#0f1926",
    skyMid: "#2c3f52",
    skyHorizon: "#708291",
    sunColor: "#dce8f5",
    sunPos: [30, 36, -86],
    sunSize: 0.032,
    fogColor: "#4a5c6c",
    fogDensity: 0.0145,
    keyColor: "#b8d2eb",
    keyIntensity: 1.85,
    keyPos: [30, 18, 10],
    rimColor: "#8eb8db",
    rimIntensity: 1.25,
    rimPos: [-22, 16, -22],
    hemiSky: "#6c88a1",
    hemiGround: "#101a16",
    hemiIntensity: 0.68,
    craterGlowColor: "#ff7e3a",
    craterGlowIntensity: 0.45,
    oceanDeep: "#0d1d2b",
    oceanShallow: "#183344",
    oceanSpec: "#b8d2e6",
    foamOpacity: 0.38,
    waveAmp: 0.28,
    shoreCol: [0.30, 0.29, 0.27],
    forestLow: [0.08, 0.21, 0.14],
    forestHigh: [0.13, 0.28, 0.18],
    rockCol: [0.18, 0.22, 0.24],
    summitCol: [0.13, 0.15, 0.17],
    smokeColor: "#9eb0bd",
    smokeOpacity: 0.58,
    cloudColor: "#b4c3cf",
    cloudOpacity: 0.72,
    particleColor: "#c8d9e6",
    particleOpacity: 0.45,
    camStart: [-1.8, 3.3, 21.8],
    camVel: [0.46, 0.08, -0.58],
    lookAt: [0.0, 4.1, -4.0],
    lookVel: [0.04, 0.06, 0.0],
    exposure: 0.98,
  },
  dark_banda: {
    skyTop: "#080e18",
    skyMid: "#172333",
    skyHorizon: "#3c4b5c",
    sunColor: "#d9e4f0",
    sunPos: [32, 40, -86],
    sunSize: 0.030,
    fogColor: "#202d3b",
    fogDensity: 0.0105,
    keyColor: "#8cb0d6",
    keyIntensity: 1.55,
    keyPos: [30, 20, 10],
    rimColor: "#75a6d4",
    rimIntensity: 1.45,
    rimPos: [-24, 16, -24],
    hemiSky: "#435d78",
    hemiGround: "#0a1014",
    hemiIntensity: 0.62,
    craterGlowColor: "#ff5c1a",
    craterGlowIntensity: 3.8,
    oceanDeep: "#071420",
    oceanShallow: "#122a3d",
    oceanSpec: "#b8d6ee",
    foamOpacity: 0.38,
    waveAmp: 0.34,
    shoreCol: [0.22, 0.23, 0.25],
    forestLow: [0.07, 0.17, 0.14],
    forestHigh: [0.11, 0.23, 0.18],
    rockCol: [0.15, 0.18, 0.22],
    summitCol: [0.10, 0.11, 0.14],
    smokeColor: "#5c6876",
    smokeOpacity: 0.62,
    cloudColor: "#425061",
    cloudOpacity: 0.78,
    particleColor: "#ff9b54",
    particleOpacity: 0.55,
    camStart: [1.6, 4.2, 26.8],
    camVel: [-0.45, -0.04, -0.52],
    lookAt: [0.0, 3.0, -4.0],
    lookVel: [-0.04, 0.05, 0.0],
    exposure: 0.98,
    lightning: true,
  },
  battlefield: {
    skyTop: "#2b1d1b",
    skyMid: "#6e4234",
    skyHorizon: "#e09c5c",
    sunColor: "#ffb85c",
    sunPos: [26, 20, -88],
    sunSize: 0.048,
    fogColor: "#9c6644",
    fogDensity: 0.016,
    keyColor: "#ffb466",
    keyIntensity: 2.1,
    keyPos: [26, 18, 12],
    rimColor: "#ff6a2b",
    rimIntensity: 1.35,
    rimPos: [-16, 14, -22],
    hemiSky: "#d68452",
    hemiGround: "#261812",
    hemiIntensity: 0.85,
    craterGlowColor: "#ff5511",
    craterGlowIntensity: 3.6,
    oceanDeep: "#262328",
    oceanShallow: "#4d3834",
    oceanSpec: "#ffb668",
    foamOpacity: 0.35,
    waveAmp: 0.26,
    shoreCol: [0.46, 0.36, 0.26],
    forestLow: [0.19, 0.24, 0.15],
    forestHigh: [0.28, 0.27, 0.16],
    rockCol: [0.27, 0.21, 0.18],
    summitCol: [0.20, 0.14, 0.12],
    smokeColor: "#5e4c44",
    smokeOpacity: 0.66,
    cloudColor: "#8f624c",
    cloudOpacity: 0.72,
    particleColor: "#ffaa38",
    particleOpacity: 0.88,
    camStart: [-1.4, 4.1, 26.2],
    camVel: [0.44, 0.03, -0.45],
    lookAt: [0.0, 2.9, -4.0],
    lookVel: [0.0, 0.02, 0.0],
    exposure: 1.02,
  },
  forest: {
    skyTop: "#2b7ab8",
    skyMid: "#6fb8db",
    skyHorizon: "#d8ecd6",
    sunColor: "#fff5c8",
    sunPos: [30, 38, -86],
    sunSize: 0.042,
    fogColor: "#b4d6c4",
    fogDensity: 0.013,
    keyColor: "#fff0c4",
    keyIntensity: 2.1,
    keyPos: [24, 28, 16],
    rimColor: "#b8f0c8",
    rimIntensity: 0.85,
    rimPos: [-20, 14, -20],
    hemiSky: "#9ed6e8",
    hemiGround: "#1e4222",
    hemiIntensity: 1.05,
    craterGlowColor: "#ff9b42",
    craterGlowIntensity: 0.0,
    oceanDeep: "#1f6866",
    oceanShallow: "#348a7a",
    oceanSpec: "#f5f4d0",
    foamOpacity: 0.42,
    waveAmp: 0.12,
    shoreCol: [0.58, 0.62, 0.36],
    forestLow: [0.14, 0.42, 0.20],
    forestHigh: [0.24, 0.56, 0.24],
    rockCol: [0.28, 0.36, 0.28],
    summitCol: [0.22, 0.28, 0.24],
    smokeColor: "#eef4ee",
    smokeOpacity: 0.34,
    cloudColor: "#fffef5",
    cloudOpacity: 0.72,
    particleColor: "#fff3a6",
    particleOpacity: 0.65,
    camStart: [-2.0, 4.6, 27.0],
    camVel: [0.52, -0.04, -0.48],
    lookAt: [0.0, 3.0, -4.0],
    lookVel: [0.06, 0.03, 0.0],
    exposure: 1.06,
  },
};

/** Fast deterministic 2D fractal noise for natural volcanic ridges, gullies & islands. */
function hash2(ix: number, iz: number): number {
  const s = Math.sin(ix * 127.1 + iz * 311.7) * 43758.5453123;
  return s - Math.floor(s);
}

function vnoise(x: number, z: number): number {
  const ix = Math.floor(x);
  const iz = Math.floor(z);
  const fx = x - ix;
  const fz = z - iz;
  const ux = fx * fx * (3 - 2 * fx);
  const uz = fz * fz * (3 - 2 * fz);
  const a = hash2(ix, iz);
  const b = hash2(ix + 1, iz);
  const c = hash2(ix, iz + 1);
  const d = hash2(ix + 1, iz + 1);
  return a + (b - a) * ux + (c - a) * uz + (a - b - c + d) * ux * uz;
}

function fbm(x: number, z: number): number {
  let v = 0;
  let amp = 0.5;
  let freq = 1.0;
  for (let i = 0; i < 4; i++) {
    v += amp * (vnoise(x * freq, z * freq) * 2 - 1);
    freq *= 2.08;
    amp *= 0.48;
  }
  return v;
}

/** Sculpted Gunung Api Banda stratovolcano + Banda Besar & Pulau Neira flanking ridges. */
function terrainHeight(x: number, z: number): { h: number; ridgeMask: number; craterMask: number } {
  // 1. Main iconic stratovolcano: Gunung Api Banda centered at (0, -4)
  const dx = x - 0.0;
  const dz = z - -4.0;
  const r = Math.hypot(dx * 0.92, dz * 1.02);
  const ang = Math.atan2(dz, dx);

  // Authentic steep concave-to-convex stratovolcano profile (waterline cleanly at r ~ 6.9)
  const baseCone = 7.85 * Math.exp(-Math.pow(r / 3.75, 1.62));

  // Radial volcanic erosion gullies (barancos) carved into flanks
  const gullyHarmonic =
    Math.sin(ang * 7 + fbm(x * 0.22, z * 0.22) * 2.0) * 0.55 +
    Math.sin(ang * 13 - r * 0.55 + 1.2) * 0.30 +
    Math.cos(ang * 19 + r * 0.35) * 0.15;
  const flankWeight = Math.max(0, Math.min(1, (r - 0.85) / 2.2)) * Math.exp(-Math.pow(r / 6.2, 2));
  const gullies = gullyHarmonic * flankWeight * 1.16;

  // Sunken summit volcanic caldera depression
  const craterDepth = 1.15 * Math.exp(-Math.pow(r / 0.92, 2.2));
  const craterRim = 0.45 * Math.exp(-Math.pow((r - 1.02) / 0.36, 2));
  const craterMask = Math.exp(-Math.pow(r / 1.35, 2));

  const mainPeak = Math.max(-0.5, baseCone + gullies + craterRim - craterDepth);

  // 2. Left flanking volcanic island ridge: Banda Besar (Lonthor)
  const lx = (x + 10.8) / 5.4;
  const lz = (z + 2.6) / 4.2;
  const lr = Math.hypot(lx, lz);
  const leftRidge = Math.max(0, 3.35 * Math.exp(-Math.pow(lr, 1.85)) + fbm(x * 0.28 + 4, z * 0.28) * 0.62 * Math.exp(-lr * lr));

  // 3. Right coastal volcanic headland: Pulau Neira / Gunung Papenberg
  const rx = (x - 10.2) / 4.8;
  const rz = (z + 0.6) / 3.8;
  const rr = Math.hypot(rx, rz);
  const rightHeadland = Math.max(0, 2.75 * Math.exp(-Math.pow(rr, 1.85)) + fbm(x * 0.30 - 3, z * 0.30) * 0.52 * Math.exp(-rr * rr));

  // 4. Distant misty background island ridge behind volcano
  const bx = (x - 7.8) / 8.5;
  const bz = (z + 14.5) / 4.8;
  const br = Math.hypot(bx, bz);
  const backIsland = Math.max(0, 2.9 * Math.exp(-Math.pow(br, 1.9)) + fbm(x * 0.24, z * 0.24) * 0.45 * Math.exp(-br * br));

  const detail = fbm(x * 0.36, z * 0.36) * 0.22;
  const combined = Math.max(mainPeak, leftRidge, rightHeadland, backIsland);
  const h = combined > 0.08 ? combined + detail * Math.min(1, combined * 0.4) - 0.38 : -0.65;
  const ridgeMask = Math.max(0, Math.min(1, 0.5 + gullyHarmonic * 0.5));
  return { h, ridgeMask, craterMask };
}

/** Procedural smooth radial soft-puff CanvasTexture for volumetric 3D smoke & clouds. */
function makeSoftPuffTexture(): THREE.CanvasTexture {
  const c = document.createElement("canvas");
  c.width = 128;
  c.height = 128;
  const ctx = c.getContext("2d")!;
  const g = ctx.createRadialGradient(64, 64, 4, 64, 64, 62);
  g.addColorStop(0.0, "rgba(255,255,255,0.92)");
  g.addColorStop(0.35, "rgba(255,255,255,0.58)");
  g.addColorStop(0.72, "rgba(255,255,255,0.16)");
  g.addColorStop(1.0, "rgba(255,255,255,0.0)");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 128, 128);
  const tex = new THREE.CanvasTexture(c);
  tex.needsUpdate = true;
  return tex;
}

/** Painterly multi-band toon gradient DataTexture (soft cel bands harmonizing with 2D Chibi art). */
function makePainterlyToonRamp(): THREE.DataTexture {
  // 16-texel stepped-yet-soft painterly light curve (rich shadows, bold midtone, luminous highlight)
  const ramp = [58, 62, 68, 86, 108, 122, 128, 148, 174, 186, 192, 214, 232, 242, 250, 255];
  const data = new Uint8Array(ramp.length * 4);
  for (let i = 0; i < ramp.length; i++) {
    data[i * 4 + 0] = ramp[i];
    data[i * 4 + 1] = ramp[i];
    data[i * 4 + 2] = ramp[i];
    data[i * 4 + 3] = 255;
  }
  const tex = new THREE.DataTexture(data, ramp.length, 1, THREE.RGBAFormat);
  tex.magFilter = THREE.LinearFilter;
  tex.minFilter = THREE.LinearFilter;
  tex.needsUpdate = true;
  return tex;
}

type CloudSpec = {
  sprite: THREE.Sprite;
  baseX: number;
  baseY: number;
  baseZ: number;
  speed: number;
  scaleX: number;
  scaleY: number;
  phase: number;
};

type Engine = {
  renderer: THREE.WebGLRenderer;
  glCanvas: HTMLCanvasElement;
  scene: THREE.Scene;
  camera: THREE.PerspectiveCamera;
  fog: THREE.FogExp2;
  skyMat: THREE.ShaderMaterial;
  keyLight: THREE.DirectionalLight;
  rimLight: THREE.DirectionalLight;
  hemiLight: THREE.HemisphereLight;
  craterLight: THREE.PointLight;
  terrainGeo: THREE.BufferGeometry;
  terrainHeights: Float32Array;
  terrainRidges: Float32Array;
  terrainCraters: Float32Array;
  terrainTheme: TerrainEnv | null;
  oceanGeo: THREE.PlaneGeometry;
  oceanBasePos: Float32Array;
  oceanMat: THREE.MeshPhongMaterial;
  foamRing: THREE.Mesh;
  foamMat: THREE.MeshBasicMaterial;
  smokeSprites: THREE.Sprite[];
  smokeMat: THREE.SpriteMaterial;
  clouds: CloudSpec[];
  cloudMat: THREE.SpriteMaterial;
  particles: THREE.Points;
  particleBase: Float32Array;
  particleMat: THREE.PointsMaterial;
};

let singletonEngine: Engine | null = null;
let webglFailed = false;

function getEngine(): Engine | null {
  if (webglFailed) return null;
  if (singletonEngine) return singletonEngine;

  try {
    const glCanvas = document.createElement("canvas");
    glCanvas.width = GL_W;
    glCanvas.height = GL_H;

    const renderer = new THREE.WebGLRenderer({
      canvas: glCanvas,
      antialias: true,
      alpha: false,
      preserveDrawingBuffer: true,
      powerPreference: "default",
    });
    renderer.setSize(GL_W, GL_H, false);
    renderer.setPixelRatio(1);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;

    const scene = new THREE.Scene();
    const fog = new THREE.FogExp2("#b8dce6", 0.011);
    scene.fog = fog;

    const camera = new THREE.PerspectiveCamera(38, GL_W / GL_H, 0.2, 220);

    // 1. Atmospheric 3D Sky Dome Shader with volumetric horizon scatter & glowing sun/moon disc
    const skyMat = new THREE.ShaderMaterial({
      side: THREE.BackSide,
      depthWrite: false,
      fog: false,
      uniforms: {
        uTop: { value: new THREE.Color("#1f6fb2") },
        uMid: { value: new THREE.Color("#5bb2de") },
        uHorizon: { value: new THREE.Color("#e4f4f2") },
        uSunColor: { value: new THREE.Color("#fff4c2") },
        uSunDir: { value: new THREE.Vector3(0.35, 0.42, -0.85).normalize() },
        uSunSize: { value: 0.042 },
        uFlash: { value: 0.0 },
      },
      vertexShader: `
        varying vec3 vWorldDir;
        void main() {
          vec4 wp = modelMatrix * vec4(position, 1.0);
          vWorldDir = normalize(wp.xyz);
          gl_Position = projectionMatrix * viewMatrix * wp;
        }
      `,
      fragmentShader: `
        uniform vec3 uTop;
        uniform vec3 uMid;
        uniform vec3 uHorizon;
        uniform vec3 uSunColor;
        uniform vec3 uSunDir;
        uniform float uSunSize;
        uniform float uFlash;
        varying vec3 vWorldDir;
        void main() {
          vec3 d = normalize(vWorldDir);
          float h = clamp(d.y * 1.45 + 0.05, 0.0, 1.0);
          vec3 col = mix(uHorizon, uMid, smoothstep(0.0, 0.34, h));
          col = mix(col, uTop, smoothstep(0.28, 0.92, h));
          float sunDot = max(dot(d, normalize(uSunDir)), 0.0);
          // Warm Mie atmospheric halo + crisp glowing solar/lunar disc
          float halo = pow(sunDot, 14.0) * 0.42 + pow(sunDot, 120.0) * 0.55;
          float disc = smoothstep(1.0 - uSunSize * 0.06, 1.0 - uSunSize * 0.025, sunDot);
          col += uSunColor * (halo + disc * 1.15);
          col += vec3(0.75, 0.85, 1.0) * uFlash * 0.35;
          gl_FragColor = vec4(col, 1.0);
        }
      `,
    });
    const skyMesh = new THREE.Mesh(new THREE.SphereGeometry(130, 32, 20), skyMat);
    scene.add(skyMesh);

    // 2. Sculpted 3D Volcanic Mountain Terrain Mesh (Gunung Api Banda + Banda Besar + Pulau Neira)
    const segX = 128;
    const segZ = 96;
    const terrainGeo = new THREE.PlaneGeometry(46, 36, segX, segZ);
    terrainGeo.rotateX(-Math.PI / 2);
    terrainGeo.translate(0, 0, -5.5);

    const tPos = terrainGeo.attributes.position as THREE.BufferAttribute;
    const count = tPos.count;
    const terrainHeights = new Float32Array(count);
    const terrainRidges = new Float32Array(count);
    const terrainCraters = new Float32Array(count);
    const colors = new Float32Array(count * 3);

    for (let i = 0; i < count; i++) {
      const x = tPos.getX(i);
      const z = tPos.getZ(i);
      const { h, ridgeMask, craterMask } = terrainHeight(x, z);
      tPos.setY(i, h);
      terrainHeights[i] = h;
      terrainRidges[i] = ridgeMask;
      terrainCraters[i] = craterMask;
    }
    terrainGeo.setAttribute("color", new THREE.BufferAttribute(colors, 3));
    terrainGeo.computeVertexNormals();

    const toonRamp = makePainterlyToonRamp();
    const terrainMat = new THREE.MeshToonMaterial({
      vertexColors: true,
      gradientMap: toonRamp,
    });
    const terrainMesh = new THREE.Mesh(terrainGeo, terrainMat);
    scene.add(terrainMesh);

    // 3. Real-Time Animated 3D Banda Sea Ocean Mesh
    const oceanGeo = new THREE.PlaneGeometry(110, 80, 76, 54);
    oceanGeo.rotateX(-Math.PI / 2);
    oceanGeo.translate(0, 0.0, 2.0);
    const oPos = oceanGeo.attributes.position as THREE.BufferAttribute;
    const oceanBasePos = new Float32Array(oPos.array.length);
    oceanBasePos.set(oPos.array as Float32Array);

    const oceanMat = new THREE.MeshPhongMaterial({
      color: new THREE.Color("#1c6e8c"),
      emissive: new THREE.Color("#072230"),
      specular: new THREE.Color("#fff4cc"),
      shininess: 112,
      flatShading: false,
      transparent: true,
      opacity: 0.94,
    });
    const oceanMesh = new THREE.Mesh(oceanGeo, oceanMat);
    scene.add(oceanMesh);

    // Subtle foaming coastal surf ring hugging Gunung Api's volcanic base (r ~ 6.75..7.35)
    const foamGeo = new THREE.RingGeometry(6.65, 7.35, 64);
    foamGeo.rotateX(-Math.PI / 2);
    const foamMat = new THREE.MeshBasicMaterial({
      color: "#eaf8fa",
      transparent: true,
      opacity: 0.55,
      depthWrite: false,
    });
    const foamRing = new THREE.Mesh(foamGeo, foamMat);
    foamRing.position.set(0, 0.08, -4.0);
    scene.add(foamRing);

    // 4. Lighting Rig (Key Sun/Moon + Dramatic Rim Backlight + Hemisphere Bounce + Volcanic Caldera Glow)
    const keyLight = new THREE.DirectionalLight("#fff1cf", 2.2);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight("#a6e6ff", 0.9);
    scene.add(rimLight);

    const hemiLight = new THREE.HemisphereLight("#8fd4ff", "#1e4b3c", 1.05);
    scene.add(hemiLight);

    const craterLight = new THREE.PointLight("#ff6622", 0.0, 14, 1.5);
    craterLight.position.set(0, 7.9, -4.0);
    scene.add(craterLight);

    // 5. Volumetric 3D Rising Volcanic Steam / Smoke Plume (28 layered puffs)
    const puffTex = makeSoftPuffTexture();
    const smokeMat = new THREE.SpriteMaterial({
      map: puffTex,
      color: "#eef5f7",
      transparent: true,
      opacity: 0.45,
      depthWrite: false,
    });
    const smokeSprites: THREE.Sprite[] = [];
    for (let i = 0; i < 28; i++) {
      const sp = new THREE.Sprite(smokeMat.clone());
      scene.add(sp);
      smokeSprites.push(sp);
    }

    // 6. Multi-Depth 3D Cloud Banks (10 behind summit + 10 mist wisps drifting IN FRONT of mountain slopes!)
    const cloudMat = new THREE.SpriteMaterial({
      map: puffTex,
      color: "#fffef8",
      transparent: true,
      opacity: 0.72,
      depthWrite: false,
    });
    const clouds: CloudSpec[] = [];
    for (let i = 0; i < 20; i++) {
      const isFront = i >= 10;
      const sp = new THREE.Sprite(cloudMat.clone());
      const baseX = ((i * 7.3) % 34) - 17;
      const baseY = isFront ? 2.3 + (i % 5) * 0.92 : 7.8 + (i % 5) * 1.45;
      const baseZ = isFront ? 1.5 + (i % 4) * 2.2 : -18.0 - (i % 4) * 3.8;
      const scaleX = isFront ? 7.5 + (i % 3) * 2.4 : 13.0 + (i % 4) * 3.2;
      const scaleY = isFront ? 2.1 + (i % 3) * 0.5 : 3.8 + (i % 3) * 0.9;
      scene.add(sp);
      clouds.push({
        sprite: sp,
        baseX,
        baseY,
        baseZ,
        speed: isFront ? 0.55 + (i % 3) * 0.18 : 0.28 + (i % 3) * 0.1,
        scaleX,
        scaleY,
        phase: i * 1.37,
      });
    }

    // 7. 3D Atmospheric Floating Particles (sun motes / volcanic embers / mountain mist)
    const pCount = 85;
    const particleBase = new Float32Array(pCount * 3);
    const pPos = new Float32Array(pCount * 3);
    for (let i = 0; i < pCount; i++) {
      const px = (hash2(i, 1) - 0.5) * 26;
      const py = 0.6 + hash2(i, 2) * 10.5;
      const pz = -2.0 + hash2(i, 3) * 21.0;
      particleBase[i * 3 + 0] = px;
      particleBase[i * 3 + 1] = py;
      particleBase[i * 3 + 2] = pz;
    }
    pPos.set(particleBase);
    const pGeo = new THREE.BufferGeometry();
    pGeo.setAttribute("position", new THREE.BufferAttribute(pPos, 3));
    const particleMat = new THREE.PointsMaterial({
      map: puffTex,
      color: "#fff2b2",
      size: 0.42,
      transparent: true,
      opacity: 0.65,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    const particles = new THREE.Points(pGeo, particleMat);
    scene.add(particles);

    singletonEngine = {
      renderer,
      glCanvas,
      scene,
      camera,
      fog,
      skyMat,
      keyLight,
      rimLight,
      hemiLight,
      craterLight,
      terrainGeo,
      terrainHeights,
      terrainRidges,
      terrainCraters,
      terrainTheme: null,
      oceanGeo,
      oceanBasePos,
      oceanMat,
      foamRing,
      foamMat,
      smokeSprites,
      smokeMat,
      clouds,
      cloudMat,
      particles,
      particleBase,
      particleMat,
    };
    return singletonEngine;
  } catch (err) {
    console.warn("ThreeTerrainBg WebGL init failed; falling back to 2.5D SVG.", err);
    webglFailed = true;
    return null;
  }
}

function applyTerrainColors(eng: Engine, env: TerrainEnv, th: ThemeConfig) {
  if (eng.terrainTheme === env) return;
  const colAttr = eng.terrainGeo.attributes.color as THREE.BufferAttribute;
  const n = eng.terrainHeights.length;
  const [sr, sg, sb] = th.shoreCol;
  const [flr, flg, flb] = th.forestLow;
  const [fhr, fhg, fhb] = th.forestHigh;
  const [rr, rg, rb] = th.rockCol;
  const [smr, smg, smb] = th.summitCol;

  for (let i = 0; i < n; i++) {
    const h = eng.terrainHeights[i];
    const ridge = eng.terrainRidges[i];
    const crater = eng.terrainCraters[i];
    let r = flr;
    let g = flg;
    let b = flb;

    if (h < 0.35) {
      const k = Math.max(0, Math.min(1, (h + 0.25) / 0.6));
      r = sr * (1 - k * 0.25) + flr * k * 0.25;
      g = sg * (1 - k * 0.25) + flg * k * 0.25;
      b = sb * (1 - k * 0.25) + flb * k * 0.25;
    } else if (h < 3.6) {
      const k = (h - 0.35) / 3.25;
      const mixRidge = 0.25 + ridge * 0.75;
      r = (flr + (fhr - flr) * k) * (0.78 + mixRidge * 0.32);
      g = (flg + (fhg - flg) * k) * (0.78 + mixRidge * 0.32);
      b = (flb + (fhb - flb) * k) * (0.82 + mixRidge * 0.22);
    } else if (h < 5.6) {
      const k = (h - 3.6) / 2.0;
      const fr = fhr * (0.85 + ridge * 0.2);
      const fg = fhg * (0.85 + ridge * 0.2);
      const fb = fhb * (0.85 + ridge * 0.2);
      r = fr * (1 - k) + rr * k;
      g = fg * (1 - k) + rg * k;
      b = fb * (1 - k) + rb * k;
    } else {
      const k = Math.max(0, Math.min(1, (h - 5.6) / 2.2));
      r = rr * (1 - k) + smr * k;
      g = rg * (1 - k) + smg * k;
      b = rb * (1 - k) + smb * k;
    }

    // Subtle warm ember/ash tint inside volcanic caldera on dark/battle scenes
    if (crater > 0.25 && th.craterGlowIntensity > 0.5) {
      const glow = (crater - 0.25) * 0.55;
      r = Math.min(1, r + glow * 0.65);
      g = Math.min(1, g + glow * 0.22);
      b = Math.max(0, b - glow * 0.05);
    }
    colAttr.setXYZ(i, r, g, b);
  }
  colAttr.needsUpdate = true;
  eng.terrainTheme = env;
}

function renderTerrainFrame(eng: Engine, env: TerrainEnv, t: number) {
  const th = THEMES[env];
  applyTerrainColors(eng, env, th);

  // Subtle atmospheric lightning pulse on stormy Banda nights
  const flash = th.lightning
    ? Math.max(0, Math.sin(t * 1.9) * Math.sin(t * 7.3) - 0.86) * 5.5
    : 0;

  // 1. Update Sky & Fog
  eng.renderer.toneMappingExposure = th.exposure;
  eng.fog.color.set(th.fogColor);
  eng.fog.density = th.fogDensity;
  eng.skyMat.uniforms.uTop.value.set(th.skyTop);
  eng.skyMat.uniforms.uMid.value.set(th.skyMid);
  eng.skyMat.uniforms.uHorizon.value.set(th.skyHorizon);
  eng.skyMat.uniforms.uSunColor.value.set(th.sunColor);
  eng.skyMat.uniforms.uSunDir.value.set(th.sunPos[0], th.sunPos[1], th.sunPos[2]).normalize();
  eng.skyMat.uniforms.uSunSize.value = th.sunSize;
  eng.skyMat.uniforms.uFlash.value = flash;

  // 2. Update Lighting Rig
  eng.keyLight.color.set(th.keyColor);
  eng.keyLight.intensity = th.keyIntensity + flash * 0.9;
  eng.keyLight.position.set(...th.keyPos);

  eng.rimLight.color.set(th.rimColor);
  eng.rimLight.intensity = th.rimIntensity + flash * 0.7;
  eng.rimLight.position.set(...th.rimPos);

  eng.hemiLight.color.set(th.hemiSky);
  eng.hemiLight.groundColor.set(th.hemiGround);
  eng.hemiLight.intensity = th.hemiIntensity;

  eng.craterLight.color.set(th.craterGlowColor);
  eng.craterLight.intensity = th.craterGlowIntensity * (0.85 + 0.15 * Math.sin(t * 4.5));

  // 3. Deterministic Real-Time 3D Ocean Swells
  eng.oceanMat.color.set(th.oceanShallow);
  eng.oceanMat.emissive.set(th.oceanDeep);
  eng.oceanMat.specular.set(th.oceanSpec);
  const oPos = eng.oceanGeo.attributes.position as THREE.BufferAttribute;
  const base = eng.oceanBasePos;
  const amp = th.waveAmp;
  for (let i = 0; i < oPos.count; i++) {
    const bx = base[i * 3 + 0];
    const bz = base[i * 3 + 2];
    const w =
      Math.sin(bx * 0.34 + t * 1.65) * 0.45 +
      Math.cos(bz * 0.48 - t * 1.35) * 0.35 +
      Math.sin((bx + bz) * 0.24 + t * 1.1) * 0.20;
    oPos.setY(i, w * amp);
  }
  oPos.needsUpdate = true;
  eng.oceanGeo.computeVertexNormals();

  // Gentle surf foam pulse hugging Gunung Api shoreline
  const foamPulse = 1.0 + Math.sin(t * 2.1) * 0.032;
  eng.foamRing.scale.set(foamPulse, foamPulse, 1);
  eng.foamMat.opacity = th.foamOpacity * (0.82 + 0.18 * Math.sin(t * 2.1));

  // 4. Rising 3D Volumetric Caldera Steam / Ash Plume
  const smokeCol = new THREE.Color(th.smokeColor);
  const nSmoke = eng.smokeSprites.length;
  for (let i = 0; i < nSmoke; i++) {
    const sp = eng.smokeSprites[i];
    const phase = ((i / nSmoke) + t * 0.075) % 1.0;
    const rise = phase * 5.8;
    const driftX = Math.pow(phase, 1.35) * 4.4 + Math.sin(phase * 6.0 + i) * 0.42;
    const driftZ = -4.0 - phase * 1.6 + Math.cos(phase * 5.0 + i) * 0.35;
    sp.position.set(driftX, 6.7 + rise, driftZ);
    const sz = 1.65 + phase * 4.9;
    sp.scale.set(sz * 1.25, sz * 0.92, 1);
    const fade = Math.sin(Math.min(1, phase * 3.8) * (Math.PI / 2)) * Math.pow(1 - phase, 1.25);
    const m = sp.material as THREE.SpriteMaterial;
    m.color.copy(smokeCol);
    m.opacity = th.smokeOpacity * fade;
  }

  // 5. Multi-Depth 3D Parallax Cloud Banks (Behind & In Front of Gunung Api)
  const cloudCol = new THREE.Color(th.cloudColor);
  for (let i = 0; i < eng.clouds.length; i++) {
    const cl = eng.clouds[i];
    let x = cl.baseX + t * cl.speed;
    x = ((((x + 22) % 44) + 44) % 44) - 22;
    const y = cl.baseY + Math.sin(t * 0.45 + cl.phase) * 0.18;
    cl.sprite.position.set(x, y, cl.baseZ);
    cl.sprite.scale.set(cl.scaleX, cl.scaleY, 1);
    const m = cl.sprite.material as THREE.SpriteMaterial;
    m.color.copy(cloudCol);
    const isFront = i >= 10;
    m.opacity = th.cloudOpacity * (isFront ? 0.42 : 0.92);
  }

  // 6. Floating 3D Atmospheric Particles (Sun motes / volcanic embers)
  const pPos = eng.particles.geometry.attributes.position as THREE.BufferAttribute;
  const pBase = eng.particleBase;
  const pCount = pPos.count;
  const upward = env === "battlefield" || env === "dark_banda" ? 0.85 : 0.24;
  for (let i = 0; i < pCount; i++) {
    const bx = pBase[i * 3 + 0];
    const by = pBase[i * 3 + 1];
    const bz = pBase[i * 3 + 2];
    const px = bx + Math.sin(t * 0.65 + i * 0.7) * 0.9 + t * 0.22;
    const py = ((by + t * upward) % 11.2) + 0.4;
    pPos.setXYZ(i, px, py, bz);
  }
  pPos.needsUpdate = true;
  eng.particleMat.color.set(th.particleColor);
  eng.particleMat.opacity = th.particleOpacity;

  // 7. Smooth Cinematic 3D Camera Parallax Choreography (Dolly + Gentle Horizontal Arc)
  const ct = Math.min(t, 8.0);
  eng.camera.position.set(
    th.camStart[0] + th.camVel[0] * ct,
    th.camStart[1] + th.camVel[1] * ct + Math.sin(ct * 0.55) * 0.08,
    th.camStart[2] + th.camVel[2] * ct
  );
  eng.camera.lookAt(
    th.lookAt[0] + th.lookVel[0] * ct,
    th.lookAt[1] + th.lookVel[1] * ct,
    th.lookAt[2] + th.lookVel[2] * ct
  );

  eng.renderer.render(eng.scene, eng.camera);
}

/** Deterministic Three.js 3D Mountain & Ocean canvas layered seamlessly under 2.5D parallax diorama art. */
export const ThreeTerrainBg: React.FC<{ env: TerrainEnv; t: number }> = ({ env, t }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useLayoutEffect(() => {
    const eng = getEngine();
    const dst = canvasRef.current;
    if (!eng || !dst) return;
    renderTerrainFrame(eng, env, t);
    const ctx = dst.getContext("2d");
    if (ctx) {
      ctx.drawImage(eng.glCanvas, 0, 0, GL_W, GL_H);
    }
  }, [env, t]);

  return (
    <canvas
      ref={canvasRef}
      width={GL_W}
      height={GL_H}
      style={{
        position: "absolute",
        top: 0,
        left: 0,
        width: GL_W,
        height: GL_H,
        display: "block",
        pointerEvents: "none",
      }}
    />
  );
};
