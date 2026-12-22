import { SKILL_GROUPS } from '@/lib/portfolio-data'
import { Reveal, SectionHeading } from './reveal'

export function Skills() {
  return (
    <section id="skills" className="border-t border-border">
      <div className="mx-auto flex max-w-6xl flex-col gap-12 px-5 py-20 md:px-8 md:py-28">
        <SectionHeading eyebrow="Skills & Tools" title="사용하는 도구" />
        <div className="grid gap-5 md:grid-cols-3">
          {SKILL_GROUPS.map((group, i) => (
            <Reveal
              key={group.title}
              delay={i * 0.08}
              className="flex flex-col gap-5 rounded-3xl border border-border bg-card p-7"
            >
              <h3 className="border-b-2 border-foreground pb-3 text-lg font-bold">{group.title}</h3>
              <ul className="flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <li
                    key={item}
                    className="rounded-lg border border-foreground/80 px-3 py-1.5 font-mono text-sm transition-colors hover:bg-foreground hover:text-background"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
