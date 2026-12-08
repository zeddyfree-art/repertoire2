import type { Entry } from './entry';

/** Endgames: the study path, drills and puzzle tests. */
export const endgames = {
  'egs.mates': {
    en: 'Basic mates',
    es: 'Mates básicos',
    nl: 'Basismatten',
  },
  'egs.mates.lead': {
    en: 'Techniques you carry out, not positions you recognise. They must work with ten seconds on the clock.',
    es: 'Técnicas que ejecutas, no posiciones que reconoces. Tienen que salir con diez segundos en el reloj.',
    nl: 'Technieken die je uitvoert, geen stellingen die je herkent. Ze moeten lukken met tien seconden op de klok.',
  },
  'egsec.queen-mate': {
    en: 'King and queen against king',
    es: 'Rey y dama contra rey',
    nl: 'Koning en dame tegen koning',
  },
  'egsec.queen-mate.rule': {
    en: 'Shrink the box with the queen a knight’s move from the king, then bring your own king. The king does the last part of the work, not the queen. Before every queen move ask: does he still have a square?',
    es: 'Reduce la caja con la dama a un salto de caballo del rey y luego trae tu propio rey. El rey hace la última parte del trabajo, no la dama. Antes de cada jugada de dama pregúntate: ¿le queda todavía una casilla?',
    nl: 'Maak de doos kleiner met de dame op een paardensprong van de koning, en breng dan je eigen koning. De koning doet het laatste deel van het werk, niet de dame. Vraag je voor elke damezet af: heeft hij nog een veld?',
  },
  'egd.kq-centre': {
    en: 'Queen mate from the centre',
    es: 'Mate de dama desde el centro',
    nl: 'Damemat vanuit het centrum',
  },
  'egd.kq-centre.task': {
    en: 'Mate the king. Shrink the box, then bring your king.',
    es: 'Da mate al rey. Reduce la caja y luego trae tu rey.',
    nl: 'Zet de koning mat. Maak de doos kleiner en breng dan je koning.',
  },
  'egd.kq-centre.hint': {
    en: 'Put the queen a knight’s move away from the king and follow it as it moves.',
    es: 'Pon la dama a un salto de caballo del rey y síguelo cuando se mueva.',
    nl: 'Zet de dame op een paardensprong van de koning en volg hem als hij beweegt.',
  },
  'egd.kq-stalemate': {
    en: 'Stalemate alarm',
    es: 'Alarma de ahogado',
    nl: 'Pat-alarm',
  },
  'egd.kq-stalemate.task': {
    en: 'Mate quickly — but nine of your 31 moves here are stalemate.',
    es: 'Da mate rápido, pero nueve de tus 31 jugadas aquí son ahogado.',
    nl: 'Zet snel mat — maar negen van je 31 zetten hier zijn pat.',
  },
  'egd.kq-stalemate.hint': {
    en: 'The king has no square at all. Your next move must give it one, or give check.',
    es: 'El rey no tiene ninguna casilla. Tu próxima jugada debe darle una, o dar jaque.',
    nl: 'De koning heeft helemaal geen veld. Je volgende zet moet hem er een geven, of schaak geven.',
  },
  'egd.kq-random': {
    en: 'Queen mate from anywhere',
    es: 'Mate de dama desde cualquier sitio',
    nl: 'Damemat vanaf elke plek',
  },
  'egd.kq-random.task': {
    en: 'A new position every time: mate the king.',
    es: 'Una posición nueva cada vez: da mate al rey.',
    nl: 'Elke keer een nieuwe stelling: zet de koning mat.',
  },
  'egd.kq-random.hint': {
    en: 'Knight’s move away with the queen, shrink the box, then walk your king up.',
    es: 'Dama a un salto de caballo, reduce la caja y luego acerca tu rey.',
    nl: 'Dame op een paardensprong, maak de doos kleiner, en loop dan met je koning op.',
  },
  'egsec.rook-mate': {
    en: 'King and rook against king',
    es: 'Rey y torre contra rey',
    nl: 'Koning en toren tegen koning',
  },
  'egsec.rook-mate.rule': {
    en: 'The rook fences the king in, your king takes the opposition, the rook checks when the kings face each other. A rook waiting move wins the tempo.',
    es: 'La torre encierra al rey, tu rey toma la oposición y la torre da jaque cuando los reyes están frente a frente. Una jugada de espera con la torre gana el tiempo.',
    nl: 'De toren sluit de koning in, jouw koning neemt de oppositie, en de toren geeft schaak als de koningen tegenover elkaar staan. Een wachtzet met de toren wint het tempo.',
  },
  'egd.kr-centre': {
    en: 'Rook mate from the centre',
    es: 'Mate de torre desde el centro',
    nl: 'Torenmat vanuit het centrum',
  },
  'egd.kr-centre.task': {
    en: 'Mate the king with king and rook.',
    es: 'Da mate al rey con rey y torre.',
    nl: 'Zet de koning mat met koning en toren.',
  },
  'egd.kr-centre.hint': {
    en: 'Cut the king off with the rook, then bring your king to face his.',
    es: 'Corta al rey con la torre y luego pon tu rey frente al suyo.',
    nl: 'Snijd de koning af met de toren, en breng dan je koning tegenover de zijne.',
  },
  'egd.kr-random': {
    en: 'Rook mate from anywhere',
    es: 'Mate de torre desde cualquier sitio',
    nl: 'Torenmat vanaf elke plek',
  },
  'egd.kr-random.task': {
    en: 'A new position every time: mate the king.',
    es: 'Una posición nueva cada vez: da mate al rey.',
    nl: 'Elke keer een nieuwe stelling: zet de koning mat.',
  },
  'egd.kr-random.hint': {
    en: 'Fence, opposition, check. If the kings do not face each other, make a waiting move with the rook.',
    es: 'Cerca, oposición, jaque. Si los reyes no están frente a frente, haz una jugada de espera con la torre.',
    nl: 'Insluiten, oppositie, schaak. Staan de koningen niet tegenover elkaar, doe dan een wachtzet met de toren.',
  },
  'egsec.ladder': {
    en: 'Ladder mate: two rooks, queen and rook',
    es: 'Mate de escalera: dos torres, dama y torre',
    nl: 'Laddermat: twee torens, dame en toren',
  },
  'egsec.ladder.rule': {
    en: 'The two pieces take turns: one holds a rank, the other checks on the next. If the king attacks a rook, swing it to the far side.',
    es: 'Las dos piezas se turnan: una controla una fila y la otra da jaque en la siguiente. Si el rey ataca una torre, llévala al otro extremo.',
    nl: 'De twee stukken wisselen elkaar af: het ene houdt een rij vast, het andere geeft schaak op de volgende. Valt de koning een toren aan, zwaai hem dan naar de andere kant.',
  },
  'egd.ladder-rooks': {
    en: 'Two rooks',
    es: 'Dos torres',
    nl: 'Twee torens',
  },
  'egd.ladder-rooks.task': {
    en: 'Mate with the two rooks. Your king can stay at home.',
    es: 'Da mate con las dos torres. Tu rey puede quedarse en casa.',
    nl: 'Zet mat met de twee torens. Je koning mag thuis blijven.',
  },
  'egd.ladder-rooks.hint': {
    en: 'One rook holds a rank, the other checks on the next one. Keep them away from the king.',
    es: 'Una torre controla una fila y la otra da jaque en la siguiente. Mantenlas lejos del rey.',
    nl: 'Eén toren houdt een rij vast, de andere geeft schaak op de volgende. Houd ze weg van de koning.',
  },
  'egd.ladder-queen-rook': {
    en: 'Queen and rook',
    es: 'Dama y torre',
    nl: 'Dame en toren',
  },
  'egd.ladder-queen-rook.task': {
    en: 'Mate with queen and rook.',
    es: 'Da mate con dama y torre.',
    nl: 'Zet mat met dame en toren.',
  },
  'egd.ladder-queen-rook.hint': {
    en: 'Take turns: one piece holds a rank, the other checks on the next.',
    es: 'Túrnalas: una pieza controla una fila y la otra da jaque en la siguiente.',
    nl: 'Om de beurt: het ene stuk houdt een rij vast, het andere geeft schaak op de volgende.',
  },
  'egd.ladder-random': {
    en: 'Two rooks from anywhere',
    es: 'Dos torres desde cualquier sitio',
    nl: 'Twee torens vanaf elke plek',
  },
  'egd.ladder-random.task': {
    en: 'A new position every time: the ladder.',
    es: 'Una posición nueva cada vez: la escalera.',
    nl: 'Elke keer een nieuwe stelling: de ladder.',
  },
  'egd.ladder-random.hint': {
    en: 'If the king attacks a rook, swing it to the far side of the board.',
    es: 'Si el rey ataca una torre, llévala al otro extremo del tablero.',
    nl: 'Valt de koning een toren aan, zwaai hem dan naar de andere kant van het bord.',
  },
  'egs.pawn-basics': {
    en: 'Pawn essentials',
    es: 'Lo esencial de los peones',
    nl: 'De basis van pionnen',
  },
  'egs.pawn-basics.lead': {
    en: 'The rules every pawn ending is built on. Say win or draw before you move.',
    es: 'Las reglas sobre las que se construye todo final de peones. Di si es victoria o tablas antes de mover.',
    nl: 'De regels waarop elk pionneneindspel rust. Zeg winst of remise voordat je zet.',
  },
  'egsec.square': {
    en: 'The rule of the square',
    es: 'La regla del cuadrado',
    nl: 'De regel van het vierkant',
  },
  'egsec.square.rule': {
    en: 'Draw the square from the pawn to its promotion rank. If the defending king can step into it, it catches the pawn. Remember the double step from the second rank.',
    es: 'Traza el cuadrado desde el peón hasta su fila de coronación. Si el rey defensor puede entrar en él, alcanza al peón. Recuerda el paso doble desde la segunda fila.',
    nl: 'Teken het vierkant van de pion tot zijn promotierij. Kan de verdedigende koning erin stappen, dan haalt hij de pion in. Denk aan de dubbele stap vanaf de tweede rij.',
  },
  'egd.square-wtm': {
    en: 'Square: White to move',
    es: 'Cuadrado: juegan blancas',
    nl: 'Vierkant: wit aan zet',
  },
  'egd.square-wtm.task': {
    en: 'White to move. Can the black king catch the pawn?',
    es: 'Juegan blancas. ¿Puede el rey negro alcanzar al peón?',
    nl: 'Wit aan zet. Kan de zwarte koning de pion inhalen?',
  },
  'egd.square-wtm.hint': {
    en: 'After b5 the square runs b5–e8. Is the king inside it?',
    es: 'Después de b5 el cuadrado va de b5 a e8. ¿Está el rey dentro?',
    nl: 'Na b5 loopt het vierkant van b5 tot e8. Staat de koning erin?',
  },
  'egd.square-btm': {
    en: 'Square: Black to move',
    es: 'Cuadrado: juegan negras',
    nl: 'Vierkant: zwart aan zet',
  },
  'egd.square-btm.task': {
    en: 'Black to move. Can the king catch the pawn? Play it.',
    es: 'Juegan negras. ¿Puede el rey alcanzar al peón? Juégalo.',
    nl: 'Zwart aan zet. Kan de koning de pion inhalen? Speel het.',
  },
  'egd.square-btm.hint': {
    en: 'Step into the square: the f-file is inside it.',
    es: 'Entra en el cuadrado: la columna f está dentro.',
    nl: 'Stap in het vierkant: de f-lijn valt erbinnen.',
  },
  'egsec.opposition': {
    en: 'Opposition',
    es: 'Oposición',
    nl: 'Oppositie',
  },
  'egsec.opposition.rule': {
    en: 'Kings face each other with one square between them: whoever does not have to move has the opposition. Attacker: king first, pawn second. Defender: step straight back and take the opposition when the king comes forward.',
    es: 'Los reyes frente a frente con una casilla entre ellos: tiene la oposición quien no está obligado a mover. Atacante: primero el rey, luego el peón. Defensor: retrocede en línea recta y toma la oposición cuando el rey avance.',
    nl: 'Koningen tegenover elkaar met één veld ertussen: wie niet hoeft te zetten heeft de oppositie. Aanvaller: eerst de koning, dan de pion. Verdediger: stap recht naar achteren en neem de oppositie als de koning naar voren komt.',
  },
  'egd.opp-wtm': {
    en: 'Opposition: White to move',
    es: 'Oposición: juegan blancas',
    nl: 'Oppositie: wit aan zet',
  },
  'egd.opp-wtm.task': {
    en: 'White to move. Win or draw? Then defend with Black.',
    es: 'Juegan blancas. ¿Victoria o tablas? Luego defiende con negras.',
    nl: 'Wit aan zet. Winst of remise? Verdedig daarna met zwart.',
  },
  'egd.opp-wtm.hint': {
    en: 'Answer every king move by facing the white king again, straight in front of it.',
    es: 'Responde a cada jugada de rey poniéndote otra vez frente al rey blanco, justo delante de él.',
    nl: 'Beantwoord elke koningszet door weer recht tegenover de witte koning te gaan staan.',
  },
  'egd.opp-btm': {
    en: 'Opposition: Black to move',
    es: 'Oposición: juegan negras',
    nl: 'Oppositie: zwart aan zet',
  },
  'egd.opp-btm.task': {
    en: 'Black to move. Win or draw? Then play White.',
    es: 'Juegan negras. ¿Victoria o tablas? Luego juega con blancas.',
    nl: 'Zwart aan zet. Winst of remise? Speel daarna met wit.',
  },
  'egd.opp-btm.hint': {
    en: 'King first, pawn second: keep your king in front of the pawn and take the opposition.',
    es: 'Primero el rey, luego el peón: mantén tu rey delante del peón y toma la oposición.',
    nl: 'Eerst de koning, dan de pion: houd je koning voor de pion en neem de oppositie.',
  },
  'egd.opp-defend': {
    en: 'Defend king and pawn',
    es: 'Defender rey y peón',
    nl: 'Koning en pion verdedigen',
  },
  'egd.opp-defend.task': {
    en: 'Hold the draw against king and pawn.',
    es: 'Haz tablas contra rey y peón.',
    nl: 'Houd remise tegen koning en pion.',
  },
  'egd.opp-defend.hint': {
    en: 'Stay in front of the pawn. When the white king comes forward, take the opposition.',
    es: 'Quédate delante del peón. Cuando el rey blanco avance, toma la oposición.',
    nl: 'Blijf voor de pion. Als de witte koning naar voren komt, neem dan de oppositie.',
  },
  'egsec.kp-finish': {
    en: 'King and pawn: the finish',
    es: 'Rey y peón: el remate',
    nl: 'Koning en pion: de afronding',
  },
  'egsec.kp-finish.rule': {
    en: 'Your king on the sixth rank in front of its pawn always wins. A pawn that reaches the seventh without check wins; with check it is a draw.',
    es: 'Tu rey en la sexta fila delante de su peón siempre gana. Un peón que llega a la séptima sin jaque gana; con jaque es tablas.',
    nl: 'Je koning op de zesde rij voor zijn pion wint altijd. Een pion die zonder schaak de zevende rij bereikt wint; met schaak is het remise.',
  },
  'egd.kp-sixth': {
    en: 'King on the sixth',
    es: 'Rey en la sexta',
    nl: 'Koning op de zesde',
  },
  'egd.kp-sixth.task': {
    en: 'Queen the pawn. Only two moves win here.',
    es: 'Corona el peón. Aquí solo ganan dos jugadas.',
    nl: 'Promoveer de pion. Hier winnen maar twee zetten.',
  },
  'egd.kp-sixth.hint': {
    en: 'Do not push yet: step to the side with the king.',
    es: 'No avances aún: da un paso al lado con el rey.',
    nl: 'Nog niet opschuiven: stap opzij met de koning.',
  },
  'egd.kp-sixth-btm': {
    en: 'King on the sixth, Black to move',
    es: 'Rey en la sexta, juegan negras',
    nl: 'Koning op de zesde, zwart aan zet',
  },
  'egd.kp-sixth-btm.task': {
    en: 'Black moves first. Queen the pawn.',
    es: 'Mueven primero las negras. Corona el peón.',
    nl: 'Zwart zet eerst. Promoveer de pion.',
  },
  'egd.kp-sixth-btm.hint': {
    en: 'Keep the opposition, and push only when the pawn reaches the seventh without check.',
    es: 'Mantén la oposición y avanza solo cuando el peón llegue a la séptima sin jaque.',
    nl: 'Houd de oppositie, en schuif pas op als de pion zonder schaak de zevende rij bereikt.',
  },
  'egsec.rook-pawn': {
    en: 'The rook pawn',
    es: 'El peón de torre',
    nl: 'De randpion',
  },
  'egsec.rook-pawn.rule': {
    en: 'A rook pawn does not win if the defender reaches the corner, or shuts your king in on the rook file in front of its own pawn.',
    es: 'Un peón de torre no gana si el defensor llega a la esquina, o encierra a tu rey en la columna de torre delante de su propio peón.',
    nl: 'Een randpion wint niet als de verdediger de hoek bereikt, of je koning op de randlijn voor zijn eigen pion opsluit.',
  },
  'egd.rp-shut-in': {
    en: 'Shut the king in',
    es: 'Encerrar al rey',
    nl: 'De koning opsluiten',
  },
  'egd.rp-shut-in.task': {
    en: 'Keep the white king locked in the corner. Only one move does it.',
    es: 'Mantén al rey blanco encerrado en la esquina. Solo una jugada lo consigue.',
    nl: 'Houd de witte koning opgesloten in de hoek. Maar één zet doet dat.',
  },
  'egd.rp-shut-in.hint': {
    en: 'Stay on c7 or c8 — never give the king b8 or b7.',
    es: 'Quédate en c7 o c8: nunca le des al rey b8 ni b7.',
    nl: 'Blijf op c7 of c8 — geef de koning nooit b8 of b7.',
  },
  'egd.rp-corner': {
    en: 'Run to the corner',
    es: 'Corre a la esquina',
    nl: 'Naar de hoek rennen',
  },
  'egd.rp-corner.task': {
    en: 'White moves first. Hold the draw against the rook pawn.',
    es: 'Mueven primero las blancas. Haz tablas contra el peón de torre.',
    nl: 'Wit zet eerst. Houd remise tegen de randpion.',
  },
  'egd.rp-corner.hint': {
    en: 'Head for a8, or keep the white king away from b7/b8.',
    es: 'Ve hacia a8, o mantén al rey blanco lejos de b7/b8.',
    nl: 'Ga naar a8, of houd de witte koning weg van b7/b8.',
  },
  'egsec.two-pawns': {
    en: 'Two pawns against the king',
    es: 'Dos peones contra el rey',
    nl: 'Twee pionnen tegen de koning',
  },
  'egsec.two-pawns.rule': {
    en: 'Connected pawns protect each other, and so do split pawns one file apart: bring the king, do not rush. With doubled pawns the rear pawn is a spare tempo.',
    es: 'Los peones unidos se protegen entre sí, y también los separados por una columna: trae el rey, no te precipites. Con peones doblados, el de atrás es un tiempo de reserva.',
    nl: 'Verbonden pionnen beschermen elkaar, en gescheiden pionnen met één lijn ertussen ook: breng de koning, haast je niet. Bij dubbelpionnen is de achterste een reservetempo.',
  },
  'egd.tp-connected': {
    en: 'Connected pawns',
    es: 'Peones unidos',
    nl: 'Verbonden pionnen',
  },
  'egd.tp-connected.task': {
    en: 'Queen a pawn without losing one.',
    es: 'Corona un peón sin perder ninguno.',
    nl: 'Promoveer een pion zonder er een te verliezen.',
  },
  'egd.tp-connected.hint': {
    en: 'Bring the king up beside the pawns; push them side by side.',
    es: 'Sube el rey junto a los peones; avánzalos uno al lado del otro.',
    nl: 'Breng de koning naast de pionnen; schuif ze naast elkaar op.',
  },
  'egd.tp-split': {
    en: 'Split pawns',
    es: 'Peones separados',
    nl: 'Gescheiden pionnen',
  },
  'egd.tp-split.task': {
    en: 'Queen a pawn. Pawns one file apart defend each other.',
    es: 'Corona un peón. Los peones separados por una columna se defienden entre sí.',
    nl: 'Promoveer een pion. Pionnen met één lijn ertussen verdedigen elkaar.',
  },
  'egd.tp-split.hint': {
    en: 'If the king takes one pawn, the other runs. Bring your king first.',
    es: 'Si el rey toma un peón, el otro corre. Trae primero tu rey.',
    nl: 'Slaat de koning een pion, dan loopt de andere door. Breng eerst je koning.',
  },
  'egd.tp-split-2': {
    en: 'Split pawns from the second rank',
    es: 'Peones separados desde la segunda fila',
    nl: 'Gescheiden pionnen vanaf de tweede rij',
  },
  'egd.tp-split-2.task': {
    en: 'Queen a pawn.',
    es: 'Corona un peón.',
    nl: 'Promoveer een pion.',
  },
  'egd.tp-split-2.hint': {
    en: 'Keep the pawns where the king cannot take one without letting the other run.',
    es: 'Mantén los peones donde el rey no pueda tomar uno sin dejar correr al otro.',
    nl: 'Houd de pionnen waar de koning er geen kan slaan zonder de andere te laten lopen.',
  },
  'egs.pawn-endings': {
    en: 'Pawn endings',
    es: 'Finales de peones',
    nl: 'Pionneneindspelen',
  },
  'egs.pawn-endings.lead': {
    en: 'The most important endgame of all. Read the board in this order: kings, opposition, key squares, pawn, promotion square.',
    es: 'El final más importante de todos. Lee el tablero en este orden: reyes, oposición, casillas clave, peón, casilla de coronación.',
    nl: 'Het belangrijkste eindspel van allemaal. Lees het bord in deze volgorde: koningen, oppositie, sleutelvelden, pion, promotieveld.',
  },
  'egsec.key-squares': {
    en: 'Key squares',
    es: 'Casillas clave',
    nl: 'Sleutelvelden',
  },
  'egsec.key-squares.rule': {
    en: 'A pawn on ranks 2–4 has three key squares two ranks ahead of it; from the fifth rank the three squares directly ahead count too. Your king on a key square wins, whoever is to move.',
    es: 'Un peón en las filas 2–4 tiene tres casillas clave dos filas por delante; desde la quinta fila también cuentan las tres casillas justo delante. Tu rey en una casilla clave gana, juegue quien juegue.',
    nl: 'Een pion op rij 2–4 heeft drie sleutelvelden twee rijen voor zich; vanaf de vijfde rij tellen ook de drie velden direct ervoor. Je koning op een sleutelveld wint, wie er ook aan zet is.',
  },
  'egd.ks-1': {
    en: 'Reach a key square',
    es: 'Llega a una casilla clave',
    nl: 'Bereik een sleutelveld',
  },
  'egd.ks-1.task': {
    en: 'Queen the pawn. Three of your seven moves throw the win away.',
    es: 'Corona el peón. Tres de tus siete jugadas tiran la victoria.',
    nl: 'Promoveer de pion. Drie van je zeven zetten gooien de winst weg.',
  },
  'egd.ks-1.hint': {
    en: 'The key squares of e2 are d4, e4 and f4. Get there before the pawn moves.',
    es: 'Las casillas clave de e2 son d4, e4 y f4. Llega allí antes de mover el peón.',
    nl: 'De sleutelvelden van e2 zijn d4, e4 en f4. Ga daarheen voordat de pion zet.',
  },
  'egd.ks-2': {
    en: 'Outflank the king',
    es: 'Rodear al rey',
    nl: 'De koning omtrekken',
  },
  'egd.ks-2.task': {
    en: 'Queen the pawn.',
    es: 'Corona el peón.',
    nl: 'Promoveer de pion.',
  },
  'egd.ks-2.hint': {
    en: 'King in front of the pawn, on the side away from the black king.',
    es: 'Rey delante del peón, en el lado contrario al rey negro.',
    nl: 'Koning voor de pion, aan de kant weg van de zwarte koning.',
  },
  'egd.ks-3': {
    en: 'From far away',
    es: 'Desde lejos',
    nl: 'Van ver weg',
  },
  'egd.ks-3.task': {
    en: 'Queen the pawn. The king goes first.',
    es: 'Corona el peón. Primero el rey.',
    nl: 'Promoveer de pion. De koning gaat eerst.',
  },
  'egd.ks-3.hint': {
    en: 'Race your king to the key squares (d5, e5, f5 once the pawn is on e4).',
    es: 'Lleva tu rey corriendo a las casillas clave (d5, e5, f5 cuando el peón esté en e4).',
    nl: 'Ren met je koning naar de sleutelvelden (d5, e5, f5 zodra de pion op e4 staat).',
  },
  'egsec.passed-pawns': {
    en: 'Passed pawns and the decoy',
    es: 'Peones pasados y el señuelo',
    nl: 'Vrijpionnen en de lokpion',
  },
  'egsec.passed-pawns.rule': {
    en: 'An outside passed pawn is a decoy: let it be taken — it costs their king the time your king needs on the other wing.',
    es: 'Un peón pasado alejado es un señuelo: deja que lo tomen; a su rey le cuesta el tiempo que tu rey necesita en el otro flanco.',
    nl: 'Een verre vrijpion is een lokaas: laat hem slaan — het kost hun koning de tijd die jouw koning op de andere vleugel nodig heeft.',
  },
  'egd.pp-decoy': {
    en: 'The far pawn',
    es: 'El peón lejano',
    nl: 'De verre pion',
  },
  'egd.pp-decoy.task': {
    en: 'Win. The a-pawn pulls the black king away.',
    es: 'Gana. El peón a aleja al rey negro.',
    nl: 'Win. De a-pion lokt de zwarte koning weg.',
  },
  'egd.pp-decoy.hint': {
    en: 'Push the a-pawn; while the king chases it, your king eats the g-pawn.',
    es: 'Avanza el peón a; mientras el rey lo persigue, tu rey se come el peón g.',
    nl: 'Schuif de a-pion op; terwijl de koning hem achternazit, eet jouw koning de g-pion op.',
  },
  'egd.pp-majority': {
    en: 'Outside passed pawn',
    es: 'Peón pasado alejado',
    nl: 'Verre vrijpion',
  },
  'egd.pp-majority.task': {
    en: 'Win with the extra pawn on the kingside.',
    es: 'Gana con el peón de más en el flanco de rey.',
    nl: 'Win met de extra pion op de koningsvleugel.',
  },
  'egd.pp-majority.hint': {
    en: 'Make a passed pawn with h4 and g4, use it as a decoy, and go for the a-pawn.',
    es: 'Crea un peón pasado con h4 y g4, úsalo de señuelo y ve a por el peón a.',
    nl: 'Maak een vrijpion met h4 en g4, gebruik hem als lokaas en ga voor de a-pion.',
  },
  'egsec.breakthrough': {
    en: 'Pawn breakthrough',
    es: 'Ruptura de peones',
    nl: 'Pionnendoorbraak',
  },
  'egsec.breakthrough.rule': {
    en: 'Three against three on the fifth rank: the middle pawn goes first.',
    es: 'Tres contra tres en la quinta fila: el peón del centro va primero.',
    nl: 'Drie tegen drie op de vijfde rij: de middelste pion gaat eerst.',
  },
  'egd.bt-classic': {
    en: 'The classic breakthrough',
    es: 'La ruptura clásica',
    nl: 'De klassieke doorbraak',
  },
  'egd.bt-classic.task': {
    en: 'Make a queen. The kings are too far away to help.',
    es: 'Haz dama. Los reyes están demasiado lejos para ayudar.',
    nl: 'Haal een dame. De koningen staan te ver weg om te helpen.',
  },
  'egd.bt-classic.hint': {
    en: 'The middle pawn goes first: b6!',
    es: 'El peón del centro va primero: ¡b6!',
    nl: 'De middelste pion gaat eerst: b6!',
  },
  'egsec.queen-v-pawn': {
    en: 'Queen against a pawn on the seventh',
    es: 'Dama contra peón en séptima',
    nl: 'Dame tegen een pion op de zevende',
  },
  'egsec.queen-v-pawn.rule': {
    en: 'Against a centre or knight pawn: check closer until the king must step in front of its pawn, bring your king one step nearer, repeat. Against a rook or bishop pawn it is a draw by stalemate, unless your king is already close.',
    es: 'Contra un peón central o de caballo: da jaque acercándote hasta que el rey tenga que ponerse delante de su peón, acerca tu rey un paso y repite. Contra un peón de torre o de alfil son tablas por ahogado, salvo que tu rey ya esté cerca.',
    nl: 'Tegen een centrum- of paardpion: geef schaak steeds dichterbij tot de koning voor zijn pion moet gaan staan, breng je koning een stap dichterbij, herhaal. Tegen een rand- of loperpion is het remise door pat, tenzij je koning al dichtbij staat.',
  },
  'egd.qp-centre': {
    en: 'Against a centre pawn',
    es: 'Contra un peón central',
    nl: 'Tegen een centrumpion',
  },
  'egd.qp-centre.task': {
    en: 'Win the pawn (or mate). Only four of 26 moves keep the win.',
    es: 'Gana el peón (o da mate). Solo cuatro de 26 jugadas mantienen la victoria.',
    nl: 'Win de pion (of zet mat). Maar vier van de 26 zetten houden de winst vast.',
  },
  'egd.qp-centre.hint': {
    en: 'Check so the king has to step in front of its pawn, then bring your king one step closer.',
    es: 'Da jaque para que el rey tenga que ponerse delante de su peón y luego acerca tu rey un paso.',
    nl: 'Geef schaak zodat de koning voor zijn pion moet gaan staan, en breng dan je koning een stap dichterbij.',
  },
  'egd.qp-knight': {
    en: 'Against a knight pawn',
    es: 'Contra un peón de caballo',
    nl: 'Tegen een paardpion',
  },
  'egd.qp-knight.task': {
    en: 'Win against the b-pawn.',
    es: 'Gana contra el peón b.',
    nl: 'Win tegen de b-pion.',
  },
  'egd.qp-knight.hint': {
    en: 'Same method: force the king onto b1, then take a step with your king.',
    es: 'El mismo método: obliga al rey a ir a b1 y luego da un paso con tu rey.',
    nl: 'Dezelfde methode: dwing de koning naar b1, en doe dan een stap met je koning.',
  },
  'egd.qp-rook-near': {
    en: 'Rook pawn, king near',
    es: 'Peón de torre, rey cerca',
    nl: 'Randpion, koning dichtbij',
  },
  'egd.qp-rook-near.task': {
    en: 'Your king is close enough: win.',
    es: 'Tu rey está lo bastante cerca: gana.',
    nl: 'Je koning staat dichtbij genoeg: win.',
  },
  'egd.qp-rook-near.hint': {
    en: 'Stop the pawn first, then mate with king and queen together.',
    es: 'Primero detén el peón y luego da mate con rey y dama juntos.',
    nl: 'Stop eerst de pion en zet dan mat met koning en dame samen.',
  },
  'egd.qp-rook-draw': {
    en: 'Rook pawn: the stalemate defence',
    es: 'Peón de torre: la defensa del ahogado',
    nl: 'Randpion: de patverdediging',
  },
  'egd.qp-rook-draw.task': {
    en: 'Defend with Black. Only one move draws.',
    es: 'Defiende con negras. Solo una jugada hace tablas.',
    nl: 'Verdedig met zwart. Maar één zet houdt remise.',
  },
  'egd.qp-rook-draw.hint': {
    en: 'Go to the corner next to your pawn: taking the pawn would be stalemate.',
    es: 'Ve a la esquina junto a tu peón: tomar el peón sería ahogado.',
    nl: 'Ga naar de hoek naast je pion: de pion slaan zou pat zijn.',
  },
  'egd.qp-bishop-draw': {
    en: 'Bishop pawn: the stalemate defence',
    es: 'Peón de alfil: la defensa del ahogado',
    nl: 'Loperpion: de patverdediging',
  },
  'egd.qp-bishop-draw.task': {
    en: 'Defend with Black against the queen.',
    es: 'Defiende con negras contra la dama.',
    nl: 'Verdedig met zwart tegen de dame.',
  },
  'egd.qp-bishop-draw.hint': {
    en: 'If the queen pins or blocks, go to the corner: taking the pawn there is stalemate.',
    es: 'Si la dama clava o bloquea, ve a la esquina: tomar allí el peón es ahogado.',
    nl: 'Als de dame pent of blokkeert, ga dan naar de hoek: de pion daar slaan is pat.',
  },
  'egs.rook-endings': {
    en: 'Rook endings',
    es: 'Finales de torres',
    nl: 'Toreneindspelen',
  },
  'egs.rook-endings.lead': {
    en: 'The most common endgame by far — this is where the half-points are. Learn Lucena and Philidor as a pair: the first wins, the second draws.',
    es: 'Con diferencia el final más frecuente: aquí están los medios puntos. Aprende Lucena y Philidor como pareja: el primero gana, el segundo hace tablas.',
    nl: 'Verreweg het vaakst voorkomende eindspel — hier liggen de halve punten. Leer Lucena en Philidor als paar: de eerste wint, de tweede houdt remise.',
  },
  'egsec.lucena': {
    en: 'Lucena: building the bridge',
    es: 'Lucena: construir el puente',
    nl: 'Lucena: de brug bouwen',
  },
  'egsec.lucena.rule': {
    en: 'Pawn on the seventh, your king in front of it, their king cut off: rook to the fourth rank, king out, and the rook blocks the last check.',
    es: 'Peón en séptima, tu rey delante, su rey cortado: torre a la cuarta fila, sale el rey y la torre tapa el último jaque.',
    nl: 'Pion op de zevende, je koning ervoor, hun koning afgesneden: toren naar de vierde rij, koning eruit, en de toren blokkeert het laatste schaak.',
  },
  'egd.lucena-b': {
    en: 'Lucena with the b-pawn',
    es: 'Lucena con el peón b',
    nl: 'Lucena met de b-pion',
  },
  'egd.lucena-b.task': {
    en: 'Queen the pawn: build the bridge.',
    es: 'Corona el peón: construye el puente.',
    nl: 'Promoveer de pion: bouw de brug.',
  },
  'egd.lucena-b.hint': {
    en: 'First push the black king one more file away with a check, then rook to the fourth rank.',
    es: 'Primero aleja al rey negro una columna más con un jaque y luego torre a la cuarta fila.',
    nl: 'Duw eerst met een schaak de zwarte koning nog een lijn verder weg, dan toren naar de vierde rij.',
  },
  'egd.lucena-c': {
    en: 'Lucena with the c-pawn',
    es: 'Lucena con el peón c',
    nl: 'Lucena met de c-pion',
  },
  'egd.lucena-c.task': {
    en: 'Queen the pawn.',
    es: 'Corona el peón.',
    nl: 'Promoveer de pion.',
  },
  'egd.lucena-c.hint': {
    en: 'Check the king away (Re1+), then bring the rook to the fourth rank and walk out.',
    es: 'Aleja al rey con un jaque (Te1+), lleva la torre a la cuarta fila y sal con el rey.',
    nl: 'Jaag de koning weg met schaak (Te1+), breng de toren naar de vierde rij en loop eruit.',
  },
  'egsec.philidor': {
    en: 'Philidor: the third-rank defence',
    es: 'Philidor: la defensa de la tercera fila',
    nl: 'Philidor: de derde-rij-verdediging',
  },
  'egsec.philidor.rule': {
    en: 'Defender: keep the rook on your third rank until the pawn steps onto it, then drop to the far end and check from behind.',
    es: 'Defensor: mantén la torre en tu tercera fila hasta que el peón llegue a ella; entonces baja al otro extremo y da jaque desde atrás.',
    nl: 'Verdediger: houd de toren op je derde rij tot de pion erop stapt, ga dan naar de achterkant en geef schaak van achteren.',
  },
  'egd.philidor-d': {
    en: 'Philidor against the d-pawn',
    es: 'Philidor contra el peón d',
    nl: 'Philidor tegen de d-pion',
  },
  'egd.philidor-d.task': {
    en: 'Hold the draw with Black.',
    es: 'Haz tablas con negras.',
    nl: 'Houd remise met zwart.',
  },
  'egd.philidor-d.hint': {
    en: 'Rook stays on the sixth rank. When the pawn goes to d6, rook to the first rank and check from behind.',
    es: 'La torre se queda en la sexta fila. Cuando el peón vaya a d6, torre a la primera fila y jaque desde atrás.',
    nl: 'De toren blijft op de zesde rij. Gaat de pion naar d6, dan toren naar de eerste rij en schaak van achteren.',
  },
  'egd.philidor-e': {
    en: 'Philidor against the e-pawn',
    es: 'Philidor contra el peón e',
    nl: 'Philidor tegen de e-pion',
  },
  'egd.philidor-e.task': {
    en: 'Hold the draw with Black.',
    es: 'Haz tablas con negras.',
    nl: 'Houd remise met zwart.',
  },
  'egd.philidor-e.hint': {
    en: 'Wait on the third rank (the sixth). Once e6 is played, check from behind.',
    es: 'Espera en la tercera fila (la sexta). En cuanto se juegue e6, jaque desde atrás.',
    nl: 'Wacht op de derde rij (de zesde). Zodra e6 gespeeld is, schaak van achteren.',
  },
  'egsec.rook-v-pawn': {
    en: 'Rook against pawn',
    es: 'Torre contra peón',
    nl: 'Toren tegen pion',
  },
  'egsec.rook-v-pawn.rule': {
    en: 'Bring your king in front of the pawn. If their king is still on its third rank, cut it off along your fifth.',
    es: 'Lleva tu rey delante del peón. Si su rey aún está en su tercera fila, córtalo por tu quinta.',
    nl: 'Breng je koning voor de pion. Staat hun koning nog op zijn derde rij, snijd hem dan af langs je vijfde.',
  },
  'egd.rvp-1': {
    en: 'Stop the c-pawn',
    es: 'Detén el peón c',
    nl: 'Stop de c-pion',
  },
  'egd.rvp-1.task': {
    en: 'Win the pawn. About half your moves let it through.',
    es: 'Gana el peón. Aproximadamente la mitad de tus jugadas lo dejan pasar.',
    nl: 'Win de pion. Ongeveer de helft van je zetten laat hem door.',
  },
  'egd.rvp-1.hint': {
    en: 'Your king must help: it covers b1/b2 while the rook takes the promotion square.',
    es: 'Tu rey debe ayudar: cubre b1/b2 mientras la torre controla la casilla de coronación.',
    nl: 'Je koning moet helpen: hij dekt b1/b2 terwijl de toren het promotieveld neemt.',
  },
  'egd.rvp-2': {
    en: 'Rook from behind',
    es: 'Torre desde atrás',
    nl: 'Toren van achteren',
  },
  'egd.rvp-2.task': {
    en: 'Win against the b-pawn.',
    es: 'Gana contra el peón b.',
    nl: 'Win tegen de b-pion.',
  },
  'egd.rvp-2.hint': {
    en: 'Check the king away from its pawn, then attack the pawn.',
    es: 'Aleja al rey de su peón con jaques y luego ataca el peón.',
    nl: 'Jaag de koning met schaak weg van zijn pion, en val dan de pion aan.',
  },
  'egd.rvp-hold': {
    en: 'The pawn holds',
    es: 'El peón aguanta',
    nl: 'De pion houdt stand',
  },
  'egd.rvp-hold.task': {
    en: 'White moves first; their king is far away. Hold the draw with king and pawn.',
    es: 'Mueven primero las blancas; su rey está lejos. Haz tablas con rey y peón.',
    nl: 'Wit zet eerst; hun koning staat ver weg. Houd remise met koning en pion.',
  },
  'egd.rvp-hold.hint': {
    en: 'King and pawn together: shield the pawn with your king and push when you can.',
    es: 'Rey y peón juntos: protege el peón con tu rey y avanza cuando puedas.',
    nl: 'Koning en pion samen: scherm de pion af met je koning en schuif op als het kan.',
  },
  'egsec.rook-technique': {
    en: 'Cutting off the king, checks from the side',
    es: 'Cortar al rey, jaques laterales',
    nl: 'De koning afsnijden, schaak van opzij',
  },
  'egsec.rook-technique.rule': {
    en: 'A king cut off by files from the pawn is the attacker’s main weapon. When Philidor is no longer possible, the defending king goes to the short side so the rook has the long side for checks.',
    es: 'Un rey cortado del peón por columnas es el arma principal del atacante. Cuando Philidor ya no es posible, el rey defensor va al lado corto para que la torre tenga el lado largo para dar jaques.',
    nl: 'Een koning die met lijnen van de pion is afgesneden is het belangrijkste wapen van de aanvaller. Kan Philidor niet meer, dan gaat de verdedigende koning naar de korte kant, zodat de toren de lange kant heeft om schaak te geven.',
  },
  'egd.rt-convert': {
    en: 'King cut off: convert',
    es: 'Rey cortado: convierte',
    nl: 'Koning afgesneden: uitspelen',
  },
  'egd.rt-convert.task': {
    en: 'The black king is cut off. Queen the pawn without letting it back in.',
    es: 'El rey negro está cortado. Corona el peón sin dejarlo volver.',
    nl: 'De zwarte koning is afgesneden. Promoveer de pion zonder hem terug te laten komen.',
  },
  'egd.rt-convert.hint': {
    en: 'Put the rook on the d-file as a wall, then walk the pawn up with your king beside it.',
    es: 'Pon la torre en la columna d como muro y sube el peón con tu rey al lado.',
    nl: 'Zet de toren als muur op de d-lijn, en loop de pion op met je koning ernaast.',
  },
  'egd.rt-side-check': {
    en: 'The only defence: check from the side',
    es: 'La única defensa: jaque lateral',
    nl: 'De enige verdediging: schaak van opzij',
  },
  'egd.rt-side-check.task': {
    en: 'Black to move. Passive defence loses against the f-pawn: one move holds.',
    es: 'Juegan negras. La defensa pasiva pierde contra el peón f: una jugada aguanta.',
    nl: 'Zwart aan zet. Passief verdedigen verliest tegen de f-pion: één zet houdt stand.',
  },
  'egd.rt-side-check.hint': {
    en: 'Check from the side, from far away, before the white king and pawn get organised.',
    es: 'Da jaque lateral, desde lejos, antes de que el rey y el peón blancos se organicen.',
    nl: 'Geef schaak van opzij, van ver weg, voordat de witte koning en pion zich organiseren.',
  },
  'egs.minor-pieces': {
    en: 'Minor pieces and material',
    es: 'Piezas menores y material',
    nl: 'Lichte stukken en materiaal',
  },
  'egs.minor-pieces.lead': {
    en: 'Bishop and knight endings, a piece against a pawn, and how to cash in an extra exchange.',
    es: 'Finales de alfil y caballo, una pieza contra un peón y cómo rentabilizar una calidad de más.',
    nl: 'Loper- en paardeneindspelen, een stuk tegen een pion, en hoe je een extra kwaliteit verzilvert.',
  },
  'egsec.bishop-pawn': {
    en: 'Bishop and pawn: the wrong bishop',
    es: 'Alfil y peón: el alfil equivocado',
    nl: 'Loper en pion: de verkeerde loper',
  },
  'egsec.bishop-pawn.rule': {
    en: 'Bishop and pawn normally win. The exception: a rook pawn whose promotion corner the bishop does not control is a draw once the defending king reaches that corner. As defender, steer for it.',
    es: 'Alfil y peón normalmente ganan. La excepción: un peón de torre cuya esquina de coronación no controla el alfil es tablas en cuanto el rey defensor llega a esa esquina. Como defensor, ve hacia ella.',
    nl: 'Loper en pion winnen normaal. De uitzondering: een randpion waarvan de loper het promotiehoekveld niet beheerst is remise zodra de verdedigende koning die hoek bereikt. Stuur er als verdediger op aan.',
  },
  'egd.bp-wrong': {
    en: 'Reach the corner',
    es: 'Llega a la esquina',
    nl: 'Bereik de hoek',
  },
  'egd.bp-wrong.task': {
    en: 'White has the wrong bishop. Reach h8 and stay there.',
    es: 'Las blancas tienen el alfil equivocado. Llega a h8 y quédate allí.',
    nl: 'Wit heeft de verkeerde loper. Bereik h8 en blijf daar.',
  },
  'egd.bp-wrong.hint': {
    en: 'The bishop runs on light squares, h8 is dark: go for the corner.',
    es: 'El alfil va por casillas claras y h8 es oscura: ve a la esquina.',
    nl: 'De loper loopt over witte velden, h8 is zwart: ga naar de hoek.',
  },
  'egd.bp-right': {
    en: 'The right bishop',
    es: 'El alfil correcto',
    nl: 'De goede loper',
  },
  'egd.bp-right.task': {
    en: 'Your bishop controls h8: win.',
    es: 'Tu alfil controla h8: gana.',
    nl: 'Je loper beheerst h8: win.',
  },
  'egd.bp-right.hint': {
    en: 'Bring the king to support the pawn; the bishop covers h8 from afar.',
    es: 'Trae el rey para apoyar el peón; el alfil cubre h8 desde lejos.',
    nl: 'Breng de koning om de pion te steunen; de loper dekt h8 van ver.',
  },
  'egsec.knight-pawn': {
    en: 'Knight and pawn',
    es: 'Caballo y peón',
    nl: 'Paard en pion',
  },
  'egsec.knight-pawn.rule': {
    en: 'Normally a win. The exception: a rook pawn on the seventh guarded by the knight does not win if their king is in the corner. Keep it on the sixth until your king arrives.',
    es: 'Normalmente gana. La excepción: un peón de torre en séptima protegido por el caballo no gana si su rey está en la esquina. Mantenlo en la sexta hasta que llegue tu rey.',
    nl: 'Normaal een winst. De uitzondering: een randpion op de zevende, gedekt door het paard, wint niet als hun koning in de hoek staat. Houd hem op de zesde tot je koning er is.',
  },
  'egd.np-centre': {
    en: 'Knight and centre pawn',
    es: 'Caballo y peón central',
    nl: 'Paard en centrumpion',
  },
  'egd.np-centre.task': {
    en: 'Queen the pawn with king and knight.',
    es: 'Corona el peón con rey y caballo.',
    nl: 'Promoveer de pion met koning en paard.',
  },
  'egd.np-centre.hint': {
    en: 'King in front, knight guarding the pawn from behind.',
    es: 'Rey delante, caballo protegiendo el peón desde atrás.',
    nl: 'Koning ervoor, paard dekt de pion van achteren.',
  },
  'egd.np-rook-pawn': {
    en: 'Rook pawn on the seventh',
    es: 'Peón de torre en séptima',
    nl: 'Randpion op de zevende',
  },
  'egd.np-rook-pawn.task': {
    en: 'The king is not in the corner yet: win.',
    es: 'El rey aún no está en la esquina: gana.',
    nl: 'De koning staat nog niet in de hoek: win.',
  },
  'egd.np-rook-pawn.hint': {
    en: 'Make sure the queen survives — or keep the king away from a8 first.',
    es: 'Asegúrate de que la dama sobreviva, o mantén primero al rey lejos de a8.',
    nl: 'Zorg dat de dame blijft leven — of houd de koning eerst weg van a8.',
  },
  'egsec.piece-v-pawn': {
    en: 'A piece against a pawn',
    es: 'Una pieza contra un peón',
    nl: 'Een stuk tegen een pion',
  },
  'egsec.piece-v-pawn.rule': {
    en: 'The piece only has to control one square on the pawn’s path. A knight struggles most against a rook pawn.',
    es: 'La pieza solo tiene que controlar una casilla del camino del peón. Al caballo le cuesta más contra un peón de torre.',
    nl: 'Het stuk hoeft maar één veld op het pad van de pion te beheersen. Een paard heeft het het moeilijkst tegen een randpion.',
  },
  'egd.pvp-bishop': {
    en: 'Bishop stops the pawn',
    es: 'El alfil detiene el peón',
    nl: 'De loper stopt de pion',
  },
  'egd.pvp-bishop.task': {
    en: 'Stop the a-pawn. Only one move holds.',
    es: 'Detén el peón a. Solo una jugada aguanta.',
    nl: 'Stop de a-pion. Maar één zet houdt stand.',
  },
  'egd.pvp-bishop.hint': {
    en: 'Take control of a1 along the long diagonal.',
    es: 'Toma el control de a1 por la gran diagonal.',
    nl: 'Neem a1 onder controle via de lange diagonaal.',
  },
  'egd.pvp-knight': {
    en: 'King and knight stop the pawn',
    es: 'Rey y caballo detienen el peón',
    nl: 'Koning en paard stoppen de pion',
  },
  'egd.pvp-knight.task': {
    en: 'Stop the c-pawn. Only one move holds.',
    es: 'Detén el peón c. Solo una jugada aguanta.',
    nl: 'Stop de c-pion. Maar één zet houdt stand.',
  },
  'egd.pvp-knight.hint': {
    en: 'The knight cannot reach c1 in time: the king must.',
    es: 'El caballo no llega a c1 a tiempo: tiene que hacerlo el rey.',
    nl: 'Het paard haalt c1 niet op tijd: de koning moet het doen.',
  },
  'egsec.bishop-endings': {
    en: 'Bishop endings',
    es: 'Finales de alfiles',
    nl: 'Lopereindspelen',
  },
  'egsec.bishop-endings.rule': {
    en: 'Same colour: a draw if the defending king stands in front of the pawn on a square the bishop cannot attack. Opposite colours: blockade on the squares the other bishop cannot touch — one extra pawn is rarely enough.',
    es: 'Mismo color: tablas si el rey defensor está delante del peón en una casilla que el alfil no puede atacar. Colores opuestos: bloquea en las casillas que el otro alfil no puede tocar; un peón de más rara vez basta.',
    nl: 'Gelijke kleur: remise als de verdedigende koning voor de pion staat op een veld dat de loper niet kan aanvallen. Ongelijke kleur: blokkeer op de velden die de andere loper niet kan raken — één pion meer is zelden genoeg.',
  },
  'egd.be-same': {
    en: 'Same-coloured bishops',
    es: 'Alfiles del mismo color',
    nl: 'Gelijkkleurige lopers',
  },
  'egd.be-same.task': {
    en: 'Hold the draw with Black.',
    es: 'Haz tablas con negras.',
    nl: 'Houd remise met zwart.',
  },
  'egd.be-same.hint': {
    en: 'Get your king to d6, a dark square in front of the pawn that the white bishop can never attack.',
    es: 'Lleva tu rey a d6, una casilla oscura delante del peón que el alfil blanco nunca puede atacar.',
    nl: 'Breng je koning naar d6, een zwart veld voor de pion dat de witte loper nooit kan aanvallen.',
  },
  'egd.be-opposite': {
    en: 'Opposite-coloured bishops',
    es: 'Alfiles de distinto color',
    nl: 'Ongelijkkleurige lopers',
  },
  'egd.be-opposite.task': {
    en: 'Hold the draw with Black.',
    es: 'Haz tablas con negras.',
    nl: 'Houd remise met zwart.',
  },
  'egd.be-opposite.hint': {
    en: 'Blockade d5 (a light square) and never let the king through.',
    es: 'Bloquea d5 (una casilla clara) y no dejes pasar nunca al rey.',
    nl: 'Blokkeer d5 (een wit veld) en laat de koning nooit door.',
  },
  'egsec.material': {
    en: 'Winning with extra material',
    es: 'Ganar con material de más',
    nl: 'Winnen met meer materiaal',
  },
  'egsec.material.rule': {
    en: 'Trade into a won ending, keep your pawns protected, and use the extra piece to cut off their king. An extra exchange usually wins once a pawn becomes passed.',
    es: 'Cambia hacia un final ganado, mantén tus peones protegidos y usa la pieza de más para cortar a su rey. Una calidad de más suele ganar en cuanto un peón se convierte en pasado.',
    nl: 'Ruil af naar een gewonnen eindspel, houd je pionnen gedekt en gebruik het extra stuk om hun koning af te snijden. Een extra kwaliteit wint meestal zodra er een vrijpion ontstaat.',
  },
  'egd.mat-rook-bishop': {
    en: 'Rook and pawn against bishop',
    es: 'Torre y peón contra alfil',
    nl: 'Toren en pion tegen loper',
  },
  'egd.mat-rook-bishop.task': {
    en: 'Win: the exchange plus a pawn.',
    es: 'Gana: la calidad más un peón.',
    nl: 'Win: de kwaliteit plus een pion.',
  },
  'egd.mat-rook-bishop.hint': {
    en: 'Use the rook to drive the bishop off the pawn, then push with king support.',
    es: 'Usa la torre para alejar al alfil del peón y luego avanza con el apoyo del rey.',
    nl: 'Gebruik de toren om de loper van de pion te verdrijven, en schuif dan op met steun van de koning.',
  },
  'egd.mat-rook-knight': {
    en: 'Rook and pawn against knight',
    es: 'Torre y peón contra caballo',
    nl: 'Toren en pion tegen paard',
  },
  'egd.mat-rook-knight.task': {
    en: 'Win: keep the knight away from your pawn.',
    es: 'Gana: mantén el caballo lejos de tu peón.',
    nl: 'Win: houd het paard weg van je pion.',
  },
  'egd.mat-rook-knight.hint': {
    en: 'King next to the pawn, rook cutting off the black king.',
    es: 'Rey junto al peón, torre cortando al rey negro.',
    nl: 'Koning naast de pion, toren snijdt de zwarte koning af.',
  },
  'egd.mat-queen-rook': {
    en: 'Queen and pawn against rook',
    es: 'Dama y peón contra torre',
    nl: 'Dame en pion tegen toren',
  },
  'egd.mat-queen-rook.task': {
    en: 'Win: watch out for rook checks and skewers.',
    es: 'Gana: cuidado con los jaques y las enfiladas de la torre.',
    nl: 'Win: pas op voor torenschaakjes en spiesen.',
  },
  'egd.mat-queen-rook.hint': {
    en: 'First safeguard your king and pawn from the rook; then push.',
    es: 'Primero pon a salvo tu rey y tu peón de la torre; luego avanza.',
    nl: 'Breng eerst je koning en pion in veiligheid voor de toren; schuif dan op.',
  },
  'egs.mastery': {
    en: 'Mastery (1500–1800)',
    es: 'Maestría (1500–1800)',
    nl: 'Meesterschap (1500–1800)',
  },
  'egs.mastery.lead': {
    en: 'When the rest is easy: the harder mates and the famous studies.',
    es: 'Cuando lo demás es fácil: los mates más difíciles y los estudios famosos.',
    nl: 'Als de rest makkelijk is: de moeilijkere matten en de beroemde studies.',
  },
  'egsec.two-bishops': {
    en: 'Two bishops mate',
    es: 'Mate con dos alfiles',
    nl: 'Mat met twee lopers',
  },
  'egsec.two-bishops.rule': {
    en: 'The bishops stand side by side and build a wall, the king pushes, mate comes in the corner.',
    es: 'Los alfiles se colocan uno al lado del otro y forman un muro, el rey empuja y el mate llega en la esquina.',
    nl: 'De lopers staan naast elkaar en vormen een muur, de koning duwt, het mat komt in de hoek.',
  },
  'egd.bb-centre': {
    en: 'Two bishops from the centre',
    es: 'Dos alfiles desde el centro',
    nl: 'Twee lopers vanuit het centrum',
  },
  'egd.bb-centre.task': {
    en: 'Mate with the two bishops.',
    es: 'Da mate con los dos alfiles.',
    nl: 'Zet mat met de twee lopers.',
  },
  'egd.bb-centre.hint': {
    en: 'Bishops side by side form a wall; your king takes the opposition to push.',
    es: 'Los alfiles uno al lado del otro forman un muro; tu rey toma la oposición para empujar.',
    nl: 'Lopers naast elkaar vormen een muur; je koning neemt de oppositie om te duwen.',
  },
  'egd.bb-random': {
    en: 'Two bishops from anywhere',
    es: 'Dos alfiles desde cualquier sitio',
    nl: 'Twee lopers vanaf elke plek',
  },
  'egd.bb-random.task': {
    en: 'A new position every time: mate with the two bishops.',
    es: 'Una posición nueva cada vez: da mate con los dos alfiles.',
    nl: 'Elke keer een nieuwe stelling: zet mat met de twee lopers.',
  },
  'egd.bb-random.hint': {
    en: 'Wall, push, corner. Watch out for stalemate in the corner.',
    es: 'Muro, empujar, esquina. Cuidado con el ahogado en la esquina.',
    nl: 'Muur, duwen, hoek. Pas op voor pat in de hoek.',
  },
  'egsec.reti': {
    en: 'Réti’s idea',
    es: 'La idea de Réti',
    nl: 'Het idee van Réti',
  },
  'egsec.reti.rule': {
    en: 'A diagonal king step can chase their pawn and support your own at the same time.',
    es: 'Un paso de rey en diagonal puede perseguir su peón y apoyar el tuyo a la vez.',
    nl: 'Een diagonale koningsstap kan hun pion achtervolgen en tegelijk je eigen pion steunen.',
  },
  'egd.reti-study': {
    en: 'The Réti study',
    es: 'El estudio de Réti',
    nl: 'De studie van Réti',
  },
  'egd.reti-study.task': {
    en: 'White to move draws. It looks impossible — only one move does it.',
    es: 'Juegan blancas y hacen tablas. Parece imposible: solo una jugada lo consigue.',
    nl: 'Wit aan zet houdt remise. Het lijkt onmogelijk — maar één zet doet het.',
  },
  'egd.reti-study.hint': {
    en: 'Walk diagonally: towards the h-pawn and towards your own pawn at once.',
    es: 'Camina en diagonal: hacia el peón h y hacia tu propio peón a la vez.',
    nl: 'Loop diagonaal: naar de h-pion en tegelijk naar je eigen pion.',
  },
  'egg.patterns-1': {
    en: 'Mating patterns · L1',
    es: 'Patrones de mate · N1',
    nl: 'Matpatronen · N1',
  },
  'egg.patterns-1.lead': {
    en: 'See them at a glance. With every enemy king ask: which flight squares are gone, which of my pieces can join, which checks are there?',
    es: 'Reconócelos de un vistazo. Con cada rey enemigo pregúntate: ¿qué casillas de escape han desaparecido, qué piezas mías pueden unirse, qué jaques hay?',
    nl: 'Zie ze in één oogopslag. Vraag bij elke vijandelijke koning: welke vluchtvelden zijn weg, welke van mijn stukken kunnen meedoen, welke schaakjes zijn er?',
  },
  'egt.mateIn1': {
    en: 'Supported-queen mate',
    es: 'Mate de dama apoyada',
    nl: 'Mat met gesteunde dame',
  },
  'egt.mateIn1.about': {
    en: 'The queen lands next to the king, protected by another piece, and takes every flight square.',
    es: 'La dama se coloca junto al rey, protegida por otra pieza, y le quita todas las casillas de escape.',
    nl: 'De dame landt naast de koning, gedekt door een ander stuk, en neemt alle vluchtvelden.',
  },
  'egt.backRankMate': {
    en: 'Back-rank mate',
    es: 'Mate en la última fila',
    nl: 'Achterrijmat',
  },
  'egt.backRankMate.about': {
    en: 'A rook or queen mates on the back rank because the king is shut in by its own pawns.',
    es: 'Una torre o dama da mate en la última fila porque el rey está encerrado por sus propios peones.',
    nl: 'Een toren of dame zet mat op de achterste rij omdat de koning is ingesloten door zijn eigen pionnen.',
  },
  'egt.smotheredMate': {
    en: 'Smothered mate',
    es: 'Mate de la coz',
    nl: 'Stikmat',
  },
  'egt.smotheredMate.about': {
    en: 'A knight mates a king walled in by its own pieces.',
    es: 'Un caballo da mate a un rey rodeado por sus propias piezas.',
    nl: 'Een paard zet een koning mat die door zijn eigen stukken is ingemetseld.',
  },
  'egg.patterns-2': {
    en: 'Mating patterns · L2',
    es: 'Patrones de mate · N2',
    nl: 'Matpatronen · N2',
  },
  'egg.patterns-2.lead': {
    en: 'The named mates from the checklist, and those added in review.',
    es: 'Los mates con nombre de la lista y los añadidos en el repaso.',
    nl: 'De matten met een naam uit de checklist, en die bij de herziening zijn toegevoegd.',
  },
  'egt.arabianMate': {
    en: 'Arabian mate',
    es: 'Mate árabe',
    nl: 'Arabisch mat',
  },
  'egt.arabianMate.about': {
    en: 'A knight and a rook trap the king in a corner: the rook mates next to it, the knight guards the rook and the last square.',
    es: 'Un caballo y una torre atrapan al rey en una esquina: la torre da mate a su lado y el caballo protege la torre y la última casilla.',
    nl: 'Een paard en een toren vangen de koning in een hoek: de toren zet ernaast mat, het paard dekt de toren en het laatste veld.',
  },
  'egt.anastasiaMate': {
    en: 'Anastasia’s mate',
    es: 'Mate de Anastasia',
    nl: 'Anastasia-mat',
  },
  'egt.anastasiaMate.about': {
    en: 'A knight and a rook or queen trap the king between the edge of the board and one of its own pieces.',
    es: 'Un caballo y una torre o dama atrapan al rey entre el borde del tablero y una de sus propias piezas.',
    nl: 'Een paard en een toren of dame vangen de koning tussen de rand van het bord en een van zijn eigen stukken.',
  },
  'egt.epauletteMate': {
    en: 'Epaulette mate',
    es: 'Mate de las charreteras',
    nl: 'Epauletmat',
  },
  'egt.epauletteMate.about': {
    en: 'The two squares beside the checked king are blocked by its own pieces (the “epaulettes”).',
    es: 'Las dos casillas junto al rey en jaque están bloqueadas por sus propias piezas (las «charreteras»).',
    nl: 'De twee velden naast de koning die schaak staat zijn geblokkeerd door zijn eigen stukken (de ‘epauletten’).',
  },
  'egt.bodenMate': {
    en: 'Boden’s mate',
    es: 'Mate de Boden',
    nl: 'Mat van Boden',
  },
  'egt.bodenMate.about': {
    en: 'Two bishops on criss-crossing diagonals mate a king boxed in by its own pieces.',
    es: 'Dos alfiles en diagonales cruzadas dan mate a un rey encerrado por sus propias piezas.',
    nl: 'Twee lopers op kruisende diagonalen zetten een koning mat die door zijn eigen stukken is ingesloten.',
  },
  'egt.cornerMate': {
    en: 'Corner mate',
    es: 'Mate en la esquina',
    nl: 'Hoekmat',
  },
  'egt.cornerMate.about': {
    en: 'A rook or queen confines the king to the corner; a knight gives the mate.',
    es: 'Una torre o dama encierra al rey en la esquina; un caballo da el mate.',
    nl: 'Een toren of dame houdt de koning in de hoek; een paard geeft het mat.',
  },
  'egt.hookMate': {
    en: 'Hook mate',
    es: 'Mate del gancho',
    nl: 'Haakmat',
  },
  'egt.hookMate.about': {
    en: 'Rook, knight and pawn mate together, with one of the king’s own pawns taking its escape.',
    es: 'Torre, caballo y peón dan mate juntos, y uno de los propios peones del rey le quita la escapatoria.',
    nl: 'Toren, paard en pion zetten samen mat, terwijl een van de eigen pionnen van de koning zijn vluchtveld afneemt.',
  },
  'egt.operaMate': {
    en: 'Opera mate',
    es: 'Mate de la ópera',
    nl: 'Operamat',
  },
  'egt.operaMate.about': {
    en: 'A rook checks the king and a bishop defends the rook.',
    es: 'Una torre da jaque al rey y un alfil defiende la torre.',
    nl: 'Een toren geeft de koning schaak en een loper dekt de toren.',
  },
  'egt.dovetailMate': {
    en: 'Dovetail mate',
    es: 'Mate de Cozio',
    nl: 'Mat van Cozio',
  },
  'egt.dovetailMate.about': {
    en: 'The queen mates right next to the king; its only two escape squares are blocked by its own pieces.',
    es: 'La dama da mate justo al lado del rey; sus dos únicas casillas de escape están bloqueadas por sus propias piezas.',
    nl: 'De dame zet mat vlak naast de koning; zijn enige twee vluchtvelden zijn geblokkeerd door zijn eigen stukken.',
  },
  'egt.swallowstailMate': {
    en: 'Swallow’s tail mate',
    es: 'Mate de la cola de golondrina',
    nl: 'Zwaluwstaartmat',
  },
  'egt.swallowstailMate.about': {
    en: 'A V shape: the queen mates from in front of the king, the squares behind it blocked by its own pieces.',
    es: 'Una forma de V: la dama da mate desde delante del rey, con las casillas de detrás bloqueadas por sus propias piezas.',
    nl: 'Een V-vorm: de dame zet mat vanaf de voorkant van de koning, de velden erachter geblokkeerd door zijn eigen stukken.',
  },
  'egt.blindSwineMate': {
    en: 'Blind swine mate',
    es: 'Mate de los cerdos ciegos',
    nl: 'Blinde-zwijnenmat',
  },
  'egt.blindSwineMate.about': {
    en: 'Two rooks mate the king inside a 2×2 corner area, usually from the seventh rank.',
    es: 'Dos torres dan mate al rey dentro de una zona de 2×2 en la esquina, normalmente desde la séptima fila.',
    nl: 'Twee torens zetten de koning mat in een hoekgebied van 2×2, meestal vanaf de zevende rij.',
  },
  'egg.patterns-3': {
    en: 'Mating patterns · L3',
    es: 'Patrones de mate · N3',
    nl: 'Matpatronen · N3',
  },
  'egg.patterns-3.lead': {
    en: 'The extended set, for when the rest is easy.',
    es: 'El conjunto ampliado, para cuando lo demás es fácil.',
    nl: 'De uitgebreide set, voor als de rest makkelijk is.',
  },
  'egt.doubleBishopMate': {
    en: 'Double bishop mate',
    es: 'Mate de los dos alfiles',
    nl: 'Dubbel-lopermat',
  },
  'egt.doubleBishopMate.about': {
    en: 'Two bishops on adjacent diagonals mate a king boxed in by its own pieces.',
    es: 'Dos alfiles en diagonales contiguas dan mate a un rey encerrado por sus propias piezas.',
    nl: 'Twee lopers op naast elkaar liggende diagonalen zetten een koning mat die door zijn eigen stukken is ingesloten.',
  },
  'egt.morphysMate': {
    en: 'Morphy’s mate',
    es: 'Mate de Morphy',
    nl: 'Mat van Morphy',
  },
  'egt.morphysMate.about': {
    en: 'The bishop checks the king while a rook confines it.',
    es: 'El alfil da jaque al rey mientras una torre lo encierra.',
    nl: 'De loper geeft de koning schaak terwijl een toren hem insluit.',
  },
  'egt.pillsburysMate': {
    en: 'Pillsbury’s mate',
    es: 'Mate de Pillsbury',
    nl: 'Mat van Pillsbury',
  },
  'egt.pillsburysMate.about': {
    en: 'The rook gives mate while the bishop helps to confine the king.',
    es: 'La torre da mate mientras el alfil ayuda a encerrar al rey.',
    nl: 'De toren zet mat terwijl de loper helpt de koning in te sluiten.',
  },
  'egt.killBoxMate': {
    en: 'Kill box mate',
    es: 'Mate de la caja',
    nl: 'Kill-box-mat',
  },
  'egt.killBoxMate.about': {
    en: 'A rook next to the king, supported by the queen: together they trap the king in a 3×3 box.',
    es: 'Una torre junto al rey, apoyada por la dama: juntas atrapan al rey en una caja de 3×3.',
    nl: 'Een toren naast de koning, gesteund door de dame: samen vangen ze de koning in een doos van 3×3.',
  },
  'egt.triangleMate': {
    en: 'Triangle mate',
    es: 'Mate del triángulo',
    nl: 'Driehoeksmat',
  },
  'egt.triangleMate.about': {
    en: 'Queen and rook on the same line, one square from the king and one square apart: a triangle with the king.',
    es: 'Dama y torre en la misma línea, a una casilla del rey y a una casilla entre sí: un triángulo con el rey.',
    nl: 'Dame en toren op dezelfde lijn, één veld van de koning en één veld uit elkaar: een driehoek met de koning.',
  },
  'egt.vukovicMate': {
    en: 'Vuković mate',
    es: 'Mate de Vuković',
    nl: 'Mat van Vuković',
  },
  'egt.vukovicMate.about': {
    en: 'A rook and a knight: the rook mates, supported by a third piece, and the knight covers the escape squares.',
    es: 'Una torre y un caballo: la torre da mate, apoyada por una tercera pieza, y el caballo cubre las casillas de escape.',
    nl: 'Een toren en een paard: de toren zet mat, gesteund door een derde stuk, en het paard dekt de vluchtvelden.',
  },
  'egt.balestraMate': {
    en: 'Balestra mate',
    es: 'Mate de la ballesta',
    nl: 'Balestramat',
  },
  'egt.balestraMate.about': {
    en: 'A bishop gives the mate while the queen blocks the remaining escape squares.',
    es: 'Un alfil da el mate mientras la dama bloquea las casillas de escape restantes.',
    nl: 'Een loper geeft het mat terwijl de dame de overige vluchtvelden afsluit.',
  },
  'egg.endgame-tests': {
    en: 'Endgame puzzle tests',
    es: 'Pruebas de ejercicios de finales',
    nl: 'Eindspelpuzzeltoetsen',
  },
  'egg.endgame-tests.lead': {
    en: 'Nobody tells you which rule applies. That is the point.',
    es: 'Nadie te dice qué regla se aplica. De eso se trata.',
    nl: 'Niemand vertelt je welke regel geldt. Dat is precies de bedoeling.',
  },
  'egt.pawnEndgame': {
    en: 'Pawn endings',
    es: 'Finales de peones',
    nl: 'Pionneneindspelen',
  },
  'egt.pawnEndgame.about': {
    en: 'Mixed king-and-pawn positions from real games.',
    es: 'Posiciones variadas de rey y peones de partidas reales.',
    nl: 'Gemengde koning-en-pionstellingen uit echte partijen.',
  },
  'egt.rookEndgame': {
    en: 'Rook endings',
    es: 'Finales de torres',
    nl: 'Toreneindspelen',
  },
  'egt.rookEndgame.about': {
    en: 'Rook endings are the most common endgame by far.',
    es: 'Los finales de torres son, con diferencia, los más frecuentes.',
    nl: 'Toreneindspelen zijn verreweg de vaakst voorkomende eindspelen.',
  },
  'egt.queenEndgame': {
    en: 'Queen endings',
    es: 'Finales de damas',
    nl: 'Dame-eindspelen',
  },
  'egt.queenEndgame.about': {
    en: 'Centralise the queen and look for perpetual check.',
    es: 'Centraliza la dama y busca el jaque perpetuo.',
    nl: 'Centraliseer de dame en zoek eeuwig schaak.',
  },
  'egt.bishopEndgame': {
    en: 'Bishop endings',
    es: 'Finales de alfiles',
    nl: 'Lopereindspelen',
  },
  'egt.bishopEndgame.about': {
    en: 'Mixed bishop positions from real games.',
    es: 'Posiciones variadas de alfiles de partidas reales.',
    nl: 'Gemengde loperstellingen uit echte partijen.',
  },
  'egt.knightEndgame': {
    en: 'Knight endings',
    es: 'Finales de caballos',
    nl: 'Paardeneindspelen',
  },
  'egt.knightEndgame.about': {
    en: 'Mixed knight positions from real games.',
    es: 'Posiciones variadas de caballos de partidas reales.',
    nl: 'Gemengde paardenstellingen uit echte partijen.',
  },
  'egt.zugzwang': {
    en: 'Zugzwang',
    es: 'Zugzwang',
    nl: 'Zugzwang',
  },
  'egt.zugzwang.about': {
    en: 'Spare tempi, triangulation, mutual zugzwang: whoever has to move loses.',
    es: 'Tiempos de reserva, triangulación, zugzwang mutuo: pierde quien tiene que mover.',
    nl: 'Reservetempi, driehoeken, wederzijdse zugzwang: wie moet zetten verliest.',
  },
  'egt.promotion': {
    en: 'Pawn races and promotion',
    es: 'Carreras de peones y coronación',
    nl: 'Pionnenraces en promotie',
  },
  'egt.promotion.about': {
    en: 'Count both sides’ moves; who queens with check?',
    es: 'Cuenta las jugadas de ambos bandos; ¿quién corona con jaque?',
    nl: 'Tel de zetten van beide kanten; wie promoveert met schaak?',
  },
  'egl.video': {
    en: 'Video: {q}',
    es: 'Vídeo: {q}',
    nl: 'Video: {q}',
  },
  'egl.practice': {
    en: 'Lichess Practice: {label}',
    es: 'Lichess Practice: {label}',
    nl: 'Lichess Practice: {label}',
  },
  'egl.l1': {
    en: 'L1 · automatic',
    es: 'N1 · automático',
    nl: 'N1 · automatisch',
  },
  'egl.l2': {
    en: 'L2 · required',
    es: 'N2 · obligatorio',
    nl: 'N2 · verplicht',
  },
  'egl.l3': {
    en: 'L3 · 1500–1800',
    es: 'N3 · 1500–1800',
    nl: 'N3 · 1500–1800',
  },
  'egl.mate': {
    en: '{who}: give mate',
    es: '{who}: da mate',
    nl: '{who}: zet mat',
  },
  'egl.promote': {
    en: '{who}: queen a pawn and keep the win',
    es: '{who}: corona un peón y mantén la victoria',
    nl: '{who}: promoveer een pion en houd de winst vast',
  },
  'egl.win': {
    en: '{who}: win (mate, a safe queen, or only their king left)',
    es: '{who}: gana (mate, una dama a salvo o que solo le quede el rey)',
    nl: '{who}: win (mat, een veilige dame, of alleen hun koning over)',
  },
  'egl.draw': {
    en: '{who}: hold the draw',
    es: '{who}: haz tablas',
    nl: '{who}: houd remise',
  },
  'egl.drawFor': {
    en: '{who}: hold the draw for {n} moves',
    es: '{who}: aguanta las tablas durante {n} jugadas',
    nl: '{who}: houd {n} zetten lang remise',
  },
  'egv.score': {
    en: 'YOUR ENDGAME SCORE',
    es: 'TU PUNTUACIÓN DE FINALES',
    nl: 'JE EINDSPELSCORE',
  },
  'egv.summary': {
    en: '{m} of {total} drills mastered · {p} of {tests} puzzle tests passed',
    es: '{m} de {total} ejercicios dominados · {p} de {tests} pruebas de ejercicios superadas',
    nl: '{m} van {total} oefeningen beheerst · {p} van {tests} puzzeltoetsen gehaald',
  },
  'egv.scoreTitle': {
    en: 'Each drill counts a third per pass in a row, up to three',
    es: 'Cada ejercicio cuenta un tercio por cada acierto seguido, hasta tres',
    nl: 'Elke oefening telt een derde per keer op rij gehaald, tot drie',
  },
  'egv.newTitle': {
    en: 'Drills you have not tried yet',
    es: 'Ejercicios que aún no has probado',
    nl: 'Oefeningen die je nog niet hebt geprobeerd',
  },
  'egv.new': {
    en: 'new',
    es: 'nuevos',
    nl: 'nieuw',
  },
  'egv.learningTitle': {
    en: 'Passed once or twice in a row',
    es: 'Superados una o dos veces seguidas',
    nl: 'Eén of twee keer op rij gehaald',
  },
  'egv.learning': {
    en: 'learning',
    es: 'aprendiendo',
    nl: 'aan het leren',
  },
  'egv.masteredTitle': {
    en: 'Passed three times in a row; they come back for upkeep',
    es: 'Superados tres veces seguidas; vuelven para mantenerlos',
    nl: 'Drie keer op rij gehaald; ze komen terug voor onderhoud',
  },
  'egv.mastered': {
    en: 'mastered',
    es: 'dominados',
    nl: 'beheerst',
  },
  'egv.dueTitle': {
    en: 'Missed last time, or due for upkeep',
    es: 'Fallados la última vez, o toca mantenerlos',
    nl: 'Vorige keer gemist, of toe aan onderhoud',
  },
  'egv.due': {
    en: 'due',
    es: 'pendientes',
    nl: 'te doen',
  },
  'egv.review': {
    en: 'Review',
    es: 'Repaso',
    nl: 'Herhalen',
  },
  'egv.reviewDue': {
    en: 'Review due ({n})',
    es: 'Repasar pendientes ({n})',
    nl: 'Herhalen ({n})',
  },
  'egv.nothingDue': {
    en: 'Nothing due',
    es: 'Nada pendiente',
    nl: 'Niets te doen',
  },
  'egv.continue': {
    en: 'Continue: {title}',
    es: 'Continuar: {title}',
    nl: 'Verder: {title}',
  },
  'egv.allMastered': {
    en: 'Every drill mastered — keep them up with the reviews.',
    es: 'Todos los ejercicios dominados: mantenlos con los repasos.',
    nl: 'Elke oefening beheerst — houd ze bij met de herhalingen.',
  },
  'egv.stillToTrain': {
    en: 'Still to train',
    es: 'Por entrenar',
    nl: 'Nog te trainen',
  },
  'egv.missedN': {
    en: '{n}× missed',
    es: '{n}× fallado',
    nl: '{n}× gemist',
  },
  'egv.puzzlesNeed': {
    en: 'puzzles · {need} of {size} needed',
    es: 'ejercicios · {need} de {size} necesarios',
    nl: 'puzzels · {need} van {size} nodig',
  },
  'egv.patterns': {
    en: '{n}. Patterns and puzzle tests',
    es: '{n}. Patrones y pruebas de ejercicios',
    nl: '{n}. Patronen en puzzeltoetsen',
  },
  'egv.patternsLead': {
    en: 'Puzzles from Lichess by theme. A test is passed when 80% of your last puzzles were right at the first try.',
    es: 'Ejercicios de Lichess por tema. Una prueba se supera cuando el 80% de tus últimos ejercicios salieron bien a la primera.',
    nl: 'Puzzels van Lichess per thema. Een toets is gehaald als 80% van je laatste puzzels in één keer goed was.',
  },
  'egv.difficulty': {
    en: 'Difficulty',
    es: 'Dificultad',
    nl: 'Moeilijkheid',
  },
  'egv.passed': {
    en: '✓ passed',
    es: '✓ superada',
    nl: '✓ gehaald',
  },
  'egv.testTitle': {
    en: 'Take the test: {size} puzzles, {need} right at the first try',
    es: 'Haz la prueba: {size} ejercicios, {need} bien a la primera',
    nl: 'Doe de toets: {size} puzzels, {need} in één keer goed',
  },
  'egv.test': {
    en: 'Test {size}',
    es: 'Prueba {size}',
    nl: 'Toets {size}',
  },
  'egv.fiveTitle': {
    en: 'Five puzzles for practice (they count towards the test too)',
    es: 'Cinco ejercicios para practicar (también cuentan para la prueba)',
    nl: 'Vijf puzzels om te oefenen (ze tellen ook mee voor de toets)',
  },
  'egv.themeLichess': {
    en: 'This theme on Lichess',
    es: 'Este tema en Lichess',
    nl: 'Dit thema op Lichess',
  },
  'egv.howTitle': {
    en: 'How the scores work',
    es: 'Cómo funcionan las puntuaciones',
    nl: 'Hoe de scores werken',
  },
  'egv.how1': {
    en: '<b>Drills</b> are played out against perfect defence: the Lichess tablebase for up to seven pieces, Stockfish in your browser for more (or without a connection). A move that throws the result away is taken back at once and counts as a mistake.',
    es: 'Los <b>ejercicios</b> se juegan contra una defensa perfecta: la base de finales de Lichess hasta siete piezas, Stockfish en tu navegador para más (o sin conexión). Una jugada que tira el resultado se deshace al momento y cuenta como error.',
    nl: '<b>Oefeningen</b> speel je uit tegen perfecte verdediging: de Lichess-tablebase tot zeven stukken, Stockfish in je browser bij meer (of zonder verbinding). Een zet die het resultaat weggooit wordt meteen teruggenomen en telt als fout.',
  },
  'egv.how2': {
    en: '<b>Stars</b>: ★★★ clean — no mistake, no hint, within the time target of the basic mates and close to the shortest mate. ★★ solved without a mistake. ★ solved after a mistake or a wrong win-or-draw call. No stars: not solved. Two stars or more is a pass.',
    es: '<b>Estrellas</b>: ★★★ limpio: sin error, sin pista, dentro del tiempo objetivo de los mates básicos y cerca del mate más corto. ★★ resuelto sin error. ★ resuelto tras un error o una respuesta equivocada a victoria o tablas. Sin estrellas: no resuelto. Dos estrellas o más es un aprobado.',
    nl: '<b>Sterren</b>: ★★★ foutloos — geen fout, geen hint, binnen de tijdslimiet van de basismatten en dicht bij het kortste mat. ★★ opgelost zonder fout. ★ opgelost na een fout of een verkeerd antwoord op winst of remise. Geen sterren: niet opgelost. Twee sterren of meer is gehaald.',
  },
  'egv.how3': {
    en: '<b>Mastery</b>: a pass moves a drill one box up, a miss sends it back to the start. Three passes in a row and it is mastered, as the checklist asks. Then it comes back for upkeep after {days} days. Starting over after a mistake or a hint counts as a miss.',
    es: '<b>Dominio</b>: un aprobado sube el ejercicio una caja, un fallo lo devuelve al principio. Tres aprobados seguidos y está dominado, como pide la lista. Luego vuelve para mantenerlo tras {days} días. Empezar de nuevo tras un error o una pista cuenta como fallo.',
    nl: '<b>Beheersing</b>: gehaald zet een oefening één bakje hoger, gemist stuurt hem terug naar het begin. Drie keer op rij gehaald en hij is beheerst, zoals de checklist vraagt. Daarna komt hij terug voor onderhoud na {days} dagen. Opnieuw beginnen na een fout of hint telt als gemist.',
  },
  'egv.how4': {
    en: '<b>Levels</b>: L1 must be automatic (do these first), L2 is required, L3 is for 1500–1800. <i>Continue</i> takes you through all L1 sections first, then L2, then L3.',
    es: '<b>Niveles</b>: N1 debe ser automático (haz estos primero), N2 es obligatorio, N3 es para 1500–1800. <i>Continuar</i> te lleva primero por todas las secciones N1, luego N2 y luego N3.',
    nl: '<b>Niveaus</b>: N1 moet automatisch gaan (doe deze eerst), N2 is verplicht, N3 is voor 1500–1800. <i>Verder</i> neemt je eerst door alle N1-onderdelen, dan N2, dan N3.',
  },
  'egv.how5': {
    en: '<b>Puzzle tests</b> use Lichess puzzles of one theme (difficulty above). Only the first try counts, and a hint is a miss. Each test looks at your last 20 or 30 puzzles.',
    es: 'Las <b>pruebas de ejercicios</b> usan ejercicios de Lichess de un solo tema (dificultad arriba). Solo cuenta el primer intento, y una pista es un fallo. Cada prueba mira tus últimos 20 o 30 ejercicios.',
    nl: '<b>Puzzeltoetsen</b> gebruiken Lichess-puzzels van één thema (moeilijkheid hierboven). Alleen de eerste poging telt, en een hint is een misser. Elke toets kijkt naar je laatste 20 of 30 puzzels.',
  },
  'egv.pctTitle': {
    en: 'Mastery of this section',
    es: 'Dominio de esta sección',
    nl: 'Beheersing van dit onderdeel',
  },
  'egv.fromCourses': {
    en: 'From your courses',
    es: 'De tus cursos',
    nl: 'Uit je cursussen',
  },
  'egv.positions': {
    en: ' · {n} {n|position|positions}',
    es: ' · {n} {n|posición|posiciones}',
    nl: ' · {n} {n|stelling|stellingen}',
  },
  'egv.nMastered': {
    en: ' · {n} mastered',
    es: ' · {n} {n|dominada|dominadas}',
    nl: ' · {n} beheerst',
  },
  'egv.practiseAgain': {
    en: 'Practise again',
    es: 'Practicar de nuevo',
    nl: 'Opnieuw oefenen',
  },
  'egv.practise': {
    en: 'Practise',
    es: 'Practicar',
    nl: 'Oefenen',
  },
  'egv.hideMethod': {
    en: 'Hide the method',
    es: 'Ocultar el método',
    nl: 'Methode verbergen',
  },
  'egv.method': {
    en: 'The method',
    es: 'El método',
    nl: 'De methode',
  },
  'egv.puzzlesTitle': {
    en: 'Ten Lichess puzzles of this theme',
    es: 'Diez ejercicios de Lichess de este tema',
    nl: 'Tien Lichess-puzzels van dit thema',
  },
  'egv.puzzles': {
    en: 'Puzzles',
    es: 'Ejercicios',
    nl: 'Puzzels',
  },
  'egv.dueUpkeep': {
    en: 'due for upkeep',
    es: 'toca mantener',
    nl: 'toe aan onderhoud',
  },
  'egv.practiseAgainL': {
    en: 'practise again',
    es: 'practicar de nuevo',
    nl: 'opnieuw oefenen',
  },
  'egv.masteredDue': {
    en: 'mastered · {due}',
    es: 'dominado · {due}',
    nl: 'beheerst · {due}',
  },
  'egv.inARow': {
    en: '{n} of 3 in a row',
    es: '{n} de 3 seguidos',
    nl: '{n} van 3 op rij',
  },
  'egv.practiseTitle': {
    en: 'Practise “{title}”',
    es: 'Practicar «{title}»',
    nl: '‘{title}’ oefenen',
  },
  'egv.random': {
    en: ' · random',
    es: ' · aleatoria',
    nl: ' · willekeurig',
  },
  'egv.winOrDraw': {
    en: ' · win or draw?',
    es: ' · ¿victoria o tablas?',
    nl: ' · winst of remise?',
  },
  'egv.best': {
    en: ' · best {time}',
    es: ' · mejor {time}',
    nl: ' · beste {time}',
  },
  'egp.dueNow': {
    en: 'due now',
    es: 'pendiente ahora',
    nl: 'nu te doen',
  },
  'egp.laterToday': {
    en: 'later today',
    es: 'hoy más tarde',
    nl: 'later vandaag',
  },
  'egp.tomorrow': {
    en: 'tomorrow',
    es: 'mañana',
    nl: 'morgen',
  },
  'egp.inDays': {
    en: 'in {n} days',
    es: 'en {n} días',
    nl: 'over {n} dagen',
  },
  'egp.easiest': {
    en: 'Easiest',
    es: 'La más fácil',
    nl: 'Makkelijkst',
  },
  'egp.easier': {
    en: 'Easier',
    es: 'Más fácil',
    nl: 'Makkelijker',
  },
  'egp.normal': {
    en: 'Normal',
    es: 'Normal',
    nl: 'Normaal',
  },
  'egp.harder': {
    en: 'Harder',
    es: 'Más difícil',
    nl: 'Moeilijker',
  },
  'egp.hardest': {
    en: 'Hardest',
    es: 'La más difícil',
    nl: 'Moeilijkst',
  },
  'egp.offline': {
    en: 'Lichess could not be reached. Puzzles need a connection.',
    es: 'No se pudo conectar con Lichess. Los ejercicios necesitan conexión.',
    nl: 'Lichess was niet bereikbaar. Puzzels hebben een verbinding nodig.',
  },
  'egp.slowDown': {
    en: 'Lichess asks to slow down a little. Try again in a minute.',
    es: 'Lichess pide ir un poco más despacio. Inténtalo de nuevo en un minuto.',
    nl: 'Lichess vraagt het wat rustiger aan te doen. Probeer het over een minuut opnieuw.',
  },
  'egp.answered': {
    en: 'Lichess answered {status}.',
    es: 'Lichess respondió {status}.',
    nl: 'Lichess antwoordde {status}.',
  },
  'egp.unreadable': {
    en: 'Lichess sent a puzzle this app cannot read.',
    es: 'Lichess envió un ejercicio que esta app no puede leer.',
    nl: 'Lichess stuurde een puzzel die deze app niet kan lezen.',
  },
  'egp.offlineNew': {
    en: 'Lichess could not be reached. New puzzles need a connection.',
    es: 'No se pudo conectar con Lichess. Los ejercicios nuevos necesitan conexión.',
    nl: 'Lichess was niet bereikbaar. Nieuwe puzzels hebben een verbinding nodig.',
  },
  'egp.slowDown2': {
    en: 'Lichess asks to slow down. Try again in a minute.',
    es: 'Lichess pide ir más despacio. Inténtalo de nuevo en un minuto.',
    nl: 'Lichess vraagt het rustiger aan te doen. Probeer het over een minuut opnieuw.',
  },
  'egr.done': {
    en: '{title}: done',
    es: '{title}: terminado',
    nl: '{title}: klaar',
  },
  'egr.passed': {
    en: 'passed',
    es: 'superados',
    nl: 'gehaald',
  },
  'egr.missed': {
    en: 'missed',
    es: 'fallados',
    nl: 'gemist',
  },
  'egr.back': {
    en: 'Back to endgames',
    es: 'Volver a finales',
    nl: 'Terug naar eindspelen',
  },
  'egr.asking': {
    en: 'Asking the tablebase who wins…',
    es: 'Preguntando a la base de finales quién gana…',
    nl: 'De tablebase vragen wie er wint…',
  },
  'egr.stars': {
    en: '{n} of {of} stars',
    es: '{n} de {of} estrellas',
    nl: '{n} van {of} sterren',
  },
  'egr.checkmate': {
    en: 'Checkmate!',
    es: '¡Jaque mate!',
    nl: 'Schaakmat!',
  },
  'egr.mated': {
    en: 'You were mated.',
    es: 'Te han dado mate.',
    nl: 'Je bent matgezet.',
  },
  'egr.stalemate': {
    en: 'Stalemate',
    es: 'Ahogado',
    nl: 'Pat',
  },
  'egr.insufficient': {
    en: 'Not enough material to mate',
    es: 'Material insuficiente para dar mate',
    nl: 'Niet genoeg materiaal om mat te zetten',
  },
  'egr.threefold': {
    en: 'Threefold repetition',
    es: 'Triple repetición',
    nl: 'Drievoudige herhaling',
  },
  'egr.fifty': {
    en: 'Fifty-move rule',
    es: 'Regla de los cincuenta movimientos',
    nl: 'Vijftigzettenregel',
  },
  'egr.drawHeld': {
    en: '{why}: draw held.',
    es: '{why}: tablas conseguidas.',
    nl: '{why}: remise gehouden.',
  },
  'egr.winGone': {
    en: '{why}: the win is gone.',
    es: '{why}: la victoria se ha esfumado.',
    nl: '{why}: de winst is weg.',
  },
  'egr.promoted': {
    en: 'Promoted, and the position is still won.',
    es: 'Coronado, y la posición sigue ganada.',
    nl: 'Gepromoveerd, en de stelling is nog steeds gewonnen.',
  },
  'egr.onlyKing': {
    en: 'Only their king is left: the rest is a basic mate.',
    es: 'Solo le queda el rey: el resto es un mate básico.',
    nl: 'Alleen hun koning is over: de rest is een basismat.',
  },
  'egr.held': {
    en: 'Held for {n} moves: draw.',
    es: 'Aguantado {n} jugadas: tablas.',
    nl: '{n} zetten volgehouden: remise.',
  },
  'egr.noMate': {
    en: 'No mate after {n} moves — the shortest was {best}.',
    es: 'Sin mate tras {n} jugadas; el más corto era de {best}.',
    nl: 'Geen mat na {n} zetten — het kortste was {best}.',
  },
  'egr.noAnswer': {
    en: 'Neither the tablebase nor the engine answered. Check the connection and restart.',
    es: 'Ni la base de finales ni el motor respondieron. Comprueba la conexión y vuelve a empezar.',
    nl: 'De tablebase en de engine gaven allebei geen antwoord. Controleer de verbinding en begin opnieuw.',
  },
  'egr.throwsWin': {
    en: '{move}? throws away the win: it is a draw now.',
    es: '{move}? tira la victoria: ahora son tablas.',
    nl: '{move}? gooit de winst weg: het is nu remise.',
  },
  'egr.loses': {
    en: '{move}? loses.',
    es: '{move}? pierde.',
    nl: '{move}? verliest.',
  },
  'egr.wasMove': {
    en: ' {move} was the move.',
    es: ' La jugada era {move}.',
    nl: ' {move} was de zet.',
  },
  'egr.tryAgain': {
    en: ' Try again.',
    es: ' Inténtalo de nuevo.',
    nl: ' Probeer het opnieuw.',
  },
  'egr.arrowBest': {
    en: 'The arrow shows the best move from here.',
    es: 'La flecha muestra la mejor jugada desde aquí.',
    nl: 'De pijl toont de beste zet vanaf hier.',
  },
  'egr.gaveUp': {
    en: 'Given up.',
    es: 'Abandonado.',
    nl: 'Opgegeven.',
  },
  'egr.settingUp': {
    en: 'Setting up…',
    es: 'Preparando…',
    nl: 'Klaarzetten…',
  },
  'egr.thinking': {
    en: '{side} is thinking…',
    es: '{side} están pensando…',
    nl: '{side} denkt na…',
  },
  'egr.checking': {
    en: 'Checking…',
    es: 'Comprobando…',
    nl: 'Controleren…',
  },
  'egr.yourMove': {
    en: 'Your move ({side})',
    es: 'Te toca ({side})',
    nl: 'Jij bent aan zet ({side})',
  },
  'egr.answerBelow': {
    en: 'Win or draw? Answer below the board.',
    es: '¿Victoria o tablas? Responde bajo el tablero.',
    nl: 'Winst of remise? Antwoord onder het bord.',
  },
  'egr.solved': {
    en: 'Solved ✓',
    es: 'Resuelto ✓',
    nl: 'Opgelost ✓',
  },
  'egr.notSolved': {
    en: 'Not solved',
    es: 'No resuelto',
    nl: 'Niet opgelost',
  },
  'egr.ofMoves': {
    en: ' · {n} of {hold} moves',
    es: ' · {n} de {hold} jugadas',
    nl: ' · {n} van {hold} zetten',
  },
  'egr.again': {
    en: 'again',
    es: 'otra vez',
    nl: 'opnieuw',
  },
  'egr.bestPlay': {
    en: 'With best play from both sides: win or draw?',
    es: 'Con el mejor juego de ambos bandos: ¿victoria o tablas?',
    nl: 'Met het beste spel van beide kanten: winst of remise?',
  },
  'egr.wins': {
    en: '{side} wins',
    es: 'Ganan {side}',
    nl: '{side} wint',
  },
  'egr.draw': {
    en: 'Draw',
    es: 'Tablas',
    nl: 'Remise',
  },
  'egr.right': {
    en: 'Right. ',
    es: 'Correcto. ',
    nl: 'Goed. ',
  },
  'egr.notQuite': {
    en: 'Not quite. ',
    es: 'No exactamente. ',
    nl: 'Niet helemaal. ',
  },
  'egr.isWin': {
    en: 'It is a win.',
    es: 'Es victoria.',
    nl: 'Het is winst.',
  },
  'egr.isDraw': {
    en: 'It is a draw.',
    es: 'Son tablas.',
    nl: 'Het is remise.',
  },
  'egr.playIt': {
    en: 'Now play it',
    es: 'Ahora juégalo',
    nl: 'Speel het nu',
  },
  'egr.time': {
    en: 'Time',
    es: 'Tiempo',
    nl: 'Tijd',
  },
  'egr.yourMoves': {
    en: 'Your moves',
    es: 'Tus jugadas',
    nl: 'Jouw zetten',
  },
  'egr.moves': {
    en: '{n} {n|move|moves}',
    es: '{n} {n|jugada|jugadas}',
    nl: '{n} {n|zet|zetten}',
  },
  'egr.mateIn': {
    en: ' · mate in {n} possible',
    es: ' · mate en {n} posible',
    nl: ' · mat in {n} mogelijk',
  },
  'egr.of': {
    en: ' of {n}',
    es: ' de {n}',
    nl: ' van {n}',
  },
  'egr.mistakes': {
    en: '{n} {n|mistake|mistakes}',
    es: '{n} {n|error|errores}',
    nl: '{n} {n|fout|fouten}',
  },
  'egr.target': {
    en: ' (target {time})',
    es: ' (objetivo {time})',
    nl: ' (doel {time})',
  },
  'egr.nMoves': {
    en: ' · {n} moves',
    es: ' · {n} jugadas',
    nl: ' · {n} zetten',
  },
  'egr.shortest': {
    en: ' (shortest {n})',
    es: ' (más corto {n})',
    nl: ' (kortste {n})',
  },
  'egr.takenBack': {
    en: ' · {n} taken back',
    es: ' · {n} {n|deshecha|deshechas}',
    nl: ' · {n} teruggenomen',
  },
  'egr.hints': {
    en: ' · {n} {n|hint|hints}',
    es: ' · {n} {n|pista|pistas}',
    nl: ' · {n} {n|hint|hints}',
  },
  'egr.wrongCall': {
    en: ' · wrong call',
    es: ' · respuesta equivocada',
    nl: ' · verkeerd antwoord',
  },
  'egr.next': {
    en: 'Next',
    es: 'Siguiente',
    nl: 'Volgende',
  },
  'egr.retry': {
    en: 'Try again',
    es: 'Intentar de nuevo',
    nl: 'Opnieuw proberen',
  },
  'egr.hintTitle': {
    en: 'Hint (H): the idea and an arrow — at most two stars',
    es: 'Pista (H): la idea y una flecha; como mucho dos estrellas',
    nl: 'Hint (H): het idee en een pijl — hoogstens twee sterren',
  },
  'egr.hint': {
    en: 'Hint',
    es: 'Pista',
    nl: 'Hint',
  },
  'egr.restartTitle': {
    en: 'Start this drill again',
    es: 'Empezar este ejercicio de nuevo',
    nl: 'Deze oefening opnieuw beginnen',
  },
  'egr.restart': {
    en: 'Restart',
    es: 'Reiniciar',
    nl: 'Opnieuw',
  },
  'egr.giveUp': {
    en: 'Give up',
    es: 'Rendirse',
    nl: 'Opgeven',
  },
  'egr.stop': {
    en: 'Stop',
    es: 'Parar',
    nl: 'Stoppen',
  },
  'egr.editorTitle': {
    en: 'Lichess board editor: Continue from here → Play with the machine',
    es: 'Editor de tablero de Lichess: Continuar desde aquí → Jugar contra la máquina',
    nl: 'Lichess-bordeditor: Vanaf hier verder → Tegen de computer spelen',
  },
  'egr.playLichess': {
    en: 'Play it on Lichess',
    es: 'Jugarlo en Lichess',
    nl: 'Speel het op Lichess',
  },
  'egr.tbTitle': {
    en: 'Perfect play from the Lichess tablebase (up to 7 pieces)',
    es: 'Juego perfecto de la base de finales de Lichess (hasta 7 piezas)',
    nl: 'Perfect spel van de Lichess-tablebase (tot 7 stukken)',
  },
  'egr.sfTitle': {
    en: 'Stockfish in your browser: more than 7 pieces, or the tablebase could not be reached',
    es: 'Stockfish en tu navegador: más de 7 piezas, o no se pudo conectar con la base de finales',
    nl: 'Stockfish in je browser: meer dan 7 stukken, of de tablebase was niet bereikbaar',
  },
  'egr.byTb': {
    en: 'Judged by the tablebase',
    es: 'Juzgado por la base de finales',
    nl: 'Beoordeeld door de tablebase',
  },
  'egr.bySf': {
    en: 'Judged by Stockfish',
    es: 'Juzgado por Stockfish',
    nl: 'Beoordeeld door Stockfish',
  },
  'egr.star3': {
    en: 'Clean: no mistake, no hint, quick enough. It moves up a box.',
    es: 'Limpio: sin error, sin pista, lo bastante rápido. Sube una caja.',
    nl: 'Foutloos: geen fout, geen hint, snel genoeg. Hij gaat een bakje hoger.',
  },
  'egr.star2': {
    en: 'Solved without a mistake (a hint, or slower than the target). It moves up a box.',
    es: 'Resuelto sin error (con una pista, o más lento que el objetivo). Sube una caja.',
    nl: 'Opgelost zonder fout (met een hint, of langzamer dan het doel). Hij gaat een bakje hoger.',
  },
  'egr.star1': {
    en: 'Solved, but after a mistake or a wrong call. It goes back to the start and comes again.',
    es: 'Resuelto, pero tras un error o una respuesta equivocada. Vuelve al principio y saldrá otra vez.',
    nl: 'Opgelost, maar na een fout of een verkeerd antwoord. Hij gaat terug naar het begin en komt opnieuw.',
  },
  'egr.star0': {
    en: 'Not solved. It goes back to the start and comes again.',
    es: 'No resuelto. Vuelve al principio y saldrá otra vez.',
    nl: 'Niet opgelost. Hij gaat terug naar het begin en komt opnieuw.',
  },
  'epz.firstTry': {
    en: 'first try',
    es: 'a la primera',
    nl: 'in één keer',
  },
  'epz.passed': {
    en: 'Test passed: {s} of your last {size} at the first try ({need} needed).',
    es: 'Prueba superada: {s} de tus últimos {size} a la primera ({need} necesarios).',
    nl: 'Toets gehaald: {s} van je laatste {size} in één keer goed ({need} nodig).',
  },
  'epz.soFar': {
    en: '{s} of {p} so far. The test counts your last {size} puzzles; {need} must be right at the first try.',
    es: '{s} de {p} hasta ahora. La prueba cuenta tus últimos {size} ejercicios; {need} deben salir bien a la primera.',
    nl: '{s} van {p} tot nu toe. De toets telt je laatste {size} puzzels; {need} moeten in één keer goed zijn.',
  },
  'epz.keepGoing': {
    en: '{s} of your last {size} at the first try — {need} needed. Keep going: only the last {size} count.',
    es: '{s} de tus últimos {size} a la primera; se necesitan {need}. Sigue: solo cuentan los últimos {size}.',
    nl: '{s} van je laatste {size} in één keer goed — {need} nodig. Ga door: alleen de laatste {size} tellen.',
  },
  'epz.fetching': {
    en: 'Fetching a puzzle…',
    es: 'Buscando un ejercicio…',
    nl: 'Een puzzel ophalen…',
  },
  'epz.notIt': {
    en: '{move} is not it. The move was {right}.',
    es: '{move} no es. La jugada era {right}.',
    nl: '{move} is het niet. De zet was {right}.',
  },
  'epz.hintNote': {
    en: 'Hint: this piece moves. (A hint counts as not solved at the first try.)',
    es: 'Pista: esta pieza se mueve. (Una pista cuenta como no resuelto a la primera.)',
    nl: 'Hint: dit stuk moet zetten. (Een hint telt als niet in één keer opgelost.)',
  },
  'epz.arrow': {
    en: 'The arrow shows the move. Play it to go on.',
    es: 'La flecha muestra la jugada. Juégala para seguir.',
    nl: 'De pijl toont de zet. Speel hem om verder te gaan.',
  },
  'epz.test': {
    en: 'Puzzle test · {level}',
    es: 'Prueba de ejercicios · {level}',
    nl: 'Puzzeltoets · {level}',
  },
  'epz.solvedFirst': {
    en: 'Solved at the first try.',
    es: 'Resuelto a la primera.',
    nl: 'In één keer opgelost.',
  },
  'epz.notSolvedFirst': {
    en: 'Not solved at the first try. It counts as a miss.',
    es: 'No resuelto a la primera. Cuenta como fallo.',
    nl: 'Niet in één keer opgelost. Het telt als misser.',
  },
  'epz.nextPuzzle': {
    en: 'Next puzzle',
    es: 'Siguiente ejercicio',
    nl: 'Volgende puzzel',
  },
} satisfies Record<string, Entry>;
