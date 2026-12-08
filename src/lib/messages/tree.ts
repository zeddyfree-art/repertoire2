import type { Entry } from './entry';

/** Tree: the whole repertoire as a tree. */
export const tree = {
  'tv2.start': {
    en: 'Start',
    es: 'Inicio',
    nl: 'Begin',
  },
  'tv2.pruneTitle': {
    en: 'Prune branch {move}?',
    es: '¿Podar la rama {move}?',
    nl: 'Tak {move} snoeien?',
  },
  'tv2.pruneBody': {
    en: 'This removes <b>{moves}</b> {moves|move|moves}',
    es: 'Esto elimina <b>{moves}</b> {moves|jugada|jugadas}',
    nl: 'Dit verwijdert <b>{moves}</b> {moves|zet|zetten}',
  },
  'tv2.pruneEnd': {
    en: '. Positions you also reach through another move order are kept.',
    es: '. Las posiciones a las que también llegas por otro orden de jugadas se conservan.',
    nl: '. Stellingen die je ook via een andere zetvolgorde bereikt blijven bewaard.',
  },
  'tv2.prune': {
    en: 'Prune',
    es: 'Podar',
    nl: 'Snoeien',
  },
  'tv2.undoPruned': {
    en: 'pruned branch {san}',
    es: 'rama {san} podada',
    nl: 'tak {san} gesnoeid',
  },
  'tv2.pruned': {
    en: 'Branch pruned ({n} {n|move|moves})',
    es: 'Rama podada ({n} {n|jugada|jugadas})',
    nl: 'Tak gesnoeid ({n} {n|zet|zetten})',
  },
  'tv2.openTo': {
    en: 'Open to move',
    es: 'Abrir hasta la jugada',
    nl: 'Open tot zet',
  },
  'tv2.expand': {
    en: 'Expand all',
    es: 'Desplegar todo',
    nl: 'Alles uitklappen',
  },
  'tv2.all': {
    en: 'all',
    es: 'todo',
    nl: 'alles',
  },
  'tv2.collapseAll': {
    en: 'Collapse all',
    es: 'Plegar todo',
    nl: 'Alles inklappen',
  },
  'tv2.collapse': {
    en: 'collapse',
    es: 'plegar',
    nl: 'inklappen',
  },
  'tv2.highlight': {
    en: 'Highlight…',
    es: 'Resaltar…',
    nl: 'Markeren…',
  },
  'tv2.due': {
    en: 'Due for review',
    es: 'Pendientes de repaso',
    nl: 'Aan de beurt',
  },
  'tv2.flags': {
    en: 'Engine doubts (?!, ?, ??)',
    es: 'Dudas del motor (?!, ?, ??)',
    nl: 'Twijfels van de engine (?!, ?, ??)',
  },
  'tv2.rare': {
    en: 'Rare moves (<2%)',
    es: 'Jugadas raras (<2%)',
    nl: 'Zeldzame zetten (<2%)',
  },
  'tv2.gaps': {
    en: 'gaps',
    es: 'huecos',
    nl: 'gaten',
  },
  'tv2.namesTitle': {
    en: 'Opening names where a branch starts a named opening',
    es: 'Nombres de apertura donde una rama empieza una apertura con nombre',
    nl: 'Openingsnamen waar een tak een opening met een naam begint',
  },
  'tv2.names': {
    en: 'names',
    es: 'nombres',
    nl: 'namen',
  },
  'tv2.lr': {
    en: 'Left to right',
    es: 'De izquierda a derecha',
    nl: 'Van links naar rechts',
  },
  'tv2.td': {
    en: 'Top down',
    es: 'De arriba abajo',
    nl: 'Van boven naar beneden',
  },
  'tv2.zoomOut': {
    en: 'Zoom out (Ctrl + scroll, or pinch)',
    es: 'Alejar (Ctrl + rueda, o pellizcar)',
    nl: 'Uitzoomen (Ctrl + scrollen, of knijpen)',
  },
  'tv2.zoom100': {
    en: 'Back to 100%',
    es: 'Volver al 100%',
    nl: 'Terug naar 100%',
  },
  'tv2.zoomIn': {
    en: 'Zoom in (Ctrl + scroll, or pinch)',
    es: 'Acercar (Ctrl + rueda, o pellizcar)',
    nl: 'Inzoomen (Ctrl + scrollen, of knijpen)',
  },
  'tv2.fit': {
    en: 'Fit the whole tree',
    es: 'Ajustar todo el árbol',
    nl: 'De hele boom passend maken',
  },
  'tv2.empty': {
    en: 'This repertoire is still empty. Add moves in <b>Build</b> or import a PGN.',
    es: 'Este repertorio todavía está vacío. Añade jugadas en <b>Construir</b> o importa un PGN.',
    nl: 'Dit repertoire is nog leeg. Voeg zetten toe in <b>Bouwen</b> of importeer een PGN.',
  },
  'tv2.ghost': {
    en: 'Not prepared: {san} — played in {pct} of the games here{reach}. Click to open.',
    es: 'Sin preparar: {san}, jugada en el {pct} de las partidas aquí{reach}. Haz clic para abrir.',
    nl: 'Niet voorbereid: {san} — gespeeld in {pct} van de partijen hier{reach}. Klik om te openen.',
  },
  'tv2.ghostReach': {
    en: ', about {pct} of all your games (the share the Check counts)',
    es: ', cerca del {pct} de todas tus partidas (la parte que cuenta la Revisión)',
    nl: ', ongeveer {pct} van al je partijen (het aandeel dat de Controle telt)',
  },
  'tv2.helpDesktop': {
    en: 'Click a move to select it; double-click to open it on the build board. Hover over the tree to preview positions. Prune the selected branch with <k>Delete</k>.',
    es: 'Haz clic en una jugada para seleccionarla; doble clic para abrirla en el tablero de Construir. Pasa el ratón por el árbol para ver las posiciones. Poda la rama seleccionada con <k>Supr</k>.',
    nl: 'Klik op een zet om hem te selecteren; dubbelklik om hem op het bouwbord te openen. Beweeg over de boom om stellingen te bekijken. Snoei de geselecteerde tak met <k>Delete</k>.',
  },
  'tv2.helpTouch': {
    en: 'Tap a move to see its position, with what you can do there.',
    es: 'Toca una jugada para ver su posición y lo que puedes hacer allí.',
    nl: 'Tik op een zet om de stelling te zien, met wat je daar kunt doen.',
  },
  'tv2.legend': {
    en: 'Legend',
    es: 'Leyenda',
    nl: 'Legenda',
  },
  'tv2.lMine': {
    en: 'Your move (a training card)',
    es: 'Tu jugada (una tarjeta de entrenamiento)',
    nl: 'Jouw zet (een trainingskaart)',
  },
  'tv2.lOpp': {
    en: 'Opponent move · % = how often it is played',
    es: 'Jugada del rival · % = con qué frecuencia se juega',
    nl: 'Zet van de tegenstander · % = hoe vaak hij gespeeld wordt',
  },
  'tv2.lGap': {
    en: 'Gap: played often, not prepared',
    es: 'Hueco: se juega a menudo, sin preparar',
    nl: 'Gat: vaak gespeeld, niet voorbereid',
  },
  'tv2.lTransposition': {
    en: '↪ Transposition (continued elsewhere)',
    es: '↪ Transposición (continúa en otro sitio)',
    nl: '↪ Zetverwisseling (gaat elders verder)',
  },
  'tv2.lDue': {
    en: 'Due for review',
    es: 'Pendiente de repaso',
    nl: 'Aan de beurt',
  },
  'tv2.lThickness': {
    en: 'Line thickness = popularity (Lichess database)',
    es: 'Grosor de la línea = popularidad (base de datos de Lichess)',
    nl: 'Lijndikte = populariteit (Lichess-database)',
  },
  'tv2.yourMove': {
    en: 'your move',
    es: 'tu jugada',
    nl: 'jouw zet',
  },
  'tv2.opponent': {
    en: 'opponent',
    es: 'rival',
    nl: 'tegenstander',
  },
  'tv2.halfMoves': {
    en: '{n} half-moves',
    es: '{n} medias jugadas',
    nl: '{n} halve zetten',
  },
  'tv2.inBranch': {
    en: '{n} {n|move|moves} in branch',
    es: '{n} {n|jugada|jugadas} en la rama',
    nl: '{n} {n|zet|zetten} in de tak',
  },
  'tv2.cards': {
    en: '{n} cards',
    es: '{n} tarjetas',
    nl: '{n} kaarten',
  },
  'tv2.dueN': {
    en: '{n} due',
    es: '{n} {n|pendiente|pendientes}',
    nl: '{n} aan de beurt',
  },
  'tv2.played': {
    en: '{pct} played',
    es: '{pct} jugada',
    nl: '{pct} gespeeld',
  },
  'tv2.better': {
    en: 'better {san}',
    es: 'mejor {san}',
    nl: 'beter {san}',
  },
  'tv2.transposition': {
    en: 'transposition',
    es: 'transposición',
    nl: 'zetverwisseling',
  },
  'tv2.open': {
    en: 'Open on board',
    es: 'Abrir en el tablero',
    nl: 'Openen op het bord',
  },
  'tv2.pruneBranch': {
    en: 'Prune branch',
    es: 'Podar la rama',
    nl: 'Tak snoeien',
  },
} satisfies Record<string, Entry>;
