import { getCollection, type CollectionEntry } from 'astro:content';

export type Project = CollectionEntry<'projects'>;
export type Demo = CollectionEntry<'demos'>;

export const platformMeta = {
  'web-demo': { label: 'Web Demo', short: 'WEB' },
  desktop: { label: '桌面工具', short: 'DESKTOP' },
  mobile: { label: '移动端 App', short: 'MOBILE' },
} as const;

export const demoTypeMeta = {
  iframe: { label: 'iframe 内嵌', short: 'IFRAME' },
  external: { label: '外链跳转', short: 'EXTERNAL' },
  media: { label: 'GIF / 视频', short: 'MEDIA' },
  github: { label: 'GitHub 仓库', short: 'GITHUB' },
} as const;

export const demoTypeHint = {
  iframe: '直接在页面内嵌运行，可点击画面进行交互。',
  external: '该 Demo 部署在外部站点，点击按钮会在新标签页打开。',
  media: '以 GIF 或视频形式展示录屏与动效。',
  github: 'Demo 以开源仓库形式提供，可前往 GitHub 查看源码与说明。',
} as const;

export async function getSortedProjects(): Promise<Project[]> {
  const list = await getCollection('projects');
  return list.sort(
    (a, b) => a.data.order - b.data.order || a.data.name.localeCompare(b.data.name),
  );
}

export async function getSortedDemos(): Promise<Demo[]> {
  const list = await getCollection('demos');
  return list.sort(
    (a, b) => a.data.order - b.data.order || a.data.name.localeCompare(b.data.name),
  );
}

export function isExternalUrl(url: string): boolean {
  return /^https?:\/\//i.test(url);
}

export function isVideoUrl(url: string): boolean {
  return /\.(mp4|webm|mov|ogv)(\?.*)?$/i.test(url);
}

export function projectPath(id: string): string {
  return `/projects/${id}`;
}

export function demoPath(id: string): string {
  return `/demos/${id}`;
}
