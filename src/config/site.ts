export const site = {
  name: 'Ben J.',
  handle: 'Ben J.',
  title: 'Ben J. · 项目与 Demo 作品集',
  description:
    '独立开发者的个人作品站：收录 4 个完整项目与若干可交互 Demo，覆盖 Web、桌面与移动端。',
  tagline: '把想法做成能跑起来的东西。',
  heroSubline:
    '这里没有长篇博客，只有我正在做和已经做完的项目，以及可以直接上手把玩的 Demo。',
  avatar: '/images/avatar.svg',
  ogImage: '/images/og.png',
  email: 'hello@example.com',
  location: 'Remote',
  socials: [
    { label: 'GitHub', href: 'https://github.com/yourname', handle: '@yourname' },
    { label: 'X', href: 'https://x.com/yourname', handle: '@yourname' },
    { label: 'Email', href: 'mailto:hello@example.com', handle: 'hello@example.com' },
  ],
  about: {
    paragraphs: [
      '你好，我是 Ben J.，一名喜欢折腾各种工具的独立开发者。平时主要写 TypeScript 与 Rust，也会用 Flutter 做一些移动端小实验。',
      '这个站点是我的作品陈列柜：项目区放的是相对完整、有明确用途的东西；Demo 区放的是更轻量、更偏视觉与交互的实验。它们彼此独立，你可以从任意一个开始逛。',
      '如果你想交流某个项目的实现细节，或者有合作想法，欢迎通过下面的方式找到我。',
    ],
    lookingFor: '目前对开发者工具、数据可视化与有趣的交互实验保持开放态度。',
  },
} as const;

export type Social = (typeof site.socials)[number];
