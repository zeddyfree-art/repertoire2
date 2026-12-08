import type { Entry } from './entry';

/** Build: the board, your moves, comments and notes. */
export const build = {
  'bv.undoDrawing': {
    en: 'drawing',
    es: 'dibujo',
    nl: 'tekening',
  },
  'bv.undoClear': {
    en: 'clear drawings',
    es: 'borrar dibujos',
    nl: 'tekeningen wissen',
  },
  'bv.cleared': {
    en: 'Drawings cleared',
    es: 'Dibujos borrados',
    nl: 'Tekeningen gewist',
  },
  'bv.undoSave': {
    en: 'save moves',
    es: 'guardar jugadas',
    nl: 'zetten bewaren',
  },
  'bv.replaced': {
    en: 'Move replaced',
    es: 'Jugada reemplazada',
    nl: 'Zet vervangen',
  },
  'bv.saved': {
    en: '{n} {n|move|moves} saved',
    es: '{n} {n|jugada guardada|jugadas guardadas}',
    nl: '{n} {n|zet|zetten} bewaard',
  },
  'bv.conflictTitle': {
    en: 'You already have a move here',
    es: 'Ya tienes una jugada aquí',
    nl: 'Je hebt hier al een zet',
  },
  'bv.conflictBody': {
    en: 'In this position you currently play <b>{names}</b>. Do you want to play <b>{san}</b> instead, or keep both? One fixed move per position makes a repertoire easier to train.',
    es: 'En esta posición ahora juegas <b>{names}</b>. ¿Quieres jugar <b>{san}</b> en su lugar o conservar ambas? Una jugada fija por posición hace que un repertorio sea más fácil de entrenar.',
    nl: 'In deze stelling speel je nu <b>{names}</b>. Wil je in plaats daarvan <b>{san}</b> spelen, of beide houden? Eén vaste zet per stelling maakt een repertoire makkelijker te trainen.',
  },
  'bv.keepBoth': {
    en: 'Keep both',
    es: 'Conservar ambas',
    nl: 'Beide houden',
  },
  'bv.replaceWith': {
    en: 'Replace {names} with {san}',
    es: 'Reemplazar {names} por {san}',
    nl: '{names} vervangen door {san}',
  },
  'bv.deleteTitle': {
    en: 'Delete {san}?',
    es: '¿Eliminar {san}?',
    nl: '{san} verwijderen?',
  },
  'bv.deleteBody': {
    en: 'This removes <b>{moves}</b> {moves|move|moves} (the move and everything after it)',
    es: 'Esto elimina <b>{moves}</b> {moves|jugada|jugadas} (la jugada y todo lo que sigue)',
    nl: 'Dit verwijdert <b>{moves}</b> {moves|zet|zetten} (de zet en alles erna)',
  },
  'bv.deleteCards': {
    en: ' and <b>{cards}</b> training {cards|card|cards}',
    es: ' y <b>{cards}</b> {cards|tarjeta|tarjetas} de entrenamiento',
    nl: ' en <b>{cards}</b> {cards|trainingskaart|trainingskaarten}',
  },
  'bv.deleteEnd': {
    en: '. Positions you also reach through another move order are kept. You can undo this.',
    es: '. Las posiciones a las que también llegas por otro orden de jugadas se conservan. Puedes deshacerlo.',
    nl: '. Stellingen die je ook via een andere zetvolgorde bereikt blijven bewaard. Je kunt dit ongedaan maken.',
  },
  'bv.delete': {
    en: 'Delete',
    es: 'Eliminar',
    nl: 'Verwijderen',
  },
  'bv.undoDeleted': {
    en: '{san} deleted',
    es: '{san} eliminada',
    nl: '{san} verwijderd',
  },
  'bv.deletedToast': {
    en: 'Deleted {san} and everything after it ({n} {n|move|moves})',
    es: '{san} eliminada con todo lo que sigue ({n} {n|jugada|jugadas})',
    nl: '{san} en alles erna verwijderd ({n} {n|zet|zetten})',
  },
  'bv.first': {
    en: 'Start (Home)',
    es: 'Inicio (Inicio)',
    nl: 'Begin (Home)',
  },
  'bv.back': {
    en: 'Back (←)',
    es: 'Atrás (←)',
    nl: 'Terug (←)',
  },
  'bv.forward': {
    en: 'Forward (→)',
    es: 'Adelante (→)',
    nl: 'Vooruit (→)',
  },
  'bv.last': {
    en: 'End (End)',
    es: 'Final (Fin)',
    nl: 'Einde (End)',
  },
  'bv.legendTitle': {
    en: 'Prepared moves are drawn in the colour of the side that plays them, under the pieces',
    us: 'Prepared moves are drawn in the color of the side that plays them, under the pieces',
    es: 'Las jugadas preparadas se dibujan con el color del bando que las juega, bajo las piezas',
    nl: 'Voorbereide zetten worden getekend in de kleur van de kant die ze speelt, onder de stukken',
  },
  'bv.white': {
    en: 'White',
    es: 'Blancas',
    nl: 'Wit',
  },
  'bv.black': {
    en: 'Black',
    es: 'Negras',
    nl: 'Zwart',
  },
  'bv.engine': {
    en: 'engine',
    es: 'motor',
    nl: 'engine',
  },
  'bv.hideDrawings': {
    en: 'Hide arrows and circles',
    es: 'Ocultar flechas y círculos',
    nl: 'Pijlen en cirkels verbergen',
  },
  'bv.showDrawings': {
    en: 'Show arrows and circles',
    es: 'Mostrar flechas y círculos',
    nl: 'Pijlen en cirkels tonen',
  },
  'bv.clearTitle': {
    en: 'Clear the arrows and circles on this position',
    es: 'Borrar las flechas y círculos de esta posición',
    nl: 'De pijlen en cirkels op deze stelling wissen',
  },
  'bv.flip': {
    en: 'Flip board (f)',
    es: 'Girar el tablero (f)',
    nl: 'Bord draaien (f)',
  },
  'bv.yourMove': {
    en: 'Your move',
    es: 'Tu jugada',
    nl: 'Jij bent aan zet',
  },
  'bv.oppToMove': {
    en: 'Opponent to move',
    es: 'Juega el rival',
    nl: 'Tegenstander aan zet',
  },
  'bv.trainTitle': {
    en: 'Train the branch that starts here',
    es: 'Entrenar la rama que empieza aquí',
    nl: 'De tak trainen die hier begint',
  },
  'bv.saveFirst': {
    en: 'Save this line first',
    es: 'Guarda antes esta línea',
    nl: 'Bewaar deze variant eerst',
  },
  'bv.trainHere': {
    en: 'Train from here',
    es: 'Entrenar desde aquí',
    nl: 'Hiervandaan trainen',
  },
  'bv.playTitle': {
    en: 'Play a practice game from this position',
    es: 'Jugar una partida de práctica desde esta posición',
    nl: 'Een oefenpartij spelen vanuit deze stelling',
  },
  'bv.playHere': {
    en: 'Play from here',
    es: 'Jugar desde aquí',
    nl: 'Hiervandaan spelen',
  },
  'bv.importTitle': {
    en: 'Import a PGN (paste or file): add its lines, or replace the repertoire with it',
    es: 'Importar un PGN (pegado o archivo): añadir sus líneas o reemplazar el repertorio con él',
    nl: 'Een PGN importeren (plakken of bestand): de varianten toevoegen, of het repertoire ermee vervangen',
  },
  'bv.import': {
    en: 'Import PGN',
    es: 'Importar PGN',
    nl: 'PGN importeren',
  },
  'bv.newMoves': {
    en: '{n} new {n|move|moves}',
    es: '{n} {n|jugada nueva|jugadas nuevas}',
    nl: '{n} {n|nieuwe zet|nieuwe zetten}',
  },
  'bv.notYet': {
    en: 'Not in your repertoire yet',
    es: 'Aún no está en tu repertorio',
    nl: 'Nog niet in je repertoire',
  },
  'bv.discard': {
    en: 'Discard',
    es: 'Descartar',
    nl: 'Weggooien',
  },
  'bv.save': {
    en: 'Save',
    es: 'Guardar',
    nl: 'Bewaren',
  },
  'bv.yourMoveHere': {
    en: 'Your move in this position',
    es: 'Tu jugada en esta posición',
    nl: 'Jouw zet in deze stelling',
  },
  'bv.replies': {
    en: 'Prepared replies to the opponent',
    es: 'Respuestas preparadas al rival',
    nl: 'Voorbereide antwoorden op de tegenstander',
  },
  'bv.lichessGames': {
    en: 'Lichess games',
    es: 'Partidas de Lichess',
    nl: 'Lichess-partijen',
  },
  'bv.masters': {
    en: 'Masters',
    es: 'Maestros',
    nl: 'Meesters',
  },
  'bv.engineTab': {
    en: 'Engine',
    es: 'Motor',
    nl: 'Engine',
  },
  'bv.keys': {
    en: '<k>←</k> <k>→</k> move through the line · <k>Enter</k> save · <k>Esc</k> discard · <k>f</k> flip board · <k>Ctrl</k>+<k>Z</k> undo',
    es: '<k>←</k> <k>→</k> recorrer la línea · <k>Enter</k> guardar · <k>Esc</k> descartar · <k>f</k> girar el tablero · <k>Ctrl</k>+<k>Z</k> deshacer',
    nl: '<k>←</k> <k>→</k> door de variant · <k>Enter</k> bewaren · <k>Esc</k> weggooien · <k>f</k> bord draaien · <k>Ctrl</k>+<k>Z</k> ongedaan maken',
  },
  'bv.draw': {
    en: 'Draw on the board like on Lichess: right-click and drag for an arrow, right-click a square for a circle (with <k>Shift</k> red, <k>Alt</k> blue). They are saved with the position.',
    es: 'Dibuja en el tablero como en Lichess: clic derecho y arrastrar para una flecha, clic derecho en una casilla para un círculo (con <k>Shift</k> rojo, <k>Alt</k> azul). Se guardan con la posición.',
    nl: 'Teken op het bord zoals op Lichess: rechtsklik en sleep voor een pijl, rechtsklik op een veld voor een cirkel (met <k>Shift</k> rood, <k>Alt</k> blauw). Ze worden met de stelling bewaard.',
  },
  'bv.arrows': {
    en: 'The app\'s own arrows: your prepared moves in white or black, and {key} gaps in orange-red — replies played in {pct}% or more of the database games that you have not prepared (thicker = played more often).',
    es: 'Las flechas propias de la app: tus jugadas preparadas en blanco o negro, y {key} los huecos en rojo anaranjado: respuestas jugadas en el {pct}% o más de las partidas de la base de datos que no has preparado (más gruesa = se juega más).',
    nl: 'De eigen pijlen van de app: je voorbereide zetten in wit of zwart, en {key} gaten in oranjerood — antwoorden die in {pct}% of meer van de databasepartijen gespeeld worden en die je niet hebt voorbereid (dikker = vaker gespeeld).',
  },
  'bv.emptyLine': {
    en: 'Play a move on the board, or click a move in the database below.',
    es: 'Juega una jugada en el tablero o haz clic en una jugada de la base de datos de abajo.',
    nl: 'Speel een zet op het bord, of klik op een zet in de database hieronder.',
  },
  'bv.move': {
    en: 'Move',
    es: 'Jugada',
    nl: 'Zet',
  },
  'bv.position': {
    en: 'Position',
    es: 'Posición',
    nl: 'Stelling',
  },
  'bv.emptyRoot': {
    en: 'Empty so far. Play the opponent’s first moves you want to prepare against.',
    es: 'Vacío por ahora. Juega las primeras jugadas del rival contra las que te quieres preparar.',
    nl: 'Nog leeg. Speel de eerste zetten van de tegenstander waartegen je je wilt voorbereiden.',
  },
  'bv.emptyMine': {
    en: 'No move chosen yet. Play your move on the board or pick one from the database.',
    es: 'Aún no has elegido jugada. Juega tu jugada en el tablero o elige una de la base de datos.',
    nl: 'Nog geen zet gekozen. Speel je zet op het bord of kies er een uit de database.',
  },
  'bv.emptyEnd': {
    en: 'Your preparation ends here. Add the most common replies (look for “gap” in the database).',
    es: 'Tu preparación termina aquí. Añade las respuestas más comunes (busca «hueco» en la base de datos).',
    nl: 'Je voorbereiding houdt hier op. Voeg de meest gespeelde antwoorden toe (zoek naar ‘gat’ in de database).',
  },
  'bv.several': {
    en: 'You have {n} moves here. In training each of them counts as correct; use ★ to make one the main move and delete the others if you want to prune.',
    es: 'Tienes {n} jugadas aquí. En el entrenamiento cualquiera cuenta como correcta; usa ★ para hacer de una la jugada principal y elimina las demás si quieres podar.',
    nl: 'Je hebt hier {n} zetten. Bij het trainen telt elk ervan als goed; gebruik ★ om er één de hoofdzet te maken en verwijder de andere als je wilt snoeien.',
  },
  'bv.playThis': {
    en: 'Play this move',
    es: 'Jugar esta jugada',
    nl: 'Deze zet spelen',
  },
  'bv.engineWorse': {
    en: 'Engine: {pawns} pawns worse than {best}',
    es: 'Motor: {pawns} peones peor que {best}',
    nl: 'Engine: {pawns} pion slechter dan {best}',
  },
  'bv.halfMoves': {
    en: '{n} half-moves in this branch',
    es: '{n} medias jugadas en esta rama',
    nl: '{n} halve zetten in deze tak',
  },
  'bv.lineEnd': {
    en: 'line end',
    es: 'fin de línea',
    nl: 'einde variant',
  },
  'bv.moves': {
    en: '{n} {n|move|moves}',
    es: '{n} {n|jugada|jugadas}',
    nl: '{n} {n|zet|zetten}',
  },
  'bv.better': {
    en: 'better: {san}',
    es: 'mejor: {san}',
    nl: 'beter: {san}',
  },
  'bv.makeMain': {
    en: 'Make main move (move to top)',
    es: 'Hacer jugada principal (subir arriba)',
    nl: 'Hoofdzet maken (naar boven)',
  },
  'bv.undoReorder': {
    en: 'reorder',
    es: 'reordenar',
    nl: 'volgorde',
  },
  'bv.comment': {
    en: 'Comment',
    es: 'Comentario',
    nl: 'Commentaar',
  },
  'bv.undoComment': {
    en: 'comment',
    es: 'comentario',
    nl: 'commentaar',
  },
  'bv.undoSymbol': {
    en: 'symbol',
    es: 'símbolo',
    nl: 'symbool',
  },
  'bv.deleteMoveTitle': {
    en: 'Delete this move and everything after it',
    es: 'Eliminar esta jugada y todo lo que sigue',
    nl: 'Deze zet en alles erna verwijderen',
  },
  'bv.commentPlaceholder': {
    en: 'Idea behind the move, plan, trap…',
    es: 'Idea de la jugada, plan, trampa…',
    nl: 'Idee achter de zet, plan, valstrik…',
  },
  'bv.less': {
    en: 'Show less',
    es: 'Mostrar menos',
    nl: 'Minder tonen',
  },
  'bv.more': {
    en: 'Show more',
    es: 'Mostrar más',
    nl: 'Meer tonen',
  },
  'bv.symbolsTitle': {
    en: 'Annotation symbols: !, ?!, ±, …',
    es: 'Símbolos de anotación: !, ?!, ±, …',
    nl: 'Annotatiesymbolen: !, ?!, ±, …',
  },
  'bv.editComment': {
    en: 'Edit this comment',
    es: 'Editar este comentario',
    nl: 'Dit commentaar bewerken',
  },
  'bv.commentMove': {
    en: 'Comment on this move',
    es: 'Comentar esta jugada',
    nl: 'Commentaar bij deze zet',
  },
  'bv.edit': {
    en: 'Edit',
    es: 'Editar',
    nl: 'Bewerken',
  },
  'bv.addComment': {
    en: 'Add comment',
    es: 'Añadir comentario',
    nl: 'Commentaar toevoegen',
  },
  'bv.noteFor': {
    en: 'Note for this position',
    es: 'Nota para esta posición',
    nl: 'Notitie bij deze stelling',
  },
  'bv.notePlaceholder': {
    en: 'Plans, pawn structure, typical manoeuvres…',
    us: 'Plans, pawn structure, typical maneuvers…',
    es: 'Planes, estructura de peones, maniobras típicas…',
    nl: 'Plannen, pionnenstructuur, typische manoeuvres…',
  },
} satisfies Record<string, Entry>;
