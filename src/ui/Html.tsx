import { useMemo } from 'react';
import { renderMathHtml } from '../domain/math';

/** Authored course HTML, with its $…$ / $$…$$ math rendered. */
export function Html({ html, as: Tag = 'span', className }: { html: string; as?: 'span' | 'div' | 'li'; className?: string }) {
  const __html = useMemo(() => renderMathHtml(html), [html]);
  return <Tag className={className} dangerouslySetInnerHTML={{ __html }} />;
}
