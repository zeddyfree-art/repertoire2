import type { Entry } from './entry';

/** The Train tab: today's session, a repertoire's own tab, whole lines, practice and the mistake cards. */
export const train = {
  'tr.back': {
    en: 'Back',
    es: 'Volver',
    nl: 'Terug',
  },
  'tr.stop': {
    en: 'Stop',
    es: 'Parar',
    nl: 'Stoppen',
  },
  'tr.hint': {
    en: 'Hint',
    es: 'Pista',
    nl: 'Hint',
  },
  'tr.continue': {
    en: 'Continue',
    es: 'Continuar',
    nl: 'Verder',
  },
  'tr.cancel': {
    en: 'Cancel',
    es: 'Cancelar',
    nl: 'Annuleren',
  },
  'tr.undo': {
    en: 'Undo',
    es: 'Deshacer',
    nl: 'Ongedaan maken',
  },
  'tr.toGo': {
    en: 'to go',
    es: 'por hacer',
    nl: 'te gaan',
  },
  'tr.right': {
    en: '{n} right',
    es: '{n} bien',
    nl: '{n} goed',
  },
  'tr.wrong': {
    en: '{n} wrong',
    es: '{n} mal',
    nl: '{n} fout',
  },
  'tr.start': {
    en: 'Starting position',
    es: 'Posición inicial',
    nl: 'Beginstelling',
  },
  'tr.sessionDone': {
    en: 'Session complete 🎉',
    es: 'Sesión completada 🎉',
    nl: 'Sessie klaar 🎉',
  },
  'tr.rightFirst': {
    en: 'right first time',
    es: 'bien a la primera',
    nl: 'in één keer goed',
  },
  'tr.wrongSoon': {
    en: 'wrong (coming back soon)',
    es: 'mal (vuelven pronto)',
    nl: 'fout (komen snel terug)',
  },
  'tr.stillDue': {
    en: 'still due',
    es: 'aún pendientes',
    nl: 'nog te herhalen',
  },
  'tr.due': {
    en: 'due',
    es: 'pendientes',
    nl: 'te herhalen',
  },
  'tr.new': {
    en: 'new',
    es: 'nuevas',
    nl: 'nieuw',
  },
  'tr.reviewed': {
    en: 'reviewed',
    es: 'repasadas',
    nl: 'herhaald',
  },
  'tr.learned': {
    en: 'learned',
    es: 'aprendidas',
    nl: 'geleerd',
  },
  'tr.review': {
    en: 'Review ({n})',
    es: 'Repasar ({n})',
    nl: 'Herhalen ({n})',
  },
  'tr.learnNew': {
    en: 'Learn new moves ({n})',
    es: 'Aprender jugadas nuevas ({n})',
    nl: 'Nieuwe zetten leren ({n})',
  },
  'tr.newMove': {
    en: 'New move: play <b>{san}</b>',
    es: 'Jugada nueva: juega <b>{san}</b>',
    nl: 'Nieuwe zet: speel <b>{san}</b>',
  },
  'tr.notRep': {
    en: 'Not your repertoire move. Play <b>{san}</b>.',
    es: 'No es la jugada de tu repertorio. Juega <b>{san}</b>.',
    nl: 'Niet de zet uit je repertoire. Speel <b>{san}</b>.',
  },
  'tr.onceMoreNoArrow': {
    en: 'Now once more, without the arrow.',
    es: 'Ahora otra vez, sin la flecha.',
    nl: 'Nu nog een keer, zonder de pijl.',
  },
  'tr.openBuild': {
    en: 'Open in Build',
    es: 'Abrir en Construir',
    nl: 'Openen in Bouwen',
  },
  'tr.openBuildTitle': {
    en: 'Open this position on the build board (ends the session; your progress is saved)',
    es: 'Abre esta posición en el tablero de Construir (termina la sesión; tu progreso se guarda)',
    nl: 'Open deze stelling op het bouwbord (beëindigt de sessie; je voortgang wordt bewaard)',
  },
  'tr.lichess': {
    en: 'Analyse on Lichess',
    us: 'Analyze on Lichess',
    es: 'Analizar en Lichess',
    nl: 'Analyseren op Lichess',
  },
  'tr.lichessTitle': {
    en: 'Analyse this position on Lichess, in a new tab',
    us: 'Analyze this position on Lichess, in a new tab',
    es: 'Analiza esta posición en Lichess, en una pestaña nueva',
    nl: 'Analyseer deze stelling op Lichess, in een nieuw tabblad',
  },
  'tr.note': {
    en: 'Note',
    es: 'Nota',
    nl: 'Notitie',
  },
  'tr.fromLast': {
    en: 'From the last card',
    es: 'De la tarjeta anterior',
    nl: 'Van de vorige kaart',
  },
  'tr.yourMove': {
    en: 'Your move.',
    es: 'Tu jugada.',
    nl: 'Jij bent aan zet.',
  },
  'tr.settings': {
    en: 'Settings',
    es: 'Ajustes',
    nl: 'Instellingen',
  },
  'tv.title': {
    en: 'Train: {name}',
    es: 'Entrenar: {name}',
    nl: 'Trainen: {name}',
  },
  'tv.whole': {
    en: 'Whole repertoire',
    es: 'Todo el repertorio',
    nl: 'Hele repertoire',
  },
  'tv.more': {
    en: 'More for {name}',
    es: 'Más para {name}',
    nl: 'Meer voor {name}',
  },
  'tv.resume': {
    en: 'Resume training',
    es: 'Reanudar el entrenamiento',
    nl: 'Training hervatten',
  },
  'tv.pause': {
    en: 'Pause training',
    es: 'Pausar el entrenamiento',
    nl: 'Training pauzeren',
  },
  'tv.drill': {
    en: 'Drill the whole branch ({n})',
    es: 'Repasar toda la rama ({n})',
    nl: 'De hele tak drillen ({n})',
  },
  'tv.resetBranch': {
    en: 'Reset this branch…',
    es: 'Reiniciar esta rama…',
    nl: 'Deze tak resetten…',
  },
  'tv.resetAll': {
    en: 'Reset progress…',
    es: 'Reiniciar el progreso…',
    nl: 'Voortgang resetten…',
  },
  'tv.resumed': {
    en: 'Training of “{name}” resumed',
    es: 'Entrenamiento de «{name}» reanudado',
    nl: 'Training van ‘{name}’ hervat',
  },
  'tv.paused': {
    en: 'Training of “{name}” paused',
    es: 'Entrenamiento de «{name}» en pausa',
    nl: 'Training van ‘{name}’ gepauzeerd',
  },
  'tv.onlyBranch': {
    en: 'Only the branch after <b>{line}</b>',
    es: 'Solo la rama después de <b>{line}</b>',
    nl: 'Alleen de tak na <b>{line}</b>',
  },
  'tv.pausedNotice': {
    en: '<b>Training paused.</b> This repertoire asks for no reviews and does not count as due. Practicing all lines still works.',
    us: '<b>Training paused.</b> This repertoire asks for no reviews and does not count as due. Practicing all lines still works.',
    es: '<b>Entrenamiento en pausa.</b> Este repertorio no pide repasos ni cuenta como pendiente. Practicar todas las líneas sigue funcionando.',
    nl: '<b>Training gepauzeerd.</b> Dit repertoire vraagt geen herhalingen en telt niet mee als te herhalen. Alle varianten oefenen kan nog steeds.',
  },
  'tv.resumeBtn': {
    en: 'Resume',
    es: 'Reanudar',
    nl: 'Hervatten',
  },
  'tv.emptyDeeper': {
    en: 'This branch starts after move {depth}, how deep you train this repertoire. Go deeper to train it.',
    es: 'Esta rama empieza después de la jugada {depth}, hasta donde entrenas este repertorio. Entrena más profundo para practicarla.',
    nl: 'Deze tak begint na zet {depth}, zo diep train je dit repertoire. Train dieper om hem te oefenen.',
  },
  'tv.emptyBranch': {
    en: 'There are none of your moves in this branch yet.',
    es: 'Todavía no hay jugadas tuyas en esta rama.',
    nl: 'Er staan nog geen zetten van jou in deze tak.',
  },
  'tv.empty': {
    en: 'No moves to train yet. Build your repertoire first.',
    es: 'Aún no hay jugadas para entrenar. Construye primero tu repertorio.',
    nl: 'Nog geen zetten om te trainen. Bouw eerst je repertoire.',
  },
  'tv.progressTitle': {
    en: 'Share of trainable SRS moves reviewed at least once; not a mastery score',
    es: 'Parte de las jugadas entrenables repasadas al menos una vez; no mide el dominio',
    nl: 'Deel van de trainbare zetten dat minstens één keer is herhaald; geen beheersingsscore',
  },
  'tv.nothingDue': {
    en: 'Nothing to review right now. Learn new moves to start on the {n} waiting.',
    es: 'No hay nada que repasar ahora. Aprende jugadas nuevas para empezar con las {n} que esperan.',
    nl: 'Nu niets te herhalen. Leer nieuwe zetten om te beginnen aan de {n} die wachten.',
  },
  'tv.reviewHelp': {
    en: 'Only the moves that are due, on their schedule.',
    es: 'Solo las jugadas pendientes, según su calendario.',
    nl: 'Alleen de zetten die aan de beurt zijn, volgens hun schema.',
  },
  'tv.learnHelp': {
    en: 'New moves three at a time, as long as you like: stop whenever you want.',
    es: 'Jugadas nuevas de tres en tres, el tiempo que quieras: para cuando quieras.',
    nl: 'Nieuwe zetten per drie, zo lang je wilt: stop wanneer je wilt.',
  },
  'tv.practice': {
    en: 'Practice all lines',
    es: 'Practicar todas las líneas',
    nl: 'Alle varianten oefenen',
  },
  'tv.practiceHere': {
    en: 'Practice all lines from here',
    es: 'Practicar todas las líneas desde aquí',
    nl: 'Alle varianten vanaf hier oefenen',
  },
  'tv.practiceHelp': {
    en: 'Every line to its end, the most played first. To explore and rehearse: no cards, no schedule.',
    es: 'Cada línea hasta el final, las más jugadas primero. Para explorar y ensayar: sin tarjetas, sin calendario.',
    nl: 'Elke variant tot het eind, de meest gespeelde eerst. Om te verkennen en te oefenen: geen kaarten, geen schema.',
  },
  'tv.practiceHelpDepth': {
    en: 'Every line to its end, past move {depth}, the most played first. To explore and rehearse: no cards, no schedule.',
    es: 'Cada línea hasta el final, más allá de la jugada {depth}, las más jugadas primero. Para explorar y ensayar: sin tarjetas, sin calendario.',
    nl: 'Elke variant tot het eind, voorbij zet {depth}, de meest gespeelde eerst. Om te verkennen en te oefenen: geen kaarten, geen schema.',
  },
  'tv.settingsSummary': {
    en: 'Settings · {style} · {depth}',
    es: 'Ajustes · {style} · {depth}',
    nl: 'Instellingen · {style} · {depth}',
  },
  'tv.wholeLines': {
    en: 'whole lines',
    es: 'líneas completas',
    nl: 'hele varianten',
  },
  'tv.singleCards': {
    en: 'single cards',
    es: 'tarjetas sueltas',
    nl: 'losse kaarten',
  },
  'tv.upTo': {
    en: 'up to move {n}',
    es: 'hasta la jugada {n}',
    nl: 'tot zet {n}',
  },
  'tv.allMoves': {
    en: 'all moves',
    es: 'todas las jugadas',
    nl: 'alle zetten',
  },
  'tv.leeches': {
    en: '{n} {n|move|moves} you keep missing',
    es: '{n} {n|jugada que sigues fallando|jugadas que sigues fallando}',
    nl: '{n} {n|zet die je blijft missen|zetten die je blijft missen}',
  },
  'tv.leechHelp': {
    en: 'Missed ≥ 4 times after you had learned them. A note, playing the position against Maia, or a simpler line often helps more than more reviews.',
    es: 'Falladas 4 veces o más después de haberlas aprendido. Una nota, jugar la posición contra Maia o una línea más sencilla suele ayudar más que repasar más.',
    nl: '4 keer of vaker gemist nadat je ze had geleerd. Een notitie, de stelling tegen Maia spelen of een eenvoudigere variant helpt vaak meer dan meer herhalingen.',
  },
  'tv.missedTimes': {
    en: '· missed {n}×',
    es: '· fallada {n}×',
    nl: '· {n}× gemist',
  },
  'tv.allLearned': {
    en: 'You have learned every move up to move {depth}. When the reviews go well, go one move deeper (Settings, <b>+</b>).',
    es: 'Has aprendido todas las jugadas hasta la jugada {depth}. Cuando los repasos vayan bien, entrena una jugada más profundo (Ajustes, <b>+</b>).',
    nl: 'Je hebt alle zetten tot zet {depth} geleerd. Gaan de herhalingen goed, train dan één zet dieper (Instellingen, <b>+</b>).',
  },
  'tv.howTitle': {
    en: 'How training works',
    es: 'Cómo funciona el entrenamiento',
    nl: 'Hoe trainen werkt',
  },
  'tv.how1': {
    en: 'Every move <i>you</i> play is a card. The app plays the line up to that position and you have to find your move. The FSRS algorithm (also used by Anki) schedules the next review: what you know well comes back less and less often, what you forget comes back soon. <b>Today</b> (the first tab) trains all your repertoires and mistake cards in one go; this tab trains this repertoire only.',
    es: 'Cada jugada que juegas <i>tú</i> es una tarjeta. La aplicación juega la línea hasta esa posición y tienes que encontrar tu jugada. El algoritmo FSRS (el mismo que usa Anki) programa el siguiente repaso: lo que sabes bien vuelve cada vez con menos frecuencia y lo que olvidas vuelve pronto. <b>Hoy</b> (la primera pestaña) entrena todos tus repertorios y tarjetas de errores de una vez; esta pestaña entrena solo este repertorio.',
    nl: 'Elke zet die <i>jij</i> speelt is een kaart. De app speelt de variant tot die stelling en jij moet je zet vinden. Het FSRS-algoritme (ook gebruikt door Anki) plant de volgende herhaling: wat je goed kent komt steeds minder vaak terug, wat je vergeet komt snel terug. <b>Vandaag</b> (het eerste tabblad) traint al je repertoires en foutkaarten in één keer; dit tabblad traint alleen dit repertoire.',
  },
  'tv.how2': {
    en: 'New moves are shown first (green arrow) and quizzed again later in the same session. Each card asks for its own move: where you have two prepared, the other one does not pass it. <b>Practice all lines</b> goes through every line to its end, also past the depth you train up to, the lines you meet most first (the line thickness in the Tree), and leaves your cards alone: for exploring a branch or rehearsing it without new cards. Use <b>Train from here</b> in the tree or on the build board to focus on one branch, for either.',
    es: 'Las jugadas nuevas se muestran primero (flecha verde) y se preguntan de nuevo más tarde en la misma sesión. Cada tarjeta pide su propia jugada: donde tienes dos preparadas, la otra no la supera. <b>Practicar todas las líneas</b> recorre cada línea hasta el final, también más allá de la profundidad que entrenas, primero las que más te encuentras (el grosor de las líneas en el Árbol), y no toca tus tarjetas: para explorar una rama o ensayarla sin tarjetas nuevas. Usa <b>Entrenar desde aquí</b> en el árbol o en el tablero de Construir para centrarte en una rama, en ambos casos.',
    nl: 'Nieuwe zetten worden eerst voorgedaan (groene pijl) en later in dezelfde sessie opnieuw gevraagd. Elke kaart vraagt om haar eigen zet: waar je er twee hebt voorbereid, telt de andere niet. <b>Alle varianten oefenen</b> loopt elke variant door tot het eind, ook voorbij de diepte waarop je traint, de varianten die je het vaakst tegenkomt eerst (de lijndikte in de Boom), en laat je kaarten met rust: om een tak te verkennen of te oefenen zonder nieuwe kaarten. Gebruik <b>Vanaf hier trainen</b> in de boom of op het bouwbord om je op één tak te richten, voor allebei.',
  },
  'tv.how3': {
    en: '<b>Review</b> only asks what is due; <b>Learn new moves</b> introduces new ones three at a time until you stop. The settings (whole lines or single cards, and how deep) belong to each repertoire and are the same on all your devices; Today uses each repertoire\'s own. <b>Train up to move</b> learns a wide repertoire breadth-first: first the opening moves of every line, later deeper. Moves beyond it are left out of training (not of practice); the ones you had learned keep their schedule and come back when you go deeper.',
    es: '<b>Repasar</b> solo pregunta lo pendiente; <b>Aprender jugadas nuevas</b> introduce jugadas nuevas de tres en tres hasta que pares. Los ajustes (líneas completas o tarjetas sueltas, y la profundidad) pertenecen a cada repertorio y son los mismos en todos tus dispositivos; Hoy usa los de cada repertorio. <b>Entrenar hasta la jugada</b> aprende un repertorio amplio a lo ancho: primero las primeras jugadas de cada línea, luego más profundo. Las jugadas más allá quedan fuera del entrenamiento (no de la práctica); las que ya habías aprendido conservan su calendario y vuelven cuando entrenas más profundo.',
    nl: '<b>Herhalen</b> vraagt alleen wat aan de beurt is; <b>Nieuwe zetten leren</b> introduceert nieuwe zetten per drie tot je stopt. De instellingen (hele varianten of losse kaarten, en hoe diep) horen bij elk repertoire en zijn op al je apparaten gelijk; Vandaag gebruikt die van elk repertoire. <b>Trainen tot</b> leert een breed repertoire in de breedte: eerst de openingszetten van elke variant, later dieper. Zetten daarna blijven buiten de training (niet buiten het oefenen); de zetten die je al had geleerd houden hun schema en komen terug als je dieper gaat.',
  },
  'tv.how4': {
    en: '<b>Play whole lines</b> reviews in lines instead of single cards: you play every one of your moves of each line, for the playing reflex. Due moves count as usual; a move that is not due only counts when you get it wrong.',
    es: '<b>Jugar líneas completas</b> repasa por líneas en lugar de tarjetas sueltas: juegas todas tus jugadas de cada línea, para el reflejo de juego. Las jugadas pendientes cuentan como siempre; una jugada que no está pendiente solo cuenta si la fallas.',
    nl: '<b>Hele varianten spelen</b> herhaalt in varianten in plaats van losse kaarten: je speelt al je zetten van elke variant, voor de speelreflex. Zetten die aan de beurt zijn tellen zoals gewoonlijk; een zet die niet aan de beurt is telt alleen als je hem fout speelt.',
  },
  'tv.how5': {
    en: 'In the <b>⋯</b> menu: <b>Pause training</b> stops the reviews of a repertoire you are not working on now (it no longer counts as due); <b>Resume</b> brings them back. <b>Reset progress</b> makes its moves new again, or those of one branch when you train from there.',
    es: 'En el menú <b>⋯</b>: <b>Pausar el entrenamiento</b> detiene los repasos de un repertorio en el que no estás trabajando ahora (deja de contar como pendiente); <b>Reanudar</b> los recupera. <b>Reiniciar el progreso</b> vuelve a hacer nuevas sus jugadas, o las de una rama cuando entrenas desde ella.',
    nl: 'In het <b>⋯</b>-menu: <b>Training pauzeren</b> stopt de herhalingen van een repertoire waar je nu niet aan werkt (het telt dan niet meer mee); <b>Hervatten</b> brengt ze terug. <b>Voortgang resetten</b> maakt de zetten weer nieuw, of die van één tak als je vanaf daar traint.',
  },
  'tv.resetToast': {
    en: 'Training reset: {n} moves are new again',
    es: 'Entrenamiento reiniciado: {n} jugadas vuelven a ser nuevas',
    nl: 'Training gereset: {n} zetten zijn weer nieuw',
  },
  'tv.resetToastBranch': {
    en: 'Training of the branch reset: {n} moves are new again',
    es: 'Entrenamiento de la rama reiniciado: {n} jugadas vuelven a ser nuevas',
    nl: 'Training van de tak gereset: {n} zetten zijn weer nieuw',
  },
  'tv.resetTitleBranch': {
    en: 'Reset this branch?',
    es: '¿Reiniciar esta rama?',
    nl: 'Deze tak resetten?',
  },
  'tv.resetTitle': {
    en: 'Reset the training of “{name}”?',
    es: '¿Reiniciar el entrenamiento de «{name}»?',
    nl: 'De training van ‘{name}’ resetten?',
  },
  'tv.resetBodyBranch': {
    en: 'All <b>{n}</b> of your moves after <b>{branch}</b> become new again (<b>{learned}</b> of them learned now): you learn them again from the start, as if you had never trained them. Your moves, comments, drawings and engine checks stay as they are.',
    es: 'Tus <b>{n}</b> jugadas después de <b>{branch}</b> vuelven a ser nuevas (<b>{learned}</b> de ellas aprendidas ahora): las aprendes otra vez desde el principio, como si nunca las hubieras entrenado. Tus jugadas, comentarios, dibujos y análisis del motor se quedan como están.',
    nl: 'Al je <b>{n}</b> zetten na <b>{branch}</b> worden weer nieuw (<b>{learned}</b> daarvan nu geleerd): je leert ze opnieuw vanaf het begin, alsof je ze nooit had getraind. Je zetten, commentaren, tekeningen en enginecontroles blijven zoals ze zijn.',
  },
  'tv.resetBody': {
    en: 'All <b>{n}</b> of your moves become new again (<b>{learned}</b> of them learned now): you learn them again from the start, as if you had never trained them. Your moves, comments, drawings and engine checks stay as they are.',
    es: 'Tus <b>{n}</b> jugadas vuelven a ser nuevas (<b>{learned}</b> de ellas aprendidas ahora): las aprendes otra vez desde el principio, como si nunca las hubieras entrenado. Tus jugadas, comentarios, dibujos y análisis del motor se quedan como están.',
    nl: 'Al je <b>{n}</b> zetten worden weer nieuw (<b>{learned}</b> daarvan nu geleerd): je leert ze opnieuw vanaf het begin, alsof je ze nooit had getraind. Je zetten, commentaren, tekeningen en enginecontroles blijven zoals ze zijn.',
  },
  'tv.resetUndo': {
    en: 'You can undo it (Undo, or Ctrl+Z), also after it has synced to your other devices.',
    es: 'Puedes deshacerlo (Deshacer, o Ctrl+Z), también después de que se haya sincronizado con tus otros dispositivos.',
    nl: 'Je kunt het ongedaan maken (Ongedaan maken, of Ctrl+Z), ook nadat het naar je andere apparaten is gesynchroniseerd.',
  },
  'tv.reset': {
    en: 'Reset',
    es: 'Reiniciar',
    nl: 'Resetten',
  },
  'tv.trainUpTo': {
    en: 'Train up to',
    es: 'Entrenar hasta',
    nl: 'Trainen tot',
  },
  'tv.lessDeep': {
    en: 'Less deep',
    es: 'Menos profundo',
    nl: 'Minder diep',
  },
  'tv.lessDeepTitle': {
    en: 'One move less deep',
    es: 'Una jugada menos',
    nl: 'Eén zet minder diep',
  },
  'tv.deeper': {
    en: 'Deeper',
    es: 'Más profundo',
    nl: 'Dieper',
  },
  'tv.deeperTitle': {
    en: 'One move deeper',
    es: 'Una jugada más',
    nl: 'Eén zet dieper',
  },
  'tv.depthMove': {
    en: 'move {n}',
    es: 'la jugada {n}',
    nl: 'zet {n}',
  },
  'tv.depthEnd': {
    en: 'the end',
    es: 'el final',
    nl: 'het eind',
  },
  'tv.allMovesBtn': {
    en: 'All moves',
    es: 'Todas las jugadas',
    nl: 'Alle zetten',
  },
  'tv.depthInfo': {
    en: '{total} of your moves up to move {depth}; {deeper} deeper {deeper|one waits|ones wait} until you go deeper (their schedule is kept).',
    es: '{total} de tus jugadas hasta la jugada {depth}; {deeper} más {deeper|profunda espera|profundas esperan} hasta que entrenes más profundo (su calendario se conserva).',
    nl: '{total} van je zetten tot zet {depth}; {deeper} {deeper|diepere wacht|diepere wachten} tot je dieper gaat (hun schema blijft bewaard).',
  },
  'tv.depthAll': {
    en: 'Your lines go to move {max}. For a wide repertoire, train up to an early move first and go deeper once that sits.',
    es: 'Tus líneas llegan hasta la jugada {max}. Para un repertorio amplio, entrena primero hasta una jugada temprana y profundiza cuando eso esté asentado.',
    nl: 'Je varianten gaan tot zet {max}. Train bij een breed repertoire eerst tot een vroege zet en ga dieper als dat zit.',
  },
  'tv.alsoOther': {
    en: '<b>{san}</b> is in your repertoire too, but this card asks for your other move here.',
    es: '<b>{san}</b> también está en tu repertorio, pero esta tarjeta pide tu otra jugada aquí.',
    nl: '<b>{san}</b> staat ook in je repertoire, maar deze kaart vraagt hier om je andere zet.',
  },
  'tv.alsoAnother': {
    en: '<b>{san}</b> is in your repertoire too, but this card asks for another move here.',
    es: '<b>{san}</b> también está en tu repertorio, pero esta tarjeta pide otra jugada aquí.',
    nl: '<b>{san}</b> staat ook in je repertoire, maar deze kaart vraagt hier om een andere zet.',
  },
  'tv.remember': {
    en: 'Remember it! You will get it again in a moment.',
    es: '¡Recuérdala! Te la volveré a preguntar enseguida.',
    nl: 'Onthoud hem! Je krijgt hem zo nog een keer.',
  },
  'tv.wellDone': {
    en: 'Well done.',
    es: 'Bien hecho.',
    nl: 'Goed gedaan.',
  },
  'tv.goodComesBack': {
    en: 'Good. It comes back once more at the end of the session.',
    es: 'Bien. Vuelve una vez más al final de la sesión.',
    nl: 'Goed. Hij komt aan het eind van de sessie nog één keer terug.',
  },
  'tv.correct': {
    en: 'Correct!',
    es: '¡Correcto!',
    nl: 'Goed!',
  },
  'tv.streak': {
    en: '<b>{n} times right in a row!</b> Remove it from your frequent mistakes?',
    es: '<b>¡{n} veces bien seguidas!</b> ¿Quitarla de tus errores frecuentes?',
    nl: '<b>{n} keer achter elkaar goed!</b> Van je veelgemaakte fouten halen?',
  },
  'tv.removed': {
    en: 'Removed from your frequent mistakes. Its reviews go on as scheduled.',
    es: 'Quitada de tus errores frecuentes. Sus repasos siguen según el calendario.',
    nl: 'Van je veelgemaakte fouten gehaald. De herhalingen gaan door volgens schema.',
  },
  'tv.yesRemove': {
    en: 'Yes, remove it',
    es: 'Sí, quitarla',
    nl: 'Ja, weghalen',
  },
  'tv.keepPractising': {
    en: 'No, keep practising',
    us: 'No, keep practicing',
    es: 'No, seguir practicando',
    nl: 'Nee, blijven oefenen',
  },
  'tv.streakOf': {
    en: 'Correct! {n} of {of} in a row.',
    es: '¡Correcto! {n} de {of} seguidas.',
    nl: 'Goed! {n} van {of} op rij.',
  },
  'tv.nextReview': {
    en: 'Correct! Next review in {interval}.',
    es: '¡Correcto! Próximo repaso en {interval}.',
    nl: 'Goed! Volgende herhaling over {interval}.',
  },
  'tv.lookingBack': {
    en: 'Looking back: after {move}. Press → to return.',
    es: 'Mirando atrás: después de {move}. Pulsa → para volver.',
    nl: 'Terugkijken: na {move}. Druk op → om terug te gaan.',
  },
  'tv.theStart': {
    en: 'the start',
    es: 'el inicio',
    nl: 'het begin',
  },
  'tv.onceMoreQ': {
    en: 'Once more: what do you play here?',
    es: 'Otra vez: ¿qué juegas aquí?',
    nl: 'Nog een keer: wat speel je hier?',
  },
  'tv.whatQ': {
    en: 'What do you play here?',
    es: '¿Qué juegas aquí?',
    nl: 'Wat speel je hier?',
  },
  'tv.helpPractice': {
    en: 'This practice leaves your review schedule unchanged. ',
    es: 'Esta práctica no cambia tu calendario de repasos. ',
    nl: 'Dit oefenen verandert je herhaalschema niet. ',
  },
  'tv.helpGrades': {
    en: 'A hint (which piece) counts as “hard”, a wrong move as “again”. ',
    es: 'Una pista (qué pieza) cuenta como «difícil» y una jugada incorrecta como «otra vez». ',
    nl: 'Een hint (welk stuk) telt als ‘moeilijk’, een foute zet als ‘opnieuw’. ',
  },
  'tv.help': {
    en: 'Another of your moves does not count: each card asks for its own. After a wrong move you play the right one with the arrow, then once more from memory, and only then go on; the card comes back at the end of the session too. A comment on a move you found stays in view on the next card.',
    es: 'Otra de tus jugadas no cuenta: cada tarjeta pide la suya. Después de una jugada incorrecta juegas la correcta con la flecha, luego otra vez de memoria, y solo entonces sigues; la tarjeta también vuelve al final de la sesión. El comentario de una jugada que encontraste sigue a la vista en la tarjeta siguiente.',
    nl: 'Een andere zet van jou telt niet: elke kaart vraagt om haar eigen zet. Na een foute zet speel je de goede met de pijl, daarna nog een keer uit je hoofd, en pas dan ga je verder; de kaart komt ook aan het eind van de sessie terug. Een commentaar bij een zet die je vond blijft zichtbaar bij de volgende kaart.',
  },
  'tv.keys': {
    en: ' Keys: Space continue, H hint, ← → look back through the line.',
    es: ' Teclas: Espacio continuar, H pista, ← → mirar atrás en la línea.',
    nl: ' Toetsen: spatie verder, H hint, ← → terugkijken in de variant.',
  },
  'tv.leechMissed': {
    en: '<b>You have missed {san} here {n} times.</b> More of the same reviews rarely help; something different often does:',
    es: '<b>Has fallado {san} aquí {n} veces.</b> Más repasos iguales rara vez ayudan; algo distinto suele hacerlo:',
    nl: '<b>Je hebt {san} hier {n} keer gemist.</b> Meer van dezelfde herhalingen helpt zelden; iets anders vaak wel:',
  },
  'tv.notePlaceholder': {
    en: 'Why {san}? A plan, a trap, a picture to remember it by…',
    es: '¿Por qué {san}? Un plan, una trampa, una imagen para recordarla…',
    nl: 'Waarom {san}? Een plan, een valstrik, een beeld om hem te onthouden…',
  },
  'tv.saveNote': {
    en: 'Save note',
    es: 'Guardar nota',
    nl: 'Notitie bewaren',
  },
  'tv.noteTitle': {
    en: 'A note on this position; it shows with the card after you answer',
    es: 'Una nota sobre esta posición; aparece con la tarjeta después de responder',
    nl: 'Een notitie bij deze stelling; die verschijnt bij de kaart nadat je hebt geantwoord',
  },
  'tv.noteSaved': {
    en: 'Note saved · edit',
    es: 'Nota guardada · editar',
    nl: 'Notitie bewaard · bewerken',
  },
  'tv.editNote': {
    en: 'Edit the note',
    es: 'Editar la nota',
    nl: 'Notitie bewerken',
  },
  'tv.addNote': {
    en: 'Add a note',
    es: 'Añadir una nota',
    nl: 'Notitie toevoegen',
  },
  'tv.playLabel': {
    en: 'a move you keep missing ({san})',
    es: 'una jugada que sigues fallando ({san})',
    nl: 'een zet die je blijft missen ({san})',
  },
  'tv.playVsMaiaTitle': {
    en: 'Play this position against Maia, to feel why the move matters (ends the session; your progress is saved)',
    es: 'Juega esta posición contra Maia para sentir por qué importa la jugada (termina la sesión; tu progreso se guarda)',
    nl: 'Speel deze stelling tegen Maia, om te voelen waarom de zet ertoe doet (beëindigt de sessie; je voortgang wordt bewaard)',
  },
  'tv.playVsMaia': {
    en: 'Play it vs Maia',
    es: 'Jugarla contra Maia',
    nl: 'Tegen Maia spelen',
  },
  'tv.simplifyTitle': {
    en: 'Open the position on the build board, to simplify or change the line (ends the session; your progress is saved)',
    es: 'Abre la posición en el tablero de Construir para simplificar o cambiar la línea (termina la sesión; tu progreso se guarda)',
    nl: 'Open de stelling op het bouwbord om de variant te vereenvoudigen of te veranderen (beëindigt de sessie; je voortgang wordt bewaard)',
  },
  'tv.simplify': {
    en: 'Simplify in Build',
    es: 'Simplificar en Construir',
    nl: 'Vereenvoudigen in Bouwen',
  },
  'td.wholeLines': {
    en: 'Play whole lines',
    es: 'Jugar líneas completas',
    nl: 'Hele varianten spelen',
  },
  'td.wholeLinesHelp': {
    en: ' — you play all your moves of each line, for the reflex; a move that is not due only counts when you get it wrong.',
    es: ' — juegas todas tus jugadas de cada línea, para el reflejo; una jugada que no está pendiente solo cuenta si la fallas.',
    nl: ' — je speelt al je zetten van elke variant, voor de reflex; een zet die niet aan de beurt is telt alleen als je hem fout speelt.',
  },
  'td.onOwnTab': {
    en: ' · {depth} (on its own tab)',
    es: ' · {depth} (en su propia pestaña)',
    nl: ' · {depth} (op het eigen tabblad)',
  },
  'td.styleNote': {
    en: 'Training style is saved per repertoire. New moves are introduced only from Learn new moves.',
    es: 'El estilo de entrenamiento se guarda por repertorio. Las jugadas nuevas solo se introducen desde Aprender jugadas nuevas.',
    nl: 'De trainingsstijl wordt per repertoire bewaard. Nieuwe zetten komen alleen via Nieuwe zetten leren.',
  },
  'td.today': {
    en: 'Today',
    es: 'Hoy',
    nl: 'Vandaag',
  },
  'td.settingsTitle': {
    en: 'Session settings',
    es: 'Ajustes de la sesión',
    nl: 'Sessie-instellingen',
  },
  'td.lead': {
    en: 'Review what is due, learn new moves or practise the moves you keep missing.',
    us: 'Review what is due, learn new moves or practice the moves you keep missing.',
    es: 'Repasa lo pendiente, aprende jugadas nuevas o practica las jugadas que sigues fallando.',
    nl: 'Herhaal wat aan de beurt is, leer nieuwe zetten of oefen de zetten die je blijft missen.',
  },
  'td.kickReview': {
    en: 'SPACED REPETITION',
    es: 'REPETICIÓN ESPACIADA',
    nl: 'GESPREIDE HERHALING',
  },
  'td.review': {
    en: 'Review',
    es: 'Repasar',
    nl: 'Herhalen',
  },
  'td.reviewLead': {
    en: 'Only scheduled reviews. No new moves will be introduced.',
    es: 'Solo los repasos programados. No se introducirán jugadas nuevas.',
    nl: 'Alleen geplande herhalingen. Er komen geen nieuwe zetten bij.',
  },
  'td.upToDate': {
    en: 'You\'re up to date. Come back when cards are due.',
    es: 'Estás al día. Vuelve cuando haya tarjetas pendientes.',
    nl: 'Je bent bij. Kom terug als er kaarten aan de beurt zijn.',
  },
  'td.kickLearn': {
    en: 'EXPAND YOUR REPERTOIRE',
    es: 'AMPLÍA TU REPERTORIO',
    nl: 'BREID JE REPERTOIRE UIT',
  },
  'td.learn': {
    en: 'Learn new moves',
    es: 'Aprender jugadas nuevas',
    nl: 'Nieuwe zetten leren',
  },
  'td.learnLead': {
    en: 'Learn prepared moves in one repertoire at your own pace. Stop whenever you like.',
    es: 'Aprende las jugadas preparadas de un repertorio a tu ritmo. Para cuando quieras.',
    nl: 'Leer de voorbereide zetten van één repertoire in je eigen tempo. Stop wanneer je wilt.',
  },
  'td.choose': {
    en: 'Choose repertoire',
    es: 'Elige un repertorio',
    nl: 'Kies een repertoire',
  },
  'td.chooseAria': {
    en: 'Repertoire to learn',
    es: 'Repertorio para aprender',
    nl: 'Repertoire om te leren',
  },
  'td.optionNew': {
    en: '{name} ({n} new)',
    es: '{name} ({n} {n|nueva|nuevas})',
    nl: '{name} ({n} nieuw)',
  },
  'td.noNew': {
    en: 'No new moves available',
    es: 'No hay jugadas nuevas',
    nl: 'Geen nieuwe zetten',
  },
  'td.startLearning': {
    en: 'Start learning',
    es: 'Empezar a aprender',
    nl: 'Beginnen met leren',
  },
  'td.frequent': {
    en: 'Frequent mistakes',
    es: 'Errores frecuentes',
    nl: 'Veelgemaakte fouten',
  },
  'td.frequentLead': {
    en: 'Practise repertoire moves that triggered a repeated-mistake warning. The most missed moves come first.',
    us: 'Practice repertoire moves that triggered a repeated-mistake warning. The most missed moves come first.',
    es: 'Practica las jugadas del repertorio que activaron un aviso de error repetido. Las más falladas van primero.',
    nl: 'Oefen repertoirezetten die een waarschuwing voor herhaalde fouten kregen. De vaakst gemiste zetten komen eerst.',
  },
  'td.practiseFrequent': {
    en: 'Practise frequent mistakes ({n})',
    us: 'Practice frequent mistakes ({n})',
    es: 'Practicar errores frecuentes ({n})',
    nl: 'Veelgemaakte fouten oefenen ({n})',
  },
  'td.noFlagged': {
    en: 'No flagged moves in your active training range yet.',
    es: 'Todavía no hay jugadas marcadas en tu rango de entrenamiento activo.',
    nl: 'Nog geen gemarkeerde zetten binnen je actieve trainingsbereik.',
  },
  'td.dueAcross': {
    en: 'Due across your repertoires ({n})',
    es: 'Pendientes en tus repertorios ({n})',
    nl: 'Te herhalen in je repertoires ({n})',
  },
  'td.repDue': {
    en: '{name} — {n} due',
    es: '{name} — {n} {n|pendiente|pendientes}',
    nl: '{name} — {n} te herhalen',
  },
  'td.mistakesDue': {
    en: 'My mistakes — {n} due',
    es: 'Mis errores — {n} {n|pendiente|pendientes}',
    nl: 'Mijn fouten — {n} te herhalen',
  },
  'td.includeMistakes': {
    en: 'Include my mistake cards',
    es: 'Incluir mis tarjetas de errores',
    nl: 'Mijn foutkaarten meenemen',
  },
  'td.ownTab': {
    en: '(train them on their own tab)',
    es: '(entrénalas en su propia pestaña)',
    nl: '(train ze op hun eigen tabblad)',
  },
  'td.pausedOut': {
    en: 'Paused, so left out: {names}.',
    es: 'En pausa, así que quedan fuera: {names}.',
    nl: 'Gepauzeerd, dus weggelaten: {names}.',
  },
  'td.howTitle': {
    en: 'How today’s session works',
    es: 'Cómo funciona la sesión de hoy',
    nl: 'Hoe de sessie van vandaag werkt',
  },
  'td.how1': {
    en: 'Review schedules only previously introduced moves (and due mistake cards if included). Learn new moves lets you choose one repertoire, introduces only its unlearned SRS cards and continues until you stop or all moves are learned. Both keep the same SRS history, due dates and notes. Paused repertoires are never included.',
    es: 'Repasar solo incluye jugadas ya introducidas (y las tarjetas de errores pendientes si están incluidas). Aprender jugadas nuevas te deja elegir un repertorio, introduce solo sus tarjetas aún no aprendidas y sigue hasta que pares o hayas aprendido todas las jugadas. Ambos comparten el mismo historial, fechas de repaso y notas. Los repertorios en pausa nunca se incluyen.',
    nl: 'Herhalen neemt alleen zetten die al eerder zijn geïntroduceerd (en foutkaarten die aan de beurt zijn, als die meedoen). Nieuwe zetten leren laat je één repertoire kiezen, introduceert alleen de nog niet geleerde kaarten ervan en gaat door tot je stopt of alle zetten geleerd zijn. Beide gebruiken dezelfde geschiedenis, herhaaldata en notities. Gepauzeerde repertoires doen nooit mee.',
  },
  'td.how2': {
    en: 'New repertoire moves are never introduced during Review. Practice all lines on an individual repertoire remains available without changing SRS progress.',
    es: 'Durante Repasar nunca se introducen jugadas nuevas. Practicar todas las líneas en un repertorio concreto sigue disponible sin cambiar el progreso.',
    nl: 'Tijdens Herhalen komen er nooit nieuwe zetten bij. Alle varianten oefenen in een afzonderlijk repertoire blijft beschikbaar zonder je voortgang te veranderen.',
  },
  'td.repGone': {
    en: 'This repertoire is no longer available.',
    es: 'Este repertorio ya no está disponible.',
    nl: 'Dit repertoire is niet meer beschikbaar.',
  },
  'td.pausedTitle': {
    en: 'Training paused',
    es: 'Entrenamiento en pausa',
    nl: 'Training gepauzeerd',
  },
  'td.pausedBody': {
    en: 'Resume SRS from the repertoire card before learning new moves.',
    es: 'Reanuda el entrenamiento desde la pestaña del repertorio antes de aprender jugadas nuevas.',
    nl: 'Hervat de training op het tabblad van het repertoire voordat je nieuwe zetten leert.',
  },
  'td.learnBar': {
    en: ' · {name} · keep learning until you stop',
    es: ' · {name} · sigue aprendiendo hasta que pares',
    nl: ' · {name} · blijf leren tot je stopt',
  },
  'td.allIntroduced': {
    en: 'All eligible moves introduced',
    es: 'Todas las jugadas disponibles introducidas',
    nl: 'Alle beschikbare zetten geïntroduceerd',
  },
  'td.learnedCount': {
    en: '{n} {n|move|moves} reviewed in this learning session. New cards will return later as scheduled reviews.',
    es: '{n} {n|jugada repasada|jugadas repasadas} en esta sesión de aprendizaje. Las tarjetas nuevas volverán más tarde como repasos programados.',
    nl: '{n} {n|zet|zetten} herhaald in deze leersessie. Nieuwe kaarten komen later terug als geplande herhalingen.',
  },
  'td.finish': {
    en: 'Finish for now',
    es: 'Terminar por ahora',
    nl: 'Voor nu stoppen',
  },
  'td.partMistakes': {
    en: 'My mistakes ({n})',
    es: 'Mis errores ({n})',
    nl: 'Mijn fouten ({n})',
  },
  'td.partNew': {
    en: '{name}: new moves ({n})',
    es: '{name}: jugadas nuevas ({n})',
    nl: '{name}: nieuwe zetten ({n})',
  },
  'td.partReviews': {
    en: '{name}: reviews ({n})',
    es: '{name}: repasos ({n})',
    nl: '{name}: herhalingen ({n})',
  },
  'td.repertoire': {
    en: 'Repertoire',
    es: 'Repertorio',
    nl: 'Repertoire',
  },
  'td.frequentDone': {
    en: 'Frequent mistakes practised',
    us: 'Frequent mistakes practiced',
    es: 'Errores frecuentes practicados',
    nl: 'Veelgemaakte fouten geoefend',
  },
  'td.frequentScore': {
    en: '{good} right first time · {bad} missed first time',
    es: '{good} bien a la primera · {bad} fallados a la primera',
    nl: '{good} in één keer goed · {bad} de eerste keer gemist',
  },
  'td.backToday': {
    en: 'Back to Today',
    es: 'Volver a Hoy',
    nl: 'Terug naar Vandaag',
  },
  'td.part': {
    en: ' · part {i} of {n} · {label}',
    es: ' · parte {i} de {n} · {label}',
    nl: ' · deel {i} van {n} · {label}',
  },
  'td.done': {
    en: 'Today done 🎉',
    es: 'Hoy, listo 🎉',
    nl: 'Vandaag klaar 🎉',
  },
  'td.waiting': {
    en: '{n} {n|new move is|new moves are} waiting for another day.',
    es: '{n} {n|jugada nueva espera|jugadas nuevas esperan} otro día.',
    nl: '{n} {n|nieuwe zet wacht|nieuwe zetten wachten} op een andere dag.',
  },
  'mt.myMistakes': {
    en: 'My mistakes',
    es: 'Mis errores',
    nl: 'Mijn fouten',
  },
  'mt.title': {
    en: 'Train: my mistakes',
    es: 'Entrenar: mis errores',
    nl: 'Trainen: mijn fouten',
  },
  'mt.empty': {
    en: 'No cards yet. Add the games you played in the Games tab; after the analysis you choose which mistakes to train here.',
    es: 'Aún no hay tarjetas. Añade tus partidas en la pestaña Partidas; después del análisis eliges qué errores entrenar aquí.',
    nl: 'Nog geen kaarten. Voeg je gespeelde partijen toe op het tabblad Partijen; na de analyse kies je welke fouten je hier traint.',
  },
  'mt.goGames': {
    en: 'Go to Games',
    es: 'Ir a Partidas',
    nl: 'Naar Partijen',
  },
  'mt.nothingDue': {
    en: 'Nothing to review right now. Learn new cards to start on the {n} waiting.',
    es: 'No hay nada que repasar ahora. Aprende tarjetas nuevas para empezar con las {n} que esperan.',
    nl: 'Nu niets te herhalen. Leer nieuwe kaarten om te beginnen aan de {n} die wachten.',
  },
  'mt.learnNewTitle': {
    en: 'New cards, the most important first, as long as you like: what you stop before stays new',
    es: 'Tarjetas nuevas, las más importantes primero, el tiempo que quieras: lo que no alcances sigue siendo nuevo',
    nl: 'Nieuwe kaarten, de belangrijkste eerst, zo lang je wilt: wat je niet haalt blijft nieuw',
  },
  'mt.learnNew': {
    en: 'Learn new ({n})',
    es: 'Aprender nuevas ({n})',
    nl: 'Nieuwe leren ({n})',
  },
  'mt.drillTitle': {
    en: 'All your mistake cards, due or not',
    es: 'Todas tus tarjetas de errores, pendientes o no',
    nl: 'Al je foutkaarten, aan de beurt of niet',
  },
  'mt.drill': {
    en: 'Drill all ({n})',
    es: 'Repasar todas ({n})',
    nl: 'Alles drillen ({n})',
  },
  'mt.comingBack': {
    en: 'What keeps coming back',
    es: 'Lo que se repite',
    nl: 'Wat steeds terugkomt',
  },
  'mt.mostCommon': {
    en: '{theme} is the kind of mistake in most of your cards. {advice} Sessions put opening mistakes first (they come back move for move), then the kinds you make most.',
    es: '{theme} es el tipo de error de la mayoría de tus tarjetas. {advice} Las sesiones ponen primero los errores de apertura (vuelven jugada por jugada) y luego los tipos que más cometes.',
    nl: '{theme} is het soort fout in de meeste van je kaarten. {advice} Sessies zetten openingsfouten voorop (die komen zet voor zet terug), daarna de soorten die je het vaakst maakt.',
  },
  'mt.yourCards': {
    en: 'Your cards',
    es: 'Tus tarjetas',
    nl: 'Je kaarten',
  },
  'mt.pgnTitle': {
    en: 'All cards as one PGN file: one chapter per card, for a Lichess study (Study → Add chapter → PGN; up to 64 per study) or any chess program',
    es: 'Todas las tarjetas en un archivo PGN: un capítulo por tarjeta, para un estudio de Lichess (Estudio → Añadir capítulo → PGN; hasta 64 por estudio) o cualquier programa de ajedrez',
    nl: 'Alle kaarten als één PGN-bestand: één hoofdstuk per kaart, voor een Lichess-studie (Studie → Hoofdstuk toevoegen → PGN; tot 64 per studie) of elk schaakprogramma',
  },
  'mt.copyTitle': {
    en: 'Copy all cards as PGN, to paste into a Lichess study',
    es: 'Copia todas las tarjetas como PGN para pegarlas en un estudio de Lichess',
    nl: 'Kopieer alle kaarten als PGN, om in een Lichess-studie te plakken',
  },
  'mt.copied': {
    en: '{n} {n|card|cards} copied as PGN',
    es: '{n} {n|tarjeta copiada|tarjetas copiadas} como PGN',
    nl: '{n} {n|kaart|kaarten} gekopieerd als PGN',
  },
  'mt.copyFailed': {
    en: 'Could not copy',
    es: 'No se pudo copiar',
    nl: 'Kopiëren lukte niet',
  },
  'mt.copy': {
    en: 'Copy',
    es: 'Copiar',
    nl: 'Kopiëren',
  },
  'mt.hide': {
    en: 'Hide',
    es: 'Ocultar',
    nl: 'Verbergen',
  },
  'mt.showAll': {
    en: 'Show all {n}',
    es: 'Mostrar las {n}',
    nl: 'Alle {n} tonen',
  },
  'mt.howTitle': {
    en: 'How it works',
    es: 'Cómo funciona',
    nl: 'Hoe het werkt',
  },
  'mt.how1': {
    en: 'Each card is a position from one of your games where you went wrong. You get the position, with the move you played; find a better one. Any move the engine rates as good counts. Like the repertoire, the cards come back on the FSRS schedule: soon when you miss them, later and later when you find them.',
    es: 'Cada tarjeta es una posición de una de tus partidas en la que te equivocaste. Ves la posición con la jugada que hiciste; encuentra una mejor. Cuenta cualquier jugada que el motor considere buena. Como en el repertorio, las tarjetas vuelven según el calendario FSRS: pronto si las fallas, cada vez más tarde si las aciertas.',
    nl: 'Elke kaart is een stelling uit een van je partijen waarin je de fout in ging. Je krijgt de stelling, met de zet die je speelde; vind een betere. Elke zet die de engine goed vindt telt. Net als bij het repertoire komen de kaarten terug volgens het FSRS-schema: snel als je ze mist, steeds later als je ze vindt.',
  },
  'mt.how2': {
    en: 'After a card you can play the position out against Maia, to see whether you can also win from there.',
    es: 'Después de una tarjeta puedes jugar la posición contra Maia, para ver si también sabes ganar desde ahí.',
    nl: 'Na een kaart kun je de stelling uitspelen tegen Maia, om te zien of je van daaruit ook kunt winnen.',
  },
  'mt.inInterval': {
    en: 'in {interval}',
    es: 'en {interval}',
    nl: 'over {interval}',
  },
  'mt.dueWord': {
    en: 'due',
    es: 'pendiente',
    nl: 'aan de beurt',
  },
  'mt.newWord': {
    en: 'new',
    es: 'nueva',
    nl: 'nieuw',
  },
  'mt.openGame': {
    en: 'Open the game',
    es: 'Abrir la partida',
    nl: 'De partij openen',
  },
  'mt.deleteCard': {
    en: 'Delete this card',
    es: 'Eliminar esta tarjeta',
    nl: 'Deze kaart verwijderen',
  },
  'mt.deleted': {
    en: 'Card deleted',
    es: 'Tarjeta eliminada',
    nl: 'Kaart verwijderd',
  },
  'mt.playLabel': {
    en: 'your mistake card {card}',
    es: 'tu tarjeta de error {card}',
    nl: 'je foutkaart {card}',
  },
  'mt.found': {
    en: 'found',
    es: 'encontradas',
    nl: 'gevonden',
  },
  'mt.missedSoon': {
    en: 'missed (coming back soon)',
    es: 'falladas (vuelven pronto)',
    nl: 'gemist (komen snel terug)',
  },
  'mt.foundN': {
    en: '{n} found',
    es: '{n} encontradas',
    nl: '{n} gevonden',
  },
  'mt.missedN': {
    en: '{n} missed',
    es: '{n} falladas',
    nl: '{n} gemist',
  },
  'mt.otherGames': {
    en: '{label} and {n} other {n|game|games}',
    es: '{label} y {n} {n|partida más|partidas más}',
    nl: '{label} en {n} {n|andere partij|andere partijen}',
  },
  'mt.threatQ': {
    en: 'You played {move} here. First: what was your opponent threatening? Play their move.',
    es: 'Aquí jugaste {move}. Primero: ¿qué amenazaba tu rival? Juega su jugada.',
    nl: 'Je speelde hier {move}. Eerst: wat dreigde je tegenstander? Speel die zet.',
  },
  'mt.threatYes': {
    en: 'Yes: {threat} was the threat. Now find a move that deals with it.',
    es: 'Sí: {threat} era la amenaza. Ahora encuentra una jugada que la resuelva.',
    nl: 'Ja: {threat} was de dreiging. Vind nu een zet die er iets tegen doet.',
  },
  'mt.threatNo': {
    en: 'Not quite: the threat was {threat} (red arrow). Now find a move that deals with it.',
    es: 'No exactamente: la amenaza era {threat} (flecha roja). Ahora encuentra una jugada que la resuelva.',
    nl: 'Niet helemaal: de dreiging was {threat} (rode pijl). Vind nu een zet die er iets tegen doet.',
  },
  'mt.checking': {
    en: 'Checking {move} with the engine…',
    es: 'Comprobando {move} con el motor…',
    nl: '{move} wordt gecontroleerd met de engine…',
  },
  'mt.thatIs': {
    en: 'That is the move.',
    es: 'Esa es la jugada.',
    nl: 'Dat is de zet.',
  },
  'mt.asStrong': {
    en: 'The engine rates it about as strong as {best}.',
    es: 'El motor la valora casi tan fuerte como {best}.',
    nl: 'De engine vindt hem ongeveer even sterk als {best}.',
  },
  'mt.goodToo': {
    en: 'Good too (the engine’s first choice is {best}).',
    es: 'También buena (la primera opción del motor es {best}).',
    nl: 'Ook goed (de eerste keus van de engine is {best}).',
  },
  'mt.wasMove': {
    en: 'The move was {move}.',
    es: 'La jugada era {move}.',
    nl: 'De zet was {move}.',
  },
  'mt.sameAsGame': {
    en: 'That is what you played in the game. Look for something better.',
    es: 'Eso es lo que jugaste en la partida. Busca algo mejor.',
    nl: 'Dat speelde je in de partij. Zoek iets beters.',
  },
  'mt.notEnough': {
    en: '{move} is not good enough. Try again.',
    es: '{move} no es suficiente. Inténtalo de nuevo.',
    nl: '{move} is niet goed genoeg. Probeer het opnieuw.',
  },
  'mt.onceMore': {
    en: 'Once more: what is better than {move}?',
    es: 'Otra vez: ¿qué es mejor que {move}?',
    nl: 'Nog een keer: wat is beter dan {move}?',
  },
  'mt.dealWith': {
    en: 'Now find a move that deals with {threat}.',
    es: 'Ahora encuentra una jugada que resuelva {threat}.',
    nl: 'Vind nu een zet die iets doet tegen {threat}.',
  },
  'mt.findBetter': {
    en: 'You played {move} here. Find a better move.',
    es: 'Aquí jugaste {move}. Encuentra una jugada mejor.',
    nl: 'Je speelde hier {move}. Vind een betere zet.',
  },
  'mt.showThreat': {
    en: 'Show the threat',
    es: 'Mostrar la amenaza',
    nl: 'Toon de dreiging',
  },
  'mt.showMove': {
    en: 'Show the move',
    es: 'Mostrar la jugada',
    nl: 'Toon de zet',
  },
  'mt.next': {
    en: 'Next',
    es: 'Siguiente',
    nl: 'Volgende',
  },
  'mt.playOutTitle': {
    en: 'Leaves the session (your progress is saved)',
    es: 'Sale de la sesión (tu progreso se guarda)',
    nl: 'Verlaat de sessie (je voortgang wordt bewaard)',
  },
  'mt.playOut': {
    en: 'Play it out vs Maia',
    es: 'Jugarla contra Maia',
    nl: 'Uitspelen tegen Maia',
  },
  'mt.engineLine': {
    en: 'Engine line: {line} ({eval})',
    es: 'Línea del motor: {line} ({eval})',
    nl: 'Enginevariant: {line} ({eval})',
  },
  'mt.help': {
    en: 'A hint (which piece) counts as “hard”, a wrong move or “show the move” as “again”. Missed cards come back at the end of the session.',
    es: 'Una pista (qué pieza) cuenta como «difícil»; una jugada incorrecta o «mostrar la jugada», como «otra vez». Las tarjetas falladas vuelven al final de la sesión.',
    nl: 'Een hint (welk stuk) telt als ‘moeilijk’, een foute zet of ‘toon de zet’ als ‘opnieuw’. Gemiste kaarten komen aan het eind van de sessie terug.',
  },
  'mt.keys': {
    en: ' Keys: Space next, H hint.',
    es: ' Teclas: Espacio siguiente, H pista.',
    nl: ' Toetsen: spatie volgende, H hint.',
  },
  'lr.newOnce': {
    en: 'Your new moves once more, without help.',
    es: 'Tus jugadas nuevas otra vez, sin ayuda.',
    nl: 'Je nieuwe zetten nog een keer, zonder hulp.',
  },
  'lr.missedOnce': {
    en: 'The moves you missed, once more.',
    es: 'Las jugadas que fallaste, otra vez.',
    nl: 'De zetten die je miste, nog een keer.',
  },
  'lr.lineDone': {
    en: 'Line done ✓',
    es: 'Línea terminada ✓',
    nl: 'Variant klaar ✓',
  },
  'lr.notLearned': {
    en: 'Not learned yet: {san}',
    es: 'Aún no aprendida: {san}',
    nl: 'Nog niet geleerd: {san}',
  },
  'lr.alsoYours': {
    en: '<b>{san}</b> is in your repertoire too, but this line goes on with your other move here.',
    es: '<b>{san}</b> también está en tu repertorio, pero esta línea sigue con tu otra jugada aquí.',
    nl: '<b>{san}</b> staat ook in je repertoire, maar deze variant gaat hier verder met je andere zet.',
  },
  'lr.lines': {
    en: '{n|line|lines}',
    es: '{n|línea|líneas}',
    nl: '{n|variant|varianten}',
  },
  'lr.toReview': {
    en: 'to review',
    es: 'por repasar',
    nl: 'te herhalen',
  },
  'lr.lineNo': {
    en: 'line {n}',
    es: 'línea {n}',
    nl: 'variant {n}',
  },
  'lr.thinking': {
    en: 'Opponent is thinking…',
    es: 'El rival está pensando…',
    nl: 'Tegenstander denkt na…',
  },
  'lr.help': {
    en: 'You play every one of your moves in the line; the opponent’s are played for you. Moves that are due count as in the card review; a move that is not due only counts when you get it wrong.',
    es: 'Juegas todas tus jugadas de la línea; las del rival se juegan solas. Las jugadas pendientes cuentan como en el repaso por tarjetas; una jugada que no está pendiente solo cuenta si la fallas.',
    nl: 'Je speelt al je zetten in de variant; die van de tegenstander worden voor je gespeeld. Zetten die aan de beurt zijn tellen zoals bij de kaarten; een zet die niet aan de beurt is telt alleen als je hem fout speelt.',
  },
  'lr.key': {
    en: ' Key: H hint.',
    es: ' Tecla: H pista.',
    nl: ' Toets: H hint.',
  },
  'pl.endAgain': {
    en: 'End of the line — once more, without a mistake.',
    es: 'Fin de la línea: otra vez, sin errores.',
    nl: 'Einde van de variant — nog een keer, zonder fout.',
  },
  'pl.endVia': {
    en: 'End of the line ✓ (it transposed after {move})',
    es: 'Fin de la línea ✓ (transpuso después de {move})',
    nl: 'Einde van de variant ✓ (zetverwisseling na {move})',
  },
  'pl.end': {
    en: 'End of the line ✓',
    es: 'Fin de la línea ✓',
    nl: 'Einde van de variant ✓',
  },
  'pl.alsoYours': {
    en: 'Also yours — this line goes on with <b>{san}</b>.',
    es: 'También es tuya: esta línea sigue con <b>{san}</b>.',
    nl: 'Ook van jou — deze variant gaat verder met <b>{san}</b>.',
  },
  'pl.repPlays': {
    en: 'Your repertoire plays <b>{san}</b> here.',
    es: 'Tu repertorio juega <b>{san}</b> aquí.',
    nl: 'Je repertoire speelt hier <b>{san}</b>.',
  },
  'pl.title': {
    en: 'Practice lines',
    es: 'Practicar líneas',
    nl: 'Varianten oefenen',
  },
  'pl.allPlayed': {
    en: 'All {n} lines played ✓',
    es: 'Las {n} líneas jugadas ✓',
    nl: 'Alle {n} varianten gespeeld ✓',
  },
  'pl.none': {
    en: 'No lines here',
    es: 'No hay líneas aquí',
    nl: 'Hier zijn geen varianten',
  },
  'pl.result': {
    en: '{good} right, {bad} wrong. Practice does not change your training schedule.',
    es: '{good} bien, {bad} mal. La práctica no cambia tu calendario de entrenamiento.',
    nl: '{good} goed, {bad} fout. Oefenen verandert je trainingsschema niet.',
  },
  'pl.again': {
    en: 'Again',
    es: 'Otra vez',
    nl: 'Opnieuw',
  },
  'pl.lineOf': {
    en: 'Line {i} of {n}',
    es: 'Línea {i} de {n}',
    nl: 'Variant {i} van {n}',
  },
  'pl.try': {
    en: ' · try {n}',
    es: ' · intento {n}',
    nl: ' · poging {n}',
  },
  'pl.about': {
    en: ' · about {pct} of your games',
    es: ' · cerca del {pct} de tus partidas',
    nl: ' · ongeveer {pct} van je partijen',
  },
  'pl.aboutHere': {
    en: ' · about {pct} of your games from here',
    es: ' · cerca del {pct} de tus partidas desde aquí',
    nl: ' · ongeveer {pct} van je partijen vanaf hier',
  },
  'pl.finding': {
    en: 'Finding the lines…',
    es: 'Buscando las líneas…',
    nl: 'Varianten zoeken…',
  },
  'pl.opponent': {
    en: 'Opponent…',
    es: 'Rival…',
    nl: 'Tegenstander…',
  },
  'pl.restart': {
    en: 'Restart line',
    es: 'Reiniciar línea',
    nl: 'Variant opnieuw',
  },
  'pl.nextTitle': {
    en: 'Skip to the next line (N)',
    es: 'Pasar a la línea siguiente (N)',
    nl: 'Naar de volgende variant (N)',
  },
  'pl.next': {
    en: 'Next line',
    es: 'Línea siguiente',
    nl: 'Volgende variant',
  },
  'pl.help': {
    en: 'Every line to its end, the ones you meet most first. A line with a mistake comes again until you play it without one (or press Next line). Practice leaves your training schedule alone.',
    es: 'Cada línea hasta el final, primero las que más te encuentras. Una línea con un error vuelve hasta que la juegues sin errores (o pulses Línea siguiente). La práctica no toca tu calendario de entrenamiento.',
    nl: 'Elke variant tot het eind, die je het vaakst tegenkomt eerst. Een variant met een fout komt terug tot je hem zonder fout speelt (of op Volgende variant drukt). Oefenen laat je trainingsschema met rust.',
  },
  'pl.helpDepth': {
    en: 'Every line to its end, also past move {depth}, the ones you meet most first. A line with a mistake comes again until you play it without one (or press Next line). Practice leaves your training schedule alone.',
    es: 'Cada línea hasta el final, también más allá de la jugada {depth}, primero las que más te encuentras. Una línea con un error vuelve hasta que la juegues sin errores (o pulses Línea siguiente). La práctica no toca tu calendario de entrenamiento.',
    nl: 'Elke variant tot het eind, ook voorbij zet {depth}, die je het vaakst tegenkomt eerst. Een variant met een fout komt terug tot je hem zonder fout speelt (of op Volgende variant drukt). Oefenen laat je trainingsschema met rust.',
  },
  'pl.unknown': {
    en: ' Where nothing is known about a position, its replies count as equally often.',
    es: ' Donde no se sabe nada de una posición, sus respuestas cuentan como igual de frecuentes.',
    nl: ' Waar niets bekend is over een stelling, tellen de antwoorden als even vaak.',
  },
  'save.noLocal': {
    en: 'Could not save on this device. Download a backup from Settings.',
    es: 'No se pudo guardar en este dispositivo. Descarga una copia de seguridad desde Ajustes.',
    nl: 'Opslaan op dit apparaat lukte niet. Download een back-up via Instellingen.',
  },
  'save.synced': {
    en: 'Progress saved and synced to Google Drive',
    es: 'Progreso guardado y sincronizado con Google Drive',
    nl: 'Voortgang bewaard en gesynchroniseerd met Google Drive',
  },
  'save.needsAuth': {
    en: 'Progress saved on this device. Google Drive sync is paused: reconnect with the cloud icon.',
    es: 'Progreso guardado en este dispositivo. La sincronización con Google Drive está en pausa: vuelve a conectar con el icono de la nube.',
    nl: 'Voortgang bewaard op dit apparaat. Synchronisatie met Google Drive is gepauzeerd: koppel opnieuw via het wolkje.',
  },
  'save.error': {
    en: 'Progress saved on this device. Google Drive sync failed{error}',
    es: 'Progreso guardado en este dispositivo. Falló la sincronización con Google Drive{error}',
    nl: 'Voortgang bewaard op dit apparaat. Synchronisatie met Google Drive mislukt{error}',
  },
  'save.saved': {
    en: 'Progress saved',
    es: 'Progreso guardado',
    nl: 'Voortgang bewaard',
  },
  'save.saving': {
    en: 'Saving your progress…',
    es: 'Guardando tu progreso…',
    nl: 'Je voortgang wordt bewaard…',
  },
  'save.local': {
    en: '✓ Progress saved on this device',
    es: '✓ Progreso guardado en este dispositivo',
    nl: '✓ Voortgang bewaard op dit apparaat',
  },
  'save.localFail': {
    en: '⚠ Could not save on this device (download a backup in Settings)',
    es: '⚠ No se pudo guardar en este dispositivo (descarga una copia de seguridad en Ajustes)',
    nl: '⚠ Opslaan op dit apparaat lukte niet (download een back-up in Instellingen)',
  },
  'save.driveSynced': {
    en: ' · synced to Google Drive',
    es: ' · sincronizado con Google Drive',
    nl: ' · gesynchroniseerd met Google Drive',
  },
  'save.driveSyncing': {
    en: ' · syncing to Google Drive…',
    es: ' · sincronizando con Google Drive…',
    nl: ' · synchroniseren met Google Drive…',
  },
  'save.driveFail': {
    en: ' · Google Drive sync failed{error}',
    es: ' · falló la sincronización con Google Drive{error}',
    nl: ' · synchronisatie met Google Drive mislukt{error}',
  },
  'save.notYet': {
    en: ' · not synced to Google Drive yet ',
    es: ' · aún no sincronizado con Google Drive ',
    nl: ' · nog niet gesynchroniseerd met Google Drive ',
  },
  'save.syncNow': {
    en: 'Sync now',
    es: 'Sincronizar ahora',
    nl: 'Nu synchroniseren',
  },
  'sync.upToDate': {
    en: 'Up to date with Google Drive',
    es: 'Al día con Google Drive',
    nl: 'Bijgewerkt met Google Drive',
  },
  'sync.failed': {
    en: 'Google Drive sync failed: {error}',
    es: 'Falló la sincronización con Google Drive: {error}',
    nl: 'Synchronisatie met Google Drive mislukt: {error}',
  },
  'sync.unknown': {
    en: 'unknown error',
    es: 'error desconocido',
    nl: 'onbekende fout',
  },
  'sync.noAccess': {
    en: 'Google did not give access. Try again.',
    es: 'Google no dio acceso. Inténtalo de nuevo.',
    nl: 'Google gaf geen toegang. Probeer het opnieuw.',
  },
  'sync.connected': {
    en: 'Connected to Google Drive',
    es: 'Conectado a Google Drive',
    nl: 'Gekoppeld aan Google Drive',
  },
  'iv.min': {
    en: '{n} min',
    es: '{n} min',
    nl: '{n} min',
  },
  'iv.h': {
    en: '{n} h',
    es: '{n} h',
    nl: '{n} uur',
  },
  'iv.d': {
    en: '{n} d',
    es: '{n} {n|día|días}',
    nl: '{n} {n|dag|dagen}',
  },
  'iv.mo': {
    en: '{n} mo',
    es: '{n} {n|mes|meses}',
    nl: '{n} {n|maand|maanden}',
  },
  'iv.y': {
    en: '{n} y',
    es: '{n} años',
    nl: '{n} jaar',
  },
  'theme.missed-mate': {
    en: 'Missed mate',
    es: 'Mate no visto',
    nl: 'Mat gemist',
  },
  'theme.allowed-mate': {
    en: 'Allowed mate',
    es: 'Permitió mate',
    nl: 'Mat toegestaan',
  },
  'theme.missed-fork': {
    en: 'Missed fork',
    es: 'Ataque doble no visto',
    nl: 'Vork gemist',
  },
  'theme.allowed-fork': {
    en: 'Allowed a fork',
    es: 'Permitió un ataque doble',
    nl: 'Vork toegestaan',
  },
  'theme.missed-pin': {
    en: 'Missed pin',
    es: 'Clavada no vista',
    nl: 'Penning gemist',
  },
  'theme.allowed-pin': {
    en: 'Allowed a pin',
    es: 'Permitió una clavada',
    nl: 'Penning toegestaan',
  },
  'theme.hanging': {
    en: 'Left a piece hanging',
    es: 'Dejó una pieza colgada',
    nl: 'Stuk laten hangen',
  },
  'theme.lost-material': {
    en: 'Lost material',
    es: 'Perdió material',
    nl: 'Materiaal verloren',
  },
  'theme.missed-material': {
    en: 'Missed winning material',
    es: 'No ganó material',
    nl: 'Materiaalwinst gemist',
  },
  'theme.sacrifice': {
    en: 'Missed sacrifice',
    es: 'Sacrificio no visto',
    nl: 'Offer gemist',
  },
  'theme.promotion': {
    en: 'Promotion',
    es: 'Promoción',
    nl: 'Promotie',
  },
  'theme.threat': {
    en: 'Overlooked threat',
    es: 'Amenaza no vista',
    nl: 'Dreiging over het hoofd gezien',
  },
  'advice.missed-mate': {
    en: 'Look for checks first, every move: mates hide behind them.',
    es: 'Busca primero los jaques, en cada jugada: detrás de ellos se esconden los mates.',
    nl: 'Kijk elke zet eerst naar schaakjes: daarachter schuilen matten.',
  },
  'advice.allowed-mate': {
    en: 'Before each move, check every check your opponent could give in reply.',
    es: 'Antes de cada jugada, revisa todos los jaques que tu rival podría dar como respuesta.',
    nl: 'Controleer voor elke zet alle schaakjes die je tegenstander als antwoord kan geven.',
  },
  'advice.missed-fork': {
    en: 'Look for squares where your knight or queen attacks two things at once.',
    es: 'Busca casillas donde tu caballo o tu dama ataquen dos cosas a la vez.',
    nl: 'Zoek velden waar je paard of dame twee dingen tegelijk aanvalt.',
  },
  'advice.allowed-fork': {
    en: 'Before you move, look for squares where an enemy knight or queen would attack two of your pieces.',
    es: 'Antes de mover, busca casillas donde un caballo o una dama enemigos atacarían dos de tus piezas.',
    nl: 'Zoek voor je zet naar velden waar een vijandelijk paard of een vijandelijke dame twee van je stukken zou aanvallen.',
  },
  'advice.missed-pin': {
    en: 'Line up your bishops, rooks and queen with the enemy king and queen.',
    es: 'Alinea tus alfiles, torres y dama con el rey y la dama enemigos.',
    nl: 'Zet je lopers, torens en dame op één lijn met de vijandelijke koning en dame.',
  },
  'advice.allowed-pin': {
    en: 'Watch out for your pieces standing in line with your king or queen.',
    es: 'Cuidado con tus piezas alineadas con tu rey o tu dama.',
    nl: 'Let op je stukken die op één lijn staan met je koning of dame.',
  },
  'advice.hanging': {
    en: 'Blunder check: after your move, which of your pieces are attacked and not defended?',
    es: 'Revisión antes de jugar: después de tu jugada, ¿qué piezas tuyas están atacadas y sin defensa?',
    nl: 'Blundercheck: welke van je stukken staan na je zet aangevallen en ongedekt?',
  },
  'advice.lost-material': {
    en: 'Blunder check: after your move, what can your opponent capture?',
    es: 'Revisión antes de jugar: después de tu jugada, ¿qué puede capturar tu rival?',
    nl: 'Blundercheck: wat kan je tegenstander na je zet slaan?',
  },
  'advice.missed-material': {
    en: 'After each move of your opponent, ask: what did it leave undefended?',
    es: 'Después de cada jugada de tu rival, pregúntate: ¿qué ha dejado sin defensa?',
    nl: 'Vraag je na elke zet van je tegenstander af: wat liet die ongedekt?',
  },
  'advice.sacrifice': {
    en: 'When the enemy king is exposed, also consider giving material to open it up.',
    es: 'Cuando el rey enemigo está expuesto, considera también entregar material para abrirlo.',
    nl: 'Als de vijandelijke koning bloot staat, overweeg dan ook materiaal te geven om hem open te breken.',
  },
  'advice.promotion': {
    en: 'Passed pawns run fast in the endgame: count the moves to promotion.',
    es: 'Los peones pasados corren rápido en el final: cuenta las jugadas hasta la promoción.',
    nl: 'Vrijpionnen lopen snel in het eindspel: tel de zetten tot de promotie.',
  },
  'advice.threat': {
    en: 'Before each move, ask: what does my opponent want to do now?',
    es: 'Antes de cada jugada, pregúntate: ¿qué quiere hacer ahora mi rival?',
    nl: 'Vraag je voor elke zet af: wat wil mijn tegenstander nu doen?',
  },
  'hint.missed-mate': {
    en: 'There is a mate here.',
    es: 'Aquí hay un mate.',
    nl: 'Hier zit een mat in.',
  },
  'hint.allowed-mate': {
    en: 'Your move allowed a mate: look at the checks your opponent gets.',
    es: 'Tu jugada permitió un mate: mira los jaques que consigue tu rival.',
    nl: 'Je zet liet een mat toe: kijk naar de schaakjes die je tegenstander krijgt.',
  },
  'hint.missed-fork': {
    en: 'Look for a fork: one piece attacking two.',
    es: 'Busca un ataque doble: una pieza que ataca a dos.',
    nl: 'Zoek een vork: één stuk dat er twee aanvalt.',
  },
  'hint.allowed-fork': {
    en: 'Your move allowed a fork: where could an enemy piece attack two of yours?',
    es: 'Tu jugada permitió un ataque doble: ¿dónde podría una pieza enemiga atacar dos de las tuyas?',
    nl: 'Je zet liet een vork toe: waar kan een vijandelijk stuk er twee van jou aanvallen?',
  },
  'hint.missed-pin': {
    en: 'Look for a pin.',
    es: 'Busca una clavada.',
    nl: 'Zoek een penning.',
  },
  'hint.allowed-pin': {
    en: 'Your move allowed a pin.',
    es: 'Tu jugada permitió una clavada.',
    nl: 'Je zet liet een penning toe.',
  },
  'hint.hanging': {
    en: 'Your move left a piece hanging.',
    es: 'Tu jugada dejó una pieza colgada.',
    nl: 'Je zet liet een stuk hangen.',
  },
  'hint.lost-material': {
    en: 'Your move lost material: what can your opponent take after it?',
    es: 'Tu jugada perdió material: ¿qué puede capturar tu rival después?',
    nl: 'Je zet verloor materiaal: wat kan je tegenstander daarna slaan?',
  },
  'hint.missed-material': {
    en: 'You can win material here.',
    es: 'Aquí puedes ganar material.',
    nl: 'Je kunt hier materiaal winnen.',
  },
  'hint.sacrifice': {
    en: 'Giving up material works here.',
    es: 'Aquí funciona entregar material.',
    nl: 'Hier werkt het om materiaal te geven.',
  },
  'hint.promotion': {
    en: 'Think about promoting a pawn.',
    es: 'Piensa en promocionar un peón.',
    nl: 'Denk aan het promoveren van een pion.',
  },
  'hint.threat': {
    en: 'Your opponent threatens something. What?',
    es: 'Tu rival amenaza algo. ¿Qué?',
    nl: 'Je tegenstander dreigt iets. Wat?',
  },
  'ex.miss': {
    en: 'Your opponent\'s {prev} was a mistake, and {best} would have punished it. {played} let the chance go ({swing}).',
    es: 'La jugada {prev} de tu rival fue un error, y {best} lo habría castigado. {played} dejó pasar la oportunidad ({swing}).',
    nl: '{prev} van je tegenstander was een fout, en {best} had die afgestraft. {played} liet de kans liggen ({swing}).',
  },
  'ex.threat': {
    en: 'Your opponent was threatening {threat}, and {played} did not stop it ({swing}). Better was {best}.',
    es: 'Tu rival amenazaba {threat}, y {played} no lo impidió ({swing}). Mejor era {best}.',
    nl: 'Je tegenstander dreigde {threat}, en {played} hield dat niet tegen ({swing}). Beter was {best}.',
  },
  'ex.plan': {
    en: 'Your opponent was about to play {threat}, and {played} did not prevent it ({swing}). Better was {best}.',
    es: 'Tu rival iba a jugar {threat}, y {played} no lo evitó ({swing}). Mejor era {best}.',
    nl: 'Je tegenstander stond op het punt {threat} te spelen, en {played} voorkwam dat niet ({swing}). Beter was {best}.',
  },
  'ex.blunder': {
    en: '{played} threw away a lot ({swing}). Better was {best}.',
    es: '{played} regaló mucho ({swing}). Mejor era {best}.',
    nl: '{played} gaf veel weg ({swing}). Beter was {best}.',
  },
  'ex.inaccuracy': {
    en: '{played} let part of your advantage go ({swing}). Better was {best}.',
    es: '{played} dejó escapar parte de tu ventaja ({swing}). Mejor era {best}.',
    nl: '{played} liet een deel van je voordeel liggen ({swing}). Beter was {best}.',
  },
  'ex.mistake': {
    en: '{played} gave away part of your position ({swing}). Better was {best}.',
    es: '{played} cedió parte de tu posición ({swing}). Mejor era {best}.',
    nl: '{played} gaf een deel van je stelling weg ({swing}). Beter was {best}.',
  },
  'ex.reply': {
    en: 'After {played}, the strongest answer is {reply}.',
    es: 'Después de {played}, la respuesta más fuerte es {reply}.',
    nl: 'Na {played} is het sterkste antwoord {reply}.',
  },
  'ex.fineToo': {
    en: '{moves} {n|was|were} fine too.',
    es: '{moves} también {n|era buena|eran buenas}.',
    nl: '{moves} {n|was|waren} ook goed.',
  },
  'ex.and': {
    en: ' and ',
    es: ' y ',
    nl: ' en ',
  },
  'ex.learnable': {
    en: 'About {share} of players around {rating} find {best} here: worth learning.',
    es: 'Cerca del {share} de los jugadores de alrededor de {rating} encuentran {best} aquí: vale la pena aprenderla.',
    nl: 'Ongeveer {share} van de spelers rond {rating} vindt hier {best}: de moeite van het leren waard.',
  },
  'ex.seeThreat': {
    en: 'Only {share} of players around {rating} find {best}; the lesson here is to see {threat} coming.',
    es: 'Solo el {share} de los jugadores de alrededor de {rating} encuentran {best}; la lección aquí es ver venir {threat}.',
    nl: 'Maar {share} van de spelers rond {rating} vindt {best}; de les hier is {threat} te zien aankomen.',
  },
  'ex.engine': {
    en: 'Only {share} of players around {rating} find {best}: more an engine move than something to drill.',
    es: 'Solo el {share} de los jugadores de alrededor de {rating} encuentran {best}: más una jugada de motor que algo para memorizar.',
    nl: 'Maar {share} van de spelers rond {rating} vindt {best}: eerder een enginezet dan iets om te drillen.',
  },
  'undo.undone': {
    en: 'Undone: {label}',
    es: 'Deshecho: {label}',
    nl: 'Ongedaan gemaakt: {label}',
  },
  'undo.redone': {
    en: 'Redone: {label}',
    es: 'Rehecho: {label}',
    nl: 'Opnieuw gedaan: {label}',
  },
  'undo.resetBranch': {
    en: 'reset of a branch',
    es: 'reinicio de una rama',
    nl: 'reset van een tak',
  },
  'undo.resetAll': {
    en: 'reset of the training',
    es: 'reinicio del entrenamiento',
    nl: 'reset van de training',
  },
  'undo.note': {
    en: 'note',
    es: 'nota',
    nl: 'notitie',
  },
} satisfies Record<string, Entry>;
