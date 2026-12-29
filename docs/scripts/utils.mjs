import { unified } from 'unified';
import markdown from 'remark-parse';
import html from 'remark-html';

export function renderMarkdown(markdownString) {
  return unified().use(markdown).use(html).processSync(markdownString);
}
