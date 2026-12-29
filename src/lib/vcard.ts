/**
 * Build a vCard 3.0 file (widest support: iOS Contacts, Android, Outlook).
 * Only fields that are set are written — no phone number, no postal address.
 */
export interface VCardInput {
  givenName: string;
  familyName: string;
  fullName: string;
  /** Name in native script, kept in the note so it is searchable in the phone book. */
  nativeName?: string;
  title?: string;
  email?: string;
  /** Labelled URLs; empty ones are skipped. */
  urls?: { label: string; url: string }[];
  note?: string;
  /** ISO timestamp for REV. */
  revision?: string;
}

/** Escape per RFC 2426 §4: backslash, comma, semicolon, newline. */
export function escapeVCard(value: string): string {
  return value.replace(/\\/g, '\\\\').replace(/\n/g, '\\n').replace(/,/g, '\\,').replace(/;/g, '\\;');
}

/** Fold lines longer than 75 octets (RFC 2426 §2.6) without splitting a UTF-8 character. */
export function foldLine(line: string): string {
  const enc = new TextEncoder();
  if (enc.encode(line).length <= 75) return line;
  const parts: string[] = [];
  let current = '';
  let bytes = 0;
  for (const ch of line) {
    const size = enc.encode(ch).length;
    const limit = parts.length === 0 ? 75 : 74; // continuation lines start with a space
    if (bytes + size > limit) {
      parts.push(current);
      current = '';
      bytes = 0;
    }
    current += ch;
    bytes += size;
  }
  if (current) parts.push(current);
  return parts.join('\r\n ');
}

export function buildVCard(input: VCardInput): string {
  const lines: string[] = ['BEGIN:VCARD', 'VERSION:3.0'];
  lines.push(`N:${escapeVCard(input.familyName)};${escapeVCard(input.givenName)};;;`);
  lines.push(`FN:${escapeVCard(input.fullName)}`);
  if (input.nativeName) lines.push(`NICKNAME:${escapeVCard(input.nativeName)}`);
  if (input.title) lines.push(`TITLE:${escapeVCard(input.title)}`);
  if (input.email) lines.push(`EMAIL;TYPE=INTERNET:${escapeVCard(input.email)}`);

  const urls = (input.urls ?? []).filter((u) => u.url.trim());
  urls.forEach((u, i) => {
    // itemN grouping lets iOS show a custom label for each URL.
    lines.push(`item${i + 1}.URL:${u.url.trim()}`);
    lines.push(`item${i + 1}.X-ABLabel:${escapeVCard(u.label)}`);
  });

  const note = [input.nativeName, input.note].filter(Boolean).join(' — ');
  if (note) lines.push(`NOTE:${escapeVCard(note)}`);
  if (input.revision) lines.push(`REV:${input.revision}`);
  lines.push('END:VCARD');
  return lines.map(foldLine).join('\r\n') + '\r\n';
}
