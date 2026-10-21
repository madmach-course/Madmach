import { describe, expect, it } from 'vitest';
import { plainText, renderMathHtml } from '../src/domain/math';

describe('renderMathHtml', () => {
  it('boxes each inline segment, and marks one that punctuation follows so the mark can hug the box', () => {
    const html = renderMathHtml('$a<b$ וגם $b<c$, ולכן $a<c$.');
    expect(html.match(/class="m( tp)?"/g)).toEqual(['class="m"', 'class="m tp"', 'class="m tp"']);
  });

  it('renders display math as its own block', () => {
    expect(renderMathHtml('<p>לכן:</p>$$x=1$$')).toMatch(/<div class="md" dir="ltr">/);
  });
});

describe('plainText', () => {
  it('drops tags and entities, keeps math as its source, and puts display math on its own line', () => {
    expect(plainText('אם $a<b$, איזו טענה <b>בהכרח</b>&nbsp;מתקיימת?<br>א. $-a<-b$ <p>ב. $$x>1$$</p>'))
      .toBe('אם $a<b$, איזו טענה בהכרח\u00a0מתקיימת?\nא. $-a<-b$\nב.\n$$x>1$$');
  });
});
