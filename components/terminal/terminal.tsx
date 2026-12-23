"use client";

import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties, type FormEvent } from "react";
import { GlassPanel } from "@/components/ui/glass-panel";
import { profile, ui } from "@/lib/content";
import { detectDevice } from "@/lib/device";
import { effectsPaused } from "@/lib/effects";
import { COMMANDS, runCommand, type TerminalAction } from "@/lib/terminal";

type Entry = { id: number; command: string; lines: string[] };

const INTRO = "whoami";

const currentDevice = () =>
  detectDevice({
    coarsePointer: window.matchMedia("(pointer: coarse)").matches,
    shortSide: Math.min(window.screen.width, window.screen.height),
  });

function subscribeDevice(onChange: () => void) {
  window.addEventListener("resize", onChange);
  return () => window.removeEventListener("resize", onChange);
}

function act(action: TerminalAction | undefined) {
  if (action?.type === "scroll") document.querySelector(action.target)?.scrollIntoView();
  if (action?.type === "download") {
    const link = document.createElement("a");
    link.href = action.href;
    link.download = "";
    link.click();
  }
}

export function Terminal() {
  const [entries, setEntries] = useState<Entry[]>([]);
  const [input, setInput] = useState("");
  const device = useSyncExternalStore(subscribeDevice, currentDevice, () => null);
  const nextId = useRef(1);
  const introTimers = useRef<number[]>([]);
  const logRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const answer = () => {
      const { lines } = runCommand(INTRO, { device: currentDevice() });
      setEntries((list) => (list.length ? list : [{ id: 0, command: INTRO, lines }]));
    };
    if (effectsPaused()) {
      answer();
      return;
    }
    // Teclea el comando letra a letra y luego muestra la respuesta.
    const timers = [...INTRO].map((_, index) =>
      window.setTimeout(() => setInput(INTRO.slice(0, index + 1)), 400 + index * 110),
    );
    timers.push(
      window.setTimeout(() => {
        introTimers.current = [];
        setInput("");
        answer();
      }, 700 + INTRO.length * 110),
    );
    introTimers.current = timers;
    return () => timers.forEach(clearTimeout);
  }, []);

  useEffect(() => {
    const log = logRef.current!;
    log.scrollTop = log.scrollHeight;
  }, [entries]);

  // En cuanto la persona toca la terminal, la intro deja de escribir.
  const stopIntro = () => {
    if (!introTimers.current.length) return;
    introTimers.current.forEach(clearTimeout);
    introTimers.current = [];
    setInput("");
  };

  const execute = (raw: string) => {
    stopIntro();
    const { lines, action } = runCommand(raw, { device: currentDevice() });
    if (action?.type === "clear") {
      setEntries([]);
      return;
    }
    if (raw.trim()) {
      const entry = { id: nextId.current++, command: raw.trim(), lines };
      setEntries((list) => [...list.slice(-11), entry]);
    }
    act(action);
  };

  const submit = (event: FormEvent) => {
    event.preventDefault();
    execute(input);
    setInput("");
  };

  return (
    <GlassPanel className="terminal">
      <p className="terminal-bar">
        <span>{ui.terminalTitle}</span>
        <span>{device && `${ui.terminalDevice}: ${device}`}</span>
      </p>
      <noscript>
        <style>{".terminal-log, .terminal-form, .terminal-chips { display: none }"}</style>
        <div className="terminal-fallback">
          <p>{profile.name}</p>
          <p>{profile.headline}</p>
          <p>{profile.location}</p>
        </div>
      </noscript>
      <div ref={logRef} role="log" aria-label={ui.terminalOutputLabel} tabIndex={0} className="terminal-log">
        {entries.map((entry) => (
          <div key={entry.id}>
            <p className="terminal-command">
              <span aria-hidden="true">$ </span>
              {entry.command}
            </p>
            {entry.lines.map((line, index) => (
              <p key={index} className="terminal-line" style={{ "--i": index } as CSSProperties}>
                {line}
              </p>
            ))}
          </div>
        ))}
      </div>
      <form onSubmit={submit} className="terminal-form">
        <label htmlFor="terminal-input" className="sr-only">
          {ui.terminalInputLabel}
        </label>
        <span aria-hidden="true" className="text-rose">
          $
        </span>
        <input
          id="terminal-input"
          value={input}
          onChange={(event) => setInput(event.target.value)}
          onFocus={stopIntro}
          placeholder={ui.terminalPlaceholder}
          autoComplete="off"
          autoCapitalize="none"
          autoCorrect="off"
          spellCheck={false}
          enterKeyHint="go"
          maxLength={120}
        />
      </form>
      <div role="group" aria-label={ui.terminalCommandsLabel} className="terminal-chips">
        {COMMANDS.map((command) => (
          <button key={command} type="button" className="terminal-chip" onClick={() => execute(command)}>
            {command}
          </button>
        ))}
      </div>
    </GlassPanel>
  );
}
