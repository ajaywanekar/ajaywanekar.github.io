"use client";

import { useEffect, useRef, useState, type PointerEvent, type RefObject } from "react";

/* ---------- shared helpers ---------- */

const reducedMotion = () => typeof window !== "undefined" && matchMedia("(prefers-reduced-motion: reduce)").matches;

/** True once (and while) the element is on screen. */
function useInView<T extends Element>(ref: RefObject<T | null>, threshold = 0.3) {
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold });
    io.observe(el);
    return () => io.disconnect();
  }, [ref, threshold]);
  return inView;
}

/* ---------- 1. Live pipeline: channel -> platform -> answer ---------- */

export type Channel = {
  label: string;
  note: string;
  example: string;
  input: string;
  intent: string;
  retrieval: string;
  reply: string;
};

const STAGE_MS = 1100;
const LAST_STAGE = 4; // 0: message arrives, 1-3: the three steps, 4: hold before the next channel

export function Pipeline({ channels, flow }: { channels: Channel[]; flow: string[] }) {
  const rootRef = useRef<HTMLDivElement>(null);
  const inView = useInView(rootRef);
  const [active, setActive] = useState(0);
  const [stage, setStage] = useState(LAST_STAGE - 1);
  const [auto, setAuto] = useState(true);
  const [paused, setPaused] = useState(false);

  // Walk through the stages; on autoplay, move to the next channel at the end.
  useEffect(() => {
    if (!inView || reducedMotion()) return;
    const t = setTimeout(() => {
      if (stage < LAST_STAGE) setStage(stage + 1);
      else if (auto && !paused) {
        setActive((a) => (a + 1) % channels.length);
        setStage(0);
      }
    }, stage === LAST_STAGE ? STAGE_MS * 2 : STAGE_MS);
    return () => clearTimeout(t);
  }, [stage, inView, auto, paused, channels.length]);

  const pick = (i: number) => {
    setAuto(false);
    setActive(i);
    setStage(reducedMotion() ? LAST_STAGE - 1 : 0);
  };

  const c = channels[active];
  const details = [`Intent: ${c.intent}`, `Hybrid search: ${c.retrieval}`, c.reply];

  return (
    <div
      ref={rootRef}
      onPointerEnter={() => setPaused(true)}
      onPointerLeave={() => setPaused(false)}
      className="mt-16"
    >
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-faint">
          <span className="mr-2 inline-block size-1.5 animate-pulse rounded-full bg-accent align-middle" />
          Live pipeline · pick a channel
        </p>
        <button
          type="button"
          onClick={() => {
            setAuto(!auto);
            if (!auto) setStage(0);
          }}
          className="rounded-full border border-line px-3 py-1 font-mono text-[10px] uppercase tracking-[0.18em] text-muted transition hover:border-accent/60 hover:text-accent"
        >
          {auto ? "Pause tour" : "Resume tour"}
        </button>
      </div>

      <div className="grid items-center gap-6 lg:grid-cols-[1fr_auto_1.1fr_auto_1fr]">
        {/* Channels */}
        <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1" role="tablist" aria-label="Channels">
          {channels.map((ch, i) => {
            const on = i === active;
            return (
              <li key={ch.label}>
                <button
                  type="button"
                  role="tab"
                  aria-selected={on}
                  onClick={() => pick(i)}
                  className={`group relative w-full overflow-hidden rounded-2xl border px-5 py-4 text-left backdrop-blur-sm transition duration-300 ${
                    on
                      ? "border-accent/70 bg-accent/10 shadow-[0_0_40px_rgb(122_167_255/0.18)]"
                      : "border-line bg-glass hover:border-accent/40 hover:bg-white/[0.05]"
                  }`}
                >
                  <span className="flex items-center justify-between gap-3">
                    <span className={on ? "text-accent" : "text-fg"}>{ch.label}</span>
                    <span
                      className={`size-2 shrink-0 rounded-full transition ${on ? "bg-accent shadow-[0_0_12px_#7aa7ff]" : "bg-faint/50"}`}
                    />
                  </span>
                  <span className="mt-0.5 block font-mono text-[10px] uppercase tracking-[0.14em] text-faint">{ch.note}</span>
                  {on && auto && !paused && (
                    <span
                      key={`${active}-bar`}
                      className="tour-fill absolute bottom-0 left-0 h-px bg-accent"
                      style={{ animationDuration: `${STAGE_MS * LAST_STAGE + STAGE_MS * 2}ms` }}
                    />
                  )}
                </button>
              </li>
            );
          })}
        </ul>

        <Beam on={stage <= 1} k={`a${active}`} />

        {/* Platform hub */}
        <div className="relative overflow-hidden rounded-3xl border border-accent/40 bg-glass p-7 backdrop-blur-sm sm:p-8">
          <div
            className="pointer-events-none absolute inset-0 opacity-60"
            style={{ background: "radial-gradient(circle at 50% 0%, rgb(122 167 255 / 0.22), transparent 70%)" }}
          />
          <div className="hub-ring pointer-events-none absolute -top-24 left-[calc(50%-6rem)] size-48 rounded-full border border-accent/20" />
          <p className="relative text-center font-mono text-[10px] uppercase tracking-[0.25em] text-accent">One platform</p>
          <p className="relative mt-3 text-center font-serif text-3xl leading-tight sm:text-4xl">Every conversation, in sync</p>
          <p className="relative mt-3 text-center text-sm leading-relaxed text-muted">
            Speech models, language models and the business&apos;s own knowledge, working together on every message.
          </p>

          <div key={active} className="msg-in relative mt-6 rounded-2xl border border-line bg-space/70 p-4">
            <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-faint">
              Example · {c.label} · {c.input}
            </p>
            <p className="mt-2 text-sm leading-relaxed text-fg">{c.example}</p>
            <div className="mt-3 flex gap-1.5" aria-hidden>
              {[1, 2, 3].map((s) => (
                <span
                  key={s}
                  className={`h-1 flex-1 rounded-full transition-colors duration-500 ${stage >= s ? "bg-accent" : "bg-line"}`}
                />
              ))}
            </div>
          </div>
        </div>

        <Beam on={stage >= 2} k={`b${active}-${stage >= 2}`} />

        {/* Steps */}
        <ol className="grid gap-3" aria-live="polite">
          {flow.map((f, i) => {
            const lit = stage >= i + 1;
            return (
              <li
                key={f}
                className={`rounded-2xl border px-5 py-4 transition duration-500 ${
                  lit ? "border-accent/50 bg-accent/[0.07]" : "border-line opacity-60"
                }`}
              >
                <div className="flex items-center gap-4">
                  <span className={`font-mono text-[11px] ${lit ? "text-accent" : "text-faint"}`}>
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="text-fg">{f}</span>
                  {lit && <span className="ml-auto text-xs text-accent">✓</span>}
                </div>
                <p
                  className={`grid transition-all duration-500 ${lit ? "mt-2 grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}
                >
                  <span key={`${active}-${i}`} className="overflow-hidden pl-9 font-mono text-[11px] leading-relaxed text-muted">
                    {details[i]}
                  </span>
                </p>
              </li>
            );
          })}
        </ol>
      </div>
    </div>
  );
}

/** Connector with a travelling pulse: vertical on small screens, horizontal on large. */
function Beam({ on, k }: { on: boolean; k: string }) {
  return (
    <div aria-hidden className="flex justify-center">
      <div className={`relative h-10 w-px lg:h-px lg:w-16 ${on ? "bg-accent/50" : "bg-line"} transition-colors duration-500`}>
        {on && <span key={k} className="beam-dot absolute size-2 rounded-full bg-accent shadow-[0_0_14px_#7aa7ff]" />}
      </div>
    </div>
  );
}

/* ---------- 2. Count-up stats ---------- */

export function Stats({ stats }: { stats: { value: string; label: string }[] }) {
  const ref = useRef<HTMLDListElement>(null);
  const inView = useInView(ref, 0.5);
  return (
    <dl ref={ref} className={`mt-16 grid gap-px overflow-hidden rounded-3xl border border-line bg-line ${stats.length > 1 ? "sm:grid-cols-3" : ""}`}>
      {stats.map((s) => (
        <div key={s.label} className="group relative overflow-hidden bg-space p-6 transition-colors hover:bg-[#080b18] sm:p-8">
          <div className="pointer-events-none absolute -right-10 -bottom-10 size-32 rounded-full bg-accent/10 opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100" />
          <dt className="font-serif text-5xl leading-none sm:text-6xl">
            <CountUp value={s.value} start={inView} />
          </dt>
          <dd className="mt-3 text-sm leading-snug text-muted">{s.label}</dd>
        </div>
      ))}
    </dl>
  );
}

function CountUp({ value, start }: { value: string; start: boolean }) {
  const m = value.match(/^(\D*)(\d+)(.*)$/);
  const [n, setN] = useState(m ? Number(m[2]) : 0);
  const done = useRef(false);
  useEffect(() => {
    const parts = value.match(/^(\D*)(\d+)(.*)$/);
    if (!parts || !start || done.current || reducedMotion()) return;
    done.current = true;
    const target = Number(parts[2]);
    const t0 = performance.now();
    let raf = 0;
    const tick = (t: number) => {
      const p = Math.min(1, (t - t0) / 1400);
      setN(Math.round(target * (1 - Math.pow(1 - p, 3))));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      setN(target);
    };
  }, [start, value]);
  if (!m) return <>{value}</>;
  return (
    <>
      {m[1]}
      {n}
      {m[3]}
    </>
  );
}

/* ---------- 3. Capability cards with a cursor spotlight ---------- */

export function Capabilities({ items }: { items: { title: string; body: string; tags: string[] }[] }) {
  const move = (e: PointerEvent<HTMLElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--x", `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty("--y", `${e.clientY - r.top}px`);
  };
  return (
    <div className="mt-16 grid gap-6 md:grid-cols-2">
      {items.map((c, i) => (
        <article
          key={c.title}
          onPointerMove={move}
          className="group relative overflow-hidden rounded-3xl border border-line bg-glass p-7 backdrop-blur-sm transition duration-300 hover:-translate-y-1 hover:border-accent/40 sm:p-8"
        >
          <div
            className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
            style={{
              background: "radial-gradient(380px circle at var(--x, 50%) var(--y, 50%), rgb(122 167 255 / 0.14), transparent 60%)",
            }}
          />
          <p className="relative font-mono text-[10px] text-faint transition-colors group-hover:text-accent">
            {String(i + 1).padStart(2, "0")}
          </p>
          <h3 className="relative mt-2 font-serif text-3xl leading-tight">{c.title}</h3>
          <p className="relative mt-3 leading-relaxed text-muted">{c.body}</p>
          <ul className="relative mt-5 flex flex-wrap gap-2">
            {c.tags.map((t) => (
              <li
                key={t}
                className="rounded-full border border-line px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.12em] text-faint transition-colors duration-300 group-hover:border-accent/40 group-hover:text-accent"
              >
                {t}
              </li>
            ))}
          </ul>
        </article>
      ))}
    </div>
  );
}

/* ---------- 4. "How I led it" timeline ---------- */

const STEP_MS = 3800;

export function Journey({ steps }: { steps: { step: string; title: string; body: string }[] }) {
  const ref = useRef<HTMLOListElement>(null);
  const inView = useInView(ref, 0.4);
  const [active, setActive] = useState(0);
  const [auto, setAuto] = useState(true);

  useEffect(() => {
    if (!inView || !auto || reducedMotion()) return;
    const t = setTimeout(() => setActive((a) => (a + 1) % steps.length), STEP_MS);
    return () => clearTimeout(t);
  }, [active, inView, auto, steps.length]);

  return (
    <div className="mt-6">
      {/* Progress rail */}
      <div className="relative mb-4 hidden h-px bg-line md:block" aria-hidden>
        <div
          className="absolute inset-y-0 left-0 bg-accent transition-[width] duration-700 ease-out"
          style={{ width: `${((active + 0.5) / steps.length) * 100}%` }}
        />
        {steps.map((s, i) => (
          <span
            key={s.step}
            className={`absolute top-1/2 size-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full border transition duration-500 ${
              i <= active ? "border-accent bg-accent shadow-[0_0_12px_#7aa7ff]" : "border-line bg-space"
            }`}
            style={{ left: `${((i + 0.5) / steps.length) * 100}%` }}
          />
        ))}
      </div>

      <ol ref={ref} className="grid gap-px overflow-hidden rounded-3xl border border-line bg-line md:grid-cols-4">
        {steps.map((j, i) => {
          const on = i === active;
          return (
            <li key={j.step} className="bg-space">
              <button
                type="button"
                aria-current={on ? "step" : undefined}
                onClick={() => {
                  setAuto(false);
                  setActive(i);
                }}
                className={`relative flex h-full w-full flex-col items-start justify-start overflow-hidden p-6 text-left transition duration-500 sm:p-7 ${
                  on ? "bg-accent/[0.08]" : "hover:bg-white/[0.03]"
                }`}
              >
                <p className={`font-mono text-[11px] transition-colors ${on || i < active ? "text-accent" : "text-faint"}`}>
                  {j.step}
                  {i < active && " ✓"}
                </p>
                <h4 className={`mt-2 font-serif text-3xl transition-colors duration-500 ${on ? "text-accent" : ""}`}>{j.title}</h4>
                <p className={`mt-3 text-sm leading-relaxed transition-opacity duration-500 ${on ? "text-fg/90" : "text-muted md:opacity-60"}`}>
                  {j.body}
                </p>
                {on && auto && inView && (
                  <span key={`fill-${active}`} className="tour-fill absolute bottom-0 left-0 h-0.5 bg-accent" style={{ animationDuration: `${STEP_MS}ms` }} />
                )}
              </button>
            </li>
          );
        })}
      </ol>
      <p className="mt-3 font-mono text-[10px] uppercase tracking-[0.2em] text-faint">
        {auto ? "Playing · click a step to explore" : (
          <button type="button" onClick={() => setAuto(true)} className="uppercase hover:text-accent">
            Replay the journey ↻
          </button>
        )}
      </p>
    </div>
  );
}
