import type { Entry } from './entry';

/** Skills: tactics, calculation, endgames and your own material. */
export const skills = {
  'motif.hangingPiece': {
    en: 'Hanging piece',
    es: 'Pieza colgada',
    nl: 'Hangend stuk',
  },
  'motif.hangingPiece.look': {
    en: 'Which pieces are undefended, or attacked more often than defended?',
    es: '¿Qué piezas están sin defender, o atacadas más veces de las que están defendidas?',
    nl: 'Welke stukken zijn onverdedigd, of vaker aangevallen dan verdedigd?',
  },
  'motif.fork': {
    en: 'Fork',
    es: 'Ataque doble',
    nl: 'Vork',
  },
  'motif.fork.look': {
    en: 'One piece attacking two targets: look at knight jumps and queen checks first.',
    es: 'Una pieza que ataca dos objetivos: mira primero los saltos de caballo y los jaques de dama.',
    nl: 'Eén stuk dat twee doelen aanvalt: kijk eerst naar paardensprongen en schaakjes van de dame.',
  },
  'motif.pin': {
    en: 'Pin',
    es: 'Clavada',
    nl: 'Penning',
  },
  'motif.pin.look': {
    en: 'A piece that cannot move without exposing something bigger behind it. Attack the pinned piece.',
    es: 'Una pieza que no puede moverse sin dejar expuesto algo más valioso detrás. Ataca la pieza clavada.',
    nl: 'Een stuk dat niet kan bewegen zonder iets groters erachter bloot te geven. Val het gepende stuk aan.',
  },
  'motif.skewer': {
    en: 'Skewer',
    es: 'Enfilada',
    nl: 'Spies',
  },
  'motif.skewer.look': {
    en: 'A pin the other way round: the big piece in front must move and the one behind falls.',
    es: 'Una clavada al revés: la pieza grande de delante tiene que moverse y cae la de detrás.',
    nl: 'Een penning andersom: het grote stuk vooraan moet weg en het stuk erachter valt.',
  },
  'motif.discoveredAttack': {
    en: 'Discovered attack',
    es: 'Ataque a la descubierta',
    nl: 'Aftrekaanval',
  },
  'motif.discoveredAttack.look': {
    en: 'Move one piece out of the way and the piece behind it attacks — best of all with a threat of its own.',
    es: 'Aparta una pieza y la pieza de detrás ataca; mejor aún si la que se mueve amenaza algo también.',
    nl: 'Zet een stuk opzij en het stuk erachter valt aan — het liefst met een eigen dreiging van het stuk dat zet.',
  },
  'motif.trappedPiece': {
    en: 'Trapped piece',
    es: 'Pieza atrapada',
    nl: 'Ingesloten stuk',
  },
  'motif.trappedPiece.look': {
    en: 'A piece with no safe square left: attack it.',
    es: 'Una pieza que ya no tiene casilla segura: atácala.',
    nl: 'Een stuk zonder veilig veld meer: val het aan.',
  },
  'motif.backRankMate': {
    en: 'Back rank',
    es: 'Última fila',
    nl: 'Achterste rij',
  },
  'motif.backRankMate.look': {
    en: 'A king shut in behind its own pawns: is the back rank defended enough?',
    es: 'Un rey encerrado detrás de sus propios peones: ¿está la última fila suficientemente defendida?',
    nl: 'Een koning opgesloten achter zijn eigen pionnen: is de achterste rij genoeg verdedigd?',
  },
  'motif.mateIn2': {
    en: 'Mate in 2',
    es: 'Mate en 2',
    nl: 'Mat in 2',
  },
  'motif.mateIn2.look': {
    en: 'All checks, all captures, all threats — and every reply.',
    es: 'Todos los jaques, todas las capturas, todas las amenazas, y cada respuesta.',
    nl: 'Alle schaakjes, alle slagzetten, alle dreigingen — en elk antwoord.',
  },
  'motif.attackingF2F7': {
    en: 'Attack on f2/f7',
    es: 'Ataque a f2/f7',
    nl: 'Aanval op f2/f7',
  },
  'motif.attackingF2F7.look': {
    en: 'The weakest square at the start, guarded only by the king.',
    es: 'La casilla más débil al principio, defendida solo por el rey.',
    nl: 'Het zwakste veld aan het begin, alleen gedekt door de koning.',
  },
  'motif.exposedKing': {
    en: 'Exposed king',
    es: 'Rey expuesto',
    nl: 'Blootgestelde koning',
  },
  'motif.exposedKing.look': {
    en: 'A king without pawn cover: bring pieces with tempo.',
    es: 'Un rey sin cobertura de peones: trae piezas ganando tiempos.',
    nl: 'Een koning zonder pionnendekking: breng stukken met tempo.',
  },
  'motif.discoveredCheck': {
    en: 'Discovered check',
    es: 'Jaque a la descubierta',
    nl: 'Aftrekschaak',
  },
  'motif.discoveredCheck.look': {
    en: 'Move a piece off the line and the piece behind gives check: the moving piece can go anywhere, even en prise.',
    es: 'Saca una pieza de la línea y la pieza de detrás da jaque: la que se mueve puede ir a cualquier sitio, incluso donde la pueden capturar.',
    nl: 'Haal een stuk van de lijn en het stuk erachter geeft schaak: het stuk dat zet mag overal heen, zelfs waar het geslagen kan worden.',
  },
  'motif.doubleCheck': {
    en: 'Double check',
    es: 'Jaque doble',
    nl: 'Dubbelschaak',
  },
  'motif.doubleCheck.look': {
    en: 'Two checks at once: only a king move helps. Look for the discovered check that also checks.',
    es: 'Dos jaques a la vez: solo sirve una jugada de rey. Busca el jaque a la descubierta en el que la pieza que se mueve también da jaque.',
    nl: 'Twee keer schaak tegelijk: alleen een koningszet helpt. Zoek het aftrekschaak waarbij het stuk dat zet ook schaak geeft.',
  },
  'motif.sacrifice': {
    en: 'Sacrifice',
    es: 'Sacrificio',
    nl: 'Offer',
  },
  'motif.sacrifice.look': {
    en: 'Give material to rip the king open or to reach mate. Count what you get back.',
    es: 'Entrega material para abrir al rey o llegar al mate. Cuenta lo que recuperas.',
    nl: 'Geef materiaal om de koning open te breken of mat te zetten. Tel wat je terugkrijgt.',
  },
  'motif.capturingDefender': {
    en: 'Capture the defender',
    es: 'Capturar al defensor',
    nl: 'De verdediger slaan',
  },
  'motif.capturingDefender.look': {
    en: 'Take the piece that guards the target, then take the target.',
    es: 'Toma la pieza que protege el objetivo y luego toma el objetivo.',
    nl: 'Sla het stuk dat het doel dekt, en sla dan het doel.',
  },
  'motif.deflection': {
    en: 'Deflection',
    es: 'Desviación',
    nl: 'Afleiding',
  },
  'motif.deflection.look': {
    en: 'Force a defender away from the square or piece it guards.',
    es: 'Obliga a un defensor a apartarse de la casilla o pieza que protege.',
    nl: 'Dwing een verdediger weg van het veld of stuk dat hij dekt.',
  },
  'motif.attraction': {
    en: 'Attraction',
    es: 'Atracción',
    nl: 'Lokken',
  },
  'motif.attraction.look': {
    en: 'Lure a piece (often the king) onto a square where it gets forked, mated or skewered.',
    es: 'Atrae una pieza (a menudo el rey) a una casilla donde recibe un ataque doble, un mate o una enfilada.',
    nl: 'Lok een stuk (vaak de koning) naar een veld waar het gevorkt, matgezet of gespietst wordt.',
  },
  'motif.interference': {
    en: 'Interference',
    es: 'Interferencia',
    nl: 'Interferentie',
  },
  'motif.interference.look': {
    en: 'Put a piece between a defender and what it defends.',
    es: 'Pon una pieza entre un defensor y lo que defiende.',
    nl: 'Zet een stuk tussen een verdediger en wat hij verdedigt.',
  },
  'motif.clearance': {
    en: 'Clearance',
    es: 'Despeje',
    nl: 'Vrijmaken',
  },
  'motif.clearance.look': {
    en: 'Move your own piece off a square or line so another piece can use it.',
    es: 'Quita tu propia pieza de una casilla o línea para que otra pieza pueda usarla.',
    nl: 'Haal je eigen stuk van een veld of lijn zodat een ander stuk het kan gebruiken.',
  },
  'motif.xRayAttack': {
    en: 'X-ray',
    es: 'Rayos X',
    nl: 'Röntgen',
  },
  'motif.xRayAttack.look': {
    en: 'A piece that attacks or defends through another piece on the same line.',
    es: 'Una pieza que ataca o defiende a través de otra pieza en la misma línea.',
    nl: 'Een stuk dat door een ander stuk op dezelfde lijn heen aanvalt of verdedigt.',
  },
  'motif.intermezzo': {
    en: 'In-between move',
    es: 'Jugada intermedia',
    nl: 'Tussenzet',
  },
  'motif.intermezzo.look': {
    en: 'Before recapturing: is there a check or a bigger threat first?',
    es: 'Antes de recapturar: ¿hay primero un jaque o una amenaza mayor?',
    nl: 'Voordat je terugslaat: is er eerst een schaak of een grotere dreiging?',
  },
  'motif.quietMove': {
    en: 'Quiet move',
    es: 'Jugada tranquila',
    nl: 'Stille zet',
  },
  'motif.quietMove.look': {
    en: 'No check, no capture — but it creates a threat that cannot be met.',
    es: 'Ni jaque ni captura, pero crea una amenaza que no se puede parar.',
    nl: 'Geen schaak, geen slagzet — maar wel een dreiging die niet te stoppen is.',
  },
  'motif.defensiveMove': {
    en: 'Defensive move',
    es: 'Jugada defensiva',
    nl: 'Verdedigende zet',
  },
  'motif.defensiveMove.look': {
    en: 'The only move that saves you. What does the opponent threaten?',
    es: 'La única jugada que te salva. ¿Qué amenaza el rival?',
    nl: 'De enige zet die je redt. Wat dreigt de tegenstander?',
  },
  'motif.advancedPawn': {
    en: 'Advanced pawn',
    es: 'Peón avanzado',
    nl: 'Vergevorderde pion',
  },
  'motif.advancedPawn.look': {
    en: 'A pawn close to promotion is worth a piece: push, deflect, promote.',
    es: 'Un peón cerca de coronar vale una pieza: avanza, desvía, corona.',
    nl: 'Een pion vlak voor promotie is een stuk waard: opschuiven, afleiden, promoveren.',
  },
  'mod.foundations': {
    en: 'Foundations: loose pieces and double attacks',
    es: 'Fundamentos: piezas sueltas y ataques dobles',
    nl: 'Basis: losse stukken en dubbele aanvallen',
  },
  'mod.foundations.lead': {
    en: 'Most games below 2000 are decided by these. “Loose pieces drop off.”',
    es: 'La mayoría de las partidas por debajo de 2000 se deciden por esto. «Las piezas sueltas se caen».',
    nl: 'De meeste partijen onder 2000 worden hierdoor beslist. ‘Losse stukken vallen eraf.’',
  },
  'mod.king': {
    en: 'Attacking the king',
    es: 'Atacar al rey',
    nl: 'De koning aanvallen',
  },
  'mod.king.lead': {
    en: 'Checks first, every time: forcing moves leave the opponent no time.',
    es: 'Primero los jaques, siempre: las jugadas forzadas no le dejan tiempo al rival.',
    nl: 'Eerst de schaakjes, elke keer: forcerende zetten laten de tegenstander geen tijd.',
  },
  'mod.defenders': {
    en: 'Removing the defender',
    es: 'Eliminar al defensor',
    nl: 'De verdediger uitschakelen',
  },
  'mod.defenders.lead': {
    en: 'When the target is defended, deal with the defender first.',
    es: 'Cuando el objetivo está defendido, ocúpate primero del defensor.',
    nl: 'Als het doel verdedigd is, pak dan eerst de verdediger aan.',
  },
  'mod.subtle': {
    en: 'Subtle moves',
    es: 'Jugadas sutiles',
    nl: 'Subtiele zetten',
  },
  'mod.subtle.lead': {
    en: 'The moves a quick look misses: the in-between move, the quiet move, the defence.',
    es: 'Las jugadas que se escapan con un vistazo rápido: la intermedia, la tranquila, la defensa.',
    nl: 'De zetten die je bij een snelle blik mist: de tussenzet, de stille zet, de verdediging.',
  },
  'tphase.learn': {
    en: 'Learn',
    es: 'Aprender',
    nl: 'Leren',
  },
  'tphase.learn.why': {
    en: 'One motif at a time, a little below your rating, with the motif named. Focused practice with a high success rate builds the pattern.',
    es: 'Un motivo cada vez, un poco por debajo de tu rating y con el motivo indicado. La práctica centrada con un alto porcentaje de aciertos construye el patrón.',
    nl: 'Eén motief tegelijk, iets onder je rating, met het motief erbij. Gerichte oefening met veel succes bouwt het patroon op.',
  },
  'tphase.mix': {
    en: 'Mix',
    es: 'Mezclar',
    nl: 'Mengen',
  },
  'tphase.mix.why': {
    en: 'The motifs shuffled and hidden; afterwards you name the motif. Harder while practising, but it teaches you to recognise them — in a game nobody tells you.',
    es: 'Los motivos mezclados y ocultos; después nombras el motivo. Es más difícil al practicar, pero te enseña a reconocerlos: en una partida nadie te lo dice.',
    nl: 'De motieven door elkaar en verborgen; daarna benoem je het motief. Moeilijker tijdens het oefenen, maar zo leer je ze herkennen — in een partij zegt niemand het je.',
  },
  'tphase.combine': {
    en: 'Combine',
    es: 'Combinar',
    nl: 'Combineren',
  },
  'tphase.combine.why': {
    en: 'Two or more motifs working together, at your own rating: what real combinations look like.',
    es: 'Dos o más motivos trabajando juntos, a tu propio rating: así son las combinaciones reales.',
    nl: 'Twee of meer motieven die samenwerken, op je eigen rating: zo zien echte combinaties eruit.',
  },
  'tphase.woodpecker': {
    en: 'Woodpecker',
    es: 'Pájaro carpintero',
    nl: 'Specht',
  },
  'tphase.woodpecker.why': {
    en: 'The whole module again, three times, each cycle faster: from knowing the patterns to seeing them at once.',
    es: 'Todo el módulo otra vez, tres veces, cada ciclo más rápido: de conocer los patrones a verlos al instante.',
    nl: 'De hele module opnieuw, drie keer, elke ronde sneller: van de patronen kennen naar ze meteen zien.',
  },
  'rung.mateIn2': {
    en: 'Mate in 2',
    es: 'Mate en 2',
    nl: 'Mat in 2',
  },
  'rung.mateIn3': {
    en: 'Mate in 3',
    es: 'Mate en 3',
    nl: 'Mat in 3',
  },
  'rung.mateIn4': {
    en: 'Mate in 4',
    es: 'Mate en 4',
    nl: 'Mat in 4',
  },
  'rung.mateIn5': {
    en: 'Mate in 5',
    es: 'Mate en 5',
    nl: 'Mat in 5',
  },
  'tt.learnTitle': {
    en: 'Learn: {name}',
    es: 'Aprender: {name}',
    nl: 'Leren: {name}',
  },
  'tt.noPuzzlesMotif': {
    en: 'Lichess sent no puzzles for this motif. Try again later.',
    es: 'Lichess no envió ejercicios para este motivo. Inténtalo más tarde.',
    nl: 'Lichess stuurde geen puzzels voor dit motief. Probeer het later opnieuw.',
  },
  'tt.learnPassed': {
    en: '{name}: passed ({p}%). On to the next step.',
    es: '{name}: superado ({p}%). Al siguiente paso.',
    nl: '{name}: gehaald ({p}%). Door naar de volgende stap.',
  },
  'tt.learnRefresh': {
    en: '{p}% — {pass} of {size} is the aim. Next time: the ones you missed, with new ones.',
    es: '{p}% — el objetivo es {pass} de {size}. La próxima vez: los que fallaste, con otros nuevos.',
    nl: '{p}% — {pass} van {size} is het doel. Volgende keer: de gemiste, met nieuwe erbij.',
  },
  'tt.learnAgain': {
    en: '{p}% — {pass} of {size} is the aim. Play the same set again: repetition is how the pattern sticks.',
    es: '{p}% — el objetivo es {pass} de {size}. Juega otra vez la misma serie: la repetición fija el patrón.',
    nl: '{p}% — {pass} van {size} is het doel. Speel dezelfde set nog eens: door herhaling blijft het patroon hangen.',
  },
  'tt.mixPassed': {
    en: 'Passed: {p}% solved.',
    es: 'Superado: {p}% resueltos.',
    nl: 'Gehaald: {p}% opgelost.',
  },
  'tt.mixAgain': {
    en: '{p}% solved — {aim}% is the aim. Play the set again.',
    es: '{p}% resueltos — el objetivo es {aim}%. Juega la serie otra vez.',
    nl: '{p}% opgelost — {aim}% is het doel. Speel de set nog eens.',
  },
  'tt.named': {
    en: 'You named the motif {p}% of the time. Recognising it is half of finding it.',
    us: 'You named the motif {p}% of the time. Recognizing it is half of finding it.',
    es: 'Nombraste el motivo el {p}% de las veces. Reconocerlo es la mitad de encontrarlo.',
    nl: 'Je benoemde het motief in {p}% van de gevallen. Herkennen is het halve vinden.',
  },
  'tt.combinePassed': {
    en: 'Passed: {p}%. Now the woodpecker cycles.',
    es: 'Superado: {p}%. Ahora los ciclos del pájaro carpintero.',
    nl: 'Gehaald: {p}%. Nu de spechtrondes.',
  },
  'tt.combineAgain': {
    en: '{p}% — {aim}% is the aim. These are at your own rating: play them again.',
    es: '{p}% — el objetivo es {aim}%. Están a tu propio rating: juégalos otra vez.',
    nl: '{p}% — {aim}% is het doel. Deze zijn op je eigen rating: speel ze nog eens.',
  },
  'tt.cycleTitle': {
    en: '{title} · cycle {n}',
    es: '{title} · ciclo {n}',
    nl: '{title} · ronde {n}',
  },
  'tt.firstTry': {
    en: '{a} of {b} at the first try.',
    es: '{a} de {b} a la primera.',
    nl: '{a} van {b} in één keer.',
  },
  'tt.leftInCycle': {
    en: '{n} puzzles left in cycle {c}.',
    es: 'Quedan {n} ejercicios en el ciclo {c}.',
    nl: 'Nog {n} puzzels in ronde {c}.',
  },
  'tt.cycleDone': {
    en: 'Cycle {c} complete. The next cycle has the same puzzles in a new order, and a time target of 60% of this one.',
    es: 'Ciclo {c} completado. El siguiente ciclo tiene los mismos ejercicios en otro orden y un objetivo de tiempo del 60% de este.',
    nl: 'Ronde {c} klaar. De volgende ronde heeft dezelfde puzzels in een nieuwe volgorde, met als tijddoel 60% van deze.',
  },
  'tt.making': {
    en: '{title} · making the collection of {n}',
    es: '{title} · preparando la colección de {n}',
    nl: '{title} · de verzameling van {n} wordt gemaakt',
  },
  'tt.cycle1Left': {
    en: '{a} of {b} at the first try. {left} puzzles left in cycle 1.',
    es: '{a} de {b} a la primera. Quedan {left} ejercicios en el ciclo 1.',
    nl: '{a} van {b} in één keer. Nog {left} puzzels in ronde 1.',
  },
  'tt.yourCourse': {
    en: 'Your course: {name}',
    es: 'Tu curso: {name}',
    nl: 'Je cursus: {name}',
  },
  'tt.xOfY': {
    en: '{a} of {b}',
    es: '{a} de {b}',
    nl: '{a} van {b}',
  },
  'tt.chapterDone': {
    en: '{a} of {b} at the first try. The chapter is done; the next time starts a new pass. Misses come back in your course reviews.',
    es: '{a} de {b} a la primera. El capítulo está hecho; la próxima vez empieza una nueva pasada. Los fallos vuelven en los repasos de tus cursos.',
    nl: '{a} van {b} in één keer. Het hoofdstuk is klaar; de volgende keer begint een nieuwe ronde. Missers komen terug bij de herhalingen van je cursussen.',
  },
  'tt.reviewCourses': {
    en: 'Review: your courses',
    es: 'Repaso: tus cursos',
    nl: 'Herhalen: je cursussen',
  },
  'tt.reviewCoursesSub': {
    en: 'Positions from your courses you missed, back after a pause',
    es: 'Posiciones de tus cursos que fallaste, de vuelta tras una pausa',
    nl: 'Stellingen uit je cursussen die je miste, terug na een pauze',
  },
  'tt.right': {
    en: '{a} of {b} right.',
    es: '{a} de {b} bien.',
    nl: '{a} van {b} goed.',
  },
  'tt.test': {
    en: 'Test: {title}',
    es: 'Prueba: {title}',
    nl: 'Toets: {title}',
  },
  'tt.testResult': {
    en: '{p}% at the first try{rest}',
    es: '{p}% a la primera{rest}',
    nl: '{p}% in één keer{rest}',
  },
  'tt.testPassed': {
    en: ' — passed.',
    es: ' — superada.',
    nl: ' — gehaald.',
  },
  'tt.testAim': {
    en: '. 80% is the aim; the misses come back for review.',
    es: '. El objetivo es 80%; los fallos vuelven para repasar.',
    nl: '. 80% is het doel; de missers komen terug om te herhalen.',
  },
  'tt.review': {
    en: 'Review',
    es: 'Repaso',
    nl: 'Herhalen',
  },
  'tt.reviewSub': {
    en: 'Puzzles you missed, back after a pause',
    es: 'Ejercicios que fallaste, de vuelta tras una pausa',
    nl: 'Puzzels die je miste, terug na een pauze',
  },
  'tt.reviewDone': {
    en: '{a} of {b} right. Right ones come back later and later; after a two-week gap they leave the queue.',
    es: '{a} de {b} bien. Los acertados vuelven cada vez más tarde; tras un intervalo de dos semanas salen de la cola.',
    nl: '{a} van {b} goed. Goede komen steeds later terug; na een tussenpoos van twee weken verlaten ze de wachtrij.',
  },
  'tt.stepLearn': {
    en: 'Learn · {name}',
    es: 'Aprender · {name}',
    nl: 'Leren · {name}',
  },
  'tt.stepWood': {
    en: 'Woodpecker · cycle {n}',
    es: 'Pájaro carpintero · ciclo {n}',
    nl: 'Specht · ronde {n}',
  },
  'tt.done': {
    en: 'Done',
    es: 'Hecho',
    nl: 'Klaar',
  },
  'tt.outdated': {
    en: '{names}: imported with an older version on this device, so some puzzles start with the opponent’s mistake. Import the file again under Your material; chapters and scores stay.',
    es: '{names}: importado con una versión anterior en este dispositivo, así que algunos ejercicios empiezan con el error del rival. Importa el archivo de nuevo en Tu material; los capítulos y las puntuaciones se conservan.',
    nl: '{names}: geïmporteerd met een oudere versie op dit apparaat, dus sommige puzzels beginnen met de fout van de tegenstander. Importeer het bestand opnieuw onder Jouw materiaal; hoofdstukken en scores blijven.',
  },
  'tt.material': {
    en: 'Your material',
    es: 'Tu material',
    nl: 'Jouw materiaal',
  },
  'tt.rating': {
    en: 'TACTICS RATING',
    es: 'RATING DE TÁCTICA',
    nl: 'TACTIEKRATING',
  },
  'tt.rated': {
    en: '{n} rated puzzles',
    es: '{n} ejercicios con rating',
    nl: '{n} puzzels met rating',
  },
  'tt.startRating': {
    en: 'start rating',
    es: 'rating inicial',
    nl: 'startrating',
  },
  'tt.lately': {
    en: ' · {d} lately',
    es: ' · {d} últimamente',
    nl: ' · {d} de laatste tijd',
  },
  'tt.modulesTitle': {
    en: 'Modules completed',
    es: 'Módulos completados',
    nl: 'Afgeronde modules',
  },
  'tt.ofModules': {
    en: 'of {n} modules',
    es: 'de {n} módulos',
    nl: 'van {n} modules',
  },
  'tt.toReviewTitle': {
    en: 'Missed puzzles waiting for review',
    es: 'Ejercicios fallados que esperan repaso',
    nl: 'Gemiste puzzels die op herhaling wachten',
  },
  'tt.toReview': {
    en: 'to review',
    es: 'por repasar',
    nl: 'te herhalen',
  },
  'tt.queueTitle': {
    en: 'Missed puzzles in the queue, due later',
    es: 'Ejercicios fallados en la cola, para más tarde',
    nl: 'Gemiste puzzels in de wachtrij, later aan de beurt',
  },
  'tt.inQueue': {
    en: 'in the queue',
    es: 'en la cola',
    nl: 'in de wachtrij',
  },
  'tt.reviewN': {
    en: 'Review ({n})',
    es: 'Repasar ({n})',
    nl: 'Herhalen ({n})',
  },
  'tt.nothing': {
    en: 'Nothing to review',
    es: 'Nada que repasar',
    nl: 'Niets te herhalen',
  },
  'tt.continue': {
    en: 'Continue: {mod} · {step}',
    es: 'Continuar: {mod} · {step}',
    nl: 'Verder: {mod} · {step}',
  },
  'tt.round': {
    en: 'Round {n}: {mod} at {r}',
    es: 'Ronda {n}: {mod} a {r}',
    nl: 'Ronde {n}: {mod} op {r}',
  },
  'tt.setPrompt': {
    en: 'Set your tactics rating (600–2800). Your progress stays.',
    es: 'Fija tu rating de táctica (600–2800). Tu progreso se conserva.',
    nl: 'Stel je tactiekrating in (600–2800). Je voortgang blijft.',
  },
  'tt.change': {
    en: 'Change the rating',
    es: 'Cambiar el rating',
    nl: 'De rating wijzigen',
  },
  'tt.ratingHelp': {
    en: 'Rating only moves on puzzles you see for the first time (repeats in cycles and reviews do not count). Sets are made around it: Learn {learn}, Mix {mix}, Combine at your rating.',
    es: 'El rating solo cambia con los ejercicios que ves por primera vez (las repeticiones en ciclos y repasos no cuentan). Las series se hacen en torno a él: Aprender {learn}, Mezclar {mix}, Combinar a tu rating.',
    nl: 'De rating verandert alleen bij puzzels die je voor het eerst ziet (herhalingen in rondes en herhalingen tellen niet). Sets worden eromheen gemaakt: Leren {learn}, Mengen {mix}, Combineren op je rating.',
  },
  'tt.path': {
    en: 'The path',
    es: 'El camino',
    nl: 'Het pad',
  },
  'tt.pathHelp': {
    en: 'Each module: learn the motifs one by one → mix them → combine them → three woodpecker cycles of {n}. Then a new round of that module, at your rating of that moment.',
    es: 'Cada módulo: aprende los motivos uno a uno → mézclalos → combínalos → tres ciclos de pájaro carpintero de {n}. Después, una nueva ronda de ese módulo, a tu rating de ese momento.',
    nl: 'Elke module: leer de motieven een voor een → meng ze → combineer ze → drie spechtrondes van {n}. Daarna een nieuwe ronde van die module, op je rating van dat moment.',
  },
  'tt.testsTitle': {
    en: 'Tests from your courses',
    es: 'Pruebas de tus cursos',
    nl: 'Toetsen uit je cursussen',
  },
  'tt.testsHelp': {
    en: 'Mixed positions, the motif not named: as in a game. Passed at 80%.',
    es: 'Posiciones mezcladas, sin nombrar el motivo: como en una partida. Se supera con 80%.',
    nl: 'Gemengde stellingen, zonder het motief te noemen: zoals in een partij. Gehaald bij 80%.',
  },
  'tt.positions': {
    en: '{n} positions · {source}',
    es: '{n} posiciones · {source}',
    nl: '{n} stellingen · {source}',
  },
  'tt.againLast': {
    en: 'Again (last {p}%)',
    es: 'Otra vez (última {p}%)',
    nl: 'Nog eens (laatst {p}%)',
  },
  'tt.takeTest': {
    en: 'Take the test',
    es: 'Hacer la prueba',
    nl: 'De toets doen',
  },
  'tt.ownSets': {
    en: 'Own sets',
    es: 'Series propias',
    nl: 'Eigen sets',
  },
  'tt.ownHelp': {
    en: 'Pick motifs, a rating and a number of cycles: a woodpecker set of your own.',
    es: 'Elige motivos, un rating y un número de ciclos: una serie de pájaro carpintero propia.',
    nl: 'Kies motieven, een rating en een aantal rondes: een eigen spechtset.',
  },
  'tt.newSet': {
    en: 'New set',
    es: 'Nueva serie',
    nl: 'Nieuwe set',
  },
  'tt.noSets': {
    en: 'No own sets yet.',
    es: 'Aún no hay series propias.',
    nl: 'Nog geen eigen sets.',
  },
  'tt.ownSet': {
    en: 'Own set',
    es: 'Serie propia',
    nl: 'Eigen set',
  },
  'tt.why': {
    en: 'Why it is built this way',
    es: 'Por qué está hecho así',
    nl: 'Waarom het zo is opgebouwd',
  },
  'tt.whyLearn': {
    en: '<b>Learn</b> is blocked practice: one motif, named, a little below your rating. While a pattern is new, focused practice with a high success rate (around 85%) builds it fastest.',
    es: '<b>Aprender</b> es práctica en bloque: un motivo, con nombre, un poco por debajo de tu rating. Mientras un patrón es nuevo, la práctica centrada con un alto porcentaje de aciertos (alrededor del 85%) lo construye más rápido.',
    nl: '<b>Leren</b> is geblokte oefening: één motief, met naam, iets onder je rating. Zolang een patroon nieuw is, bouwt gerichte oefening met veel succes (rond 85%) het het snelst op.',
  },
  'tt.whyMix': {
    en: '<b>Mix</b> is interleaving: the motifs shuffled and unnamed, and you name the motif afterwards. It feels harder and scores lower than blocked practice, but it is what teaches you to <i>recognise</i> which pattern you are in — the skill a game asks for. The evidence comes mostly from maths and category learning; for chess it is the best guess we have.',
    us: '<b>Mix</b> is interleaving: the motifs shuffled and unnamed, and you name the motif afterwards. It feels harder and scores lower than blocked practice, but it is what teaches you to <i>recognize</i> which pattern you are in — the skill a game asks for. The evidence comes mostly from math and category learning; for chess it is the best guess we have.',
    es: '<b>Mezclar</b> es práctica intercalada: los motivos mezclados y sin nombre, y tú nombras el motivo después. Parece más difícil y puntúa menos que la práctica en bloque, pero es lo que te enseña a <i>reconocer</i> en qué patrón estás, la habilidad que pide una partida. La evidencia viene sobre todo de las matemáticas y del aprendizaje de categorías; para el ajedrez es la mejor suposición que tenemos.',
    nl: '<b>Mengen</b> is afwisselend oefenen: de motieven door elkaar en zonder naam, en jij benoemt het motief achteraf. Het voelt moeilijker en scoort lager dan geblokt oefenen, maar zo leer je <i>herkennen</i> in welk patroon je zit — de vaardigheid die een partij vraagt. Het bewijs komt vooral uit wiskunde en het leren van categorieën; voor schaken is het de beste gok die we hebben.',
  },
  'tt.whyCombine': {
    en: '<b>Combine</b>: puzzles in which two or more motifs work together, at your own rating — real combinations.',
    es: '<b>Combinar</b>: ejercicios en los que dos o más motivos trabajan juntos, a tu propio rating: combinaciones reales.',
    nl: '<b>Combineren</b>: puzzels waarin twee of meer motieven samenwerken, op je eigen rating — echte combinaties.',
  },
  'tt.whyWood': {
    en: '<b>Woodpecker</b> (Smith & Tikkanen): the same collection again and again, faster each time, until you see the solutions at once. Strong players recognise thousands of patterns rather than calculating everything; repetition is how they get there.',
    us: '<b>Woodpecker</b> (Smith & Tikkanen): the same collection again and again, faster each time, until you see the solutions at once. Strong players recognize thousands of patterns rather than calculating everything; repetition is how they get there.',
    es: '<b>Pájaro carpintero</b> (Smith y Tikkanen): la misma colección una y otra vez, cada vez más rápido, hasta que ves las soluciones al instante. Los jugadores fuertes reconocen miles de patrones en lugar de calcularlo todo; la repetición es cómo llegan ahí.',
    nl: '<b>Specht</b> (Smith & Tikkanen): dezelfde verzameling steeds opnieuw, elke keer sneller, tot je de oplossingen meteen ziet. Sterke spelers herkennen duizenden patronen in plaats van alles uit te rekenen; herhaling brengt ze daar.',
  },
  'tt.whyReview': {
    en: '<b>Review</b>: every puzzle you miss comes back after a night, then after 3, 7 and 14 days (spaced retrieval). Retrieving something just before you would forget it is the most reliable way to keep it.',
    es: '<b>Repaso</b>: cada ejercicio que fallas vuelve tras una noche, luego tras 3, 7 y 14 días (recuperación espaciada). Recordar algo justo antes de olvidarlo es la forma más fiable de conservarlo.',
    nl: '<b>Herhalen</b>: elke puzzel die je mist komt terug na een nacht, dan na 3, 7 en 14 dagen (gespreid ophalen). Iets ophalen vlak voordat je het zou vergeten is de betrouwbaarste manier om het te onthouden.',
  },
  'tt.roundN': {
    en: ' · round {n}',
    es: ' · ronda {n}',
    nl: ' · ronde {n}',
  },
  'tt.roundStarted': {
    en: 'Round {n} started at {r}',
    es: 'La ronda {n} empezó a {r}',
    nl: 'Ronde {n} begon op {r}',
  },
  'tt.thisRound': {
    en: 'This round started at {r}',
    es: 'Esta ronda empezó a {r}',
    nl: 'Deze ronde begon op {r}',
  },
  'tt.before': {
    en: ' · before: {list}',
    es: ' · antes: {list}',
    nl: ' · eerder: {list}',
  },
  'tt.pastRound': {
    en: 'round {n} {a}→{b}',
    es: 'ronda {n} {a}→{b}',
    nl: 'ronde {n} {a}→{b}',
  },
  'tt.newRoundTitle': {
    en: 'New Learn, Mix, Combine and woodpecker sets at your rating now; this round is kept in the history',
    es: 'Nuevas series de Aprender, Mezclar, Combinar y pájaro carpintero a tu rating actual; esta ronda queda en el historial',
    nl: 'Nieuwe sets voor Leren, Mengen, Combineren en Specht op je huidige rating; deze ronde blijft in de geschiedenis',
  },
  'tt.startRound': {
    en: 'Start round {n} at {r}',
    es: 'Empezar la ronda {n} a {r}',
    nl: 'Ronde {n} beginnen op {r}',
  },
  'tt.hideSteps': {
    en: 'Hide the steps',
    es: 'Ocultar los pasos',
    nl: 'De stappen verbergen',
  },
  'tt.allSteps': {
    en: 'All steps',
    es: 'Todos los pasos',
    nl: 'Alle stappen',
  },
  'tt.perMotif': {
    en: '{pass} of {size} per motif',
    es: '{pass} de {size} por motivo',
    nl: '{pass} van {size} per motief',
  },
  'tt.mixDetail': {
    en: '{n} puzzles, name the motif · {p}%',
    es: '{n} ejercicios, nombra el motivo · {p}%',
    nl: '{n} puzzels, benoem het motief · {p}%',
  },
  'tt.motifsNamed': {
    en: 'motifs named {p}%',
    es: 'motivos nombrados {p}%',
    nl: 'motieven benoemd {p}%',
  },
  'tt.combineDetail': {
    en: '{n} combinations · {p}%',
    es: '{n} combinaciones · {p}%',
    nl: '{n} combinaties · {p}%',
  },
  'tt.woodDetail': {
    en: '{n} puzzles × {c} cycles · {p}% in the last',
    es: '{n} ejercicios × {c} ciclos · {p}% en el último',
    nl: '{n} puzzels × {c} rondes · {p}% in de laatste',
  },
  'tt.coursesTitle': {
    en: 'Your courses',
    es: 'Tus cursos',
    nl: 'Je cursussen',
  },
  'tt.coursesHelp': {
    en: 'Bonus practice, outside the path: each motif in the author’s order, with the author’s text afterwards. It does not change your rating.',
    es: 'Práctica extra, fuera del camino: cada motivo en el orden del autor, con el texto del autor después. No cambia tu rating.',
    nl: 'Extra oefening, buiten het pad: elk motief in de volgorde van de auteur, met de tekst van de auteur erna. Het verandert je rating niet.',
  },
  'tt.inReview': {
    en: '{n} in review',
    es: '{n} en repaso',
    nl: '{n} in herhaling',
  },
  'tt.goesOn': {
    en: 'Goes on where you stopped',
    es: 'Sigue donde lo dejaste',
    nl: 'Gaat verder waar je stopte',
  },
  'tt.pages': {
    en: '<b>Pages to read</b> · {n}',
    es: '<b>Páginas para leer</b> · {n}',
    nl: '<b>Pagina’s om te lezen</b> · {n}',
  },
  'tt.passedBest': {
    en: 'passed · best {p}%',
    es: 'superado · mejor {p}%',
    nl: 'gehaald · beste {p}%',
  },
  'tt.last': {
    en: 'last {p}%',
    es: 'última {p}%',
    nl: 'laatst {p}%',
  },
  'tt.afterBefore': {
    en: 'after the step before',
    es: 'después del paso anterior',
    nl: 'na de stap ervoor',
  },
  'tt.notStarted': {
    en: 'not started',
    es: 'sin empezar',
    nl: 'niet begonnen',
  },
  'tt.lockedTitle': {
    en: 'You can start it now, but the step before comes first on the path',
    es: 'Puedes empezarlo ya, pero en el camino va primero el paso anterior',
    nl: 'Je kunt nu beginnen, maar op het pad komt de stap ervoor eerst',
  },
  'tt.again': {
    en: 'Again',
    es: 'Otra vez',
    nl: 'Nog eens',
  },
  'tt.start': {
    en: 'Start',
    es: 'Empezar',
    nl: 'Beginnen',
  },
  'tt.cycleRow': {
    en: 'Cycle {n}: {p}% · {time}',
    es: 'Ciclo {n}: {p}% · {time}',
    nl: 'Ronde {n}: {p}% · {time}',
  },
  'tt.mastered': {
    en: 'Mastered — more cycles keep it sharp.',
    es: 'Dominado: más ciclos lo mantienen afilado.',
    nl: 'Beheerst — meer rondes houden het scherp.',
  },
  'tt.madeBefore': {
    en: 'The collection is made in the steps before.',
    es: 'La colección se hace en los pasos anteriores.',
    nl: 'De verzameling wordt in de stappen ervoor gemaakt.',
  },
  'tt.cycleProgress': {
    en: 'Cycle {c}: {a} of {b} done',
    es: 'Ciclo {c}: {a} de {b} hechos',
    nl: 'Ronde {c}: {a} van {b} gedaan',
  },
  'tt.target': {
    en: ' · target {time}',
    es: ' · objetivo {time}',
    nl: ' · doel {time}',
  },
  'tt.woodLocked': {
    en: 'Comes after Combine on the path',
    es: 'En el camino va después de Combinar',
    nl: 'Komt op het pad na Combineren',
  },
  'tt.goOn': {
    en: 'Go on',
    es: 'Seguir',
    nl: 'Verder',
  },
  'tt.motifs': {
    en: 'Motifs',
    es: 'Motivos',
    nl: 'Motieven',
  },
  'tt.anything': {
    en: 'Anything (healthy mix)',
    es: 'Cualquiera (mezcla sana)',
    nl: 'Alles (gezonde mix)',
  },
  'tt.endgame': {
    en: 'Endgame',
    es: 'Final',
    nl: 'Eindspel',
  },
  'tt.avgRating': {
    en: 'Average rating',
    es: 'Rating medio',
    nl: 'Gemiddelde rating',
  },
  'tt.puzzles': {
    en: 'Puzzles',
    es: 'Ejercicios',
    nl: 'Puzzels',
  },
  'tt.cycles': {
    en: 'Cycles',
    es: 'Ciclos',
    nl: 'Rondes',
  },
  'tt.nameOpt': {
    en: 'Name (optional)',
    es: 'Nombre (opcional)',
    nl: 'Naam (optioneel)',
  },
  'tt.namePh': {
    en: 'e.g. Pins and skewers',
    es: 'p. ej. Clavadas y enfiladas',
    nl: 'bijv. Penningen en spiezen',
  },
  'tt.fetching': {
    en: 'Fetching puzzles…',
    es: 'Descargando ejercicios…',
    nl: 'Puzzels ophalen…',
  },
  'tt.make': {
    en: 'Make the set',
    es: 'Crear la serie',
    nl: 'De set maken',
  },
  'tt.setInfo': {
    en: '{n} puzzles · around {r} · {c} cycles',
    es: '{n} ejercicios · alrededor de {r} · {c} ciclos',
    nl: '{n} puzzels · rond {r} · {c} rondes',
  },
  'tt.deleteQ': {
    en: 'Delete “{name}”?',
    es: '¿Eliminar «{name}»?',
    nl: '‘{name}’ verwijderen?',
  },
  'tt.delete': {
    en: 'Delete',
    es: 'Eliminar',
    nl: 'Verwijderen',
  },
  'tt.trend': {
    en: 'Rating trend',
    es: 'Evolución del rating',
    nl: 'Verloop van de rating',
  },
  'sk.tactics': {
    en: 'Tactics',
    es: 'Táctica',
    nl: 'Tactiek',
  },
  'sk.calculation': {
    en: 'Calculation',
    es: 'Cálculo',
    nl: 'Rekenen',
  },
  'sk.endgames': {
    en: 'Endgames',
    es: 'Finales',
    nl: 'Eindspelen',
  },
  'sk.where': {
    en: 'Where do you start?',
    es: '¿Por dónde empiezas?',
    nl: 'Waar begin je?',
  },
  'sk.whereHelp': {
    en: 'Puzzles are picked around your tactics rating, and it moves with every new puzzle you solve or miss. Start with your <b>Lichess puzzle rating</b> if you have one. If you only know your rapid rating, add about 200. Not sure? Take 1500 — it settles within a few dozen puzzles.',
    es: 'Los ejercicios se eligen en torno a tu rating de táctica, que cambia con cada ejercicio nuevo que resuelves o fallas. Empieza con tu <b>rating de ejercicios de Lichess</b> si lo tienes. Si solo conoces tu rating de rápidas, suma unos 200. ¿No estás seguro? Elige 1500: se ajusta en unas pocas docenas de ejercicios.',
    nl: 'Puzzels worden rond je tactiekrating gekozen, en die verandert met elke nieuwe puzzel die je oplost of mist. Begin met je <b>puzzelrating op Lichess</b> als je die hebt. Ken je alleen je rapidrating, tel er dan ongeveer 200 bij op. Twijfel je? Neem 1500 — na een paar dozijn puzzels klopt hij.',
  },
  'sk.startAria': {
    en: 'Start rating',
    es: 'Rating inicial',
    nl: 'Startrating',
  },
  'sk.startWith': {
    en: 'Start with {n}',
    es: 'Empezar con {n}',
    nl: 'Beginnen met {n}',
  },
  'sk.later': {
    en: 'You can change it later in this tab.',
    es: 'Puedes cambiarlo más tarde en esta pestaña.',
    nl: 'Je kunt het later in dit tabblad wijzigen.',
  },
  'cn.from': {
    en: 'From your course: <b>{title}</b>',
    es: 'De tu curso: <b>{title}</b>',
    nl: 'Uit je cursus: <b>{title}</b>',
  },
  'cn.lichess': {
    en: 'Look at it on Lichess',
    es: 'Verlo en Lichess',
    nl: 'Bekijk het op Lichess',
  },
  'sr.noPuzzles': {
    en: 'Lichess sent no puzzles for this. Try again later.',
    es: 'Lichess no envió ejercicios para esto. Inténtalo más tarde.',
    nl: 'Lichess stuurde hiervoor geen puzzels. Probeer het later opnieuw.',
  },
  'sr.done': {
    en: '{title}: done',
    es: '{title}: hecho',
    nl: '{title}: klaar',
  },
  'sr.firstTry': {
    en: 'first try',
    es: 'a la primera',
    nl: 'in één keer',
  },
  'sr.missed': {
    en: 'missed',
    es: 'falladas',
    nl: 'gemist',
  },
  'sr.time': {
    en: 'time',
    es: 'tiempo',
    nl: 'tijd',
  },
  'sr.motifs': {
    en: 'motifs named',
    es: 'motivos nombrados',
    nl: 'motieven benoemd',
  },
  'sr.back': {
    en: 'Back',
    es: 'Volver',
    nl: 'Terug',
  },
  'sr.fetching': {
    en: 'Fetching puzzles from Lichess… The first time a set is made this takes a few seconds; after that it works offline.',
    es: 'Descargando ejercicios de Lichess… La primera vez que se crea una serie tarda unos segundos; después funciona sin conexión.',
    nl: 'Puzzels ophalen van Lichess… De eerste keer dat een set wordt gemaakt duurt dit een paar seconden; daarna werkt het offline.',
  },
  'ca.still': {
    en: '{title}, board still',
    es: '{title}, tablero quieto',
    nl: '{title}, bord staat stil',
  },
  'ca.ladder': {
    en: 'Mate ladder',
    es: 'Escalera de mates',
    nl: 'Matladder',
  },
  'ca.nextRung': {
    en: 'The next rung opens at {pass} of your last {win} at the first try.',
    es: 'El siguiente peldaño se abre con {pass} de tus últimos {win} a la primera.',
    nl: 'De volgende sport gaat open bij {pass} van je laatste {win} in één keer.',
  },
  'ca.ghostTitle': {
    en: 'Ghost puzzles · depth {n}',
    es: 'Ejercicios fantasma · profundidad {n}',
    nl: 'Spookpuzzels · diepte {n}',
  },
  'ca.visual': {
    en: 'Visualisation',
    us: 'Visualization',
    es: 'Visualización',
    nl: 'Visualisatie',
  },
  'ca.depthOpens': {
    en: 'Depth {next} opens at {pass} of your last {win} at depth {n}. Most puzzles come at your depth, some one easier or harder.',
    es: 'La profundidad {next} se abre con {pass} de tus últimos {win} a profundidad {n}. La mayoría de los ejercicios vienen a tu profundidad, algunos uno más fácil o más difícil.',
    nl: 'Diepte {next} gaat open bij {pass} van je laatste {win} op diepte {n}. De meeste puzzels komen op jouw diepte, sommige één makkelijker of moeilijker.',
  },
  'ca.why': {
    en: 'WHY',
    es: 'POR QUÉ',
    nl: 'WAAROM',
  },
  'ca.whyText': {
    en: 'Knowing a pattern is not enough if you cannot see it three moves ahead. Here the board <b>does not move</b>: you hold the position in your head. Click a piece and then its square, as on a normal board — but on the board you picture. The mate ladder trains calculating a forcing line to the end; ghost puzzles train keeping track of moves you do not see. Puzzles come about {off} below your tactics rating ({r}); they do not change it.',
    es: 'Conocer un patrón no basta si no puedes verlo tres jugadas antes. Aquí el tablero <b>no se mueve</b>: mantienes la posición en la cabeza. Haz clic en una pieza y luego en su casilla, como en un tablero normal, pero en el tablero que imaginas. La escalera de mates entrena calcular una línea forzada hasta el final; los ejercicios fantasma entrenan seguir jugadas que no ves. Los ejercicios vienen unos {off} por debajo de tu rating de táctica ({r}); no lo cambian.',
    nl: 'Een patroon kennen is niet genoeg als je het niet drie zetten vooruit ziet. Hier <b>beweegt het bord niet</b>: je houdt de stelling in je hoofd. Klik een stuk en dan het veld, zoals op een gewoon bord — maar op het bord dat je je voorstelt. De matladder traint het uitrekenen van een forcerende lijn tot het eind; spookpuzzels trainen het bijhouden van zetten die je niet ziet. Puzzels komen ongeveer {off} onder je tactiekrating ({r}); ze veranderen hem niet.',
  },
  'ca.ladderHelp': {
    en: 'Find the whole mate with a board that stays still. Every reply shows as an arrow and in the move list.',
    es: 'Encuentra el mate entero con un tablero que no se mueve. Cada respuesta aparece como una flecha y en la lista de jugadas.',
    nl: 'Vind de hele matvoering met een bord dat stil blijft staan. Elk antwoord verschijnt als pijl en in de zettenlijst.',
  },
  'ca.opensNext': {
    en: '{pass} of the last {win} opens the next',
    es: '{pass} de los últimos {win} abre el siguiente',
    nl: '{pass} van de laatste {win} opent de volgende',
  },
  'ca.opensAfter': {
    en: 'Opens after {title}',
    es: 'Se abre después de {title}',
    nl: 'Gaat open na {title}',
  },
  'ca.ghost': {
    en: 'Ghost puzzles',
    es: 'Ejercicios fantasma',
    nl: 'Spookpuzzels',
  },
  'ca.ghostHelp': {
    en: 'The board stops a few moves before the puzzle. The last moves play as arrows only; then find the best move in the position as it is now.',
    es: 'El tablero se detiene unas jugadas antes del ejercicio. Las últimas jugadas solo aparecen como flechas; luego encuentra la mejor jugada en la posición tal como está ahora.',
    nl: 'Het bord stopt een paar zetten voor de puzzel. De laatste zetten verschijnen alleen als pijlen; vind dan de beste zet in de stelling zoals die nu is.',
  },
  'ca.ghostMoves': {
    en: 'ghost {n|move|moves} · up to {max}',
    es: '{n|jugada fantasma|jugadas fantasma} · hasta {max}',
    nl: '{n|spookzet|spookzetten} · tot {max}',
  },
  'ca.train': {
    en: 'Train {n}',
    es: 'Entrenar {n}',
    nl: '{n} trainen',
  },
  'ca.depthTitle': {
    en: 'Depth {d}: {a}/{b}',
    es: 'Profundidad {d}: {a}/{b}',
    nl: 'Diepte {d}: {a}/{b}',
  },
  'ca.atDepth': {
    en: 'At depth {d}: {a} of the last {b}. {pass} of {win} opens the next depth.',
    es: 'A profundidad {d}: {a} de los últimos {b}. {pass} de {win} abre la siguiente profundidad.',
    nl: 'Op diepte {d}: {a} van de laatste {b}. {pass} van {win} opent de volgende diepte.',
  },
  'pr.toGo': {
    en: 'to go',
    es: 'por resolver',
    nl: 'te gaan',
  },
  'pr.solvedN': {
    en: '{n} solved',
    es: '{n} {n|resuelto|resueltos}',
    nl: '{n} opgelost',
  },
  'pr.missedN': {
    en: '{n} missed',
    es: '{n} {n|fallado|fallados}',
    nl: '{n} gemist',
  },
  'pr.worksToo': {
    en: '{move} works too. The book plays {book}.',
    es: '{move} también vale. El libro juega {book}.',
    nl: '{move} werkt ook. Het boek speelt {book}.',
  },
  'pr.another': {
    en: 'another move',
    es: 'otra jugada',
    nl: 'een andere zet',
  },
  'pr.notIt': {
    en: '{move} is not it.',
    es: '{move} no es.',
    nl: '{move} is het niet.',
  },
  'pr.bookPlays': {
    en: ' The book plays {move}.',
    es: ' El libro juega {move}.',
    nl: ' Het boek speelt {move}.',
  },
  'pr.moveWas': {
    en: ' The move was {move}.',
    es: ' La jugada era {move}.',
    nl: ' De zet was {move}.',
  },
  'pr.notPossible': {
    en: 'That move is not possible in the position as it is now. Picture it again.',
    es: 'Esa jugada no es posible en la posición tal como está ahora. Imagínala de nuevo.',
    nl: 'Die zet kan niet in de stelling zoals die nu is. Stel je hem opnieuw voor.',
  },
  'pr.thisPiece': {
    en: 'This piece moves. (A hint counts as a miss.)',
    es: 'Esta pieza se mueve. (Una pista cuenta como fallo.)',
    nl: 'Dit stuk moet zetten. (Een hint telt als misser.)',
  },
  'pr.arrow': {
    en: 'The arrow shows the move. Play it to go on (it counts as a miss).',
    es: 'La flecha muestra la jugada. Juégala para seguir (cuenta como fallo).',
    nl: 'De pijl toont de zet. Speel hem om verder te gaan (het telt als misser).',
  },
  'pr.unreadable': {
    en: 'This puzzle could not be read.',
    es: 'No se pudo leer este ejercicio.',
    nl: 'Deze puzzel kon niet worden gelezen.',
  },
  'pr.skip': {
    en: 'Skip',
    es: 'Saltar',
    nl: 'Overslaan',
  },
  'pr.yourCourse': {
    en: 'your course',
    es: 'tu curso',
    nl: 'je cursus',
  },
  'pr.watch1': {
    en: 'Watch the last move — the board will not show it.',
    es: 'Fíjate en la última jugada: el tablero no la mostrará.',
    nl: 'Let op de laatste zet — het bord laat hem niet zien.',
  },
  'pr.watchN': {
    en: 'Watch the last {n} moves — the board will not show them.',
    es: 'Fíjate en las últimas {n} jugadas: el tablero no las mostrará.',
    nl: 'Let op de laatste {n} zetten — het bord laat ze niet zien.',
  },
  'pr.toMoveStill': {
    en: '{side} to move · the board stays still: tap a piece, then its square',
    es: 'Juegan {side} · el tablero no se mueve: toca una pieza y luego su casilla',
    nl: '{side} aan zet · het bord staat stil: tik een stuk aan, dan het veld',
  },
  'pr.toMoveFind': {
    en: '{side} to move: find the best move',
    es: 'Juegan {side}: encuentra la mejor jugada',
    nl: '{side} aan zet: vind de beste zet',
  },
  'pr.solved': {
    en: 'Solved ✓',
    es: 'Resuelto ✓',
    nl: 'Opgelost ✓',
  },
  'pr.notFirst': {
    en: 'Not at the first try',
    es: 'No a la primera',
    nl: 'Niet in één keer',
  },
  'pr.whichMotif': {
    en: 'Which motif was it?',
    es: '¿Qué motivo era?',
    nl: 'Welk motief was het?',
  },
  'pr.timeTitle': {
    en: 'Time for this run',
    es: 'Tiempo de esta serie',
    nl: 'Tijd voor deze reeks',
  },
  'pr.targetT': {
    en: ' / target {time}',
    es: ' / objetivo {time}',
    nl: ' / doel {time}',
  },
  'pr.rated': {
    en: 'rated {n}',
    es: 'rating {n}',
    nl: 'rating {n}',
  },
  'pr.toMoveFull': {
    en: '{side} to move: find the best move.',
    es: 'Juegan {side}: encuentra la mejor jugada.',
    nl: '{side} aan zet: vind de beste zet.',
  },
  'pr.boardStays': {
    en: ' The board stays as it is: click a piece, then its square.',
    es: ' El tablero se queda como está: haz clic en una pieza y luego en su casilla.',
    nl: ' Het bord blijft zoals het is: klik een stuk aan, dan het veld.',
  },
  'pr.notOnBoard': {
    en: 'Not on the board: ',
    es: 'No está en el tablero: ',
    nl: 'Niet op het bord: ',
  },
  'pr.since': {
    en: 'Since then: ',
    es: 'Desde entonces: ',
    nl: 'Sindsdien: ',
  },
  'pr.yourLine': {
    en: 'Your line: ',
    es: 'Tu línea: ',
    nl: 'Jouw lijn: ',
  },
  'pr.else': {
    en: 'Something else',
    es: 'Otra cosa',
    nl: 'Iets anders',
  },
  'pr.solvedFirst': {
    en: 'Solved at the first try.',
    es: 'Resuelto a la primera.',
    nl: 'In één keer opgelost.',
  },
  'pr.comesBack': {
    en: 'Not at the first try: it comes back for review.',
    es: 'No a la primera: vuelve para repasar.',
    nl: 'Niet in één keer: hij komt terug om te herhalen.',
  },
  'pr.motifRight': {
    en: 'Motif named right: {list}.',
    es: 'Motivo bien nombrado: {list}.',
    nl: 'Motief goed benoemd: {list}.',
  },
  'pr.motif': {
    en: 'Motif: {list}.',
    es: 'Motivo: {list}.',
    nl: 'Motief: {list}.',
  },
  'pr.none': {
    en: 'none of these',
    es: 'ninguno de estos',
    nl: 'geen van deze',
  },
  'pr.finish': {
    en: 'Finish',
    es: 'Terminar',
    nl: 'Afronden',
  },
  'pr.next': {
    en: 'Next',
    es: 'Siguiente',
    nl: 'Volgende',
  },
  'pr.hintTitle': {
    en: 'Hint (H): the piece to move',
    es: 'Pista (H): la pieza que se mueve',
    nl: 'Hint (H): het stuk dat moet zetten',
  },
  'pr.hint': {
    en: 'Hint',
    es: 'Pista',
    nl: 'Hint',
  },
  'pr.showMove': {
    en: 'Show the move',
    es: 'Mostrar la jugada',
    nl: 'De zet tonen',
  },
  'pr.peekTitle': {
    en: 'Hold to see the real position (counts as a miss)',
    es: 'Mantén pulsado para ver la posición real (cuenta como fallo)',
    nl: 'Ingedrukt houden om de echte stelling te zien (telt als misser)',
  },
  'pr.peek': {
    en: 'Peek',
    es: 'Echar un vistazo',
    nl: 'Spieken',
  },
  'pr.stop': {
    en: 'Stop',
    es: 'Parar',
    nl: 'Stoppen',
  },
  'pr.onLichess': {
    en: 'This puzzle on Lichess',
    es: 'Este ejercicio en Lichess',
    nl: 'Deze puzzel op Lichess',
  },
  'co.endgames': {
    en: 'Endgames',
    es: 'Finales',
    nl: 'Eindspelen',
  },
  'co.mates': {
    en: 'Mating patterns',
    es: 'Patrones de mate',
    nl: 'Matpatronen',
  },
  'co.tactics': {
    en: 'Tactics',
    es: 'Táctica',
    nl: 'Tactiek',
  },
  'co.noPositions': {
    en: 'No positions found in {file}.',
    es: 'No se encontraron posiciones en {file}.',
    nl: 'Geen stellingen gevonden in {file}.',
  },
  'co.unreadable': {
    en: 'Could not read the file: {msg}',
    es: 'No se pudo leer el archivo: {msg}',
    nl: 'Het bestand kon niet worden gelezen: {msg}',
  },
  'co.title': {
    en: 'Your own material',
    es: 'Tu propio material',
    nl: 'Je eigen materiaal',
  },
  'co.help': {
    en: 'Import a course you own as a PGN file (Chessable, ChessMood, a book you typed in…). Its positions join the same training track: endgame positions go into the endgame sections that fit their material and are judged by the tablebase, mating patterns go into the pattern tests, your positions before the Lichess ones; tactics become bonus practice per motif under Tactics → Your courses (in the author’s order, with their own reviews, no rating). The author’s line and text are shown after you have played a position.',
    es: 'Importa un curso que tengas como archivo PGN (Chessable, ChessMood, un libro que pasaste a mano…). Sus posiciones se unen al mismo recorrido de entrenamiento: las posiciones de finales van a las secciones de finales que encajan con su material y las juzga la base de finales; los patrones de mate van a las pruebas de patrones, tus posiciones antes que las de Lichess; la táctica se convierte en práctica extra por motivo en Táctica → Tus cursos (en el orden del autor, con sus propios repasos, sin rating). La línea y el texto del autor se muestran después de jugar una posición.',
    nl: 'Importeer een cursus die je bezit als PGN-bestand (Chessable, ChessMood, een boek dat je hebt overgetypt…). De stellingen komen in hetzelfde trainingstraject: eindspelstellingen gaan naar de eindspelonderdelen die bij hun materiaal passen en worden beoordeeld door de tablebase, matpatronen gaan naar de patroontoetsen, jouw stellingen vóór die van Lichess; tactiek wordt extra oefening per motief onder Tactiek → Je cursussen (in de volgorde van de auteur, met eigen herhalingen, zonder rating). De lijn en tekst van de auteur verschijnen nadat je een stelling hebt gespeeld.',
  },
  'co.stay': {
    en: 'Your courses stay in this browser. With Google Drive connected (Settings) they are also kept in your own Drive, so your other devices get them too; they are never uploaded anywhere else.',
    es: 'Tus cursos se quedan en este navegador. Con Google Drive conectado (Ajustes) también se guardan en tu propio Drive, así que tus otros dispositivos también los reciben; nunca se suben a ningún otro sitio.',
    nl: 'Je cursussen blijven in deze browser. Met Google Drive gekoppeld (Instellingen) worden ze ook in je eigen Drive bewaard, zodat je andere apparaten ze ook krijgen; ze worden nergens anders naartoe geüpload.',
  },
  'co.reading': {
    en: 'Reading…',
    es: 'Leyendo…',
    nl: 'Lezen…',
  },
  'co.import': {
    en: 'Import a PGN file',
    es: 'Importar un archivo PGN',
    nl: 'Een PGN-bestand importeren',
  },
  'co.summary': {
    en: '{kind} · {n} positions{pages} · {c} chapters, {used} in the track{skipped}',
    es: '{kind} · {n} posiciones{pages} · {c} capítulos, {used} en el recorrido{skipped}',
    nl: '{kind} · {n} stellingen{pages} · {c} hoofdstukken, {used} in het traject{skipped}',
  },
  'co.pages': {
    en: ' · {n} text pages',
    es: ' · {n} páginas de texto',
    nl: ' · {n} tekstpagina’s',
  },
  'co.skipped': {
    en: ' · {n} unreadable, left out',
    es: ' · {n} ilegibles, excluidas',
    nl: ' · {n} onleesbaar, weggelaten',
  },
  'co.close': {
    en: 'Close',
    es: 'Cerrar',
    nl: 'Sluiten',
  },
  'co.where': {
    en: 'Where it goes',
    es: 'Dónde va',
    nl: 'Waar het heen gaat',
  },
  'co.deleteIt': {
    en: 'Delete it',
    es: 'Eliminarlo',
    nl: 'Verwijderen',
  },
  'co.keep': {
    en: 'Keep',
    es: 'Conservar',
    nl: 'Bewaren',
  },
  'co.deleteTitle': {
    en: 'Delete this course from this device (your scores stay)',
    es: 'Eliminar este curso de este dispositivo (tus puntuaciones se conservan)',
    nl: 'Deze cursus van dit apparaat verwijderen (je scores blijven)',
  },
  'co.older': {
    en: 'Imported with an older version: some puzzles start with the opponent’s mistake. Import the same file again on this device (or let Google Drive bring the new copy); your chapters and scores stay.',
    es: 'Importado con una versión anterior: algunos ejercicios empiezan con el error del rival. Importa de nuevo el mismo archivo en este dispositivo (o deja que Google Drive traiga la copia nueva); tus capítulos y puntuaciones se conservan.',
    nl: 'Geïmporteerd met een oudere versie: sommige puzzels beginnen met de fout van de tegenstander. Importeer hetzelfde bestand opnieuw op dit apparaat (of laat Google Drive de nieuwe kopie brengen); je hoofdstukken en scores blijven.',
  },
  'co.again': {
    en: 'Import again',
    es: 'Importar de nuevo',
    nl: 'Opnieuw importeren',
  },
  'co.egPath': {
    en: 'Endgame path (by material)',
    es: 'Camino de finales (por material)',
    nl: 'Eindspelpad (op materiaal)',
  },
  'co.egTest': {
    en: 'Endgame test (mixed)',
    es: 'Prueba de finales (mezclada)',
    nl: 'Eindspeltoets (gemengd)',
  },
  'co.skip': {
    en: 'Leave out',
    es: 'Excluir',
    nl: 'Weglaten',
  },
  'co.patternTest': {
    en: 'Pattern test: {title}',
    es: 'Prueba de patrones: {title}',
    nl: 'Patroontoets: {title}',
  },
  'co.newPattern': {
    en: 'New pattern test (this chapter)',
    es: 'Nueva prueba de patrones (este capítulo)',
    nl: 'Nieuwe patroontoets (dit hoofdstuk)',
  },
  'co.motif': {
    en: 'Motif: {name}',
    es: 'Motivo: {name}',
    nl: 'Motief: {name}',
  },
  'co.own': {
    en: 'A chapter of its own',
    es: 'Un capítulo propio',
    nl: 'Een eigen hoofdstuk',
  },
  'co.mixed': {
    en: 'Mixed test (motif not named)',
    es: 'Prueba mezclada (sin nombrar el motivo)',
    nl: 'Gemengde toets (motief niet genoemd)',
  },
  'co.about': {
    en: 'This course is about',
    es: 'Este curso trata de',
    nl: 'Deze cursus gaat over',
  },
  'co.positions': {
    en: '{n} {n|position|positions}',
    es: '{n} {n|posición|posiciones}',
    nl: '{n} {n|stelling|stellingen}',
  },
  'co.text': {
    en: ' · {n} text',
    es: ' · {n} de texto',
    nl: ' · {n} tekst',
  },
  'co.test': {
    en: ' · test',
    es: ' · prueba',
    nl: ' · toets',
  },
  'co.whereAria': {
    en: 'Where “{title}” goes',
    es: 'Dónde va «{title}»',
    nl: 'Waar ‘{title}’ heen gaat',
  },
} satisfies Record<string, Entry>;
