import { describe, expect, it } from 'vitest';
import { detectLang, missingKeys, t, withSubjectAndBody } from './i18n';

describe('i18n', () => {
  it('translates every key into Spanish and Dutch', () => {
    expect(missingKeys('es')).toEqual([]);
    expect(missingKeys('nl')).toEqual([]);
  });

  it('falls back to UK English where US English spells nothing differently', () => {
    expect(t('nav.train', undefined, 'en-US')).toBe('Train');
    expect(t('set.colourMode', undefined, 'en-US')).toBe('Color mode');
    expect(t('set.colourMode', undefined, 'en-GB')).toBe('Colour mode');
  });

  it('fills in values', () => {
    expect(t('ws.today', { n: 5 }, 'es')).toBe('5 hoy');
    expect(t('news.title', { version: '1.8.0' }, 'nl')).toBe('Nieuw in versie 1.8.0');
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
