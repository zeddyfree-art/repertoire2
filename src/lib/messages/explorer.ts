import type { Entry } from './entry';

/** The database and engine panels, and messages from Lichess. */
export const explorer = {
  'side.white': {
    en: 'white',
    es: 'blancas',
    nl: 'wit',
  },
  'side.black': {
    en: 'black',
    es: 'negras',
    nl: 'zwart',
  },
  'xp.masters': {
    en: 'Master games (2200+ OTB)',
    es: 'Partidas de maestros (2200+ presenciales)',
    nl: 'Meesterpartijen (2200+ aan het bord)',
  },
  'xp.allRatings': {
    en: 'All ratings',
    es: 'Todos los ratings',
    nl: 'Alle ratings',
  },
  'xp.allSpeeds': {
    en: 'all time controls',
    es: 'todos los ritmos',
    nl: 'alle tijdsindelingen',
  },
  'xp.connect': {
    en: '<b>Connect your Lichess account</b> to use the database. Since 2026 Lichess requires a (free) login for it; your password never reaches this app.',
    es: '<b>Conecta tu cuenta de Lichess</b> para usar la base de datos. Desde 2026 Lichess exige iniciar sesión (gratis); tu contraseña nunca llega a esta app.',
    nl: '<b>Koppel je Lichess-account</b> om de database te gebruiken. Sinds 2026 vereist Lichess daarvoor een (gratis) login; je wachtwoord komt nooit bij deze app.',
  },
  'xp.orToken': {
    en: 'Or paste a token…',
    es: 'O pega un token…',
    nl: 'Of plak een token…',
  },
  'xp.filters': {
    en: 'Change filters',
    es: 'Cambiar filtros',
    nl: 'Filters wijzigen',
  },
  'xp.loading': {
    en: 'loading…',
    es: 'cargando…',
    nl: 'laden…',
  },
  'xp.games': {
    en: '{n} games',
    es: '{n} partidas',
    nl: '{n} partijen',
  },
  'xp.filterHelp': {
    en: 'Rating = average of both players. These filters belong to the profile <b>{name}</b> and are also used by the gap check.',
    es: 'Rating = media de ambos jugadores. Estos filtros pertenecen al perfil <b>{name}</b> y también los usa la búsqueda de huecos.',
    nl: 'Rating = gemiddelde van beide spelers. Deze filters horen bij het profiel <b>{name}</b> en worden ook gebruikt door de gatencontrole.',
  },
  'xp.none': {
    en: 'No games in this position with these filters.',
    es: 'No hay partidas en esta posición con estos filtros.',
    nl: 'Geen partijen in deze stelling met deze filters.',
  },
  'xp.move': {
    en: 'Move',
    es: 'Jugada',
    nl: 'Zet',
  },
  'xp.played': {
    en: 'Played',
    es: 'Jugada en',
    nl: 'Gespeeld',
  },
  'xp.gamesCol': {
    en: 'Games',
    es: 'Partidas',
    nl: 'Partijen',
  },
  'xp.wdl': {
    en: 'White · draw · black',
    es: 'Blancas · tablas · negras',
    nl: 'Wit · remise · zwart',
  },
  'xp.inRep': {
    en: 'In your repertoire',
    es: 'En tu repertorio',
    nl: 'In je repertoire',
  },
  'xp.playedIn': {
    en: 'Played in {pct} of the games here',
    es: 'Jugada en el {pct} de las partidas aquí',
    nl: 'Gespeeld in {pct} van de partijen hier',
  },
  'xp.playedReach': {
    en: '; about {pct} of all your games with {side} (this move order)',
    es: '; cerca del {pct} de todas tus partidas con {side} (este orden de jugadas)',
    nl: '; ongeveer {pct} van al je partijen met {side} (deze zetvolgorde)',
  },
  'xp.gap': {
    en: 'gap',
    es: 'hueco',
    nl: 'gat',
  },
  'xp.add': {
    en: 'Add to repertoire',
    es: 'Añadir al repertorio',
    nl: 'Aan repertoire toevoegen',
  },
  'xp.reach': {
    en: 'You reach this position in about <b>{reach}</b> of your games with {side} (along this move order), so a reply played here in {share} is about {part} of them. The Check counts gaps by that share of all your games.',
    es: 'Llegas a esta posición en cerca del <b>{reach}</b> de tus partidas con {side} (por este orden de jugadas), así que una respuesta jugada aquí en el {share} supone cerca del {part} de ellas. La Revisión cuenta los huecos según esa parte de todas tus partidas.',
    nl: 'Je bereikt deze stelling in ongeveer <b>{reach}</b> van je partijen met {side} (via deze zetvolgorde), dus een antwoord dat hier in {share} gespeeld wordt is ongeveer {part} daarvan. De Controle telt gaten naar dat aandeel van al je partijen.',
  },
  'xp.wdlTitle': {
    en: 'White {w}% · draw {d}% · black {b}%',
    es: 'Blancas {w}% · tablas {d}% · negras {b}%',
    nl: 'Wit {w}% · remise {d}% · zwart {b}%',
  },
  'en.engine': {
    en: 'Engine',
    es: 'Motor',
    nl: 'Engine',
  },
  'en.cloud': {
    en: 'Lichess cloud',
    es: 'Nube de Lichess',
    nl: 'Lichess-cloud',
  },
  'en.local': {
    en: 'Stockfish 19 (local)',
    es: 'Stockfish 19 (local)',
    nl: 'Stockfish 19 (lokaal)',
  },
  'en.depth': {
    en: 'depth {n}',
    es: 'profundidad {n}',
    nl: 'diepte {n}',
  },
  'en.thinking': {
    en: 'thinking…',
    es: 'pensando…',
    nl: 'denkt na…',
  },
  'en.help': {
    en: 'Uses the Lichess cloud evaluation first (deep and instant). If there is none, Stockfish 19 runs locally in your browser.',
    es: 'Usa primero la evaluación en la nube de Lichess (profunda e instantánea). Si no la hay, Stockfish 19 funciona localmente en tu navegador.',
    nl: 'Gebruikt eerst de cloudevaluatie van Lichess (diep en direct). Is die er niet, dan draait Stockfish 19 lokaal in je browser.',
  },
  'lc.tokenInvalid': {
    en: 'Token invalid or revoked',
    es: 'Token no válido o revocado',
    nl: 'Token ongeldig of ingetrokken',
  },
  'lc.responded': {
    en: 'Lichess responded {status}',
    es: 'Lichess respondió {status}',
    nl: 'Lichess antwoordde {status}',
  },
  'lc.cancelled': {
    en: 'Login cancelled ({error})',
    es: 'Inicio de sesión cancelado ({error})',
    nl: 'Inloggen geannuleerd ({error})',
  },
  'lc.mismatch': {
    en: 'Login failed (state mismatch)',
    es: 'Error al iniciar sesión (el estado no coincide)',
    nl: 'Inloggen mislukt (status komt niet overeen)',
  },
  'lc.noToken': {
    en: 'Could not obtain token ({status})',
    es: 'No se pudo obtener el token ({status})',
    nl: 'Kon geen token krijgen ({status})',
  },
  'lc.noDb': {
    en: 'Could not reach the Lichess database. Check your internet connection.',
    es: 'No se pudo conectar con la base de datos de Lichess. Revisa tu conexión a internet.',
    nl: 'De Lichess-database was niet bereikbaar. Controleer je internetverbinding.',
  },
  'lc.explorer': {
    en: 'Opening Explorer: error {status}',
    es: 'Explorador de aperturas: error {status}',
    nl: 'Opening Explorer: fout {status}',
  },
  'lc.noLichess': {
    en: 'Could not reach Lichess.',
    es: 'No se pudo conectar con Lichess.',
    nl: 'Lichess was niet bereikbaar.',
  },
  'lc.cloud': {
    en: 'Cloud eval: error {status}',
    es: 'Evaluación en la nube: error {status}',
    nl: 'Cloudevaluatie: fout {status}',
  },
  'lc.answered': {
    en: 'Lichess answered {status}',
    es: 'Lichess respondió {status}',
    nl: 'Lichess antwoordde {status}',
  },
  'lc.auth': {
    en: 'The Lichess Opening Explorer requires you to log in with a (free) Lichess account.',
    es: 'El explorador de aperturas de Lichess exige iniciar sesión con una cuenta (gratuita) de Lichess.',
    nl: 'De Opening Explorer van Lichess vereist dat je inlogt met een (gratis) Lichess-account.',
  },
  'lc.slow': {
    en: 'Lichess asks us to slow down (too many requests). Try again in a minute.',
    es: 'Lichess pide ir más despacio (demasiadas solicitudes). Inténtalo de nuevo en un minuto.',
    nl: 'Lichess vraagt om het rustiger aan te doen (te veel verzoeken). Probeer het over een minuut opnieuw.',
  },
} satisfies Record<string, Entry>;
