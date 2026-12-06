// Polish (Polski) chat messages. Placeholders look like {name}.
// To add a language, copy this file, translate the values and register it in ./index.js.
export default {
  // announcements
  nowPlaying: '▶ Teraz gram: {track} ({length}) — zamówione przez {user}',
  playFailed: 'Nie można odtworzyć {title} — {reason}',
  youtubeBlocked: 'YouTube odmawia żądań z tego serwera (często blokuje IP centrów danych). Kolejka jest zachowana. Jak to naprawić: [url]{url}[/url] — następnie {prefix}resume.',
  playbackHalted: 'Odtwarzanie zatrzymane, ponieważ utwory ciągle zawodzą: {reason}. Kolejka jest zachowana — użyj {prefix}resume, aby spróbować ponownie.',
  live: 'na żywo',

  // generic
  unknownCommand: 'Nieznane polecenie. Wpisz {prefix}help',
  notAllowed: 'Nie masz uprawnień do korzystania z tego bota.',
  adminOnly: 'Tylko administratorzy mogą to zrobić.',
  notYours: 'Możesz tylko pominąć lub usunąć utwory, które zamówiłeś.',
  roles: { admin: 'admin', listener: 'słuchacz', none: 'brak dostępu' },
  panelCode: 'Twój kod panelu web Mendila: [b]{code}[/b]. Działa przez 5 minut. Jeśli o niego nie prosiłeś, zignoruj tę wiadomość.',
  shuttingDown: 'Bot jest wyłączany',
  nothingPlaying: 'Teraz nic nie odtwarzam.',
  pickRange: 'Podaj liczbę między 1 a {max}.',
  busy: 'W tej chwili obsługuję wiele żądań — spróbuj za chwilę.',
  panelUser: 'panel web',
  slowDown: 'Zwolnij trochę: spróbuj ponownie za kilka sekund.',
  blockedUrl: 'Ten adres znajduje się w sieci prywatnej, więc go nie otworzę.',

  // play / queue
  usagePlay: 'Użycie: {prefix}play <link z YouTube lub Spotify, lub wyrażenia wyszukiwania>',
  queueFull: 'Kolejka jest pełna (max {max} utworów).',
  notFound: 'Nie znaleziono: {reason}',
  spotifyRefused: 'Spotify nie przesłał nic dla tego linku. Albo link jest błędny, albo Spotify nie pokaże go temu serwerowi: Spotify nie jest dostępny we wszystkich krajach i blokuje niektóre sieci. Linki z YouTube i wyszukiwania nie zależą od Spotify.',
  tooLong: 'Ten utwór jest za długi (max {max}).',
  noResults: 'Nic nie znaleziono.',
  playlistAdded: 'Dodano {count} utworów do kolejki.',
  playlistAddedFrom: 'Dodano {count} utworów z {name} do kolejki.',
  tooLongSkipped: ' (pominięto {count}, które były za długie)',
  playingNow: 'Odtwarzam: {track} ({length})',
  queued: 'W kolejce (#{position}): {track} ({length})',

  // search
  usageSearch: 'Użycie: {prefix}search <wyrażenia wyszukiwania>',
  searchFailed: 'Wyszukiwanie nie powiodło się: {reason}',
  searchResults: 'Wyniki — wybierz jeden przez {prefix}pick <numer>:',
  searchFirst: 'Najpierw wyszukaj przez {prefix}search.',

  // playback control
  skipped: 'Pominięto: {title}',
  stopped: 'Zatrzymano i wyczyszczono kolejke.',
  alreadyPaused: 'Już wstrzymane.',
  paused: 'Wstrzymano. Użyj {prefix}resume, aby kontynuować.',
  notPaused: 'Nic nie jest wstrzymane.',
  resumed: 'Wznowiono.',
  nowPlayingDetail: 'Odtwarzam: {track} — {elapsed} / {length}{state} — zamówione przez {user}',
  pausedTag: ' [wstrzymano]',

  // queue management
  queueEmpty: 'Kolejka jest pusta.',
  queueMore: '… i {count} więcej',
  queueTotal: 'W kolejce: {count}, ~{duration} łącznie — pętla: {loop}',
  removed: 'Usunięto: {title}',
  cleared: 'Wyczyszczono kolejkę ({count} usuniętych).',
  shuffled: 'Kolejka wymieszana.',
  invalidLoop: 'Niepoprawny tryb. Opcje: {modes}',
  loopSet: 'Pętla: {mode}',
  loopModes: { off: 'wyłączony', one: 'utwór', all: 'kolejka' },

  // channel self-check (posted once per channel)
  hintCodec: 'Uwaga: ten kanał używa {codec} (jakość {quality}), co sprawia, że muzyka brzmi słabo. Administrator może przełączyć go na Opus Music, jakość 10 (Edycja kanału → Audio).',
  hintQuality: 'Uwaga: jakość audio tego kanału to {quality}. Dla muzyki administrator może podnieść ją do 10 (Edycja kanału → Audio).',
  hintTalkPower: 'Uwaga: nikt nie może mnie usłyszeć w tym kanale. Potrzebuje talk power {needed}, a mam {have}. Administrator może mi przyznać więcej talk power lub uczynić mnie talkerem.',

  // whoami
  whoami: '{name}: twój unikalny ID to [b]{uid}[/b], grupy serwera: {groups}, rola: {role}. Właściciel bota może wpisać je w ADMIN_UIDS / ADMIN_GROUPS lub ALLOWED_UIDS / ALLOWED_GROUPS.',

  // volume / channel
  volume: 'Głośność: {volume}%',
  volumeRange: 'Podaj wartość między 0 a 100.',
  joined: 'Jestem tutaj!',
  joinFailed: 'Nie mogłem dołączyć do twojego kanału: {reason}',
  clientNotFound: 'nie mogłem cię znaleźć',

  // seek / move / per-user limit
  usageSeek: 'Użycie: {prefix}seek <1:30 | 90 | +30 | -10>',
  seeked: 'Przeskoczono do {time} z {length}.',
  seekLive: 'Strumieni na żywo i radia nie można przeskakiwać.',
  usageMove: 'Użycie: {prefix}move <od> <do>, liczby między 1 a {max} z {prefix}queue.',
  moveNothing: 'W kolejce jest tylko jeden utwór.',
  moved: 'Przeniesiono {title} na pozycję {position}.',
  userLimit: 'Masz już {max} piosenek oczekujących w kolejce. Zamów więcej gdy jedna się odtworzy.',
  userLimitSkipped: ' ({count} pominiętych: maksymalnie {max} piosenek na osobę)',

  // radio
  radioOn: '📻 Radio: {station}',
  radioNow: '📻 {station}: {title}',
  radioStatus: '📻 Radio działa: {station}. Odtwarza się zawsze, gdy kolejka jest pusta.',
  radioIsOff: 'Radio jest wyłączone.',
  radioStations: 'Stacje: {stations}. {prefix}radio <nazwa lub link> przełącza, {prefix}radio off wyłącza.',
  radioNoStations: 'Nie skonfigurowano żadnych stacji (RADIO_STATIONS). {prefix}radio <link> odtwarza stację przez jej adres strumienia.',
  radioUnknown: 'Nie ma stacji o nazwie "{name}". Stacje: {stations}',
  radioSet: '📻 Radio włączone: {station}. Odtwarza się zawsze, gdy kolejka jest pusta.',
  radioSetLater: '📻 Radio ustawione na {station}. Zacznie działać, gdy kolejka będzie pusta.',
  radioTurnedOff: 'Radio wyłączone.',
  radioSkip: 'Tylko radio gra. {prefix}radio off wyłącza je.',
  radioOffWords: [],

  // help
  commandsTitle: 'Polecenia:',
  help: {
    play: 'Odtwarzaj lub dodaj na koniec kolejki (link z YouTube lub Spotify, lista odtwarzania, album lub wyszukiwanie)',
    playnext: 'Dodaj na początek kolejki',
    search: 'Szukaj na YouTube i wyświetlaj 5 wyników',
    pick: 'Dodaj wynik z {prefix}search do kolejki',
    skip: 'Pomiń bieżący utwór',
    stop: 'Zatrzymaj i wyczyść kolejkę',
    pause: 'Wstrzymaj',
    resume: 'Wznów (także ponawia po zatrzymaniu odtwarzania na błędach)',
    np: 'Pokaż bieżący utwór',
    queue: 'Pokaż kolejkę',
    remove: 'Usuń utwór z kolejki',
    clear: 'Wyczyść kolejkę (bieżący utwór nadal gra)',
    shuffle: 'Wymieszaj kolejkę',
    loop: 'Tryb pętli: wyłączony / utwór / kolejka',
    vol: 'Pokaż lub ustaw głośność',
    move: 'Przenieś utwór w kolejce na inną pozycję',
    seek: 'Przeskocz do czasu w bieżącym utworze (twoje własne utwory; administratorzy: dowolne)',
    radio: 'Radio, gdy kolejka jest pusta: pokaż, wybierz stację lub wyłącz',
    join: 'Przenieś bota do twojego kanału',
    whoami: 'Pokaż twój unikalny ID i grupy serwera (dla kontroli dostępu)',
    help: 'Ta lista',
  },
  usage: {
    play: '<link | wyszukiwanie>',
    playnext: '<link | wyszukiwanie>',
    search: '<wyszukiwanie>',
    pick: '<numer>',
    remove: '<numer>',
    loop: '[wyłączony|utwór|kolejka]',
    vol: '[0-100]',
    radio: '[nazwa | link | wyłączony]',
    move: '<od> <do>',
    seek: '<1:30 | +30 | -10>',
  },

  // extra command names / loop mode names for this language (English ones always work)
  commandAliases: {},
  loopAliases: {},
};