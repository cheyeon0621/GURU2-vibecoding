export const EMAIL = 'chenny621@gmail.com'

export const NAV_ITEMS = [
  { id: 'about', label: 'About' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'contact', label: 'Contact' },
] as const

export type ExperienceCategory = '수상' | '활동' | '프로젝트'

export type Experience = {
  id: string
  period: string
  title: string
  category: ExperienceCategory
  summary: string
  details?: {
    role: string
    description: string
    tools: string[]
    links: { label: string; href?: string }[]
  }
}

export const EXPERIENCES: Experience[] = [
  {
    id: 'barom2',
    period: '2024',
    title: '교내 바롬2 우수상 수상',
    category: '수상',
    summary: '교내 바롬2 과정에서 우수상을 수상했습니다.',
  },
  {
    id: 'council',
    period: '2022 — 2023',
    title: '과 학생회 국원 / 국장',
    category: '활동',
    summary: '학과 학생회 국원으로 시작해 국장으로서 행사 기획과 운영을 이끌었습니다.',
  },
  {
    id: 'unity-2d',
    period: '수업 프로젝트',
    title: 'Unity 2D 게임 개발 프로젝트',
    category: '프로젝트',
    summary: 'Unity 기반 2D 게임 기획 및 개발 수업 프로젝트.',
    details: {
      role: '기획 · 개발',
      description:
        '게임 콘셉트와 핵심 루프를 정의하고, 기획 문서를 바탕으로 Unity에서 2D 프로토타입을 구현했습니다.',
      tools: ['Unity', 'C#', 'Figma', 'Notion'],
      links: [{ label: '상세 기획서' }, { label: '빌드 다운로드' }],
    },
  },
  {
    id: 'unity-3d',
    period: '수업 프로젝트',
    title: 'Unity 3D 게임 개발 프로젝트',
    category: '프로젝트',
    summary: 'Unity 기반 3D 게임 기획 및 개발 수업 프로젝트.',
    details: {
      role: '기획 · 개발',
      description:
        '3D 공간에서의 플레이 경험과 레벨 흐름을 설계하고, Unity로 플레이 가능한 빌드를 제작했습니다.',
      tools: ['Unity', 'C#', 'Notion'],
      links: [{ label: '상세 기획서' }, { label: '빌드 다운로드' }],
    },
  },
]

export const SKILL_GROUPS = [
  { title: '기획 & 협업', items: ['Figma', 'Notion', 'Slack', 'Discord'] },
  { title: '개발 & 엔진', items: ['C++', 'JAVA', 'Python', 'Unity', 'VSCode', 'AndroidStudio'] },
  { title: '어학 / 증명', items: ['TOEIC 800'] },
] as const
