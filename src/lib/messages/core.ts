import type { Entry } from './entry';

/** The app's frame: navigation, top bar, page headers, footer, first start and the Settings page. */
export const core = {
  'nav.home': {
    en: 'Home',
    es: 'Inicio',
    nl: 'Start',
  },
  'nav.train': {
    en: 'Train',
    es: 'Entrenar',
    nl: 'Trainen',
  },
  'nav.build': {
    en: 'Build',
    es: 'Construir',
    nl: 'Bouwen',
  },
  'nav.tree': {
    en: 'Tree',
    es: 'Árbol',
    nl: 'Boom',
  },
  'nav.play': {
    en: 'Play',
    es: 'Jugar',
    nl: 'Spelen',
  },
  'nav.skills': {
    en: 'Skills',
    es: 'Habilidades',
    nl: 'Vaardigheden',
  },
  'nav.games': {
    en: 'Games',
    es: 'Partidas',
    nl: 'Partijen',
  },
  'nav.audit': {
    en: 'Check',
    es: 'Revisar',
    nl: 'Controle',
  },
  'nav.settings': {
    en: 'Settings',
    es: 'Ajustes',
    nl: 'Instellingen',
  },
  'top.appearance': {
    en: 'Appearance',
    es: 'Apariencia',
    nl: 'Weergave',
  },
  'top.light': {
    en: 'Light theme',
    es: 'Tema claro',
    nl: 'Licht thema',
  },
  'top.auto': {
    en: 'Follow system appearance',
    es: 'Seguir la apariencia del sistema',
    nl: 'Volg de weergave van het systeem',
  },
  'top.autoLabel': {
    en: 'Automatic theme',
    es: 'Tema automático',
    nl: 'Automatisch thema',
  },
  'top.dark': {
    en: 'Dark theme',
    es: 'Tema oscuro',
    nl: 'Donker thema',
  },
  'top.undo': {
    en: 'Undo (Ctrl+Z)',
    es: 'Deshacer (Ctrl+Z)',
    nl: 'Ongedaan maken (Ctrl+Z)',
  },
  'top.redo': {
    en: 'Redo (Ctrl+Y)',
    es: 'Rehacer (Ctrl+Y)',
    nl: 'Opnieuw (Ctrl+Y)',
  },
  'top.close': {
    en: 'Close',
    es: 'Cerrar',
    nl: 'Sluiten',
  },
  'sync.synced': {
    en: 'Synced with Google Drive',
    es: 'Sincronizado con Google Drive',
    nl: 'Gesynchroniseerd met Google Drive',
  },
  'sync.syncing': {
    en: 'Syncing…',
    es: 'Sincronizando…',
    nl: 'Synchroniseren…',
  },
  'sync.pending': {
    en: 'Changes waiting to sync',
    es: 'Cambios pendientes de sincronizar',
    nl: 'Wijzigingen wachten op synchronisatie',
  },
  'sync.needsAuth': {
    en: 'Sync paused — click to reconnect Google Drive',
    es: 'Sincronización en pausa — haz clic para volver a conectar Google Drive',
    nl: 'Synchronisatie gepauzeerd — klik om Google Drive opnieuw te koppelen',
  },
  'sync.error': {
    en: 'Sync error: {error}',
    es: 'Error de sincronización: {error}',
    nl: 'Synchronisatiefout: {error}',
  },
  'ws.build.eyebrow': {
    en: 'OPENING WORKSHOP',
    es: 'TALLER DE APERTURAS',
    nl: 'OPENINGSWERKPLAATS',
  },
  'ws.build.title': {
    en: 'Build your repertoire',
    es: 'Construye tu repertorio',
    nl: 'Bouw je repertoire',
  },
  'ws.build.lead': {
    en: 'Prepare your moves, explore alternatives and refine every line.',
    es: 'Prepara tus jugadas, explora alternativas y pule cada línea.',
    nl: 'Bereid je zetten voor, verken alternatieven en verfijn elke variant.',
  },
  'ws.train.eyebrow': {
    en: 'PRACTICE STUDIO',
    es: 'ESTUDIO DE PRÁCTICA',
    nl: 'OEFENSTUDIO',
  },
  'ws.train.title': {
    en: 'Train with purpose',
    es: 'Entrena con un propósito',
    nl: 'Train met een doel',
  },
  'ws.train.lead': {
    en: 'Turn prepared moves into confident decisions at the board.',
    es: 'Convierte las jugadas preparadas en decisiones seguras frente al tablero.',
    nl: 'Maak van voorbereide zetten zekere beslissingen aan het bord.',
  },
  'ws.tree.eyebrow': {
    en: 'OPENING ATLAS',
    es: 'ATLAS DE APERTURAS',
    nl: 'OPENINGSATLAS',
  },
  'ws.tree.title': {
    en: 'Explore your repertoire',
    es: 'Explora tu repertorio',
    nl: 'Verken je repertoire',
  },
  'ws.tree.lead': {
    en: 'See the structure of every variation and find your next idea.',
    es: 'Ve la estructura de cada variante y encuentra tu próxima idea.',
    nl: 'Zie de opbouw van elke variant en vind je volgende idee.',
  },
  'ws.play.eyebrow': {
    en: 'THE PLAYING ROOM',
    es: 'SALA DE JUEGO',
    nl: 'DE SPEELZAAL',
  },
  'ws.play.title': {
    en: 'Play against Maia',
    es: 'Juega contra Maia',
    nl: 'Speel tegen Maia',
  },
  'ws.play.lead': {
    en: 'Put your preparation to work against a human-like opponent.',
    es: 'Pon tu preparación a prueba contra un rival que juega como un humano.',
    nl: 'Zet je voorbereiding aan het werk tegen een menselijk spelende tegenstander.',
  },
  'ws.skills.eyebrow': {
    en: 'SKILLS STUDIO',
    es: 'ESTUDIO DE HABILIDADES',
    nl: 'VAARDIGHEDENSTUDIO',
  },
  'ws.skills.title': {
    en: 'Tactics, calculation, endgames',
    es: 'Táctica, cálculo, finales',
    nl: 'Tactiek, rekenen, eindspelen',
  },
  'ws.skills.lead': {
    en: 'Learn the patterns step by step, calculate without moving the pieces, and keep your endgames automatic.',
    es: 'Aprende los patrones paso a paso, calcula sin mover las piezas y automatiza tus finales.',
    nl: 'Leer de patronen stap voor stap, reken zonder de stukken te verzetten en houd je eindspelen paraat.',
  },
  'ws.games.eyebrow': {
    en: 'GAME JOURNAL',
    es: 'DIARIO DE PARTIDAS',
    nl: 'PARTIJDAGBOEK',
  },
  'ws.games.title': {
    en: 'Your games & insights',
    es: 'Tus partidas y estadísticas',
    nl: 'Je partijen & inzichten',
  },
  'ws.games.lead': {
    en: 'Learn from real games and turn missed chances into lasting knowledge.',
    es: 'Aprende de partidas reales y convierte las oportunidades perdidas en conocimiento duradero.',
    nl: 'Leer van echte partijen en maak van gemiste kansen blijvende kennis.',
  },
  'ws.audit.eyebrow': {
    en: 'REPERTOIRE REVIEW',
    es: 'REVISIÓN DEL REPERTORIO',
    nl: 'REPERTOIRECONTROLE',
  },
  'ws.audit.title': {
    en: 'Check your preparation',
    es: 'Revisa tu preparación',
    nl: 'Controleer je voorbereiding',
  },
  'ws.audit.lead': {
    en: 'Find gaps, examine critical moves and strengthen your opening lines.',
    es: 'Encuentra huecos, examina las jugadas críticas y refuerza tus líneas de apertura.',
    nl: 'Vind gaten, bekijk kritieke zetten en versterk je openingsvarianten.',
  },
  'ws.settings.eyebrow': {
    en: 'YOUR STUDIO',
    es: 'TU ESTUDIO',
    nl: 'JOUW STUDIO',
  },
  'ws.settings.title': {
    en: 'Settings & preferences',
    es: 'Ajustes y preferencias',
    nl: 'Instellingen & voorkeuren',
  },
  'ws.settings.lead': {
    en: 'Personalise the workspace, manage your players and protect your studies.',
    us: 'Personalize the workspace, manage your players and protect your studies.',
    es: 'Personaliza el espacio de trabajo, gestiona tus jugadores y protege tus estudios.',
    nl: 'Richt de werkplek naar je zin in, beheer je spelers en bescherm je studie.',
  },
  'ws.workingRep': {
    en: 'Working repertoire',
    es: 'Repertorio de trabajo',
    nl: 'Actief repertoire',
  },
  'ws.today': {
    en: '{n} today',
    es: '{n} hoy',
    nl: '{n} vandaag',
  },
  'ws.lines': {
    en: '{n} lines',
    es: '{n} líneas',
    nl: '{n} varianten',
  },
  'footer.feedback': {
    en: 'Send feedback',
    es: 'Enviar comentarios',
    nl: 'Feedback sturen',
  },
  'footer.about': {
    en: 'About',
    es: 'Acerca de',
    nl: 'Over',
  },
  'footer.privacy': {
    en: 'Privacy Policy',
    es: 'Política de privacidad',
    nl: 'Privacybeleid',
  },
  'footer.terms': {
    en: 'Terms of Service',
    es: 'Condiciones de uso',
    nl: 'Gebruiksvoorwaarden',
  },
  'footer.source': {
    en: 'Source code (GPL-3.0)',
    es: 'Código fuente (GPL-3.0)',
    nl: 'Broncode (GPL-3.0)',
  },
  'footer.problem': {
    en: 'Report a problem',
    es: 'Informar de un problema',
    nl: 'Een probleem melden',
  },
  'news.title': {
    en: 'What’s new in version {version}',
    es: 'Novedades de la versión {version}',
    nl: 'Nieuw in versie {version}',
  },
  'news.feedback': {
    en: 'Something not right, or an idea?',
    es: '¿Algo no va bien, o tienes una idea?',
    nl: 'Klopt er iets niet, of heb je een idee?',
  },
  'news.ok': {
    en: 'Nice!',
    es: '¡Genial!',
    nl: 'Mooi!',
  },
  'start.title': {
    en: 'Opening repertoire',
    es: 'Repertorio de aperturas',
    nl: 'Openingsrepertoire',
  },
  'start.lead': {
    en: 'Build, check and train your openings — no move limit.',
    es: 'Construye, revisa y entrena tus aperturas, sin límite de jugadas.',
    nl: 'Bouw, controleer en train je openingen — zonder zettenlimiet.',
  },
  'start.help': {
    en: 'Everything stays on your device unless you connect Google Drive. You can add more players later (each with their own repertoires, training schedule and database filters) — handy if several people share this device.',
    es: 'Todo se queda en tu dispositivo a menos que conectes Google Drive. Más adelante puedes añadir más jugadores (cada uno con sus propios repertorios, calendario de entrenamiento y filtros de base de datos), útil si varias personas comparten este dispositivo.',
    nl: 'Alles blijft op je apparaat, tenzij je Google Drive koppelt. Je kunt later meer spelers toevoegen (elk met eigen repertoires, trainingsschema en databasefilters) — handig als meerdere mensen dit apparaat delen.',
  },
  'start.yourName': {
    en: 'Your name',
    es: 'Tu nombre',
    nl: 'Je naam',
  },
  'start.player': {
    en: 'Player {n}',
    es: 'Jugador {n}',
    nl: 'Speler {n}',
  },
  'start.name': {
    en: 'Name',
    es: 'Nombre',
    nl: 'Naam',
  },
  'start.me': {
    en: 'Me',
    es: 'Yo',
    nl: 'Ik',
  },
  'start.remove': {
    en: 'Remove',
    es: 'Quitar',
    nl: 'Verwijderen',
  },
  'start.addPlayer': {
    en: 'Add another player',
    es: 'Añadir otro jugador',
    nl: 'Nog een speler toevoegen',
  },
  'start.later': {
    en: 'You can change all of this later in Settings.',
    es: 'Puedes cambiar todo esto más tarde en Ajustes.',
    nl: 'Je kunt dit later allemaal wijzigen in Instellingen.',
  },
  'start.go': {
    en: 'Get started',
    es: 'Empezar',
    nl: 'Beginnen',
  },
  'start.otherDevice': {
    en: 'Already using this app on another device?',
    es: '¿Ya usas esta aplicación en otro dispositivo?',
    nl: 'Gebruik je deze app al op een ander apparaat?',
  },
  'start.loading': {
    en: 'Loading…',
    es: 'Cargando…',
    nl: 'Laden…',
  },
  'start.fromDrive': {
    en: 'Load my data from Google Drive',
    es: 'Cargar mis datos desde Google Drive',
    nl: 'Mijn gegevens laden uit Google Drive',
  },
  'start.noData': {
    en: 'Connected. There is no data in your Drive yet — create a player to start.',
    es: 'Conectado. Todavía no hay datos en tu Drive: crea un jugador para empezar.',
    nl: 'Gekoppeld. Er staan nog geen gegevens in je Drive — maak een speler aan om te beginnen.',
  },
  'level.beginner': {
    en: 'Beginner (up to ±1200)',
    es: 'Principiante (hasta ±1200)',
    nl: 'Beginner (tot ±1200)',
  },
  'level.club': {
    en: 'Club player (±1200–1800)',
    es: 'Jugador de club (±1200–1800)',
    nl: 'Clubspeler (±1200–1800)',
  },
  'level.strong': {
    en: 'Strong (1800+)',
    es: 'Fuerte (1800+)',
    nl: 'Sterk (1800+)',
  },
  'set.sections': {
    en: 'Settings sections',
    es: 'Secciones de ajustes',
    nl: 'Onderdelen van de instellingen',
  },
  'set.players': {
    en: 'Players',
    es: 'Jugadores',
    nl: 'Spelers',
  },
  'set.appearance': {
    en: 'Appearance',
    es: 'Apariencia',
    nl: 'Weergave',
  },
  'set.language': {
    en: 'Language',
    es: 'Idioma',
    nl: 'Taal',
  },
  'set.sync': {
    en: 'Cloud sync',
    es: 'Sincronización',
    nl: 'Cloudsynchronisatie',
  },
  'set.lichess': {
    en: 'Lichess',
    es: 'Lichess',
    nl: 'Lichess',
  },
  'set.backups': {
    en: 'Backups',
    es: 'Copias de seguridad',
    nl: 'Back-ups',
  },
  'set.import': {
    en: 'Old app import',
    es: 'Importar de la app antigua',
    nl: 'Import uit oude app',
  },
  'set.colourMode': {
    en: 'Colour mode',
    us: 'Color mode',
    es: 'Modo de color',
    nl: 'Kleurmodus',
  },
  'set.modeAuto': {
    en: 'Automatic — follow device',
    es: 'Automático — según el dispositivo',
    nl: 'Automatisch — volg het apparaat',
  },
  'set.modeLight': {
    en: 'Light — warm ivory',
    es: 'Claro — marfil cálido',
    nl: 'Licht — warm ivoor',
  },
  'set.modeDark': {
    en: 'Dark — charcoal and sage',
    es: 'Oscuro — carbón y salvia',
    nl: 'Donker — antraciet en salie',
  },
  'set.appearanceHelp': {
    en: 'This preference applies only to Repertoire 2. Your board colours remain independently configurable.',
    us: 'This preference applies only to Repertoire 2. Your board colors remain independently configurable.',
    es: 'Esta preferencia solo se aplica a Repertoire 2. Los colores del tablero se configuran por separado.',
    nl: 'Deze voorkeur geldt alleen voor Repertoire 2. De kleuren van het bord stel je apart in.',
  },
  'set.languageLabel': {
    en: 'Language of the app',
    es: 'Idioma de la aplicación',
    nl: 'Taal van de app',
  },
  'set.languageHelp': {
    en: 'The translation is new: menus, page headings and settings are translated first, the rest of the app follows step by step and stays in English until then. Kept on this device.',
    es: 'La traducción es nueva: primero se han traducido los menús, los títulos de las páginas y los ajustes; el resto de la aplicación seguirá poco a poco y, hasta entonces, se mostrará en inglés. Se guarda en este dispositivo.',
    nl: 'De vertaling is nieuw: menu’s, paginakoppen en instellingen zijn als eerste vertaald, de rest van de app volgt stap voor stap en blijft tot dan Engels. Wordt op dit apparaat bewaard.',
  },
  'set.requestLanguage': {
    en: 'Request another language',
    es: 'Solicitar otro idioma',
    nl: 'Een andere taal aanvragen',
  },
  'set.requestHelp': {
    en: 'Opens an e-mail to the maker. Write which language you would like, and tell us if you would help translate it.',
    us: 'Opens an email to the maker. Write which language you would like, and tell us if you would help translate it.',
    es: 'Abre un correo para el creador. Escribe qué idioma te gustaría y dinos si ayudarías a traducirlo.',
    nl: 'Opent een e-mail aan de maker. Schrijf welke taal je zou willen, en laat weten of je wilt helpen vertalen.',
  },
  'set.requestSubject': {
    en: 'Repertoire 2 — language request',
    es: 'Repertoire 2 — solicitud de idioma',
    nl: 'Repertoire 2 — taalverzoek',
  },
  'set.requestBody': {
    en: 'Language I would like: \n\nI could help translate it: yes / no',
    es: 'Idioma que me gustaría: \n\nPodría ayudar a traducirlo: sí / no',
    nl: 'Taal die ik graag zou willen: \n\nIk kan helpen vertalen: ja / nee',
  },
  'ago.now': {
    en: 'just now',
    es: 'ahora mismo',
    nl: 'zojuist',
  },
  'ago.min': {
    en: '{n} min ago',
    es: 'hace {n} min',
    nl: '{n} min geleden',
  },
  'ago.h': {
    en: '{n} h ago',
    es: 'hace {n} h',
    nl: '{n} uur geleden',
  },
  'ago.yesterday': {
    en: 'yesterday',
    es: 'ayer',
    nl: 'gisteren',
  },
  'ago.days': {
    en: '{n} days ago',
    es: 'hace {n} días',
    nl: '{n} dagen geleden',
  },
  'banner.notSynced': {
    en: 'Not synced with Google Drive.',
    es: 'Sin sincronizar con Google Drive.',
    nl: 'Niet gesynchroniseerd met Google Drive.',
  },
  'banner.notSyncedSince': {
    en: 'Not synced with Google Drive since {ago}.',
    es: 'Sin sincronizar con Google Drive desde {ago}.',
    nl: 'Niet gesynchroniseerd met Google Drive (laatst: {ago}).',
  },
  'banner.notSyncedHelp': {
    en: 'Changes from your other devices are not on this one yet (and the other way round). Google asks you to confirm about once an hour.',
    es: 'Los cambios de tus otros dispositivos aún no están en este (ni al revés). Google pide confirmación más o menos una vez por hora.',
    nl: 'Wijzigingen van je andere apparaten staan nog niet op dit apparaat (en andersom). Google vraagt ongeveer eens per uur om bevestiging.',
  },
  'banner.syncNow': {
    en: 'Sync now',
    es: 'Sincronizar ahora',
    nl: 'Nu synchroniseren',
  },
  'banner.later': {
    en: 'Later',
    es: 'Más tarde',
    nl: 'Later',
  },
  'banner.update': {
    en: 'A new version of the app is available.',
    es: 'Hay una nueva versión de la aplicación.',
    nl: 'Er is een nieuwe versie van de app.',
  },
  'banner.updateHelp': {
    en: 'This tab still runs an older one, which may not show everything your other devices have. Your work is saved first.',
    es: 'Esta pestaña todavía usa una anterior, que quizá no muestre todo lo que tienen tus otros dispositivos. Tu trabajo se guarda antes.',
    nl: 'Dit tabblad draait nog een oudere, die misschien niet alles toont wat je andere apparaten hebben. Je werk wordt eerst bewaard.',
  },
  'banner.reload': {
    en: 'Reload',
    es: 'Recargar',
    nl: 'Herladen',
  },
  'ind.couldNotSave': {
    en: 'Could not save',
    es: 'No se pudo guardar',
    nl: 'Opslaan lukte niet',
  },
  'ind.notSaved': {
    en: 'Not saved',
    es: 'No guardado',
    nl: 'Niet bewaard',
  },
  'ind.synced': {
    en: ' · Google Drive: synced {ago}',
    es: ' · Google Drive: sincronizado {ago}',
    nl: ' · Google Drive: gesynchroniseerd {ago}',
  },
  'ind.syncing': {
    en: ' · Google Drive: syncing…',
    es: ' · Google Drive: sincronizando…',
    nl: ' · Google Drive: synchroniseren…',
  },
  'ind.pending': {
    en: ' · Google Drive: changes waiting to upload',
    es: ' · Google Drive: cambios pendientes de subir',
    nl: ' · Google Drive: wijzigingen wachten op upload',
  },
  'ind.needsAuth': {
    en: ' · Google Drive: paused, click the cloud to reconnect',
    es: ' · Google Drive: en pausa, haz clic en la nube para volver a conectar',
    nl: ' · Google Drive: gepauzeerd, klik op het wolkje om opnieuw te koppelen',
  },
  'ind.error': {
    en: ' · Google Drive: {error}',
    es: ' · Google Drive: {error}',
    nl: ' · Google Drive: {error}',
  },
  'ind.syncError': {
    en: 'sync error',
    es: 'error de sincronización',
    nl: 'synchronisatiefout',
  },
  'ind.title': {
    en: 'Saved on this device automatically{drive}',
    es: 'Guardado automáticamente en este dispositivo{drive}',
    nl: 'Automatisch bewaard op dit apparaat{drive}',
  },
  'ind.saving': {
    en: 'Saving…',
    es: 'Guardando…',
    nl: 'Bewaren…',
  },
  'ind.saved': {
    en: 'Saved',
    es: 'Guardado',
    nl: 'Bewaard',
  },
} satisfies Record<string, Entry>;
