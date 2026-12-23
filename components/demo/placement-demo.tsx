"use client";

import { useCallback, useEffect, useRef, useState, type CSSProperties } from "react";
import { scenes } from "@/components/demo/scenes";
import { HowItWorks } from "@/components/ui/how-it-works";
import { demo } from "@/lib/content";
import "./placement-demo.css";

const tabs = ["exam", "results"] as const;

/** Demo animada del Placement Test: recorre sola el examen y los resultados. */
export function PlacementDemo() {
  const [step, setStep] = useState(0);
  // Cambia cuando la escena debe empezar de cero: así se reinician sus animaciones CSS.
  const [run, setRun] = useState(0);
  const [playing, setPlaying] = useState(false);
  const windowRef = useRef<HTMLDivElement>(null);
  const scene = demo.scenes[step];
  const Scene = scenes[scene.id];

  const go = useCallback((index: number) => {
    setStep(index);
    setRun((count) => count + 1);
  }, []);

  // Fuera de pantalla no corre; al volver, la escena arranca desde el principio.
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        setPlaying(entry.isIntersecting);
        if (entry.isIntersecting) setRun((count) => count + 1);
      },
      { threshold: 0.35 },
    );
    observer.observe(windowRef.current!);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!playing) return;
    const timer = setTimeout(() => go((step + 1) % demo.scenes.length), scene.ms);
    return () => clearTimeout(timer);
  }, [playing, step, run, scene.ms, go]);

  return (
    <figure className="demo" aria-label={demo.label}>
      <div className="demo-bar">
        <div role="group" aria-label={demo.tabsLabel} className="segmented">
          {tabs.map((tab) => (
            <button
              key={tab}
              type="button"
              aria-pressed={scene.tab === tab}
              onClick={() => go(demo.scenes.findIndex((item) => item.tab === tab))}
            >
              {demo.tabs[tab]}
            </button>
          ))}
        </div>
        <p aria-hidden="true" className="demo-caption">
          {scene.title}
        </p>
      </div>

      <div ref={windowRef} aria-hidden="true" className="demo-window">
        <div className="demo-chrome">
          <span />
          <span />
          <span />
          <p>{demo.address}</p>
        </div>
        <div className="demo-viewport">
          <div key={run} data-testid="demo-screen" data-scene={scene.id} data-playing={playing} className="demo-screen">
            <Scene />
          </div>
        </div>
      </div>

      <div className="demo-steps">
        {demo.scenes.map(
          (item, index) =>
            item.tab === scene.tab && (
              <button
                key={item.id}
                type="button"
                aria-label={item.title}
                aria-current={index === step ? "step" : undefined}
                onClick={() => go(index)}
              >
                <span
                  key={index === step ? run : 0}
                  data-state={index < step ? "done" : index === step && playing ? "now" : "next"}
                  style={{ "--ms": `${item.ms}ms` } as CSSProperties}
                />
              </button>
            ),
        )}
      </div>

      <figcaption className="mt-3 flex flex-wrap items-center justify-between gap-3 text-sm text-muted">
        <span>{demo.note}</span>
        <HowItWorks id="demo" />
      </figcaption>
      <p className="sr-only">{demo.description}</p>
    </figure>
  );
}
