import DOMPurify from 'dompurify';
import { marked } from 'marked';
import { createElement, useMemo } from 'react';

marked.setOptions({
  breaks: true,
  gfm: true
});

const allowedTags = new Set([
  'a',
  'blockquote',
  'br',
  'code',
  'em',
  'h1',
  'h2',
  'h3',
  'hr',
  'li',
  'ol',
  'p',
  'pre',
  'strong',
  'ul'
]);

function classesFor(tagName) {
  const classes = {
    a: 'font-semibold text-cyan-800 underline underline-offset-4',
    blockquote: 'border-l-4 border-slate-300 pl-4 italic text-slate-700',
    code: 'rounded bg-slate-100 px-1 py-0.5 font-mono text-[0.9em] text-slate-900',
    h1: 'text-2xl font-bold text-slate-950',
    h2: 'text-xl font-bold text-slate-950',
    h3: 'text-lg font-semibold text-slate-950',
    li: 'ml-5 list-disc',
    ol: 'space-y-1',
    p: 'text-slate-800',
    pre: 'overflow-auto rounded-md bg-slate-950 p-3 text-sm text-white',
    ul: 'space-y-1'
  };

  return classes[tagName] || undefined;
}

function renderNode(node, key) {
  if (node.nodeType === Node.TEXT_NODE) {
    return node.textContent;
  }

  if (node.nodeType !== Node.ELEMENT_NODE) {
    return null;
  }

  const tagName = node.tagName.toLowerCase();
  const children = Array.from(node.childNodes).map((child, index) => renderNode(child, `${key}-${index}`));

  if (!allowedTags.has(tagName)) {
    return <span key={key}>{children}</span>;
  }

  const props = { key, className: classesFor(tagName) };

  if (tagName === 'a') {
    const href = node.getAttribute('href') || '#';
    props.href = href;
    props.rel = 'noreferrer';
    props.target = '_blank';
  }

  return createElement(tagName, props, children);
}

function renderMarkdown(markdown) {
  const html = DOMPurify.sanitize(marked.parse(markdown || ''), {
    ALLOWED_TAGS: Array.from(allowedTags),
    ALLOWED_ATTR: ['href']
  });
  const document = new DOMParser().parseFromString(html, 'text/html');
  return Array.from(document.body.childNodes).map((node, index) => renderNode(node, String(index)));
}

export function MarkdownPreview({ markdown, title }) {
  const content = useMemo(() => renderMarkdown(markdown), [markdown]);

  return (
    <section className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
      <div className="mb-3 border-b border-slate-200 pb-3">
        <h2 className="text-sm font-semibold uppercase tracking-wide text-slate-600">Preview live</h2>
        <p className="mt-1 text-lg font-bold text-slate-950">{title || 'Sans titre'}</p>
      </div>
      <div
        className="space-y-3 text-sm leading-6 text-slate-800"
      >
        {content.length > 0 ? content : <p className="text-slate-500">La preview apparait ici.</p>}
      </div>
    </section>
  );
}
