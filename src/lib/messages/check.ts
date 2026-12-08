import type { Entry } from './entry';

/** Check: gaps, line ends, rare lines and the engine check, and going through them on the board. */
export const check = {
  'note.prepared': {
    en: 'prepared',
    es: 'preparada',
    nl: 'voorbereid',
  },
  'note.partial': {
    en: 'reply added, your answer is still missing',
    es: 'respuesta añadida, aún falta tu contestación',
    nl: 'antwoord toegevoegd, jouw zet ontbreekt nog',
  },
  'note.extended': {
    en: 'extended',
    es: 'ampliada',
    nl: 'uitgebreid',
  },
  'note.changed': {
    en: 'move changed',
    es: 'jugada cambiada',
    nl: 'zet veranderd',
  },
  'note.added': {
    en: '{move} added',
    es: '{move} añadida',
    nl: '{move} toegevoegd',
  },
  'note.fine': {
    en: 'fine after a new check',
    es: 'bien tras una nueva comprobación',
    nl: 'in orde na een nieuwe controle',
  },
  'note.deleted': {
    en: 'deleted',
    es: 'eliminada',
    nl: 'verwijderd',
  },
  'note.kept': {
    en: 'kept',
    es: 'conservada',
    nl: 'bewaard',
  },
  'note.shortened': {
    en: 'shortened',
    es: 'acortada',
    nl: 'ingekort',
  },
  'ck.ofGames': {
    en: '{p} of your games',
    es: '{p} de tus partidas',
    nl: '{p} van je partijen',
  },
  'ck.notInDb': {
    en: 'not in the database',
    es: 'no está en la base de datos',
    nl: 'niet in de database',
  },
  'ck.moves': {
    en: '{n} {n|move|moves}',
    es: '{n} {n|jugada|jugadas}',
    nl: '{n} {n|zet|zetten}',
  },
  'ck.endsAfter': {
    en: 'ends after {move}',
    es: 'termina después de {move}',
    nl: 'eindigt na {move}',
  },
  'ck.better': {
    en: '· better {move}',
    es: '· mejor {move}',
    nl: '· beter {move}',
  },
  'ck.partly': {
    en: 'partly done',
    es: 'hecho en parte',
    nl: 'deels gedaan',
  },
  'ck.kGaps': {
    en: 'Missing reply',
    es: 'Respuesta que falta',
    nl: 'Ontbrekend antwoord',
  },
  'ck.kEnds': {
    en: 'Line that ends early',
    es: 'Línea que termina pronto',
    nl: 'Lijn die vroeg eindigt',
  },
  'ck.kEngine': {
    en: 'Dubious move',
    es: 'Jugada dudosa',
    nl: 'Twijfelachtige zet',
  },
  'ck.kTrim': {
    en: 'Rare line',
    es: 'Línea rara',
    nl: 'Zeldzame lijn',
  },
  'ck.deletedToast': {
    en: '{move} and what follows deleted',
    es: '{move} y lo que sigue, eliminados',
    nl: '{move} en wat volgt verwijderd',
  },
  'ck.nOf': {
    en: '{kind} {i} of {n}',
    es: '{kind} {i} de {n}',
    nl: '{kind} {i} van {n}',
  },
  'ck.done': {
    en: '· {n} done',
    es: '· {n} {n|hecha|hechas}',
    nl: '· {n} gedaan',
  },
  'ck.stopTitle': {
    en: 'Stop going through the list',
    es: 'Dejar de recorrer la lista',
    nl: 'Stoppen met de lijst doorlopen',
  },
  'ck.deleteTitle': {
    en: 'Delete {move} and the moves after it (Undo is possible)',
    es: 'Eliminar {move} y las jugadas siguientes (se puede deshacer)',
    nl: '{move} en de zetten erna verwijderen (ongedaan maken kan)',
  },
  'ck.deleteBranch': {
    en: 'Delete branch',
    es: 'Eliminar rama',
    nl: 'Tak verwijderen',
  },
  'ck.keepTitle': {
    en: 'Rare, but you want it: an important line, a trap, a critical try',
    es: 'Rara, pero la quieres: una línea importante, una trampa, un intento crítico',
    nl: 'Zeldzaam, maar je wilt hem: een belangrijke lijn, een valstrik, een kritieke poging',
  },
  'ck.kept': {
    en: 'Kept ✓',
    es: 'Conservada ✓',
    nl: 'Bewaard ✓',
  },
  'ck.keepIt': {
    en: 'Keep it',
    es: 'Conservarla',
    nl: 'Bewaren',
  },
  'ck.orChange': {
    en: 'or change it on the board',
    es: 'o cámbiala en el tablero',
    nl: 'of verander hem op het bord',
  },
  'ck.prev': {
    en: 'Previous',
    es: 'Anterior',
    nl: 'Vorige',
  },
  'ck.next': {
    en: 'Next',
    es: 'Siguiente',
    nl: 'Volgende',
  },
  'ck.skipTitle': {
    en: 'Skip the ones you have done',
    es: 'Saltar las que ya hiciste',
    nl: 'Sla over wat je al deed',
  },
  'ck.nextTodo': {
    en: 'Next to do',
    es: 'Siguiente pendiente',
    nl: 'Volgende te doen',
  },
  'ck.allResults': {
    en: 'All results',
    es: 'Todos los resultados',
    nl: 'Alle resultaten',
  },
  'au.aria': {
    en: 'Preparation check overview',
    es: 'Resumen de la comprobación de la preparación',
    nl: 'Overzicht van de controle van je voorbereiding',
  },
  'au.gapsFound': {
    en: 'GAPS FOUND',
    es: 'HUECOS ENCONTRADOS',
    nl: 'GATEN GEVONDEN',
  },
  'au.lastLichess': {
    en: 'Last Lichess check',
    es: 'Última comprobación con Lichess',
    nl: 'Laatste controle met Lichess',
  },
  'au.notYet': {
    en: 'Not checked yet',
    es: 'Aún sin comprobar',
    nl: 'Nog niet gecontroleerd',
  },
  'au.engineIssues': {
    en: 'ENGINE ISSUES',
    es: 'PROBLEMAS DEL MOTOR',
    nl: 'ENGINE-PROBLEMEN',
  },
  'au.savedEval': {
    en: 'Saved evaluation',
    es: 'Evaluación guardada',
    nl: 'Bewaarde evaluatie',
  },
  'au.lineEnds': {
    en: 'LINE ENDS',
    es: 'FINALES DE LÍNEA',
    nl: 'EINDES VAN LIJNEN',
  },
  'au.prepared': {
    en: 'Prepared continuations',
    es: 'Continuaciones preparadas',
    nl: 'Voorbereide voortzettingen',
  },
  'au.gapsTitle': {
    en: 'Gaps in your preparation',
    es: 'Huecos en tu preparación',
    nl: 'Gaten in je voorbereiding',
  },
  'au.help1': {
    en: 'Walks through your repertoire and compares every position where the opponent is to move with what is actually played in the Lichess database (filters of <b>{name}</b>). You see which replies you are still missing, sorted by how often you will meet them.',
    es: 'Recorre tu repertorio y compara cada posición en la que mueve el rival con lo que realmente se juega en la base de datos de Lichess (filtros de <b>{name}</b>). Verás qué respuestas aún te faltan, ordenadas por la frecuencia con que te las encontrarás.',
    nl: 'Loopt je repertoire door en vergelijkt elke stelling waarin de tegenstander aan zet is met wat er echt gespeeld wordt in de database van Lichess (filters van <b>{name}</b>). Je ziet welke antwoorden je nog mist, gesorteerd op hoe vaak je ze tegenkomt.',
  },
  'au.help2': {
    en: 'The percentage is <b>of all your games with {side}</b> (like Chessbook): the shares of the opponent’s moves multiplied along the line. A reply played 10% of the time, in a position you reach in 20% of your games, counts as 2%. The red boxes in the Tree and on the build board look at one position at a time instead: a reply played in at least 5% of the games from that position (tick the option below to see those here too).',
    es: 'El porcentaje es <b>de todas tus partidas con {side}</b> (como en Chessbook): las proporciones de las jugadas del rival multiplicadas a lo largo de la línea. Una respuesta jugada el 10% de las veces, en una posición a la que llegas en el 20% de tus partidas, cuenta como 2%. Los recuadros rojos en el Árbol y en el tablero de construcción miran en cambio una posición cada vez: una respuesta jugada en al menos el 5% de las partidas desde esa posición (marca la opción de abajo para verlas también aquí).',
    nl: 'Het percentage is <b>van al je partijen met {side}</b> (zoals bij Chessbook): de aandelen van de zetten van de tegenstander, vermenigvuldigd langs de lijn. Een antwoord dat 10% van de keren gespeeld wordt, in een stelling die je in 20% van je partijen bereikt, telt als 2%. De rode vakjes in de Boom en op het bouwbord kijken juist naar één stelling tegelijk: een antwoord dat in minstens 5% van de partijen vanuit die stelling gespeeld wordt (vink de optie hieronder aan om die hier ook te zien).',
  },
  'au.ignore': {
    en: 'Ignore what occurs in less than',
    es: 'Ignorar lo que ocurre en menos del',
    nl: 'Negeer wat voorkomt in minder dan',
  },
  'au.ofGames': {
    en: 'of your games',
    es: 'de tus partidas',
    nl: 'van je partijen',
  },
  'au.local': {
    en: 'Also every reply played in {share} or more of the games <b>from a position you reach in at least {min}</b> of your games — the rule of the red boxes in the Tree and the build board, so they match here. Such a reply can itself be rarer than {min} of your games.',
    es: 'También cada respuesta jugada en el {share} o más de las partidas <b>desde una posición a la que llegas en al menos el {min}</b> de tus partidas — la regla de los recuadros rojos en el Árbol y el tablero de construcción, para que coincidan aquí. Una respuesta así puede ser en sí más rara que el {min} de tus partidas.',
    nl: 'Ook elk antwoord dat in {share} of meer van de partijen gespeeld wordt <b>vanuit een stelling die je in minstens {min}</b> van je partijen bereikt — de regel van de rode vakjes in de Boom en op het bouwbord, zodat ze hier overeenkomen. Zo’n antwoord kan zelf zeldzamer zijn dan {min} van je partijen.',
  },
  'au.stop': {
    en: 'Stop',
    es: 'Detener',
    nl: 'Stoppen',
  },
  'au.checked': {
    en: '{n} positions checked',
    es: '{n} posiciones comprobadas',
    nl: '{n} stellingen gecontroleerd',
  },
  'au.asked': {
    en: ' ({n} asked from Lichess)',
    es: ' ({n} consultadas a Lichess)',
    nl: ' ({n} opgevraagd bij Lichess)',
  },
  'au.findAgain': {
    en: 'Find gaps again',
    es: 'Buscar huecos de nuevo',
    nl: 'Opnieuw gaten zoeken',
  },
  'au.find': {
    en: 'Find gaps',
    es: 'Buscar huecos',
    nl: 'Gaten zoeken',
  },
  'au.staleRep': {
    en: 'You changed this repertoire since this search (✓ shows what you dealt with). When you are done, search again to see where it stands now, including deeper in what you added.',
    es: 'Cambiaste este repertorio desde esta búsqueda (✓ muestra lo que ya resolviste). Cuando termines, busca de nuevo para ver cómo está ahora, también más a fondo en lo que añadiste.',
    nl: 'Je hebt dit repertoire veranderd sinds deze zoektocht (✓ toont wat je hebt afgehandeld). Zoek opnieuw als je klaar bent om te zien hoe het er nu voor staat, ook dieper in wat je toevoegde.',
  },
  'au.staleUnknown': {
    en: 'This search was made before the app kept track of changes. Search again to be sure it is up to date.',
    es: 'Esta búsqueda se hizo antes de que la app registrara los cambios. Busca de nuevo para asegurarte de que está al día.',
    nl: 'Deze zoektocht is gedaan voordat de app wijzigingen bijhield. Zoek opnieuw om zeker te zijn dat hij actueel is.',
  },
  'au.staleFilters': {
    en: '{name}’s Lichess filters (ratings, time controls) changed since this search. Search again to use them.',
    es: 'Los filtros de Lichess de {name} (ratings, ritmos) cambiaron desde esta búsqueda. Busca de nuevo para usarlos.',
    nl: 'De Lichess-filters van {name} (ratings, tijdsindelingen) zijn veranderd sinds deze zoektocht. Zoek opnieuw om ze te gebruiken.',
  },
  'au.staleLower': {
    en: 'These results go down to {a} of your games. Search again to go down to {b}.',
    es: 'Estos resultados llegan hasta el {a} de tus partidas. Busca de nuevo para llegar hasta el {b}.',
    nl: 'Deze resultaten gaan tot {a} van je partijen. Zoek opnieuw om tot {b} te gaan.',
  },
  'au.staleLocal': {
    en: 'This search did not yet look for replies common in a position you reach often ({share} there). Search again to include them.',
    es: 'Esta búsqueda aún no buscó respuestas comunes en una posición a la que llegas a menudo ({share} allí). Busca de nuevo para incluirlas.',
    nl: 'Deze zoektocht keek nog niet naar antwoorden die gebruikelijk zijn in een stelling die je vaak bereikt ({share} daar). Zoek opnieuw om ze mee te nemen.',
  },
  'au.freshGaps': {
    en: 'Up to date: you have not changed this repertoire since this search.',
    es: 'Al día: no has cambiado este repertorio desde esta búsqueda.',
    nl: 'Actueel: je hebt dit repertoire niet veranderd sinds deze zoektocht.',
  },
  'au.howGaps': {
    en: 'The search always walks your whole repertoire; positions this device looked up in the last 30 days come from its cache, so only new ones are asked from Lichess.',
    es: 'La búsqueda siempre recorre todo tu repertorio; las posiciones que este dispositivo consultó en los últimos 30 días salen de su caché, así que solo las nuevas se consultan a Lichess.',
    nl: 'De zoektocht loopt altijd je hele repertoire door; stellingen die dit apparaat de afgelopen 30 dagen opzocht komen uit de cache, dus alleen nieuwe worden bij Lichess opgevraagd.',
  },
  'au.needsLogin': {
    en: 'This needs your Lichess account to be connected.',
    es: 'Para esto hace falta conectar tu cuenta de Lichess.',
    nl: 'Hiervoor moet je Lichess-account gekoppeld zijn.',
  },
  'au.loginBtn': {
    en: 'Log in with Lichess',
    es: 'Iniciar sesión con Lichess',
    nl: 'Inloggen met Lichess',
  },
  'au.settings': {
    en: 'Settings',
    es: 'Ajustes',
    nl: 'Instellingen',
  },
  'au.coverage': {
    en: 'of your games stay inside your preparation until your lines end · {n} positions checked',
    es: 'de tus partidas se quedan dentro de tu preparación hasta que terminan tus líneas · {n} posiciones comprobadas',
    nl: 'van je partijen blijft binnen je voorbereiding tot je lijnen eindigen · {n} stellingen gecontroleerd',
  },
  'au.atCheck': {
    en: ' · {n}% at the check, the rest is what you added since',
    es: ' · {n}% en la comprobación, el resto es lo que añadiste después',
    nl: ' · {n}% bij de controle, de rest is wat je sindsdien toevoegde',
  },
  'au.missing': {
    en: 'Missing replies ({n}{done})',
    es: 'Respuestas que faltan ({n}{done})',
    nl: 'Ontbrekende antwoorden ({n}{done})',
  },
  'au.doneN': {
    en: ' · {n} done',
    es: ' · {n} {n|hecha|hechas}',
    nl: ' · {n} gedaan',
  },
  'au.hideDone': {
    en: 'hide done',
    es: 'ocultar hechas',
    nl: 'gedane verbergen',
  },
  'au.found': {
    en: 'Found {ago}, from {p} of your games{lookups}. Click one to open it on the board; the board then takes you to the next. ✓ means your repertoire now has the reply and your answer.',
    es: 'Encontradas {ago}, desde el {p} de tus partidas{lookups}. Haz clic en una para abrirla en el tablero; luego el tablero te lleva a la siguiente. ✓ significa que tu repertorio ya tiene la respuesta y tu contestación.',
    nl: 'Gevonden {ago}, vanaf {p} van je partijen{lookups}. Klik er een aan om hem op het bord te openen; het bord brengt je daarna naar de volgende. ✓ betekent dat je repertoire nu het antwoord én jouw zet heeft.',
  },
  'au.lookups': {
    en: ' ({n} positions, {k} of them asked from Lichess)',
    es: ' ({n} posiciones, {k} de ellas consultadas a Lichess)',
    nl: ' ({n} stellingen, waarvan {k} opgevraagd bij Lichess)',
  },
  'au.noGaps': {
    en: 'No gaps above the threshold. Nice!',
    es: 'No hay huecos por encima del umbral. ¡Bien!',
    nl: 'Geen gaten boven de drempel. Mooi!',
  },
  'au.openGapTitle': {
    en: 'Open this position to add a reply',
    es: 'Abre esta posición para añadir una respuesta',
    nl: 'Open deze stelling om een antwoord toe te voegen',
  },
  'au.localTitle': {
    en: '{p} of your games: played in {share} of the games from a position you reach in {reach} of yours',
    es: '{p} de tus partidas: jugada en el {share} de las partidas desde una posición a la que llegas en el {reach} de las tuyas',
    nl: '{p} van je partijen: gespeeld in {share} van de partijen vanuit een stelling die je in {reach} van de jouwe bereikt',
  },
  'au.here': {
    en: '{p} here',
    es: '{p} aquí',
    nl: '{p} hier',
  },
  'au.orders': {
    en: ' · {n} move orders',
    es: ' · {n} órdenes de jugadas',
    nl: ' · {n} zetvolgordes',
  },
  'au.endsTitle': {
    en: 'Lines that end early',
    es: 'Líneas que terminan pronto',
    nl: 'Lijnen die vroeg eindigen',
  },
  'au.extendedN': {
    en: ' ({n} extended)',
    es: ' ({n} {n|ampliada|ampliadas})',
    nl: ' ({n} uitgebreid)',
  },
  'au.endsHelp': {
    en: 'Your preparation stops here while many games continue. Not a problem, but you may want to go further.',
    es: 'Tu preparación se detiene aquí mientras muchas partidas continúan. No es un problema, pero quizá quieras ir más allá.',
    nl: 'Je voorbereiding stopt hier terwijl veel partijen doorgaan. Geen probleem, maar misschien wil je verder gaan.',
  },
  'au.trimTitle': {
    en: 'Rare lines to trim',
    es: 'Líneas raras para recortar',
    nl: 'Zeldzame lijnen om te snoeien',
  },
  'au.trimHelp': {
    en: 'The reverse of a gap: replies you prepared that you meet in fewer than {p} of your games, with everything after them — each costs training time. The biggest first. Click one to look at it on the board and change it there; <b>Delete</b> takes the branch out (Undo is possible), <b>Keep</b> marks one that matters however rare it is (a trap, a critical try, a line you love). Lines that stay reachable by another move order are not deleted.',
    es: 'Lo contrario de un hueco: respuestas que preparaste y que encuentras en menos del {p} de tus partidas, con todo lo que viene después — cada una cuesta tiempo de entrenamiento. Las más grandes primero. Haz clic en una para verla en el tablero y cambiarla allí; <b>Eliminar</b> quita la rama (se puede deshacer), <b>Conservar</b> marca una que importa por rara que sea (una trampa, un intento crítico, una línea que te encanta). Las líneas a las que se sigue llegando por otro orden de jugadas no se eliminan.',
    nl: 'Het omgekeerde van een gat: antwoorden die je voorbereidde en die je in minder dan {p} van je partijen tegenkomt, met alles erna — elk kost trainingstijd. De grootste eerst. Klik er een aan om hem op het bord te bekijken en daar te veranderen; <b>Verwijderen</b> haalt de tak weg (ongedaan maken kan), <b>Bewaren</b> markeert er een die ertoe doet, hoe zeldzaam ook (een valstrik, een kritieke poging, een lijn waar je van houdt). Lijnen die via een andere zetvolgorde bereikbaar blijven, worden niet verwijderd.',
  },
  'au.trimOld': {
    en: 'This search is older than this list. Search again to see the rare lines.',
    es: 'Esta búsqueda es anterior a esta lista. Busca de nuevo para ver las líneas raras.',
    nl: 'Deze zoektocht is ouder dan deze lijst. Zoek opnieuw om de zeldzame lijnen te zien.',
  },
  'au.lean': {
    en: 'Nothing rarer than the threshold. Lean!',
    es: 'Nada más raro que el umbral. ¡Ligero!',
    nl: 'Niets zeldzamer dan de drempel. Slank!',
  },
  'au.deletedTitle': {
    en: 'Deleted',
    es: 'Eliminada',
    nl: 'Verwijderd',
  },
  'au.openLine': {
    en: 'Open this line on the board',
    es: 'Abrir esta línea en el tablero',
    nl: 'Deze lijn op het bord openen',
  },
  'au.notListed': {
    en: 'Not among the replies the database lists here',
    es: 'No está entre las respuestas que la base de datos muestra aquí',
    nl: 'Niet bij de antwoorden die de database hier toont',
  },
  'au.rareTitle': {
    en: 'Rare, but you want it',
    es: 'Rara, pero la quieres',
    nl: 'Zeldzaam, maar je wilt hem',
  },
  'au.keep': {
    en: 'Keep',
    es: 'Conservar',
    nl: 'Bewaren',
  },
  'au.deleteTitle': {
    en: 'Delete {move} and the moves after it',
    es: 'Eliminar {move} y las jugadas siguientes',
    nl: '{move} en de zetten erna verwijderen',
  },
  'au.delete': {
    en: 'Delete',
    es: 'Eliminar',
    nl: 'Verwijderen',
  },
  'au.engineTitle': {
    en: 'Engine check',
    es: 'Comprobación con motor',
    nl: 'Controle met engine',
  },
  'au.engineHelp': {
    en: 'Checks every move <i>you</i> play. First with the Lichess cloud evaluation (deep and fast); where there is none, Stockfish 19 runs in your browser. Moves clearly worse than the best move are marked (?!, ?, ??) — in the tree too.',
    es: 'Comprueba cada jugada que juegas <i>tú</i>. Primero con la evaluación en la nube de Lichess (profunda y rápida); donde no la hay, Stockfish 19 se ejecuta en tu navegador. Las jugadas claramente peores que la mejor se marcan (?!, ?, ??), también en el árbol.',
    nl: 'Controleert elke zet die <i>jij</i> speelt. Eerst met de cloudevaluatie van Lichess (diep en snel); waar die er niet is, draait Stockfish 19 in je browser. Zetten die duidelijk slechter zijn dan de beste zet krijgen een teken (?!, ?, ??), ook in de boom.',
  },
  'au.advanced': {
    en: 'Advanced · flag from {p} pawn, depth {d}',
    es: 'Avanzado · marcar desde {p} peón, profundidad {d}',
    nl: 'Geavanceerd · markeren vanaf {p} pion, diepte {d}',
  },
  'au.flagFrom': {
    en: 'Flag from',
    es: 'Marcar desde',
    nl: 'Markeren vanaf',
  },
  'au.pawn': {
    en: '{p} pawn',
    es: '{p} peón',
    nl: '{p} pion',
  },
  'au.depth': {
    en: 'Local depth',
    es: 'Profundidad local',
    nl: 'Lokale diepte',
  },
  'au.evalAllTitle': {
    en: 'Also evaluate the moves that were evaluated before',
    es: 'Evaluar también las jugadas ya evaluadas antes',
    nl: 'Ook de zetten evalueren die eerder al geëvalueerd zijn',
  },
  'au.evalAll': {
    en: 'Evaluate every move again',
    es: 'Evaluar de nuevo todas las jugadas',
    nl: 'Elke zet opnieuw evalueren',
  },
  'au.defaults': {
    en: 'The defaults suit most repertoires: 0.5 pawn catches real inaccuracies without flagging matters of taste, and depth 16 is quick and reliable in the opening.',
    es: 'Los valores por defecto sirven para la mayoría de repertorios: 0,5 peones detecta imprecisiones reales sin marcar cuestiones de gusto, y la profundidad 16 es rápida y fiable en la apertura.',
    nl: 'De standaardwaarden passen bij de meeste repertoires: 0,5 pion vangt echte onnauwkeurigheden zonder smaakkwesties te markeren, en diepte 16 is snel en betrouwbaar in de opening.',
  },
  'au.checkAgain': {
    en: 'Check again',
    es: 'Comprobar de nuevo',
    nl: 'Opnieuw controleren',
  },
  'au.checkMine': {
    en: 'Check my moves',
    es: 'Comprobar mis jugadas',
    nl: 'Mijn zetten controleren',
  },
  'au.engStaleRep': {
    en: 'You changed your moves in this repertoire since this check. Check again to rate the new ones.',
    es: 'Cambiaste tus jugadas en este repertorio desde esta comprobación. Comprueba de nuevo para valorar las nuevas.',
    nl: 'Je hebt je zetten in dit repertoire veranderd sinds deze controle. Controleer opnieuw om de nieuwe te beoordelen.',
  },
  'au.engStaleUnknown': {
    en: 'This check was made before the app kept track of changes. Check again to be sure it is up to date.',
    es: 'Esta comprobación se hizo antes de que la app registrara los cambios. Comprueba de nuevo para asegurarte de que está al día.',
    nl: 'Deze controle is gedaan voordat de app wijzigingen bijhield. Controleer opnieuw om zeker te zijn dat ze actueel is.',
  },
  'au.engStaleSettings': {
    en: 'These results are from {p} pawn{depth}. Check again with the new setting.',
    es: 'Estos resultados son de {p} peón{depth}. Comprueba de nuevo con el nuevo ajuste.',
    nl: 'Deze resultaten zijn van {p} pion{depth}. Controleer opnieuw met de nieuwe instelling.',
  },
  'au.depthN': {
    en: ', depth {n}',
    es: ', profundidad {n}',
    nl: ', diepte {n}',
  },
  'au.engFresh': {
    en: 'Up to date: you have not changed your moves since this check.',
    es: 'Al día: no has cambiado tus jugadas desde esta comprobación.',
    nl: 'Actueel: je hebt je zetten niet veranderd sinds deze controle.',
  },
  'au.engHow': {
    en: 'A move’s evaluation depends only on its position, so moves already evaluated at least this deep keep it and only new or deeper ones take time. The result is the same as evaluating everything again.',
    es: 'La evaluación de una jugada depende solo de su posición, así que las jugadas ya evaluadas al menos a esta profundidad la conservan y solo las nuevas o más profundas llevan tiempo. El resultado es el mismo que evaluarlo todo de nuevo.',
    nl: 'De evaluatie van een zet hangt alleen af van de stelling, dus zetten die al minstens zo diep geëvalueerd zijn houden die en alleen nieuwe of diepere kosten tijd. Het resultaat is hetzelfde als alles opnieuw evalueren.',
  },
  'au.earlier': {
    en: 'An earlier check found {n} dubious {n|move|moves} (see the tree, highlight “Engine doubts”).',
    es: 'Una comprobación anterior encontró {n} {n|jugada dudosa|jugadas dudosas} (mira el árbol, resaltado «Dudas del motor»).',
    nl: 'Een eerdere controle vond {n} twijfelachtige {n|zet|zetten} (zie de boom, markering ‘Twijfels van de engine’).',
  },
  'au.dubious': {
    en: 'Dubious moves ({n}{done})',
    es: 'Jugadas dudosas ({n}{done})',
    nl: 'Twijfelachtige zetten ({n}{done})',
  },
  'au.checkedAt': {
    en: 'Checked {ago}, from {p} pawn{counts}. ✓ means you changed the move or added the engine’s move.',
    es: 'Comprobado {ago}, desde {p} peón{counts}. ✓ significa que cambiaste la jugada o añadiste la del motor.',
    nl: 'Gecontroleerd {ago}, vanaf {p} pion{counts}. ✓ betekent dat je de zet veranderde of de zet van de engine toevoegde.',
  },
  'au.counts': {
    en: ' ({a} evaluated, {b} kept from before)',
    es: ' ({a} evaluadas, {b} conservadas de antes)',
    nl: ' ({a} geëvalueerd, {b} bewaard van eerder)',
  },
  'au.allFine': {
    en: 'All moves within the margin. 👍',
    es: 'Todas las jugadas dentro del margen. 👍',
    nl: 'Alle zetten binnen de marge. 👍',
  },
  'au.better': {
    en: 'better: <b>{move}</b>',
    es: 'mejor: <b>{move}</b>',
    nl: 'beter: <b>{move}</b>',
  },
} satisfies Record<string, Entry>;
