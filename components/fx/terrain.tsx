"use client";

import { useEffect, useRef, useState } from "react";
import { Contours } from "../contours";

const VERT = `#version 300 es
in vec2 p;
void main() { gl_Position = vec4(p, 0.0, 1.0); }`;

// A living topographic map. The pointer is a projector beam: it lifts the terrain
// under it and lights the contour lines in gold.
const FRAG = `#version 300 es
precision highp float;
uniform vec2 uRes;
uniform float uTime;
uniform vec2 uMouse;
uniform float uBeam;
uniform float uSeed;
out vec4 o;

float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7)) + uSeed) * 43758.5453); }
float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1, 0)), u.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), u.x), u.y);
}
float fbm(vec2 p) {
  float v = 0.0, a = 0.5;
  mat2 m = mat2(1.6, 1.2, -1.2, 1.6);
  for (int i = 0; i < 5; i++) { v += a * noise(p); p = m * p; a *= 0.5; }
  return v;
}
float iso(float x) { return 1.0 - min(abs(fract(x - 0.5) - 0.5) / fwidth(x), 1.0); }

void main() {
  vec2 uv = gl_FragCoord.xy / uRes;
  vec2 p = (gl_FragCoord.xy - 0.5 * uRes) / uRes.y;
  vec2 m = (uMouse - 0.5 * uRes) / uRes.y;
  float t = uTime * 0.025;

  vec2 q = vec2(fbm(p * 1.2 + t), fbm(p * 1.2 - t + 3.1));
  float h = fbm(p * 1.4 + q * 0.9 + vec2(t * 0.6, -t * 0.4));

  float d = length(p - m);
  float beam = exp(-d * d * 7.0) * uBeam;
  h += beam * 0.22;

  float x = h * 26.0;
  float line = iso(x);
  float major = iso(x / 5.0);

  vec3 ink = vec3(0.043, 0.059, 0.227);
  vec3 teal = vec3(0.345, 0.765, 0.769);
  vec3 violet = vec3(0.56, 0.51, 0.67);
  vec3 coral = vec3(0.94, 0.365, 0.365);
  vec3 gold = vec3(1.0, 0.769, 0.243);

  vec3 band = mix(teal, violet, smoothstep(0.35, 0.6, h));
  band = mix(band, coral, smoothstep(0.62, 0.78, h));

  vec3 col = ink * (0.85 + 0.5 * h);
  col += band * line * (0.10 + 0.22 * major);
  col += gold * line * beam * 1.1;
  col += gold * beam * 0.05;
  col *= 1.0 - 0.45 * pow(length(uv - 0.5), 1.6);
  o = vec4(col, 1.0);
}`;

export function Terrain({ className = "", seed = 0 }: { className?: string; seed?: number }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const [fallback, setFallback] = useState(false);

  useEffect(() => {
    const canvas = ref.current!;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const gl = canvas.getContext("webgl2", { antialias: false, alpha: false, powerPreference: "low-power" });
    if (!gl) return setFallback(true);

    const sh = (type: number, src: string) => {
      const s = gl.createShader(type)!;
      gl.shaderSource(s, src);
      gl.compileShader(s);
      return s;
    };
    const prog = gl.createProgram()!;
    gl.attachShader(prog, sh(gl.VERTEX_SHADER, VERT));
    gl.attachShader(prog, sh(gl.FRAGMENT_SHADER, FRAG));
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return setFallback(true);
    gl.useProgram(prog);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(prog, "p");
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    const u = (n: string) => gl.getUniformLocation(prog, n);
    const uRes = u("uRes"), uTime = u("uTime"), uMouse = u("uMouse"), uBeam = u("uBeam");
    gl.uniform1f(u("uSeed"), seed);

    const dpr = Math.min(devicePixelRatio, 1.5);
    const resize = () => {
      const r = canvas.getBoundingClientRect();
      canvas.width = Math.max(1, Math.round(r.width * dpr));
      canvas.height = Math.max(1, Math.round(r.height * dpr));
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.uniform2f(uRes, canvas.width, canvas.height);
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    const fine = matchMedia("(pointer: fine)").matches;
    let mx = canvas.width * 0.7, my = canvas.height * 0.6, tx = mx, ty = my, beam = 0, tb = fine ? 0 : 0.8, last = 0;
    const onMove = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      tx = (e.clientX - r.left) * dpr;
      ty = (r.height - (e.clientY - r.top)) * dpr;
      tb = 1;
      last = performance.now();
    };
    addEventListener("pointermove", onMove, { passive: true });

    let visible = true, running = true, raf = 0;
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible && !reduced && !running) {
        running = true;
        raf = requestAnimationFrame(frame);
      }
    });
    io.observe(canvas);

    const start = performance.now();
    function frame(now: number) {
      const t = (now - start) / 1000;
      if (!fine) {
        // No pointer: the beam drifts on its own.
        tx = canvas.width * (0.5 + 0.3 * Math.sin(t * 0.21));
        ty = canvas.height * (0.5 + 0.3 * Math.sin(t * 0.17 + 1.3));
      } else if (now - last > 2500) tb = 0.35;
      mx += (tx - mx) * 0.08;
      my += (ty - my) * 0.08;
      beam += (tb - beam) * 0.05;
      gl!.uniform1f(uTime, t + 40);
      gl!.uniform2f(uMouse, mx, my);
      gl!.uniform1f(uBeam, beam);
      gl!.drawArrays(gl!.TRIANGLES, 0, 3);
      if (visible && !reduced) raf = requestAnimationFrame(frame);
      else running = false;
    }
    raf = requestAnimationFrame(frame);

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
      removeEventListener("pointermove", onMove);
    };
  }, [seed]);

  if (fallback) return <Contours className={`text-teal/20 ${className}`} />;
  return <canvas ref={ref} aria-hidden="true" className={className} />;
}
