
import { Award, Globe2 } from "lucide-react";
import { SectionHeading } from "./SectionHeading";
import { academicHonours, timeline } from "@/content/portfolio";

export function Academics() {
  return (
    <section id="academics" aria-labelledby="academics-title" className="border-t border-border bg-secondary px-5 py-20 md:px-8 md:py-28">
      <div className="mx-auto max-w-6xl">
        <SectionHeading index="01" label="Academics" title="Academic record" id="academics-title" />

        <div className="mt-12 grid gap-12 md:grid-cols-12 md:gap-10">
          <ol className="border-t border-border md:col-span-7">
            {timeline.map((t) => (
              <li key={t.years} data-reveal className="grid gap-1 border-b border-border py-5 sm:grid-cols-[9rem_1fr] sm:gap-6">
                <p className="ui-label pt-1 text-muted-foreground">{t.years}</p>
                <div>
                  <p className="display text-2xl md:text-3xl">{t.title}</p>
                  <p className="mt-1 text-muted-foreground">{t.detail}</p>
                </div>
              </li>
            ))}
          </ol>

          <div data-reveal className="rounded-md border border-border bg-card p-6 md:col-span-5 md:p-8">
            <p className="ui-label text-primary">Academic honours</p>
            <ul className="mt-5 space-y-4">
              {academicHonours.map((h) => (
                <li key={h} className="flex gap-3 text-lg leading-snug">
                  <Award className="mt-1 h-4 w-4 shrink-0 text-primary" aria-hidden />
                  {h}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* International recognition */}
        <div data-reveal className="mt-8 rounded-md border border-border bg-card p-6 md:p-10">
          <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <div className="max-w-3xl">
              <p className="ui-label text-primary">International recognition · 2026</p>
              <h3 className="display mt-3 text-3xl md:text-4xl">
                Special Mention
              </h3>
              <p className="mt-3 text-lg text-muted-foreground">
                D.A.R.E. International Youth Assembly 2026
              </p>
              <p className="mt-2 leading-relaxed text-muted-foreground">
                Represented Switzerland in the United Nations General Assembly
                (UNGA), receiving a Special Mention for participation and
                performance.
              </p>
            </div>

            <div className="flex shrink-0 items-center gap-3 border-t border-border pt-5 md:border-l md:border-t-0 md:pl-8 md:pt-0">
              <Globe2 className="h-8 w-8 text-primary" aria-hidden />
              <div>
                <p className="ui-label text-muted-foreground">Delegation</p>
                <p className="display text-2xl">Switzerland</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
