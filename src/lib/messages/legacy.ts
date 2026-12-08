import type { Entry } from './entry';

/** Importing from Repertoire 1, the old app. */
export const legacy = {
  'li.imported': {
    en: 'Imported {reps} {reps|repertoire|repertoires} with {cards} SRS cards from Repertoire 1.',
    es: 'Importados {reps} {reps|repertorio|repertorios} con {cards} tarjetas SRS de Repertoire 1.',
    nl: '{reps} {reps|repertoire|repertoires} met {cards} SRS-kaarten uit Repertoire 1 geïmporteerd.',
  },
  'li.title': {
    en: 'Move your Repertoire 1 studies?',
    es: '¿Traer tus estudios de Repertoire 1?',
    nl: 'Je studies uit Repertoire 1 overzetten?',
  },
  'li.foundBrowser': {
    en: 'We found your old Repertoire data in this browser. You can bring the missing repertoires and their complete SRS schedules into Repertoire 2.',
    es: 'Encontramos tus datos antiguos de Repertoire en este navegador. Puedes traer a Repertoire 2 los repertorios que faltan con toda su programación SRS.',
    nl: 'We hebben je oude Repertoire-gegevens in deze browser gevonden. Je kunt de ontbrekende repertoires met hun volledige SRS-planning naar Repertoire 2 halen.',
  },
  'li.foundBackup': {
    en: 'We found your old Repertoire data in this backup file. You can bring the missing repertoires and their complete SRS schedules into Repertoire 2.',
    es: 'Encontramos tus datos antiguos de Repertoire en este archivo de copia. Puedes traer a Repertoire 2 los repertorios que faltan con toda su programación SRS.',
    nl: 'We hebben je oude Repertoire-gegevens in dit back-upbestand gevonden. Je kunt de ontbrekende repertoires met hun volledige SRS-planning naar Repertoire 2 halen.',
  },
  'li.overview': {
    en: 'Old app overview',
    es: 'Resumen de la app antigua',
    nl: 'Overzicht van de oude app',
  },
  'li.repertoires': {
    en: 'Repertoires',
    es: 'Repertorios',
    nl: 'Repertoires',
  },
  'li.srsMoves': {
    en: 'SRS moves',
    es: 'Jugadas SRS',
    nl: 'SRS-zetten',
  },
  'li.reviewedBefore': {
    en: 'Reviewed before',
    es: 'Ya repasadas',
    nl: 'Eerder herhaald',
  },
  'li.list': {
    en: 'Repertoires from Repertoire 1',
    es: 'Repertorios de Repertoire 1',
    nl: 'Repertoires uit Repertoire 1',
  },
  'li.srsPaused': {
    en: ' · SRS paused',
    es: ' · SRS en pausa',
    nl: ' · SRS gepauzeerd',
  },
  'li.reviewed': {
    en: '{seen}/{n} moves reviewed',
    es: '{seen}/{n} jugadas repasadas',
    nl: '{seen}/{n} zetten herhaald',
  },
  'li.already': {
    en: 'Already here',
    es: 'Ya está aquí',
    nl: 'Staat er al',
  },
  'li.import': {
    en: 'Import',
    es: 'Importar',
    nl: 'Importeren',
  },
  'li.existing': {
    en: 'The {n} {n|repertoire|repertoires} already in Repertoire 2 will <b>not</b> be overwritten. Their current training progress takes priority. Repertoires with a different ID but the same name are added separately.',
    es: '{n|El repertorio|Los {n} repertorios} que ya {n|está|están} en Repertoire 2 <b>no</b> se sobrescriben. Su progreso de entrenamiento actual tiene prioridad. Los repertorios con otro ID pero el mismo nombre se añaden por separado.',
    nl: '{n|Het repertoire|De {n} repertoires} die al in Repertoire 2 {n|staat|staan} worden <b>niet</b> overschreven. Hun huidige trainingsvoortgang gaat voor. Repertoires met een ander ID maar dezelfde naam worden apart toegevoegd.',
  },
  'li.history': {
    en: 'Also import game history and mistake cards',
    es: 'Importar también el historial de partidas y las tarjetas de errores',
    nl: 'Ook partijgeschiedenis en foutkaarten importeren',
  },
  'li.historyCount': {
    en: '{games} games and {cards} mistake cards in Repertoire 1',
    es: '{games} partidas y {cards} tarjetas de errores en Repertoire 1',
    nl: '{games} partijen en {cards} foutkaarten in Repertoire 1',
  },
  'li.safe': {
    en: '<b>Safe and additive:</b> Repertoire 1 stays untouched. Existing Repertoire 2 work is kept. SRS review dates, intervals, In play/Study status and Pause training settings are preserved. If Drive sync is enabled, new items will sync to the separate Repertoire 2 folder.',
    es: '<b>Seguro y solo añade:</b> Repertoire 1 no se toca. Se conserva lo que ya tienes en Repertoire 2. Se mantienen las fechas de repaso SRS, los intervalos, el estado En juego/Estudio y la pausa del entrenamiento. Si la sincronización con Drive está activa, lo nuevo se sincroniza en la carpeta aparte de Repertoire 2.',
    nl: '<b>Veilig en alleen aanvullend:</b> Repertoire 1 blijft onaangeroerd. Bestaand werk in Repertoire 2 blijft bewaard. SRS-herhaaldata, intervallen, de status In gebruik/Studie en gepauzeerde training blijven behouden. Als Drive-synchronisatie aan staat, wordt het nieuwe gesynchroniseerd naar de aparte map van Repertoire 2.',
  },
  'li.notNow': {
    en: 'Not now',
    es: 'Ahora no',
    nl: 'Niet nu',
  },
  'li.importing': {
    en: 'Importing…',
    es: 'Importando…',
    nl: 'Importeren…',
  },
  'li.importMissing': {
    en: 'Import missing data',
    es: 'Importar los datos que faltan',
    nl: 'Ontbrekende gegevens importeren',
  },
  'li.upToDate': {
    en: 'Already up to date',
    es: 'Ya está al día',
    nl: 'Al bijgewerkt',
  },
  'li.noData': {
    en: 'No Repertoire 1 data found in this browser. If you used another device, export a backup JSON there and select it below.',
    es: 'No se encontraron datos de Repertoire 1 en este navegador. Si usaste otro dispositivo, exporta allí una copia JSON y selecciónala abajo.',
    nl: 'Geen gegevens van Repertoire 1 gevonden in deze browser. Gebruikte je een ander apparaat, exporteer daar dan een back-up-JSON en kies die hieronder.',
  },
  'li.readFail': {
    en: 'Could not read the old app data. You can select a backup file instead.',
    es: 'No se pudieron leer los datos de la app antigua. Puedes seleccionar un archivo de copia en su lugar.',
    nl: 'De gegevens van de oude app konden niet worden gelezen. Je kunt in plaats daarvan een back-upbestand kiezen.',
  },
  'li.notCompatible': {
    en: 'This is not a compatible Repertoire backup.',
    es: 'Esta no es una copia de Repertoire compatible.',
    nl: 'Dit is geen geschikte Repertoire-back-up.',
  },
  'li.settingsTitle': {
    en: 'Import from Repertoire 1',
    es: 'Importar de Repertoire 1',
    nl: 'Importeren uit Repertoire 1',
  },
  'li.settingsHelp': {
    en: 'Bring your old opening repertoires, SRS schedules and training settings into Repertoire 2. This adds missing items; it does not replace existing repertoires or modify the old app.',
    es: 'Trae a Repertoire 2 tus repertorios de aperturas antiguos, la programación SRS y los ajustes de entrenamiento. Esto añade lo que falta; no reemplaza los repertorios existentes ni modifica la app antigua.',
    nl: 'Haal je oude openingsrepertoires, SRS-planning en trainingsinstellingen naar Repertoire 2. Dit voegt toe wat ontbreekt; het vervangt geen bestaande repertoires en verandert niets aan de oude app.',
  },
  'li.checking': {
    en: 'Checking…',
    es: 'Comprobando…',
    nl: 'Controleren…',
  },
  'li.find': {
    en: 'Find old app in this browser',
    es: 'Buscar la app antigua en este navegador',
    nl: 'Oude app zoeken in deze browser',
  },
  'li.chooseBackup': {
    en: 'Or choose an old backup JSON',
    es: 'O elige una copia JSON antigua',
    nl: 'Of kies een oude back-up-JSON',
  },
  'li.backupNote': {
    en: 'A backup JSON contains repertoire and SRS data; game history lives in a separate file. To include old games, use the same-browser import when available.',
    es: 'Una copia JSON contiene los datos de repertorio y SRS; el historial de partidas está en otro archivo. Para incluir las partidas antiguas, usa la importación desde el mismo navegador si está disponible.',
    nl: 'Een back-up-JSON bevat repertoire- en SRS-gegevens; de partijgeschiedenis staat in een apart bestand. Gebruik de import uit dezelfde browser als die beschikbaar is om oude partijen mee te nemen.',
  },
  'li.unrecognized': {
    en: 'Old app data was not recognized.',
    es: 'No se reconocieron los datos de la app antigua.',
    nl: 'De gegevens van de oude app werden niet herkend.',
  },
  'li.saveFailed': {
    en: 'Saving the imported repertoires failed. Check browser storage.',
    es: 'No se pudieron guardar los repertorios importados. Revisa el almacenamiento del navegador.',
    nl: 'Het bewaren van de geïmporteerde repertoires is mislukt. Controleer de opslag van de browser.',
  },
} satisfies Record<string, Entry>;
