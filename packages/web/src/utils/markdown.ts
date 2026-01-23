/**
 * Markdown解析工具
 * 支持Logseq风格的语法：双向链接 [[]] 和块引用 (())
 */

export interface ParsedMarkdown {
  text: string;
  links: PageLink[];
  blockRefs: BlockRef[];
}

export interface PageLink {
  text: string;
  pageSlug: string;
  start: number;
  end: number;
}

export interface BlockRef {
  blockId: string;
  text?: string;
  start: number;
  end: number;
}

/**
 * 解析Markdown中的页面链接 [[page-name]]
 */
export function parsePageLinks(text: string): PageLink[] {
  const links: PageLink[] = [];
  const regex = /\[\[([^\]]+)\]\]/g;
  let match;

  while ((match = regex.exec(text)) !== null) {
    links.push({
      text: match[1],
      pageSlug: match[1].toLowerCase().replace(/\s+/g, '-'),
      start: match.index,
      end: match.index + match[0].length,
    });
  }

  return links;
}

/**
 * 解析Markdown中的块引用 ((block-id))
 */
export function parseBlockRefs(text: string): BlockRef[] {
  const refs: BlockRef[] = [];
  const regex = /\(\(([^)]+)\)\)/g;
  let match;

  while ((match = regex.exec(text)) !== null) {
    refs.push({
      blockId: match[1],
      text: match[1],
      start: match.index,
      end: match.index + match[0].length,
    });
  }

  return refs;
}

/**
 * 解析完整的Markdown内容
 */
export function parseMarkdown(text: string): ParsedMarkdown {
  return {
    text,
    links: parsePageLinks(text),
    blockRefs: parseBlockRefs(text),
  };
}

/**
 * 将页面链接转换为HTML（stitchUIUX设计 - 绿色品牌色）
 */
export function renderPageLinks(text: string): string {
  const links = parsePageLinks(text);
  let result = text;
  
  // 从后往前替换，避免索引偏移
  for (let i = links.length - 1; i >= 0; i--) {
    const link = links[i];
    const replacement = `<a href="/journal?page=${link.pageSlug}" class="px-1 py-0.5 rounded bg-primary/20 text-primary font-semibold border border-primary/30 hover:bg-primary/30 transition-all page-link" data-slug="${link.pageSlug}">${link.text}</a>`;
    result = result.slice(0, link.start) + replacement + result.slice(link.end);
  }

  return result;
}

/**
 * 将块引用转换为HTML（stitchUIUX设计 - 绿色品牌色）
 */
export function renderBlockRefs(text: string): string {
  const refs = parseBlockRefs(text);
  let result = text;
  
  // 从后往前替换
  for (let i = refs.length - 1; i >= 0; i--) {
    const ref = refs[i];
    const replacement = `<span class="text-primary hover:underline cursor-pointer block-ref" data-block-id="${ref.blockId}">${ref.text || ref.blockId}</span>`;
    result = result.slice(0, ref.start) + replacement + result.slice(ref.end);
  }

  return result;
}
