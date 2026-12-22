'use client'

import { motion, useReducedMotion } from 'framer-motion'
import { ArrowDownRight, Copy, User } from 'lucide-react'
import { useCopyEmail } from '@/hooks/use-copy-email'
import { EMAIL } from '@/lib/portfolio-data'

/** Replace with e.g. '/images/profile.png' to show a real photo/character. */
const PROFILE_IMAGE: string | null = '/images/profile.jpg'

export function Hero() {
  const copyEmail = useCopyEmail()
  const reduce = useReducedMotion()

  const item = (i: number) => ({
    initial: reduce ? false : { opacity: 0, y: 28 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.7, delay: 0.1 + i * 0.1, ease: [0.22, 1, 0.36, 1] as const },
  })

  return (
    <section id="top" className="mx-auto max-w-6xl px-5 pb-20 pt-12 md:px-8 md:pb-28 md:pt-20">
      <div className="grid items-center gap-10 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] md:gap-16">
        <motion.div {...item(0)} className="mx-auto w-full max-w-sm md:max-w-none">
          <div className="relative aspect-[4/5] w-full overflow-hidden rounded-3xl border-2 border-foreground bg-card">
            {PROFILE_IMAGE ? (
              <img src={PROFILE_IMAGE} alt="유채연(Chenny) 프로필 캐릭터 - 브이 포즈를 한 하얀 곰" className="h-full w-full object-cover" />
            ) : (
              <div className="flex h-full w-full flex-col items-center justify-center gap-4 bg-muted text-muted-foreground">
                <div className="flex size-24 items-center justify-center rounded-full border-2 border-dashed border-foreground/40">
                  <User className="size-10" aria-hidden="true" />
                </div>
                <span className="font-mono text-xs uppercase tracking-[0.2em]">Profile · 교체 예정</span>
              </div>
            )}
            <div className="absolute inset-x-0 bottom-0 flex items-center justify-between border-t-2 border-foreground bg-card px-4 py-3 font-mono text-xs">
              <span>PLAYER_01</span>
              <span>CHENNY</span>
            </div>
          </div>
        </motion.div>

        <div className="flex flex-col gap-7">
          <motion.div {...item(1)} className="flex flex-wrap gap-2">
            <span className="rounded-full border-2 border-foreground px-3 py-1 text-sm font-medium">
              디지털미디어학과 4학년
            </span>
            <span className="rounded-full border-2 border-foreground px-3 py-1 text-sm font-medium">
              관심 분야: 기획/PM · 게임
            </span>
          </motion.div>

          <motion.h1
            {...item(2)}
            className="text-balance text-4xl font-black leading-tight tracking-tight md:text-6xl md:leading-[1.1]"
          >
            게임 기획·PM을 지망하는{' '}
            <span className="relative inline-block">
              유채연
              <motion.span
                aria-hidden="true"
                className="absolute -bottom-1 left-0 h-2 w-full origin-left bg-foreground md:h-3"
                initial={reduce ? false : { scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.8, delay: 0.8, ease: [0.22, 1, 0.36, 1] }}
              />
            </span>
            (Chenny)입니다.
          </motion.h1>

          <motion.p {...item(3)} className="max-w-xl text-pretty text-base leading-relaxed text-muted-foreground md:text-lg">
            플레이어의 선택이 이야기의 결말을 바꾸는 경험을 설계합니다. 아이디어를 문서로, 문서를 팀의 공통 언어로
            만드는 기획자가 되고 싶습니다.
          </motion.p>

          <motion.div {...item(4)} className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <a
              href="#ripple"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-primary px-6 py-3.5 text-sm font-bold text-primary-foreground transition-transform hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground"
            >
              대표작 Ripple 보기
              <ArrowDownRight className="size-4" aria-hidden="true" />
            </a>
            <button
              type="button"
              onClick={copyEmail}
              className="inline-flex items-center justify-center gap-2 rounded-full border-2 border-foreground px-6 py-3 text-sm font-bold transition-colors hover:bg-foreground hover:text-background focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground"
            >
              <Copy className="size-4" aria-hidden="true" />
              이메일 복사 <span className="font-mono font-normal">({EMAIL})</span>
            </button>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
