export type BlogListItem = {
  file: string
  date: string
  tag: string
  title: string
  excerpt: string
}

export const blogList: BlogListItem[] = [
  {
    file: 'hello-nichijou.html',
    date: '2026-12-26',
    tag: '日常记录',
    title: '欢迎来到教室窗边',
    excerpt: '窗外的樱花、被风吹起的窗帘，还有放学后舍不得离开的座位。第一篇先记下这个小站的起点。',
  },
  {
    file: 'classroom-layers.html',
    date: '2026-12-20',
    tag: '制作手记',
    title: '把一间教室拆成好多层',
    excerpt: '窗外、窗框、角色和桌面各自独立，这样以后就能一层一层地动起来，也能随时替换素材。',
  },
  {
    file: 'sakamoto-report.html',
    date: '2026-12-12',
    tag: '观察日记',
    title: '坂本先生今天也在窗边值班',
    excerpt: '红围巾、黑猫、一动不动的侧脸。它似乎对窗外飞过的每一片花瓣都很有意见。',
  },
]
