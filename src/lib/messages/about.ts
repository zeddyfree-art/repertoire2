import type { Entry } from './entry';

/** About, the error screen and other leftovers. */
export const about = {
  'ab.back': {
    en: 'Back',
    es: 'Volver',
    nl: 'Terug',
  },
  'ab.localBuild': {
    en: '{date} (local build)',
    es: '{date} (compilación local)',
    nl: '{date} (lokale build)',
  },
  'ab.title': {
    en: 'About Repertoire 2',
    es: 'Acerca de Repertoire 2',
    nl: 'Over Repertoire 2',
  },
  'ab.tagline': {
    en: 'A free, open-source app to build, check and train chess opening repertoires. No move limit, no account, no ads.',
    es: 'Una app gratuita y de código abierto para construir, revisar y entrenar repertorios de aperturas de ajedrez. Sin límite de jugadas, sin cuenta, sin anuncios.',
    nl: 'Een gratis, opensource-app om schaakopeningsrepertoires te bouwen, te controleren en te trainen. Geen zettenlimiet, geen account, geen advertenties.',
  },
  'ab.why': {
    en: 'Why it exists',
    es: 'Por qué existe',
    nl: 'Waarom het bestaat',
  },
  'ab.why1': {
    en: 'I kept my opening repertoires, and my daughter’s, in Chessbook and kept running into the move limit of the free tier. I wanted something without limits that also shows what people at our own level actually play, checks our moves with an engine, drills them with spaced repetition and lets us practise against an opponent that plays like a person.',
    es: 'Guardaba mis repertorios de aperturas, y los de mi hija, en Chessbook y me topaba una y otra vez con el límite de jugadas de la versión gratuita. Quería algo sin límites que además mostrara lo que la gente de nuestro nivel juega de verdad, revisara nuestras jugadas con un motor, las entrenara con repetición espaciada y nos dejara practicar contra un rival que juega como una persona.',
    nl: 'Ik hield mijn openingsrepertoires, en die van mijn dochter, bij in Chessbook en liep steeds tegen de zettenlimiet van de gratis versie aan. Ik wilde iets zonder limieten dat ook laat zien wat mensen op ons eigen niveau echt spelen, onze zetten met een engine controleert, ze met gespreide herhaling inoefent en ons laat oefenen tegen een tegenstander die speelt als een mens.',
  },
  'ab.why2': {
    en: 'I’m not a programmer, so I built it in plain-language conversations with Claude Code, an AI coding assistant, and made it free for everyone.',
    es: 'No soy programador, así que lo construí en conversaciones en lenguaje corriente con Claude Code, un asistente de programación con IA, y lo hice gratuito para todos.',
    nl: 'Ik ben geen programmeur, dus ik heb het gebouwd in gesprekken in gewone taal met Claude Code, een AI-programmeerassistent, en het gratis gemaakt voor iedereen.',
  },
  'ab.what': {
    en: 'What it does',
    es: 'Qué hace',
    nl: 'Wat het doet',
  },
  'ab.build': {
    en: 'Build',
    es: 'Construir',
    nl: 'Bouwen',
  },
  'ab.buildD': {
    en: 'Your repertoire on a board, with the Lichess database at your rating, master games and an engine next to it. Import PGNs from Chessbook, Lichess studies, Chessable or ChessBase, with their comments, arrows and symbols.',
    es: 'Tu repertorio en un tablero, con la base de datos de Lichess a tu nivel, partidas de maestros y un motor al lado. Importa PGN de Chessbook, estudios de Lichess, Chessable o ChessBase, con sus comentarios, flechas y símbolos.',
    nl: 'Je repertoire op een bord, met de Lichess-database op jouw rating, meesterpartijen en een engine ernaast. Importeer PGN’s uit Chessbook, Lichess-studies, Chessable of ChessBase, met hun commentaar, pijlen en symbolen.',
  },
  'ab.tree': {
    en: 'Tree',
    es: 'Árbol',
    nl: 'Boom',
  },
  'ab.treeD': {
    en: 'Every branch at a glance. Red dashed boxes are replies people play that you haven’t prepared.',
    es: 'Todas las ramas de un vistazo. Los recuadros rojos discontinuos son respuestas que la gente juega y que no has preparado.',
    nl: 'Elke tak in één oogopslag. Rode gestippelde vakjes zijn antwoorden die mensen spelen en die je niet hebt voorbereid.',
  },
  'ab.check': {
    en: 'Check',
    es: 'Revisar',
    nl: 'Controle',
  },
  'ab.checkD': {
    en: 'Lists the gaps by how often you will meet them, the reverse too — rare lines you could trim, or keep when they matter — and flags your moves the engine dislikes. The results stay (on all your devices) until you check again: go through them one by one from the board, each ticked off as soon as your repertoire deals with it. It tells you when the repertoire changed since, and checking again only redoes the new parts.',
    es: 'Enumera los huecos según la frecuencia con que te los encontrarás, y también al revés (líneas raras que podrías recortar, o conservar cuando importan), y marca las jugadas tuyas que no le gustan al motor. Los resultados se quedan (en todos tus dispositivos) hasta que vuelvas a revisar: recórrelos uno a uno desde el tablero, cada uno se marca en cuanto tu repertorio lo resuelve. Te avisa cuando el repertorio ha cambiado desde entonces, y al revisar de nuevo solo se rehacen las partes nuevas.',
    nl: 'Zet de gaten op volgorde van hoe vaak je ze tegenkomt, en ook andersom — zeldzame lijnen die je kunt snoeien, of houden als ze ertoe doen — en markeert je zetten waar de engine niet van houdt. De resultaten blijven staan (op al je apparaten) tot je opnieuw controleert: loop ze een voor een door vanaf het bord, elk afgevinkt zodra je repertoire het oplost. Het meldt wanneer het repertoire sindsdien is veranderd, en opnieuw controleren doet alleen de nieuwe delen over.',
  },
  'ab.train': {
    en: 'Train',
    es: 'Entrenar',
    nl: 'Trainen',
  },
  'ab.trainD': {
    en: 'One session a day for everything: the reviews of all your repertoires, your mistake cards and some new moves, with the same number on the Overview and in the session. Spaced repetition: every move you play is a card that comes back just before you would forget it, each card asking for its own move. Moves you keep missing get a different approach: a note, playing the position, or a simpler line. New moves come with the comments around them; when you find a move the session goes straight on, and its comment stays in view on the next card. For a wide repertoire, train up to an early move first and go deeper step by step. Practice all lines plays every line to its end, the most played first, without touching your cards.',
    es: 'Una sesión al día para todo: los repasos de todos tus repertorios, tus tarjetas de errores y algunas jugadas nuevas, con el mismo número en Inicio y en la sesión. Repetición espaciada: cada jugada que haces es una tarjeta que vuelve justo antes de que la olvides, y cada tarjeta pide su propia jugada. Las jugadas que sigues fallando reciben otro enfoque: una nota, jugar la posición o una línea más sencilla. Las jugadas nuevas llegan con los comentarios que las rodean; cuando encuentras una jugada, la sesión sigue directamente y su comentario queda a la vista en la siguiente tarjeta. Para un repertorio amplio, entrena primero hasta una jugada temprana y profundiza paso a paso. Practicar todas las líneas juega cada línea hasta el final, las más jugadas primero, sin tocar tus tarjetas.',
    nl: 'Eén sessie per dag voor alles: de herhalingen van al je repertoires, je foutkaarten en een paar nieuwe zetten, met hetzelfde aantal op Start en in de sessie. Gespreide herhaling: elke zet die je speelt is een kaart die terugkomt vlak voordat je hem zou vergeten, en elke kaart vraagt om zijn eigen zet. Zetten die je blijft missen krijgen een andere aanpak: een notitie, de stelling uitspelen of een eenvoudiger lijn. Nieuwe zetten komen met het commentaar eromheen; vind je een zet, dan gaat de sessie meteen door en blijft het commentaar in beeld op de volgende kaart. Train bij een breed repertoire eerst tot een vroege zet en ga stap voor stap dieper. Alle lijnen oefenen speelt elke lijn tot het eind, de meest gespeelde eerst, zonder je kaarten aan te raken.',
  },
  'ab.install': {
    en: 'Install',
    es: 'Instalar',
    nl: 'Installeren',
  },
  'ab.installD': {
    en: 'Install it as an app (Settings → Install the app, or Share → Add to Home Screen on an iPhone or iPad): its own icon and window, and it starts without a network.',
    es: 'Instálala como app (Ajustes → Instalar la app, o Compartir → Añadir a pantalla de inicio en un iPhone o iPad): su propio icono y ventana, y arranca sin red.',
    nl: 'Installeer het als app (Instellingen → De app installeren, of Delen → Zet op beginscherm op een iPhone of iPad): een eigen icoon en venster, en het start zonder netwerk.',
  },
  'ab.play': {
    en: 'Play',
    es: 'Jugar',
    nl: 'Spelen',
  },
  'ab.playD': {
    en: 'Practice games against Maia-3, a human-like opponent, at any rating from 600 to 2600, with or without a clock. Rated games give you a rating against Maia per tempo (bullet, blitz, rapid, classical), worked out like on Lichess and starting at 400, with a graph of how it moves; start a new run at 400 for a speedrun or a new opening. A rated game you leave waits for you, with your clock running. From any position you can practise the sidelines: untick the opponent’s main move and meet each other one in turn, prepared or not. The opponent can also aim at your weak spots, and in casual games your moves are coloured as you play and your prepared move shows when you pick up a piece, for moves you are still learning. Your games are kept: analyse them and turn your mistakes into training cards.',
    es: 'Partidas de práctica contra Maia-3, un rival con estilo humano, a cualquier nivel de 600 a 2600, con o sin reloj. Las partidas con rating te dan un rating contra Maia por ritmo (bala, blitz, rápidas, clásicas), calculado como en Lichess y empezando en 400, con una gráfica de su evolución; empieza una nueva serie en 400 para un speedrun o una apertura nueva. Una partida con rating que abandonas te espera, con tu reloj en marcha. Desde cualquier posición puedes practicar las variantes secundarias: desmarca la jugada principal del rival y enfréntate a cada una de las demás por turno, preparada o no. El rival también puede apuntar a tus puntos débiles, y en las partidas amistosas tus jugadas se colorean mientras juegas y tu jugada preparada aparece al coger una pieza, para las jugadas que aún estás aprendiendo. Tus partidas se guardan: analízalas y convierte tus errores en tarjetas de entrenamiento.',
    nl: 'Oefenpartijen tegen Maia-3, een menselijk spelende tegenstander, op elke rating van 600 tot 2600, met of zonder klok. Partijen met rating geven je een rating tegen Maia per tempo (bullet, blitz, rapid, klassiek), berekend zoals op Lichess en beginnend bij 400, met een grafiek van het verloop; begin een nieuwe reeks bij 400 voor een speedrun of een nieuwe opening. Een partij met rating die je verlaat wacht op je, met je klok lopend. Vanuit elke stelling kun je de zijlijnen oefenen: vink de hoofdzet van de tegenstander uit en krijg de andere een voor een, voorbereid of niet. De tegenstander kan ook op je zwakke plekken mikken, en in vrije partijen krijgen je zetten een kleur terwijl je speelt en verschijnt je voorbereide zet als je een stuk oppakt, voor zetten die je nog leert. Je partijen worden bewaard: analyseer ze en maak van je fouten trainingskaarten.',
  },
  'ab.games': {
    en: 'Games',
    es: 'Partidas',
    nl: 'Partijen',
  },
  'ab.gamesD': {
    en: 'The games you played, from Lichess or a PGN file, analysed on your device: where it left your repertoire (forgotten, on purpose, or time to change it), which replies you still need to prepare, where it went wrong and whether players at your level find the better move. You look for it yourself first, with a hint if you want one, before the answer is shown. The mistakes you pick become a deck of their own in Train, and Insights shows what all your games say together: your weakest phase, the tactical themes and the clock behind your mistakes, and the replies your repertoires in play still lack.',
    es: 'Las partidas que jugaste, de Lichess o de un archivo PGN, analizadas en tu dispositivo: dónde salió de tu repertorio (olvido, a propósito o momento de cambiarlo), qué respuestas aún debes preparar, dónde se torció y si los jugadores de tu nivel encuentran la mejor jugada. Primero la buscas tú, con una pista si quieres, antes de ver la respuesta. Los errores que eliges se convierten en un mazo propio en Entrenar, y Conclusiones muestra lo que dicen todas tus partidas juntas: tu fase más débil, los temas tácticos y el reloj detrás de tus errores, y las respuestas que aún les faltan a tus repertorios en juego.',
    nl: 'De partijen die je speelde, van Lichess of uit een PGN-bestand, geanalyseerd op je apparaat: waar je je repertoire verliet (vergeten, expres, of tijd om het te veranderen), welke antwoorden je nog moet voorbereiden, waar het misging en of spelers op jouw niveau de betere zet vinden. Je zoekt hem eerst zelf, met een hint als je wilt, voordat het antwoord verschijnt. De fouten die je kiest worden een eigen stapel in Trainen, en Inzichten laat zien wat al je partijen samen zeggen: je zwakste fase, de tactische thema’s en de klok achter je fouten, en de antwoorden die je repertoires in gebruik nog missen.',
  },
  'ab.how': {
    en: 'How it works',
    es: 'Cómo funciona',
    nl: 'Hoe het werkt',
  },
  'ab.how1': {
    en: '<b>Your data stays with you.</b> Everything is stored in your browser. If you connect Google Drive, the app keeps a copy and backups in a folder in your own Drive (“Repertoire app”, with Sync and Backups inside), the only part of your Drive it can see. There is no server, no account and no tracking.',
    es: '<b>Tus datos se quedan contigo.</b> Todo se guarda en tu navegador. Si conectas Google Drive, la app guarda una copia y copias de seguridad en una carpeta de tu propio Drive («Repertoire app», con Sync y Backups dentro), la única parte de tu Drive que puede ver. No hay servidor, ni cuenta, ni seguimiento.',
    nl: '<b>Je gegevens blijven bij jou.</b> Alles wordt in je browser opgeslagen. Koppel je Google Drive, dan bewaart de app een kopie en back-ups in een map in je eigen Drive (‘Repertoire app’, met Sync en Backups erin), het enige deel van je Drive dat hij kan zien. Er is geen server, geen account en geen tracking.',
  },
  'ab.how2': {
    en: '<b>Several devices.</b> Each device remembers its last sync, so changes made on different devices are merged move by move. Google gives browser apps one-hour sessions, so after a break the app asks you to tap “Sync now”.',
    es: '<b>Varios dispositivos.</b> Cada dispositivo recuerda su última sincronización, así que los cambios hechos en distintos dispositivos se combinan jugada a jugada. Google da a las apps de navegador sesiones de una hora, así que tras una pausa la app te pide que pulses «Sincronizar ahora».',
    nl: '<b>Meerdere apparaten.</b> Elk apparaat onthoudt zijn laatste synchronisatie, zodat wijzigingen op verschillende apparaten zet voor zet worden samengevoegd. Google geeft browserapps sessies van een uur, dus na een pauze vraagt de app je op ‘Nu synchroniseren’ te tikken.',
  },
  'ab.how3': {
    en: '<b>Lichess</b> provides the opening database (a free Lichess login is needed for it) and cloud evaluations. Where there is no cloud evaluation, Stockfish 19 runs in your browser.',
    es: '<b>Lichess</b> proporciona la base de datos de aperturas (hace falta iniciar sesión gratis en Lichess) y las evaluaciones en la nube. Donde no hay evaluación en la nube, Stockfish 19 funciona en tu navegador.',
    nl: '<b>Lichess</b> levert de openingsdatabase (daarvoor is een gratis Lichess-login nodig) en cloudevaluaties. Waar geen cloudevaluatie is, draait Stockfish 19 in je browser.',
  },
  'ab.how4': {
    en: '<b>Maia-3</b>, from the CSSLab at the University of Toronto, is a neural network trained on human games. It predicts what a player of a given rating would play, mistakes included, and runs in your browser after a one-time download of about 50 MB.',
    es: '<b>Maia-3</b>, del CSSLab de la Universidad de Toronto, es una red neuronal entrenada con partidas humanas. Predice lo que jugaría un jugador de cierto nivel, errores incluidos, y funciona en tu navegador tras una única descarga de unos 50 MB.',
    nl: '<b>Maia-3</b>, van het CSSLab van de Universiteit van Toronto, is een neuraal netwerk getraind op menselijke partijen. Het voorspelt wat een speler van een bepaalde rating zou spelen, fouten inbegrepen, en draait in je browser na een eenmalige download van zo’n 50 MB.',
  },
  'ab.how5': {
    en: '<b>Spaced repetition</b> uses FSRS, the scheduler Anki also offers: a move you know well comes back after weeks, one you just missed comes back today.',
    es: 'La <b>repetición espaciada</b> usa FSRS, el planificador que también ofrece Anki: una jugada que conoces bien vuelve al cabo de semanas, una que acabas de fallar vuelve hoy.',
    nl: '<b>Gespreide herhaling</b> gebruikt FSRS, de planner die Anki ook aanbiedt: een zet die je goed kent komt na weken terug, een die je net miste komt vandaag terug.',
  },
  'ab.how6': {
    en: '<b>Game analysis</b> follows Lichess’ public formulas for winning chances, accuracy, mistakes and game phases, and adds Chess.com’s “miss”: a mistake right after your opponent’s, when the chance was there. Stockfish looks at your worst moves twice, deeper the second time, and checks whether you overlooked a threat.',
    es: 'El <b>análisis de partidas</b> sigue las fórmulas públicas de Lichess para probabilidades de ganar, precisión, errores y fases de la partida, y añade el «fallo» de Chess.com: un error justo después del de tu rival, cuando la ocasión estaba ahí. Stockfish mira tus peores jugadas dos veces, más a fondo la segunda, y comprueba si pasaste por alto una amenaza.',
    nl: '<b>Partijanalyse</b> volgt de openbare formules van Lichess voor winstkansen, nauwkeurigheid, fouten en partijfasen, en voegt de ‘miss’ van Chess.com toe: een fout direct na die van je tegenstander, toen de kans er was. Stockfish bekijkt je slechtste zetten twee keer, de tweede keer dieper, en kijkt of je een dreiging over het hoofd zag.',
  },
  'ab.how7': {
    en: '<b>Positions, not move orders.</b> 1.d4 Nf6 2.c4 e6 and 1.c4 e6 2.d4 Nf6 reach the same position, so they share one continuation.',
    es: '<b>Posiciones, no órdenes de jugadas.</b> 1.d4 Cf6 2.c4 e6 y 1.c4 e6 2.d4 Cf6 llegan a la misma posición, así que comparten una continuación.',
    nl: '<b>Stellingen, geen zetvolgordes.</b> 1.d4 Pf6 2.c4 e6 en 1.c4 e6 2.d4 Pf6 bereiken dezelfde stelling, dus ze delen één vervolg.',
  },
  'ab.own': {
    en: 'Make it your own',
    es: 'Hazla tuya',
    nl: 'Maak het je eigen',
  },
  'ab.own1': {
    en: 'We are in an era where you can shape software around the way you study, instead of adapting to someone else’s. Everything here is open source, so you can make your own version:',
    es: 'Vivimos una época en la que puedes adaptar el software a tu manera de estudiar, en lugar de adaptarte a la de otro. Todo aquí es código abierto, así que puedes hacer tu propia versión:',
    nl: 'We leven in een tijd waarin je software kunt vormen naar de manier waarop jij studeert, in plaats van je aan te passen aan die van een ander. Alles hier is open source, dus je kunt je eigen versie maken:',
  },
  'ab.step1': {
    en: 'Create a free GitHub account, open the {repo} and click <b>Fork</b>.',
    es: 'Crea una cuenta gratuita de GitHub, abre el {repo} y haz clic en <b>Fork</b>.',
    nl: 'Maak een gratis GitHub-account aan, open de {repo} en klik op <b>Fork</b>.',
  },
  'ab.repo': {
    en: 'repository',
    es: 'repositorio',
    nl: 'repository',
  },
  'ab.step2': {
    en: 'In your fork, open <b>Actions</b> and enable the workflows, then <b>Settings → Pages → Source: GitHub Actions</b>. Every change on the default branch is then tested and published at {url}.',
    es: 'En tu fork, abre <b>Actions</b> y activa los workflows, luego <b>Settings → Pages → Source: GitHub Actions</b>. Cada cambio en la rama principal se prueba y se publica entonces en {url}.',
    nl: 'Open in je fork <b>Actions</b> en zet de workflows aan, daarna <b>Settings → Pages → Source: GitHub Actions</b>. Elke wijziging op de standaardbranch wordt dan getest en gepubliceerd op {url}.',
  },
  'ab.step3': {
    en: 'Describe the change you want to an AI coding assistant such as Claude Code, which can work directly in your GitHub repository. Or change the code yourself: {install}, then {dev}.',
    es: 'Describe el cambio que quieres a un asistente de programación con IA como Claude Code, que puede trabajar directamente en tu repositorio de GitHub. O cambia el código tú mismo: {install} y luego {dev}.',
    nl: 'Beschrijf de wijziging die je wilt aan een AI-programmeerassistent zoals Claude Code, die direct in je GitHub-repository kan werken. Of verander de code zelf: {install}, daarna {dev}.',
  },
  'ab.step4': {
    en: 'For Google Drive sync in your copy, create your own Google client ID (about ten minutes, see {guide}). Everything else works as it is.',
    es: 'Para sincronizar con Google Drive en tu copia, crea tu propio ID de cliente de Google (unos diez minutos, consulta {guide}). Todo lo demás funciona tal cual.',
    nl: 'Voor Google Drive-synchronisatie in je kopie maak je een eigen Google-client-ID aan (zo’n tien minuten, zie {guide}). Al het andere werkt zoals het is.',
  },
  'ab.guide': {
    en: 'the guide',
    es: 'la guía',
    nl: 'de handleiding',
  },
  'ab.licence': {
    en: 'The app is licensed under the GNU GPL v3: if you share a changed version, share its source under the same licence. Ideas others could use are welcome as an issue or a pull request.',
    es: 'La app tiene licencia GNU GPL v3: si compartes una versión modificada, comparte su código fuente con la misma licencia. Las ideas que otros puedan usar son bienvenidas como issue o pull request.',
    nl: 'De app valt onder de GNU GPL v3: deel je een aangepaste versie, deel dan de broncode onder dezelfde licentie. Ideeën waar anderen iets aan hebben zijn welkom als issue of pull request.',
  },
  'ab.credits': {
    en: 'Credits',
    es: 'Créditos',
    nl: 'Met dank aan',
  },
  'ab.creditsD': {
    en: 'Lichess (the chessground board, chessops, the opening database and cloud evaluations), Stockfish, Maia-3 by the CSSLab at the University of Toronto, FSRS (ts-fsrs) and ONNX Runtime Web. The sounds were made by Enigmahack for Lichess (AGPL-3.0); the opening names come from Lichess’ public-domain list (lichess-org/chess-openings). The app as a whole is free software under the GNU GPL v3.',
    es: 'Lichess (el tablero chessground, chessops, la base de datos de aperturas y las evaluaciones en la nube), Stockfish, Maia-3 del CSSLab de la Universidad de Toronto, FSRS (ts-fsrs) y ONNX Runtime Web. Los sonidos los hizo Enigmahack para Lichess (AGPL-3.0); los nombres de las aperturas vienen de la lista de dominio público de Lichess (lichess-org/chess-openings). La app en su conjunto es software libre bajo la GNU GPL v3.',
    nl: 'Lichess (het chessground-bord, chessops, de openingsdatabase en cloudevaluaties), Stockfish, Maia-3 van het CSSLab van de Universiteit van Toronto, FSRS (ts-fsrs) en ONNX Runtime Web. De geluiden zijn gemaakt door Enigmahack voor Lichess (AGPL-3.0); de openingsnamen komen uit de publiek-domeinlijst van Lichess (lichess-org/chess-openings). De app als geheel is vrije software onder de GNU GPL v3.',
  },
  'ab.new': {
    en: 'What’s new',
    es: 'Novedades',
    nl: 'Wat is er nieuw',
  },
  'ab.newNote': {
    en: 'The release notes are in English.',
    es: 'Las notas de versión están en inglés.',
    nl: 'De release-opmerkingen zijn in het Engels.',
  },
  'ab.version': {
    en: 'Version {v}',
    es: 'Versión {v}',
    nl: 'Versie {v}',
  },
  'ab.feedback': {
    en: 'Feedback',
    es: 'Comentarios',
    nl: 'Feedback',
  },
  'ab.feedbackD': {
    en: 'Found a bug or have an idea? Send an e-mail (the version and your device are filled in), or open an issue on GitHub.',
    es: '¿Has encontrado un error o tienes una idea? Envía un correo (la versión y tu dispositivo ya vienen rellenados) o abre un issue en GitHub.',
    nl: 'Een fout gevonden of een idee? Stuur een e-mail (de versie en je apparaat worden ingevuld), of open een issue op GitHub.',
  },
  'ab.send': {
    en: 'Send feedback',
    es: 'Enviar comentarios',
    nl: 'Feedback sturen',
  },
  'ab.report': {
    en: 'Report on GitHub',
    es: 'Informar en GitHub',
    nl: 'Melden op GitHub',
  },
  'ab.source': {
    en: 'Source code',
    es: 'Código fuente',
    nl: 'Broncode',
  },
  'ab.privacy': {
    en: 'Privacy Policy',
    es: 'Política de privacidad',
    nl: 'Privacybeleid',
  },
  'ab.terms': {
    en: 'Terms of Service',
    es: 'Condiciones del servicio',
    nl: 'Gebruiksvoorwaarden',
  },
  'ab.versionLabel': {
    en: 'Version',
    es: 'Versión',
    nl: 'Versie',
  },
  'eb.title': {
    en: 'Something went wrong',
    es: 'Algo ha salido mal',
    nl: 'Er ging iets mis',
  },
  'eb.text': {
    en: 'This screen hit an error. Your data is safe. You can go back, or reload the page. If it keeps happening, copy the details below and send them to whoever maintains the app.',
    es: 'Esta pantalla ha tenido un error. Tus datos están a salvo. Puedes volver atrás o recargar la página. Si sigue pasando, copia los detalles de abajo y envíalos a quien mantiene la app.',
    nl: 'Dit scherm liep tegen een fout aan. Je gegevens zijn veilig. Je kunt teruggaan of de pagina herladen. Blijft het gebeuren, kopieer dan de details hieronder en stuur ze naar wie de app onderhoudt.',
  },
  'eb.back': {
    en: 'Back to overview',
    es: 'Volver a Inicio',
    nl: 'Terug naar Start',
  },
  'eb.reload': {
    en: 'Reload',
    es: 'Recargar',
    nl: 'Herladen',
  },
  'eb.copy': {
    en: 'Copy details',
    es: 'Copiar detalles',
    nl: 'Details kopiëren',
  },
  'epz.noMore': {
    en: 'No more positions in this test.',
    es: 'No hay más posiciones en esta prueba.',
    nl: 'Geen stellingen meer in deze toets.',
  },
  'ms.noClock': {
    en: 'No clock',
    es: 'Sin reloj',
    nl: 'Geen klok',
  },
  'ms.analyseFail': {
    en: 'Could not analyse a game: {msg}',
    es: 'No se pudo analizar una partida: {msg}',
    nl: 'Een partij kon niet worden geanalyseerd: {msg}',
  },
  'ms.gsiLoad': {
    en: 'Could not load Google sign-in.',
    es: 'No se pudo cargar el inicio de sesión de Google.',
    nl: 'Inloggen bij Google kon niet worden geladen.',
  },
  'ms.driveNotConfigured': {
    en: 'Google Drive is not configured for this site.',
    es: 'Google Drive no está configurado para este sitio.',
    nl: 'Google Drive is niet ingesteld voor deze site.',
  },
  'ms.driveUnreachable': {
    en: 'Could not reach Google Drive.',
    es: 'No se pudo conectar con Google Drive.',
    nl: 'Google Drive was niet bereikbaar.',
  },
  'ms.driveError': {
    en: 'Google Drive error {status}',
    es: 'Error de Google Drive {status}',
    nl: 'Google Drive-fout {status}',
  },
  'ms.sfLoad': {
    en: 'Stockfish failed to load: {msg}',
    es: 'Stockfish no se pudo cargar: {msg}',
    nl: 'Stockfish kon niet worden geladen: {msg}',
  },
  'ms.notGamesFile': {
    en: 'This is not a games file of this app.',
    es: 'Este no es un archivo de partidas de esta app.',
    nl: 'Dit is geen partijenbestand van deze app.',
  },
  'ms.maiaTimeout': {
    en: 'Maia did not answer in time. Please try again.',
    es: 'Maia no respondió a tiempo. Inténtalo de nuevo.',
    nl: 'Maia antwoordde niet op tijd. Probeer het opnieuw.',
  },
  'ms.notBackup': {
    en: 'This is not a valid backup file for this app.',
    es: 'Este no es un archivo de copia de seguridad válido de esta app.',
    nl: 'Dit is geen geldig back-upbestand voor deze app.',
  },
  'ms.loginFailed': {
    en: 'Google login failed',
    es: 'El inicio de sesión con Google falló',
    nl: 'Inloggen bij Google mislukt',
  },
  'ms.loginClosed': {
    en: 'Google login window was closed.',
    es: 'Se cerró la ventana de inicio de sesión de Google.',
    nl: 'Het inlogvenster van Google is gesloten.',
  },
  'ms.noPlayer': {
    en: 'Lichess has no player called “{user}”.',
    es: 'Lichess no tiene ningún jugador llamado «{user}».',
    nl: 'Lichess heeft geen speler die ‘{user}’ heet.',
  },
  'ms.maiaStopped': {
    en: 'Maia stopped working{detail}. Please try again.',
    es: 'Maia dejó de funcionar{detail}. Inténtalo de nuevo.',
    nl: 'Maia werkt niet meer{detail}. Probeer het opnieuw.',
  },
} satisfies Record<string, Entry>;
