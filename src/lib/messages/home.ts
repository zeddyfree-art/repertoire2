import type { Entry } from './entry';

/** Start: the overview, the repertoire cards and their dialogs, and importing a PGN. */
export const home = {
  'hv.markedStudy': {
    en: 'Marked as Study',
    es: 'Marcado como Estudio',
    nl: 'Gemarkeerd als Studie',
  },
  'hv.markedPlay': {
    en: 'Marked as In play',
    es: 'Marcado como En juego',
    nl: 'Gemarkeerd als In gebruik',
  },
  'hv.purposeOf': {
    en: 'Purpose of {name}',
    es: 'Uso de {name}',
    nl: 'Doel van {name}',
  },
  'hv.inPlayTitle': {
    en: 'In play: compare your actual games to this repertoire. SRS is separate.',
    es: 'En juego: compara tus partidas reales con este repertorio. El entrenamiento SRS va aparte.',
    nl: 'In gebruik: vergelijk je echte partijen met dit repertoire. De SRS-training staat daar los van.',
  },
  'hv.inPlay': {
    en: '● In play',
    es: '● En juego',
    nl: '● In gebruik',
  },
  'hv.studyTitle': {
    en: 'Study: practice with SRS without checking your played games against it.',
    es: 'Estudio: practica con SRS sin comparar tus partidas con él.',
    nl: 'Studie: oefen met SRS zonder je gespeelde partijen ermee te vergelijken.',
  },
  'hv.study': {
    en: 'Study',
    es: 'Estudio',
    nl: 'Studie',
  },
  'hv.srsTitle': {
    en: 'SRS training on/off. Keeps all existing review history and due dates.',
    es: 'Entrenamiento SRS sí/no. Conserva todo el historial de repasos y las fechas pendientes.',
    nl: 'SRS-training aan/uit. Alle herhaalgeschiedenis en herhaaldata blijven bewaard.',
  },
  'hv.srsFor': {
    en: 'SRS training for {name}',
    es: 'Entrenamiento SRS de {name}',
    nl: 'SRS-training voor {name}',
  },
  'hv.srsPaused': {
    en: 'SRS paused',
    es: 'SRS en pausa',
    nl: 'SRS gepauzeerd',
  },
  'hv.srsOn': {
    en: 'SRS on',
    es: 'SRS activo',
    nl: 'SRS aan',
  },
  'hv.yourReps': {
    en: 'Your repertoires',
    es: 'Tus repertorios',
    nl: 'Je repertoires',
  },
  'hv.yourRepsLead': {
    en: 'Organize, study and train your opening lines.',
    es: 'Organiza, estudia y entrena tus líneas de apertura.',
    nl: 'Organiseer, bestudeer en train je openingsvarianten.',
  },
  'hv.newRep': {
    en: 'New repertoire',
    es: 'Nuevo repertorio',
    nl: 'Nieuw repertoire',
  },
  'hv.dragTitle': {
    en: 'Drag to change the order (or focus it and use the arrow keys)',
    es: 'Arrastra para cambiar el orden (o selecciónalo y usa las flechas del teclado)',
    nl: 'Sleep om de volgorde te veranderen (of selecteer hem en gebruik de pijltjestoetsen)',
  },
  'hv.move': {
    en: 'Move {name}',
    es: 'Mover {name}',
    nl: '{name} verplaatsen',
  },
  'hv.playingWhite': {
    en: 'Playing White',
    es: 'Juegas con blancas',
    nl: 'Je speelt wit',
  },
  'hv.playingBlack': {
    en: 'Playing Black',
    es: 'Juegas con negras',
    nl: 'Je speelt zwart',
  },
  'hv.rename': {
    en: 'Rename repertoire…',
    es: 'Renombrar repertorio…',
    nl: 'Repertoire hernoemen…',
  },
  'hv.download': {
    en: 'Download as PGN',
    es: 'Descargar como PGN',
    nl: 'Downloaden als PGN',
  },
  'hv.import': {
    en: 'Import a PGN (add or replace)…',
    es: 'Importar un PGN (añadir o reemplazar)…',
    nl: 'Een PGN importeren (toevoegen of vervangen)…',
  },
  'hv.delete': {
    en: 'Delete…',
    es: 'Eliminar…',
    nl: 'Verwijderen…',
  },
  'hv.kicker': {
    en: 'OPENING REPERTOIRE',
    es: 'REPERTORIO DE APERTURAS',
    nl: 'OPENINGSREPERTOIRE',
  },
  'hv.movesTitle': {
    en: '{moves} moves = {plies} half-moves ({mine} yours, {theirs} from your opponents). One move is White\'s move plus Black\'s reply.',
    es: '{moves} jugadas = {plies} medias jugadas ({mine} tuyas, {theirs} de tus rivales). Una jugada es la de las blancas más la respuesta de las negras.',
    nl: '{moves} zetten = {plies} halve zetten ({mine} van jou, {theirs} van je tegenstanders). Eén zet is de zet van wit plus het antwoord van zwart.',
  },
  'hv.moves': {
    en: '{n|move|moves}',
    es: '{n|jugada|jugadas}',
    nl: '{n|zet|zetten}',
  },
  'hv.linesTitle': {
    en: 'Distinct lines (variations): every route from the start to where your preparation ends',
    es: 'Líneas distintas (variantes): cada camino desde el inicio hasta donde termina tu preparación',
    nl: 'Verschillende varianten: elke route van het begin tot waar je voorbereiding ophoudt',
  },
  'hv.dueTitleDepth': {
    en: 'Your moves up to move {n} that are due for review',
    es: 'Tus jugadas hasta la jugada {n} pendientes de repaso',
    nl: 'Je zetten tot zet {n} die aan de beurt zijn',
  },
  'hv.dueTitle': {
    en: 'Your moves that are due for review',
    es: 'Tus jugadas pendientes de repaso',
    nl: 'Je zetten die aan de beurt zijn',
  },
  'hv.newTitleDepth': {
    en: 'Your moves up to move {n} you have not learned yet',
    es: 'Tus jugadas hasta la jugada {n} que aún no has aprendido',
    nl: 'Je zetten tot zet {n} die je nog niet hebt geleerd',
  },
  'hv.newTitle': {
    en: 'Your moves you have not learned yet',
    es: 'Tus jugadas que aún no has aprendido',
    nl: 'Je zetten die je nog niet hebt geleerd',
  },
  'hv.summary': {
    en: '{mine} of your moves to learn · lines average {avg} moves, longest {longest}',
    es: '{mine} jugadas tuyas por aprender · las líneas tienen {avg} jugadas de media, la más larga {longest}',
    nl: '{mine} zetten van jou om te leren · varianten gemiddeld {avg} zetten, de langste {longest}',
  },
  'hv.trainedUpTo': {
    en: ' · trained up to move {n}',
    es: ' · entrenado hasta la jugada {n}',
    nl: ' · getraind tot zet {n}',
  },
  'hv.progressTitle': {
    en: '{learned} of {total} moves reviewed at least once; not a mastery percentage',
    es: '{learned} de {total} jugadas repasadas al menos una vez; no es un porcentaje de dominio',
    nl: '{learned} van {total} zetten minstens één keer herhaald; geen beheersingspercentage',
  },
  'hv.progressTitleDepth': {
    en: '{learned} of {total} moves reviewed at least once (up to move {n}); not a mastery percentage',
    es: '{learned} de {total} jugadas repasadas al menos una vez (hasta la jugada {n}); no es un porcentaje de dominio',
    nl: '{learned} van {total} zetten minstens één keer herhaald (tot zet {n}); geen beheersingspercentage',
  },
  'hv.tip': {
    en: 'Tip',
    es: 'Consejo',
    nl: 'Tip',
  },
  'hv.tipText': {
    en: 'For example, make one repertoire with White and two with Black (against 1.e4 and against 1.d4). Already have a repertoire in Chessbook or a Lichess study? Export it as PGN and import it here — there is no limit on the number of moves.',
    es: 'Por ejemplo, crea un repertorio con blancas y dos con negras (contra 1.e4 y contra 1.d4). ¿Ya tienes un repertorio en Chessbook o en un estudio de Lichess? Expórtalo como PGN e impórtalo aquí: no hay límite de jugadas.',
    nl: 'Maak bijvoorbeeld één repertoire met wit en twee met zwart (tegen 1.e4 en tegen 1.d4). Heb je al een repertoire in Chessbook of een Lichess-studie? Exporteer het als PGN en importeer het hier — er is geen limiet op het aantal zetten.',
  },
  'hv.renameTitle': {
    en: 'Rename {name}',
    es: 'Renombrar {name}',
    nl: '{name} hernoemen',
  },
  'hv.newName': {
    en: 'New repertoire name',
    es: 'Nuevo nombre del repertorio',
    nl: 'Nieuwe naam van het repertoire',
  },
  'hv.name': {
    en: 'Name',
    es: 'Nombre',
    nl: 'Naam',
  },
  'hv.saveName': {
    en: 'Save name',
    es: 'Guardar nombre',
    nl: 'Naam bewaren',
  },
  'hv.pausedToast': {
    en: 'Training of “{name}” paused: no reviews until you resume',
    es: 'Entrenamiento de «{name}» en pausa: no habrá repasos hasta que lo reanudes',
    nl: 'Training van ‘{name}’ gepauzeerd: geen herhalingen tot je hervat',
  },
  'hv.downloaded': {
    en: 'Downloaded {file}',
    es: 'Descargado {file}',
    nl: '{file} gedownload',
  },
  'hv.deleted': {
    en: 'Deleted “{name}”',
    es: '«{name}» eliminado',
    nl: '‘{name}’ verwijderd',
  },
  'hv.deleteTitle': {
    en: 'Delete “{name}”?',
    es: '¿Eliminar «{name}»?',
    nl: '‘{name}’ verwijderen?',
  },
  'hv.deleteBody': {
    en: 'This deletes the whole repertoire: <b>{moves}</b> {moves|move|moves} in <b>{lines}</b> {lines|line|lines}, with your notes and training progress',
    es: 'Esto elimina todo el repertorio: <b>{moves}</b> {moves|jugada|jugadas} en <b>{lines}</b> {lines|línea|líneas}, con tus notas y tu progreso de entrenamiento',
    nl: 'Dit verwijdert het hele repertoire: <b>{moves}</b> {moves|zet|zetten} in <b>{lines}</b> {lines|variant|varianten}, met je notities en trainingsvoortgang',
  },
  'hv.deleteLearned': {
    en: ' (<b>{learned}</b> of {n} moves learned)',
    es: ' (<b>{learned}</b> de {n} jugadas aprendidas)',
    nl: ' (<b>{learned}</b> van {n} zetten geleerd)',
  },
  'hv.deleteDrive': {
    en: ' It is removed from your other devices too, because Google Drive sync is on.',
    es: ' También se elimina de tus otros dispositivos, porque la sincronización con Google Drive está activa.',
    nl: ' Het verdwijnt ook van je andere apparaten, omdat synchronisatie met Google Drive aan staat.',
  },
  'hv.deleteHelp': {
    en: 'You can undo it right after deleting, but not later. Download a copy first if you might want it back.',
    es: 'Puedes deshacerlo justo después de eliminarlo, pero no más tarde. Descarga antes una copia si quizá lo quieras recuperar.',
    nl: 'Je kunt het direct na het verwijderen ongedaan maken, maar niet later. Download eerst een kopie als je het misschien terug wilt.',
  },
  'hv.downloadFirst': {
    en: 'Download PGN first',
    es: 'Descargar PGN antes',
    nl: 'Eerst PGN downloaden',
  },
  'hv.deleteBtn': {
    en: 'Delete',
    es: 'Eliminar',
    nl: 'Verwijderen',
  },
  'hv.white': {
    en: 'White',
    es: 'Blancas',
    nl: 'Wit',
  },
  'hv.black': {
    en: 'Black',
    es: 'Negras',
    nl: 'Zwart',
  },
  'hv.noMoves': {
    en: 'No moves found in the PGN.',
    es: 'No se encontraron jugadas en el PGN.',
    nl: 'Geen zetten gevonden in de PGN.',
  },
  'hv.imported': {
    en: 'Imported {moves} {moves|move|moves} from {games} {games|game|games}',
    es: 'Importadas {moves} {moves|jugada|jugadas} de {games} {games|partida|partidas}',
    nl: '{moves} {moves|zet|zetten} geïmporteerd uit {games} {games|partij|partijen}',
  },
  'hv.placeholderWhite': {
    en: 'e.g. White: 1.e4',
    es: 'p. ej. Blancas: 1.e4',
    nl: 'bijv. Wit: 1.e4',
  },
  'hv.placeholderBlack': {
    en: 'e.g. Black vs 1.d4',
    es: 'p. ej. Negras contra 1.d4',
    nl: 'bijv. Zwart tegen 1.d4',
  },
  'hv.youPlay': {
    en: 'You play',
    es: 'Juegas con',
    nl: 'Je speelt',
  },
  'hv.importOptional': {
    en: 'Import PGN (optional)',
    es: 'Importar PGN (opcional)',
    nl: 'PGN importeren (optioneel)',
  },
  'hv.pgnPlaceholder': {
    en: 'Paste a PGN with variations, e.g. an export from Chessbook or a Lichess study…',
    es: 'Pega un PGN con variantes, p. ej. una exportación de Chessbook o de un estudio de Lichess…',
    nl: 'Plak een PGN met varianten, bijv. een export uit Chessbook of een Lichess-studie…',
  },
  'hv.pgnHelp': {
    en: 'Multiple games/chapters are merged; transpositions are detected automatically. Comments and arrows/circles are kept.',
    es: 'Varias partidas o capítulos se combinan; las transposiciones se detectan automáticamente. Se conservan los comentarios, flechas y círculos.',
    nl: 'Meerdere partijen/hoofdstukken worden samengevoegd; zetverwisselingen worden automatisch herkend. Commentaren en pijlen/cirkels blijven bewaard.',
  },
  'hv.create': {
    en: 'Create',
    es: 'Crear',
    nl: 'Aanmaken',
  },
  'db.morning': {
    en: 'Good morning.',
    es: 'Buenos días.',
    nl: 'Goedemorgen.',
  },
  'db.afternoon': {
    en: 'Good afternoon.',
    es: 'Buenas tardes.',
    nl: 'Goedemiddag.',
  },
  'db.evening': {
    en: 'Good evening.',
    es: 'Buenas noches.',
    nl: 'Goedenavond.',
  },
  'db.lead': {
    en: 'Continue your training and grow your repertoire.',
    es: 'Sigue entrenando y haz crecer tu repertorio.',
    nl: 'Ga verder met trainen en laat je repertoire groeien.',
  },
  'db.todayAria': {
    en: 'Today\'s training',
    es: 'Entrenamiento de hoy',
    nl: 'Training van vandaag',
  },
  'db.today': {
    en: 'TODAY',
    es: 'HOY',
    nl: 'VANDAAG',
  },
  'db.next': {
    en: 'Your next chess session',
    es: 'Tu próxima sesión de ajedrez',
    nl: 'Je volgende schaaksessie',
  },
  'db.positions': {
    en: '{n} {n|position|positions} in today\'s session',
    es: '{n} {n|posición|posiciones} en la sesión de hoy',
    nl: '{n} {n|stelling|stellingen} in de sessie van vandaag',
  },
  'db.caughtUp': {
    en: 'You are all caught up for today.',
    es: 'Estás al día por hoy.',
    nl: 'Je bent bij voor vandaag.',
  },
  'db.tacticsDue': {
    en: 'Tactics ({n} to review)',
    es: 'Táctica ({n} por repasar)',
    nl: 'Tactiek ({n} te herhalen)',
  },
  'db.tactics': {
    en: 'Tactics',
    es: 'Táctica',
    nl: 'Tactiek',
  },
  'db.endgamesDue': {
    en: 'Endgames ({n} due)',
    es: 'Finales ({n} pendientes)',
    nl: 'Eindspelen ({n} te herhalen)',
  },
  'db.endgames': {
    en: 'Endgames',
    es: 'Finales',
    nl: 'Eindspelen',
  },
  'db.continue': {
    en: 'Continue where you left off',
    es: 'Continúa donde lo dejaste',
    nl: 'Ga verder waar je was',
  },
  'db.build': {
    en: 'Build repertoire',
    es: 'Construir repertorio',
    nl: 'Repertoire bouwen',
  },
  'db.firstOpening': {
    en: 'Create your first opening',
    es: 'Crea tu primera apertura',
    nl: 'Maak je eerste opening',
  },
  'db.tacticsTraining': {
    en: 'Tactics training',
    es: 'Entrenamiento táctico',
    nl: 'Tactiektraining',
  },
  'db.rating': {
    en: 'Rating {n}',
    es: 'Rating {n}',
    nl: 'Rating {n}',
  },
  'db.toReview': {
    en: ' · {n} to review',
    es: ' · {n} por repasar',
    nl: ' · {n} te herhalen',
  },
  'db.nextItem': {
    en: ' · next: {next}',
    es: ' · siguiente: {next}',
    nl: ' · volgende: {next}',
  },
  'db.tacticsLead': {
    en: 'Learn the motifs step by step, then woodpecker cycles',
    es: 'Aprende los motivos paso a paso y luego ciclos woodpecker',
    nl: 'Leer de motieven stap voor stap, daarna woodpecker-cycli',
  },
  'db.calc': {
    en: 'Calculation',
    es: 'Cálculo',
    nl: 'Rekenen',
  },
  'db.calcState': {
    en: 'Mate ladder · ghost puzzles at depth {n}',
    es: 'Escalera de mates · problemas fantasma a profundidad {n}',
    nl: 'Matladder · spookpuzzels op diepte {n}',
  },
  'db.calcLead': {
    en: 'Mate in 2 to 5 and ghost puzzles, with a board that stays still',
    es: 'Mate en 2 a 5 y problemas fantasma, con un tablero que no se mueve',
    nl: 'Mat in 2 tot 5 en spookpuzzels, met een bord dat stil blijft staan',
  },
  'db.endgameTraining': {
    en: 'Endgame training',
    es: 'Entrenamiento de finales',
    nl: 'Eindspeltraining',
  },
  'db.endgameLead': {
    en: 'Basic mates, pawn and rook endings — start with the queen mate',
    es: 'Mates básicos, finales de peones y de torres: empieza con el mate de dama',
    nl: 'Basismatten, pion- en toreneindspelen — begin met het damemat',
  },
  'db.mastered': {
    en: '{pct}% mastered',
    es: '{pct}% dominado',
    nl: '{pct}% beheerst',
  },
  'db.due': {
    en: ' · {n} due',
    es: ' · {n} {n|pendiente|pendientes}',
    nl: ' · {n} te herhalen',
  },
  'db.play': {
    en: 'Play vs. Maia',
    es: 'Jugar contra Maia',
    nl: 'Spelen tegen Maia',
  },
  'db.playLead': {
    en: 'Practice against a human-like opponent',
    es: 'Practica contra un rival que juega como un humano',
    nl: 'Oefen tegen een menselijk spelende tegenstander',
  },
  'db.analyze': {
    en: 'Analyze a game',
    es: 'Analizar una partida',
    nl: 'Een partij analyseren',
  },
  'db.analyzeLead': {
    en: 'Find and train your mistakes',
    es: 'Encuentra y entrena tus errores',
    nl: 'Vind en train je fouten',
  },
  'db.progress': {
    en: 'Your progress',
    es: 'Tu progreso',
    nl: 'Je voortgang',
  },
  'db.latest': {
    en: 'Latest reviews · 7 days',
    es: 'Últimos repasos · 7 días',
    nl: 'Laatste herhalingen · 7 dagen',
  },
  'db.scopeAria': {
    en: 'Which repertoires to include in progress',
    es: 'Qué repertorios incluir en el progreso',
    nl: 'Welke repertoires meetellen in de voortgang',
  },
  'db.scopeTraining': {
    en: 'Training now',
    es: 'Entrenando ahora',
    nl: 'Nu in training',
  },
  'db.scopePlay': {
    en: 'In play',
    es: 'En juego',
    nl: 'In gebruik',
  },
  'db.scopeAll': {
    en: 'All',
    es: 'Todos',
    nl: 'Alle',
  },
  'db.hintTraining': {
    en: 'Includes In play and Study; paused repertoires are excluded.',
    es: 'Incluye En juego y Estudio; se excluyen los repertorios en pausa.',
    nl: 'Omvat In gebruik en Studie; gepauzeerde repertoires tellen niet mee.',
  },
  'db.hintAll': {
    en: 'All repertoires, including those with SRS paused.',
    es: 'Todos los repertorios, incluidos los que tienen el SRS en pausa.',
    nl: 'Alle repertoires, ook die met SRS gepauzeerd.',
  },
  'db.hintPlay': {
    en: 'Repertoires used to check your played games, including any paused training.',
    es: 'Repertorios que se usan para revisar tus partidas, incluido el entrenamiento en pausa.',
    nl: 'Repertoires waarmee je gespeelde partijen worden gecontroleerd, ook als de training gepauzeerd is.',
  },
  'db.hintStudy': {
    en: 'Study-only repertoires, including any paused training.',
    es: 'Repertorios solo de estudio, incluido el entrenamiento en pausa.',
    nl: 'Repertoires alleen voor studie, ook als de training gepauzeerd is.',
  },
  'db.chartAria': {
    en: '{n} repertoire moves have their latest review in the last seven days',
    es: '{n} jugadas del repertorio tienen su último repaso en los últimos siete días',
    nl: '{n} repertoirezetten hebben hun laatste herhaling in de afgelopen zeven dagen',
  },
  'db.dayTitle': {
    en: '{n} latest reviews',
    es: '{n} últimos repasos',
    nl: '{n} laatste herhalingen',
  },
  'db.chartEmpty': {
    en: 'Your practice activity will appear here after your first reviews.',
    es: 'Tu actividad de práctica aparecerá aquí después de tus primeros repasos.',
    nl: 'Je oefenactiviteit verschijnt hier na je eerste herhalingen.',
  },
  'db.chartNote': {
    en: 'Shows each move\'s <i>latest</i> review, not the full review history.',
    es: 'Muestra el repaso <i>más reciente</i> de cada jugada, no todo el historial.',
    nl: 'Toont de <i>laatste</i> herhaling van elke zet, niet de hele geschiedenis.',
  },
  'db.reviewedOnce': {
    en: 'Reviewed at least once',
    es: 'Repasadas al menos una vez',
    nl: 'Minstens één keer herhaald',
  },
  'db.introduced': {
    en: 'Moves introduced',
    es: 'Jugadas introducidas',
    nl: 'Zetten geïntroduceerd',
  },
  'db.prepared': {
    en: 'Prepared lines',
    es: 'Líneas preparadas',
    nl: 'Voorbereide varianten',
  },
  'db.pausedRole': {
    en: '{role}, training paused',
    es: '{role}, entrenamiento en pausa',
    nl: '{role}, training gepauzeerd',
  },
  'db.noReps': {
    en: 'No repertoires in this view yet.',
    es: 'Todavía no hay repertorios en esta vista.',
    nl: 'Nog geen repertoires in deze weergave.',
  },
  'db.overviewAria': {
    en: 'Training overview',
    es: 'Resumen del entrenamiento',
    nl: 'Trainingsoverzicht',
  },
  'db.daily': {
    en: 'Daily session',
    es: 'Sesión diaria',
    nl: 'Dagelijkse sessie',
  },
  'db.reviewedTitle': {
    en: 'Share of SRS moves reviewed at least once — not mastery',
    es: 'Parte de las jugadas SRS repasadas al menos una vez; no es dominio',
    nl: 'Deel van de SRS-zetten dat minstens één keer is herhaald — geen beheersing',
  },
  'db.movesReviewed': {
    en: 'Moves reviewed',
    es: 'Jugadas repasadas',
    nl: 'Zetten herhaald',
  },
  'db.linesTitle': {
    en: 'Stored opening variations; independent of how often you reviewed them',
    es: 'Variantes de apertura guardadas; no depende de cuántas veces las repasaste',
    nl: 'Opgeslagen openingsvarianten; los van hoe vaak je ze herhaalde',
  },
  'db.featuredAria': {
    en: 'Your featured repertoire',
    es: 'Tu repertorio destacado',
    nl: 'Je uitgelichte repertoire',
  },
  'db.explore': {
    en: 'EXPLORE A MAIN LINE',
    es: 'EXPLORA UNA LÍNEA PRINCIPAL',
    nl: 'VERKEN EEN HOOFDVARIANT',
  },
  'db.featured': {
    en: 'Featured repertoire',
    es: 'Repertorio destacado',
    nl: 'Uitgelicht repertoire',
  },
  'db.previewAria': {
    en: 'Preview moves',
    es: 'Vista previa de las jugadas',
    nl: 'Zetten bekijken',
  },
  'db.prev': {
    en: 'Previous move',
    es: 'Jugada anterior',
    nl: 'Vorige zet',
  },
  'db.pausePlayback': {
    en: 'Pause line playback',
    es: 'Pausar la reproducción',
    nl: 'Afspelen pauzeren',
  },
  'db.playLine': {
    en: 'Play line',
    es: 'Reproducir la línea',
    nl: 'Variant afspelen',
  },
  'db.pause': {
    en: 'Pause',
    es: 'Pausa',
    nl: 'Pauze',
  },
  'db.playMain': {
    en: 'Play the main line',
    es: 'Reproducir la línea principal',
    nl: 'De hoofdvariant afspelen',
  },
  'db.nextMove': {
    en: 'Next move in repertoire',
    es: 'Siguiente jugada del repertorio',
    nl: 'Volgende zet in het repertoire',
  },
  'db.openBuilder': {
    en: 'Open in builder',
    es: 'Abrir en Construir',
    nl: 'Openen in Bouwen',
  },
  'db.nextOpening': {
    en: 'Your next opening starts here',
    es: 'Tu próxima apertura empieza aquí',
    nl: 'Je volgende opening begint hier',
  },
  'db.firstRep': {
    en: 'Build your first repertoire or import an existing PGN.',
    es: 'Construye tu primer repertorio o importa un PGN que ya tengas.',
    nl: 'Bouw je eerste repertoire of importeer een bestaande PGN.',
  },
  'ip.notPgn': {
    en: 'This does not look like a PGN.',
    es: 'Esto no parece un PGN.',
    nl: 'Dit lijkt geen PGN.',
  },
  'ip.readFail': {
    en: 'Could not read that file',
    es: 'No se pudo leer ese archivo',
    nl: 'Dat bestand kon niet worden gelezen',
  },
  'ip.clipEmpty': {
    en: 'The clipboard is empty',
    es: 'El portapapeles está vacío',
    nl: 'Het klembord is leeg',
  },
  'ip.clipDenied': {
    en: 'Your browser did not allow clipboard access. Paste into the box with Ctrl+V instead.',
    es: 'Tu navegador no permitió acceder al portapapeles. Pega en el cuadro con Ctrl+V.',
    nl: 'Je browser gaf geen toegang tot het klembord. Plak in het vak met Ctrl+V.',
  },
  'ip.undoReplace': {
    en: 'PGN replace',
    es: 'reemplazo con PGN',
    nl: 'PGN-vervanging',
  },
  'ip.undoImport': {
    en: 'PGN import',
    es: 'importación de PGN',
    nl: 'PGN-import',
  },
  'ip.newMoves': {
    en: '{c} new {n|move|moves}',
    es: '{c} {n|jugada nueva|jugadas nuevas}',
    nl: '{c} {n|nieuwe zet|nieuwe zetten}',
  },
  'ip.removedMoves': {
    en: '{c} {n|move|moves} removed',
    es: '{c} {n|jugada eliminada|jugadas eliminadas}',
    nl: '{c} {n|zet|zetten} verwijderd',
  },
  'ip.replaced': {
    en: 'Replaced with {c} {n|move|moves} from the file ({parts})',
    es: 'Reemplazado por {c} {n|jugada|jugadas} del archivo ({parts})',
    nl: 'Vervangen door {c} {n|zet|zetten} uit het bestand ({parts})',
  },
  'ip.moves': {
    en: '{c} {n|move|moves}',
    es: '{c} {n|jugada|jugadas}',
    nl: '{c} {n|zet|zetten}',
  },
  'ip.comments': {
    en: '{c} {n|comment|comments}',
    es: '{c} {n|comentario|comentarios}',
    nl: '{c} {n|commentaar|commentaren}',
  },
  'ip.drawings': {
    en: '{c} {n|arrow or circle|arrows and circles}',
    es: '{c} {n|flecha o círculo|flechas y círculos}',
    nl: '{c} {n|pijl of cirkel|pijlen en cirkels}',
  },
  'ip.symbols': {
    en: '{c} {n|symbol|symbols}',
    es: '{c} {n|símbolo|símbolos}',
    nl: '{c} {n|symbool|symbolen}',
  },
  'ip.added': {
    en: 'Added {parts}',
    es: 'Añadido: {parts}',
    nl: 'Toegevoegd: {parts}',
  },
  'ip.title': {
    en: 'Import a PGN into “{name}”',
    es: 'Importar un PGN en «{name}»',
    nl: 'Een PGN importeren in ‘{name}’',
  },
  'ip.modeAria': {
    en: 'What to do with the moves you have now',
    es: 'Qué hacer con las jugadas que ya tienes',
    nl: 'Wat te doen met de zetten die je nu hebt',
  },
  'ip.add': {
    en: 'Add to it',
    es: 'Añadir',
    nl: 'Toevoegen',
  },
  'ip.replace': {
    en: 'Replace it',
    es: 'Reemplazar',
    nl: 'Vervangen',
  },
  'ip.addHelp': {
    en: 'Paste a PGN or choose a file (a Lichess study, a Chessable or Chessbook export, ChessBase…). Moves you already have are kept; new lines are added, and comments and arrows or circles are filled in where they are missing.',
    es: 'Pega un PGN o elige un archivo (un estudio de Lichess, una exportación de Chessable o Chessbook, ChessBase…). Las jugadas que ya tienes se conservan; se añaden las líneas nuevas, y los comentarios, flechas y círculos se completan donde faltan.',
    nl: 'Plak een PGN of kies een bestand (een Lichess-studie, een export uit Chessable of Chessbook, ChessBase…). Zetten die je al hebt blijven; nieuwe varianten worden toegevoegd, en commentaren en pijlen of cirkels worden aangevuld waar ze ontbreken.',
  },
  'ip.replaceHelp': {
    en: 'The repertoire becomes what the file holds: its moves, comments, arrows and symbols. Moves that are not in the file are removed. Your notes on positions that stay, and the engine’s verdicts on moves that stay, are kept.',
    es: 'El repertorio pasa a ser lo que contiene el archivo: sus jugadas, comentarios, flechas y símbolos. Las jugadas que no están en el archivo se eliminan. Se conservan tus notas en las posiciones que quedan y los veredictos del motor sobre las jugadas que quedan.',
    nl: 'Het repertoire wordt wat het bestand bevat: de zetten, commentaren, pijlen en symbolen. Zetten die niet in het bestand staan worden verwijderd. Je notities bij stellingen die blijven, en de oordelen van de engine over zetten die blijven, worden bewaard.',
  },
  'ip.keepProgress': {
    en: 'Keep my training progress for the moves that stay',
    es: 'Conservar mi progreso de entrenamiento en las jugadas que quedan',
    nl: 'Mijn trainingsvoortgang bewaren voor de zetten die blijven',
  },
  'ip.remove': {
    en: 'Remove',
    es: 'Quitar',
    nl: 'Weghalen',
  },
  'ip.placeholder': {
    en: 'Paste a PGN here (Ctrl+V), or drop a file on this window…',
    es: 'Pega aquí un PGN (Ctrl+V) o suelta un archivo en esta ventana…',
    nl: 'Plak hier een PGN (Ctrl+V), of sleep een bestand naar dit venster…',
  },
  'ip.choose': {
    en: 'Choose file…',
    es: 'Elegir archivo…',
    nl: 'Bestand kiezen…',
  },
  'ip.paste': {
    en: 'Paste from clipboard',
    es: 'Pegar del portapapeles',
    nl: 'Plakken van klembord',
  },
  'ip.reading': {
    en: 'Reading…',
    es: 'Leyendo…',
    nl: 'Lezen…',
  },
  'ip.halfMoves': {
    en: '{c} half-moves',
    es: '{c} medias jugadas',
    nl: '{c} halve zetten',
  },
  'ip.inFile': {
    en: 'moves in the file',
    es: 'jugadas en el archivo',
    nl: 'zetten in het bestand',
  },
  'ip.new': {
    en: 'new',
    es: 'nuevas',
    nl: 'nieuw',
  },
  'ip.removed': {
    en: 'removed',
    es: 'eliminadas',
    nl: 'verwijderd',
  },
  'ip.keptTitle': {
    en: 'Your moves that stay and that you had already learned',
    es: 'Tus jugadas que quedan y que ya habías aprendido',
    nl: 'Je zetten die blijven en die je al had geleerd',
  },
  'ip.kept': {
    en: 'keep their progress',
    es: 'conservan su progreso',
    nl: 'houden hun voortgang',
  },
  'ip.readReplace': {
    en: '{c} {n|game|games} read in the file. You play {side} here, so its {side} moves are your training cards.',
    es: '{c} {n|partida leída|partidas leídas} en el archivo. Aquí juegas con {side}, así que sus jugadas de {side} son tus tarjetas de entrenamiento.',
    nl: '{c} {n|partij|partijen} gelezen in het bestand. Je speelt hier {side}, dus de zetten van {side} zijn je trainingskaarten.',
  },
  'ip.goes': {
    en: '{c} {n|move|moves} of your repertoire {n|is|are} not in the file and {n|goes|go}{learned}. Undo takes it all back right after.',
    es: '{c} {n|jugada|jugadas} de tu repertorio no {n|está|están} en el archivo y {n|desaparece|desaparecen}{learned}. Deshacer lo recupera todo justo después.',
    nl: '{c} {n|zet|zetten} van je repertoire {n|staat|staan} niet in het bestand en {n|verdwijnt|verdwijnen}{learned}. Ongedaan maken haalt het direct daarna allemaal terug.',
  },
  'ip.goesLearned': {
    en: ', with the progress of {c} {n|move|moves} you had learned',
    es: ', con el progreso de {c} {n|jugada que habías aprendido|jugadas que habías aprendido}',
    nl: ', met de voortgang van {c} {n|zet|zetten} die je had geleerd',
  },
  'ip.goodToKnow': {
    en: 'Good to know',
    es: 'Conviene saber',
    nl: 'Goed om te weten',
  },
  'ip.noMoves': {
    en: 'No chess moves found in this text. Is it a PGN?',
    es: 'No se encontraron jugadas de ajedrez en este texto. ¿Es un PGN?',
    nl: 'Geen schaakzetten gevonden in deze tekst. Is het een PGN?',
  },
  'ip.newMovesLabel': {
    en: 'new {n|move|moves}',
    es: '{n|jugada nueva|jugadas nuevas}',
    nl: '{n|nieuwe zet|nieuwe zetten}',
  },
  'ip.newComments': {
    en: 'new {n|comment|comments}',
    es: '{n|comentario nuevo|comentarios nuevos}',
    nl: '{n|nieuw commentaar|nieuwe commentaren}',
  },
  'ip.drawnTitle': {
    en: 'Drawn on the board, like on Lichess',
    es: 'Dibujados en el tablero, como en Lichess',
    nl: 'Op het bord getekend, zoals op Lichess',
  },
  'ip.arrows': {
    en: 'arrows & circles',
    es: 'flechas y círculos',
    nl: 'pijlen & cirkels',
  },
  'ip.symbolsTitle': {
    en: 'Annotation symbols such as !, ?! and ±',
    es: 'Símbolos de anotación como !, ?! y ±',
    nl: 'Annotatiesymbolen zoals !, ?! en ±',
  },
  'ip.symbolsLabel': {
    en: 'symbols',
    es: 'símbolos',
    nl: 'symbolen',
  },
  'ip.already': {
    en: 'already there',
    es: 'ya estaban',
    nl: 'al aanwezig',
  },
  'ip.readAdd': {
    en: '{c} {n|game|games} read in the file. You play {side} here, so the {side} moves that are added become training cards.',
    es: '{c} {n|partida leída|partidas leídas} en el archivo. Aquí juegas con {side}, así que las jugadas de {side} que se añaden se convierten en tarjetas de entrenamiento.',
    nl: '{c} {n|partij|partijen} gelezen in het bestand. Je speelt hier {side}, dus de zetten van {side} die erbij komen worden trainingskaarten.',
  },
  'ip.clashLabel': {
    en: 'Where you already play a different move',
    es: 'Donde ya juegas otra jugada',
    nl: 'Waar je al een andere zet speelt',
  },
  'ip.keepBoth': {
    en: '<b>Keep both</b>: the file’s {c} {n|move is|moves are} added next to yours; in training either counts as correct.',
    es: '<b>Conservar ambas</b>: se {n|añade|añaden} {c} {n|jugada|jugadas} del archivo junto a las tuyas; en el entrenamiento cualquiera cuenta como correcta.',
    nl: '<b>Beide houden</b>: {c} {n|zet|zetten} uit het bestand {n|wordt|worden} naast de jouwe toegevoegd; bij het trainen telt elk als goed.',
  },
  'ip.keepMine': {
    en: '<b>Keep only my move</b>: skip the file’s move and the lines after it.',
    es: '<b>Conservar solo mi jugada</b>: omitir la jugada del archivo y las líneas que siguen.',
    nl: '<b>Alleen mijn zet houden</b>: sla de zet uit het bestand en de varianten erna over.',
  },
  'ip.nothingNew': {
    en: 'Nothing new: everything in this file is already in your repertoire.',
    es: 'Nada nuevo: todo lo de este archivo ya está en tu repertorio.',
    nl: 'Niets nieuws: alles in dit bestand staat al in je repertoire.',
  },
  'ip.replaceWith': {
    en: 'Replace with {c} {n|move|moves}',
    es: 'Reemplazar por {c} {n|jugada|jugadas}',
    nl: 'Vervangen door {c} {n|zet|zetten}',
  },
  'ip.replaceBtn': {
    en: 'Replace',
    es: 'Reemplazar',
    nl: 'Vervangen',
  },
  'ip.addMoves': {
    en: 'Add {c} {n|move|moves}',
    es: 'Añadir {c} {n|jugada|jugadas}',
    nl: '{c} {n|zet|zetten} toevoegen',
  },
  'ip.addComments': {
    en: 'Add comments & symbols',
    es: 'Añadir comentarios y símbolos',
    nl: 'Commentaren & symbolen toevoegen',
  },
  'ip.addBtn': {
    en: 'Add',
    es: 'Añadir',
    nl: 'Toevoegen',
  },
  'ip.white': {
    en: 'White',
    es: 'blancas',
    nl: 'wit',
  },
  'ip.black': {
    en: 'Black',
    es: 'negras',
    nl: 'zwart',
  },
  'pgn.pass': {
    en: '{n} setup {n|line uses|lines use} a pass move ("--", how Chessable writes setups where the opponent does nothing); the moves after it were skipped',
    es: '{n} {n|línea de preparación usa|líneas de preparación usan} una jugada nula ("--", como Chessable escribe las posiciones en las que el rival no hace nada); se omitieron las jugadas posteriores',
    nl: '{n} {n|opzetvariant gebruikt|opzetvarianten gebruiken} een paszet ("--", zo schrijft Chessable opzetten waarin de tegenstander niets doet); de zetten daarna zijn overgeslagen',
  },
  'pgn.unreadable': {
    en: 'Unreadable or illegal moves were skipped: {moves}{times}',
    es: 'Se omitieron jugadas ilegibles o ilegales: {moves}{times}',
    nl: 'Onleesbare of onreglementaire zetten zijn overgeslagen: {moves}{times}',
  },
  'pgn.variant': {
    en: 'Skipped {n} {n|game|games} of another chess variant ({names})',
    es: 'Se {n|omitió|omitieron} {n} {n|partida|partidas} de otra variante de ajedrez ({names})',
    nl: '{n} {n|partij|partijen} van een andere schaakvariant overgeslagen ({names})',
  },
  'pgn.badstart': {
    en: 'Skipped {n} {n|game|games} with an invalid starting position',
    es: 'Se {n|omitió|omitieron} {n} {n|partida|partidas} con una posición inicial no válida',
    nl: '{n} {n|partij|partijen} met een ongeldige beginstelling overgeslagen',
  },
  'pgn.elsewhere': {
    en: 'Skipped {n} {n|game|games} that start from a position that is not in your repertoire',
    es: 'Se {n|omitió|omitieron} {n} {n|partida|partidas} que empiezan en una posición que no está en tu repertorio',
    nl: '{n} {n|partij|partijen} overgeslagen die beginnen in een stelling die niet in je repertoire staat',
  },
  'pgn.none': {
    en: 'No PGN games found.',
    es: 'No se encontraron partidas PGN.',
    nl: 'Geen PGN-partijen gevonden.',
  },
} satisfies Record<string, Entry>;
