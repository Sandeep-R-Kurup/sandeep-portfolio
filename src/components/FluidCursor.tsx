"use client";

/**
 * Liquid cursor: a WebGL Navier–Stokes fluid simulation that follows the pointer.
 * Approach adapted from Pavel Dobryakov's WebGL-Fluid-Simulation (MIT License,
 * https://github.com/PavelDoGreat/WebGL-Fluid-Simulation).
 *
 * Disabled on touch devices, with prefers-reduced-motion, or without WebGL;
 * a static gradient (rendered by the parent) shows instead.
 */
import { useEffect, useRef } from "react";

const CONFIG = {
  SIM_RESOLUTION: 128,
  DYE_RESOLUTION: 720,
  DENSITY_DISSIPATION: 2.2,
  VELOCITY_DISSIPATION: 1.6,
  PRESSURE: 0.8,
  PRESSURE_ITERATIONS: 20,
  CURL: 4,
  SPLAT_RADIUS: 0.22,
  SPLAT_FORCE: 5200,
};

// Palette: cyan -> violet -> pink (matches site accents)
const PALETTE: [number, number, number][] = [
  [0.13, 0.83, 0.93],
  [0.55, 0.36, 0.96],
  [0.93, 0.28, 0.6],
];

const baseVS = `
precision highp float;
attribute vec2 aPosition;
varying vec2 vUv, vL, vR, vT, vB;
uniform vec2 texelSize;
void main () {
  vUv = aPosition * 0.5 + 0.5;
  vL = vUv - vec2(texelSize.x, 0.0);
  vR = vUv + vec2(texelSize.x, 0.0);
  vT = vUv + vec2(0.0, texelSize.y);
  vB = vUv - vec2(0.0, texelSize.y);
  gl_Position = vec4(aPosition, 0.0, 1.0);
}`;

const FS = {
  copy: `precision mediump float; varying vec2 vUv; uniform sampler2D uTexture;
    void main(){ gl_FragColor = texture2D(uTexture, vUv); }`,
  clear: `precision mediump float; varying vec2 vUv; uniform sampler2D uTexture; uniform float value;
    void main(){ gl_FragColor = value * texture2D(uTexture, vUv); }`,
  display: `precision highp float; varying vec2 vUv; uniform sampler2D uTexture;
    void main(){
      vec3 c = texture2D(uTexture, vUv).rgb;
      float a = max(c.r, max(c.g, c.b));
      gl_FragColor = vec4(c, a);
    }`,
  splat: `precision highp float; varying vec2 vUv; uniform sampler2D uTarget;
    uniform float aspectRatio; uniform vec3 color; uniform vec2 point; uniform float radius;
    void main(){
      vec2 p = vUv - point.xy; p.x *= aspectRatio;
      vec3 splat = exp(-dot(p, p) / radius) * color;
      gl_FragColor = vec4(texture2D(uTarget, vUv).xyz + splat, 1.0);
    }`,
  advection: `precision highp float; varying vec2 vUv; uniform sampler2D uVelocity; uniform sampler2D uSource;
    uniform vec2 texelSize; uniform float dt; uniform float dissipation;
    void main(){
      vec2 coord = vUv - dt * texture2D(uVelocity, vUv).xy * texelSize;
      gl_FragColor = texture2D(uSource, coord) / (1.0 + dissipation * dt);
    }`,
  divergence: `precision mediump float; varying vec2 vUv, vL, vR, vT, vB; uniform sampler2D uVelocity;
    void main(){
      float L = texture2D(uVelocity, vL).x; float R = texture2D(uVelocity, vR).x;
      float T = texture2D(uVelocity, vT).y; float B = texture2D(uVelocity, vB).y;
      vec2 C = texture2D(uVelocity, vUv).xy;
      if (vL.x < 0.0) L = -C.x; if (vR.x > 1.0) R = -C.x;
      if (vT.y > 1.0) T = -C.y; if (vB.y < 0.0) B = -C.y;
      gl_FragColor = vec4(0.5 * (R - L + T - B), 0.0, 0.0, 1.0);
    }`,
  curl: `precision mediump float; varying vec2 vUv, vL, vR, vT, vB; uniform sampler2D uVelocity;
    void main(){
      float L = texture2D(uVelocity, vL).y; float R = texture2D(uVelocity, vR).y;
      float T = texture2D(uVelocity, vT).x; float B = texture2D(uVelocity, vB).x;
      gl_FragColor = vec4(0.5 * (R - L - T + B), 0.0, 0.0, 1.0);
    }`,
  vorticity: `precision highp float; varying vec2 vUv, vL, vR, vT, vB;
    uniform sampler2D uVelocity; uniform sampler2D uCurl; uniform float curl; uniform float dt;
    void main(){
      float L = texture2D(uCurl, vL).x; float R = texture2D(uCurl, vR).x;
      float T = texture2D(uCurl, vT).x; float B = texture2D(uCurl, vB).x;
      float C = texture2D(uCurl, vUv).x;
      vec2 force = 0.5 * vec2(abs(T) - abs(B), abs(R) - abs(L));
      force /= length(force) + 0.0001; force *= curl * C; force.y *= -1.0;
      vec2 v = texture2D(uVelocity, vUv).xy + force * dt;
      gl_FragColor = vec4(clamp(v, -1000.0, 1000.0), 0.0, 1.0);
    }`,
  pressure: `precision mediump float; varying vec2 vUv, vL, vR, vT, vB;
    uniform sampler2D uPressure; uniform sampler2D uDivergence;
    void main(){
      float L = texture2D(uPressure, vL).x; float R = texture2D(uPressure, vR).x;
      float T = texture2D(uPressure, vT).x; float B = texture2D(uPressure, vB).x;
      float div = texture2D(uDivergence, vUv).x;
      gl_FragColor = vec4((L + R + B + T - div) * 0.25, 0.0, 0.0, 1.0);
    }`,
  gradientSubtract: `precision mediump float; varying vec2 vUv, vL, vR, vT, vB;
    uniform sampler2D uPressure; uniform sampler2D uVelocity;
    void main(){
      float L = texture2D(uPressure, vL).x; float R = texture2D(uPressure, vR).x;
      float T = texture2D(uPressure, vT).x; float B = texture2D(uPressure, vB).x;
      vec2 v = texture2D(uVelocity, vUv).xy - vec2(R - L, T - B);
      gl_FragColor = vec4(v, 0.0, 1.0);
    }`,
};

type FBO = { tex: WebGLTexture; fbo: WebGLFramebuffer; w: number; h: number; attach: (id: number) => number };
type DoubleFBO = { read: FBO; write: FBO; w: number; h: number; swap: () => void };

export default function FluidCursor() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const params = { alpha: true, depth: false, stencil: false, antialias: false, premultipliedAlpha: false };
    const gl = canvas.getContext("webgl", params) as WebGLRenderingContext | null;
    if (!gl) {
      canvas.style.display = "none";
      return;
    }
    const halfFloat = gl.getExtension("OES_texture_half_float");
    const linear = gl.getExtension("OES_texture_half_float_linear");
    if (!halfFloat) {
      canvas.style.display = "none";
      return;
    }
    const TYPE = halfFloat.HALF_FLOAT_OES;
    const FILTER = linear ? gl.LINEAR : gl.NEAREST;

    const compile = (type: number, src: string) => {
      const s = gl.createShader(type)!;
      gl.shaderSource(s, src);
      gl.compileShader(s);
      return s;
    };
    const vs = compile(gl.VERTEX_SHADER, baseVS);
    const makeProgram = (fs: string) => {
      const p = gl.createProgram()!;
      gl.attachShader(p, vs);
      gl.attachShader(p, compile(gl.FRAGMENT_SHADER, fs));
      gl.bindAttribLocation(p, 0, "aPosition");
      gl.linkProgram(p);
      const uniforms: Record<string, WebGLUniformLocation | null> = {};
      const n = gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS);
      for (let i = 0; i < n; i++) {
        const name = gl.getActiveUniform(p, i)!.name;
        uniforms[name] = gl.getUniformLocation(p, name);
      }
      return { p, u: uniforms };
    };
    const prog = Object.fromEntries(Object.entries(FS).map(([k, src]) => [k, makeProgram(src)])) as Record<
      keyof typeof FS,
      ReturnType<typeof makeProgram>
    >;

    // Full-screen quad
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, -1, 1, 1, 1, 1, -1]), gl.STATIC_DRAW);
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint16Array([0, 1, 2, 0, 2, 3]), gl.STATIC_DRAW);
    gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
    gl.enableVertexAttribArray(0);

    const blit = (target: FBO | null) => {
      if (target) {
        gl.viewport(0, 0, target.w, target.h);
        gl.bindFramebuffer(gl.FRAMEBUFFER, target.fbo);
      } else {
        gl.viewport(0, 0, gl.drawingBufferWidth, gl.drawingBufferHeight);
        gl.bindFramebuffer(gl.FRAMEBUFFER, null);
      }
      gl.drawElements(gl.TRIANGLES, 6, gl.UNSIGNED_SHORT, 0);
    };

    const createFBO = (w: number, h: number): FBO => {
      gl.activeTexture(gl.TEXTURE0);
      const tex = gl.createTexture()!;
      gl.bindTexture(gl.TEXTURE_2D, tex);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, FILTER);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, FILTER);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, w, h, 0, gl.RGBA, TYPE, null);
      const fbo = gl.createFramebuffer()!;
      gl.bindFramebuffer(gl.FRAMEBUFFER, fbo);
      gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, tex, 0);
      gl.viewport(0, 0, w, h);
      gl.clear(gl.COLOR_BUFFER_BIT);
      return {
        tex, fbo, w, h,
        attach(id) {
          gl.activeTexture(gl.TEXTURE0 + id);
          gl.bindTexture(gl.TEXTURE_2D, tex);
          return id;
        },
      };
    };
    const createDouble = (w: number, h: number): DoubleFBO => {
      const d = {
        read: createFBO(w, h), write: createFBO(w, h), w, h,
        swap() { const t = d.read; d.read = d.write; d.write = t; },
      };
      return d;
    };

    const resolution = (r: number) => {
      const aspect = gl.drawingBufferWidth / gl.drawingBufferHeight;
      const min = Math.round(r);
      const max = Math.round(r * (aspect < 1 ? 1 / aspect : aspect));
      return gl.drawingBufferWidth > gl.drawingBufferHeight ? { w: max, h: min } : { w: min, h: max };
    };

    let dye: DoubleFBO, velocity: DoubleFBO, divergence: FBO, curl: FBO, pressure: DoubleFBO;
    const initFramebuffers = () => {
      const sim = resolution(CONFIG.SIM_RESOLUTION);
      const dr = resolution(CONFIG.DYE_RESOLUTION);
      dye = createDouble(dr.w, dr.h);
      velocity = createDouble(sim.w, sim.h);
      divergence = createFBO(sim.w, sim.h);
      curl = createFBO(sim.w, sim.h);
      pressure = createDouble(sim.w, sim.h);
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      const w = Math.floor(canvas.clientWidth * dpr);
      const h = Math.floor(canvas.clientHeight * dpr);
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
        initFramebuffers();
      }
    };
    resize();

    const splat = (x: number, y: number, dx: number, dy: number, color: [number, number, number]) => {
      const { p, u } = prog.splat;
      gl.useProgram(p);
      gl.uniform1i(u.uTarget, velocity.read.attach(0));
      gl.uniform1f(u.aspectRatio, canvas.width / canvas.height);
      gl.uniform2f(u.point, x, y);
      gl.uniform3f(u.color, dx, dy, 0);
      const aspect = canvas.width / canvas.height;
      gl.uniform1f(u.radius, (CONFIG.SPLAT_RADIUS / 100) * (aspect > 1 ? aspect : 1));
      blit(velocity.write);
      velocity.swap();
      gl.uniform1i(u.uTarget, dye.read.attach(0));
      gl.uniform3f(u.color, color[0], color[1], color[2]);
      blit(dye.write);
      dye.swap();
    };

    const step = (dt: number) => {
      gl.disable(gl.BLEND);
      const sim = { x: 1 / velocity.w, y: 1 / velocity.h };
      let pr = prog.curl;
      gl.useProgram(pr.p);
      gl.uniform2f(pr.u.texelSize, sim.x, sim.y);
      gl.uniform1i(pr.u.uVelocity, velocity.read.attach(0));
      blit(curl);

      pr = prog.vorticity;
      gl.useProgram(pr.p);
      gl.uniform2f(pr.u.texelSize, sim.x, sim.y);
      gl.uniform1i(pr.u.uVelocity, velocity.read.attach(0));
      gl.uniform1i(pr.u.uCurl, curl.attach(1));
      gl.uniform1f(pr.u.curl, CONFIG.CURL);
      gl.uniform1f(pr.u.dt, dt);
      blit(velocity.write);
      velocity.swap();

      pr = prog.divergence;
      gl.useProgram(pr.p);
      gl.uniform2f(pr.u.texelSize, sim.x, sim.y);
      gl.uniform1i(pr.u.uVelocity, velocity.read.attach(0));
      blit(divergence);

      pr = prog.clear;
      gl.useProgram(pr.p);
      gl.uniform1i(pr.u.uTexture, pressure.read.attach(0));
      gl.uniform1f(pr.u.value, CONFIG.PRESSURE);
      blit(pressure.write);
      pressure.swap();

      pr = prog.pressure;
      gl.useProgram(pr.p);
      gl.uniform2f(pr.u.texelSize, sim.x, sim.y);
      gl.uniform1i(pr.u.uDivergence, divergence.attach(0));
      for (let i = 0; i < CONFIG.PRESSURE_ITERATIONS; i++) {
        gl.uniform1i(pr.u.uPressure, pressure.read.attach(1));
        blit(pressure.write);
        pressure.swap();
      }

      pr = prog.gradientSubtract;
      gl.useProgram(pr.p);
      gl.uniform2f(pr.u.texelSize, sim.x, sim.y);
      gl.uniform1i(pr.u.uPressure, pressure.read.attach(0));
      gl.uniform1i(pr.u.uVelocity, velocity.read.attach(1));
      blit(velocity.write);
      velocity.swap();

      pr = prog.advection;
      gl.useProgram(pr.p);
      gl.uniform2f(pr.u.texelSize, sim.x, sim.y);
      const vid = velocity.read.attach(0);
      gl.uniform1i(pr.u.uVelocity, vid);
      gl.uniform1i(pr.u.uSource, vid);
      gl.uniform1f(pr.u.dt, dt);
      gl.uniform1f(pr.u.dissipation, CONFIG.VELOCITY_DISSIPATION);
      blit(velocity.write);
      velocity.swap();

      gl.uniform1i(pr.u.uVelocity, velocity.read.attach(0));
      gl.uniform1i(pr.u.uSource, dye.read.attach(1));
      gl.uniform1f(pr.u.dissipation, CONFIG.DENSITY_DISSIPATION);
      blit(dye.write);
      dye.swap();
    };

    const render = () => {
      gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
      gl.enable(gl.BLEND);
      const { p, u } = prog.display;
      gl.useProgram(p);
      gl.uniform1i(u.uTexture, dye.read.attach(0));
      blit(null);
    };

    // Pointer tracking
    const pointer = { x: 0, y: 0, dx: 0, dy: 0, moved: false, init: false };
    let hue = 0;
    const colorNow = (): [number, number, number] => {
      hue = (hue + 0.004) % PALETTE.length;
      const i = Math.floor(hue);
      const t = hue - i;
      const a = PALETTE[i];
      const b = PALETTE[(i + 1) % PALETTE.length];
      const k = 0.18; // intensity
      return [(a[0] + (b[0] - a[0]) * t) * k, (a[1] + (b[1] - a[1]) * t) * k, (a[2] + (b[2] - a[2]) * t) * k];
    };
    const onMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width;
      const y = 1 - (e.clientY - rect.top) / rect.height;
      if (!pointer.init) {
        pointer.x = x;
        pointer.y = y;
        pointer.init = true;
        return;
      }
      const aspect = canvas.width / canvas.height;
      pointer.dx = (x - pointer.x) * (aspect < 1 ? aspect : 1);
      pointer.dy = (y - pointer.y) / (aspect > 1 ? aspect : 1);
      pointer.x = x;
      pointer.y = y;
      pointer.moved = Math.abs(pointer.dx) > 0 || Math.abs(pointer.dy) > 0;
    };
    window.addEventListener("pointermove", onMove, { passive: true });

    let last = performance.now();
    let raf = 0;
    let running = true;
    const loop = () => {
      if (!running) return;
      const now = performance.now();
      const dt = Math.min((now - last) / 1000, 1 / 60);
      last = now;
      resize();
      if (pointer.moved) {
        pointer.moved = false;
        splat(pointer.x, pointer.y, pointer.dx * CONFIG.SPLAT_FORCE, pointer.dy * CONFIG.SPLAT_FORCE, colorNow());
      }
      step(dt);
      render();
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);

    const onVisibility = () => {
      if (document.hidden) {
        running = false;
        cancelAnimationFrame(raf);
      } else if (!running) {
        running = true;
        last = performance.now();
        raf = requestAnimationFrame(loop);
      }
    };
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      running = false;
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("visibilitychange", onVisibility);
      gl.getExtension("WEBGL_lose_context")?.loseContext();
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 h-screen w-screen"
    />
  );
}
