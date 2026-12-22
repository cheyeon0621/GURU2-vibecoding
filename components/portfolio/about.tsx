import { Gamepad2, LayoutTemplate } from 'lucide-react'
import { Reveal, SectionHeading } from './reveal'

const STRENGTHS = ['아이디어 내기', '기획서/문서/대본 작성', '발표', '레퍼런스 찾기']

export function About() {
  return (
    <section id="about" className="border-t border-border">
      <div className="mx-auto flex max-w-6xl flex-col gap-12 px-5 py-20 md:px-8 md:py-28">
        <SectionHeading eyebrow="About Me" title="저를 소개합니다" />

        <Reveal>
          <p className="text-balance text-5xl font-black leading-none tracking-tighter sm:text-7xl md:text-8xl">
            게임, 게임,{' '}
            <span className="underline decoration-[0.12em] underline-offset-[0.12em]">게임!</span>
          </p>
        </Reveal>

        <div className="grid gap-5 md:grid-cols-2">
          <Reveal delay={0.05} className="flex flex-col gap-5 rounded-3xl border-2 border-foreground bg-card p-7 md:p-9">
            <div className="flex size-11 items-center justify-center rounded-full bg-primary text-primary-foreground">
              <Gamepad2 className="size-5" aria-hidden="true" />
            </div>
            <h3 className="text-xl font-bold md:text-2xl">게임을 하고, 뜯어보고, 설계합니다</h3>
            <p className="leading-relaxed text-muted-foreground">
              게임을 즐기는 것에서 멈추지 않고, 왜 재미있는지 구조를 분석하는 걸 좋아합니다. 시스템·레벨·내러티브까지
              게임 플레이와 기획, 설계 전반에 깊은 흥미를 가지고 있으며, 졸업작품 Ripple에서 기획과 설계 전반을
              담당했습니다.
            </p>
          </Reveal>

          <Reveal delay={0.12} className="flex flex-col gap-5 rounded-3xl border border-border bg-card p-7 md:p-9">
            <div className="flex size-11 items-center justify-center rounded-full border-2 border-foreground">
              <LayoutTemplate className="size-5" aria-hidden="true" />
            </div>
            <h3 className="text-xl font-bold md:text-2xl">앱 · 웹 서비스 기획과 PM까지</h3>
            <p className="leading-relaxed text-muted-foreground">
              사용자 경험을 설계한다는 점에서 게임과 서비스는 닮아 있다고 생각합니다. 앱/웹 서비스 기획, 프로젝트
              매니지먼트 계열에도 관심을 두고 요구사항 정리와 일정·협업 관리 역량을 키우고 있습니다.
            </p>
          </Reveal>
        </div>

        <Reveal delay={0.1} className="flex flex-col gap-4">
          <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">Strengths · 강점</h3>
          <ul className="flex flex-wrap gap-2">
            {STRENGTHS.map((s) => (
              <li key={s} className="rounded-full border-2 border-foreground bg-card px-4 py-2 text-sm font-medium">
                {s}
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  )
}
