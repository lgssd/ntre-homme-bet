"use client"

import { Button } from "@/components/ui/button"
import { slides } from "@/lib/deck"
import { cn } from "cn"
import { useEffect, useState } from "react"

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
    <main className="flex min-h-dvh flex-col bg-black text-white">
      <header className="flex items-center justify-between px-5 py-3 sm:px-8">
        <p className="text-[11px] tracking-[0.18em] text-white/60 uppercase">
          Entre homme et bête
        </p>
        <p className="font-serif text-sm tabular-nums text-white/60">
          {index + 1}
          <span className="px-1">/</span>
          {total}
        </p>
      </header>

      <section className="relative mx-auto flex w-full max-w-6xl flex-1 items-center justify-center px-4 pb-3 sm:px-8">
        <div className="relative flex h-[74vh] w-full items-center justify-center overflow-hidden rounded-3xl bg-black">
          {slide.src ? (
            // Les fichiers sont les originaux. next/image les recompresserait.
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={slide.src}
              alt={slide.alt}
              className={cn(
                slide.fill
                  ? "absolute inset-0 h-full w-full object-cover"
                  : "max-h-full max-w-full object-contain"
              )}
            />
          ) : (
            <div className="absolute inset-0 bg-[radial-gradient(800px_400px_at_50%_42%,oklch(0.28_0.02_70),transparent_70%)]" />
          )}
          <div
            className={cn(
              "absolute inset-x-0 flex flex-col px-5 sm:px-8",
              slide.src
                ? "bottom-0 bg-gradient-to-t from-black via-black/75 to-transparent pt-16 pb-5 sm:pb-6"
                : "inset-0 items-start justify-end pb-8"
            )}
          >
            <p className="text-[11px] tracking-[0.18em] text-gold uppercase">
              {slide.part}
            </p>
            <p className="mt-1 max-w-3xl font-serif text-xl leading-snug text-balance sm:text-2xl">
              {slide.words}
            </p>
          </div>
        </div>
      </section>

      <footer className="flex items-center justify-between gap-4 px-5 py-3 sm:px-8">
        <div className="flex gap-1.5">
          {slides.map((item, itemIndex) => (
            <button
              key={item.id}
              type="button"
              aria-label={item.words}
              aria-current={itemIndex === index}
              onClick={() => setIndex(itemIndex)}
              className={cn(
                "h-1.5 rounded-full transition-all",
                itemIndex === index ? "w-8 bg-gold" : "w-2 bg-white/30"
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
