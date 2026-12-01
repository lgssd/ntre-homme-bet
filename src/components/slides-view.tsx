import { slides } from "@/lib/discours"

export function SlidesView() {
  return (
    <div className="mx-auto max-w-3xl">
        <p className="text-[11px] tracking-[0.18em] text-gold uppercase">
          Dix plans à faire travailler
        </p>
      <h2 className="mt-1 font-serif text-4xl tracking-tight">Diaporama</h2>
      <p className="mt-4 max-w-2xl text-base leading-relaxed text-foreground/85">
        Une image n&apos;illustre pas. Elle fait un travail que la phrase ne
        fait pas : un écart, un écho, un retournement. Si tu dis « voici Joel
        qui marche », l&apos;image est morte. Si tu dis « le vide entre eux est
        le refus », elle argumente.
      </p>
      <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted-foreground">
        Les captures viennent de ta propre partie, ou d&apos;une édition que tu
        possèdes. La louve se prend sur Wikimedia Commons, avec le nom du
        photographe en petit. Extrait très court, projeté pour l&apos;analyse,
        son coupé. Rien de tout cela n&apos;est redistribué.
      </p>

      <ol className="mt-10 space-y-6">
        {slides.map((slide) => (
          <li
            key={slide.id}
            id={`diapo-${slide.id}`}
            className="rounded-2xl bg-card p-5 ring-1 ring-foreground/10 sm:p-6"
          >
            <div className="flex items-baseline justify-between gap-4">
              <p className="font-serif text-3xl tabular-nums text-gold">
                {slide.number}
              </p>
              <p className="text-xs tracking-[0.14em] text-muted-foreground uppercase">
                {slide.seconds}
              </p>
            </div>
            <h3 className="mt-2 font-serif text-2xl">{slide.title}</h3>
            <p className="mt-3 text-sm leading-relaxed text-foreground/90">
              {slide.image}
            </p>
            <p className="mt-4 border-l-2 border-gold/70 pl-3 font-serif text-xl">
              {slide.caption}
            </p>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              <span className="text-foreground">Pendant qu&apos;elle est à l&apos;écran. </span>
              {slide.say}
            </p>
            {slide.caution ? (
              <p className="mt-3 text-sm leading-relaxed text-rust">
                {slide.caution}
              </p>
            ) : null}
          </li>
        ))}
      </ol>
    </div>
  )
}
