"use client"

import { PracticeView } from "@/components/practice-view"
import { QuestionsView } from "@/components/questions-view"
import { RubricView } from "@/components/rubric-view"
import { ScriptView } from "@/components/script-view"
import { SlidesView } from "@/components/slides-view"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  fil,
  formatClock,
  heart,
  problematique,
  secondsForWords,
  sections,
  totalWords,
} from "@/lib/discours"
import { useState } from "react"

const steps = [
  "Lis le texte une fois à voix haute, chronomètre en marche.",
  "Passe à « À l'oral ». Les mots-clés seulement. Debout, loin de l'écran.",
  "Fais-toi poser les trois questions, texte fermé.",
]

export function Studio() {
  const [tab, setTab] = useState("texte")
  const [short, setShort] = useState(false)
  const [focusId, setFocusId] = useState<string | null>(null)
  const words = totalWords(short)
  const duration = secondsForWords(words)

  return (
    <>
      <div className="no-print relative min-h-full">
        <div className="pointer-events-none absolute inset-0 -z-10">
          <div className="absolute inset-0 bg-[radial-gradient(900px_420px_at_0%_0%,oklch(0.45_0.06_75/0.22),transparent_55%)]" />
          <div className="absolute inset-0 bg-[radial-gradient(700px_480px_at_100%_0%,oklch(0.42_0.08_30/0.18),transparent_50%)]" />
        </div>

        <div className="mx-auto w-full max-w-6xl px-4 py-6 sm:px-6 sm:py-8">
          <header>
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="text-[11px] tracking-[0.2em] text-gold uppercase">
                  Français · arts · exposé oral
                </p>
                <h1 className="mt-2 font-serif text-4xl tracking-tight sm:text-5xl">
                  Entre homme et bête
                </h1>
                <p className="mt-2 max-w-xl text-sm leading-relaxed text-muted-foreground">
                  The Last of Us, Naughty Dog, 2013. Joel, l&apos;amour, et la
                  bête que cet amour autorise.
                </p>
              </div>
              <p className="text-right text-sm text-muted-foreground tabular-nums">
                <span className="block font-serif text-3xl text-foreground">
                  {formatClock(duration)}
                </span>
                {words} mots à dire
              </p>
            </div>

            <blockquote className="mt-6 max-w-3xl border-l-2 border-gold pl-4">
              <p className="font-serif text-xl leading-snug text-balance sm:text-2xl">
                {problematique}
              </p>
            </blockquote>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted-foreground">
              <span className="text-foreground">Le fil, si tu te perds. </span>
              {fil}
            </p>
          </header>

          <Tabs value={tab} onValueChange={setTab} className="mt-8 gap-8">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div className="min-w-0 overflow-x-auto">
                <TabsList variant="line" className="min-w-max">
                  <TabsTrigger value="texte">Texte</TabsTrigger>
                  <TabsTrigger value="diapos">Diapos</TabsTrigger>
                  <TabsTrigger value="oral">À l&apos;oral</TabsTrigger>
                  <TabsTrigger value="jury">Questions</TabsTrigger>
                  <TabsTrigger value="bareme">Barème</TabsTrigger>
                </TabsList>
              </div>
              {tab === "texte" || tab === "oral" ? (
                <Button
                  variant={short ? "default" : "outline"}
                  aria-pressed={short}
                  onClick={() => setShort((value) => !value)}
                >
                  {short ? "Passage manette masqué" : "Masquer le passage manette"}
                </Button>
              ) : null}
            </div>

            <TabsContent value="texte" className="min-w-0 outline-none">
              <ol className="mb-10 grid gap-3 sm:grid-cols-3">
                {steps.map((step, index) => (
                  <li
                    key={step}
                    className="rounded-xl bg-card/80 px-4 py-3 text-sm leading-relaxed ring-1 ring-foreground/10"
                  >
                    <span className="font-serif text-gold">0{index + 1}. </span>
                    {step}
                  </li>
                ))}
              </ol>
              <ScriptView short={short} focusId={focusId} />
            </TabsContent>
            <TabsContent value="diapos" className="min-w-0">
              <SlidesView />
            </TabsContent>
            <TabsContent value="oral" className="min-w-0">
              <PracticeView
                short={short}
                onOpenScript={(sectionId) => {
                  setFocusId(sectionId)
                  setTab("texte")
                }}
              />
            </TabsContent>
            <TabsContent value="jury" className="min-w-0">
              <QuestionsView />
            </TabsContent>
            <TabsContent value="bareme" className="min-w-0">
              <RubricView />
            </TabsContent>
          </Tabs>

          <footer className="mt-16 border-t border-border pt-6 text-xs leading-relaxed text-muted-foreground">
            Conducteur de travail pour un exposé sur le jeu The Last of Us
            (Naughty Dog, 2013). Les répliques sont traduites au plus près de
            l&apos;anglais du jeu, et signalées comme telles. Part II (2020)
            n&apos;ouvre que la fin. Aucune image du jeu n&apos;est incluse.
          </footer>
        </div>
      </div>

      <article className="print-sheet mx-auto max-w-3xl px-6 py-8 text-black">
        <p className="text-xs tracking-[0.16em] uppercase">Fiches d&apos;oral</p>
        <h1 className="mt-2 font-serif text-3xl">Entre homme et bête</h1>
        <p className="mt-3 text-sm">{problematique}</p>
        <p className="mt-2 text-sm">{fil}</p>
        <h2 className="mt-6 text-lg">Par cœur</h2>
        <ul className="mt-2 list-disc space-y-1 pl-5 text-sm">
          {heart.map((line) => (
            <li key={line}>{line}</li>
          ))}
        </ul>
        <ol className="mt-6 space-y-4">
          {sections.map((section) => (
            <li key={section.id}>
              <p className="text-xs uppercase">{section.index}</p>
              <p className="text-lg">{section.title}</p>
              <p className="text-sm">{section.cues.join(" · ")}</p>
            </li>
          ))}
        </ol>
      </article>
    </>
  )
}
