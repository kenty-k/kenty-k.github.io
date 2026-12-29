import { describe, expect, it } from 'vitest';
import { buildVCard, escapeVCard, foldLine } from '../../src/lib/vcard.ts';

const base = { givenName: 'Kento', familyName: 'Kawai', fullName: 'Kento Kawai' };

describe('buildVCard', () => {
  it('writes a minimal valid card', () => {
    const v = buildVCard(base);
    expect(v).toBe('BEGIN:VCARD\r\nVERSION:3.0\r\nN:Kawai;Kento;;;\r\nFN:Kento Kawai\r\nEND:VCARD\r\n');
  });

  it('omits everything that is not set', () => {
    const v = buildVCard({
      ...base,
      email: '',
      urls: [
        { label: 'LinkedIn', url: '' },
        { label: 'GitHub', url: '  ' },
      ],
    });
    expect(v).not.toMatch(/EMAIL|URL|X-ABLabel|TITLE|NOTE/);
  });

  it('never has phone, address, birthday or organisation fields', () => {
    const v = buildVCard({
      ...base,
      title: 'Engineer',
      email: 'a@b.co',
      urls: [{ label: 'Site', url: 'https://a.example' }],
      note: 'n',
    });
    expect(v).not.toMatch(/^(TEL|ADR|BDAY|ORG)/m);
  });

  it('numbers URL groups consecutively after skipping empty ones', () => {
    const v = buildVCard({
      ...base,
      urls: [
        { label: 'A', url: '' },
        { label: 'B', url: 'https://b.example/' },
        { label: 'C', url: 'https://c.example/' },
      ],
    });
    expect(v).toContain('item1.URL:https://b.example/\r\nitem1.X-ABLabel:B');
    expect(v).toContain('item2.URL:https://c.example/\r\nitem2.X-ABLabel:C');
    expect(v).not.toContain('item3');
  });

  it('puts the native-script name in the note and nickname (searchable in the phone book)', () => {
    const v = buildVCard({ ...base, nativeName: '河合 健斗', note: 'AI' });
    expect(v).toContain('NOTE:河合 健斗 — AI');
    expect(v).toContain('NICKNAME:河合 健斗');
  });

  it('escapes separators', () => {
    expect(escapeVCard('a,b;c\\d\ne')).toBe('a\\,b\\;c\\\\d\\ne');
  });

  it('folds long lines at 75 octets without splitting multi-byte characters', () => {
    const line = 'NOTE:' + '河合健斗'.repeat(20);
    const folded = foldLine(line);
    const parts = folded.split('\r\n');
    expect(parts.length).toBeGreaterThan(1);
    for (const p of parts) expect(new TextEncoder().encode(p).length).toBeLessThanOrEqual(75);
    expect(parts.slice(1).every((p) => p.startsWith(' '))).toBe(true);
    expect(parts.map((p, i) => (i ? p.slice(1) : p)).join('')).toBe(line);
  });
});
