import { useEffect, useId, useRef, useState, type CSSProperties } from "react";
import { cloud, type Dot } from "@cicea/ui/dots";

/**
 * Hero de estimación: aparece una nube de puntos durante un instante y se pregunta "¿Cuántos había?".
 *
 * Secuencia y tiempos:
 *   intro ─(Empezar)→ clearing 300 ms (la nube decorativa se comprime)
 *         → ready 600 ms (cruz de fijación)
 *         → show 1000 ms (los puntos se expanden en 180 ms y quedan visibles)
 *         → hiding 260 ms (los puntos se comprimen)
 *         → ask (pregunta) ─(Responder)→ result (recta numérica que aparece punto por punto)
 *   "Saltar el juego" lleva a `skipped` (explicación) desde cualquier paso.
 * Con prefers-reduced-motion las animaciones se anulan en CSS; los tiempos de la tarea se mantienen.
 */

const W = 600;
const H = 400;
const CLEAR_MS = 300;
const READY_MS = 600;
const SHOW_MS = 1000;
const HIDE_MS = 260;

type Phase = "intro" | "clearing" | "ready" | "show" | "hiding" | "ask" | "result" | "skipped";

const copy = {
  es: {
    eyebrow: "Probá tu sentido numérico",
    title: "¿Cuántos puntos hay?",
    lead: "Vas a ver una nube de puntos durante un segundo. No da tiempo a contarlos: respondé lo que te parezca.",
    start: "Empezar",
    skip: "Saltar el juego",
    ready: "Mirá el recuadro…",
    showing: "Se muestran puntos durante un segundo.",
    ask: "¿Cuántos había?",
    askHint: "Escribí un número y presioná Enter.",
    answer: "Responder",
    you: "Tu respuesta",
    real: "Había",
    close: ["¡Muy cerca!", "Bastante cerca", "Lejos, y es lo más normal"],
    diff: (p: number) => `Te desviaste un ${p}%.`,
    exactTitle: "¡Exacto!",
    exact: "Le acertaste justo: eso es poco frecuente sin contar.",
    under: "Subestimaste, como hace la mayoría de la gente con cantidades grandes.",
    over: "Sobreestimaste.",
    ansTitle: "Eso que usaste se llama Sistema Numérico Aproximado",
    ans: "Es la intuición de las cantidades que tenemos desde bebés, sin contar. Su precisión se relaciona con el aprendizaje de la matemática en la escuela, y es una de las cosas que estudiamos.",
    research: "Conocé nuestra investigación",
    again: "Probar otra vez",
    stageLabel: "Nube de puntos",
    stageIdle: "Recuadro del juego",
    trial: "Ensayo de estimación · 1 segundo",
  },
  en: {
    eyebrow: "Try your number sense",
    title: "How many dots are there?",
    lead: "You'll see a cloud of dots for one second. There's no time to count: just give your best guess.",
    start: "Start",
    skip: "Skip the game",
    ready: "Watch the box…",
    showing: "Dots are shown for one second.",
    ask: "How many were there?",
    askHint: "Type a number and press Enter.",
    answer: "Answer",
    you: "Your answer",
    real: "There were",
    close: ["Very close!", "Fairly close", "Far off, and that's perfectly normal"],
    diff: (p: number) => `You were off by ${p}%.`,
    exactTitle: "Spot on!",
    exact: "You got it exactly: that's rare without counting.",
    under: "You underestimated, like most people do with large quantities.",
    over: "You overestimated.",
    ansTitle: "What you just used is called the Approximate Number System",
    ans: "It's the intuitive sense of quantity we have from infancy, without counting. Its precision is linked to how children learn mathematics at school, and it's one of the things we study.",
    research: "Explore our research",
    again: "Try again",
    stageLabel: "Cloud of dots",
    stageIdle: "Game area",
    trial: "Estimation trial · 1 second",
  },
} as const;
type Copy = (typeof copy)["es" | "en"];

interface Props {
  lang: "es" | "en";
  researchHref: string;
}

const delay = (ms: number) => ({ "--d": `${ms}ms` }) as CSSProperties;

export default function EstimationHero({ lang, researchHref }: Props) {
  const t = copy[lang];
  const [phase, setPhase] = useState<Phase>("intro");
  /** Qué se está yendo durante `clearing`: la presentación del juego (recuadro) o la recta del resultado */
  const [from, setFrom] = useState<"idle" | "result">("idle");
  const [dots, setDots] = useState<Dot[]>([]);
  const [guess, setGuess] = useState("");
  const [answer, setAnswer] = useState<number | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const resultRef = useRef<HTMLHeadingElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const inputId = useId();
  const hintId = useId();

  useEffect(() => {
    const next: Partial<Record<Phase, [Phase, number]>> = {
      clearing: ["ready", CLEAR_MS],
      ready: ["show", READY_MS],
      show: ["hiding", SHOW_MS],
      hiding: ["ask", HIDE_MS],
    };
    const step = next[phase];
    if (step) {
      const id = setTimeout(() => setPhase(step[0]), step[1]);
      return () => clearTimeout(id);
    }
    if (phase === "ask") inputRef.current?.focus();
    if (phase === "result" || phase === "skipped") resultRef.current?.focus();
  }, [phase]);

  function start() {
    const n = 14 + Math.floor(Math.random() * 46); // 14–59
    setFrom(phase === "result" ? "result" : "idle");
    setDots(cloud(n, { w: W, h: H }));
    setGuess("");
    setPhase("clearing");
    // En celular el recuadro queda arriba del botón: lo traemos a la vista antes de mostrar los puntos
    // (la transición + la cruz de fijación dan 900 ms de margen)
    const stage = stageRef.current;
    if (stage) {
      const r = stage.getBoundingClientRect();
      if (r.top < 0 || r.bottom > window.innerHeight) {
        const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        stage.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "center" });
      }
    }
  }

  function submit(e: React.FormEvent) {
    e.preventDefault();
    const g = parseInt(guess, 10);
    if (!Number.isFinite(g) || g < 0) {
      inputRef.current?.focus();
      return;
    }
    setAnswer(g);
    setPhase("result");
  }

  const n = dots.length;
  const err = answer === null || n === 0 ? 0 : Math.round((Math.abs(answer - n) / n) * 100);
  // Acierto exacto: se compara la respuesta, no el % redondeado
  const exact = answer !== null && answer === n;
  const verdict = exact ? t.exactTitle : err <= 10 ? t.close[0] : err <= 25 ? t.close[1] : t.close[2];
  const playing = phase === "ready" || phase === "show" || phase === "hiding";
  const leavingResult = phase === "clearing" && from === "result";

  // Qué bloque de texto se muestra; al cambiar de clave el bloque nuevo entra expandiéndose
  const textKey =
    phase === "ask" ? "ask"
    : phase === "result" || leavingResult ? "result"
    : phase === "skipped" ? "skipped"
    : "play";

  const status =
    phase === "ready" ? t.ready
    : phase === "show" ? t.showing
    : phase === "ask" ? t.ask
    : phase === "result" ? verdict
    : "";

  return (
    <section aria-labelledby="hero-title" className="relative grid h-full items-center gap-6 px-6 py-[clamp(1.25rem,4svh,3.5rem)] md:gap-10 md:px-10 md:landscape:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] md:landscape:gap-12 lg:gap-16">
      <p className="sr-only" aria-live="polite">{status}</p>

      {/* Texto */}
      <div className="order-2 md:landscape:order-1">
        <div key={textKey} className={leavingResult ? "panel-out" : "panel-in"}>
          {textKey === "play" && (
            <>
              <p className="eyebrow">{t.eyebrow}</p>
              <h1 id="hero-title" className="mt-3 text-display">{t.title}</h1>
              {phase !== "intro" && (
                <p className="mt-5 max-w-prose text-lead text-ink-soft">
                  {phase === "ready" || phase === "clearing" ? t.ready : t.showing}
                </p>
              )}
              {(playing || phase === "clearing") && (
                <button type="button" onClick={() => setPhase("skipped")} className="btn-link mt-8">{t.skip}</button>
              )}
            </>
          )}

          {textKey === "ask" && (
            <form onSubmit={submit}>
              <h1 id="hero-title" className="sr-only">{t.title}</h1>
              <label htmlFor={inputId} className="block font-display text-h1">{t.ask}</label>
              <p id={hintId} className="mt-2 text-ink-soft">{t.askHint}</p>
              <div className="mt-5 flex flex-wrap gap-3">
                <input
                  ref={inputRef}
                  id={inputId}
                  aria-describedby={hintId}
                  type="number"
                  inputMode="numeric"
                  min={0}
                  max={999}
                  required
                  value={guess}
                  onChange={(e) => setGuess(e.target.value)}
                  className="on-paper font-tabular w-36 rounded-xl border-2 border-transparent bg-card px-4 py-3 text-3xl focus:border-ink focus:outline-none"
                />
                <button type="submit" className="btn-primary">{t.answer}</button>
              </div>
              <button type="button" onClick={() => setPhase("skipped")} className="btn-link mt-4">{t.skip}</button>
            </form>
          )}

          {textKey === "result" && answer !== null && (
            <div>
              <p className="eyebrow">{t.eyebrow}</p>
              <h1 id="hero-title" ref={resultRef} tabIndex={-1} className="mt-3 text-h1 focus:outline-none">{verdict}</h1>
              <dl className="mt-6 flex gap-10">
                <div className="panel-in" style={delay(120)}>
                  <dt className="text-sm text-ink-soft">{t.you}</dt>
                  <dd className="font-tabular text-5xl font-medium">{answer}</dd>
                </div>
                <div className="panel-in" style={delay(240)}>
                  <dt className="text-sm text-ink-soft">{t.real}</dt>
                  <dd className="font-tabular text-5xl font-medium text-group">{n}</dd>
                </div>
              </dl>
              <p className="mt-4 text-ink-soft">
                {exact ? t.exact : `${t.diff(err)} ${answer < n ? t.under : t.over}`}
              </p>
              <div className="panel-in" style={delay(360)}>
                <Explainer t={t} researchHref={researchHref} />
              </div>
              <button type="button" onClick={start} className="btn-secondary mt-6">{t.again}</button>
            </div>
          )}

          {textKey === "skipped" && (
            <div>
              <h1 id="hero-title" ref={resultRef} tabIndex={-1} className="text-h1 focus:outline-none">{t.ansTitle}</h1>
              <p className="mt-5 max-w-prose text-lead text-ink-soft">{t.ans}</p>
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <a href={researchHref} className="btn-primary">{t.research} <span aria-hidden="true">→</span></a>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Escenario */}
      <div ref={stageRef} className="hero-stage order-1 scroll-mt-4 md:landscape:order-2">
        <p className="mb-3 flex items-center gap-2 font-tabular text-sm text-ink-soft" aria-hidden="true">
          <span className="size-2 rounded-full bg-white" />
          {t.trial}
        </p>
        <div className="relative">
        {/* Tarjeta fantasma detrás: da profundidad al recuadro */}
        <div aria-hidden="true" className="absolute inset-0 translate-x-3 translate-y-3 rotate-[2.5deg] rounded-card bg-white/15" />
        {/* @container: la presentación de adentro se dimensiona según el ancho del recuadro, no de la pantalla */}
        <div className="@container on-paper relative overflow-hidden rounded-card bg-card shadow-[0_30px_60px_-30px_rgb(31_26_23/0.55)]">
          <svg
            viewBox={`0 0 ${W} ${H}`}
            className="block h-auto w-full"
            role="img"
            aria-label={phase === "show" ? t.stageLabel : t.stageIdle}
          >
            {/* Cruz de fijación */}
            {phase === "ready" && (
              <g className="fill-ink-soft dot-in">
                <rect x={W / 2 - 1.5} y={H / 2 - 12} width={3} height={24} rx={1.5} />
                <rect x={W / 2 - 12} y={H / 2 - 1.5} width={24} height={3} rx={1.5} />
              </g>
            )}

            {/* Estímulo: aparición casi instantánea, desaparición comprimiéndose */}
            {(phase === "show" || phase === "hiding") &&
              dots.map((d, i) => (
                <circle
                  key={`dot-${i}`}
                  cx={d.x}
                  cy={d.y}
                  r={d.r}
                  fill={d.color}
                  className={phase === "show" ? "dot-in fast" : "dot-out"}
                  style={delay(phase === "show" ? (i % 5) * 15 : (i % 6) * 10)}
                />
              ))}

            {phase === "ask" && (
              <text x={W / 2} y={H / 2 + 26} textAnchor="middle" className="dot-in fill-line font-display" fontSize="96">?</text>
            )}
            {(phase === "result" || leavingResult) && answer !== null && (
              <NumberLine n={n === 0 ? 1 : n} guess={answer} t={t} leaving={leavingResult} />
            )}
          </svg>
          {/*
            Presentación del juego dentro del recuadro, sin puntos: así nadie confunde una nube de ejemplo
            con la que hay que estimar. Los únicos puntos que aparecen acá son los del ensayo.
          */}
          {(phase === "intro" || phase === "skipped" || (phase === "clearing" && from === "idle")) && (
            <div className={`absolute inset-0 flex flex-col items-center justify-center gap-[clamp(0.4rem,3.5cqi,1.5rem)] p-[clamp(0.6rem,4cqi,2rem)] text-center ${phase === "clearing" ? "panel-out" : "panel-in"}`}>
              <p className="max-w-[26rem] text-[length:clamp(0.8rem,5cqi,1.3rem)] leading-snug text-ink-soft">{t.lead}</p>
              {/* En recuadros chicos (celulares bajos) botón y enlace más compactos, para que entren en una fila */}
              <div className="flex flex-wrap items-center justify-center gap-x-[clamp(0.6rem,4cqi,1.25rem)] gap-y-2">
                <button type="button" onClick={start} className="btn-primary @max-[20rem]:px-4 @max-[20rem]:py-2 @max-[20rem]:text-sm">{t.start}</button>
                {phase !== "skipped" && (
                  <button type="button" onClick={() => setPhase("skipped")} className="btn-link @max-[20rem]:text-sm">{t.skip}</button>
                )}
              </div>
            </div>
          )}
        </div>
        </div>
      </div>
    </section>
  );
}

function Explainer({ t, researchHref }: { t: Copy; researchHref: string }) {
  return (
    <div className="mt-6 border-l-4 border-group pl-4">
      <p className="font-display text-h3">{t.ansTitle}</p>
      <p className="mt-1 text-ink-soft">{t.ans}</p>
      <a href={researchHref} className="mt-2 inline-block font-semibold text-group underline-offset-4 hover:underline">
        {t.research} <span aria-hidden="true">→</span>
      </a>
    </div>
  );
}

/** Resultado como recta numérica de puntos: se arma punto por punto y se comprime al volver a jugar. */
function NumberLine({ n, guess, t, leaving }: { n: number; guess: number; t: Copy; leaving: boolean }) {
  const max = Math.max(10, Math.ceil((Math.max(n, guess) * 1.25) / 10) * 10);
  const x0 = 60;
  const x1 = W - 60;
  const y = H / 2 + 20;
  const pos = (v: number) => x0 + (Math.min(v, max) / max) * (x1 - x0);
  const ticks = Array.from({ length: 11 }, (_, i) => Math.round((max / 10) * i));
  const cls = leaving ? "dot-out" : "dot-in";
  return (
    <g>
      <line x1={x0} x2={x1} y1={y} y2={y} className={`stroke-line ${leaving ? "dot-out" : "panel-in"}`} strokeWidth={3} strokeLinecap="round" />
      {ticks.map((v, i) => (
        <g key={i} className={cls} style={delay(leaving ? 0 : i * 45)}>
          <circle cx={pos(v)} cy={y} r={3 + i * 0.5} className="fill-line" />
          {i % 2 === 0 && (
            <text x={pos(v)} y={y + 40} textAnchor="middle" fontSize="21" className="fill-ink-soft font-tabular">{v}</text>
          )}
        </g>
      ))}
      <line x1={pos(n)} x2={pos(guess)} y1={y - 56} y2={y - 56} className={`stroke-ink-soft ${cls}`} style={delay(leaving ? 0 : 700)} strokeWidth={2} strokeDasharray="3 5" />
      <g className={cls} style={delay(leaving ? 0 : 520)}>
        <circle cx={pos(n)} cy={y} r={14} className="fill-group" />
        <text x={pos(n)} y={y - 74} textAnchor="middle" fontSize="23" className="fill-group font-tabular" fontWeight={600}>{t.real}: {n}</text>
        <line x1={pos(n)} x2={pos(n)} y1={y - 64} y2={y - 16} className="stroke-group" strokeWidth={2} />
      </g>
      <g className={cls} style={delay(leaving ? 0 : 620)}>
        <circle cx={pos(guess)} cy={y} r={10} fill="none" className="stroke-ink" strokeWidth={3} />
        <text x={pos(guess)} y={y + 78} textAnchor="middle" fontSize="23" className="fill-ink font-tabular" fontWeight={600}>{t.you}: {guess}</text>
      </g>
    </g>
  );
}
