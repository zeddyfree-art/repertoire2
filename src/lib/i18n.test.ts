import { isValidElement, type ReactElement, type ReactNode } from 'react';
import { describe, expect, it } from 'vitest';
import { detectLang, rich, t, withSubjectAndBody } from './i18n';
import type { Entry } from './messages/entry';
import { core } from './messages/core';
import { train } from './messages/train';
import { home } from './messages/home';
import { settings } from './messages/settings';
import { legacy } from './messages/legacy';
import { build } from './messages/build';
import { nags } from './messages/nags';
import { explorer } from './messages/explorer';
import { tree } from './messages/tree';
import { play } from './messages/play';
import { games } from './messages/games';
import { check } from './messages/check';
import { skills } from './messages/skills';
import { endgames } from './messages/endgames';
import { about } from './messages/about';

const parts: Record<string, Record<string, Entry>> = { core, train, home, settings, legacy, build, nags, explorer, tree, play, games, check, skills, endgames, about };

/** The placeholders and marks of a text, to compare languages. */
const shape = (s: string) => ({
  vars: [...new Set([...s.matchAll(/\{(\w+)/g)].map((m) => m[1]))].sort(),
  bold: s.split('<b>').length - 1,
  italic: s.split('<i>').length - 1,
  keys: s.split('<k>').length - 1,
});

/** Rendered text of rich() output, with bold as **…**. */
function text(node: ReactNode): string {
  if (node === null || node === undefined || typeof node === 'boolean') return '';
  if (typeof node === 'string' || typeof node === 'number') return String(node);
  if (Array.isArray(node)) return node.map(text).join('');
  if (isValidElement(node)) {
    const el = node as ReactElement<{ children?: ReactNode }>;
    const inner = text(el.props.children);
    return el.type === 'b' ? `**${inner}**` : inner;
  }
  return '';
}

describe('i18n', () => {
  it('has no key in two parts of the app', () => {
    const seen = new Map<string, string>();
    for (const [part, msgs] of Object.entries(parts))
      for (const key of Object.keys(msgs)) {
        expect(seen.get(key), `${key} in ${part}`).toBeUndefined();
        seen.set(key, part);
      }
  });

  it('gives every language the same placeholders and marks as English', () => {
    for (const msgs of Object.values(parts))
      for (const [key, e] of Object.entries(msgs))
        for (const other of [e.es, e.nl, e.us].filter((x): x is string => x !== undefined))
          expect(shape(other), key).toEqual(shape(e.en));
  });

  it('falls back to UK English where US English spells nothing differently', () => {
    expect(t('nav.train', undefined, 'en-US')).toBe('Train');
    expect(t('set.colourMode', undefined, 'en-US')).toBe('Color mode');
    expect(t('set.colourMode', undefined, 'en-GB')).toBe('Colour mode');
  });

  it('fills in values and picks the plural form', () => {
    expect(t('ws.today', { n: 5 }, 'es')).toBe('5 hoy');
    expect(t('news.title', { version: '1.8.0' }, 'nl')).toBe('Nieuw in versie 1.8.0');
    expect(t('tv.leeches', { n: 1 }, 'en-GB')).toBe('1 move you keep missing');
    expect(t('tv.leeches', { n: 3 }, 'nl')).toBe('3 zetten die je blijft missen');
    expect(t('iv.d', { n: 1 }, 'es')).toBe('1 día');
  });

  it('leaves bold marks out of plain text and turns them into elements in rich text', () => {
    expect(t('tr.newMove', { san: 'Nf3' }, 'en-GB')).toBe('New move: play Nf3');
    expect(text(rich('tr.newMove', { san: 'Nf3' }, 'es'))).toBe('Jugada nueva: juega **Nf3**');
    expect(text(rich('tv.resetBody', { n: 12, learned: 4 }, 'nl'))).toMatch(/^Al je \*\*12\*\* zetten worden weer nieuw \(\*\*4\*\* daarvan/);
  });

  it('picks the browser language when it is one of ours', () => {
    expect(detectLang(['es-MX', 'en'])).toBe('es');
    expect(detectLang(['nl-BE'])).toBe('nl');
    expect(detectLang(['en-US'])).toBe('en-US');
    expect(detectLang(['en-AU'])).toBe('en-GB');
    expect(detectLang(['fr-FR'])).toBe('en-GB');
  });

  it('replaces the subject and puts the request above the device details', () => {
    const href = withSubjectAndBody('mailto:x@example.org?subject=App%20feedback&body=%0A%E2%80%94v1', 'Taal', 'Taal: ');
    expect(href).toBe('mailto:x@example.org?subject=Taal&body=Taal%3A%20%0A%E2%80%94v1');
  });
});
