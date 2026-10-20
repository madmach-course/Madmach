import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import type { Course } from '../content/types';
import { Html } from './Html';
import { lookups } from './index';

/** Hover preview for any `.chip[data-ref]` on the page (mouse only). */
export function Popover({ course }: { course: Course }) {
  const [hover, setHover] = useState<{ id: string; rect: DOMRect } | null>(null);
  const el = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const chipOf = (t: EventTarget | null) => (t instanceof Element ? t.closest<HTMLElement>('.chip[data-ref]') : null);
    const over = (e: PointerEvent) => { const c = chipOf(e.target); if (e.pointerType === 'mouse' && c) setHover({ id: c.dataset.ref!, rect: c.getBoundingClientRect() }); };
    const out = (e: PointerEvent) => { const c = chipOf(e.target); if (c && !c.contains(e.relatedTarget as Node | null)) setHover(null); };
    const hide = () => setHover(null);
    document.addEventListener('pointerover', over);
    document.addEventListener('pointerout', out);
    document.addEventListener('click', hide, true);
    return () => { document.removeEventListener('pointerover', over); document.removeEventListener('pointerout', out); document.removeEventListener('click', hide, true); };
  }, []);

  useLayoutEffect(() => {
    const p = el.current;
    if (!p || !hover) return;
    const { rect } = hover, pw = p.offsetWidth, ph = p.offsetHeight;
    const x = Math.max(8, Math.min(innerWidth - pw - 8, rect.right - pw));
    const below = rect.bottom + 8 + ph <= innerHeight - 8, y = below ? rect.bottom + 8 : rect.top - ph - 8;
    Object.assign(p.style, { left: `${x}px`, top: `${y}px`, transformOrigin: `${rect.right - x}px ${below ? '0' : '100%'}` });
  }, [hover]);

  const r = hover && lookups(course).refs.get(hover.id);
  return (
    <div ref={el} className={`popover material ${r ? 'show' : ''}`}>
      {r && (
        <>
          <div className="pk">{r.kind === 'technique' ? `טכניקה · שיעור ${r.lesson!.n}` : `דף נוסחאות · ${r.group}`}</div>
          <div className="pt"><Html html={r.title} /></div>
          <Html as="div" html={r.body} />
          <div className="ph">לחיצה פותחת את המקור</div>
        </>
      )}
    </div>
  );
}
