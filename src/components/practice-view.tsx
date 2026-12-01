"use client"

import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import {
  formatClock,
  heart,
  sectionParagraphs,
  sections,
} from "@/lib/discours"
import { cn } from "cn"
import { useEffect, useState } from "react"

const targets = [8, 10, 12] as const

export function PracticeView({
  short,
  onOpenScript,
}: {
  short: boolean
  onOpenScript: (sectionId: string) => void
}) {
  const [target, setTarget] = useState<(typeof targets)[number]>(10)
  const [running, setRunning] = useState(false)
  const [elapsed, setElapsed] = useState(0)
  const [index, setIndex] = useState(0)
  const [shown, setShown] = useState(0)
  const [glances, setGlances] = useState(0)

  useEffect(() => {
    if (!running) return
    const id = window.setInterval(() => {
      setElapsed((value) => value + 1)
    }, 1000)
    return () => window.clearInterval(id)
  }, [running])

  const section = sections[index]
  const paragraphs = sectionParagraphs(section, short)
  const visible = Math.min(shown, paragraphs.length)
  const latest = visible > 0 ? paragraphs[visible - 1] : null
  const overtime = elapsed > target * 60
  const progress = Math.min(
    100,
    ((index + visible / Math.max(paragraphs.length, 1)) / sections.length) * 100
  )

  function goTo(next: number) {
    setIndex(next)
    setShown(0)
  }

  function reveal() {
    if (shown >= paragraphs.length) return
    setShown((value) => value + 1)
    setGlances((value) => value + 1)
  }

  return (
    <div className="mx-auto max-w-3xl">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-[11px] tracking-[0.18em] text-gold uppercase">
            Sans le texte
          </p>
          <h2 className="mt-1 font-serif text-4xl tracking-tight">À l&apos;oral</h2>
        </div>
        <p className="max-w-sm text-sm leading-relaxed text-muted-foreground">
          Debout. La feuille ne porte que les mots-clés. Chaque phrase affichée
          compte comme un coup d&apos;œil.
        </p>
      </div>

      <div className="mt-8 flex flex-wrap items-center gap-2">
        {targets.map((minutes) => (
          <Button
            key={minutes}
            variant={target === minutes ? "default" : "outline"}
            onClick={() => setTarget(minutes)}
            aria-pressed={target === minutes}
          >
            {minutes} min
          </Button>
        ))}
        <Button
          variant="secondary"
          onClick={() => setRunning((value) => !value)}
        >
          {running ? "Pause" : elapsed === 0 ? "Commencer" : "Reprendre"}
        </Button>
        <Button
          variant="ghost"
          onClick={() => {
            setRunning(false)
            setElapsed(0)
            setIndex(0)
            setShown(0)
            setGlances(0)
          }}
        >
          Remettre à zéro
        </Button>
      </div>

      <div className="mt-8 rounded-2xl bg-card px-5 py-6 ring-1 ring-foreground/10 sm:px-8">
        <div className="flex items-baseline justify-between gap-4">
          <p
            className={cn(
              "font-serif text-6xl tabular-nums tracking-tight",
              overtime && "text-rust"
            )}
          >
            {formatClock(elapsed)}
          </p>
          <p className="text-sm text-muted-foreground tabular-nums">
            sur {target}:00
            <span className="mt-1 block text-right">
              {glances} coup{glances > 1 ? "s" : ""} d&apos;œil
            </span>
          </p>
        </div>
        <Progress value={progress} className="mt-4" />
        {overtime ? (
          <p className="mt-3 text-sm text-rust">
            Le temps est passé. S&apos;il te reste la partie 3, va au mensonge
            et à la conclusion. Ne sacrifie pas la réponse.
          </p>
        ) : null}
      </div>

      <div className="mt-4 flex gap-2 overflow-x-auto pb-1">
        {sections.map((item, itemIndex) => (
          <Button
            key={item.id}
            variant={itemIndex === index ? "default" : "outline"}
            className="shrink-0"
            onClick={() => goTo(itemIndex)}
          >
            {item.index}
          </Button>
        ))}
      </div>

      <section className="mt-6">
        <p className="text-[11px] tracking-[0.18em] text-muted-foreground uppercase">
          {section.index}
        </p>
        <h3 className="mt-1 font-serif text-3xl">{section.title}</h3>
        <p className="mt-3 text-sm leading-relaxed text-foreground/80">
          {section.intention}
        </p>
        <ul className="mt-5 flex flex-wrap gap-2">
          {section.cues.map((cue) => (
            <li
              key={cue}
              className="rounded-full bg-secondary px-4 py-2 font-serif text-lg"
            >
              {cue}
            </li>
          ))}
        </ul>
        <p className="mt-4 text-sm text-muted-foreground">{section.voice}</p>
      </section>

      <div className="mt-8 min-h-40">
        {latest ? (
          <blockquote className="border-l-2 border-rust/80 pl-4">
            <p className="text-[11px] tracking-[0.16em] text-rust uppercase">
              Coup d&apos;œil {visible} sur {paragraphs.length}
            </p>
            <p className="mt-2 font-serif text-2xl leading-snug">{latest.text}</p>
          </blockquote>
        ) : (
          <p className="font-serif text-2xl leading-snug text-muted-foreground">
            Les mots-clés suffisent. L&apos;attaque, la question et la thèse
            finale se disent sans écran.
          </p>
        )}
      </div>

      <div className="mt-6 flex flex-wrap gap-2">
        {visible < paragraphs.length ? (
          <Button onClick={reveal}>
            {visible === 0 ? "Je ne sais plus comment commencer" : "Phrase suivante"}
          </Button>
        ) : null}
        {index < sections.length - 1 ? (
          <Button variant="outline" onClick={() => goTo(index + 1)}>
            Partie suivante
          </Button>
        ) : null}
        <Button variant="ghost" onClick={() => onOpenScript(section.id)}>
          Revoir cette partie
        </Button>
      </div>

      <section className="mt-12 border-t border-border pt-8">
        <h3 className="font-serif text-2xl">Par cœur, et rien d&apos;autre</h3>
        <ul className="mt-4 space-y-3">
          {heart.map((line) => (
            <li key={line} className="text-sm leading-relaxed">
              {line}
            </li>
          ))}
        </ul>
      </section>
    </div>
  )
}
