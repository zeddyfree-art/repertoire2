import { useSyncExternalStore } from 'react';

// The app's language. English (UK) is the text the app is written in; the other languages translate it key by key.
// A key a language has no text for yet falls back to English, so a screen can be translated a piece at a time.
//
// To translate more: give the text a key in EN below, use t('key') where it is shown, and add the key to ES and NL
// (US English only needs the words spelled differently).

export type Lang = 'en-GB' | 'en-US' | 'es' | 'nl';
export const LANGS: { id: Lang; name: string }[] = [
  { id: 'en-GB', name: 'English (UK)' },
  { id: 'en-US', name: 'English (US)' },
  { id: 'es', name: 'Español' },
  { id: 'nl', name: 'Nederlands' },
];

const KEY = 'repertoire2-language';

const EN = {
  // Navigation and top bar
  'nav.home': 'Home',
  'nav.train': 'Train',
  'nav.build': 'Build',
  'nav.tree': 'Tree',
  'nav.play': 'Play',
  'nav.skills': 'Skills',
  'nav.games': 'Games',
  'nav.audit': 'Check',
  'nav.settings': 'Settings',
  'top.appearance': 'Appearance',
  'top.light': 'Light theme',
  'top.auto': 'Follow system appearance',
  'top.autoLabel': 'Automatic theme',
  'top.dark': 'Dark theme',
  'top.undo': 'Undo (Ctrl+Z)',
  'top.redo': 'Redo (Ctrl+Y)',
  'top.close': 'Close',
  'sync.synced': 'Synced with Google Drive',
  'sync.syncing': 'Syncing…',
  'sync.pending': 'Changes waiting to sync',
  'sync.needsAuth': 'Sync paused — click to reconnect Google Drive',
  'sync.error': 'Sync error: {error}',

  // Workspace headers
  'ws.build.eyebrow': 'OPENING WORKSHOP',
  'ws.build.title': 'Build your repertoire',
  'ws.build.lead': 'Prepare your moves, explore alternatives and refine every line.',
  'ws.train.eyebrow': 'PRACTICE STUDIO',
  'ws.train.title': 'Train with purpose',
  'ws.train.lead': 'Turn prepared moves into confident decisions at the board.',
  'ws.tree.eyebrow': 'OPENING ATLAS',
  'ws.tree.title': 'Explore your repertoire',
  'ws.tree.lead': 'See the structure of every variation and find your next idea.',
  'ws.play.eyebrow': 'THE PLAYING ROOM',
  'ws.play.title': 'Play against Maia',
  'ws.play.lead': 'Put your preparation to work against a human-like opponent.',
  'ws.skills.eyebrow': 'SKILLS STUDIO',
  'ws.skills.title': 'Tactics, calculation, endgames',
  'ws.skills.lead': 'Learn the patterns step by step, calculate without moving the pieces, and keep your endgames automatic.',
  'ws.games.eyebrow': 'GAME JOURNAL',
  'ws.games.title': 'Your games & insights',
  'ws.games.lead': 'Learn from real games and turn missed chances into lasting knowledge.',
  'ws.audit.eyebrow': 'REPERTOIRE REVIEW',
  'ws.audit.title': 'Check your preparation',
  'ws.audit.lead': 'Find gaps, examine critical moves and strengthen your opening lines.',
  'ws.settings.eyebrow': 'YOUR STUDIO',
  'ws.settings.title': 'Settings & preferences',
  'ws.settings.lead': 'Personalise the workspace, manage your players and protect your studies.',
  'ws.workingRep': 'Working repertoire',
  'ws.today': '{n} today',
  'ws.lines': '{n} lines',

  // Footer and feedback
  'footer.feedback': 'Send feedback',
  'footer.about': 'About',
  'footer.privacy': 'Privacy Policy',
  'footer.terms': 'Terms of Service',
  'footer.source': 'Source code (GPL-3.0)',
  'footer.problem': 'Report a problem',
  'news.title': 'What’s new in version {version}',
  'news.feedback': 'Something not right, or an idea?',
  'news.ok': 'Nice!',

  // Onboarding
  'start.title': 'Opening repertoire',
  'start.lead': 'Build, check and train your openings — no move limit.',
  'start.help':
    'Everything stays on your device unless you connect Google Drive. You can add more players later (each with their own repertoires, training schedule and database filters) — handy if several people share this device.',
  'start.yourName': 'Your name',
  'start.player': 'Player {n}',
  'start.name': 'Name',
  'start.me': 'Me',
  'start.remove': 'Remove',
  'start.addPlayer': 'Add another player',
  'start.later': 'You can change all of this later in Settings.',
  'start.go': 'Get started',
  'start.otherDevice': 'Already using this app on another device?',
  'start.loading': 'Loading…',
  'start.fromDrive': 'Load my data from Google Drive',
  'start.noData': 'Connected. There is no data in your Drive yet — create a player to start.',
  'level.beginner': 'Beginner (up to ±1200)',
  'level.club': 'Club player (±1200–1800)',
  'level.strong': 'Strong (1800+)',

  // Settings
  'set.sections': 'Settings sections',
  'set.players': 'Players',
  'set.appearance': 'Appearance',
  'set.language': 'Language',
  'set.sync': 'Cloud sync',
  'set.lichess': 'Lichess',
  'set.backups': 'Backups',
  'set.import': 'Old app import',
  'set.colourMode': 'Colour mode',
  'set.modeAuto': 'Automatic — follow device',
  'set.modeLight': 'Light — warm ivory',
  'set.modeDark': 'Dark — charcoal and sage',
  'set.appearanceHelp': 'This preference applies only to Repertoire 2. Your board colours remain independently configurable.',
  'set.languageLabel': 'Language of the app',
  'set.languageHelp':
    'The translation is new: menus, page headings and settings are translated first, the rest of the app follows step by step and stays in English until then. Kept on this device.',
  'set.requestLanguage': 'Request another language',
  'set.requestHelp': 'Opens an e-mail to the maker. Write which language you would like, and tell us if you would help translate it.',
  'set.requestSubject': 'Repertoire 2 — language request',
  'set.requestBody': 'Language I would like: \n\nI could help translate it: yes / no',
} as const;

export type MessageKey = keyof typeof EN;
type Messages = Partial<Record<MessageKey, string>>;

const EN_US: Messages = {
  'ws.settings.lead': 'Personalize the workspace, manage your players and protect your studies.',
  'set.colourMode': 'Color mode',
  'set.appearanceHelp': 'This preference applies only to Repertoire 2. Your board colors remain independently configurable.',
  'set.requestHelp': 'Opens an email to the maker. Write which language you would like, and tell us if you would help translate it.',
};

const ES: Messages = {
  'nav.home': 'Inicio',
  'nav.train': 'Entrenar',
  'nav.build': 'Construir',
  'nav.tree': 'Árbol',
  'nav.play': 'Jugar',
  'nav.skills': 'Habilidades',
  'nav.games': 'Partidas',
  'nav.audit': 'Revisar',
  'nav.settings': 'Ajustes',
  'top.appearance': 'Apariencia',
  'top.light': 'Tema claro',
  'top.auto': 'Seguir la apariencia del sistema',
  'top.autoLabel': 'Tema automático',
  'top.dark': 'Tema oscuro',
  'top.undo': 'Deshacer (Ctrl+Z)',
  'top.redo': 'Rehacer (Ctrl+Y)',
  'top.close': 'Cerrar',
  'sync.synced': 'Sincronizado con Google Drive',
  'sync.syncing': 'Sincronizando…',
  'sync.pending': 'Cambios pendientes de sincronizar',
  'sync.needsAuth': 'Sincronización en pausa — haz clic para volver a conectar Google Drive',
  'sync.error': 'Error de sincronización: {error}',

  'ws.build.eyebrow': 'TALLER DE APERTURAS',
  'ws.build.title': 'Construye tu repertorio',
  'ws.build.lead': 'Prepara tus jugadas, explora alternativas y pule cada línea.',
  'ws.train.eyebrow': 'ESTUDIO DE PRÁCTICA',
  'ws.train.title': 'Entrena con un propósito',
  'ws.train.lead': 'Convierte las jugadas preparadas en decisiones seguras frente al tablero.',
  'ws.tree.eyebrow': 'ATLAS DE APERTURAS',
  'ws.tree.title': 'Explora tu repertorio',
  'ws.tree.lead': 'Ve la estructura de cada variante y encuentra tu próxima idea.',
  'ws.play.eyebrow': 'SALA DE JUEGO',
  'ws.play.title': 'Juega contra Maia',
  'ws.play.lead': 'Pon tu preparación a prueba contra un rival que juega como un humano.',
  'ws.skills.eyebrow': 'ESTUDIO DE HABILIDADES',
  'ws.skills.title': 'Táctica, cálculo, finales',
  'ws.skills.lead': 'Aprende los patrones paso a paso, calcula sin mover las piezas y automatiza tus finales.',
  'ws.games.eyebrow': 'DIARIO DE PARTIDAS',
  'ws.games.title': 'Tus partidas y estadísticas',
  'ws.games.lead': 'Aprende de partidas reales y convierte las oportunidades perdidas en conocimiento duradero.',
  'ws.audit.eyebrow': 'REVISIÓN DEL REPERTORIO',
  'ws.audit.title': 'Revisa tu preparación',
  'ws.audit.lead': 'Encuentra huecos, examina las jugadas críticas y refuerza tus líneas de apertura.',
  'ws.settings.eyebrow': 'TU ESTUDIO',
  'ws.settings.title': 'Ajustes y preferencias',
  'ws.settings.lead': 'Personaliza el espacio de trabajo, gestiona tus jugadores y protege tus estudios.',
  'ws.workingRep': 'Repertorio de trabajo',
  'ws.today': '{n} hoy',
  'ws.lines': '{n} líneas',

  'footer.feedback': 'Enviar comentarios',
  'footer.about': 'Acerca de',
  'footer.privacy': 'Política de privacidad',
  'footer.terms': 'Condiciones de uso',
  'footer.source': 'Código fuente (GPL-3.0)',
  'footer.problem': 'Informar de un problema',
  'news.title': 'Novedades de la versión {version}',
  'news.feedback': '¿Algo no va bien, o tienes una idea?',
  'news.ok': '¡Genial!',

  'start.title': 'Repertorio de aperturas',
  'start.lead': 'Construye, revisa y entrena tus aperturas, sin límite de jugadas.',
  'start.help':
    'Todo se queda en tu dispositivo a menos que conectes Google Drive. Más adelante puedes añadir más jugadores (cada uno con sus propios repertorios, calendario de entrenamiento y filtros de base de datos), útil si varias personas comparten este dispositivo.',
  'start.yourName': 'Tu nombre',
  'start.player': 'Jugador {n}',
  'start.name': 'Nombre',
  'start.me': 'Yo',
  'start.remove': 'Quitar',
  'start.addPlayer': 'Añadir otro jugador',
  'start.later': 'Puedes cambiar todo esto más tarde en Ajustes.',
  'start.go': 'Empezar',
  'start.otherDevice': '¿Ya usas esta aplicación en otro dispositivo?',
  'start.loading': 'Cargando…',
  'start.fromDrive': 'Cargar mis datos desde Google Drive',
  'start.noData': 'Conectado. Todavía no hay datos en tu Drive: crea un jugador para empezar.',
  'level.beginner': 'Principiante (hasta ±1200)',
  'level.club': 'Jugador de club (±1200–1800)',
  'level.strong': 'Fuerte (1800+)',

  'set.sections': 'Secciones de ajustes',
  'set.players': 'Jugadores',
  'set.appearance': 'Apariencia',
  'set.language': 'Idioma',
  'set.sync': 'Sincronización',
  'set.lichess': 'Lichess',
  'set.backups': 'Copias de seguridad',
  'set.import': 'Importar de la app antigua',
  'set.colourMode': 'Modo de color',
  'set.modeAuto': 'Automático — según el dispositivo',
  'set.modeLight': 'Claro — marfil cálido',
  'set.modeDark': 'Oscuro — carbón y salvia',
  'set.appearanceHelp': 'Esta preferencia solo se aplica a Repertoire 2. Los colores del tablero se configuran por separado.',
  'set.languageLabel': 'Idioma de la aplicación',
  'set.languageHelp':
    'La traducción es nueva: primero se han traducido los menús, los títulos de las páginas y los ajustes; el resto de la aplicación seguirá poco a poco y, hasta entonces, se mostrará en inglés. Se guarda en este dispositivo.',
  'set.requestLanguage': 'Solicitar otro idioma',
  'set.requestHelp': 'Abre un correo para el creador. Escribe qué idioma te gustaría y dinos si ayudarías a traducirlo.',
  'set.requestSubject': 'Repertoire 2 — solicitud de idioma',
  'set.requestBody': 'Idioma que me gustaría: \n\nPodría ayudar a traducirlo: sí / no',
};

const NL: Messages = {
  'nav.home': 'Start',
  'nav.train': 'Trainen',
  'nav.build': 'Bouwen',
  'nav.tree': 'Boom',
  'nav.play': 'Spelen',
  'nav.skills': 'Vaardigheden',
  'nav.games': 'Partijen',
  'nav.audit': 'Controle',
  'nav.settings': 'Instellingen',
  'top.appearance': 'Weergave',
  'top.light': 'Licht thema',
  'top.auto': 'Volg de weergave van het systeem',
  'top.autoLabel': 'Automatisch thema',
  'top.dark': 'Donker thema',
  'top.undo': 'Ongedaan maken (Ctrl+Z)',
  'top.redo': 'Opnieuw (Ctrl+Y)',
  'top.close': 'Sluiten',
  'sync.synced': 'Gesynchroniseerd met Google Drive',
  'sync.syncing': 'Synchroniseren…',
  'sync.pending': 'Wijzigingen wachten op synchronisatie',
  'sync.needsAuth': 'Synchronisatie gepauzeerd — klik om Google Drive opnieuw te koppelen',
  'sync.error': 'Synchronisatiefout: {error}',

  'ws.build.eyebrow': 'OPENINGSWERKPLAATS',
  'ws.build.title': 'Bouw je repertoire',
  'ws.build.lead': 'Bereid je zetten voor, verken alternatieven en verfijn elke variant.',
  'ws.train.eyebrow': 'OEFENSTUDIO',
  'ws.train.title': 'Train met een doel',
  'ws.train.lead': 'Maak van voorbereide zetten zekere beslissingen aan het bord.',
  'ws.tree.eyebrow': 'OPENINGSATLAS',
  'ws.tree.title': 'Verken je repertoire',
  'ws.tree.lead': 'Zie de opbouw van elke variant en vind je volgende idee.',
  'ws.play.eyebrow': 'DE SPEELZAAL',
  'ws.play.title': 'Speel tegen Maia',
  'ws.play.lead': 'Zet je voorbereiding aan het werk tegen een menselijk spelende tegenstander.',
  'ws.skills.eyebrow': 'VAARDIGHEDENSTUDIO',
  'ws.skills.title': 'Tactiek, rekenen, eindspelen',
  'ws.skills.lead': 'Leer de patronen stap voor stap, reken zonder de stukken te verzetten en houd je eindspelen paraat.',
  'ws.games.eyebrow': 'PARTIJDAGBOEK',
  'ws.games.title': 'Je partijen & inzichten',
  'ws.games.lead': 'Leer van echte partijen en maak van gemiste kansen blijvende kennis.',
  'ws.audit.eyebrow': 'REPERTOIRECONTROLE',
  'ws.audit.title': 'Controleer je voorbereiding',
  'ws.audit.lead': 'Vind gaten, bekijk kritieke zetten en versterk je openingsvarianten.',
  'ws.settings.eyebrow': 'JOUW STUDIO',
  'ws.settings.title': 'Instellingen & voorkeuren',
  'ws.settings.lead': 'Richt de werkplek naar je zin in, beheer je spelers en bescherm je studie.',
  'ws.workingRep': 'Actief repertoire',
  'ws.today': '{n} vandaag',
  'ws.lines': '{n} varianten',

  'footer.feedback': 'Feedback sturen',
  'footer.about': 'Over',
  'footer.privacy': 'Privacybeleid',
  'footer.terms': 'Gebruiksvoorwaarden',
  'footer.source': 'Broncode (GPL-3.0)',
  'footer.problem': 'Een probleem melden',
  'news.title': 'Nieuw in versie {version}',
  'news.feedback': 'Klopt er iets niet, of heb je een idee?',
  'news.ok': 'Mooi!',

  'start.title': 'Openingsrepertoire',
  'start.lead': 'Bouw, controleer en train je openingen — zonder zettenlimiet.',
  'start.help':
    'Alles blijft op je apparaat, tenzij je Google Drive koppelt. Je kunt later meer spelers toevoegen (elk met eigen repertoires, trainingsschema en databasefilters) — handig als meerdere mensen dit apparaat delen.',
  'start.yourName': 'Je naam',
  'start.player': 'Speler {n}',
  'start.name': 'Naam',
  'start.me': 'Ik',
  'start.remove': 'Verwijderen',
  'start.addPlayer': 'Nog een speler toevoegen',
  'start.later': 'Je kunt dit later allemaal wijzigen in Instellingen.',
  'start.go': 'Beginnen',
  'start.otherDevice': 'Gebruik je deze app al op een ander apparaat?',
  'start.loading': 'Laden…',
  'start.fromDrive': 'Mijn gegevens laden uit Google Drive',
  'start.noData': 'Gekoppeld. Er staan nog geen gegevens in je Drive — maak een speler aan om te beginnen.',
  'level.beginner': 'Beginner (tot ±1200)',
  'level.club': 'Clubspeler (±1200–1800)',
  'level.strong': 'Sterk (1800+)',

  'set.sections': 'Onderdelen van de instellingen',
  'set.players': 'Spelers',
  'set.appearance': 'Weergave',
  'set.language': 'Taal',
  'set.sync': 'Cloudsynchronisatie',
  'set.lichess': 'Lichess',
  'set.backups': 'Back-ups',
  'set.import': 'Import uit oude app',
  'set.colourMode': 'Kleurmodus',
  'set.modeAuto': 'Automatisch — volg het apparaat',
  'set.modeLight': 'Licht — warm ivoor',
  'set.modeDark': 'Donker — antraciet en salie',
  'set.appearanceHelp': 'Deze voorkeur geldt alleen voor Repertoire 2. De kleuren van het bord stel je apart in.',
  'set.languageLabel': 'Taal van de app',
  'set.languageHelp':
    'De vertaling is nieuw: menu’s, paginakoppen en instellingen zijn als eerste vertaald, de rest van de app volgt stap voor stap en blijft tot dan Engels. Wordt op dit apparaat bewaard.',
  'set.requestLanguage': 'Een andere taal aanvragen',
  'set.requestHelp': 'Opent een e-mail aan de maker. Schrijf welke taal je zou willen, en laat weten of je wilt helpen vertalen.',
  'set.requestSubject': 'Repertoire 2 — taalverzoek',
  'set.requestBody': 'Taal die ik graag zou willen: \n\nIk kan helpen vertalen: ja / nee',
};

const MESSAGES: Record<Lang, Messages> = { 'en-GB': {}, 'en-US': EN_US, es: ES, nl: NL };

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
    const value = localStorage.getItem(KEY);
    if (LANGS.some((l) => l.id === value)) return value as Lang;
  } catch {
    /* private browsing */
  }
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

/** The text for a key in the current language (English when it has none yet), with {name} filled in from vars. */
export function t(key: MessageKey, vars?: Record<string, string | number>, language: Lang = current): string {
  let text = MESSAGES[language][key] ?? EN[key];
  if (vars) for (const [k, v] of Object.entries(vars)) text = text.split(`{${k}}`).join(String(v));
  return text;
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

/** For tests: every key of a language that is not translated yet. */
export function missingKeys(language: Lang): MessageKey[] {
  return (Object.keys(EN) as MessageKey[]).filter((k) => MESSAGES[language][k] === undefined);
}

/** The feedback e-mail with its subject and opening lines replaced: for asking for another language. */
export function withSubjectAndBody(href: string, subject: string, body: string): string {
  return href.replace(/subject=[^&]*/, `subject=${encodeURIComponent(subject)}`).replace(/body=/, `body=${encodeURIComponent(body)}`);
}
