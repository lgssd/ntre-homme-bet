"use client"

import { Button } from "@/components/ui/button"
import { slides, type Tone } from "@/lib/deck"
import { cn } from "cn"
import { useEffect, useState } from "react"

const wash: Record<Tone, string> = {
  paper: "from-paper/15",
  moss: "from-moss/20",
  gold: "from-gold/25",
  rust: "from-rust/25",
}

const ink: Record<Tone, string> = {
  paper: "text-paper",
  moss: "text-moss",
  gold: "text-gold",
  rust: "text-rust",
}

export function Deck() {
  const [index, setIndex] = useState(0)
  const total = slides.length
  const slide = slides[index]

  function go(next: number) {
    setIndex((next + total) % total)
  }

  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      if (event.key === "ArrowRight" || event.key === " ") {
        event.preventDefault()
        setIndex((current) => (current + 1) % total)
      }
      if (event.key === "ArrowLeft") {
        event.preventDefault()
        setIndex((current) => (current - 1 + total) % total)
      }
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [total])

  return (
    <main className="relative flex min-h-dvh flex-col">
      <div
        className={cn(
          "pointer-events-none absolute inset-0 bg-gradient-to-br to-transparent",
          wash[slide.tone]
        )}
      />

      <header className="relative flex items-center justify-between px-5 py-4 sm:px-8">
        <p className="text-[11px] tracking-[0.18em] text-muted-foreground uppercase">
          Entre homme et bête
        </p>
        <p className="font-serif text-sm tabular-nums text-muted-foreground">
          {index + 1}
          <span className="px-1">/</span>
          {total}
        </p>
      </header>

      <section className="relative mx-auto flex w-full max-w-6xl flex-1 flex-col justify-center px-5 pb-8 sm:px-8">
        <p className={cn("text-[11px] tracking-[0.18em] uppercase", ink[slide.tone])}>
          {slide.part}
        </p>
        <h1 className="mt-3 max-w-4xl font-serif text-4xl leading-[1.05] tracking-tight text-balance sm:text-6xl">
          {slide.title}
        </h1>

        <div className="mt-8 grid items-stretch gap-4 lg:grid-cols-[1.35fr_0.8fr] lg:gap-8">
          <figure className="flex min-h-56 flex-col justify-between rounded-3xl bg-card/80 p-6 ring-1 ring-foreground/10 sm:min-h-72 sm:p-8">
            <p className="text-[11px] tracking-[0.16em] text-muted-foreground uppercase">
              {slide.search ? "Image à trouver" : "Sur la diapo"}
            </p>
            <p className="mt-6 font-serif text-2xl leading-snug sm:text-3xl">
              {slide.image}
            </p>
            {slide.search ? (
              <p className="mt-6 text-sm text-muted-foreground">
                Cherche : {slide.search}
              </p>
            ) : null}
          </figure>

          <div className="flex items-end">
            <p className="font-serif text-2xl leading-snug text-balance sm:text-3xl">
              {slide.line}
            </p>
          </div>
        </div>
      </section>

      <footer className="relative flex items-center justify-between gap-4 px-5 py-4 sm:px-8">
        <div className="flex gap-1.5">
          {slides.map((item, itemIndex) => (
            <button
              key={item.id}
              type="button"
              aria-label={item.title}
              aria-current={itemIndex === index}
              onClick={() => setIndex(itemIndex)}
              className={cn(
                "h-1.5 rounded-full transition-all",
                itemIndex === index ? "w-8 bg-gold" : "w-2 bg-foreground/25"
              )}
            />
          ))}
        </div>
        <div className="flex gap-2">
          <Button variant="outline" onClick={() => go(index - 1)} aria-label="Diapo précédente">
            Précédent
          </Button>
          <Button onClick={() => go(index + 1)} aria-label="Diapo suivante">
            Suivant
          </Button>
        </div>
      </footer>
    </main>
  )
}
