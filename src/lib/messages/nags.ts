import type { Entry } from './entry';

/** Annotation symbols (NAGs): what ! ?! ± and the others mean. */
export const nags = {
  'nag.1': {
    en: 'Good move',
    es: 'Buena jugada',
    nl: 'Goede zet',
  },
  'nag.2': {
    en: 'Mistake',
    es: 'Error',
    nl: 'Fout',
  },
  'nag.3': {
    en: 'Brilliant move',
    es: 'Jugada brillante',
    nl: 'Briljante zet',
  },
  'nag.4': {
    en: 'Blunder',
    es: 'Error grave',
    nl: 'Blunder',
  },
  'nag.5': {
    en: 'Interesting move',
    es: 'Jugada interesante',
    nl: 'Interessante zet',
  },
  'nag.6': {
    en: 'Dubious move',
    es: 'Jugada dudosa',
    nl: 'Twijfelachtige zet',
  },
  'nag.7': {
    en: 'Forced move',
    es: 'Jugada forzada',
    nl: 'Gedwongen zet',
  },
  'nag.8': {
    en: 'Only move',
    es: 'Única jugada',
    nl: 'Enige zet',
  },
  'nag.10': {
    en: 'Equal position',
    es: 'Posición igualada',
    nl: 'Gelijke stelling',
  },
  'nag.11': {
    en: 'Equal chances, quiet position',
    es: 'Igualdad de opciones, posición tranquila',
    nl: 'Gelijke kansen, rustige stelling',
  },
  'nag.12': {
    en: 'Equal chances, active position',
    es: 'Igualdad de opciones, posición activa',
    nl: 'Gelijke kansen, actieve stelling',
  },
  'nag.13': {
    en: 'Unclear position',
    es: 'Posición poco clara',
    nl: 'Onduidelijke stelling',
  },
  'nag.14': {
    en: 'White is slightly better',
    es: 'Las blancas están ligeramente mejor',
    nl: 'Wit staat iets beter',
  },
  'nag.15': {
    en: 'Black is slightly better',
    es: 'Las negras están ligeramente mejor',
    nl: 'Zwart staat iets beter',
  },
  'nag.16': {
    en: 'White is better',
    es: 'Las blancas están mejor',
    nl: 'Wit staat beter',
  },
  'nag.17': {
    en: 'Black is better',
    es: 'Las negras están mejor',
    nl: 'Zwart staat beter',
  },
  'nag.18': {
    en: 'White is winning',
    es: 'Las blancas ganan',
    nl: 'Wit staat gewonnen',
  },
  'nag.19': {
    en: 'Black is winning',
    es: 'Las negras ganan',
    nl: 'Zwart staat gewonnen',
  },
  'nag.22': {
    en: 'White is in zugzwang',
    es: 'Las blancas están en zugzwang',
    nl: 'Wit staat in zugzwang',
  },
  'nag.23': {
    en: 'Black is in zugzwang',
    es: 'Las negras están en zugzwang',
    nl: 'Zwart staat in zugzwang',
  },
  'nag.32': {
    en: 'White is ahead in development',
    es: 'Las blancas van por delante en desarrollo',
    nl: 'Wit heeft een ontwikkelingsvoorsprong',
  },
  'nag.33': {
    en: 'Black is ahead in development',
    es: 'Las negras van por delante en desarrollo',
    nl: 'Zwart heeft een ontwikkelingsvoorsprong',
  },
  'nag.36': {
    en: 'White has the initiative',
    es: 'Las blancas tienen la iniciativa',
    nl: 'Wit heeft het initiatief',
  },
  'nag.37': {
    en: 'Black has the initiative',
    es: 'Las negras tienen la iniciativa',
    nl: 'Zwart heeft het initiatief',
  },
  'nag.40': {
    en: 'White has the attack',
    es: 'Las blancas tienen el ataque',
    nl: 'Wit heeft de aanval',
  },
  'nag.41': {
    en: 'Black has the attack',
    es: 'Las negras tienen el ataque',
    nl: 'Zwart heeft de aanval',
  },
  'nag.44': {
    en: 'White has compensation for the material',
    es: 'Las blancas tienen compensación por el material',
    nl: 'Wit heeft compensatie voor het materiaal',
  },
  'nag.45': {
    en: 'Black has compensation for the material',
    es: 'Las negras tienen compensación por el material',
    nl: 'Zwart heeft compensatie voor het materiaal',
  },
  'nag.132': {
    en: 'White has counterplay',
    es: 'Las blancas tienen contrajuego',
    nl: 'Wit heeft tegenspel',
  },
  'nag.133': {
    en: 'Black has counterplay',
    es: 'Las negras tienen contrajuego',
    nl: 'Zwart heeft tegenspel',
  },
  'nag.138': {
    en: 'White is in time trouble',
    es: 'Las blancas están en apuros de tiempo',
    nl: 'Wit zit in tijdnood',
  },
  'nag.139': {
    en: 'Black is in time trouble',
    es: 'Las negras están en apuros de tiempo',
    nl: 'Zwart zit in tijdnood',
  },
  'nag.140': {
    en: 'With the idea',
    es: 'Con la idea',
    nl: 'Met het idee',
  },
  'nag.142': {
    en: 'Better is',
    es: 'Mejor es',
    nl: 'Beter is',
  },
  'nag.145': {
    en: 'Editorial comment',
    es: 'Comentario editorial',
    nl: 'Redactioneel commentaar',
  },
  'nag.146': {
    en: 'Novelty',
    es: 'Novedad',
    nl: 'Nieuwtje',
  },
  'nag.other': {
    en: 'Annotation ${n}',
    es: 'Anotación ${n}',
    nl: 'Annotatie ${n}',
  },
} satisfies Record<string, Entry>;
