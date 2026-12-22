'use client'

import { ArrowUpRight, Camera as Instagram, Code2 as Github, Copy, Mail } from 'lucide-react'
import { useCopyEmail } from '@/hooks/use-copy-email'
import { EMAIL } from '@/lib/portfolio-data'
import { Reveal, SectionHeading } from './reveal'

const LINKS = [
  { label: 'GitHub', value: 'cheyeon0621', href: 'https://github.com/cheyeon0621', icon: Github },
  { label: 'Instagram', value: 'cheyeon__uu', href: 'https://www.instagram.com/cheyeon__uu', icon: Instagram },
]

export function Contact() {
  const copyEmail = useCopyEmail()

  return (
    <section id="contact" className="border-t border-border">
      <div className="mx-auto flex max-w-6xl flex-col gap-12 px-5 py-20 md:px-8 md:py-28">
        <SectionHeading eyebrow="Contact & Links" title="함께 이야기해요" />

        <Reveal>
          <button
            type="button"
            onClick={copyEmail}
            aria-label={`이메일 주소 ${EMAIL} 복사`}
            className="group flex w-full flex-col gap-4 rounded-3xl border-2 border-foreground bg-card p-7 text-left transition-colors hover:bg-foreground hover:text-background md:flex-row md:items-center md:justify-between md:p-10"
          >
            <span className="flex items-center gap-4">
              <Mail className="size-6 shrink-0" aria-hidden="true" />
              <span className="break-all font-mono text-xl font-medium md:text-3xl">{EMAIL}</span>
            </span>
            <span className="flex items-center gap-2 text-sm font-bold">
              <Copy className="size-4" aria-hidden="true" />
              클릭해서 복사
            </span>
          </button>
        </Reveal>

        <div className="grid gap-5 sm:grid-cols-2">
          {LINKS.map((link, i) => (
            <Reveal key={link.label} delay={0.08 * (i + 1)}>
              <a
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between rounded-3xl border border-border bg-card p-7 transition-colors hover:border-foreground"
              >
                <span className="flex items-center gap-4">
                  <span className="flex size-11 items-center justify-center rounded-full bg-primary text-primary-foreground">
                    <link.icon className="size-5" aria-hidden="true" />
                  </span>
                  <span className="flex flex-col">
                    <span className="text-sm text-muted-foreground">{link.label}</span>
                    <span className="font-mono font-medium">{link.value}</span>
                  </span>
                </span>
                <ArrowUpRight
                  className="size-5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
                <span className="sr-only">(새 창에서 열림)</span>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
