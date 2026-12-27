export type BlogListItem = {
  file: string
  date: string
  tag: string
  title: string
  excerpt: string
}

export const blogList: BlogListItem[] = [
  {
    file: 'ai-learn-new-field.html',
    date: '2026-12-27',
    tag: 'AI 学习',
    title: '如何利用 AI，快速进入一个完全陌生的领域？',
    excerpt: '作者 Feifei 提出一套用 AI 快速入门陌生领域的六阶段方法：先建知识地图，再筛选高价值知识、寻找一手信息源、定制动态学习计划、用真实项目建立反馈，最后把 AI 当严格考官；核心不是更快拿到答案，而是保留独立思考与判断力。',
  },
  {
    file: 'claude-money-2027.html',
    date: '2026-12-27',
    tag: 'AI 变现',
    title: '用 Claude 在 2027 年赚到真正的 F*CK YOU Money：8 种方式拆解',
    excerpt: '作者 Deniz Sancar 自报用 Claude 在 2026 年 4 月以来赚到约 51.4 万美元：从软件、应用、内容到自由职业与卖源码，他拆解了 8 条路径，也坦承多数尝试需要数月，且收入高度集中于已有软件业务。',
  },
  {
    file: 'ai-smarter-than-you.html',
    date: '2026-12-27',
    tag: 'AI 协作',
    title: 'AI 已经比你聪明了，你还在手把手教它干活？',
    excerpt: '作者转引 SpaceX 工程师 Lauren Tan 的多篇长文、演讲与采访，拆解如何从手把手教步骤，转向定狠目标、双向对齐、只看实证、把纠错前置的 AI 协作方式。',
  },
]
