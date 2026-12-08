import type { Entry } from './entry';

/** Settings: players, Lichess, backups, sync, the app on this device, sound and the board. */
export const settings = {
  'st.never': {
    en: 'never',
    es: 'nunca',
    nl: 'nooit',
  },
  'st.checking': {
    en: 'Checking…',
    es: 'Comprobando…',
    nl: 'Controleren…',
  },
  'st.connectedAs': {
    en: 'Connected as {name}',
    es: 'Conectado como {name}',
    nl: 'Verbonden als {name}',
  },
  'st.restoreTitle': {
    en: 'Restore backup?',
    es: '¿Restaurar la copia de seguridad?',
    nl: 'Back-up terugzetten?',
  },
  'st.restoreBody': {
    en: '{source} contains {profiles} {profiles|player|players} and {reps} {reps|repertoire|repertoires} with {moves} moves. <b>Everything currently in the app is replaced</b> (also on your other devices, if Drive sync is on).',
    es: '{source} contiene {profiles} {profiles|jugador|jugadores} y {reps} {reps|repertorio|repertorios} con {moves} jugadas. <b>Se reemplaza todo lo que hay ahora en la app</b> (también en tus otros dispositivos, si la sincronización con Drive está activa).',
    nl: '{source} bevat {profiles} {profiles|speler|spelers} en {reps} {reps|repertoire|repertoires} met {moves} zetten. <b>Alles wat nu in de app staat wordt vervangen</b> (ook op je andere apparaten, als Drive-synchronisatie aan staat).',
  },
  'st.replace': {
    en: 'Replace',
    es: 'Reemplazar',
    nl: 'Vervangen',
  },
  'st.restored': {
    en: 'Backup restored',
    es: 'Copia de seguridad restaurada',
    nl: 'Back-up teruggezet',
  },
  'st.theFile': {
    en: 'The file',
    es: 'El archivo',
    nl: 'Het bestand',
  },
  'st.theBackup': {
    en: 'The backup {name}',
    es: 'La copia {name}',
    nl: 'De back-up {name}',
  },
  'st.newPlayer': {
    en: 'New player',
    es: 'Nuevo jugador',
    nl: 'Nieuwe speler',
  },
  'st.player': {
    en: 'Player',
    es: 'Jugador',
    nl: 'Speler',
  },
  'st.deletePlayer': {
    en: 'Delete player {name}?',
    es: '¿Eliminar al jugador {name}?',
    nl: 'Speler {name} verwijderen?',
  },
  'st.deletePlayerBody': {
    en: 'All repertoires of this player are deleted as well. Consider downloading a backup first.',
    es: 'También se eliminan todos los repertorios de este jugador. Considera descargar antes una copia de seguridad.',
    nl: 'Alle repertoires van deze speler worden ook verwijderd. Download eventueel eerst een back-up.',
  },
  'st.delete': {
    en: 'Delete',
    es: 'Eliminar',
    nl: 'Verwijderen',
  },
  'st.deletePlayerTitle': {
    en: 'Delete player',
    es: 'Eliminar jugador',
    nl: 'Speler verwijderen',
  },
  'st.lichessHelp': {
    en: 'The Opening Explorer (what is played per rating group) requires a Lichess account since 2026. You log in on lichess.org itself (OAuth); this app never sees your password and asks for no extra permissions. The connection is stored in this browser only.',
    es: 'El explorador de aperturas (lo que se juega por nivel de rating) requiere una cuenta de Lichess desde 2026. Inicias sesión en el propio lichess.org (OAuth); esta app nunca ve tu contraseña y no pide permisos adicionales. La conexión se guarda solo en este navegador.',
    nl: 'De Opening Explorer (wat er per ratinggroep gespeeld wordt) vereist sinds 2026 een Lichess-account. Je logt in op lichess.org zelf (OAuth); deze app ziet je wachtwoord nooit en vraagt geen extra rechten. De verbinding wordt alleen in deze browser bewaard.',
  },
  'st.connected': {
    en: 'connected',
    es: 'conectado',
    nl: 'verbonden',
  },
  'st.connectedUser': {
    en: 'connected as {user}',
    es: 'conectado como {user}',
    nl: 'verbonden als {user}',
  },
  'st.disconnect': {
    en: 'Disconnect',
    es: 'Desconectar',
    nl: 'Verbinding verbreken',
  },
  'st.login': {
    en: 'Log in with Lichess',
    es: 'Iniciar sesión con Lichess',
    nl: 'Inloggen met Lichess',
  },
  'st.token': {
    en: 'Or: paste a personal API token',
    es: 'O bien: pega un token personal de la API',
    nl: 'Of: plak een persoonlijk API-token',
  },
  'st.save': {
    en: 'Save',
    es: 'Guardar',
    nl: 'Bewaren',
  },
  'st.createAt': {
    en: 'Create one at {link} — tick <i>no</i> permissions, none are needed.',
    es: 'Créalo en {link}; no marques <i>ningún</i> permiso, no hace falta.',
    nl: 'Maak er een aan op {link} — vink <i>geen</i> rechten aan, die zijn niet nodig.',
  },
  'st.backupFile': {
    en: 'Backup file',
    es: 'Archivo de copia de seguridad',
    nl: 'Back-upbestand',
  },
  'st.backupHelp': {
    en: 'Everything is stored in this browser (IndexedDB). A backup file contains all players, repertoires and training progress.',
    es: 'Todo se guarda en este navegador (IndexedDB). Un archivo de copia de seguridad contiene todos los jugadores, repertorios y el progreso de entrenamiento.',
    nl: 'Alles wordt in deze browser bewaard (IndexedDB). Een back-upbestand bevat alle spelers, repertoires en trainingsvoortgang.',
  },
  'st.download': {
    en: 'Download backup',
    es: 'Descargar copia de seguridad',
    nl: 'Back-up downloaden',
  },
  'st.restore': {
    en: 'Restore backup…',
    es: 'Restaurar copia de seguridad…',
    nl: 'Back-up terugzetten…',
  },
  'st.lastDownloaded': {
    en: 'Last downloaded: {ago}',
    es: 'Última descarga: {ago}',
    nl: 'Laatst gedownload: {ago}',
  },
  'st.about': {
    en: 'About',
    es: 'Acerca de',
    nl: 'Over',
  },
  'st.aboutText': {
    en: 'Repertoire 2 is free, open-source software (GPL-3.0). Built on Lichess’ chessground and chessops, Stockfish, Maia-3 (CSSLab, University of Toronto), ONNX Runtime and FSRS. No account, no tracking: your data stays in your browser or in your own Google Drive.',
    es: 'Repertoire 2 es software libre y de código abierto (GPL-3.0). Está hecho con chessground y chessops de Lichess, Stockfish, Maia-3 (CSSLab, Universidad de Toronto), ONNX Runtime y FSRS. Sin cuenta y sin rastreo: tus datos se quedan en tu navegador o en tu propio Google Drive.',
    nl: 'Repertoire 2 is vrije, open-source software (GPL-3.0). Gebouwd op chessground en chessops van Lichess, Stockfish, Maia-3 (CSSLab, Universiteit van Toronto), ONNX Runtime en FSRS. Geen account, geen tracking: je gegevens blijven in je browser of in je eigen Google Drive.',
  },
  'st.aboutApp': {
    en: 'About this app',
    es: 'Acerca de esta app',
    nl: 'Over deze app',
  },
  'st.source': {
    en: 'Source code',
    es: 'Código fuente',
    nl: 'Broncode',
  },
  'st.device': {
    en: 'On this device: {reps} {reps|repertoire|repertoires}, {cards} mistake {cards|card|cards}, {games} {games|game|games} · app version {version}. After a sync, your other devices should show the same numbers.',
    es: 'En este dispositivo: {reps} {reps|repertorio|repertorios}, {cards} {cards|tarjeta|tarjetas} de errores, {games} {games|partida|partidas} · versión de la app {version}. Después de sincronizar, tus otros dispositivos deberían mostrar las mismas cifras.',
    nl: 'Op dit apparaat: {reps} {reps|repertoire|repertoires}, {cards} {cards|foutkaart|foutkaarten}, {games} {games|partij|partijen} · app-versie {version}. Na een synchronisatie horen je andere apparaten dezelfde aantallen te tonen.',
  },
  'st.local': {
    en: 'local',
    es: 'local',
    nl: 'lokaal',
  },
  'st.syncTitle': {
    en: 'Sync & automatic backup (Google Drive)',
    es: 'Sincronización y copia automática (Google Drive)',
    nl: 'Synchronisatie & automatische back-up (Google Drive)',
  },
  'st.syncHelp': {
    en: 'Connect Google Drive on each device you use (computer, tablet, phone) and they all share the same repertoires and training progress, mistake cards and games. The app only sees its own folder <b>Repertoire app</b> in your Drive (with the subfolders Sync and Backups); it also saves a dated backup there once a day (the last 30 are kept) and of your games once a week.',
    es: 'Conecta Google Drive en cada dispositivo que uses (ordenador, tableta, teléfono) y todos compartirán los mismos repertorios y progreso de entrenamiento, tarjetas de errores y partidas. La app solo ve su propia carpeta <b>Repertoire app</b> en tu Drive (con las subcarpetas Sync y Backups); además guarda allí una copia con fecha una vez al día (se conservan las últimas 30) y de tus partidas una vez a la semana.',
    nl: 'Koppel Google Drive op elk apparaat dat je gebruikt (computer, tablet, telefoon) en ze delen allemaal dezelfde repertoires en trainingsvoortgang, foutkaarten en partijen. De app ziet alleen haar eigen map <b>Repertoire app</b> in je Drive (met de submappen Sync en Backups); daar bewaart ze ook eens per dag een back-up met datum (de laatste 30 blijven bewaard) en eens per week een van je partijen.',
  },
  'st.notSetUp': {
    en: 'Drive sync is not set up for this site yet. The site owner creates a (free) Google OAuth client ID once — see {link}.',
    es: 'La sincronización con Drive aún no está configurada en este sitio. El propietario del sitio crea una vez un ID de cliente OAuth de Google (gratuito); consulta {link}.',
    nl: 'Drive-synchronisatie is voor deze site nog niet ingesteld. De eigenaar van de site maakt eenmalig een (gratis) Google OAuth-client-ID aan — zie {link}.',
  },
  'st.guide': {
    en: 'the setup guide',
    es: 'la guía de configuración',
    nl: 'de installatiehandleiding',
  },
  'st.clientId': {
    en: 'Client ID (…apps.googleusercontent.com) — for this browser only',
    es: 'ID de cliente (…apps.googleusercontent.com): solo para este navegador',
    nl: 'Client-ID (…apps.googleusercontent.com) — alleen voor deze browser',
  },
  'st.use': {
    en: 'Use',
    es: 'Usar',
    nl: 'Gebruiken',
  },
  'st.connectDrive': {
    en: 'Connect Google Drive',
    es: 'Conectar Google Drive',
    nl: 'Google Drive koppelen',
  },
  'st.lastSync': {
    en: '· last sync {ago}',
    es: '· última sincronización {ago}',
    nl: '· laatste synchronisatie {ago}',
  },
  'st.reconnect': {
    en: 'Reconnect',
    es: 'Volver a conectar',
    nl: 'Opnieuw verbinden',
  },
  'st.showBackups': {
    en: 'Show Drive backups',
    es: 'Ver copias en Drive',
    nl: 'Drive-back-ups tonen',
  },
  'st.noBackups': {
    en: 'No backups yet.',
    es: 'Todavía no hay copias.',
    nl: 'Nog geen back-ups.',
  },
  'st.restoreBtn': {
    en: 'Restore',
    es: 'Restaurar',
    nl: 'Terugzetten',
  },
  'st.sessions': {
    en: 'Google only hands out one-hour sessions to web apps, so after a break the app may ask you to click <b>Reconnect</b>; your changes are kept locally in the meantime and uploaded right after.',
    es: 'Google solo da sesiones de una hora a las aplicaciones web, así que tras una pausa la app puede pedirte que pulses <b>Volver a conectar</b>; mientras tanto tus cambios se guardan en el dispositivo y se suben justo después.',
    nl: 'Google geeft webapps alleen sessies van een uur, dus na een pauze kan de app vragen om op <b>Opnieuw verbinden</b> te klikken; je wijzigingen blijven intussen lokaal bewaard en worden direct daarna geüpload.',
  },
  'st.badgeSynced': {
    en: 'synced',
    es: 'sincronizado',
    nl: 'gesynchroniseerd',
  },
  'st.badgeSyncing': {
    en: 'syncing…',
    es: 'sincronizando…',
    nl: 'synchroniseren…',
  },
  'st.badgePending': {
    en: 'changes pending',
    es: 'cambios pendientes',
    nl: 'wijzigingen wachten',
  },
  'st.badgeAuth': {
    en: 'paused — reconnect',
    es: 'en pausa: vuelve a conectar',
    nl: 'gepauzeerd — opnieuw verbinden',
  },
  'st.badgeError': {
    en: 'sync error',
    es: 'error de sincronización',
    nl: 'synchronisatiefout',
  },
  'st.badgeOff': {
    en: 'not connected',
    es: 'sin conectar',
    nl: 'niet gekoppeld',
  },
  'st.badgeUnconf': {
    en: 'not set up',
    es: 'sin configurar',
    nl: 'niet ingesteld',
  },
  'st.appTitle': {
    en: 'App and storage on this device',
    es: 'App y almacenamiento en este dispositivo',
    nl: 'App en opslag op dit apparaat',
  },
  'st.installed': {
    en: 'Installed: you are using the app in its own window.',
    es: 'Instalada: estás usando la app en su propia ventana.',
    nl: 'Geïnstalleerd: je gebruikt de app in een eigen venster.',
  },
  'st.installedToast': {
    en: 'Installed',
    es: 'Instalada',
    nl: 'Geïnstalleerd',
  },
  'st.install': {
    en: 'Install Repertoire 2',
    es: 'Instalar Repertoire 2',
    nl: 'Repertoire 2 installeren',
  },
  'st.installHelp': {
    en: 'Its own icon and window, without the browser around it.',
    es: 'Su propio icono y ventana, sin el navegador alrededor.',
    nl: 'Een eigen pictogram en venster, zonder de browser eromheen.',
  },
  'st.ios': {
    en: 'On an iPhone or iPad: tap <b>Share</b> (the square with an arrow) and then <b>Add to Home Screen</b>. In Safari on a Mac: <b>File → Add to Dock</b>.',
    es: 'En un iPhone o iPad: toca <b>Compartir</b> (el cuadrado con una flecha) y luego <b>Añadir a pantalla de inicio</b>. En Safari en un Mac: <b>Archivo → Añadir al Dock</b>.',
    nl: 'Op een iPhone of iPad: tik op <b>Deel</b> (het vierkant met een pijl) en dan op <b>Zet op beginscherm</b>. In Safari op een Mac: <b>Archief → Voeg toe aan Dock</b>.',
  },
  'st.otherInstall': {
    en: 'Use your browser’s install option: in Chrome and Edge the install icon at the right of the address bar (or the menu ⋮ → <b>Install Repertoire 2</b> / <b>Cast, save and share → Install page as app</b>); on Android ⋮ → <b>Add to Home screen</b> or <b>Install app</b>. Firefox on a computer cannot install web apps.',
    es: 'Usa la opción de instalar de tu navegador: en Chrome y Edge, el icono de instalar a la derecha de la barra de direcciones (o el menú ⋮ → <b>Instalar Repertoire 2</b> / <b>Enviar, guardar y compartir → Instalar página como aplicación</b>); en Android, ⋮ → <b>Añadir a pantalla de inicio</b> o <b>Instalar aplicación</b>. Firefox en un ordenador no puede instalar aplicaciones web.',
    nl: 'Gebruik de installatieoptie van je browser: in Chrome en Edge het installatiepictogram rechts in de adresbalk (of het menu ⋮ → <b>Repertoire 2 installeren</b> / <b>Casten, opslaan en delen → Pagina installeren als app</b>); op Android ⋮ → <b>Toevoegen aan startscherm</b> of <b>App installeren</b>. Firefox op een computer kan geen webapps installeren.',
  },
  'st.installNote': {
    en: 'The installed app is the same as this site, with the same data on this device (and your Google Drive, when connected). It also starts without a network: building, training and playing against Maia work offline; the Lichess database, games and syncing need a connection. Updates arrive by themselves.',
    es: 'La app instalada es la misma que este sitio, con los mismos datos en este dispositivo (y tu Google Drive, si está conectado). También arranca sin red: construir, entrenar y jugar contra Maia funcionan sin conexión; la base de datos de Lichess, las partidas y la sincronización necesitan conexión. Las actualizaciones llegan solas.',
    nl: 'De geïnstalleerde app is dezelfde als deze site, met dezelfde gegevens op dit apparaat (en je Google Drive, als die gekoppeld is). Hij start ook zonder netwerk: bouwen, trainen en tegen Maia spelen werken offline; de Lichess-database, partijen en synchronisatie hebben een verbinding nodig. Updates komen vanzelf.',
  },
  'st.storageKept': {
    en: 'Storage on this device{mb} is lasting: the browser will not clear it to make room.',
    es: 'El almacenamiento en este dispositivo{mb} es permanente: el navegador no lo borrará para hacer sitio.',
    nl: 'De opslag op dit apparaat{mb} is blijvend: de browser wist hem niet om ruimte te maken.',
  },
  'st.storageNowKept': {
    en: 'Storage on this device is now lasting',
    es: 'El almacenamiento en este dispositivo ahora es permanente',
    nl: 'De opslag op dit apparaat is nu blijvend',
  },
  'st.storageRefused': {
    en: 'The browser did not allow it (yet): installing the app usually helps',
    es: 'El navegador no lo permitió (todavía): instalar la app suele ayudar',
    nl: 'De browser stond het (nog) niet toe: de app installeren helpt meestal',
  },
  'st.storageNot': {
    en: 'Storage on this device{mb} is not yet lasting: when space runs low, the browser may clear it.',
    es: 'El almacenamiento en este dispositivo{mb} aún no es permanente: si falta espacio, el navegador podría borrarlo.',
    nl: 'De opslag op dit apparaat{mb} is nog niet blijvend: als de ruimte opraakt, kan de browser hem wissen.',
  },
  'st.storageAsks': {
    en: 'Your browser asks before keeping it.',
    es: 'Tu navegador pregunta antes de conservarlo.',
    nl: 'Je browser vraagt het eerst voordat hij hem bewaart.',
  },
  'st.storageOften': {
    en: 'Installing the app, or using it often, usually makes the browser keep it.',
    es: 'Instalar la app, o usarla a menudo, suele hacer que el navegador lo conserve.',
    nl: 'De app installeren, of hem vaak gebruiken, zorgt er meestal voor dat de browser hem bewaart.',
  },
  'st.storageDrive': {
    en: 'With Google Drive sync on, nothing is lost either way.',
    es: 'Con la sincronización de Google Drive activa, no se pierde nada en ningún caso.',
    nl: 'Met Google Drive-synchronisatie aan gaat er hoe dan ook niets verloren.',
  },
  'st.keep': {
    en: 'Keep my data',
    es: 'Conservar mis datos',
    nl: 'Mijn gegevens bewaren',
  },
  'st.board': {
    en: 'Board',
    es: 'Tablero',
    nl: 'Bord',
  },
  'st.boardColours': {
    en: 'Board colours',
    us: 'Board colors',
    es: 'Colores del tablero',
    nl: 'Bordkleuren',
  },
  'st.soundTitle': {
    en: 'Sound and display',
    es: 'Sonido y visualización',
    nl: 'Geluid en weergave',
  },
  'st.listenTitle': {
    en: 'Hear a move and a capture',
    es: 'Escuchar una jugada y una captura',
    nl: 'Een zet en een slag horen',
  },
  'st.listen': {
    en: 'Listen',
    es: 'Escuchar',
    nl: 'Luisteren',
  },
  'st.soundHelp': {
    en: 'Moves, captures and checks while you play and train, the start and end of a practice game, and a warning when your clock runs low. SFX was made by Enigmahack for Lichess (AGPL-3.0); Wood is made in your browser, with no sound files (from Rookahead, GPL-3.0); Lichess\' own default sounds are not free to reuse, so they are not here. This choice is kept on this device.',
    es: 'Jugadas, capturas y jaques mientras juegas y entrenas, el inicio y el final de una partida de práctica, y un aviso cuando se te acaba el tiempo. SFX lo hizo Enigmahack para Lichess (AGPL-3.0); Wood se genera en tu navegador, sin archivos de sonido (de Rookahead, GPL-3.0); los sonidos predeterminados de Lichess no son de libre reutilización, así que no están aquí. Esta elección se guarda en este dispositivo.',
    nl: 'Zetten, slagen en schaak tijdens spelen en trainen, het begin en einde van een oefenpartij, en een waarschuwing als je klok bijna op is. SFX is gemaakt door Enigmahack voor Lichess (AGPL-3.0); Wood wordt in je browser gemaakt, zonder geluidsbestanden (van Rookahead, GPL-3.0); de standaardgeluiden van Lichess zelf mogen niet vrij hergebruikt worden, dus die staan hier niet. Deze keuze wordt op dit apparaat bewaard.',
  },
  'st.openingNames': {
    en: 'Show opening names (Tree, Build, training, games)',
    es: 'Mostrar los nombres de las aperturas (Árbol, Construir, entrenamiento, partidas)',
    nl: 'Openingsnamen tonen (Boom, Bouwen, training, partijen)',
  },
  'st.maiaTitle': {
    en: 'Human-like opponent (Maia-3)',
    es: 'Rival con estilo humano (Maia-3)',
    nl: 'Menselijk spelende tegenstander (Maia-3)',
  },
  'st.maiaHelp': {
    en: 'Practice games use Maia-3 by the CSSLab (University of Toronto): a neural network trained on human games that plays like a person of the chosen rating, mistakes included. It is downloaded once (±50 MB) and runs on your device.',
    es: 'Las partidas de práctica usan Maia-3 del CSSLab (Universidad de Toronto): una red neuronal entrenada con partidas humanas que juega como una persona del rating elegido, errores incluidos. Se descarga una vez (±50 MB) y funciona en tu dispositivo.',
    nl: 'Oefenpartijen gebruiken Maia-3 van het CSSLab (Universiteit van Toronto): een neuraal netwerk, getraind op partijen van mensen, dat speelt als iemand van de gekozen rating, fouten inbegrepen. Het wordt eenmalig gedownload (±50 MB) en draait op je apparaat.',
  },
  'st.downloaded': {
    en: 'downloaded',
    es: 'descargado',
    nl: 'gedownload',
  },
  'st.notDownloaded': {
    en: 'not downloaded',
    es: 'sin descargar',
    nl: 'niet gedownload',
  },
  'st.removeMaia': {
    en: 'Remove from this device',
    es: 'Quitar de este dispositivo',
    nl: 'Van dit apparaat verwijderen',
  },
  'st.ownRating': {
    en: 'Own rating (used by the analysis and as the opponent\'s level in Play)',
    es: 'Tu rating (lo usan el análisis y el nivel del rival en Jugar)',
    nl: 'Eigen rating (gebruikt door de analyse en als niveau van de tegenstander bij Spelen)',
  },
  'st.fromLichess': {
    en: 'From Lichess ({name}), rapid',
    es: 'Desde Lichess ({name}), rápidas',
    nl: 'Van Lichess ({name}), rapid',
  },
  'st.noRapid': {
    en: ' (no rapid games)',
    es: ' (sin partidas rápidas)',
    nl: ' (geen rapidpartijen)',
  },
  'st.lichessRating': {
    en: 'Lichess {speed}{noRapid} · {n} {n|game|games} · updated {date}',
    es: 'Lichess {speed}{noRapid} · {n} {n|partida|partidas} · actualizado el {date}',
    nl: 'Lichess {speed}{noRapid} · {n} {n|partij|partijen} · bijgewerkt {date}',
  },
  'st.fetching': {
    en: 'Fetching from Lichess…',
    es: 'Obteniendo de Lichess…',
    nl: 'Ophalen van Lichess…',
  },
  'st.noRated': {
    en: 'No rated games found for {name} on Lichess; using {rating}.',
    es: 'No se encontraron partidas con rating de {name} en Lichess; se usa {rating}.',
    nl: 'Geen partijen met rating gevonden voor {name} op Lichess; {rating} wordt gebruikt.',
  },
  'st.unreachable': {
    en: 'Lichess could not be reached; using {rating} for now.',
    es: 'No se pudo conectar con Lichess; por ahora se usa {rating}.',
    nl: 'Lichess was niet bereikbaar; voorlopig wordt {rating} gebruikt.',
  },
  'st.using': {
    en: 'Using {rating} until the Lichess rating is in.',
    es: 'Se usa {rating} hasta que llegue el rating de Lichess.',
    nl: '{rating} wordt gebruikt tot de Lichess-rating binnen is.',
  },
  'st.refresh': {
    en: 'Refresh',
    es: 'Actualizar',
    nl: 'Vernieuwen',
  },
  'st.repCount': {
    en: '{n} {n|repertoire|repertoires}',
    es: '{n} {n|repertorio|repertorios}',
    nl: '{n} {n|repertoire|repertoires}',
  },
  'st.lichessUser': {
    en: 'Lichess username (to fetch your games and rating)',
    es: 'Usuario de Lichess (para obtener tus partidas y tu rating)',
    nl: 'Lichess-gebruikersnaam (om je partijen en rating op te halen)',
  },
  'st.optional': {
    en: 'optional',
    es: 'opcional',
    nl: 'optioneel',
  },
  'st.aliases': {
    en: 'Your names in PGN files of your games (other sites, clubs), comma-separated',
    es: 'Tus nombres en los archivos PGN de tus partidas (otros sitios, clubes), separados por comas',
    nl: 'Je namen in PGN-bestanden van je partijen (andere sites, clubs), gescheiden door komma’s',
  },
  'st.ratingGroups': {
    en: 'Opponents\' rating groups in the database (average rating of both players)',
    es: 'Niveles de rating de los rivales en la base de datos (rating medio de ambos jugadores)',
    nl: 'Ratinggroepen van tegenstanders in de database (gemiddelde rating van beide spelers)',
  },
  'st.timeControls': {
    en: 'Time controls',
    es: 'Ritmos de juego',
    nl: 'Tijdsindelingen',
  },
  'speed.ultraBullet': {
    en: 'UltraBullet',
    es: 'UltraBullet',
    nl: 'UltraBullet',
  },
  'speed.bullet': {
    en: 'Bullet',
    es: 'Bullet',
    nl: 'Bullet',
  },
  'speed.blitz': {
    en: 'Blitz',
    es: 'Blitz',
    nl: 'Blitz',
  },
  'speed.rapid': {
    en: 'Rapid',
    es: 'Rápida',
    nl: 'Rapid',
  },
  'speed.classical': {
    en: 'Classical',
    es: 'Clásica',
    nl: 'Klassiek',
  },
  'speed.correspondence': {
    en: 'Correspondence',
    es: 'Correspondencia',
    nl: 'Correspondentie',
  },
  'sound.sfx': {
    en: 'SFX',
    es: 'SFX',
    nl: 'SFX',
  },
  'sound.wood': {
    en: 'Wood',
    es: 'Madera',
    nl: 'Hout',
  },
  'sound.off': {
    en: 'Off',
    es: 'Sin sonido',
    nl: 'Uit',
  },
  'board.studio': {
    en: 'Warm Studio · Sage',
    es: 'Estudio cálido · Salvia',
    nl: 'Warme studio · Salie',
  },
  'board.brown': {
    en: 'Brown',
    es: 'Marrón',
    nl: 'Bruin',
  },
  'board.green': {
    en: 'Green',
    es: 'Verde',
    nl: 'Groen',
  },
  'board.blue': {
    en: 'Blue',
    es: 'Azul',
    nl: 'Blauw',
  },
  'board.slate': {
    en: 'Slate',
    es: 'Pizarra',
    nl: 'Leisteen',
  },
  'board.graphite': {
    en: 'Graphite',
    es: 'Grafito',
    nl: 'Grafiet',
  },
  'board.iris': {
    en: 'Iris',
    es: 'Iris',
    nl: 'Iris',
  },
  'board.wood': {
    en: 'Wood',
    es: 'Madera',
    nl: 'Hout',
  },
  'board.maple': {
    en: 'Maple',
    es: 'Arce',
    nl: 'Esdoorn',
  },
  'board.marble': {
    en: 'Marble',
    es: 'Mármol',
    nl: 'Marmer',
  },
  'board.blueMarble': {
    en: 'Blue marble',
    es: 'Mármol azul',
    nl: 'Blauw marmer',
  },
  'board.leather': {
    en: 'Leather',
    es: 'Cuero',
    nl: 'Leer',
  },
  'board.olive': {
    en: 'Olive',
    es: 'Oliva',
    nl: 'Olijf',
  },
  'board.icc': {
    en: 'ICC',
    es: 'ICC',
    nl: 'ICC',
  },
} satisfies Record<string, Entry>;
