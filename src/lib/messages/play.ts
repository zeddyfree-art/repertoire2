import type { Entry } from './entry';

/** Play: games against Maia, the rating and the setup. */
export const play = {
  'pv.lvBeginner': {
    en: 'beginner',
    es: 'principiante',
    nl: 'beginner',
  },
  'pv.lvCasual': {
    en: 'casual player',
    es: 'jugador ocasional',
    nl: 'recreatieve speler',
  },
  'pv.lvClub': {
    en: 'club player',
    es: 'jugador de club',
    nl: 'clubspeler',
  },
  'pv.lvStrongClub': {
    en: 'strong club player',
    es: 'jugador de club fuerte',
    nl: 'sterke clubspeler',
  },
  'pv.lvExpert': {
    en: 'expert',
    es: 'experto',
    nl: 'expert',
  },
  'pv.lvMaster': {
    en: 'master',
    es: 'maestro',
    nl: 'meester',
  },
  'pv.ratedGame': {
    en: 'Your rated game',
    es: 'Tu partida con rating',
    nl: 'Je partij met rating',
  },
  'pv.tryAgain': {
    en: 'Try again',
    es: 'Reintentar',
    nl: 'Opnieuw proberen',
  },
  'pv.giveUp': {
    en: 'Give up (counts as a loss)',
    es: 'Rendirse (cuenta como derrota)',
    nl: 'Opgeven (telt als verlies)',
  },
  'pv.resuming': {
    en: 'Resuming… (loading the opponent; the clocks wait)',
    es: 'Reanudando… (cargando al rival; los relojes esperan)',
    nl: 'Hervatten… (de tegenstander wordt geladen; de klokken wachten)',
  },
  'pv.time': {
    en: 'Time: {tc}',
    es: 'Tiempo: {tc}',
    nl: 'Tijd: {tc}',
  },
  'pv.tc': {
    en: '{m} min + {s} s',
    es: '{m} min + {s} s',
    nl: '{m} min + {s} s',
  },
  'pv.noClock': {
    en: 'no clock',
    es: 'sin reloj',
    nl: 'geen klok',
  },
  'pv.minutes': {
    en: 'Minutes per side {n}',
    es: 'Minutos por bando {n}',
    nl: 'Minuten per kant {n}',
  },
  'pv.increment': {
    en: 'Increment per move {n}',
    es: 'Incremento por jugada {n}',
    nl: 'Increment per zet {n}',
  },
  'pv.timeHelp': {
    en: '0 minutes: no clock, take all the time you want. With a clock, running out of time loses the game.',
    es: '0 minutos: sin reloj, tómate todo el tiempo que quieras. Con reloj, quedarse sin tiempo pierde la partida.',
    nl: '0 minuten: geen klok, neem alle tijd die je wilt. Met een klok verlies je de partij als je tijd op is.',
  },
  'pv.practiceGames': {
    en: 'Your practice games',
    es: 'Tus partidas de práctica',
    nl: 'Je oefenpartijen',
  },
  'pv.score': {
    en: '{n} {n|game|games} · {w} won, {d} drawn, {l} lost',
    es: '{n} {n|partida|partidas} · {w} ganadas, {d} tablas, {l} perdidas',
    nl: '{n} {n|partij|partijen} · {w} gewonnen, {d} remise, {l} verloren',
  },
  'pv.openHelp': {
    en: 'Open a game for the analysis: its key moments, and your mistakes as training cards.',
    es: 'Abre una partida para ver el análisis: sus momentos clave y tus errores como tarjetas de entrenamiento.',
    nl: 'Open een partij voor de analyse: de belangrijke momenten, en je fouten als trainingskaarten.',
  },
  'pv.showAll': {
    en: 'Show all {n}',
    es: 'Mostrar las {n}',
    nl: 'Alle {n} tonen',
  },
  'pv.wholeInPlay': {
    en: 'Your whole repertoire (in play)',
    es: 'Todo tu repertorio (en juego)',
    nl: 'Je hele repertoire (in gebruik)',
  },
  'pv.whole': {
    en: 'whole repertoire',
    es: 'todo el repertorio',
    nl: 'hele repertoire',
  },
  'pv.ratingTitle': {
    en: 'Your rating against Maia',
    es: 'Tu rating contra Maia',
    nl: 'Je rating tegen Maia',
  },
  'pv.newRunTitle': {
    en: 'Start all ratings again at 400; this run stays to look back on',
    es: 'Empezar de nuevo todos los ratings en 400; esta serie se conserva para consultarla',
    nl: 'Alle ratings opnieuw beginnen op 400; deze reeks blijft bewaard om terug te kijken',
  },
  'pv.newRun': {
    en: 'New run…',
    es: 'Nueva serie…',
    nl: 'Nieuwe reeks…',
  },
  'pv.runs': {
    en: 'Runs',
    es: 'Series',
    nl: 'Reeksen',
  },
  'pv.now': {
    en: ' · now',
    es: ' · actual',
    nl: ' · nu',
  },
  'pv.started': {
    en: ' · started {date}',
    es: ' · iniciada el {date}',
    nl: ' · begonnen {date}',
  },
  'pv.games': {
    en: ' · {n} {n|game|games}',
    es: ' · {n} {n|partida|partidas}',
    nl: ' · {n} {n|partij|partijen}',
  },
  'pv.record': {
    en: ' · {w} won, {d} drawn, {l} lost',
    es: ' · {w} ganadas, {d} tablas, {l} perdidas',
    nl: ' · {w} gewonnen, {d} remise, {l} verloren',
  },
  'pv.peak': {
    en: ' · peak {n} ({cat})',
    es: ' · máximo {n} ({cat})',
    nl: ' · piek {n} ({cat})',
  },
  'pv.finished': {
    en: ' · finished',
    es: ' · terminada',
    nl: ' · afgelopen',
  },
  'pv.showGraph': {
    en: 'Show the {cat} graph',
    es: 'Mostrar el gráfico de {cat}',
    nl: 'De grafiek voor {cat} tonen',
  },
  'pv.catGames': {
    en: '{cat} · {n} {n|game|games}',
    es: '{cat} · {n} {n|partida|partidas}',
    nl: '{cat} · {n} {n|partij|partijen}',
  },
  'pv.noRated': {
    en: 'No rated games in this run yet: every rating starts at 400.',
    es: 'Todavía no hay partidas con rating en esta serie: cada rating empieza en 400.',
    nl: 'Nog geen partijen met rating in deze reeks: elke rating begint op 400.',
  },
  'pv.book': {
    en: '{n} {n|game|games}{side}: in your preparation for <b>{avg}</b> moves on average · <b>you left it</b> {you}× · Maia left it {maia}× · end of your preparation {end}×',
    es: '{n} {n|partida|partidas}{side}: en tu preparación durante <b>{avg}</b> jugadas de media · <b>la abandonaste tú</b> {you}× · la abandonó Maia {maia}× · fin de tu preparación {end}×',
    nl: '{n} {n|partij|partijen}{side}: gemiddeld <b>{avg}</b> zetten in je voorbereiding · <b>jij ging eruit</b> {you}× · Maia ging eruit {maia}× · einde van je voorbereiding {end}×',
  },
  'pv.withSide': {
    en: ' with {side}',
    es: ' con {side}',
    nl: ' met {side}',
  },
  'pv.noRatedSide': {
    en: ' · no rated games{side} in this run yet.',
    es: ' · todavía no hay partidas con rating{side} en esta serie.',
    nl: ' · nog geen partijen met rating{side} in deze reeks.',
  },
  'pv.glicko': {
    en: 'Glicko-2, as on Lichess, one rating per tempo; every run starts at 400. A “?” means provisional: not enough games yet to be sure, so the rating still moves in big steps. Maia here plays like a person (it does not always play its favourite move), so this is a rating on its own scale, close to Lichess but not the same.',
    us: 'Glicko-2, as on Lichess, one rating per tempo; every run starts at 400. A “?” means provisional: not enough games yet to be sure, so the rating still moves in big steps. Maia here plays like a person (it does not always play its favorite move), so this is a rating on its own scale, close to Lichess but not the same.',
    es: 'Glicko-2, como en Lichess, un rating por ritmo; cada serie empieza en 400. Un «?» significa provisional: aún no hay partidas suficientes para estar seguros, así que el rating todavía cambia a saltos grandes. Aquí Maia juega como una persona (no siempre juega su jugada favorita), así que es un rating con su propia escala, cercana a la de Lichess pero no igual.',
    nl: 'Glicko-2, zoals op Lichess, één rating per tempo; elke reeks begint op 400. Een ‘?’ betekent voorlopig: nog niet genoeg partijen om zeker te zijn, dus de rating beweegt nog in grote stappen. Maia speelt hier als een mens (niet altijd haar favoriete zet), dus dit is een rating op een eigen schaal, dicht bij Lichess maar niet hetzelfde.',
  },
  'pv.runN': {
    en: 'Run {n}',
    es: 'Serie {n}',
    nl: 'Reeks {n}',
  },
  'pv.runStarted': {
    en: '{name} started: every rating at 400',
    es: '{name} iniciada: todos los ratings en 400',
    nl: '{name} begonnen: elke rating op 400',
  },
  'pv.newRunDialog': {
    en: 'Start a new run',
    es: 'Empezar una nueva serie',
    nl: 'Een nieuwe reeks beginnen',
  },
  'pv.newRunHelp': {
    en: 'Every rating (bullet, blitz, rapid, classical) starts again at 400, as in a speedrun: beat stronger and stronger bots to climb. Your earlier runs stay, with their games and graphs, to look back on.',
    es: 'Cada rating (bullet, blitz, rápidas, clásicas) empieza de nuevo en 400, como en un speedrun: vence a bots cada vez más fuertes para subir. Tus series anteriores se conservan, con sus partidas y gráficos, para consultarlas.',
    nl: 'Elke rating (bullet, blitz, rapid, klassiek) begint opnieuw op 400, zoals in een speedrun: versla steeds sterkere bots om te klimmen. Je eerdere reeksen blijven bewaard, met hun partijen en grafieken, om op terug te kijken.',
  },
  'pv.name': {
    en: 'Name',
    es: 'Nombre',
    nl: 'Naam',
  },
  'pv.runPlaceholder': {
    en: 'e.g. Caro-Kann speedrun (or “Run {n}”)',
    es: 'p. ej. Speedrun Caro-Kann (o «Serie {n}»)',
    nl: 'bijv. Caro-Kann-speedrun (of ‘Reeks {n}’)',
  },
  'pv.aboutOpening': {
    en: 'About an opening (optional)',
    es: 'Sobre una apertura (opcional)',
    nl: 'Over een opening (optioneel)',
  },
  'pv.noOpening': {
    en: 'No particular opening',
    es: 'Ninguna apertura en particular',
    nl: 'Geen bepaalde opening',
  },
  'pv.wholeRandom': {
    en: 'Your whole repertoire: all in play, random colour',
    us: 'Your whole repertoire: all in play, random color',
    es: 'Todo tu repertorio: todo lo que está en juego, color al azar',
    nl: 'Je hele repertoire: alles in gebruik, willekeurige kleur',
  },
  'pv.runRepHelp': {
    en: 'For a new opening: the run shows how long your rated games with its colour stayed in your preparation, and who left it first — you or Maia. New games are played with its colour. With your whole repertoire, the colour is drawn for each game and every game is checked against your repertoires in play for its colour.',
    us: 'For a new opening: the run shows how long your rated games with its color stayed in your preparation, and who left it first — you or Maia. New games are played with its color. With your whole repertoire, the color is drawn for each game and every game is checked against your repertoires in play for its color.',
    es: 'Para una apertura nueva: la serie muestra cuánto tiempo tus partidas con rating con su color siguieron tu preparación, y quién la abandonó primero: tú o Maia. Las partidas nuevas se juegan con su color. Con todo tu repertorio, el color se sortea en cada partida y cada una se compara con tus repertorios en juego de ese color.',
    nl: 'Voor een nieuwe opening: de reeks toont hoe lang je partijen met rating met die kleur in je voorbereiding bleven, en wie er het eerst uit ging — jij of Maia. Nieuwe partijen worden met die kleur gespeeld. Met je hele repertoire wordt de kleur per partij geloot en wordt elke partij vergeleken met je repertoires in gebruik voor die kleur.',
  },
  'pv.startRun': {
    en: 'Start the run',
    es: 'Empezar la serie',
    nl: 'De reeks beginnen',
  },
  'pv.rated': {
    en: 'Rated',
    es: 'Con rating',
    nl: 'Met rating',
  },
  'pv.yourRating': {
    en: '· your {cat} rating {n}',
    es: '· tu rating de {cat} {n}',
    nl: '· je rating {cat} {n}',
  },
  'pv.stakes': {
    en: 'Against Maia {level}: win {win} · draw {draw} · loss {loss}. No take-backs and no repertoire hints. If you leave during the game, it waits for you here, but your clock keeps running.',
    es: 'Contra Maia {level}: victoria {win} · tablas {draw} · derrota {loss}. Sin deshacer jugadas ni pistas del repertorio. Si sales durante la partida, te espera aquí, pero tu reloj sigue corriendo.',
    nl: 'Tegen Maia {level}: winst {win} · remise {draw} · verlies {loss}. Geen zetten terugnemen en geen repertoirehints. Als je tijdens de partij weggaat, wacht ze hier op je, maar je klok blijft lopen.',
  },
  'pv.fair': {
    en: 'A fair opponent for you now:',
    es: 'Un rival justo para ti ahora:',
    nl: 'Een eerlijke tegenstander voor jou nu:',
  },
  'pv.casualHelp': {
    en: 'Casual: take-backs and hints allowed; your rating stays as it is.',
    es: 'Casual: se permite deshacer jugadas y pedir pistas; tu rating no cambia.',
    nl: 'Vrij: zetten terugnemen en hints mogen; je rating blijft zoals hij is.',
  },
  'pv.lookingUp': {
    en: 'Looking up the opponent’s moves here…',
    es: 'Buscando las jugadas del rival aquí…',
    nl: 'De zetten van de tegenstander hier opzoeken…',
  },
  'pv.firstMove': {
    en: 'The opponent’s first move — untick the ones you do not want to meet (for instance the main line, to practise the sidelines):',
    us: 'The opponent’s first move — untick the ones you do not want to meet (for instance the main line, to practice the sidelines):',
    es: 'La primera jugada del rival: desmarca las que no quieras encontrarte (por ejemplo la línea principal, para practicar las secundarias):',
    nl: 'De eerste zet van de tegenstander — vink uit wat je niet wilt tegenkomen (bijvoorbeeld de hoofdvariant, om de zijvarianten te oefenen):',
  },
  'pv.rare': {
    en: 'rare',
    es: 'rara',
    nl: 'zeldzaam',
  },
  'pv.notPreparedTitle': {
    en: 'Not in your repertoire yet: you are on your own',
    es: 'Aún no está en tu repertorio: estás por tu cuenta',
    nl: 'Nog niet in je repertoire: je staat er alleen voor',
  },
  'pv.notPrepared': {
    en: '· not prepared',
    es: '· sin preparar',
    nl: '· niet voorbereid',
  },
  'pv.more': {
    en: '{n} more',
    es: '{n} más',
    nl: 'nog {n}',
  },
  'pv.connect': {
    en: 'Connect Lichess (Settings) to see every move people play here, not only your prepared ones.',
    es: 'Conecta Lichess (Ajustes) para ver todas las jugadas que se juegan aquí, no solo las que tienes preparadas.',
    nl: 'Koppel Lichess (Instellingen) om elke zet te zien die mensen hier spelen, niet alleen je voorbereide.',
  },
  'pv.series': {
    en: 'Each one once, the most played first: a series of {n} {n|game|games}',
    es: 'Cada una una vez, primero la más jugada: una serie de {n} {n|partida|partidas}',
    nl: 'Elk één keer, de meest gespeelde eerst: een reeks van {n} {n|partij|partijen}',
  },
  'pv.tickOne': {
    en: 'Tick at least one move.',
    es: 'Marca al menos una jugada.',
    nl: 'Vink minstens één zet aan.',
  },
  'pv.kicker': {
    en: 'YOUR NEXT GAME',
    es: 'TU PRÓXIMA PARTIDA',
    nl: 'JE VOLGENDE PARTIJ',
  },
  'pv.choose': {
    en: 'Choose your challenge',
    es: 'Elige tu reto',
    nl: 'Kies je uitdaging',
  },
  'pv.chooseLead': {
    en: 'Against a human-like opponent: it plays like a real person of the chosen rating.',
    es: 'Contra un rival de estilo humano: juega como una persona real del rating elegido.',
    nl: 'Tegen een menselijk spelende tegenstander: die speelt als een echt mens van de gekozen rating.',
  },
  'pv.gameType': {
    en: 'Game type',
    es: 'Tipo de partida',
    nl: 'Soort partij',
  },
  'pv.casual': {
    en: 'Casual practice',
    es: 'Práctica libre',
    nl: 'Vrij oefenen',
  },
  'pv.casualLead': {
    en: 'Learn at your own pace',
    es: 'Aprende a tu ritmo',
    nl: 'Leer in je eigen tempo',
  },
  'pv.ratedOnlyStart': {
    en: 'Rated games must start from the initial position',
    es: 'Las partidas con rating deben empezar desde la posición inicial',
    nl: 'Partijen met rating moeten vanuit de beginstelling starten',
  },
  'pv.ratedTitle': {
    en: 'Play with a clock and track your Maia rating',
    es: 'Juega con reloj y sigue tu rating contra Maia',
    nl: 'Speel met een klok en volg je rating tegen Maia',
  },
  'pv.ratedChallenge': {
    en: 'Rated challenge',
    es: 'Reto con rating',
    nl: 'Uitdaging met rating',
  },
  'pv.ratedLead': {
    en: 'Timed games and rating',
    es: 'Partidas con reloj y rating',
    nl: 'Partijen op tijd en rating',
  },
  'pv.startFrom': {
    en: 'Start from',
    es: 'Empezar desde',
    nl: 'Beginnen vanaf',
  },
  'pv.moveToMove': {
    en: 'move {n}, {side} to move',
    es: 'jugada {n}, juegan {side}',
    nl: 'zet {n}, {side} aan zet',
  },
  'pv.startShort': {
    en: 'start',
    es: 'inicio',
    nl: 'begin',
  },
  'pv.startPos': {
    en: 'the starting position',
    es: 'la posición inicial',
    nl: 'de beginstelling',
  },
  'pv.fromMove1': {
    en: 'from move 1',
    es: 'desde la jugada 1',
    nl: 'vanaf zet 1',
  },
  'pv.strength': {
    en: 'Opponent strength: {n} {name}',
    es: 'Fuerza del rival: {n} {name}',
    nl: 'Sterkte van de tegenstander: {n} {name}',
  },
  'pv.yourCatRating': {
    en: 'your {cat} rating {n}',
    es: 'tu rating de {cat} {n}',
    nl: 'je rating {cat} {n}',
  },
  'pv.yourRatingAbout': {
    en: 'your rating ≈ {n}',
    es: 'tu rating ≈ {n}',
    nl: 'je rating ≈ {n}',
  },
  'pv.youPlay': {
    en: 'You play',
    es: 'Juegas con',
    nl: 'Je speelt',
  },
  'pv.randomTitle': {
    en: 'White or Black, drawn for each game',
    es: 'Blancas o negras, sorteado en cada partida',
    nl: 'Wit of zwart, per partij geloot',
  },
  'pv.random': {
    en: 'Random',
    es: 'Al azar',
    nl: 'Willekeurig',
  },
  'pv.needClock': {
    en: 'Rated games need a clock.',
    es: 'Las partidas con rating necesitan reloj.',
    nl: 'Partijen met rating hebben een klok nodig.',
  },
  'pv.casualFromPos': {
    en: 'Rated games start from the starting position; this one is casual.',
    es: 'Las partidas con rating empiezan desde la posición inicial; esta es libre.',
    nl: 'Partijen met rating beginnen vanuit de beginstelling; deze is vrij.',
  },
  'pv.choices': {
    en: 'Opponent\'s opening choices',
    es: 'Elección de aperturas del rival',
    nl: 'Openingskeuzes van de tegenstander',
  },
  'pv.realistic': {
    en: 'Like real opponents',
    es: 'Como rivales reales',
    nl: 'Zoals echte tegenstanders',
  },
  'pv.realisticHelp': {
    en: 'Plays what people at this level actually play (Lichess database), then thinks for itself. Tests whether your preparation holds up — including moves you have not prepared.',
    es: 'Juega lo que realmente juega la gente de este nivel (base de datos de Lichess) y luego piensa por sí mismo. Pone a prueba tu preparación, incluidas las jugadas que no has preparado.',
    nl: 'Speelt wat mensen op dit niveau echt spelen (Lichess-database) en denkt daarna zelf na. Test of je voorbereiding standhoudt — ook tegen zetten die je niet hebt voorbereid.',
  },
  'pv.inside': {
    en: 'Stay inside my repertoire',
    es: 'Quedarse dentro de mi repertorio',
    nl: 'Binnen mijn repertoire blijven',
  },
  'pv.insideHelp': {
    en: 'Follows your prepared lines as long as they last (popular replies more often), then plays on as a human would. Good for rehearsing what you studied.',
    es: 'Sigue tus líneas preparadas mientras duren (las respuestas populares más a menudo) y luego sigue jugando como lo haría una persona. Bueno para repasar lo que has estudiado.',
    nl: 'Volgt je voorbereide varianten zolang ze duren (populaire antwoorden vaker) en speelt daarna verder zoals een mens zou doen. Goed om te herhalen wat je hebt bestudeerd.',
  },
  'pv.weak': {
    en: 'Aim at my weak spots',
    es: 'Atacar mis puntos débiles',
    nl: 'Op mijn zwakke plekken mikken',
  },
  'pv.weakHelp': {
    en: 'Also inside your repertoire, but it steers towards the lines you know least well: moves that are due, that you keep missing, or that you have not learned yet.',
    es: 'También dentro de tu repertorio, pero se dirige a las líneas que peor conoces: jugadas pendientes, que fallas a menudo o que aún no has aprendido.',
    nl: 'Ook binnen je repertoire, maar het stuurt naar de varianten die je het minst goed kent: zetten die aan de beurt zijn, die je blijft missen of die je nog niet hebt geleerd.',
  },
  'pv.ratedReal': {
    en: 'In a rated game the opponent always plays like real opponents.',
    es: 'En una partida con rating el rival siempre juega como los rivales reales.',
    nl: 'In een partij met rating speelt de tegenstander altijd zoals echte tegenstanders.',
  },
  'pv.tipConnect': {
    en: 'Tip: connect Lichess in Settings so the opponent can use real game statistics.',
    es: 'Consejo: conecta Lichess en Ajustes para que el rival pueda usar estadísticas de partidas reales.',
    nl: 'Tip: koppel Lichess in Instellingen, zodat de tegenstander echte partijstatistieken kan gebruiken.',
  },
  'pv.help': {
    en: 'Help during the game',
    es: 'Ayuda durante la partida',
    nl: 'Hulp tijdens de partij',
  },
  'pv.notRated': {
    en: ' (not in rated games)',
    es: ' (no en partidas con rating)',
    nl: ' (niet bij partijen met rating)',
  },
  'pv.coach': {
    en: 'Tell me when I leave my repertoire',
    es: 'Avisarme cuando salga de mi repertorio',
    nl: 'Zeg het als ik mijn repertoire verlaat',
  },
  'pv.hints': {
    en: 'Show my prepared move when I pick up a piece — only for moves I am still learning',
    es: 'Mostrar mi jugada preparada al coger una pieza, solo para las jugadas que aún estoy aprendiendo',
    nl: 'Mijn voorbereide zet tonen als ik een stuk oppak — alleen voor zetten die ik nog aan het leren ben',
  },
  'pv.colours': {
    en: 'Colour my moves: good, inaccuracy, mistake, blunder (the engine judges each move as you play)',
    us: 'Color my moves: good, inaccuracy, mistake, blunder (the engine judges each move as you play)',
    es: 'Colorear mis jugadas: buena, imprecisión, error, error grave (el motor juzga cada jugada mientras juegas)',
    nl: 'Mijn zetten kleuren: goed, onnauwkeurigheid, fout, blunder (de engine beoordeelt elke zet terwijl je speelt)',
  },
  'pv.scopeLabel': {
    en: 'Your repertoire:',
    es: 'Tu repertorio:',
    nl: 'Je repertoire:',
  },
  'pv.scopeHelp': {
    en: 'What your moves are checked against: the “in your repertoire” mark, the hints, and the opponent that stays inside your repertoire. One repertoire counts for its own colour; the other colour keeps all in play.',
    us: 'What your moves are checked against: the “in your repertoire” mark, the hints, and the opponent that stays inside your repertoire. One repertoire counts for its own color; the other color keeps all in play.',
    es: 'Con qué se comparan tus jugadas: la marca «en tu repertorio», las pistas y el rival que se queda dentro de tu repertorio. Un repertorio cuenta para su propio color; el otro color mantiene todos los que están en juego.',
    nl: 'Waarmee je zetten worden vergeleken: het teken ‘in je repertoire’, de hints, en de tegenstander die binnen je repertoire blijft. Eén repertoire telt voor de eigen kleur; voor de andere kleur blijven alle repertoires in gebruik.',
  },
  'pv.downloading': {
    en: 'Downloading Maia… {n}%',
    es: 'Descargando Maia… {n}%',
    nl: 'Maia downloaden… {n}%',
  },
  'pv.preparing': {
    en: 'Preparing…',
    es: 'Preparando…',
    nl: 'Voorbereiden…',
  },
  'pv.download': {
    en: 'Download Maia (±{mb} MB) and start',
    es: 'Descargar Maia (±{mb} MB) y empezar',
    nl: 'Maia downloaden (±{mb} MB) en beginnen',
  },
  'pv.startGame': {
    en: 'Start game',
    es: 'Empezar partida',
    nl: 'Partij beginnen',
  },
  'pv.oneTime': {
    en: 'One-time download, then it works offline too.',
    es: 'Se descarga una sola vez y luego funciona también sin conexión.',
    nl: 'Eenmalige download, daarna werkt het ook offline.',
  },
  'pv.maiaAbout': {
    en: 'Opponent: Maia-3 by the CSSLab (University of Toronto) — a network trained on millions of human games that predicts what a player of a given rating would play. In the opening it uses the Lichess database at the same level, like Noctie.',
    es: 'Rival: Maia-3 del CSSLab (Universidad de Toronto), una red entrenada con millones de partidas humanas que predice qué jugaría un jugador de un rating dado. En la apertura usa la base de datos de Lichess del mismo nivel, como Noctie.',
    nl: 'Tegenstander: Maia-3 van het CSSLab (Universiteit van Toronto) — een netwerk, getraind op miljoenen partijen van mensen, dat voorspelt wat een speler van een bepaalde rating zou spelen. In de opening gebruikt het de Lichess-database op hetzelfde niveau, zoals Noctie.',
  },
  'pv.stalemate': {
    en: 'Draw by stalemate',
    es: 'Tablas por ahogado',
    nl: 'Remise door pat',
  },
  'pv.insufficient': {
    en: 'Draw (insufficient material)',
    es: 'Tablas (material insuficiente)',
    nl: 'Remise (onvoldoende materiaal)',
  },
  'pv.mate': {
    en: '{side} wins by checkmate',
    es: 'Ganan las {side} por jaque mate',
    nl: '{side} wint door schaakmat',
  },
  'pv.threefold': {
    en: 'Draw by threefold repetition',
    es: 'Tablas por triple repetición',
    nl: 'Remise door drievoudige herhaling',
  },
  'pv.timeDraw': {
    en: 'Draw: {side} ran out of time, but {other} cannot win',
    es: 'Tablas: a las {side} se les acabó el tiempo, pero las {other} no pueden ganar',
    nl: 'Remise: {side} had geen tijd meer, maar {other} kan niet winnen',
  },
  'pv.onTime': {
    en: '{side} wins on time',
    es: 'Ganan las {side} por tiempo',
    nl: '{side} wint op tijd',
  },
  'pv.up': {
    en: 'Up in material: {pieces}',
    es: 'Ventaja material: {pieces}',
    nl: 'Materiaal voor: {pieces}',
  },
  'pv.left': {
    en: 'You left the game',
    es: 'Abandonaste la partida',
    nl: 'Je hebt de partij verlaten',
  },
  'pv.resumed': {
    en: 'Game resumed.',
    es: 'Partida reanudada.',
    nl: 'Partij hervat.',
  },
  'pv.ranAway': {
    en: ' Your clock ran while you were away ({time}).',
    es: ' Tu reloj siguió corriendo mientras no estabas ({time}).',
    nl: ' Je klok liep door terwijl je weg was ({time}).',
  },
  'pv.white': {
    en: 'White',
    es: 'blancas',
    nl: 'Wit',
  },
  'pv.black': {
    en: 'Black',
    es: 'negras',
    nl: 'Zwart',
  },
  'piece.pawn': {
    en: 'pawn',
    es: 'peón',
    nl: 'pion',
  },
  'piece.knight': {
    en: 'knight',
    es: 'caballo',
    nl: 'paard',
  },
  'piece.bishop': {
    en: 'bishop',
    es: 'alfil',
    nl: 'loper',
  },
  'piece.rook': {
    en: 'rook',
    es: 'torre',
    nl: 'toren',
  },
  'piece.queen': {
    en: 'queen',
    es: 'dama',
    nl: 'dame',
  },
  'piece.king': {
    en: 'king',
    es: 'rey',
    nl: 'koning',
  },
  'pv.notPrepFirst': {
    en: '{san}: a move you have not prepared — you are on your own. Afterwards, <b>Open in Build</b> to add your answer.',
    es: '{san}: una jugada que no has preparado; estás por tu cuenta. Después, <b>Abrir en Construir</b> para añadir tu respuesta.',
    nl: '{san}: een zet die je niet hebt voorbereid — je staat er alleen voor. Kies daarna <b>Openen in Bouwen</b> om je antwoord toe te voegen.',
  },
  'pv.oppLeft': {
    en: 'The opponent left your preparation with {san} — you are on your own now.',
    es: 'El rival salió de tu preparación con {san}; ahora estás por tu cuenta.',
    nl: 'De tegenstander verliet je voorbereiding met {san} — je staat er nu alleen voor.',
  },
  'pv.youLeft': {
    en: 'You left your repertoire: you prepared <b>{moves}</b> here.',
    es: 'Saliste de tu repertorio: aquí tenías preparada <b>{moves}</b>.',
    nl: 'Je verliet je repertoire: je had hier <b>{moves}</b> voorbereid.',
  },
  'pv.or': {
    en: ' or ',
    es: ' o ',
    nl: ' of ',
  },
  'pv.thinking': {
    en: 'Maia {n} is thinking…',
    es: 'Maia {n} está pensando…',
    nl: 'Maia {n} denkt na…',
  },
  'pv.yourMove': {
    en: 'Your move',
    es: 'Tu jugada',
    nl: 'Jij bent aan zet',
  },
  'pv.you': {
    en: 'You',
    es: 'Tú',
    nl: 'Jij',
  },
  'pv.ratedTag': {
    en: ' · rated',
    es: ' · con rating',
    nl: ' · met rating',
  },
  'pv.plays': {
    en: '{level} · plays {side} · {tc}',
    es: '{level} · juega con {side} · {tc}',
    nl: '{level} · speelt {side} · {tc}',
  },
  'pv.ratedCat': {
    en: ' · rated {cat}',
    es: ' · {cat} con rating',
    nl: ' · {cat} met rating',
  },
  'pv.inRep': {
    en: 'in your repertoire',
    es: 'en tu repertorio',
    nl: 'in je repertoire',
  },
  'pv.sideline': {
    en: 'Sideline {i} of {n}: {san}',
    es: 'Línea secundaria {i} de {n}: {san}',
    nl: 'Zijvariant {i} van {n}: {san}',
  },
  'pv.catRating': {
    en: '{cat} rating',
    es: 'Rating de {cat}',
    nl: 'Rating {cat}',
  },
  'pv.ratedNote': {
    en: 'Rated game: no take-backs. If you leave, the game waits for you here, but your clock keeps running.',
    es: 'Partida con rating: no se puede deshacer. Si sales, la partida te espera aquí, pero tu reloj sigue corriendo.',
    nl: 'Partij met rating: geen zetten terugnemen. Als je weggaat, wacht de partij hier op je, maar je klok blijft lopen.',
  },
  'pv.takeBack': {
    en: 'Take back',
    es: 'Deshacer',
    nl: 'Terugnemen',
  },
  'pv.resigned': {
    en: '{side} wins (you resigned)',
    es: 'Ganan las {side} (abandonaste)',
    nl: '{side} wint (jij gaf op)',
  },
  'pv.resign': {
    en: 'Resign',
    es: 'Abandonar',
    nl: 'Opgeven',
  },
  'pv.nextSideline': {
    en: 'Next sideline: {san} ({i} of {n})',
    es: 'Siguiente línea secundaria: {san} ({i} de {n})',
    nl: 'Volgende zijvariant: {san} ({i} van {n})',
  },
  'pv.seriesDone': {
    en: 'Series done ✓ — again from the first',
    es: 'Serie terminada ✓: de nuevo desde la primera',
    nl: 'Reeks klaar ✓ — opnieuw vanaf de eerste',
  },
  'pv.again': {
    en: 'Play again',
    es: 'Jugar otra vez',
    nl: 'Nog een keer spelen',
  },
  'pv.flip': {
    en: 'Flip board',
    es: 'Girar el tablero',
    nl: 'Bord draaien',
  },
  'pv.analyseTitle': {
    en: 'The engine\'s analysis of this game, and your mistakes as training cards',
    es: 'El análisis del motor de esta partida y tus errores como tarjetas de entrenamiento',
    nl: 'De analyse van deze partij door de engine, en je fouten als trainingskaarten',
  },
  'pv.analyse': {
    en: 'Analyse this game',
    us: 'Analyze this game',
    es: 'Analizar esta partida',
    nl: 'Deze partij analyseren',
  },
  'pv.saved': {
    en: 'Saved in your practice games.',
    es: 'Guardada en tus partidas de práctica.',
    nl: 'Bewaard bij je oefenpartijen.',
  },
  'pv.openBuildTitle': {
    en: 'Load this game on the build board to add moves to your repertoire',
    es: 'Cargar esta partida en el tablero de Construir para añadir jugadas a tu repertorio',
    nl: 'Deze partij op het bouwbord laden om zetten aan je repertoire toe te voegen',
  },
  'pv.copied': {
    en: 'PGN copied',
    es: 'PGN copiado',
    nl: 'PGN gekopieerd',
  },
  'pv.noCopy': {
    en: 'Could not copy',
    es: 'No se pudo copiar',
    nl: 'Kopiëren lukte niet',
  },
  'pv.copy': {
    en: 'Copy PGN',
    es: 'Copiar PGN',
    nl: 'PGN kopiëren',
  },
  'pv.newGame': {
    en: 'New game…',
    es: 'Nueva partida…',
    nl: 'Nieuwe partij…',
  },
  'pv.tags': {
    en: 'Tags: {book} your prepared line · {db} Lichess games at this level · {maia} the network\'s own choice.',
    es: 'Etiquetas: {book} tu línea preparada · {db} partidas de Lichess de este nivel · {maia} la elección propia de la red.',
    nl: 'Labels: {book} je voorbereide variant · {db} Lichess-partijen op dit niveau · {maia} de eigen keuze van het netwerk.',
  },
  'pv.bookTag': {
    en: 'book',
    es: 'libro',
    nl: 'boek',
  },
  'pv.noMoves': {
    en: 'No moves yet.',
    es: 'Todavía no hay jugadas.',
    nl: 'Nog geen zetten.',
  },
  'vd.book': {
    en: 'Book move',
    es: 'Jugada de libro',
    nl: 'Boekzet',
  },
  'vd.good': {
    en: 'Good move',
    es: 'Buena jugada',
    nl: 'Goede zet',
  },
  'vd.inaccuracy': {
    en: 'Inaccuracy',
    es: 'Imprecisión',
    nl: 'Onnauwkeurigheid',
  },
  'vd.mistake': {
    en: 'Mistake',
    es: 'Error',
    nl: 'Fout',
  },
  'vd.blunder': {
    en: 'Blunder',
    es: 'Error grave',
    nl: 'Blunder',
  },
  'pv.wasBetter': {
    en: ' — {move} was better',
    es: ' — {move} era mejor',
    nl: ' — {move} was beter',
  },
  'pv.judging': {
    en: '{move}: judging…',
    es: '{move}: evaluando…',
    nl: '{move}: beoordelen…',
  },
  'cat.bullet': {
    en: 'Bullet',
    es: 'Bullet',
    nl: 'Bullet',
  },
  'cat.blitz': {
    en: 'Blitz',
    es: 'Blitz',
    nl: 'Blitz',
  },
  'cat.rapid': {
    en: 'Rapid',
    es: 'Rápidas',
    nl: 'Rapid',
  },
  'cat.classical': {
    en: 'Classical',
    es: 'Clásicas',
    nl: 'Klassiek',
  },
} satisfies Record<string, Entry>;
