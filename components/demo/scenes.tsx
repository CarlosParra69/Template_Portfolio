"use client";

import { Camera, Check, Clock, Download, Mic, Monitor, Play, QrCode, ScanFace } from "lucide-react";
import type { CSSProperties, ReactNode } from "react";
import { demo, placementTest, type DemoScene } from "@/lib/content";
import { cx } from "@/lib/cx";

// Cada animación arranca en el milisegundo `--d` desde que la escena aparece.
const at = (ms: number, extra?: Record<string, string | number>) => ({ "--d": `${ms}ms`, ...extra }) as CSSProperties;

/** Puntero que llega al centro de su objetivo justo cuando ocurre el clic. */
function Pointer({ ms }: { ms: number }) {
  return (
    <svg viewBox="0 0 16 22" className="d-pointer" style={at(ms)}>
      <path d="M1 1v17l4.6-4.2 3 6.8 3-1.3-3-6.6H14z" />
    </svg>
  );
}

type ButtonProps = { children: ReactNode; press?: number; ghost?: boolean; className?: string };

function Button({ children, press, ghost, className }: ButtonProps) {
  const pressed = press !== undefined;
  return (
    <span className={cx("d-button", ghost && "ghost", pressed && "press", className)} style={pressed ? at(press) : undefined}>
      {children}
      {pressed && <Pointer ms={press} />}
    </span>
  );
}

function Typed({ text, from, speed }: { text: string; from: number; speed: number }) {
  return [...text].map((character, index) => (
    <span key={index} className="d-char" style={at(from + index * speed)}>
      {character}
    </span>
  ));
}

function Wave() {
  return (
    <span className="d-wave">
      {Array.from({ length: 18 }, (_, index) => (
        <i key={index} style={{ "--i": (index * 7) % 11 } as CSSProperties} />
      ))}
    </span>
  );
}

function AppBar() {
  return (
    <div className="d-appbar">
      <p>
        <strong>{demo.product}</strong>
        <span>{demo.app}</span>
      </p>
      <span className="d-chip">{demo.student}</span>
    </div>
  );
}

function Requirements() {
  const icons = [Clock, Mic, Camera, ScanFace];
  return (
    <>
      <AppBar />
      <div className="d-center">
        <p className="d-title">{demo.requirements.title}</p>
        <div className="d-card d-list">
          {demo.requirements.items.map((item, index) => {
            const Icon = icons[index];
            return (
              <p key={item} className="d-in" style={at(250 + index * 350)}>
                <span className="d-icon">
                  <Icon />
                </span>
                {item}
              </p>
            );
          })}
        </div>
        <Button press={3200}>{demo.requirements.action}</Button>
      </div>
    </>
  );
}

function Identity() {
  return (
    <>
      <AppBar />
      <div className="d-center">
        <p className="d-title">{demo.identity.title}</p>
        <p className="d-muted">{demo.identity.hint}</p>
        <div className="d-camera">
          <svg viewBox="0 0 120 90">
            <circle cx="60" cy="36" r="17" />
            <path d="M26 90c2-22 16-33 34-33s32 11 34 33z" />
          </svg>
          <span className="d-scan" />
          <span className="d-flash" style={at(2200)} />
        </div>
        <Button press={2100}>{demo.identity.action}</Button>
        <p className="d-ok d-in" style={at(2700)}>
          <Check />
          {demo.identity.done}
        </p>
      </div>
    </>
  );
}

function Checks() {
  const done = [2300, 4000, 6300, 6500];
  const { checks } = demo;
  return (
    <div className="d-center">
      <p className="d-title">{checks.title}</p>
      <div className="d-stepper">
        {checks.steps.map((step, index) => (
          <p key={step}>
            <span className="d-dot d-done" style={at(done[index])}>
              {index + 1}
            </span>
            {step}
          </p>
        ))}
      </div>
      <div className="d-card d-stack">
        <div className="d-window" style={at(0, { "--len": "2500ms" })}>
          <span className="d-icon">
            <Mic />
          </span>
          <p className="d-muted">{checks.phrasePrompt}</p>
          <p className="d-phrase">{checks.phrase}</p>
          <Wave />
          <p>
            <Typed text={checks.phrase} from={700} speed={70} />
          </p>
        </div>
        <div className="d-window" style={at(2500, { "--len": "1700ms" })}>
          <span className="d-icon">
            <Monitor />
          </span>
          <p className="d-ok d-in" style={at(3300)}>
            <Check />
            {checks.screen}
          </p>
        </div>
        <div className="d-in" style={at(4200)}>
          <p>{checks.calibration}</p>
          <div className="d-gaze">
            {[0, 1, 2, 3].map((corner) => (
              <span key={corner} className="d-dot d-done" style={at(4600 + corner * 420)}>
                <Check />
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

type ExamProps = { number: number; seconds: number; kind: string; next: number; children: ReactNode };

/** Marco de una pregunta: cronómetro, estado del monitoreo y hoja de respuestas. */
function Exam({ number, seconds, kind, next, children }: ExamProps) {
  const { exam } = demo;
  return (
    <>
      <div className="d-appbar d-exam">
        <strong>{exam.live}</strong>
        <span className="d-timer" style={{ "--from": seconds } as CSSProperties} />
        <span className="d-muted">
          {exam.question} {number} {exam.of} {exam.total}
        </span>
        <span className="d-chips">
          {exam.chips.map((chip) => (
            <span key={chip} className="d-chip ok">
              {chip}
            </span>
          ))}
        </span>
      </div>
      <div className="d-exam-body">
        <div>
          <span className="d-kind">{kind}</span>
          <div className="d-card d-question">{children}</div>
          <Button press={next} className="d-next">
            {exam.next}
          </Button>
        </div>
        <div className="d-card d-sheet">
          <strong>{exam.sheet}</strong>
          <div>
            {Array.from({ length: exam.total }, (_, index) => (
              <span
                key={index}
                className={cx("d-num", index < number - 1 && "on", index === number - 1 && "now")}
                style={index === number - 1 ? at(next - 700) : undefined}
              >
                {index + 1}
              </span>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}

function Fill() {
  const { fill } = demo;
  return (
    <Exam number={4} seconds={58} kind={fill.kind} next={3900}>
      <p className="d-muted">{fill.prompt}</p>
      <p className="d-sentence">
        {fill.before}{" "}
        <span className="d-blank">
          <span className="d-in" style={at(2400)}>
            {fill.options[fill.answer]}
          </span>
        </span>{" "}
        {fill.after}
      </p>
      <div className="d-options">
        {fill.options.map((option, index) => (
          <Button key={option} ghost press={index === fill.answer ? 2200 : undefined}>
            {"ABCD"[index]}. {option}
          </Button>
        ))}
      </div>
    </Exam>
  );
}

function Listening() {
  const { listening } = demo;
  return (
    <Exam number={5} seconds={51} kind={listening.kind} next={4100}>
      <div className="d-player">
        <Button press={700} className="d-play">
          <Play />
        </Button>
        <span className="d-track">
          <span className="d-fill" style={at(800, { "--len": "2300ms" })} />
        </span>
        <Wave />
      </div>
      <p className="d-muted">{listening.plays}</p>
      <p className="d-sentence">{listening.question}</p>
      <div className="d-options two">
        {listening.options.map((option, index) => (
          <Button key={option} ghost press={index === listening.answer ? 3200 : undefined}>
            {option}
          </Button>
        ))}
      </div>
    </Exam>
  );
}

function Speaking() {
  const { speaking } = demo;
  return (
    <Exam number={6} seconds={43} kind={speaking.kind} next={5400}>
      <p className="d-sentence">{speaking.question}</p>
      <div className="d-player">
        <Button press={600} className="d-play record">
          <Mic />
        </Button>
        <span className="d-rec d-in" style={at(800)}>
          {speaking.recording}
        </span>
        <Wave />
      </div>
      <p className="d-transcript">
        <Typed text={speaking.transcript} from={1200} speed={55} />
      </p>
    </Exam>
  );
}

function Grading() {
  const { grading } = demo;
  return (
    <>
      <AppBar />
      <div className="d-center">
        <span className="d-spinner" />
        <p className="d-title">{grading.title}</p>
        <div className="d-card d-bars">
          {placementTest.criteria.map((criterion, index) => (
            <p key={criterion.name}>
              <span>{criterion.name}</span>
              <span className="d-track">
                <span className="d-fill" style={at(300 + index * 350, { "--len": "900ms", "--to": grading.scores[index] / 100 })} />
              </span>
            </p>
          ))}
        </div>
        <p className="d-badge d-in" style={at(2900)}>
          {grading.result}
        </p>
      </div>
    </>
  );
}

function Level() {
  const { level } = demo;
  return (
    <>
      <AppBar />
      <div className="d-center">
        <div className="d-stepper">
          {level.steps.map((step, index) => (
            <p key={step}>
              <span className="d-dot d-done" style={at(index * 200)}>
                <Check />
              </span>
              {step}
            </p>
          ))}
        </div>
        <p className="d-title">{level.title}</p>
        <div className="d-ring">
          <svg viewBox="0 0 100 100">
            <circle className="d-ring-track" cx="50" cy="50" r="46" />
            <circle className="d-ring-line" cx="50" cy="50" r="46" pathLength="100" />
          </svg>
          <strong className="d-pop" style={at(1300)}>
            {level.value}
          </strong>
        </div>
        <p>
          <strong>{level.band}</strong>. {level.scoreLabel} <strong className="d-count" style={at(600, { "--to": level.score })} />
        </p>
        <Button press={3900}>
          <Download />
          {level.action}
        </Button>
      </div>
    </>
  );
}

// Vértice del radar para la destreza `index` de cinco, con radio 0–100.
const point = (index: number, radius: number) => {
  const angle = (index * 2 * Math.PI) / 5 - Math.PI / 2;
  return [100 + Math.cos(angle) * radius * 0.8, 100 + Math.sin(angle) * radius * 0.8];
};
const polygon = (radii: number[]) => radii.map((radius, index) => point(index, radius).join(",")).join(" ");

function Profile() {
  const { profile } = demo;
  const lowest = Math.min(...profile.skills.map((skill) => skill.score));
  return (
    <>
      <AppBar />
      <div className="d-center">
        <p className="d-title">{profile.title}</p>
        <div className="d-profile">
          <svg viewBox="0 0 200 190" className="d-radar">
            {[25, 50, 75, 100].map((ring) => (
              <polygon key={ring} points={polygon(profile.skills.map(() => ring))} />
            ))}
            <polygon className="d-area" points={polygon(profile.skills.map((skill) => skill.score))} />
          </svg>
          <div className="d-skills">
            {profile.skills.map((skill, index) => (
              <p key={skill.name} className="d-card d-in" style={at(500 + index * 220)}>
                <span>{skill.name}</span>
                {skill.score === lowest && <em>{profile.weakest}</em>}
                <strong className="d-count" style={at(500 + index * 220, { "--to": skill.score })} />
              </p>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}

function Route() {
  const { path } = demo;
  return (
    <>
      <AppBar />
      <div className="d-center">
        <p className="d-title small">{path.title}</p>
        <div className="d-card d-bands">
          <div>
            {path.rows.map((row) => (
              <span key={row}>{row}</span>
            ))}
          </div>
          {path.bands.map((band, index) => (
            <div key={band.range} className={cx(index === path.current && "current")} style={at(900)}>
              <span>{band.range}</span>
              <span>{band.cefr}</span>
              <span>{band.clb}</span>
            </div>
          ))}
        </div>
        <p className="d-title small d-in" style={at(1500)}>
          {path.routeTitle}
        </p>
        <div className="d-courses">
          {path.courses.map((course, index) => (
            <div key={course} className="d-card d-in" style={at(1800 + index * 300)}>
              <p>{course}</p>
              <Button press={index === 0 ? 4200 : undefined}>{path.action}</Button>
            </div>
          ))}
        </div>
        <p className="d-ok d-in" style={at(3000)}>
          <QrCode />
          {path.certificate}
        </p>
      </div>
    </>
  );
}

export const scenes: Record<DemoScene, () => ReactNode> = {
  requirements: Requirements,
  identity: Identity,
  checks: Checks,
  fill: Fill,
  listening: Listening,
  speaking: Speaking,
  grading: Grading,
  level: Level,
  profile: Profile,
  path: Route,
};
