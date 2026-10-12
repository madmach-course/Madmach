import { describe, expect, it } from 'vitest';
import { renderMathHtml } from '../src/domain/math';

describe('renderMathHtml', () => {
  it('boxes each inline segment, and marks one that punctuation follows so the mark can hug the box', () => {
    const html = renderMathHtml('$a<b$ וגם $b<c$, ולכן $a<c$.');
    expect(html.match(/class="m( tp)?"/g)).toEqual(['class="m"', 'class="m tp"', 'class="m tp"']);
  });

  it('renders display math as its own block', () => {
    expect(renderMathHtml('<p>לכן:</p>$$x=1$$')).toMatch(/<div class="md" dir="ltr">/);
  });
});
