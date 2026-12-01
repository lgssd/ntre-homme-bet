"use client"

import { criteria, heart, passes } from "@/lib/discours"
import { cn } from "cn"
import { useSyncExternalStore } from "react"

const storageKey = "hybride-criteres"

let listeners: Array<() => void> = []

function emit() {
  for (const listener of listeners) listener()
}

function subscribe(listener: () => void) {
  listeners = [...listeners, listener]
  return () => {
    listeners = listeners.filter((item) => item !== listener)
  }
}

function getSnapshot() {
  return window.localStorage.getItem(storageKey) ?? "[]"
}

function getServerSnapshot() {
  return "[]"
}

function parseChecked(raw: string) {
  try {
    const parsed: unknown = JSON.parse(raw)
    if (!Array.isArray(parsed)) return []
    return parsed.filter((item) => typeof item === "string")
  } catch {
    return []
  }
}

function writeChecked(next: string[]) {
  window.localStorage.setItem(storageKey, JSON.stringify(next))
  emit()
}

export function RubricView() {
  const raw = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot)
  const checked = parseChecked(raw)
  const total = criteria.reduce((sum, criterion) => sum + criterion.checks.length, 0)

  function toggle(id: string) {
    const next = checked.includes(id)
      ? checked.filter((item) => item !== id)
      : [...checked, id]
    writeChecked(next)
  }

  return (
    <div className="mx-auto max-w-3xl">
      <p className="text-[11px] tracking-[0.18em] text-gold uppercase">
        Ce que la note écoute
      </p>
      <h2 className="mt-1 font-serif text-4xl tracking-tight">Le barème</h2>
      <p className="mt-4 max-w-2xl leading-relaxed text-foreground/85">
        Maîtrise du sujet, réflexion personnelle, qualité de l&apos;expression,
        et l&apos;absence de lecture. Le reste, le temps, le regard, les
        supports, sert ces quatre-là. Coche après une passe debout, pas avant.
      </p>
      <p className="mt-3 text-sm text-muted-foreground tabular-nums">
        {checked.length} sur {total}, gardé sur cet appareil
      </p>

      <ol className="mt-8 space-y-4">
        {passes.map((pass, index) => (
          <li key={pass.title} className="flex gap-4">
            <span className="font-serif text-2xl text-gold tabular-nums">
              0{index + 1}
            </span>
            <div>
              <p className="font-medium">{pass.title}</p>
              <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                {pass.text}
              </p>
            </div>
          </li>
        ))}
      </ol>

      <div className="mt-10 space-y-8">
        {criteria.map((criterion) => (
          <section key={criterion.id}>
            <h3 className="font-serif text-2xl">{criterion.title}</h3>
            <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
              {criterion.weight}
            </p>
            <ul className="mt-3 space-y-2">
              {criterion.checks.map((check, index) => {
                const id = `${criterion.id}-${index}`
                const on = checked.includes(id)
                return (
                  <li key={id}>
                    <button
                      type="button"
                      aria-pressed={on}
                      onClick={() => toggle(id)}
                      className={cn(
                        "flex w-full gap-3 rounded-xl px-3 py-3 text-left text-sm leading-relaxed ring-1 ring-foreground/10",
                        on ? "bg-primary/15 text-foreground" : "bg-card text-foreground/85"
                      )}
                    >
                      <span
                        className={cn(
                          "mt-0.5 grid size-4 shrink-0 place-items-center rounded-sm border text-[10px]",
                          on
                            ? "border-gold bg-gold text-primary-foreground"
                            : "border-muted-foreground/40"
                        )}
                        aria-hidden
                      >
                        {on ? "✓" : ""}
                      </span>
                      {check}
                    </button>
                  </li>
                )
              })}
            </ul>
          </section>
        ))}
      </div>

      <section className="mt-10 border-t border-border pt-8">
        <h3 className="font-serif text-2xl">Les trois phrases qui ne se lisent pas</h3>
        <ul className="mt-4 space-y-3">
          {heart.map((line) => (
            <li key={line} className="font-serif text-lg leading-snug">
              {line}
            </li>
          ))}
        </ul>
      </section>
    </div>
  )
}
