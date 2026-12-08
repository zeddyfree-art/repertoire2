import { createElement, Fragment, useSyncExternalStore, type ReactNode } from 'react';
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

// The app's language. UK English is the text the app is written in; every text has its Spanish and Dutch next to it
// (src/lib/messages/), so the compiler refuses a text without them. US English only differs where it is spelled
// differently.
//
// To translate more: add the texts to a file in src/lib/messages/ (one per part of the app) and show them with
// t('key') for plain text or rich('key') for text with <b>, <i>, <k> (a key) or parts that are themselves elements.

export type Lang = 'en-GB' | 'en-US' | 'es' | 'nl';
export const LANGS: { id: Lang; name: string }[] = [
  { id: 'en-GB', name: 'English (UK)' },
  { id: 'en-US', name: 'English (US)' },
  { id: 'es', name: 'Español' },
  { id: 'nl', name: 'Nederlands' },
];

const MESSAGES = { ...core, ...train, ...home, ...settings, ...legacy, ...build, ...nags, ...explorer, ...tree, ...play, ...games, ...check, ...skills, ...endgames, ...about } satisfies Record<string, Entry>;
export type MessageKey = keyof typeof MESSAGES;

const KEY = 'repertoire2-language';

/** The language the browser asks for, when it is one of ours; otherwise UK English, the app's own. */
export function detectLang(languages: readonly string[] = typeof navigator !== 'undefined' ? navigator.languages ?? [navigator.language] : []): Lang {
  for (const l of languages) {
    const code = l.toLowerCase();
    if (code.startsWith('es')) return 'es';
    if (code.startsWith('nl')) return 'nl';
    if (code === 'en-us') return 'en-US';
    if (code.startsWith('en')) return 'en-GB';
  }
  return 'en-GB';
}

function read(): Lang {
  try {
    const value = typeof localStorage !== 'undefined' ? localStorage.getItem(KEY) : null;
    if (LANGS.some((l) => l.id === value)) return value as Lang;
  } catch {
    /* private browsing */
  }
  // Tests run in UK English, whatever the machine's language.
  if (import.meta.env?.MODE === 'test') return 'en-GB';
  return detectLang();
}

let current: Lang = read();
const listeners = new Set<() => void>();

function applyLang() {
  if (typeof document !== 'undefined') document.documentElement.lang = current;
}
applyLang();

export function lang(): Lang {
  return current;
}

export function setLang(value: Lang) {
  current = value;
  try {
    localStorage.setItem(KEY, value);
  } catch {
    /* private browsing */
  }
  applyLang();
  for (const listener of listeners) listener();
}

function raw(key: MessageKey, language: Lang): string {
  const e = MESSAGES[key] as Entry | undefined;
  if (!e) return key;
  if (language === 'es') return e.es;
  if (language === 'nl') return e.nl;
  if (language === 'en-US') return e.us ?? e.en;
  return e.en;
}

const TOKEN = /<[bik]>|<\/[bik]>|\{(\w+)(?:\|([^|}]*)\|([^}]*))?\}/g;

/** The text for a key in the current language, with {name} and {n|one|other} filled in. Bold and italic marks are left out. */
export function t(key: MessageKey, vars?: Record<string, string | number>, language: Lang = current): string {
  return raw(key, language).replace(TOKEN, (tok, name?: string, one?: string, other?: string) => {
    if (!name) return '';
    const v = vars?.[name];
    if (one !== undefined) return v === 1 ? one : (other ?? '');
    return v === undefined ? tok : String(v);
  });
}

/** The text for a key as React content: <b> and <i> become elements, and {name} can be any content (a move in bold,
 *  a number, a link). */
export function rich(key: MessageKey, vars?: Record<string, ReactNode>, language: Lang = current): ReactNode {
  const text = raw(key, language);
  const stack: ReactNode[][] = [[]];
  const tags: string[] = [];
  let last = 0;
  let n = 0;
  for (const m of text.matchAll(TOKEN)) {
    const top = stack[stack.length - 1];
    if (m.index > last) top.push(text.slice(last, m.index));
    last = m.index + m[0].length;
    const [tok, name, one, other] = m;
    if (tok.length === 3 && tok[0] === '<') {
      tags.push(tok[1]);
      stack.push([]);
    } else if (tok[1] === '/') {
      const children = stack.pop()!;
      const tag = tags.pop()!;
      // <k> is a key on the keyboard.
      stack[stack.length - 1].push(tag === 'k' ? createElement('span', { key: n++, className: 'kbd' }, ...children) : createElement(tag, { key: n++ }, ...children));
    } else if (one !== undefined) {
      top.push(vars?.[name] === 1 ? one : (other ?? ''));
    } else {
      const v = vars?.[name];
      top.push(v === undefined ? tok : typeof v === 'object' && v !== null ? createElement(Fragment, { key: n++ }, v) : String(v));
    }
  }
  if (last < text.length) stack[stack.length - 1].push(text.slice(last));
  return createElement(Fragment, null, ...stack[0]);
}

/** Re-renders the component when the language changes; returns the current one. */
export function useLang(): Lang {
  return useSyncExternalStore(
    (listener) => {
      listeners.add(listener);
      return () => {
        listeners.delete(listener);
      };
    },
    lang,
    () => 'en-GB' as Lang,
  );
}

/** A table of names by id that reads `prefix.id` in the current language whenever it is used. */
export function localized<K extends string>(prefix: string): Readonly<Record<K, string>> {
  return new Proxy({} as Record<K, string>, { get: (_, id) => t(`${prefix}.${String(id)}` as MessageKey) });
}

/** Every key, for tests. */
export const messageKeys = Object.keys(MESSAGES) as MessageKey[];

/** The feedback e-mail with its subject and opening lines replaced: for asking for another language. */
export function withSubjectAndBody(href: string, subject: string, body: string): string {
  return href.replace(/subject=[^&]*/, `subject=${encodeURIComponent(subject)}`).replace(/body=/, `body=${encodeURIComponent(body)}`);
}
