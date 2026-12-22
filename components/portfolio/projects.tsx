'use client'

import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, Award, FileText, Plus, Trophy } from 'lucide-react'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { EXPERIENCES, type Experience, type ExperienceCategory } from '@/lib/portfolio-data'
import { cn } from '@/lib/utils'
import { Reveal, SectionHeading } from './reveal'

const FILTERS: ('전체' | ExperienceCategory)[] = ['전체', '수상', '활동', '프로젝트']

export function Projects() {
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>('전체')
  const [selected, setSelected] = useState<Experience | null>(null)

  const list = filter === '전체' ? EXPERIENCES : EXPERIENCES.filter((e) => e.category === filter)

  return (
    <section id="projects" className="border-t border-border">
      <div className="mx-auto flex max-w-6xl flex-col gap-12 px-5 py-20 md:px-8 md:py-28">
        <SectionHeading eyebrow="Projects · Experience · Proof" title="프로젝트와 경험" />

        <RippleCard />

        <div className="flex flex-col gap-6">
          <Reveal className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <h3 className="text-xl font-bold md:text-2xl">그 밖의 이력</h3>
            <div role="tablist" aria-label="이력 필터" className="flex flex-wrap gap-2">
              {FILTERS.map((f) => (
                <button
                  key={f}
                  type="button"
                  role="tab"
                  aria-selected={filter === f}
                  onClick={() => setFilter(f)}
                  className={cn(
                    'rounded-full border-2 border-foreground px-4 py-1.5 text-sm font-medium transition-colors',
                    filter === f ? 'bg-primary text-primary-foreground' : 'hover:bg-secondary',
                  )}
                >
                  {f}
                </button>
              ))}
            </div>
          </Reveal>

          <ol className="flex flex-col border-t-2 border-foreground">
            <AnimatePresence mode="popLayout" initial={false}>
              {list.map((exp) => (
                <motion.li
                  key={exp.id}
                  layout
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.3 }}
                  className="border-b border-border"
                >
                  <ExperienceRow exp={exp} onOpen={() => setSelected(exp)} />
                </motion.li>
              ))}
            </AnimatePresence>
          </ol>
        </div>
      </div>

      <Dialog open={selected !== null} onOpenChange={(open) => !open && setSelected(null)}>
        <DialogContent className="gap-5 rounded-3xl border-2 border-foreground p-6 ring-0 sm:max-w-lg">
          {selected?.details && (
            <>
              <DialogHeader>
                <span className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">
                  {selected.period} · {selected.details.role}
                </span>
                <DialogTitle className="text-xl font-black leading-snug">{selected.title}</DialogTitle>
                <DialogDescription className="leading-relaxed">{selected.details.description}</DialogDescription>
              </DialogHeader>
              <ul className="flex flex-wrap gap-2" aria-label="사용 도구">
                {selected.details.tools.map((t) => (
                  <li key={t} className="rounded-full border border-foreground px-3 py-1 font-mono text-xs">
                    {t}
                  </li>
                ))}
              </ul>
              <div className="flex flex-col gap-2 border-t border-border pt-5">
                {selected.details.links.map((link) =>
                  link.href ? (
                    <a
                      key={link.label}
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between rounded-xl border-2 border-foreground px-4 py-3 text-sm font-bold hover:bg-foreground hover:text-background"
                    >
                      {link.label}
                      <ArrowUpRight className="size-4" aria-hidden="true" />
                    </a>
                  ) : (
                    <div
                      key={link.label}
                      className="flex items-center justify-between rounded-xl border border-dashed border-foreground/40 px-4 py-3 text-sm text-muted-foreground"
                    >
                      <span className="flex items-center gap-2">
                        <FileText className="size-4" aria-hidden="true" />
                        {link.label}
                      </span>
                      <span className="font-mono text-xs">링크 준비 중</span>
                    </div>
                  ),
                )}
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </section>
  )
}

function RippleCard() {
  return (
    <Reveal>
      <article
        id="ripple"
        className="relative overflow-hidden rounded-3xl bg-primary p-7 text-primary-foreground md:p-12"
      >
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <div className="flex flex-col gap-5">
            <span className="w-fit rounded-full border border-primary-foreground/40 px-3 py-1 font-mono text-xs uppercase tracking-[0.2em]">
              Featured · 대표작
            </span>
            <h3 className="text-6xl font-black tracking-tighter md:text-8xl">Ripple</h3>
            <p className="max-w-xl text-pretty text-lg leading-relaxed text-primary-foreground/85">
              멀티 엔딩 시뮬레이션 2D 게임 &lsquo;Ripple&rsquo; 기획 및 설계 전반 담당
            </p>
            <dl className="flex flex-col gap-1 font-mono text-sm text-primary-foreground/70 sm:flex-row sm:gap-4">
              <div className="flex gap-2">
                <dt className="sr-only">기간</dt>
                <dd>2026.03.02 ~ 2026.12.20</dd>
              </div>
              <span aria-hidden="true" className="hidden sm:inline">
                |
              </span>
              <div className="flex gap-2">
                <dt className="sr-only">구분</dt>
                <dd>캡스톤디자인설계2 졸업작품</dd>
              </div>
            </dl>
          </div>

          <ul className="flex flex-wrap gap-2 md:flex-col md:items-end" aria-label="성과">
            <li className="flex items-center gap-2 rounded-full bg-primary-foreground px-4 py-2 text-sm font-bold text-primary">
              <FileText className="size-4" aria-hidden="true" />
              관련 논문 투고
            </li>
            <li className="flex items-center gap-2 rounded-full bg-primary-foreground px-4 py-2 text-sm font-bold text-primary">
              <Trophy className="size-4" aria-hidden="true" />
              GGC 입상
            </li>
          </ul>
        </div>
      </article>
    </Reveal>
  )
}

function ExperienceRow({ exp, onOpen }: { exp: Experience; onOpen: () => void }) {
  const content = (
    <>
      <span className="font-mono text-sm text-muted-foreground md:w-36 md:shrink-0">{exp.period}</span>
      <div className="flex flex-1 flex-col gap-1">
        <span className="flex items-center gap-2 text-lg font-bold">
          {exp.category === '수상' && <Award className="size-4" aria-hidden="true" />}
          {exp.title}
        </span>
        <span className="text-sm leading-relaxed text-muted-foreground">{exp.summary}</span>
      </div>
      <span className="w-fit rounded-full border border-foreground px-3 py-0.5 text-xs font-medium">
        {exp.category}
      </span>
    </>
  )

  if (exp.details) {
    return (
      <button
        type="button"
        onClick={onOpen}
        className="group flex w-full flex-col gap-3 py-6 text-left transition-colors hover:bg-secondary/60 md:flex-row md:items-center md:gap-6 md:px-3"
      >
        {content}
        <span className="flex items-center gap-1 text-sm font-bold">
          <Plus className="size-4 transition-transform group-hover:rotate-90" aria-hidden="true" />
          상세 보기
        </span>
      </button>
    )
  }

  return <div className="flex flex-col gap-3 py-6 md:flex-row md:items-center md:gap-6 md:px-3">{content}</div>
}
