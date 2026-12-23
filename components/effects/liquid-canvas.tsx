"use client";

import { useEffect, useRef, useState } from "react";
import { fragmentShader, vertexShader } from "@/components/effects/liquid-shader";

type Mode = "off" | "on";

const MAX_RIPPLES = 4;

function createProgram(gl: WebGL2RenderingContext) {
  const program = gl.createProgram();
  const stages = [
    [gl.VERTEX_SHADER, vertexShader],
    [gl.FRAGMENT_SHADER, fragmentShader],
  ] as const;
  for (const [type, source] of stages) {
    const shader = gl.createShader(type)!;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
  }
  gl.linkProgram(program);
  return gl.getProgramParameter(program, gl.LINK_STATUS) ? program : null;
}

/** Pinta el líquido en el canvas y devuelve cómo detenerlo. */
function runLiquid(wrapper: HTMLElement, canvas: HTMLCanvasElement, setMode: (mode: Mode) => void) {
  const gl = canvas.getContext("webgl2", { alpha: false, antialias: false, powerPreference: "low-power" });
  const program = gl && createProgram(gl);
  if (!gl || !program) return () => {};
  gl.useProgram(program);

  // En celulares: menos cuadros, menos píxeles y en pausa mientras se desplaza.
  const lite = document.documentElement.dataset.lite === "true";
  const frameMs = 1000 / (lite ? 20 : 30);

  const uniform = (name: string) => gl.getUniformLocation(program, name);
  const uniforms = {
    size: uniform("u_size"),
    time: uniform("u_time"),
    energy: uniform("u_energy"),
    pointer: uniform("u_pointer"),
    ripples: uniform("u_ripples"),
    light: uniform("u_light"),
  };
  const ripples = new Float32Array(MAX_RIPPLES * 3).fill(-10);
  const target = { x: 0.35, y: 0.1 };
  const pointer = { ...target, strength: 0 };
  const origin = performance.now();
  let frame = 0;
  let last = 0;
  let next = 0;
  let scrolled = -Infinity;

  const seconds = () => (performance.now() - origin) / 1000;
  // Coordenadas del shader: centro en (0, 0), lado corto igual a 1 y eje Y hacia arriba.
  const toSpace = (event: PointerEvent) => {
    const unit = Math.min(wrapper.clientWidth, wrapper.clientHeight);
    return {
      x: (event.clientX - wrapper.clientWidth / 2) / unit,
      y: (wrapper.clientHeight / 2 - event.clientY) / unit,
    };
  };

  const draw = (time: number) => {
    pointer.x += (target.x - pointer.x) * 0.12;
    pointer.y += (target.y - pointer.y) * 0.12;
    pointer.strength *= 0.97;
    gl.uniform2f(uniforms.size, canvas.width, canvas.height);
    gl.uniform1f(uniforms.time, time);
    // Plena en la primera pantalla y a media fuerza donde hay texto para leer.
    gl.uniform1f(uniforms.energy, 1 - 0.5 * Math.min(window.scrollY / wrapper.clientHeight, 1));
    gl.uniform3f(uniforms.pointer, pointer.x, pointer.y, pointer.strength);
    gl.uniform3fv(uniforms.ripples, ripples);
    gl.uniform1f(uniforms.light, document.documentElement.dataset.theme === "light" ? 1 : 0);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  };

  const loop = (now: number) => {
    frame = requestAnimationFrame(loop);
    if (now - last < frameMs || (lite && now - scrolled < 150)) return;
    last = now;
    draw(seconds());
  };

  const play = () => {
    cancelAnimationFrame(frame);
    if (gl.isContextLost()) return;
    setMode("on");
    if (!document.hidden) frame = requestAnimationFrame(loop);
  };

  const resize = () => {
    // Media resolución con DPR máximo 1.5: el líquido es suave y no necesita más.
    const scale = lite ? 0.35 : Math.min(window.devicePixelRatio, 1.5) * 0.5;
    canvas.width = Math.max(1, Math.round(wrapper.clientWidth * scale));
    canvas.height = Math.max(1, Math.round(wrapper.clientHeight * scale));
    gl.viewport(0, 0, canvas.width, canvas.height);
  };

  const onMove = (event: PointerEvent) => {
    Object.assign(target, toSpace(event));
    pointer.strength = 1;
  };
  const onScroll = () => {
    scrolled = performance.now();
  };
  const onDown = (event: PointerEvent) => {
    const { x, y } = toSpace(event);
    ripples.set([x, y, seconds()], (next++ % MAX_RIPPLES) * 3);
  };
  const onLost = (event: Event) => {
    event.preventDefault();
    cancelAnimationFrame(frame);
    setMode("off");
  };

  const observer = new ResizeObserver(resize);
  observer.observe(wrapper);
  resize();
  play();
  window.addEventListener("pointermove", onMove, { passive: true });
  window.addEventListener("pointerdown", onDown, { passive: true });
  window.addEventListener("scroll", onScroll, { passive: true });
  document.addEventListener("visibilitychange", play);
  canvas.addEventListener("webglcontextlost", onLost);

  return () => {
    cancelAnimationFrame(frame);
    observer.disconnect();
    window.removeEventListener("pointermove", onMove);
    window.removeEventListener("pointerdown", onDown);
    window.removeEventListener("scroll", onScroll);
    document.removeEventListener("visibilitychange", play);
    canvas.removeEventListener("webglcontextlost", onLost);
  };
}

export function LiquidCanvas() {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [mode, setMode] = useState<Mode>("off");

  useEffect(() => {
    let stop = () => {};
    // Arranca un instante después para no competir con la primera pintura.
    const timer = setTimeout(() => {
      stop = runLiquid(wrapperRef.current!, canvasRef.current!, setMode);
    }, 200);
    return () => {
      clearTimeout(timer);
      stop();
    };
  }, []);

  return (
    <div ref={wrapperRef} aria-hidden="true" data-liquid={mode} className="liquid">
      <canvas ref={canvasRef} />
    </div>
  );
}
