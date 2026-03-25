/**
 * GEOVOX Wave Background — vanilla JS adaptation of WaveBackground React component
 * Uses OGL for WebGL rendering with custom GEOVOX gold/dark palette
 * Original: wave-background.tsx (React + OGL)
 */

const WAVE_VERTEX = `
attribute vec2 position;
void main() {
  gl_Position = vec4(position, 0.0, 1.0);
}
`;

const WAVE_FRAGMENT = `
#ifdef GL_ES
precision mediump float;
#endif

uniform vec2 uResolution;
uniform float uTime;

#define PI 3.14159265359

// GEOVOX dark gold palette
vec3 geovoxPalette(float t) {
  vec3 dark = vec3(0.03, 0.03, 0.045);      // near-black with blue tint
  vec3 warmDark = vec3(0.05, 0.04, 0.03);    // warm dark
  vec3 gold = vec3(0.78, 0.63, 0.25);        // #c9a240 gold
  vec3 dimGold = vec3(0.15, 0.12, 0.05);     // dim gold glow

  float wave = 0.5 + 0.5 * cos(6.2831 * t);
  vec3 base = mix(dark, warmDark, wave * 0.4);
  vec3 accent = mix(dimGold, gold, pow(wave, 6.0) * 0.15);

  return base + accent * 0.3;
}

// Flowing wave function
float wave(vec2 uv, float speed, float offset) {
  return sin(uv.x * 3.0 + uTime * speed + offset) * 0.3 +
         cos(uv.y * 2.0 - uTime * speed * 0.5 + offset) * 0.2;
}

void main() {
  vec2 uv = gl_FragCoord.xy / uResolution.xy;
  uv = uv * 2.0 - 1.0;
  uv.x *= uResolution.x / uResolution.y;

  float w1 = wave(uv, 0.8, 0.0);
  float w2 = wave(uv, 0.5, 2.0);
  float w3 = wave(uv, 1.0, 4.0);
  float pattern = (w1 + w2 + w3) * 0.5;

  vec3 col = geovoxPalette(pattern + uTime * 0.03);

  // Subtle vignette
  vec2 vuv = gl_FragCoord.xy / uResolution.xy;
  float vig = 1.0 - dot(vuv - 0.5, vuv - 0.5) * 1.2;
  col *= smoothstep(0.0, 1.0, vig);

  gl_FragColor = vec4(col, 1.0);
}
`;

/**
 * Initialize wave background on a canvas element
 * @param {HTMLCanvasElement} canvas
 * @param {object} opts - { resolutionScale: number }
 * @returns {function} cleanup function
 */
function initWaveBackground(canvas, opts) {
  const lib = window.ogl || window.OGL || {};
  const { Renderer, Program, Mesh, Triangle, Vec2 } = lib;
  if (!Renderer) {
    console.warn('OGL not loaded, wave background disabled');
    return () => {};
  }

  const parent = canvas.parentElement;
  const scale = (opts && opts.resolutionScale) || 0.5; // lower for performance

  const renderer = new Renderer({
    dpr: Math.min(window.devicePixelRatio, 2),
    canvas: canvas,
    alpha: true,
  });

  const gl = renderer.gl;
  const geometry = new Triangle(gl);

  const program = new Program(gl, {
    vertex: WAVE_VERTEX,
    fragment: WAVE_FRAGMENT,
    uniforms: {
      uTime: { value: 0 },
      uResolution: { value: new Vec2() },
    },
  });

  const mesh = new Mesh(gl, { geometry, program });

  const resize = () => {
    const w = parent.clientWidth, h = parent.clientHeight;
    renderer.setSize(w * scale, h * scale);
    program.uniforms.uResolution.value.set(w, h);
  };

  window.addEventListener('resize', resize);
  resize();

  const start = performance.now();
  let frame = 0;

  const loop = () => {
    program.uniforms.uTime.value = (performance.now() - start) / 1000;
    renderer.render({ scene: mesh });
    frame = requestAnimationFrame(loop);
  };

  loop();

  return () => {
    cancelAnimationFrame(frame);
    window.removeEventListener('resize', resize);
  };
}
