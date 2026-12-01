"use client"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  formatClock,
  secondsForWords,
  sectionParagraphs,
  sectionWords,
  sections,
  slideById,
  vocabulary,
  type Tone,
} from "@/lib/discours"
import { cn } from "cn"
import { useEffect } from "react"

const toneText: Record<Tone, string> = {
  paper: "text-paper",
  moss: "text-moss",
  gold: "text-gold",
  rust: "text-rust",
}

const toneBorder: Record<Tone, string> = {
  paper: "border-paper/50",
  moss: "border-moss/60",
  gold: "border-gold/70",
  rust: "border-rust/70",
}

const pronunciations = [
  ["Cordyceps", "cor-di-sèps"],
  ["Naughty Dog", "naughti dogue"],
  ["Marlene", "mar-lène"],
  ["Lucioles", "le nom français des Fireflies"],
  ["Hybride", "articule la fin du mot, c'est ta thèse"],
]

export function ScriptView({
  short,
  focusId,
}: {
  short: boolean
  focusId: string | null
}) {
  useEffect(() => {
    if (!focusId) return
    document.getElementById(focusId)?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    })
  }, [focusId])

  return (
    <div className="grid min-w-0 gap-10 lg:grid-cols-[15rem_minmax(0,1fr)]">
      <nav className="no-print min-w-0 lg:sticky lg:top-6 lg:self-start">
        <p className="text-[11px] tracking-[0.18em] text-muted-foreground uppercase">
          Le fil du discours
        </p>
        <ol className="mt-3 flex w-full min-w-0 gap-2 overflow-x-auto pb-1 lg:block lg:space-y-1">
          {sections.map((section) => (
            <li key={section.id} className="shrink-0 lg:shrink">
              <a
                href={`#${section.id}`}
                className="flex min-w-40 items-baseline justify-between gap-3 rounded-lg bg-card px-3 py-2 ring-1 ring-foreground/10 hover:bg-secondary lg:min-w-0 lg:bg-transparent lg:ring-0 lg:hover:bg-card"
              >
                <span>
                  <span className={cn("block text-[11px]", toneText[section.tone])}>
                    {section.index}
                  </span>
                  <span className="font-serif text-base leading-tight">
                    {section.title}
                  </span>
                </span>
                <span className="shrink-0 text-xs text-muted-foreground tabular-nums">
                  {formatClock(secondsForWords(sectionWords(section, short)))}
                </span>
              </a>
            </li>
          ))}
        </ol>
        <p className="mt-4 px-2 text-xs leading-relaxed text-muted-foreground">
          Débit visé : 145 mots par minute, silences en plus. Les girafes
          demandent huit secondes de silence.
        </p>
      </nav>

      <div className="min-w-0 space-y-14">
        {sections.map((section) => {
          const paragraphs = sectionParagraphs(section, short)
          return (
            <article
              id={section.id}
              key={section.id}
              className="scroll-mt-24"
            >
              <header className="max-w-3xl">
                <p className={cn("text-[11px] tracking-[0.18em] uppercase", toneText[section.tone])}>
                  {section.index}
                </p>
                <h2 className="mt-1 font-serif text-4xl tracking-tight">
                  {section.title}
                </h2>
                <p className="mt-1 text-muted-foreground">{section.subtitle}</p>
                <p className="mt-4 max-w-2xl text-sm leading-relaxed text-foreground/80">
                  <span className="text-foreground">Voix. </span>
                  {section.voice}
                </p>
              </header>

              <div className="mt-8 max-w-3xl space-y-8">
                {paragraphs.map((paragraph) => {
                  const slide = paragraph.slideId
                    ? slideById(paragraph.slideId)
                    : undefined
                  return (
                    <div key={paragraph.id}>
                      <p className="font-serif text-[1.35rem] leading-[1.6] text-foreground">
                        {paragraph.text}
                      </p>
                      {paragraph.cut ? (
                        <p className="mt-3 text-xs leading-relaxed text-rust">
                          Premier passage à sauter s&apos;il reste moins de deux
                          minutes avant la conclusion. Garde-le si le cours tient
                          au jeu vidéo comme forme.
                        </p>
                      ) : null}
                      {paragraph.source ? (
                        <p className="mt-3 text-xs leading-relaxed text-muted-foreground">
                          {paragraph.source}
                        </p>
                      ) : null}
                      {slide ? (
                        <aside
                          className={cn(
                            "mt-4 border-l-2 pl-4",
                            toneBorder[section.tone]
                          )}
                        >
                          <p className={cn("text-[11px] tracking-[0.16em] uppercase", toneText[section.tone])}>
                            Diapo {slide.number} · à projeter sur ce passage
                          </p>
                          <p className="mt-1 font-serif text-lg">{slide.caption}</p>
                          <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                            {slide.say}
                          </p>
                        </aside>
                      ) : null}
                    </div>
                  )
                })}
              </div>

              <div className="mt-6 flex flex-wrap gap-2">
                {section.cues.map((cue) => (
                  <Badge key={cue} variant="outline">
                    {cue}
                  </Badge>
                ))}
              </div>
            </article>
          )
        })}

        <section className="max-w-3xl border-t border-border pt-10">
          <h2 className="font-serif text-3xl tracking-tight">Les mots, au sens où tu les emploies</h2>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted-foreground">
            Si le jury isole un mot, tu le définis en une phrase, avec Joel
            dedans. Pas de définition de dictionnaire.
          </p>
          <dl className="mt-6 space-y-5">
            {vocabulary.map((entry) => (
              <div key={entry.term}>
                <dt className="font-serif text-xl text-gold">{entry.term}</dt>
                <dd className="mt-1 text-sm leading-relaxed text-foreground/85">
                  {entry.gloss}
                </dd>
              </div>
            ))}
          </dl>
        </section>

        <section className="max-w-3xl">
          <h2 className="font-serif text-2xl">À prononcer sans trébucher</h2>
          <ul className="mt-4 grid gap-2 sm:grid-cols-2">
            {pronunciations.map(([word, how]) => (
              <li key={word} className="rounded-xl bg-card px-4 py-3 ring-1 ring-foreground/10">
                <span className="block font-serif text-lg">{word}</span>
                <span className="text-sm text-muted-foreground">{how}</span>
              </li>
            ))}
          </ul>
          <div className="mt-6">
            <Button
              variant="outline"
              onClick={() => window.print()}
            >
              Imprimer les fiches, pas le discours
            </Button>
          </div>
        </section>
      </div>
    </div>
  )
}
