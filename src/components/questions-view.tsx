"use client"

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { pieges, questions } from "@/lib/discours"

export function QuestionsView() {
  return (
    <div className="mx-auto max-w-3xl">
      <p className="text-[11px] tracking-[0.18em] text-gold uppercase">
        Quarante-cinq à soixante secondes
      </p>
      <h2 className="mt-1 font-serif text-4xl tracking-tight">Le jury</h2>
      <p className="mt-4 max-w-2xl leading-relaxed text-foreground/85">
        Une réponse commence par oui, par non, ou par « vous avez raison ».
        Ensuite un exemple, puis la limite de ton jugement. Tu ne relances pas
        l&apos;exposé.
      </p>

      <Accordion className="mt-8 gap-3">
        {questions.map((question, index) => (
          <AccordionItem
            key={question.id}
            value={question.id}
            className="rounded-2xl bg-card px-4 ring-1 ring-foreground/10 sm:px-5"
          >
            <AccordionTrigger className="py-4 text-left font-serif text-lg leading-snug hover:no-underline">
              <span>
                <span className="mr-2 text-gold tabular-nums">0{index + 1}</span>
                {question.prompt}
              </span>
            </AccordionTrigger>
            <AccordionContent className="pb-5">
              <p className="text-sm leading-relaxed text-rust">{question.trap}</p>
              <div className="mt-4 space-y-4">
                {question.paragraphs.map((paragraph) => (
                  <p key={paragraph} className="font-serif text-lg leading-relaxed">
                    {paragraph}
                  </p>
                ))}
              </div>
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>

      <section className="mt-12">
        <h3 className="font-serif text-2xl">Pièges de fait</h3>
        <ul className="mt-4 space-y-4">
          {pieges.map((piege) => (
            <li key={piege.title} className="rounded-xl bg-card px-4 py-4 ring-1 ring-foreground/10">
              <p className="font-medium">{piege.title}</p>
              <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                {piege.text}
              </p>
            </li>
          ))}
        </ul>
      </section>
    </div>
  )
}
