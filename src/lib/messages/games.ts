import type { Entry } from './entry';

/** Games: the game library, what your games ask of you, the analysis and Insights. */
export const games = {
  'gspeed.ultraBullet': {
    en: 'UltraBullet',
    es: 'UltraBullet',
    nl: 'UltraBullet',
  },
  'gspeed.bullet': {
    en: 'Bullet',
    es: 'Bullet',
    nl: 'Bullet',
  },
  'gspeed.blitz': {
    en: 'Blitz',
    es: 'Blitz',
    nl: 'Blitz',
  },
  'gspeed.rapid': {
    en: 'Rapid',
    es: 'Rápida',
    nl: 'Rapid',
  },
  'gspeed.classical': {
    en: 'Classical',
    es: 'Clásica',
    nl: 'Klassiek',
  },
  'gspeed.correspondence': {
    en: 'Daily',
    es: 'Por días',
    nl: 'Per dag',
  },
  'jd.inaccuracy': {
    en: 'Inaccuracy',
    es: 'Imprecisión',
    nl: 'Onnauwkeurigheid',
  },
  'jd.mistake': {
    en: 'Mistake',
    es: 'Error',
    nl: 'Fout',
  },
  'jd.blunder': {
    en: 'Blunder',
    es: 'Error grave',
    nl: 'Blunder',
  },
  'jd.miss': {
    en: 'Miss',
    es: 'Oportunidad perdida',
    nl: 'Gemiste kans',
  },
  'gm.vs': {
    en: 'vs {name} · {date}',
    es: 'vs {name} · {date}',
    nl: 'tegen {name} · {date}',
  },
  'ga.backToday': {
    en: '{moves} comes back in today’s training',
    es: '{moves} vuelve en el entrenamiento de hoy',
    nl: '{moves} komt terug in de training van vandaag',
  },
  'ga.noted': {
    en: 'Noted: played on purpose',
    es: 'Anotado: jugado a propósito',
    nl: 'Genoteerd: bewust gespeeld',
  },
  'ga.cardDue': {
    en: 'card due today',
    es: 'tarjeta para hoy',
    nl: 'kaart vandaag aan de beurt',
  },
  'ga.forgotTitle': {
    en: 'Your repertoire move comes back in today\'s training',
    es: 'Tu jugada de repertorio vuelve en el entrenamiento de hoy',
    nl: 'Je repertoirezet komt terug in de training van vandaag',
  },
  'ga.forgot': {
    en: 'Forgot it',
    es: 'Lo olvidé',
    nl: 'Vergeten',
  },
  'ga.purposeTitle': {
    en: 'You chose another move on purpose: nothing to train',
    es: 'Elegiste otra jugada a propósito: nada que entrenar',
    nl: 'Je koos bewust een andere zet: niets te trainen',
  },
  'ga.purpose': {
    en: 'On purpose',
    es: 'A propósito',
    nl: 'Bewust',
  },
  'ga.changeTitle': {
    en: 'Open the position in Build, to add your move or change the line',
    es: 'Abre la posición en Construir para añadir tu jugada o cambiar la línea',
    nl: 'Open de stelling in Bouwen om je zet toe te voegen of de lijn te veranderen',
  },
  'ga.change': {
    en: 'Change repertoire',
    es: 'Cambiar repertorio',
    nl: 'Repertoire aanpassen',
  },
  'ga.added': {
    en: '{n} {n|card|cards} added to Train → My mistakes',
    es: '{n} {n|tarjeta añadida|tarjetas añadidas} a Entrenar → Mis errores',
    nl: '{n} {n|kaart|kaarten} toegevoegd aan Trainen → Mijn fouten',
  },
  'ga.title': {
    en: 'What your games ask of you',
    es: 'Lo que tus partidas te piden',
    nl: 'Wat je partijen van je vragen',
  },
  'ga.left': {
    en: 'Where you left your repertoire ({n})',
    es: 'Donde saliste de tu repertorio ({n})',
    nl: 'Waar je je repertoire verliet ({n})',
  },
  'ga.instead': {
    en: 'instead of {moves}',
    es: 'en lugar de {moves}',
    nl: 'in plaats van {moves}',
  },
  'ga.or': {
    en: ' or ',
    es: ' o ',
    nl: ' of ',
  },
  'ga.open': {
    en: 'open',
    es: 'abrir',
    nl: 'openen',
  },
  'ga.fewer': {
    en: 'Show fewer',
    es: 'Mostrar menos',
    nl: 'Minder tonen',
  },
  'ga.all': {
    en: 'Show all {n}',
    es: 'Mostrar las {n}',
    nl: 'Alle {n} tonen',
  },
  'ga.prepare': {
    en: 'Replies to prepare ({n})',
    es: 'Respuestas por preparar ({n})',
    nl: 'Antwoorden om voor te bereiden ({n})',
  },
  'ga.after': {
    en: 'after {moves}',
    es: 'después de {moves}',
    nl: 'na {moves}',
  },
  'ga.start': {
    en: 'the start',
    es: 'el inicio',
    nl: 'het begin',
  },
  'ga.games': {
    en: '{n} {n|game|games}',
    es: '{n} {n|partida|partidas}',
    nl: '{n} {n|partij|partijen}',
  },
  'ga.prepTitle': {
    en: 'Open this position in Build to prepare your answer',
    es: 'Abre esta posición en Construir para preparar tu respuesta',
    nl: 'Open deze stelling in Bouwen om je antwoord voor te bereiden',
  },
  'ga.prepBtn': {
    en: 'Prepare',
    es: 'Preparar',
    nl: 'Voorbereiden',
  },
  'ga.mistakes': {
    en: '<b>Mistakes to learn:</b> {n} {n|mistake|mistakes} from your games could become training cards',
    es: '<b>Errores para aprender:</b> {n} {n|error|errores} de tus partidas podrían convertirse en tarjetas de entrenamiento',
    nl: '<b>Fouten om te leren:</b> {n} {n|fout|fouten} uit je partijen kunnen trainingskaarten worden',
  },
  'ga.learnable': {
    en: ', {n} of them learnable at your level',
    es: ', {n} de ellos aprendibles a tu nivel',
    nl: ', waarvan {n} te leren op jouw niveau',
  },
  'ga.learnTitle': {
    en: 'The mistakes players at your level can learn to avoid (Maia\'s estimate)',
    es: 'Los errores que los jugadores de tu nivel pueden aprender a evitar (estimación de Maia)',
    nl: 'De fouten die spelers op jouw niveau kunnen leren vermijden (schatting van Maia)',
  },
  'ga.add': {
    en: 'Add {n}',
    es: 'Añadir {n}',
    nl: '{n} toevoegen',
  },
  'ga.choose': {
    en: 'Choose…',
    es: 'Elegir…',
    nl: 'Kiezen…',
  },
  'gv.newFromLichess': {
    en: '{n} new {n|game|games} from Lichess. Analysing…',
    es: '{n} {n|partida nueva|partidas nuevas} de Lichess. Analizando…',
    nl: '{n} {n|nieuwe partij|nieuwe partijen} van Lichess. Analyseren…',
  },
  'gv.noNew': {
    en: 'No new games on Lichess.',
    es: 'No hay partidas nuevas en Lichess.',
    nl: 'Geen nieuwe partijen op Lichess.',
  },
  'gv.library': {
    en: 'Game library',
    es: 'Biblioteca de partidas',
    nl: 'Partijenbibliotheek',
  },
  'gv.fetchTitle': {
    en: 'New games of {name} since the last fetch',
    es: 'Partidas nuevas de {name} desde la última descarga',
    nl: 'Nieuwe partijen van {name} sinds de laatste keer ophalen',
  },
  'gv.fetching': {
    en: 'Fetching…',
    es: 'Descargando…',
    nl: 'Ophalen…',
  },
  'gv.fetchNew': {
    en: 'Fetch new',
    es: 'Descargar nuevas',
    nl: 'Nieuwe ophalen',
  },
  'gv.addGames': {
    en: 'Add games',
    es: 'Añadir partidas',
    nl: 'Partijen toevoegen',
  },
  'gv.stats': {
    en: 'Your game statistics',
    es: 'Estadísticas de tus partidas',
    nl: 'Statistieken van je partijen',
  },
  'gv.kImported': {
    en: 'IMPORTED GAMES',
    es: 'PARTIDAS IMPORTADAS',
    nl: 'GEÏMPORTEERDE PARTIJEN',
  },
  'gv.kAnalysed': {
    en: 'ANALYSED',
    us: 'ANALYZED',
    es: 'ANALIZADAS',
    nl: 'GEANALYSEERD',
  },
  'gv.kReady': {
    en: 'READY TO ANALYSE',
    us: 'READY TO ANALYZE',
    es: 'POR ANALIZAR',
    nl: 'KLAAR VOOR ANALYSE',
  },
  'gv.kMoments': {
    en: 'TRAINABLE MOMENTS',
    es: 'MOMENTOS ENTRENABLES',
    nl: 'TRAINBARE MOMENTEN',
  },
  'gv.tabGames': {
    en: 'Games',
    es: 'Partidas',
    nl: 'Partijen',
  },
  'gv.tabInsights': {
    en: 'Insights',
    es: 'Conclusiones',
    nl: 'Inzichten',
  },
  'gv.empty1': {
    en: 'Bring in the games you played, from Lichess or a PGN file. Each game is analysed on this device: where it went wrong (opening, middlegame, endgame), blunders and missed chances, and which mistakes are worth learning at your level.',
    us: 'Bring in the games you played, from Lichess or a PGN file. Each game is analyzed on this device: where it went wrong (opening, middlegame, endgame), blunders and missed chances, and which mistakes are worth learning at your level.',
    es: 'Trae las partidas que jugaste, desde Lichess o un archivo PGN. Cada partida se analiza en este dispositivo: dónde se torció (apertura, medio juego, final), errores graves y oportunidades perdidas, y qué errores vale la pena aprender a tu nivel.',
    nl: 'Haal de partijen binnen die je speelde, van Lichess of uit een PGN-bestand. Elke partij wordt op dit apparaat geanalyseerd: waar het misging (opening, middenspel, eindspel), blunders en gemiste kansen, en welke fouten het waard zijn om op jouw niveau te leren.',
  },
  'gv.empty2': {
    en: 'The mistakes you choose become cards in Train → My mistakes: “you played this, what is better?”',
    es: 'Los errores que elijas se convierten en tarjetas en Entrenar → Mis errores: «jugaste esto, ¿qué es mejor?»',
    nl: 'De fouten die je kiest worden kaarten in Trainen → Mijn fouten: ‘je speelde dit, wat is beter?’',
  },
  'gv.addFirst': {
    en: 'Add your first games',
    es: 'Añade tus primeras partidas',
    nl: 'Voeg je eerste partijen toe',
  },
  'gv.allN': {
    en: 'All ({n})',
    es: 'Todas ({n})',
    nl: 'Alle ({n})',
  },
  'gv.more': {
    en: 'Show more ({n})',
    es: 'Mostrar más ({n})',
    nl: 'Meer tonen ({n})',
  },
  'gv.reasonFetched': {
    en: 'fetched before the app kept them',
    es: 'descargadas antes de que la app los guardara',
    nl: 'opgehaald voordat de app ze bewaarde',
  },
  'gv.reasonFile1': {
    en: 'it came from a PGN file without them',
    es: 'vino de un archivo PGN sin ellos',
    nl: 'ze kwam uit een PGN-bestand zonder tijden',
  },
  'gv.reasonFileN': {
    en: 'they came from a PGN file without them',
    es: 'vinieron de un archivo PGN sin ellos',
    nl: 'ze kwamen uit een PGN-bestand zonder tijden',
  },
  'gv.reasonBoth': {
    en: 'fetched before the app kept them, or from a PGN file without them',
    es: 'descargadas antes de que la app los guardara, o de un archivo PGN sin ellos',
    nl: 'opgehaald voordat de app ze bewaarde, of uit een PGN-bestand zonder tijden',
  },
  'gv.clocksAdded': {
    en: 'Clock times added to {n} {n|game|games}',
    es: 'Tiempos de reloj añadidos a {n} {n|partida|partidas}',
    nl: 'Kloktijden toegevoegd aan {n} {n|partij|partijen}',
  },
  'gv.noClocks': {
    en: 'Lichess has no clock times for these games.',
    es: 'Lichess no tiene tiempos de reloj para estas partidas.',
    nl: 'Lichess heeft geen kloktijden voor deze partijen.',
  },
  'gv.clockNotice': {
    en: '{n} Lichess {n|game has|games have} no clock times yet ({reason}). Lichess still has them: fetching {n|the game|the games} adds the times; the analysis stays as it is.',
    es: '{n} {n|partida|partidas} de Lichess aún no {n|tiene|tienen} tiempos de reloj ({reason}). Lichess todavía los tiene: descargar {n|la partida|las partidas} añade los tiempos; el análisis se queda como está.',
    nl: '{n} Lichess-{n|partij heeft|partijen hebben} nog geen kloktijden ({reason}). Lichess heeft ze nog: {n|de partij|de partijen} ophalen voegt de tijden toe; de analyse blijft zoals ze is.',
  },
  'gv.fetchingN': {
    en: 'Fetching… {n}',
    es: 'Descargando… {n}',
    nl: 'Ophalen… {n}',
  },
  'gv.addClocks': {
    en: 'Add clock times',
    es: 'Añadir tiempos de reloj',
    nl: 'Kloktijden toevoegen',
  },
  'gv.paused': {
    en: 'Analysis paused · {n} {n|game|games} to go.',
    es: 'Análisis en pausa · {n} {n|partida|partidas} por analizar.',
    nl: 'Analyse gepauzeerd · nog {n} {n|partij|partijen}.',
  },
  'gv.held': {
    en: 'Analysis waits while you play · {n} {n|game|games} to go.',
    es: 'El análisis espera mientras juegas · {n} {n|partida|partidas} por analizar.',
    nl: 'De analyse wacht terwijl je speelt · nog {n} {n|partij|partijen}.',
  },
  'gv.analysing': {
    en: 'Analysing {game} · {pct}% · {n} {n|game|games} to go',
    us: 'Analyzing {game} · {pct}% · {n} {n|game|games} to go',
    es: 'Analizando {game} · {pct}% · {n} {n|partida|partidas} por analizar',
    nl: '{game} analyseren · {pct}% · nog {n} {n|partij|partijen}',
  },
  'gv.waiting': {
    en: '{n} {n|game|games} waiting for analysis.',
    es: '{n} {n|partida espera|partidas esperan} el análisis.',
    nl: '{n} {n|partij wacht|partijen wachten} op analyse.',
  },
  'gv.resume': {
    en: 'Resume',
    es: 'Reanudar',
    nl: 'Hervatten',
  },
  'gv.pause': {
    en: 'Pause',
    es: 'Pausar',
    nl: 'Pauzeren',
  },
  'gv.runsHelp': {
    en: 'It runs while the app is open: you can use the rest of the app and other tabs meanwhile. If you close the app, or a phone locks its screen or switches apps, it pauses and carries on the next time you open the app. Finished games are kept; at most the game in progress starts again.',
    es: 'Funciona mientras la app está abierta: mientras tanto puedes usar el resto de la app y otras pestañas. Si cierras la app, o un teléfono bloquea la pantalla o cambia de app, se pausa y continúa la próxima vez que abras la app. Las partidas terminadas se conservan; como mucho vuelve a empezar la partida en curso.',
    nl: 'Het loopt zolang de app open is: je kunt intussen de rest van de app en andere tabbladen gebruiken. Als je de app sluit, of een telefoon het scherm vergrendelt of van app wisselt, pauzeert het en gaat het verder als je de app weer opent. Afgeronde partijen blijven bewaard; hooguit begint de partij die bezig was opnieuw.',
  },
  'gv.awake': {
    en: 'Keep the screen on until it is done',
    es: 'Mantener la pantalla encendida hasta que termine',
    nl: 'Het scherm aan houden tot het klaar is',
  },
  'gv.pillHeld': {
    en: 'Game analysis waits while you play ({n} to go)',
    es: 'El análisis de partidas espera mientras juegas (faltan {n})',
    nl: 'De analyse van partijen wacht terwijl je speelt (nog {n})',
  },
  'gv.pillRun': {
    en: 'Analysing your games: {n} to go',
    us: 'Analyzing your games: {n} to go',
    es: 'Analizando tus partidas: faltan {n}',
    nl: 'Je partijen worden geanalyseerd: nog {n}',
  },
  'gv.badgeW': {
    en: 'W',
    es: 'G',
    nl: 'W',
  },
  'gv.badgeL': {
    en: 'L',
    es: 'P',
    nl: 'V',
  },
  'gv.win': {
    en: 'win',
    es: 'victoria',
    nl: 'winst',
  },
  'gv.loss': {
    en: 'loss',
    es: 'derrota',
    nl: 'verlies',
  },
  'gv.draw': {
    en: 'draw',
    es: 'tablas',
    nl: 'remise',
  },
  'gv.unfinished': {
    en: 'unfinished',
    es: 'sin terminar',
    nl: 'onvoltooid',
  },
  'gv.rated': {
    en: ' · rated ',
    es: ' · con rating ',
    nl: ' · met rating ',
  },
  'gv.moves': {
    en: ' · {n} {n|move|moves}',
    es: ' · {n} {n|jugada|jugadas}',
    nl: ' · {n} {n|zet|zetten}',
  },
  'gv.accuracy': {
    en: 'Your accuracy (Lichess\' method)',
    es: 'Tu precisión (método de Lichess)',
    nl: 'Je nauwkeurigheid (methode van Lichess)',
  },
  'gv.analysingShort': {
    en: 'analysing…',
    us: 'analyzing…',
    es: 'analizando…',
    nl: 'analyseren…',
  },
  'gv.waitingShort': {
    en: 'waiting',
    es: 'en espera',
    nl: 'wacht',
  },
  'gv.findIt': {
    en: ' · {n}% find it',
    es: ' · {n}% la encuentra',
    nl: ' · {n}% vindt hem',
  },
  'gv.chooseTitle': {
    en: 'Choose mistakes to train',
    es: 'Elige errores para entrenar',
    nl: 'Kies fouten om te trainen',
  },
  'gv.chooseHelp': {
    en: 'Ticked: mistakes players at your level can learn to avoid (Maia’s estimate). Moves only an engine finds are left unticked; tick them if you want them anyway.',
    es: 'Marcados: errores que los jugadores de tu nivel pueden aprender a evitar (estimación de Maia). Las jugadas que solo encuentra un motor quedan sin marcar; márcalas si las quieres de todos modos.',
    nl: 'Aangevinkt: fouten die spelers op jouw niveau kunnen leren vermijden (schatting van Maia). Zetten die alleen een engine vindt blijven uitgevinkt; vink ze aan als je ze toch wilt.',
  },
  'gv.laterTitle': {
    en: 'Close and decide later',
    es: 'Cerrar y decidir más tarde',
    nl: 'Sluiten en later beslissen',
  },
  'gv.addCards': {
    en: 'Add {n} {n|card|cards}',
    es: 'Añadir {n} {n|tarjeta|tarjetas}',
    nl: '{n} {n|kaart|kaarten} toevoegen',
  },
  'gv.addNone': {
    en: 'Add none',
    es: 'No añadir ninguna',
    nl: 'Geen toevoegen',
  },
  'gv.unticked': {
    en: 'Unticked mistakes are set aside and not suggested again. You can still add them from the game’s review.',
    es: 'Los errores sin marcar se apartan y no se vuelven a sugerir. Aún puedes añadirlos desde el análisis de la partida.',
    nl: 'Uitgevinkte fouten worden opzijgezet en niet opnieuw voorgesteld. Je kunt ze nog toevoegen vanuit de analyse van de partij.',
  },
  'phase.opening': {
    en: 'Opening',
    es: 'Apertura',
    nl: 'Opening',
  },
  'phase.middlegame': {
    en: 'Middlegame',
    es: 'Medio juego',
    nl: 'Middenspel',
  },
  'phase.endgame': {
    en: 'Endgame',
    es: 'Final',
    nl: 'Eindspel',
  },
  'gr.removed': {
    en: 'Removed from My mistakes',
    es: 'Eliminada de Mis errores',
    nl: 'Verwijderd uit Mijn fouten',
  },
  'gr.added': {
    en: 'Added to Train → My mistakes',
    es: 'Añadida a Entrenar → Mis errores',
    nl: 'Toegevoegd aan Trainen → Mijn fouten',
  },
  'gr.before': {
    en: '{game}, before {move}',
    es: '{game}, antes de {move}',
    nl: '{game}, voor {move}',
  },
  'gr.after': {
    en: '{game}, after {move}',
    es: '{game}, después de {move}',
    nl: '{game}, na {move}',
  },
  'gr.deleted': {
    en: 'Game deleted',
    es: 'Partida eliminada',
    nl: 'Partij verwijderd',
  },
  'gr.took': {
    en: 'You took {spent} for this move, with {left} left on your clock.',
    es: 'Tardaste {spent} en esta jugada, con {left} restantes en tu reloj.',
    nl: 'Je nam {spent} voor deze zet, met nog {left} op je klok.',
  },
  'gr.prevMoment': {
    en: 'Previous moment',
    es: 'Momento anterior',
    nl: 'Vorig moment',
  },
  'gr.nextMoment': {
    en: 'Next moment',
    es: 'Momento siguiente',
    nl: 'Volgend moment',
  },
  'gr.bestIs': {
    en: 'With the best move the position is {eval}.',
    es: 'Con la mejor jugada la posición es {eval}.',
    nl: 'Met de beste zet is de stelling {eval}.',
  },
  'gr.allGames': {
    en: 'All games',
    es: 'Todas las partidas',
    nl: 'Alle partijen',
  },
  'gr.onLichess': {
    en: 'On Lichess',
    es: 'En Lichess',
    nl: 'Op Lichess',
  },
  'gr.onChesscom': {
    en: 'On Chess.com',
    es: 'En Chess.com',
    nl: 'Op Chess.com',
  },
  'gr.original': {
    en: 'Original',
    es: 'Original',
    nl: 'Origineel',
  },
  'gr.deleteTitle': {
    en: 'Delete this game',
    es: 'Eliminar esta partida',
    nl: 'Deze partij verwijderen',
  },
  'gr.youPlayed': {
    en: ' · you played {side}',
    es: ' · jugaste con {side}',
    nl: ' · je speelde met {side}',
  },
  'gr.rated': {
    en: 'Rated · {cat} rating',
    es: 'Con rating · rating de {cat}',
    nl: 'Met rating · rating {cat}',
  },
  'gr.startTitle': {
    en: 'Start (Home)',
    es: 'Inicio (Inicio)',
    nl: 'Begin (Home)',
  },
  'gr.backTitle': {
    en: 'Back (←)',
    es: 'Atrás (←)',
    nl: 'Terug (←)',
  },
  'gr.start': {
    en: 'Start',
    es: 'Inicio',
    nl: 'Begin',
  },
  'gr.fwdTitle': {
    en: 'Forward (→)',
    es: 'Adelante (→)',
    nl: 'Vooruit (→)',
  },
  'gr.endTitle': {
    en: 'End (End)',
    es: 'Final (Fin)',
    nl: 'Einde (End)',
  },
  'gr.flip': {
    en: 'Flip board',
    es: 'Girar el tablero',
    nl: 'Bord draaien',
  },
  'gr.graph': {
    en: 'Evaluation graph',
    es: 'Gráfico de evaluación',
    nl: 'Evaluatiegrafiek',
  },
  'gr.analysing': {
    en: 'Analysing this game… {n}%',
    us: 'Analyzing this game… {n}%',
    es: 'Analizando esta partida… {n}%',
    nl: 'Deze partij wordt geanalyseerd… {n}%',
  },
  'gr.paused': {
    en: 'Analysis is paused.',
    es: 'El análisis está en pausa.',
    nl: 'De analyse is gepauzeerd.',
  },
  'gr.held': {
    en: 'Analysis waits while you play.',
    es: 'El análisis espera mientras juegas.',
    nl: 'De analyse wacht terwijl je speelt.',
  },
  'gr.waiting': {
    en: 'Waiting for analysis ({n} in the queue).',
    es: 'Esperando el análisis ({n} en la cola).',
    nl: 'Wacht op analyse ({n} in de wachtrij).',
  },
  'gr.meanwhile': {
    en: 'You can step through the moves meanwhile.',
    es: 'Mientras tanto puedes recorrer las jugadas.',
    nl: 'Je kunt intussen door de zetten stappen.',
  },
  'gr.of': {
    en: '{i} of {n}',
    es: '{i} de {n}',
    nl: '{i} van {n}',
  },
  'gr.findQ': {
    en: 'You played {move} here. There was a better move: can you find it?',
    es: 'Aquí jugaste {move}. Había una jugada mejor: ¿puedes encontrarla?',
    nl: 'Je speelde hier {move}. Er was een betere zet: kun je hem vinden?',
  },
  'gr.findBtn': {
    en: 'Find a better move',
    es: 'Busca una jugada mejor',
    nl: 'Zoek een betere zet',
  },
  'gr.showAnswer': {
    en: 'Show the answer',
    es: 'Mostrar la respuesta',
    nl: 'Het antwoord tonen',
  },
  'gr.boardKey': {
    en: 'Board: {arrow} what you played, {violet} the engine’s move.',
    es: 'Tablero: {arrow} lo que jugaste, {violet} la jugada del motor.',
    nl: 'Bord: {arrow} wat je speelde, {violet} de zet van de engine.',
  },
  'gr.arrow': {
    en: 'white/black arrow',
    es: 'flecha blanca/negra',
    nl: 'witte/zwarte pijl',
  },
  'gr.violet': {
    en: 'violet',
    es: 'violeta',
    nl: 'paars',
  },
  'gr.tryIt': {
    en: 'Try it yourself',
    es: 'Pruébalo tú',
    nl: 'Probeer het zelf',
  },
  'gr.inMistakes': {
    en: 'In My mistakes',
    es: 'En Mis errores',
    nl: 'In Mijn fouten',
  },
  'gr.trainThis': {
    en: 'Train this',
    es: 'Entrenar esto',
    nl: 'Dit trainen',
  },
  'gr.playBetterTitle': {
    en: 'Play on from the better move against Maia',
    es: 'Sigue jugando desde la mejor jugada contra Maia',
    nl: 'Speel verder vanaf de betere zet tegen Maia',
  },
  'gr.playBetter': {
    en: 'Play {move} vs Maia',
    es: 'Jugar {move} contra Maia',
    nl: '{move} spelen tegen Maia',
  },
  'gr.playHereTitle': {
    en: 'Play this position again against Maia',
    es: 'Juega esta posición otra vez contra Maia',
    nl: 'Speel deze stelling opnieuw tegen Maia',
  },
  'gr.playHere': {
    en: 'Play from here',
    es: 'Jugar desde aquí',
    nl: 'Vanaf hier spelen',
  },
  'gr.openBuild': {
    en: 'Open in Build',
    es: 'Abrir en Construir',
    nl: 'Openen in Bouwen',
  },
  'gr.accuracy': {
    en: 'Accuracy',
    es: 'Precisión',
    nl: 'Nauwkeurigheid',
  },
  'gr.accSummary': {
    en: 'you {mine} · {name} {theirs}',
    es: 'tú {mine} · {name} {theirs}',
    nl: 'jij {mine} · {name} {theirs}',
  },
  'gr.you': {
    en: 'You',
    es: 'Tú',
    nl: 'Jij',
  },
  'gr.whole': {
    en: 'Whole game',
    es: 'Partida completa',
    nl: 'Hele partij',
  },
  'gr.inacc': {
    en: 'Inaccuracies ?!',
    es: 'Imprecisiones ?!',
    nl: 'Onnauwkeurigheden ?!',
  },
  'gr.mist': {
    en: 'Mistakes ?',
    es: 'Errores ?',
    nl: 'Fouten ?',
  },
  'gr.blund': {
    en: 'Blunders ??',
    es: 'Errores graves ??',
    nl: 'Blunders ??',
  },
  'gr.missTitle': {
    en: 'A mistake right after the opponent’s mistake: the chance was there and went by',
    es: 'Un error justo después del error del rival: la oportunidad estaba ahí y se perdió',
    nl: 'Een fout direct na de fout van de tegenstander: de kans was er en ging voorbij',
  },
  'gr.misses': {
    en: 'Misses ✕',
    es: 'Oportunidades perdidas ✕',
    nl: 'Gemiste kansen ✕',
  },
  'gr.method': {
    en: 'Lichess’ method: how much of your winning chances each move kept, weighted towards sharp positions. {by}{maia}.',
    us: 'Lichess’ method: how much of your winning chances each move kept, weighted toward sharp positions. {by}{maia}.',
    es: 'Método de Lichess: cuánto de tus posibilidades de ganar conservó cada jugada, con más peso en las posiciones agudas. {by}{maia}.',
    nl: 'Methode van Lichess: hoeveel van je winstkansen elke zet behield, zwaarder gewogen in scherpe stellingen. {by}{maia}.',
  },
  'gr.byLichess': {
    en: 'Analysed by Lichess, checked here',
    us: 'Analyzed by Lichess, checked here',
    es: 'Analizada por Lichess, comprobada aquí',
    nl: 'Geanalyseerd door Lichess, hier gecontroleerd',
  },
  'gr.byDevice': {
    en: 'Analysed on this device',
    us: 'Analyzed on this device',
    es: 'Analizada en este dispositivo',
    nl: 'Geanalyseerd op dit apparaat',
  },
  'gr.maia': {
    en: '; learnability by Maia at {n}',
    es: '; aprendibilidad según Maia a {n}',
    nl: '; leerbaarheid volgens Maia op {n}',
  },
  'oc.rep': {
    en: 'Repertoire:',
    es: 'Repertorio:',
    nl: 'Repertoire:',
  },
  'oc.repNamed': {
    en: 'Repertoire ({name}):',
    es: 'Repertorio ({name}):',
    nl: 'Repertoire ({name}):',
  },
  'oc.notStarted': {
    en: 'this game did not start in this preparation.',
    es: 'esta partida no empezó en esta preparación.',
    nl: 'deze partij begon niet in deze voorbereiding.',
  },
  'oc.noRep': {
    en: 'no repertoire with {side} in play.',
    es: 'no hay repertorio con {side} en juego.',
    nl: 'geen repertoire met {side} in gebruik.',
  },
  'oc.youLeft': {
    en: 'You left your repertoire with <b>{move}</b>; it plays {moves}.',
    es: 'Saliste de tu repertorio con <b>{move}</b>; este juega {moves}.',
    nl: 'Je verliet je repertoire met <b>{move}</b>; het speelt {moves}.',
  },
  'oc.forgotten': {
    en: 'Marked as forgotten: {moves} came back in your training.',
    es: 'Marcado como olvidado: {moves} volvió a tu entrenamiento.',
    nl: 'Gemarkeerd als vergeten: {moves} kwam terug in je training.',
  },
  'oc.onPurpose': {
    en: 'Marked as played on purpose.',
    es: 'Marcado como jugado a propósito.',
    nl: 'Gemarkeerd als bewust gespeeld.',
  },
  'oc.change': {
    en: 'Change',
    es: 'Cambiar',
    nl: 'Wijzigen',
  },
  'oc.forgetQ': {
    en: 'Did you forget it, or play another move on purpose?',
    es: '¿Lo olvidaste o jugaste otra jugada a propósito?',
    nl: 'Was je het vergeten, of speelde je bewust een andere zet?',
  },
  'oc.oppLeft': {
    en: 'Your opponent left your preparation with <b>{move}</b>: you have no answer prepared to it.',
    es: 'Tu rival salió de tu preparación con <b>{move}</b>: no tienes respuesta preparada.',
    nl: 'Je tegenstander verliet je voorbereiding met <b>{move}</b>: je hebt er geen antwoord op voorbereid.',
  },
  'oc.prepare': {
    en: 'Prepare an answer',
    es: 'Preparar una respuesta',
    nl: 'Een antwoord voorbereiden',
  },
  'oc.whole': {
    en: 'The whole game stayed in your repertoire.',
    es: 'Toda la partida se quedó en tu repertorio.',
    nl: 'De hele partij bleef in je repertoire.',
  },
  'oc.followed': {
    en: 'You followed your repertoire up to {move}, where it ends.',
    es: 'Seguiste tu repertorio hasta {move}, donde termina.',
    nl: 'Je volgde je repertoire tot {move}, waar het eindigt.',
  },
  'oc.extend': {
    en: 'Extend in Build',
    es: 'Ampliar en Construir',
    nl: 'Uitbreiden in Bouwen',
  },
  'gr.preferred': {
    en: 'The engine preferred {move}.',
    es: 'El motor prefería {move}.',
    nl: 'De engine had liever {move}.',
  },
  'gr.reviewMistake': {
    en: 'Review this mistake',
    es: 'Revisar este error',
    nl: 'Deze fout bekijken',
  },
  'gr.nextMistake': {
    en: 'Next of your mistakes:',
    es: 'Tu siguiente error:',
    nl: 'Je volgende fout:',
  },
  'gr.playHereVs': {
    en: 'Play from here vs Maia',
    es: 'Jugar desde aquí contra Maia',
    nl: 'Vanaf hier spelen tegen Maia',
  },
  'gr.tryFind': {
    en: 'You played {move}. Find a better move.',
    es: 'Jugaste {move}. Busca una jugada mejor.',
    nl: 'Je speelde {move}. Zoek een betere zet.',
  },
  'gr.thatPlayed': {
    en: 'That is what you played. Look for something better.',
    es: 'Eso es lo que jugaste. Busca algo mejor.',
    nl: 'Dat is wat je speelde. Zoek iets beters.',
  },
  'gr.notGood': {
    en: '{move} is not good enough. Try again.',
    es: '{move} no es suficientemente buena. Inténtalo otra vez.',
    nl: '{move} is niet goed genoeg. Probeer opnieuw.',
  },
  'gr.best': {
    en: 'That is the best move.',
    es: 'Esa es la mejor jugada.',
    nl: 'Dat is de beste zet.',
  },
  'gr.hint': {
    en: 'Hint:',
    es: 'Pista:',
    nl: 'Hint:',
  },
  'gr.circled': {
    en: 'the piece to move is circled.',
    es: 'la pieza que se mueve está marcada con un círculo.',
    nl: 'het stuk dat moet zetten is omcirkeld.',
  },
  'gr.engineLine': {
    en: 'Engine line: ',
    es: 'Línea del motor: ',
    nl: 'Lijn van de engine: ',
  },
  'gr.threatened': {
    en: 'The opponent threatened {move}.',
    es: 'El rival amenazaba {move}.',
    nl: 'De tegenstander dreigde {move}.',
  },
  'gr.hintTitle': {
    en: 'First the piece to move, then the idea',
    es: 'Primero la pieza que se mueve, luego la idea',
    nl: 'Eerst het stuk dat moet zetten, dan het idee',
  },
  'gr.anotherHint': {
    en: 'Another hint',
    es: 'Otra pista',
    nl: 'Nog een hint',
  },
  'gr.hintBtn': {
    en: 'Hint',
    es: 'Pista',
    nl: 'Hint',
  },
  'gr.showMove': {
    en: 'Show the move',
    es: 'Mostrar la jugada',
    nl: 'De zet tonen',
  },
  'gr.playOut': {
    en: 'Play it out vs Maia',
    es: 'Jugarla contra Maia',
    nl: 'Uitspelen tegen Maia',
  },
  'gr.again': {
    en: 'Again',
    es: 'Otra vez',
    nl: 'Nog eens',
  },
  'gr.done': {
    en: 'Done',
    es: 'Hecho',
    nl: 'Klaar',
  },
  'skip.variant': {
    en: 'other chess variants',
    es: 'otras variantes de ajedrez',
    nl: 'andere schaakvarianten',
  },
  'skip.position': {
    en: 'not from the starting position',
    es: 'no desde la posición inicial',
    nl: 'niet vanaf de beginstelling',
  },
  'skip.illegal': {
    en: 'an illegal move',
    es: 'una jugada ilegal',
    nl: 'een onreglementaire zet',
  },
  'skip.noMoves': {
    en: 'no moves',
    es: 'sin jugadas',
    nl: 'geen zetten',
  },
  'skip.short': {
    en: 'fewer than two moves',
    es: 'menos de dos jugadas',
    nl: 'minder dan twee zetten',
  },
  'skip.aborted': {
    en: 'aborted or unfinished',
    es: 'anuladas o sin terminar',
    nl: 'afgebroken of onvoltooid',
  },
  'term.Normal': {
    en: 'Normal',
    es: 'Normal',
    nl: 'Normaal',
  },
  'term.Checkmate': {
    en: 'Checkmate',
    es: 'Jaque mate',
    nl: 'Schaakmat',
  },
  'term.Resignation': {
    en: 'Resignation',
    es: 'Abandono',
    nl: 'Opgave',
  },
  'term.Stalemate': {
    en: 'Stalemate',
    es: 'Ahogado',
    nl: 'Pat',
  },
  'term.Left the game': {
    en: 'Left the game',
    es: 'Abandonó la partida',
    nl: 'Verliet de partij',
  },
  'term.Draw': {
    en: 'Draw',
    es: 'Tablas',
    nl: 'Remise',
  },
  'term.Time forfeit': {
    en: 'Time forfeit',
    es: 'Pérdida por tiempo',
    nl: 'Tijdsoverschrijding',
  },
  'term.Cheat detected': {
    en: 'Cheat detected',
    es: 'Trampa detectada',
    nl: 'Valsspelen ontdekt',
  },
  'term.Variant ending': {
    en: 'Variant ending',
    es: 'Final de variante',
    nl: 'Einde van variant',
  },
  'term.Unknown': {
    en: 'Unknown',
    es: 'Desconocido',
    nl: 'Onbekend',
  },
  'term.Abandoned': {
    en: 'Abandoned',
    es: 'Abandonada',
    nl: 'Verlaten',
  },
  'term.Unfinished': {
    en: 'Unfinished',
    es: 'Sin terminar',
    nl: 'Onvoltooid',
  },
  'term.Insufficient material': {
    en: 'Insufficient material',
    es: 'Material insuficiente',
    nl: 'Onvoldoende materiaal',
  },
  'term.Threefold repetition': {
    en: 'Threefold repetition',
    es: 'Triple repetición',
    nl: 'Drievoudige herhaling',
  },
  'term.Rules infraction': {
    en: 'Rules infraction',
    es: 'Infracción de las reglas',
    nl: 'Overtreding van de regels',
  },
  'lg.noPlayer': {
    en: 'Lichess has no player called “{user}”.',
    es: 'Lichess no tiene ningún jugador llamado «{user}».',
    nl: 'Lichess heeft geen speler met de naam ‘{user}’.',
  },
  'lg.unreachable': {
    en: 'Could not reach Lichess. Check your internet connection.',
    es: 'No se pudo conectar con Lichess. Comprueba tu conexión a internet.',
    nl: 'Lichess is niet bereikbaar. Controleer je internetverbinding.',
  },
  'lg.slow': {
    en: 'Lichess asks to slow down. Try again in a minute.',
    es: 'Lichess pide ir más despacio. Inténtalo de nuevo en un minuto.',
    nl: 'Lichess vraagt om het rustiger aan te doen. Probeer het over een minuut opnieuw.',
  },
  'lg.status': {
    en: 'Lichess responded {status}.',
    es: 'Lichess respondió {status}.',
    nl: 'Lichess antwoordde {status}.',
  },
  'lg.stockfish': {
    en: 'Stockfish level {n}',
    es: 'Stockfish nivel {n}',
    nl: 'Stockfish niveau {n}',
  },
  'lg.anonymous': {
    en: 'Anonymous',
    es: 'Anónimo',
    nl: 'Anoniem',
  },
  'ig.week': {
    en: 'Last week',
    es: 'Última semana',
    nl: 'Afgelopen week',
  },
  'ig.month': {
    en: 'Last month',
    es: 'Último mes',
    nl: 'Afgelopen maand',
  },
  'ig.year': {
    en: 'Last year',
    es: 'Último año',
    nl: 'Afgelopen jaar',
  },
  'ig.all': {
    en: 'All',
    es: 'Todas',
    nl: 'Alles',
  },
  'ig.aboutMinute': {
    en: 'about a minute',
    es: 'alrededor de un minuto',
    nl: 'ongeveer een minuut',
  },
  'ig.aboutMinutes': {
    en: 'about {n} minutes',
    es: 'alrededor de {n} minutos',
    nl: 'ongeveer {n} minuten',
  },
  'ig.aboutHours': {
    en: 'about {n} hours',
    es: 'alrededor de {n} horas',
    nl: 'ongeveer {n} uur',
  },
  'ig.title': {
    en: 'Add your games',
    es: 'Añade tus partidas',
    nl: 'Je partijen toevoegen',
  },
  'ig.fromLichess': {
    en: 'From Lichess',
    es: 'Desde Lichess',
    nl: 'Van Lichess',
  },
  'ig.pgnFile': {
    en: 'PGN file',
    es: 'Archivo PGN',
    nl: 'PGN-bestand',
  },
  'ig.newGames': {
    en: 'new {n|game|games}',
    es: '{n|partida nueva|partidas nuevas}',
    nl: '{n|nieuwe partij|nieuwe partijen}',
  },
  'ig.alreadyHere': {
    en: 'already here',
    es: 'ya estaban aquí',
    nl: 'al aanwezig',
  },
  'ig.gotClocks': {
    en: '{n} {n|game|games} already here got their clock times.',
    es: '{n} {n|partida que ya estaba|partidas que ya estaban} aquí {n|recibió|recibieron} sus tiempos de reloj.',
    nl: '{n} {n|partij die er al was, kreeg haar|partijen die er al waren, kregen hun} kloktijden.',
  },
  'ig.oneByOne': {
    en: 'They are analysed one by one while the app is open ({time} on this device). You can keep using the app meanwhile.',
    us: 'They are analyzed one by one while the app is open ({time} on this device). You can keep using the app meanwhile.',
    es: 'Se analizan una por una mientras la app está abierta ({time} en este dispositivo). Mientras tanto puedes seguir usando la app.',
    nl: 'Ze worden een voor een geanalyseerd zolang de app open is ({time} op dit apparaat). Je kunt de app intussen gewoon gebruiken.',
  },
  'ig.noneFound': {
    en: 'No games found for these choices.',
    es: 'No se encontraron partidas con estas opciones.',
    nl: 'Geen partijen gevonden met deze keuzes.',
  },
  'ig.skipped': {
    en: '{n} {n|game|games} ({reason})',
    es: '{n} {n|partida|partidas} ({reason})',
    nl: '{n} {n|partij|partijen} ({reason})',
  },
  'ig.leftOut': {
    en: 'Left out: {list}.',
    es: 'Excluidas: {list}.',
    nl: 'Weggelaten: {list}.',
  },
  'ig.alsoLeftOut': {
    en: 'Also left out: {list}.',
    es: 'También excluidas: {list}.',
    nl: 'Ook weggelaten: {list}.',
  },
  'ig.fetchMore': {
    en: 'Fetch more',
    es: 'Descargar más',
    nl: 'Meer ophalen',
  },
  'ig.username': {
    en: 'Your Lichess username',
    es: 'Tu nombre de usuario de Lichess',
    nl: 'Je gebruikersnaam op Lichess',
  },
  'ig.eg': {
    en: 'e.g. DrNykterstein',
    es: 'p. ej. DrNykterstein',
    nl: 'bijv. DrNykterstein',
  },
  'ig.period': {
    en: 'Period',
    es: 'Periodo',
    nl: 'Periode',
  },
  'ig.tcs': {
    en: 'Time controls',
    es: 'Ritmos de juego',
    nl: 'Tijdsindelingen',
  },
  'ig.daily': {
    en: 'Correspondence (daily)',
    es: 'Correspondencia (por días)',
    nl: 'Correspondentie (per dag)',
  },
  'ig.ratedOnly': {
    en: 'Rated games only',
    es: 'Solo partidas con rating',
    nl: 'Alleen partijen met rating',
  },
  'ig.atMost': {
    en: 'At most',
    es: 'Como máximo',
    nl: 'Hooguit',
  },
  'ig.nGames': {
    en: '{n} games',
    es: '{n} partidas',
    nl: '{n} partijen',
  },
  'ig.allGames': {
    en: 'all games',
    es: 'todas las partidas',
    nl: 'alle partijen',
  },
  'ig.help': {
    en: 'Newest first. Games Lichess has already analysed come with its evaluations, so they are ready sooner. Your games are public on Lichess, so no login is needed.',
    us: 'Newest first. Games Lichess has already analyzed come with its evaluations, so they are ready sooner. Your games are public on Lichess, so no login is needed.',
    es: 'Primero las más recientes. Las partidas que Lichess ya analizó vienen con sus evaluaciones, así que están listas antes. Tus partidas son públicas en Lichess, así que no hace falta iniciar sesión.',
    nl: 'Nieuwste eerst. Partijen die Lichess al analyseerde komen met de evaluaties, dus die zijn sneller klaar. Je partijen zijn openbaar op Lichess, dus inloggen is niet nodig.',
  },
  'ig.downloading': {
    en: 'Downloading… {sofar} (keep this window open; it takes a few seconds)',
    es: 'Descargando… {sofar} (mantén esta ventana abierta; tarda unos segundos)',
    nl: 'Downloaden… {sofar} (houd dit venster open; het duurt een paar seconden)',
  },
  'ig.soFar': {
    en: '{n} {n|game|games} so far',
    es: '{n} {n|partida|partidas} hasta ahora',
    nl: '{n} {n|partij|partijen} tot nu toe',
  },
  'ig.stop': {
    en: 'Stop',
    es: 'Detener',
    nl: 'Stoppen',
  },
  'ig.fetch': {
    en: 'Fetch games',
    es: 'Descargar partidas',
    nl: 'Partijen ophalen',
  },
  'ig.unreadable': {
    en: 'Could not read that file',
    es: 'No se pudo leer ese archivo',
    nl: 'Dat bestand kon niet worden gelezen',
  },
  'ig.clocks': {
    en: ' Clock times added to {n} {n|game|games} you already had.',
    es: ' Tiempos de reloj añadidos a {n} {n|partida|partidas} que ya tenías.',
    nl: ' Kloktijden toegevoegd aan {n} {n|partij|partijen} die je al had.',
  },
  'ig.added': {
    en: 'Added {n} {n|game|games}{already}. Analysing them now…{clocks}',
    us: 'Added {n} {n|game|games}{already}. Analyzing them now…{clocks}',
    es: '{n} {n|partida añadida|partidas añadidas}{already}. Analizándolas ahora…{clocks}',
    nl: '{n} {n|partij|partijen} toegevoegd{already}. Ze worden nu geanalyseerd…{clocks}',
  },
  'ig.alreadyN': {
    en: ' ({n} already here)',
    es: ' ({n} ya estaban aquí)',
    nl: ' ({n} waren er al)',
  },
  'ig.allThere': {
    en: 'These games are already here.{clocks}',
    es: 'Estas partidas ya están aquí.{clocks}',
    nl: 'Deze partijen zijn er al.{clocks}',
  },
  'ig.pgnHelp': {
    en: 'A file with your games from any site (Chess.com: Archive → Download), or over-the-board games. Paste it or choose the file.',
    es: 'Un archivo con tus partidas de cualquier sitio (Chess.com: Archivo → Descargar), o partidas sobre el tablero. Pégalo o elige el archivo.',
    nl: 'Een bestand met je partijen van welke site ook (Chess.com: Archive → Download), of partijen aan het bord. Plak het of kies het bestand.',
  },
  'ig.remove': {
    en: 'Remove',
    es: 'Quitar',
    nl: 'Verwijderen',
  },
  'ig.paste': {
    en: 'Paste PGN here, or drop a file on this window…',
    es: 'Pega aquí el PGN o suelta un archivo en esta ventana…',
    nl: 'Plak hier de PGN, of sleep een bestand naar dit venster…',
  },
  'ig.choose': {
    en: 'Choose file…',
    es: 'Elegir archivo…',
    nl: 'Bestand kiezen…',
  },
  'ig.notPgn': {
    en: 'No games found in this text. Is it a PGN?',
    es: 'No se encontraron partidas en este texto. ¿Es un PGN?',
    nl: 'Geen partijen gevonden in deze tekst. Is het een PGN?',
  },
  'ig.whichMe': {
    en: 'Which player is you?',
    es: '¿Qué jugador eres tú?',
    nl: 'Welke speler ben jij?',
  },
  'ig.withYou': {
    en: '{n} {n|game|games} with you in it',
    es: '{n} {n|partida|partidas} contigo',
    nl: '{n} {n|partij|partijen} waarin jij speelt',
  },
  'ig.withoutYou': {
    en: '; {n} {n|game|games} without you are left out',
    es: '; se excluyen {n} {n|partida|partidas} sin ti',
    nl: '; {n} {n|partij|partijen} zonder jou {n|wordt|worden} weggelaten',
  },
  'ig.takes': {
    en: ' Analysing takes {time}.',
    us: ' Analyzing takes {time}.',
    es: ' El análisis tarda {time}.',
    nl: ' De analyse duurt {time}.',
  },
  'ig.addN': {
    en: 'Add {n} {n|game|games}',
    es: 'Añadir {n} {n|partida|partidas}',
    nl: '{n} {n|partij|partijen} toevoegen',
  },
  'ig.add': {
    en: 'Add',
    es: 'Añadir',
    nl: 'Toevoegen',
  },
  'eg.start': {
    en: 'Start · {eval}',
    es: 'Inicio · {eval}',
    nl: 'Begin · {eval}',
  },
  'eg.aria': {
    en: 'Evaluation through the game',
    es: 'Evaluación a lo largo de la partida',
    nl: 'Evaluatie door de partij heen',
  },
  'eg.bad': {
    en: 'Blunder or miss',
    es: 'Error grave u oportunidad perdida',
    nl: 'Blunder of gemiste kans',
  },
  'eg.mistake': {
    en: 'Mistake or slip',
    es: 'Error o imprecisión',
    nl: 'Fout of onnauwkeurigheid',
  },
  'eg.legend': {
    en: 'Light: White better · dark: Black better · click to jump',
    es: 'Claro: mejor las blancas · oscuro: mejor las negras · haz clic para saltar',
    nl: 'Licht: wit staat beter · donker: zwart staat beter · klik om te springen',
  },
  'rc.aria': {
    en: 'Rating after each game, from {a} to {b}',
    es: 'Rating tras cada partida, de {a} a {b}',
    nl: 'Rating na elke partij, van {a} tot {b}',
  },
  'rc.won': {
    en: 'Won',
    es: 'Ganada',
    nl: 'Gewonnen',
  },
  'rc.lost': {
    en: 'Lost',
    es: 'Perdida',
    nl: 'Verloren',
  },
  'rc.draw': {
    en: 'Draw',
    es: 'Tablas',
    nl: 'Remise',
  },
  'rc.game': {
    en: 'Game',
    es: 'Partida',
    nl: 'Partij',
  },
  'rc.vs': {
    en: '{res} vs Maia {elo} · {date}',
    es: '{res} contra Maia {elo} · {date}',
    nl: '{res} tegen Maia {elo} · {date}',
  },
  'rc.start': {
    en: 'Where everyone starts',
    es: 'Donde empieza todo el mundo',
    nl: 'Waar iedereen begint',
  },
  'rc.line': {
    en: 'rating after each game (click to open)',
    es: 'rating tras cada partida (haz clic para abrir)',
    nl: 'rating na elke partij (klik om te openen)',
  },
  'rc.band': {
    en: 'uncertainty (± RD): narrows as you play',
    es: 'incertidumbre (± RD): se estrecha a medida que juegas',
    nl: 'onzekerheid (± RD): wordt smaller naarmate je speelt',
  },
  'rs.check': {
    en: 'Check against',
    es: 'Comprobar con',
    nl: 'Controleren met',
  },
  'rs.allInPlay': {
    en: 'All in play ({n} {n|repertoire|repertoires})',
    es: 'Todos en juego ({n} {n|repertorio|repertorios})',
    nl: 'Alle in gebruik ({n} {n|repertoire|repertoires})',
  },
  'rs.study': {
    en: ', study',
    es: ', estudio',
    nl: ', studie',
  },
  'in.quarter': {
    en: '3 months',
    es: '3 meses',
    nl: '3 maanden',
  },
  'in.gradual': {
    en: 'No single big mistake',
    es: 'Ningún gran error concreto',
    nl: 'Geen enkele grote fout',
  },
  'in.both': {
    en: 'Both colours',
    us: 'Both colors',
    es: 'Ambos colores',
    nl: 'Beide kleuren',
  },
  'in.rep': {
    en: 'Repertoire',
    es: 'Repertorio',
    nl: 'Repertoire',
  },
  'in.noAnalysed': {
    en: 'No analysed games in this selection yet.',
    us: 'No analyzed games in this selection yet.',
    es: 'Todavía no hay partidas analizadas en esta selección.',
    nl: 'Nog geen geanalyseerde partijen in deze selectie.',
  },
  'in.noGames': {
    en: 'No games in this selection.',
    es: 'No hay partidas en esta selección.',
    nl: 'Geen partijen in deze selectie.',
  },
  'in.basedOn': {
    en: 'Based on {n} analysed {n|game|games}{rest}.',
    us: 'Based on {n} analyzed {n|game|games}{rest}.',
    es: 'Basado en {n} {n|partida analizada|partidas analizadas}{rest}.',
    nl: 'Gebaseerd op {n} geanalyseerde {n|partij|partijen}{rest}.',
  },
  'in.toAnalyse': {
    en: ' ({n} still to analyse)',
    us: ' ({n} still to analyze)',
    es: ' ({n} aún por analizar)',
    nl: ' ({n} nog te analyseren)',
  },
  'in.few': {
    en: ' With fewer than 10 games these numbers are a first impression, not a pattern.',
    es: ' Con menos de 10 partidas estas cifras son una primera impresión, no un patrón.',
    nl: ' Met minder dan 10 partijen zijn deze cijfers een eerste indruk, geen patroon.',
  },
  'in.nothing': {
    en: 'Nothing to do from these games: no open deviations, no replies to prepare, no mistakes waiting.',
    es: 'Nada que hacer con estas partidas: ninguna desviación abierta, ninguna respuesta por preparar, ningún error en espera.',
    nl: 'Niets te doen met deze partijen: geen open afwijkingen, geen antwoorden om voor te bereiden, geen fouten die wachten.',
  },
  'in.myMistakes': {
    en: '<b>My mistakes:</b> {n} {n|card|cards}',
    es: '<b>Mis errores:</b> {n} {n|tarjeta|tarjetas}',
    nl: '<b>Mijn fouten:</b> {n} {n|kaart|kaarten}',
  },
  'in.due': {
    en: ', {n} due',
    es: ', {n} para hoy',
    nl: ', {n} aan de beurt',
  },
  'in.waitingChoice': {
    en: ' · {n} {n|mistake|mistakes} waiting for your choice',
    es: ' · {n} {n|error espera|errores esperan} tu elección',
    nl: ' · {n} {n|fout wacht|fouten wachten} op je keuze',
  },
  'in.chooseCards': {
    en: 'Choose cards',
    es: 'Elegir tarjetas',
    nl: 'Kaarten kiezen',
  },
  'in.train': {
    en: 'Train',
    es: 'Entrenar',
    nl: 'Trainen',
  },
  'in.stats': {
    en: 'Statistics',
    es: 'Estadísticas',
    nl: 'Statistieken',
  },
  'in.score': {
    en: 'Score',
    es: 'Puntuación',
    nl: 'Score',
  },
  'in.wdl': {
    en: '{w} won · {d} drawn · {l} lost',
    es: '{w} ganadas · {d} tablas · {l} perdidas',
    nl: '{w} gewonnen · {d} remise · {l} verloren',
  },
  'in.yourAcc': {
    en: 'Your accuracy',
    es: 'Tu precisión',
    nl: 'Je nauwkeurigheid',
  },
  'in.oppAcc': {
    en: 'your opponents: {p}',
    es: 'tus rivales: {p}',
    nl: 'je tegenstanders: {p}',
  },
  'in.bigPerGame': {
    en: 'Big mistakes per game',
    es: 'Errores grandes por partida',
    nl: 'Grote fouten per partij',
  },
  'in.bm': {
    en: 'blunders and misses',
    es: 'errores graves y oportunidades perdidas',
    nl: 'blunders en gemiste kansen',
  },
  'in.converted': {
    en: 'Winning positions converted',
    es: 'Posiciones ganadoras convertidas',
    nl: 'Gewonnen stellingen benut',
  },
  'in.xOfY': {
    en: '{a} of {b}',
    es: '{a} de {b}',
    nl: '{a} van {b}',
  },
  'in.convertedSub': {
    en: 'games where you stood clearly better (75%+ to win, about +3)',
    es: 'partidas en las que estabas claramente mejor (75%+ de ganar, unos +3)',
    nl: 'partijen waarin je duidelijk beter stond (75%+ winstkans, ongeveer +3)',
  },
  'in.byPhase': {
    en: 'By phase',
    es: 'Por fase',
    nl: 'Per fase',
  },
  'in.you': {
    en: 'You',
    es: 'Tú',
    nl: 'Jij',
  },
  'in.per10Title': {
    en: 'Your mistakes, blunders and misses per 10 of your moves in this phase',
    es: 'Tus errores, errores graves y oportunidades perdidas por cada 10 de tus jugadas en esta fase',
    nl: 'Je fouten, blunders en gemiste kansen per 10 van je zetten in deze fase',
  },
  'in.games': {
    en: ' · {n} {n|game|games}',
    es: ' · {n} {n|partida|partidas}',
    nl: ' · {n} {n|partij|partijen}',
  },
  'in.dotTitle': {
    en: 'You {mine} · opponents {theirs}',
    es: 'Tú {mine} · rivales {theirs}',
    nl: 'Jij {mine} · tegenstanders {theirs}',
  },
  'in.yourAccKey': {
    en: 'your accuracy',
    es: 'tu precisión',
    nl: 'je nauwkeurigheid',
  },
  'in.oppsKey': {
    en: 'your opponents’',
    es: 'la de tus rivales',
    nl: 'die van je tegenstanders',
  },
  'in.per10Key': {
    en: '/10: big mistakes per 10 of your moves',
    es: '/10: errores grandes por cada 10 de tus jugadas',
    nl: '/10: grote fouten per 10 van je zetten',
  },
  'in.weakest': {
    en: 'Your weakest phase is the {phase}: that is where most of your points go. Look at the moments from that phase in your games first.',
    es: 'Tu fase más débil es: {phase}. Ahí se van la mayoría de tus puntos. Mira primero los momentos de esa fase en tus partidas.',
    nl: 'Je zwakste fase: {phase}. Daar gaan de meeste punten verloren. Bekijk eerst de momenten uit die fase in je partijen.',
  },
  'in.noWeak': {
    en: 'No phase is clearly weaker than the others yet.',
    es: 'Todavía ninguna fase es claramente más débil que las otras.',
    nl: 'Nog geen fase is duidelijk zwakker dan de andere.',
  },
  'in.turned': {
    en: 'Where games turned',
    es: 'Dónde cambiaron las partidas',
    nl: 'Waar partijen kantelden',
  },
  'in.lostSub': {
    en: 'Your biggest mistake in each game you lost',
    es: 'Tu mayor error en cada partida que perdiste',
    nl: 'Je grootste fout in elke partij die je verloor',
  },
  'in.noLosses': {
    en: 'No losses in this selection.',
    es: 'No hay derrotas en esta selección.',
    nl: 'Geen verliespartijen in deze selectie.',
  },
  'in.wonSub': {
    en: 'Your opponent’s biggest mistake in each game you won',
    es: 'El mayor error de tu rival en cada partida que ganaste',
    nl: 'De grootste fout van je tegenstander in elke partij die je won',
  },
  'in.noWins': {
    en: 'No wins in this selection.',
    es: 'No hay victorias en esta selección.',
    nl: 'Geen gewonnen partijen in deze selectie.',
  },
  'in.mostLosses': {
    en: 'Most of your losses turn in the {phase}. ',
    es: 'La mayoría de tus derrotas se deciden en: {phase}. ',
    nl: 'De meeste van je verliespartijen kantelen in deze fase: {phase}. ',
  },
  'in.notConverted': {
    en: 'You stood clearly better in {n} {n|game|games} and did not win {k} of them: converting is worth as many points as not blundering.',
    es: 'Estabas claramente mejor en {n} {n|partida|partidas} y no ganaste {k}: convertir vale tantos puntos como no cometer errores graves.',
    nl: 'Je stond duidelijk beter in {n} {n|partij|partijen} en won er {k} niet: winst binnenhalen levert evenveel punten op als geen blunders maken.',
  },
  'in.allConverted': {
    en: 'You won every game in which you stood clearly better.',
    es: 'Ganaste todas las partidas en las que estabas claramente mejor.',
    nl: 'Je won elke partij waarin je duidelijk beter stond.',
  },
  'in.saved': {
    en: ' You saved {k} of {n} {n|game|games} in which you stood clearly worse.',
    es: ' Salvaste {k} de {n} {n|partida|partidas} en las que estabas claramente peor.',
    nl: ' Je redde {k} van {n} {n|partij|partijen} waarin je duidelijk slechter stond.',
  },
  'in.adThreat': {
    en: 'Many mistakes ignored a threat. Before each move, ask: what does my opponent want to do now?',
    es: 'Muchos errores ignoraron una amenaza. Antes de cada jugada, pregúntate: ¿qué quiere hacer ahora mi rival?',
    nl: 'Veel fouten negeerden een dreiging. Vraag je voor elke zet af: wat wil mijn tegenstander nu doen?',
  },
  'in.adMiss': {
    en: 'You often let your opponent’s mistake go unpunished. After each of their moves, ask: what did that move leave undefended?',
    es: 'A menudo dejas sin castigo el error de tu rival. Después de cada una de sus jugadas, pregúntate: ¿qué dejó sin defender esa jugada?',
    nl: 'Je laat de fout van je tegenstander vaak onbestraft. Vraag je na elke zet van hem af: wat liet die zet onverdedigd?',
  },
  'in.adForcing': {
    en: 'Most of the better moves were checks or captures: look at all of them first, every move.',
    es: 'La mayoría de las mejores jugadas eran jaques o capturas: míralas todas primero, en cada jugada.',
    nl: 'De meeste betere zetten waren schaakjes of slagzetten: bekijk die eerst allemaal, elke zet.',
  },
  'in.adQuiet': {
    en: 'Most of the better moves were quiet moves: after checks and captures, also ask what improves your worst piece or stops their plan.',
    es: 'La mayoría de las mejores jugadas eran jugadas tranquilas: después de jaques y capturas, pregúntate también qué mejora tu peor pieza o frena su plan.',
    nl: 'De meeste betere zetten waren rustige zetten: vraag je na schaakjes en slagzetten ook af wat je slechtste stuk verbetert of zijn plan stopt.',
  },
  'in.yourMistakes': {
    en: 'Your mistakes',
    es: 'Tus errores',
    nl: 'Je fouten',
  },
  'in.missed': {
    en: 'missed chances',
    es: 'oportunidades perdidas',
    nl: 'gemiste kansen',
  },
  'in.missedSub': {
    en: 'your opponent had just made a mistake',
    es: 'tu rival acababa de cometer un error',
    nl: 'je tegenstander had net een fout gemaakt',
  },
  'in.threats': {
    en: 'overlooked threats',
    es: 'amenazas pasadas por alto',
    nl: 'over het hoofd geziene dreigingen',
  },
  'in.threatsSub': {
    en: 'the move let a threat happen',
    es: 'la jugada permitió una amenaza',
    nl: 'de zet liet een dreiging toe',
  },
  'in.other': {
    en: 'other mistakes',
    es: 'otros errores',
    nl: 'andere fouten',
  },
  'in.otherSub': {
    en: 'a worse plan or move',
    es: 'un plan o jugada peor',
    nl: 'een slechter plan of slechtere zet',
  },
  'in.betterWas': {
    en: 'The better move you missed was…',
    es: 'La mejor jugada que se te escapó era…',
    nl: 'De betere zet die je miste was…',
  },
  'in.splitAria': {
    en: 'capture {a}%, check {b}%, quiet move {c}%',
    es: 'captura {a}%, jaque {b}%, jugada tranquila {c}%',
    nl: 'slagzet {a}%, schaak {b}%, rustige zet {c}%',
  },
  'in.capture': {
    en: 'a capture {n}%',
    es: 'una captura {n}%',
    nl: 'een slagzet {n}%',
  },
  'in.check': {
    en: 'a check {n}%',
    es: 'un jaque {n}%',
    nl: 'een schaak {n}%',
  },
  'in.quiet': {
    en: 'a quiet move {n}%',
    es: 'una jugada tranquila {n}%',
    nl: 'een rustige zet {n}%',
  },
  'in.noPattern': {
    en: 'No clear pattern yet in what you miss.',
    es: 'Todavía no hay un patrón claro en lo que se te escapa.',
    nl: 'Nog geen duidelijk patroon in wat je mist.',
  },
  'in.noMistakes': {
    en: 'No mistakes or blunders in this selection.',
    es: 'No hay errores ni errores graves en esta selección.',
    nl: 'Geen fouten of blunders in deze selectie.',
  },
  'in.themes': {
    en: 'Tactical themes',
    es: 'Temas tácticos',
    nl: 'Tactische thema’s',
  },
  'in.noTheme': {
    en: 'No tactical theme in these mistakes: they were positional (a worse plan or a weaker move).',
    es: 'Ningún tema táctico en estos errores: fueron posicionales (un plan peor o una jugada más débil).',
    nl: 'Geen tactisch thema in deze fouten: ze waren positioneel (een slechter plan of een zwakkere zet).',
  },
  'in.themeHelp': {
    en: 'A mistake can have more than one theme, or none (a positional mistake).',
    es: 'Un error puede tener más de un tema, o ninguno (un error posicional).',
    nl: 'Een fout kan meer dan één thema hebben, of geen (een positionele fout).',
  },
  'in.clock': {
    en: 'The clock',
    es: 'El reloj',
    nl: 'De klok',
  },
  'in.noClock': {
    en: 'No clock times in these games yet. Lichess games fetched from now on bring them; older ones get them with “Add clock times” in the Games list. For games from a PGN file (Chess.com, Lichess), add the same file again: games you already have get their clock times. Daily games are left out here.',
    es: 'Todavía no hay tiempos de reloj en estas partidas. Las partidas de Lichess descargadas a partir de ahora los traen; las anteriores los obtienen con «Añadir tiempos de reloj» en la lista de Partidas. Para partidas de un archivo PGN (Chess.com, Lichess), añade de nuevo el mismo archivo: las partidas que ya tienes reciben sus tiempos. Las partidas por días no se cuentan aquí.',
    nl: 'Nog geen kloktijden in deze partijen. Partijen die je vanaf nu van Lichess ophaalt hebben ze; oudere krijgen ze met ‘Kloktijden toevoegen’ in de lijst Partijen. Voor partijen uit een PGN-bestand (Chess.com, Lichess): voeg hetzelfde bestand opnieuw toe, dan krijgen partijen die je al hebt hun kloktijden. Partijen per dag tellen hier niet mee.',
  },
  'in.notClock': {
    en: 'Your mistakes do not seem to be about the clock.',
    es: 'Tus errores no parecen tener que ver con el reloj.',
    nl: 'Je fouten lijken niet met de klok te maken te hebben.',
  },
  'in.trouble': {
    en: '{n}% of your big mistakes came with little time left: spend a little less time early in the game.',
    es: 'El {n}% de tus errores grandes llegaron con poco tiempo: gasta un poco menos de tiempo al principio de la partida.',
    nl: '{n}% van je grote fouten kwam met weinig tijd op de klok: neem vroeg in de partij wat minder tijd.',
  },
  'in.quick': {
    en: 'Your big mistakes were quick moves: when there is a capture, a check or a threat on the board, take a few seconds more.',
    es: 'Tus errores grandes fueron jugadas rápidas: cuando haya una captura, un jaque o una amenaza en el tablero, tómate unos segundos más.',
    nl: 'Je grote fouten waren snelle zetten: als er een slagzet, een schaak of een dreiging op het bord staat, neem dan een paar seconden meer.',
  },
  'in.perMove': {
    en: 'per move',
    es: 'por jugada',
    nl: 'per zet',
  },
  'in.perMoveSub': {
    en: 'your typical (median) move',
    es: 'tu jugada típica (mediana)',
    nl: 'je gebruikelijke (mediane) zet',
  },
  'in.onBig': {
    en: 'on big mistakes',
    es: 'en errores grandes',
    nl: 'bij grote fouten',
  },
  'in.onBigSub': {
    en: 'the typical time you took on them',
    es: 'el tiempo típico que tardaste en ellos',
    nl: 'de gebruikelijke tijd die je erover deed',
  },
  'in.inTrouble': {
    en: 'in time trouble',
    es: 'en apuros de tiempo',
    nl: 'in tijdnood',
  },
  'in.inTroubleSub': {
    en: 'under 10% of your time left',
    es: 'menos del 10% de tu tiempo restante',
    nl: 'minder dan 10% van je tijd over',
  },
  'in.fromClocks': {
    en: 'From {n} {n|game|games} with clock times{lost}.',
    es: 'De {n} {n|partida|partidas} con tiempos de reloj{lost}.',
    nl: 'Uit {n} {n|partij|partijen} met kloktijden{lost}.',
  },
  'in.lostOnTime': {
    en: ' · lost on time: {n} {n|game|games}',
    es: ' · perdidas por tiempo: {n} {n|partida|partidas}',
    nl: ' · verloren op tijd: {n} {n|partij|partijen}',
  },
  'in.trend': {
    en: 'Accuracy over time',
    es: 'Precisión a lo largo del tiempo',
    nl: 'Nauwkeurigheid door de tijd',
  },
  'in.needsTwo': {
    en: 'Needs at least two analysed games.',
    us: 'Needs at least two analyzed games.',
    es: 'Hacen falta al menos dos partidas analizadas.',
    nl: 'Er zijn minstens twee geanalyseerde partijen nodig.',
  },
  'in.avg': {
    en: '· average {n}%',
    es: '· media {n}%',
    nl: '· gemiddeld {n}%',
  },
  'in.oneGame': {
    en: 'one game (click to open)',
    es: 'una partida (haz clic para abrir)',
    nl: 'één partij (klik om te openen)',
  },
  'in.lastN': {
    en: 'average of the last {n}',
    es: 'media de las últimas {n}',
    nl: 'gemiddelde van de laatste {n}',
  },
  'in.openings': {
    en: 'Openings',
    es: 'Aperturas',
    nl: 'Openingen',
  },
  'in.opening': {
    en: 'Opening',
    es: 'Apertura',
    nl: 'Opening',
  },
  'in.gamesCol': {
    en: 'Games',
    es: 'Partidas',
    nl: 'Partijen',
  },
  'in.accOpenTitle': {
    en: 'Your accuracy in the opening phase',
    es: 'Tu precisión en la fase de apertura',
    nl: 'Je nauwkeurigheid in de openingsfase',
  },
  'in.accuracy': {
    en: 'Accuracy',
    es: 'Precisión',
    nl: 'Nauwkeurigheid',
  },
  'in.andMore': {
    en: 'and {n} more',
    es: 'y {n} más',
    nl: 'en nog {n}',
  },
  'in.openHelp': {
    en: '♔ you had White, ♚ Black. Names come from Lichess or the PGN file.',
    es: '♔ jugabas con blancas, ♚ con negras. Los nombres vienen de Lichess o del archivo PGN.',
    nl: '♔ je had wit, ♚ zwart. De namen komen van Lichess of uit het PGN-bestand.',
  },
  'in.repTitle': {
    en: 'Your repertoire in your games',
    es: 'Tu repertorio en tus partidas',
    nl: 'Je repertoire in je partijen',
  },
  'in.buildRep': {
    en: 'Build a repertoire to see where your games leave it, and which replies you still need to prepare.',
    es: 'Construye un repertorio para ver dónde salen de él tus partidas y qué respuestas aún tienes que preparar.',
    nl: 'Bouw een repertoire om te zien waar je partijen ervan afwijken, en welke antwoorden je nog moet voorbereiden.',
  },
  'in.repHelp': {
    en: 'Your games are checked against the repertoires marked <b>in play</b> (on the Overview). Pick a single one, a study repertoire too, to see how your games would have gone with it, or to compare two versions.',
    es: 'Tus partidas se comprueban con los repertorios marcados <b>en juego</b> (en el Resumen). Elige uno solo, también uno de estudio, para ver cómo habrían ido tus partidas con él, o para comparar dos versiones.',
    nl: 'Je partijen worden gecontroleerd met de repertoires die <b>in gebruik</b> zijn (op het Overzicht). Kies er één, ook een studierepertoire, om te zien hoe je partijen ermee zouden zijn gegaan, of om twee versies te vergelijken.',
  },
  'in.colGamesTitle': {
    en: 'Games whose first position this repertoire covers',
    es: 'Partidas cuya posición inicial cubre este repertorio',
    nl: 'Partijen waarvan dit repertoire de beginstelling dekt',
  },
  'in.followed': {
    en: 'Followed',
    es: 'Seguido',
    nl: 'Gevolgd',
  },
  'in.followedTitle': {
    en: 'Average number of moves the games followed it',
    es: 'Número medio de jugadas que las partidas lo siguieron',
    nl: 'Gemiddeld aantal zetten dat de partijen het volgden',
  },
  'in.unprepared': {
    en: 'Unprepared',
    es: 'Sin preparar',
    nl: 'Onvoorbereid',
  },
  'in.unpreparedTitle': {
    en: 'Different replies your opponents played that it has no answer to',
    es: 'Respuestas distintas de tus rivales para las que no tiene contestación',
    nl: 'Verschillende antwoorden van je tegenstanders waar het geen antwoord op heeft',
  },
  'in.youLeft': {
    en: 'You left it',
    es: 'Lo dejaste',
    nl: 'Jij ging eruit',
  },
  'in.youLeftTitle': {
    en: 'Games in which you played something else',
    es: 'Partidas en las que jugaste otra cosa',
    nl: 'Partijen waarin je iets anders speelde',
  },
  'in.allInPlay': {
    en: 'All in play ({n})',
    es: 'Todos en juego ({n})',
    nl: 'Alle in gebruik ({n})',
  },
  'in.study': {
    en: 'study',
    es: 'estudio',
    nl: 'studie',
  },
  'in.noneInPlay': {
    en: 'None of your repertoires is marked in play. Pick one above, or mark one as in play on the Overview.',
    es: 'Ninguno de tus repertorios está marcado en juego. Elige uno arriba o marca uno como en juego en el Resumen.',
    nl: 'Geen van je repertoires is in gebruik. Kies er hierboven een, of zet er een in gebruik op het Overzicht.',
  },
  'in.inPlayName': {
    en: 'your repertoires in play',
    es: 'tus repertorios en juego',
    nl: 'je repertoires in gebruik',
  },
  'in.noneStarted': {
    en: 'None of these games started in {name}.',
    es: 'Ninguna de estas partidas empezó en {name}.',
    nl: 'Geen van deze partijen begon in {name}.',
  },
  'in.covered': {
    en: 'In {n} {n|game|games}, {name} covered the start; the games followed it for <b>{avg}</b> moves on average.',
    es: 'En {n} {n|partida|partidas}, {name} cubrió el inicio; las partidas lo siguieron durante <b>{avg}</b> jugadas de media.',
    nl: 'In {n} {n|partij|partijen} dekte {name} het begin; de partijen volgden het gemiddeld <b>{avg}</b> zetten.',
  },
  'in.rest': {
    en: ' What to do about the rest is listed at the top of this page.',
    es: ' Lo que hacer con el resto aparece arriba en esta página.',
    nl: ' Wat je met de rest doet, staat bovenaan deze pagina.',
  },
} satisfies Record<string, Entry>;
