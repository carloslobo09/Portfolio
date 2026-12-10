import {
  AdditiveBlending,
  BufferAttribute,
  BufferGeometry,
  PerspectiveCamera,
  Points,
  Scene,
  ShaderMaterial,
  Vector2,
  WebGLRenderer,
} from "three";

/*
 * Un solo sistema de particulas para toda la pagina, en tres familias:
 *   reticula  puntos fijos en una grilla, con un pulso que la recorre
 *   polvo     puntos que flotan y nunca toman forma
 *   enjambre  puntos que flotan y, segun el scroll, arman una figura:
 *               atomo     nucleo y tres orbitas sobre data-particles="atom"
 *               infinito  lemniscata sobre data-particles="infinity"
 * El cursor abre una burbuja y cada clic o toque lanza una onda.
 * Las unidades del mundo son pixeles CSS en el plano z = 0.
 */

const FIELD_OF_VIEW = 32;
const LATTICE = 0;
const SWARM = 1;
const DUST = 2;

const vertexShader = /* glsl */ `
uniform float uTime;
uniform float uDpr;
uniform float uScroll;
uniform float uGrid;
uniform vec2 uViewport;
uniform vec2 uPointer;
uniform float uPointerPower;
uniform vec2 uWave;
uniform float uWaveAge;
uniform float uAtomWeight;
uniform vec2 uAtomOrigin;
uniform float uAtomRadius;
uniform float uInfinityWeight;
uniform vec2 uInfinityOrigin;
uniform float uInfinitySize;

attribute vec4 aSeed;
attribute float aKind;

varying float vAlpha;
varying float vSize;
varying vec3 vColor;

const float TAU = 6.28318530718;

float stagger(float weight, float seed) {
  return smoothstep(seed * 0.5, seed * 0.5 + 0.5, weight);
}

void main() {
  vec3 p;
  vec3 color;
  float alpha;
  float size;
  float pull = 1.0;

  if (aKind < 0.5) {
    // Reticula: grilla fija con paralaje y un pulso diagonal.
    vec2 cell = position.xy * uGrid;
    cell.y += mod(uScroll * 0.3, uGrid);
    float pulse = pow(0.5 + 0.5 * sin(cell.x * 0.0042 + cell.y * 0.0061 - uTime * 0.55), 10.0);
    p = vec3(cell, 0.0);
    color = mix(vec3(0.22, 0.42, 1.0), vec3(0.72, 0.86, 1.0), pulse);
    alpha = 0.3 + 0.6 * pulse;
    size = 1.7 + 1.5 * pulse;
    pull = 0.55;
  } else {
    float depth = position.z;
    float closeness = depth * 0.5 + 0.5;
    float swarm = 1.0 - step(1.5, aKind);

    // Campo: deriva lenta hacia arriba con paralaje al hacer scroll.
    float drift = uTime * (0.006 + aSeed.x * 0.012);
    float fieldY = fract(position.y + 0.5 + drift + uScroll * 0.00022 * (0.35 + 0.65 * closeness)) - 0.5;
    float fieldX = position.x + 0.014 * sin(uTime * 0.22 + aSeed.z * TAU + fieldY * 5.0);
    vec3 field = vec3(fieldX * uViewport.x * 1.2, fieldY * uViewport.y * 1.2, depth * 260.0);

    // Atomo: nucleo esferico y tres orbitas inclinadas que giran.
    vec3 atom;
    float electron = 0.0;
    if (aSeed.w < 0.14) {
      float u = aSeed.x * 2.0 - 1.0;
      float theta = aSeed.y * TAU + uTime * 0.4;
      float radius = uAtomRadius * 0.13 * sqrt(aSeed.z);
      float ring = sqrt(1.0 - u * u);
      atom = vec3(ring * cos(theta), u, ring * sin(theta)) * radius;
    } else {
      float orbit = floor((aSeed.w - 0.14) / 0.86 * 3.0);
      float direction = mod(orbit, 2.0) < 0.5 ? 1.0 : -1.0;
      float angle = aSeed.x * TAU + uTime * (0.35 + orbit * 0.12) * direction;
      float thickness = (aSeed.y - 0.5) * aSeed.z * uAtomRadius * 0.05;
      vec2 ellipse = vec2(cos(angle) * (uAtomRadius + thickness), sin(angle) * (uAtomRadius * 0.36 + thickness));
      float tilt = orbit * (TAU / 6.0) + 0.3;
      atom = vec3(
        ellipse.x * cos(tilt) - ellipse.y * sin(tilt),
        ellipse.x * sin(tilt) + ellipse.y * cos(tilt),
        sin(angle) * uAtomRadius * 0.25
      );
      electron = step(aSeed.x, 0.012);
    }
    atom.xy += uAtomOrigin;

    // Infinito: lemniscata con particulas que la recorren.
    float along = aSeed.x * TAU + uTime * 0.22;
    float denominator = 1.0 + sin(along) * sin(along);
    vec2 curve = vec2(cos(along), sin(along) * cos(along)) / denominator;
    float spread = aSeed.z * aSeed.z * uInfinitySize * 0.09;
    vec3 infinity = vec3(
      curve.x * uInfinitySize + (aSeed.y - 0.5) * spread,
      curve.y * uInfinitySize * 1.15 + (aSeed.w - 0.5) * spread,
      sin(along) * 60.0
    );
    infinity.xy += uInfinityOrigin;

    float atomAmount = stagger(uAtomWeight, aSeed.z) * swarm;
    float infinityAmount = stagger(uInfinityWeight, aSeed.w) * swarm;
    float total = max(1.0, atomAmount + infinityAmount);
    atomAmount /= total;
    infinityAmount /= total;
    float structured = atomAmount + infinityAmount;

    p = field * (1.0 - structured) + atom * atomAmount + infinity * infinityAmount;

    // Turbulencia solo mientras la particula viaja de una forma a otra.
    float transit = atomAmount * (1.0 - atomAmount) + infinityAmount * (1.0 - infinityAmount);
    p.xy += transit * 240.0 * vec2(sin(aSeed.x * 50.0 + uTime * 0.9), cos(aSeed.y * 50.0 + uTime * 0.8));
    p.z += transit * 280.0 * sin(aSeed.z * 30.0);

    size = mix(1.1, 2.5, aSeed.z * aSeed.z);
    size *= mix(1.0 + depth * 0.5, 1.12, structured);
    size *= 1.0 + 2.6 * electron * atomAmount;

    vec3 deep = vec3(0.16, 0.36, 1.0);
    vec3 ice = vec3(0.86, 0.92, 1.0);
    vec3 cyan = vec3(0.33, 0.85, 1.0);
    color = mix(deep, ice, aSeed.x * aSeed.x);
    color = mix(color, mix(cyan, ice, aSeed.y * 0.5 + electron * 0.5), atomAmount);
    color = mix(color, mix(deep, cyan, aSeed.z), infinityAmount);

    float bokeh = step(0.975, aSeed.w) * (1.0 - structured);
    size *= 1.0 + 3.2 * bokeh;

    float twinkle = 0.6 + 0.4 * sin(uTime * (0.6 + aSeed.y) + aSeed.x * TAU);
    float fieldAlpha = (0.16 + 0.36 * closeness) * twinkle * (1.0 - 0.6 * bokeh) * mix(1.0, 0.5, swarm);
    float formedAlpha = 0.66 + electron * atomAmount * 0.4;
    alpha = mix(fieldAlpha, formedAlpha, structured);
  }

  // El cursor abre una burbuja con un leve remolino.
  vec2 away = p.xy - uPointer;
  float reach = length(away) + 0.001;
  float bubble = uPointerPower * exp(-(reach * reach) / (2.0 * 95.0 * 95.0));
  p.xy += (away / reach) * bubble * pull * (60.0 + 70.0 * aSeed.w);
  p.xy += vec2(-away.y, away.x) / reach * bubble * pull * 26.0;
  alpha += bubble * (1.0 - pull) * 0.9;

  // Un clic o un toque lanza una onda que empuja todo a su paso.
  vec2 fromWave = p.xy - uWave;
  float waveReach = length(fromWave) + 0.001;
  float ring = exp(-pow((waveReach - uWaveAge * 880.0) / 64.0, 2.0)) * max(0.0, 1.0 - uWaveAge / 1.5);
  p.xy += (fromWave / waveReach) * ring * 44.0;
  alpha += ring * 0.3;

  gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
  gl_PointSize = max(1.0, size * uDpr);
  vSize = gl_PointSize;
  vColor = color;
  vAlpha = alpha;
}
`;

const fragmentShader = /* glsl */ `
varying float vAlpha;
varying float vSize;
varying vec3 vColor;

// Los puntos chicos son discos nitidos; los grandes se difuminan.
void main() {
  float reach = length(gl_PointCoord - 0.5);
  float disc = clamp((0.5 - reach) * vSize + 0.5, 0.0, 1.0);
  float glow = smoothstep(0.5, 0.06, reach);
  float shape = mix(disc, glow, smoothstep(2.5, 6.0, vSize));
  gl_FragColor = vec4(vColor, shape * vAlpha);
}
`;

type Anchor = {
  x: number;
  y: number;
  width: number;
  height: number;
};

function smooth(value: number) {
  const t = Math.min(1, Math.max(0, value));
  return t * t * (3 - 2 * t);
}

function measure(element: HTMLElement | null): Anchor | null {
  if (!element) return null;
  const box = element.getBoundingClientRect();
  if (box.width === 0 || box.height === 0) return null;
  return {
    x: box.left + window.scrollX + box.width / 2,
    y: box.top + window.scrollY + box.height / 2,
    width: box.width,
    height: box.height,
  };
}

export type ParticleHandle = {
  stop: () => void;
};

export function startParticles(
  host: HTMLElement,
  onLost: () => void,
): ParticleHandle {
  const canvas = document.createElement("canvas");
  canvas.style.cssText = "display:block;width:100%;height:100%";

  const renderer = new WebGLRenderer({
    canvas,
    alpha: true,
    antialias: false,
    powerPreference: "high-performance",
  });
  renderer.setClearColor(0x000000, 0);

  let width = window.innerWidth;
  let height = window.innerHeight;
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const coarse = window.matchMedia("(pointer: coarse)").matches;
  const area = width * height;
  const swarm = Math.round(
    coarse ? 11000 : Math.min(26000, Math.max(12000, area / 50)),
  );
  const dust = Math.round(
    coarse ? 2500 : Math.min(9000, Math.max(3500, area / 170)),
  );

  // La reticula se reserva para la pantalla completa: asi sigue cubriendo la
  // ventana si el visitante la agranda.
  const spacing = coarse ? 28 : 34;
  const columns =
    Math.ceil((Math.max(window.screen.width, width) * 1.1) / spacing) + 2;
  const rows =
    Math.ceil((Math.max(window.screen.height, height) * 1.1) / spacing) + 2;
  const lattice = Math.min(columns * rows, 14000);
  const count = lattice + swarm + dust;

  const positions = new Float32Array(count * 3);
  const seeds = new Float32Array(count * 4);
  const kinds = new Float32Array(count);

  for (let i = 0; i < count; i += 1) {
    seeds[i * 4] = Math.random();
    seeds[i * 4 + 1] = Math.random();
    seeds[i * 4 + 2] = Math.random();
    seeds[i * 4 + 3] = Math.random();

    if (i < lattice) {
      kinds[i] = LATTICE;
      positions[i * 3] = (i % columns) - (columns - 1) / 2;
      positions[i * 3 + 1] = Math.floor(i / columns) - (rows - 1) / 2;
      continue;
    }
    kinds[i] = i < lattice + swarm ? SWARM : DUST;
    positions[i * 3] = Math.random() - 0.5;
    positions[i * 3 + 1] = Math.random() - 0.5;
    positions[i * 3 + 2] = Math.random() * 2 - 1;
  }

  const atomElement = document.querySelector<HTMLElement>(
    '[data-particles="atom"]',
  );
  const infinityElement = document.querySelector<HTMLElement>(
    '[data-particles="infinity"]',
  );

  const geometry = new BufferGeometry();
  geometry.setAttribute("position", new BufferAttribute(positions, 3));
  geometry.setAttribute("aSeed", new BufferAttribute(seeds, 4));
  geometry.setAttribute("aKind", new BufferAttribute(kinds, 1));

  const uniforms = {
    uTime: { value: 0 },
    uDpr: { value: dpr },
    uScroll: { value: 0 },
    uGrid: { value: spacing },
    uViewport: { value: new Vector2(width, height) },
    uPointer: { value: new Vector2(0, 0) },
    uPointerPower: { value: 0 },
    uWave: { value: new Vector2(0, 0) },
    uWaveAge: { value: 99 },
    uAtomWeight: { value: 0 },
    uAtomOrigin: { value: new Vector2(0, 0) },
    uAtomRadius: { value: 200 },
    uInfinityWeight: { value: 0 },
    uInfinityOrigin: { value: new Vector2(0, 0) },
    uInfinitySize: { value: 300 },
  };

  const material = new ShaderMaterial({
    uniforms,
    vertexShader,
    fragmentShader,
    transparent: true,
    depthTest: false,
    depthWrite: false,
    blending: AdditiveBlending,
  });

  const points = new Points(geometry, material);
  points.frustumCulled = false;
  const scene = new Scene();
  scene.add(points);

  const camera = new PerspectiveCamera(FIELD_OF_VIEW, width / height, 10, 6000);

  function dispose() {
    geometry.dispose();
    material.dispose();
    renderer.dispose();
    canvas.remove();
  }

  let shaderFailed = false;
  renderer.debug.onShaderError = () => {
    shaderFailed = true;
  };

  let anchors: Record<"atom" | "infinity", Anchor | null> = {
    atom: null,
    infinity: null,
  };

  function layout() {
    width = window.innerWidth;
    height = window.innerHeight;
    renderer.setPixelRatio(dpr);
    renderer.setSize(width, height, false);
    camera.aspect = width / height;
    camera.position.set(
      0,
      0,
      height / 2 / Math.tan((FIELD_OF_VIEW * Math.PI) / 360),
    );
    camera.updateProjectionMatrix();
    uniforms.uViewport.value.set(width, height);
    anchors = {
      atom: measure(atomElement),
      infinity: measure(infinityElement),
    };
    if (anchors.atom) {
      uniforms.uAtomRadius.value =
        Math.min(anchors.atom.width, anchors.atom.height) * 0.46;
    }
    if (anchors.infinity) {
      uniforms.uInfinitySize.value = Math.min(
        anchors.infinity.width * 0.48,
        anchors.infinity.height * 1.15,
      );
    }
  }

  // Peso de una forma segun cuan cerca esta su ancla del centro de la pantalla.
  function place(
    anchor: Anchor | null,
    origin: Vector2,
    scrollY: number,
  ): number {
    if (!anchor) return 0;
    const onScreen = anchor.y - scrollY;
    origin.set(anchor.x - width / 2, height / 2 - onScreen);
    const gap = Math.abs(onScreen - height / 2);
    const full = anchor.height * 0.25 + height * 0.14;
    return smooth(1 - (gap - full) / (height * 0.5));
  }

  const pointer = { x: width / 2, y: height / 2 };
  const target = { x: width / 2, y: height / 2 };
  let pointerActive = false;
  let power = 0;

  function handlePointerMove(event: PointerEvent) {
    if (event.pointerType !== "mouse") return;
    target.x = event.clientX;
    target.y = event.clientY;
    pointerActive = true;
  }

  function handlePointerLeave() {
    pointerActive = false;
  }

  let waveStart = -1;

  function handlePointerDown(event: PointerEvent) {
    uniforms.uWave.value.set(
      event.clientX - width / 2,
      height / 2 - event.clientY,
    );
    waveStart = performance.now();
  }

  let frameId = 0;
  let layoutQueued = false;
  let stopped = false;
  const started = performance.now();

  function frame(now: number) {
    frameId = requestAnimationFrame(frame);
    const time = (now - started) / 1000;
    const scrollY = window.scrollY;

    pointer.x += (target.x - pointer.x) * 0.18;
    pointer.y += (target.y - pointer.y) * 0.18;
    power += ((pointerActive ? 1 : 0) - power) * 0.08;

    uniforms.uTime.value = time;
    uniforms.uScroll.value = scrollY;
    uniforms.uPointer.value.set(pointer.x - width / 2, height / 2 - pointer.y);
    uniforms.uPointerPower.value = power;
    uniforms.uWaveAge.value = waveStart < 0 ? 99 : (now - waveStart) / 1000;

    uniforms.uAtomWeight.value = place(
      anchors.atom,
      uniforms.uAtomOrigin.value,
      scrollY,
    );
    uniforms.uInfinityWeight.value = place(
      anchors.infinity,
      uniforms.uInfinityOrigin.value,
      scrollY,
    );

    renderer.render(scene, camera);
  }

  function handleVisibility() {
    cancelAnimationFrame(frameId);
    if (!document.hidden && !stopped) frameId = requestAnimationFrame(frame);
  }

  function stop() {
    if (stopped) return;
    stopped = true;
    cancelAnimationFrame(frameId);
    observer.disconnect();
    window.removeEventListener("resize", layout);
    window.removeEventListener("pointermove", handlePointerMove);
    window.removeEventListener("pointerdown", handlePointerDown);
    document.documentElement.removeEventListener(
      "pointerleave",
      handlePointerLeave,
    );
    document.removeEventListener("visibilitychange", handleVisibility);
    canvas.removeEventListener("webglcontextlost", handleLost);
    dispose();
  }

  function handleLost() {
    stop();
    onLost();
  }

  // El alto de la pagina cambia cuando cargan imagenes o fuentes: las anclas
  // se vuelven a medir.
  const observer = new ResizeObserver(() => {
    if (layoutQueued) return;
    layoutQueued = true;
    requestAnimationFrame(() => {
      layoutQueued = false;
      if (!stopped) layout();
    });
  });

  layout();
  renderer.compile(scene, camera);
  if (shaderFailed) {
    dispose();
    throw new Error("particle shader failed to compile");
  }

  host.append(canvas);
  observer.observe(document.body);
  window.addEventListener("resize", layout);
  window.addEventListener("pointermove", handlePointerMove, { passive: true });
  window.addEventListener("pointerdown", handlePointerDown, { passive: true });
  document.documentElement.addEventListener("pointerleave", handlePointerLeave);
  document.addEventListener("visibilitychange", handleVisibility);
  canvas.addEventListener("webglcontextlost", handleLost);
  frameId = requestAnimationFrame(frame);

  return { stop };
}
