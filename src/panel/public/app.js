// Mendil web panel: the queue as a radio running order. Plain JS, no build step; state over SSE.
const STRINGS = {
  en: {
    passwordLabel: 'Panel password', signIn: 'Sign in', signOut: 'Sign out',
    themeDark: 'Switch to dark theme', themeLight: 'Switch to light theme',
    passwordHint: "The password is in the bot's log on first start, or set it with PANEL_PASSWORD.",
    wrongPassword: "That password didn't work.", tooManyAttempts: 'Too many attempts. Try again in a few minutes.',
    nicknameLabel: 'Your TeamSpeak nickname', sendCode: 'Send me a code',
    sendCodeHint: 'Mendil sends the code to you in a private TeamSpeak message. You need to be on the server.',
    codeLabel: 'The code Mendil sent {name}', otherNickname: 'Use a different nickname',
    usePassword: 'Sign in with the panel password', useTeamspeak: 'Sign in with TeamSpeak',
    teamspeakOfflineHint: "Mendil isn't connected to TeamSpeak right now, so only the panel password works.",
    signedInAs: 'Signed in as {name}',
    lampOn: 'ON AIR', lampPaused: 'PAUSED', lampOff: 'OFF AIR', lampOffline: 'NO SIGNAL',
    nothingPlaying: 'Nothing on air', requestedBy: 'requested by {name}', live: 'live', left: '{time} left',
    pause: 'Pause', resume: 'Resume', start: 'Start', skip: 'Skip', stop: 'Stop', volume: 'Volume',
    runningOrder: 'Running order', colTime: 'Airs', colTrack: 'Track', colLength: 'Length', colBy: 'Requested by',
    tracks: '{count} tracks', track: '1 track', total: 'total {duration}', ends: 'ends {time}',
    shuffle: 'Shuffle', clear: 'Clear', clearConfirm: 'Remove all {count} tracks from the running order?', remove: 'Remove',
    queueEmpty: 'Nothing scheduled. Requests from the panel and from TeamSpeak chat land here.',
    requestLabel: 'Request a song', requestPlaceholder: 'YouTube or Spotify link, or song name',
    play: 'Add to queue', playNext: 'Play next', searchButton: 'Search', add: 'Add',
    working: 'Looking it up…', searching: 'Searching…',
    added: 'Added "{title}". It airs around {time}.', addedAt: 'Added "{title}" at position {position}.',
    addedNow: '"{title}" is going on air.', addedMany: 'Added {count} tracks{from}.',
    from: ' from "{name}"', skippedLong: ' ({count} too long, skipped)',
    loop: 'Repeat', loopOff: 'Off', loopOne: 'Track', loopAll: 'Queue',
    radio: 'Radio', radioOff: 'Off', radioHint: 'Plays whenever the running order is empty. Requests interrupt it.',
    radioBy: 'Radio: {name}', thenRadio: 'then radio', lampWaiting: 'NO LISTENERS',
    position: 'Position', positionOf: '{time} of {length}',
    limitedNote: ' ({count} left out: at most {max} songs per person)',
    queueEmptyRadio: 'Nothing scheduled, so the radio is on. Requests from the panel and from TeamSpeak chat interrupt it.',
    log: 'Log', logMore: 'Show more', logLess: 'Show less',
    connected: 'In {channel}', connectedNoName: 'Connected', disconnected: 'Not connected', reconnecting: 'Reconnecting since {time}',
    engineClassic: 'Classic engine', engineNative: 'Native engine', halted: 'Playback stopped after repeated errors. Resume to try again.',
    errors: {
      empty: 'Type a link or what to search for.', queueFull: 'The queue is full.', busy: 'Mendil is busy with other requests. Try again in a moment.',
      blockedUrl: "That address is on a private network, so Mendil won't open it.",
      youtubeBlocked: 'YouTube is refusing requests from this server. See the "YouTube blocks" page in the docs.',
      spotifyRefused: "Spotify sent nothing for this link. Either the link is wrong, or Spotify won't show it to this server (it isn't available in every country and blocks some networks).",
      notFound: "Couldn't play that: {reason}", tooLong: 'That track is longer than the server allows.', noResults: 'Nothing found.',
      nothingPlaying: 'Nothing is on air.', notPaused: 'Nothing to resume.', queueChanged: 'The running order changed. Try again.',
      offline: "Can't reach Mendil. Is the bot running?", generic: "That didn't work ({error}).",
      adminOnly: 'Only admins can do that.', notYours: 'You can only skip or remove songs you requested.',
      notOnline: "Nobody with that nickname is on the server. Check the spelling, or join first.",
      notAllowed: "You're not allowed to use this bot.", codeRecentlySent: 'A code was sent a moment ago. Check your TeamSpeak chat, or wait half a minute.',
      unknownStation: 'That station is not in RADIO_STATIONS.',
      userLimit: 'You already have {max} songs waiting. Request more once one has played.',
      notSeekable: "Live streams and the radio can't be sought.",
      wrongCode: "That code didn't match.", codeExpired: 'That code has expired. Ask for a new one.',
      teamspeakOffline: "Mendil isn't connected to TeamSpeak right now. Use the panel password.",
    },
  },
  tr: {
    passwordLabel: 'Panel şifresi', signIn: 'Giriş yap', signOut: 'Çıkış yap',
    themeDark: 'Koyu temaya geç', themeLight: 'Açık temaya geç',
    passwordHint: "Şifre, ilk açılışta botun log'unda yazar; PANEL_PASSWORD ile kendin de belirleyebilirsin.",
    wrongPassword: 'Şifre yanlış.', tooManyAttempts: 'Çok fazla deneme oldu. Birkaç dakika sonra tekrar dene.',
    nicknameLabel: 'TeamSpeak takma adın', sendCode: 'Bana kod gönder',
    sendCodeHint: 'Mendil kodu sana TeamSpeak üzerinden özel mesajla gönderir. Sunucuda olman gerekiyor.',
    codeLabel: "Mendil'in {name} için gönderdiği kod", otherNickname: 'Başka bir takma ad kullan',
    usePassword: 'Panel şifresiyle giriş yap', useTeamspeak: 'TeamSpeak ile giriş yap',
    teamspeakOfflineHint: "Mendil şu an TeamSpeak'e bağlı değil, o yüzden sadece panel şifresiyle girilebilir.",
    signedInAs: '{name} olarak giriş yapıldı',
    lampOn: 'YAYINDA', lampPaused: 'DURDU', lampOff: 'YAYIN DIŞI', lampOffline: 'SİNYAL YOK',
    nothingPlaying: 'Yayında bir şey yok', requestedBy: 'isteyen: {name}', live: 'canlı', left: 'kalan {time}',
    pause: 'Duraklat', resume: 'Devam et', start: 'Başlat', skip: 'Geç', stop: 'Durdur', volume: 'Ses',
    runningOrder: 'Yayın akışı', colTime: 'Saat', colTrack: 'Şarkı', colLength: 'Süre', colBy: 'İsteyen',
    tracks: '{count} parça', track: '1 parça', total: 'toplam {duration}', ends: 'bitiş {time}',
    shuffle: 'Karıştır', clear: 'Temizle', clearConfirm: 'Yayın akışındaki {count} parçanın hepsi silinsin mi?', remove: 'Kaldır',
    queueEmpty: 'Akışta bir şey yok. Panelden ve TeamSpeak sohbetinden gelen istekler buraya düşer.',
    requestLabel: 'Şarkı iste', requestPlaceholder: 'YouTube ya da Spotify linki, veya şarkı adı',
    play: 'Kuyruğa ekle', playNext: 'Sıradaki yap', searchButton: 'Ara', add: 'Ekle',
    working: 'Bakılıyor…', searching: 'Aranıyor…',
    added: '"{title}" eklendi, {time} civarı yayında.', addedAt: '"{title}" {position}. sıraya eklendi.',
    addedNow: '"{title}" yayına giriyor.', addedMany: '{count} parça eklendi{from}.',
    from: ' ("{name}" listesinden)', skippedLong: ' ({count} tanesi çok uzun olduğu için atlandı)',
    loop: 'Tekrar', loopOff: 'Kapalı', loopOne: 'Parça', loopAll: 'Kuyruk',
    radio: 'Radyo', radioOff: 'Kapalı', radioHint: 'Yayın akışı boşken çalar. Gelen istekler radyoyu keser.',
    radioBy: 'Radyo: {name}', thenRadio: 'sonra radyo', lampWaiting: 'DİNLEYEN YOK',
    position: 'Konum', positionOf: '{time} / {length}',
    limitedNote: ' ({count} tanesi eklenmedi: kişi başı en fazla {max} şarkı)',
    queueEmptyRadio: 'Akışta bir şey yok, o yüzden radyo çalıyor. Panelden ve TeamSpeak sohbetinden gelen istekler radyoyu keser.',
    log: 'Log', logMore: 'Daha fazla', logLess: 'Daha az',
    connected: '{channel} kanalında', connectedNoName: 'Bağlı', disconnected: 'Bağlı değil', reconnecting: '{time} saatinden beri yeniden bağlanıyor',
    engineClassic: 'Classic motor', engineNative: 'Native motor', halted: 'Art arda hata olduğu için çalma durdu. Tekrar denemek için Devam et.',
    errors: {
      empty: 'Bir link ya da aranacak bir şey yaz.', queueFull: 'Kuyruk dolu.', busy: 'Mendil şu an başka isteklerle meşgul. Birazdan tekrar dene.',
      blockedUrl: 'Bu adres özel bir ağda, o yüzden Mendil açmıyor.',
      youtubeBlocked: 'YouTube bu sunucudan gelen istekleri reddediyor. Dokümandaki "YouTube blocks" sayfasına bak.',
      spotifyRefused: 'Spotify bu link için bir şey göndermedi. Ya link yanlış ya da Spotify bu sunucuya göstermiyor (her ülkede yok ve bazı ağları engelliyor).',
      notFound: 'Çalınamadı: {reason}', tooLong: 'Bu parça sunucunun izin verdiğinden uzun.', noResults: 'Bir şey bulunamadı.',
      nothingPlaying: 'Yayında bir şey yok.', notPaused: 'Devam ettirilecek bir şey yok.', queueChanged: 'Yayın akışı değişti. Tekrar dene.',
      offline: "Mendil'e ulaşılamıyor. Bot çalışıyor mu?", generic: 'Olmadı ({error}).',
      adminOnly: 'Bunu sadece yöneticiler yapabilir.', notYours: 'Sadece kendi istediğin şarkıları geçebilir veya silebilirsin.',
      notOnline: 'Sunucuda bu takma adla kimse yok. Yazımı kontrol et ya da önce sunucuya gir.',
      notAllowed: 'Bu botu kullanma yetkin yok.', codeRecentlySent: 'Az önce bir kod gönderildi. TeamSpeak sohbetine bak ya da yarım dakika bekle.',
      unknownStation: "Bu istasyon RADIO_STATIONS'ta yok.",
      userLimit: 'Bekleyen {max} şarkın var. Biri çaldıktan sonra yenisini isteyebilirsin.',
      notSeekable: 'Canlı yayınlarda ve radyoda ileri geri sarılamaz.',
      wrongCode: 'Kod tutmadı.', codeExpired: 'Bu kodun süresi doldu. Yenisini iste.',
      teamspeakOffline: "Mendil şu an TeamSpeak'e bağlı değil. Panel şifresini kullan.",
    },
  },
  de: {
    passwordLabel: 'Panel-Passwort', signIn: 'Anmelden', signOut: 'Abmelden',
    themeDark: 'Dunkler Modus', themeLight: 'Heller Modus',
    passwordHint: "Das Passwort wird beim ersten Start des Bots im Log ausgegeben. Es kann alternativ mit PANEL_PASSWORD gesetzt werden.",
    wrongPassword: "Dieses Passwort hat nicht funktioniert.", tooManyAttempts: 'Zu viele Versuche. Versuche es in ein paar Minuten erneut.',
    nicknameLabel: 'Dein Teamspeak Nickname', sendCode: 'Sende mir einen Code',
    sendCodeHint: 'Mendil sendet den Code in einer privaten TeamSpeak-Nachricht. Du musst mit dem Server verbunden sein.',
    codeLabel: 'Der Code den Mendil {name} gesendet hat', otherNickname: 'Verwende einen anderen Nickname',
    usePassword: 'Mit dem Panel-Passwort anmelden', useTeamspeak: 'Mit TeamSpeak anmelden',
    teamspeakOfflineHint: "Mendil ist gerade nicht mit dem TeamSpeak-Server verbunden, daher funktioniert nur das Panel-Passwort.",
    signedInAs: 'Angemeldet als {name}',
    lampOn: 'ON AIR', lampPaused: 'PAUSIERT', lampOff: 'OFF AIR', lampOffline: 'KEIN SIGNAL',
    nothingPlaying: 'Keine Wiedergabe', requestedBy: 'auf Wunsch von {name}', live: 'live', left: '{time} verbleibend',
    pause: 'Pause', resume: 'Fortsetzen', start: 'Abspielen', skip: 'Überspringen', stop: 'Stop', volume: 'Lautstärke',
    runningOrder: 'Wiedergabereihenfolge', colTime: 'Läuft um', colTrack: 'Titel', colLength: 'Dauer', colBy: 'Wunsch von',
    tracks: '{count} Titel', track: '1 Titel', total: 'Gesamtdauer {duration}', ends: 'endet um {time}',
    shuffle: 'Zufallswiedergabe', clear: 'Leeren', clearConfirm: 'Alle {count} Titel aus der Wiedergabeliste entfernen?', remove: 'Entfernen',
    queueEmpty: 'Nichts in der Warteschlange. Wünsche von dem Panel und aus dem TeamSpeak-Chat landen hier.',
    requestLabel: 'Wünsch dir einen Titel', requestPlaceholder: 'YouTube/Spotify Link oder ein Songtitel',
    play: 'Zur Warteschlange hinzufügen', playNext: 'Als nächstes wiedergeben', searchButton: 'Suchen', add: 'Hinzufügen',
    working: 'Suche…', searching: 'Suche…',
    added: '"{title}" hinzugefügt. Es läuft circa um {time}.', addedAt: '"{title}" an Position {position} hinzugefügt.',
    addedNow: '"{title}" läuft nun.', addedMany: '{count} Titel von {from} hinzugefügt.',
    from: ' von "{name}"', skippedLong: ' ({count} zu lang, übersprungen)',
    loop: 'Wiederholen', loopOff: 'Aus', loopOne: 'Titel', loopAll: 'Warteschlange',
    radio: 'Radio', radioOff: 'Aus', radioHint: 'Läuft immer dann, wenn die Warteschlange leer ist. Wünsche unterbrechen es.',
    radioBy: 'Radiosender: {name}', thenRadio: 'dann Radio', lampWaiting: 'KEINE ZUHÖRER',
    position: 'Position', positionOf: '{time} von {length}',
    limitedNote: ' ({count} ausgelassen: maximal {max} Titel pro Person)',
    queueEmptyRadio: 'Nichts in der Warteschlange, deshalb läuft das Radio. Wünsche über das Panel und aus dem TeamSpeak-Chat unterbrechen es.',
    log: 'Log', logMore: 'Zeige mehr', logLess: 'Zeige weniger',
    connected: 'In {channel}', connectedNoName: 'Verbunden', disconnected: 'Nicht verbunden', reconnecting: 'Verbindung wird wieder aufgebaut seit {time}',
    engineClassic: 'Classic engine', engineNative: 'Native engine', halted: 'Die Wiedergabe wurde nach wiederholten Fehlern angehalten. Wiedergabe fortsetzen, um es erneut zu versuchen.',
    errors: {
      empty: 'Gib einen Link oder Suchbegriffe ein.', queueFull: 'Die Warteschlange ist voll.', busy: 'Mendil ist mit anderen Anfragen beschäftigt. Versuche es in Kürze erneut.',
      blockedUrl: "Diese Adresse gehört zu einem privaten Netzwerk, daher wird Mendil sie nicht aufrufen.",
      youtubeBlocked: 'YouTube verweigert Anfragen von diesem Server. Schau auf die Seite "YouTube blocks" in der Dokumentation.',
      spotifyRefused: "Spotify gibt unter diesem Link nichts zurück. Entweder der Link ist nicht korrekt oder Spotify möchte es diesem Server nicht zeigen (es ist nicht in jedem Land verfügbar und blockiert manche Netzwerke).",
      notFound: "Dies konnte nicht abgespielt werden: {reason}", tooLong: 'Dieser Titel ist länger als der Server zulässt.', noResults: 'Nichts gefunden.',
      nothingPlaying: 'Gerade läuft nichts.', notPaused: 'Es gibt keine Wiedergabe, die pausiert wurde.', queueChanged: 'Die Wiedergabereihenfolge wurde verändert. Versuche es erneut.',
      offline: "Mendil kann nicht erreicht werden. Läuft der Bot überhaupt?", generic: "Das hat nicht funktioniert ({error}).",
      adminOnly: 'Nur Admins dürfen das.', notYours: 'Du kannst nur Lieder überspringen oder löschen, die Du hinzugefügt hast.',
      notOnline: "Es ist niemand mit diesem Nickname auf dem Server. Überprüfe die Schreibweise oder verbinde Dich mit dem Server.",
      notAllowed: "Du darfst diesen Bot nicht verwenden.", codeRecentlySent: 'Gerade wurde ein Code versendet. Prüfe deinen TeamSpeak-Chat oder warte 30 Sekunden.',
      unknownStation: 'Dieser Sender steht nicht in RADIO_STATIONS.',
      userLimit: 'Es warten bereits {max} Titel auf dich. Wünsche dir mehr sobald einer abgespielt wurde.',
      notSeekable: "Livestreams und Radiosender können nicht gespult werden.",
      wrongCode: "Dieser Code stimmt nicht.", codeExpired: 'Dieser Code ist abgelaufen. Fordere einen neuen an.',
      teamspeakOffline: "Mendil ist nicht mit dem TeamSpeak-Server verbunden. Verwende das Panel-Passwort.",
    },
  },
  es: {
    passwordLabel: 'Contraseña del panel', signIn: 'Entrar', signOut: 'Salir',
    themeDark: 'Cambiar a tema oscuro', themeLight: 'Cambiar a tema claro',
    passwordHint: 'La contraseña está en el log del bot al primer inicio, o configúrala con PANEL_PASSWORD.',
    wrongPassword: 'Esa contraseña no funcionó.', tooManyAttempts: 'Demasiados intentos. Intenta de nuevo en unos minutos.',
    nicknameLabel: 'Tu apodo de TeamSpeak', sendCode: 'Envíame un código',
    sendCodeHint: 'Mendil te envía el código en un mensaje privado de TeamSpeak. Debes estar en el servidor.',
    codeLabel: 'El código que Mendil envió a {name}', otherNickname: 'Usar un apodo diferente',
    usePassword: 'Entrar con la contraseña del panel', useTeamspeak: 'Entrar con TeamSpeak',
    teamspeakOfflineHint: 'Mendil no está conectado a TeamSpeak ahora, así que solo funciona la contraseña del panel.',
    signedInAs: 'Sesión iniciada como {name}',
    lampOn: 'EN VIVO', lampPaused: 'PAUSADO', lampOff: 'FUERA DEL AIRE', lampOffline: 'SIN SEÑAL',
    nothingPlaying: 'Nada en emisión', requestedBy: 'solicitado por {name}', live: 'en vivo', left: '{time} restante',
    pause: 'Pausar', resume: 'Reanudar', start: 'Iniciar', skip: 'Saltar', stop: 'Detener', volume: 'Volumen',
    runningOrder: 'Orden de reproducción', colTime: 'Hora', colTrack: 'Pista', colLength: 'Duración', colBy: 'Solicitado por',
    tracks: '{count} pistas', track: '1 pista', total: 'total {duration}', ends: 'termina a las {time}',
    shuffle: 'Mezclar', clear: 'Vaciar', clearConfirm: '¿Eliminar las {count} pistas del orden de reproducción?', remove: 'Eliminar',
    queueEmpty: 'Nada programado. Las solicitudes del panel y del chat de TeamSpeak van aquí.',
    requestLabel: 'Solicitar una canción', requestPlaceholder: 'Enlace de YouTube o Spotify, o nombre de canción',
    play: 'Agregar a la cola', playNext: 'Reproducir siguiente', searchButton: 'Buscar', add: 'Agregar',
    working: 'Buscando…', searching: 'Buscando…',
    added: 'Agregado "{title}". Se emitirá alrededor de {time}.', addedAt: 'Agregado "{title}" en la posición {position}.',
    addedNow: '"{title}" va a emitirse.', addedMany: 'Agregadas {count} pistas{from}.',
    from: ' de "{name}"', skippedLong: ' ({count} muy largas, omitidas)',
    loop: 'Repetir', loopOff: 'Apagado', loopOne: 'Pista', loopAll: 'Cola',
    radio: 'Radio', radioOff: 'Apagado', radioHint: 'Reproduce cuando el orden de reproducción está vacío. Las solicitudes la interrumpen.',
    radioBy: 'Radio: {name}', thenRadio: 'luego radio', lampWaiting: 'SIN OYENTES',
    position: 'Posición', positionOf: '{time} de {length}',
    limitedNote: ' ({count} excluidas: máximo {max} canciones por persona)',
    queueEmptyRadio: 'Nada programado, así que la radio está encendida. Las solicitudes del panel y del chat de TeamSpeak la interrumpen.',
    log: 'Registro', logMore: 'Mostrar más', logLess: 'Mostrar menos',
    connected: 'En {channel}', connectedNoName: 'Conectado', disconnected: 'No conectado', reconnecting: 'Reconectando desde {time}',
    engineClassic: 'Motor Classic', engineNative: 'Motor Native', halted: 'Reproducción detenida después de errores repetidos. Reanuda para intentar de nuevo.',
    errors: {
      empty: 'Escribe un enlace o qué buscar.', queueFull: 'La cola está llena.', busy: 'Mendil está ocupado con otras solicitudes. Intenta de nuevo en un momento.',
      blockedUrl: 'Esa dirección está en una red privada, así que Mendil no la abrirá.',
      youtubeBlocked: 'YouTube está rechazando solicitudes de este servidor. Ver la página "YouTube blocks" en los docs.',
      spotifyRefused: 'Spotify no envió nada para este enlace. O el enlace está mal, o Spotify no lo mostrará a este servidor (no está disponible en todos los países y bloquea algunas redes).',
      notFound: 'No se pudo reproducir: {reason}', tooLong: 'Esa pista es más larga de lo que permite el servidor.', noResults: 'No se encontró nada.',
      nothingPlaying: 'Nada en emisión.', notPaused: 'Nada que reanudar.', queueChanged: 'El orden de reproducción cambió. Intenta de nuevo.',
      offline: 'No se puede alcanzar a Mendil. ¿Está el bot en ejecución?', generic: 'No funcionó ({error}).',
      adminOnly: 'Solo los administradores pueden hacer eso.', notYours: 'Solo puedes saltar o eliminar canciones que solicitaste.',
      notOnline: 'Nadie con ese apodo está en el servidor. Revisa la ortografía, o únete primero.',
      notAllowed: 'No tienes permiso para usar este bot.', codeRecentlySent: 'Se envió un código hace un momento. Revisa tu chat de TeamSpeak, o espera medio minuto.',
      unknownStation: 'Esa estación no está en RADIO_STATIONS.',
      userLimit: 'Ya tienes {max} canciones esperando. Solicita más cuando una se haya reproducido.',
      notSeekable: 'No se puede adelantar ni retroceder en transmisiones en vivo ni en la radio.',
      wrongCode: 'Ese código no coincide.', codeExpired: 'Ese código ha expirado. Pide uno nuevo.',
      teamspeakOffline: 'Mendil no está conectado a TeamSpeak ahora. Usa la contraseña del panel.',
    },
  },
  pt: {
    passwordLabel: 'Senha do painel', signIn: 'Entrar', signOut: 'Sair',
    themeDark: 'Mudar para tema escuro', themeLight: 'Mudar para tema claro',
    passwordHint: 'A senha está no log do bot na primeira inicialização, ou defina com PANEL_PASSWORD.',
    wrongPassword: 'Essa senha não funcionou.', tooManyAttempts: 'Muitas tentativas. Tente novamente em alguns minutos.',
    nicknameLabel: 'Seu apelido no TeamSpeak', sendCode: 'Me envie um código',
    sendCodeHint: 'Mendil envia o código via mensagem privada no TeamSpeak. Você precisa estar no servidor.',
    codeLabel: 'O código que Mendil enviou para {name}', otherNickname: 'Usar um apelido diferente',
    usePassword: 'Entrar com a senha do painel', useTeamspeak: 'Entrar com TeamSpeak',
    teamspeakOfflineHint: 'Mendil não está conectado ao TeamSpeak agora, então apenas a senha do painel funciona.',
    signedInAs: 'Conectado como {name}',
    lampOn: 'NO AR', lampPaused: 'PAUSADO', lampOff: 'FORA DO AR', lampOffline: 'SEM SINAL',
    nothingPlaying: 'Nada no ar', requestedBy: 'solicitado por {name}', live: 'ao vivo', left: '{time} restante',
    pause: 'Pausar', resume: 'Retomar', start: 'Iniciar', skip: 'Pular', stop: 'Parar', volume: 'Volume',
    runningOrder: 'Ordem de execução', colTime: 'Horário', colTrack: 'Música', colLength: 'Duração', colBy: 'Solicitado por',
    tracks: '{count} músicas', track: '1 música', total: 'total {duration}', ends: 'termina às {time}',
    shuffle: 'Embaralhar', clear: 'Limpar', clearConfirm: 'Remover todas as {count} músicas da ordem de execução?', remove: 'Remover',
    queueEmpty: 'Nada agendado. Solicitações do painel e do chat do TeamSpeak chegam aqui.',
    requestLabel: 'Solicitar uma música', requestPlaceholder: 'Link do YouTube ou Spotify, ou nome da música',
    play: 'Adicionar à fila', playNext: 'Tocar próximo', searchButton: 'Buscar', add: 'Adicionar',
    working: 'Procurando…', searching: 'Buscando…',
    added: 'Adicionado "{title}". Tocará por volta de {time}.', addedAt: 'Adicionado "{title}" na posição {position}.',
    addedNow: '"{title}" vai tocar.', addedMany: 'Adicionadas {count} músicas{from}.',
    from: ' de "{name}"', skippedLong: ' ({count} muito longas, puladas)',
    loop: 'Repetir', loopOff: 'Desligado', loopOne: 'Música', loopAll: 'Fila',
    radio: 'Rádio', radioOff: 'Desligado', radioHint: 'Toca sempre que a ordem de execução estiver vazia. Solicitações interrompem.',
    radioBy: 'Rádio: {name}', thenRadio: 'depois rádio', lampWaiting: 'SEM OUVINTES',
    position: 'Posição', positionOf: '{time} de {length}',
    limitedNote: ' ({count} deixadas de fora: máximo {max} músicas por pessoa)',
    queueEmptyRadio: 'Nada agendado, então o rádio está ligado. Solicitações do painel e do chat do TeamSpeak interrompem.',
    log: 'Log', logMore: 'Mostrar mais', logLess: 'Mostrar menos',
    connected: 'Em {channel}', connectedNoName: 'Conectado', disconnected: 'Não conectado', reconnecting: 'Reconectando desde {time}',
    engineClassic: 'Motor Classic', engineNative: 'Motor Native', halted: 'Reprodução parada após erros repetidos. Retome para tentar novamente.',
    errors: {
      empty: 'Digite um link ou o que buscar.', queueFull: 'A fila está cheia.', busy: 'Mendil está ocupado com outras solicitações. Tente novamente em um momento.',
      blockedUrl: 'Esse endereço está em uma rede privada, então Mendil não vai abrir.',
      youtubeBlocked: 'YouTube está recusando solicitações deste servidor. Veja a página "YouTube blocks" na documentação.',
      spotifyRefused: 'Spotify não enviou nada para este link. Ou o link está errado, ou o Spotify não mostrará para este servidor (não está disponível em todos os países e bloqueia algumas redes).',
      notFound: 'Não foi possível reproduzir: {reason}', tooLong: 'Essa música é mais longa do que o servidor permite.', noResults: 'Nada encontrado.',
      nothingPlaying: 'Nada no ar.', notPaused: 'Nada para retomar.', queueChanged: 'A ordem de execução mudou. Tente novamente.',
      offline: 'Não consegui alcançar Mendil. O bot está rodando?', generic: 'Não funcionou ({error}).',
      adminOnly: 'Apenas administradores podem fazer isso.', notYours: 'Você só pode pular ou remover músicas que você solicitou.',
      notOnline: 'Ninguém com esse apelido está no servidor. Verifique a ortografia, ou entre primeiro.',
      notAllowed: 'Você não tem permissão para usar este bot.', codeRecentlySent: 'Um código foi enviado agora. Verifique seu chat do TeamSpeak, ou espere meio minuto.',
      unknownStation: 'Essa estação não está em RADIO_STATIONS.',
      userLimit: 'Você já tem {max} músicas esperando na fila. Solicite mais quando uma delas tocar.',
      notSeekable: 'Transmissões ao vivo e rádio não podem ser avançadas ou rebobinadas.',
      wrongCode: 'Esse código não correspondeu.', codeExpired: 'Esse código expirou. Peça um novo.',
      teamspeakOffline: 'Mendil n\'est pas connecté à TeamSpeak maintenant. Utilisez le mot de passe du panel.',
    },
  },
  fr: {
    passwordLabel: 'Mot de passe du panel', signIn: 'Se connecter', signOut: 'Se déconnecter',
    themeDark: 'Passer au thème sombre', themeLight: 'Passer au thème clair',
    passwordHint: 'Le mot de passe est dans le log du bot au premier démarrage, ou définissez-le avec PANEL_PASSWORD.',
    wrongPassword: "Ce mot de passe n'a pas fonctionné.", tooManyAttempts: 'Trop de tentatives. Réessayez dans quelques minutes.',
    nicknameLabel: 'Votre pseudo TeamSpeak', sendCode: 'Envoyez-moi un code',
    sendCodeHint: 'Mendil vous envoie le code par message privé TeamSpeak. Vous devez être sur le serveur.',
    codeLabel: 'Le code que Mendil a envoyé à {name}', otherNickname: 'Utiliser un autre pseudo',
    usePassword: 'Se connecter avec le mot de passe du panel', useTeamspeak: 'Se connecter avec TeamSpeak',
    teamspeakOfflineHint: 'Mendil n\'est pas connecté à TeamSpeak maintenant, donc seul le mot de passe du panel fonctionne.',
    signedInAs: 'Connecté en tant que {name}',
    lampOn: 'EN DIRECT', lampPaused: 'EN PAUSE', lampOff: 'HORS ANTENNE', lampOffline: 'PAS DE SIGNAL',
    nothingPlaying: 'Rien en emission', requestedBy: 'demandé par {name}', live: 'en direct', left: '{time} restant',
    pause: 'Pause', resume: 'Reprendre', start: 'Démarrer', skip: 'Passer', stop: 'Arrêter', volume: 'Volume',
    runningOrder: 'Ordre de lecture', colTime: 'Heure', colTrack: 'Piste', colLength: 'Durée', colBy: 'Demandé par',
    tracks: '{count} pistes', track: '1 piste', total: 'total {duration}', ends: 'termine à {time}',
    shuffle: 'Mélanger', clear: 'Vider', clearConfirm: 'Supprimer les {count} pistes de l\'ordre de lecture?', remove: 'Supprimer',
    queueEmpty: 'Rien de programmé. Les demandes du panel et du chat TeamSpeak arrivent ici.',
    requestLabel: 'Demander une chanson', requestPlaceholder: 'Lien YouTube ou Spotify, ou nom de chanson',
    play: 'Ajouter à la file', playNext: 'Lire ensuite', searchButton: 'Chercher', add: 'Ajouter',
    working: 'Recherche…', searching: 'Recherche…',
    added: '"{title}" ajouté. Il sera lu vers {time}.', addedAt: '"{title}" ajouté à la position {position}.',
    addedNow: '"{title}" va être lu.', addedMany: '{count} pistes ajoutées{from}.',
    from: ' de "{name}"', skippedLong: ' ({count} trop longues, ignorées)',
    loop: 'Répéter', loopOff: 'Désactivé', loopOne: 'Piste', loopAll: 'File',
    radio: 'Radio', radioOff: 'Désactivé', radioHint: 'Joue quand l\'ordre de lecture est vide. Les demandes l\'interrompent.',
    radioBy: 'Radio: {name}', thenRadio: 'puis radio', lampWaiting: 'PAS D\'ÉCOUTEURS',
    position: 'Position', positionOf: '{time} sur {length}',
    limitedNote: ' ({count} ignorées: max {max} chansons par personne)',
    queueEmptyRadio: 'Rien de programmé, donc la radio est activée. Les demandes du panel et du chat TeamSpeak l\'interrompent.',
    log: 'Log', logMore: 'Plus', logLess: 'Moins',
    connected: 'Dans {channel}', connectedNoName: 'Connecté', disconnected: 'Déconnecté', reconnecting: 'Reconnexion depuis {time}',
    engineClassic: 'Moteur Classic', engineNative: 'Moteur Native', halted: 'Lecture arrêtée après erreurs répétées. Reprenez pour réessayer.',
    errors: {
      empty: 'Tapez un lien ou ce qu\'il faut chercher.', queueFull: 'La file est pleine.', busy: 'Mendil est occupé avec d\'autres demandes. Réessayez dans un instant.',
      blockedUrl: 'Cette adresse est sur un réseau privé, donc Mendil ne l\'ouvrira pas.',
      youtubeBlocked: 'YouTube refuse les demandes de ce serveur. Voir la page "YouTube blocks" dans la docs.',
      spotifyRefused: "Spotify n'a rien envoyé pour ce lien. Soit le lien est incorrect, soit Spotify ne le montrera pas à ce serveur (pas disponible dans tous les pays et bloque certains réseaux).",
      notFound: 'Impossible de lire: {reason}', tooLong: 'Cette piste est plus longue que ce que le serveur permet.', noResults: 'Rien trouvé.',
      nothingPlaying: 'Rien en lecture.', notPaused: 'Rien à reprendre.', queueChanged: 'L\'ordre de lecture a changé. Réessayez.',
      offline: 'Impossible de joindre Mendil. Le bot tourne?', generic: 'Ça n\'a pas marché ({error}).',
      adminOnly: 'Seuls les admins peuvent faire ça.', notYours: 'Vous ne pouvez passer ou supprimer que vos propres chansons.',
      notOnline: 'Aucun utilisateur avec ce pseudo sur le serveur. Vérifiez l\'orthographe, ou rejoignez d\'abord.',
      notAllowed: "Vous n'êtes pas autorisé à utiliser ce bot.", codeRecentlySent: 'Un code a été envoyé. Vérifiez votre chat TeamSpeak, ou attendez une demi-minute.',
      unknownStation: 'Cette station n\'est pas dans RADIO_STATIONS.',
      userLimit: 'Vous avez déjà {max} chansons en attente. Demandez-en plus quand l\'une aura été lue.',
      notSeekable: 'Les directs et la radio ne peuvent pas être avancés.',
      wrongCode: "Ce code n'a pas fonctionné.", codeExpired: 'Ce code a expiré. Demandez-en un nouveau.',
      teamspeakOffline: 'Mendil n\'est pas connecté à TeamSpeak maintenant. Utilisez le mot de passe du panel.',
    },
  },
  pl: {
    passwordLabel: 'Hasło panelu', signIn: 'Zaloguj się', signOut: 'Wyloguj się',
    themeDark: 'Przełącz na ciemny motyw', themeLight: 'Przełącz na jasny motyw',
    passwordHint: 'Hasło znajduje się w logu bota przy pierwszym uruchomieniu lub ustaw je za pomocą PANEL_PASSWORD.',
    wrongPassword: 'To hasło nie działa.', tooManyAttempts: 'Zbyt wiele prób. Spróbuj ponownie za kilka minut.',
    nicknameLabel: 'Twój nickname TeamSpeak', sendCode: 'Wyślij mi kod',
    sendCodeHint: 'Mendil wysyła kod poprzez prywatną wiadomość w TeamSpeak. Musisz być na serwerze.',
    codeLabel: 'Kod, który Mendil wysłał do {name}', otherNickname: 'Użyj innego nicka',
    usePassword: 'Zaloguj się hasłem panelu', useTeamspeak: 'Zaloguj się przez TeamSpeak',
    teamspeakOfflineHint: 'Mendil nie jest obecnie podłączony do TeamSpeak, więc działa tylko hasło panelu.',
    signedInAs: 'Zalogowano jako {name}',
    lampOn: 'NA ŻYWO', lampPaused: 'PAUZA', lampOff: 'POZA ANTENĄ', lampOffline: 'BRAK SYGNAŁU',
    nothingPlaying: 'Nic na antenie', requestedBy: 'zamówione przez {name}', live: 'na żywo', left: 'pozostało {time}',
    pause: 'Pauza', resume: 'Wznów', start: 'Start', skip: 'Pomiń', stop: 'Stop', volume: 'Głośność',
    runningOrder: 'Kolejność odtwarzania', colTime: 'Czas', colTrack: 'Utwór', colLength: 'Długość', colBy: 'Zamówione przez',
    tracks: '{count} utwory', track: '1 utwór', total: 'łącznie {duration}', ends: 'kończy się {time}',
    shuffle: 'Mieszaj', clear: 'Wyczyść', clearConfirm: 'Usunąć wszystkie {count} utwory z kolejki?', remove: 'Usuń',
    queueEmpty: 'Nic zaplanowane. Prośby z panelu i czatu TeamSpeak trafiają tutaj.',
    requestLabel: 'Zamów piosenkę', requestPlaceholder: 'Link YouTube lub Spotify lub nazwa utworu',
    play: 'Dodaj do kolejki', playNext: 'Odtwórz następny', searchButton: 'Szukaj', add: 'Dodaj',
    working: 'Wyszukiwanie…', searching: 'Szukam…',
    added: 'Dodano "{title}". Odtworzy się około {time}.', addedAt: 'Dodano "{title}" na pozycję {position}.',
    addedNow: '"{title}" trafia na antenę.', addedMany: 'Dodano {count} utwory{from}.',
    from: ' z "{name}"', skippedLong: ' ({count} zbyt długich, pominiętych)',
    loop: 'Powtarzanie', loopOff: 'Wyłączone', loopOne: 'Utwór', loopAll: 'Kolejka',
    radio: 'Radio', radioOff: 'Wyłączone', radioHint: 'Odtwarza się gdy kolejka jest pusta. Prośby przerywają radio.',
    radioBy: 'Radio: {name}', thenRadio: 'potem radio', lampWaiting: 'BRAK SŁUCHACZY',
    position: 'Pozycja', positionOf: '{time} z {length}',
    limitedNote: ' ({count} pominiętych: maksymalnie {max} piosenek na osobę)',
    queueEmptyRadio: 'Nic zaplanowane, więc radio działa. Prośby z panelu i czatu TeamSpeak przerywają je.',
    log: 'Log', logMore: 'Pokaż więcej', logLess: 'Pokaż mniej',
    connected: 'W {channel}', connectedNoName: 'Połączony', disconnected: 'Rozłączony', reconnecting: 'Ponowne łączenie od {time}',
    engineClassic: 'Silnik Classic', engineNative: 'Silnik Native', halted: 'Odtwarzanie zatrzymane po powtarzających się błędach. Wznów, by spróbować ponownie.',
    errors: {
      empty: 'Wpisz link lub co wyszukać.', queueFull: 'Kolejka jest pełna.', busy: 'Mendil zajęty innymi żądaniami. Spróbuj za chwilę.',
      blockedUrl: 'Ten adres jest w sieci prywatnej, więc Mendil go nie otworzy.',
      youtubeBlocked: 'YouTube odmawia żądań z tego serwera. Zobacz stronę "YouTube blocks" w dokumentacji.',
      spotifyRefused: 'Spotify nie przesłał nic dla tego linku. Albo link jest błędny, albo Spotify nie pokaże go temu serwerowi (nie jest dostępny we wszystkich krajach i blokuje niektóre sieci).',
      notFound: 'Nie udało się odtworzyć: {reason}', tooLong: 'Ten utwór jest dłuższy niż pozwala serwer.', noResults: 'Nic nie znaleziono.',
      nothingPlaying: 'Nic nie odtwarza.', notPaused: 'Nie ma co wznawiać.', queueChanged: 'Kolejka się zmieniła. Spróbuj ponownie.',
      offline: 'Nie można dotrzeć do Mendila. Czy bot działa?', generic: 'To nie działa ({error}).',
      adminOnly: 'Tylko administratorzy mogą to robić.', notYours: 'Możesz tylko pominąć lub usunąć utwory, które zamówiłeś.',
      notOnline: 'Nikt o tym nicku nie jest na serwerze. Sprawdź pisownię albo dołącz najpierw.',
      notAllowed: 'Nie masz uprawnień do korzystania z tego bota.', codeRecentlySent: 'Kod został właśnie wysłany. Sprawdź czat TeamSpeak albo poczekaj pół minuty.',
      unknownStation: 'Ta stacja nie jest w RADIO_STATIONS.',
      userLimit: 'Masz już {max} piosenek oczekujących. Zamów więcej gdy jedna się odtworzy.',
      notSeekable: 'Transmisje na żywo i radio nie mogą być przewijane.',
      wrongCode: 'Ten kod nie pasuje.', codeExpired: 'Ten kod wygasł. Poproś o nowy.',
      teamspeakOffline: 'Mendil nie jest aktualnie podłączony do TeamSpeak. Użyj hasła panelu.',
    },
  },
};

let lang = 'en';
let state = null;
let me = null; // { via, uid, name, role } from /api/session
const isAdmin = () => me?.role === 'admin';
const isMine = (track) => Boolean(track?.requesterUid) && track.requesterUid === me?.uid;
let events = null;
let lastTitle = null;
const $ = (id) => document.getElementById(id);
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

function t(key, vars = {}) {
  const pick = (dict) => key.split('.').reduce((o, k) => o?.[k], dict);
  const raw = pick(STRINGS[lang] ?? STRINGS.en) ?? pick(STRINGS.en) ?? key;
  return raw.replace(/\{(\w+)\}/g, (_, k) => vars[k] ?? '');
}

function applyStrings() {
  document.documentElement.lang = lang;
  for (const el of document.querySelectorAll('[data-t]')) el.textContent = t(el.dataset.t);
  for (const el of document.querySelectorAll('[data-t-placeholder]')) el.placeholder = t(el.dataset.tPlaceholder);
  renderTheme();
}

// --- theme: follows the OS until the viewer picks one; theme.js applies the saved pick before paint.
const darkQuery = window.matchMedia('(prefers-color-scheme: dark)');
const currentTheme = () => document.documentElement.dataset.theme || (darkQuery.matches ? 'dark' : 'light');

function renderTheme() {
  const dark = currentTheme() === 'dark';
  $('theme-icon').setAttribute('href', dark ? '#i-sun' : '#i-moon');
  $('theme-label').textContent = t(dark ? 'themeLight' : 'themeDark');
  $('theme').title = $('theme-label').textContent;
}

function duration(seconds) {
  if (seconds == null || !Number.isFinite(seconds)) return '';
  const s = Math.max(0, Math.floor(seconds));
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  const sec = String(s % 60).padStart(2, '0');
  return h ? `${h}:${String(m).padStart(2, '0')}:${sec}` : `${m}:${sec}`;
}

const clock = (date) => date.toLocaleTimeString(lang, { hour: '2-digit', minute: '2-digit' });

function youtubeId(url) {
  try {
    const u = new URL(url);
    if (u.hostname === 'youtu.be') return u.pathname.slice(1, 12);
    if (/(^|\.)youtube\.com$/.test(u.hostname)) return u.searchParams.get('v');
  } catch {
    // not a URL
  }
  return null;
}

/** When each queued track should air: now + what's left of the current one + everything before it. */
function airTimes(s) {
  const times = [];
  let at = Date.now();
  if (s.current) {
    const left = s.current.isLive || !Number.isFinite(s.current.duration) ? NaN : s.current.duration - s.current.position;
    at += left * 1000;
  }
  for (const q of s.queue) {
    times.push(Number.isFinite(at) ? new Date(at) : null);
    at += (q.isLive || !Number.isFinite(q.duration) ? NaN : q.duration) * 1000;
  }
  return { times, end: Number.isFinite(at) ? new Date(at) : null };
}

async function api(method, path, body) {
  let res;
  try {
    res = await fetch(path, {
      method,
      credentials: 'same-origin',
      headers: method === 'POST' ? { 'content-type': 'application/json', 'x-mendil': '1' } : {},
      body: body ? JSON.stringify(body) : undefined,
    });
  } catch {
    return { ok: false, error: 'offline' };
  }
  if (res.status === 401 && !path.startsWith('/api/login')) {
    showLogin();
    return { ok: false, error: 'loginRequired' };
  }
  try {
    return await res.json();
  } catch {
    return { ok: false, error: `http ${res.status}` };
  }
}

function errorText(result) {
  const key = `errors.${result.error}`;
  const text = t(key, { reason: result.reason ?? '', max: result.max ?? '' });
  return text === key ? t('errors.generic', { error: result.error }) : text;
}

function icon(name) {
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  svg.setAttribute('class', 'icon');
  svg.setAttribute('aria-hidden', 'true');
  const use = document.createElementNS('http://www.w3.org/2000/svg', 'use');
  use.setAttribute('href', `#i-${name}`);
  svg.append(use);
  return svg;
}

// --- login ----------------------------------------------------------------------------------

let loginMode = 'teamspeak'; // or 'password'
let pendingId = null;

function showLoginStep(step) {
  for (const id of ['ts-form', 'code-form', 'login-form']) $(id).hidden = id !== step;
  $('login-switch').textContent = t(step === 'login-form' ? 'useTeamspeak' : 'usePassword');
  $('login-switch').hidden = step === 'code-form';
  $({ 'ts-form': 'ts-nickname', 'code-form': 'ts-code', 'login-form': 'password' }[step]).focus();
}

function loginError(result) {
  const key = result.error === 'tooManyAttempts' ? 'tooManyAttempts' : result.error === 'wrongPassword' ? 'wrongPassword' : null;
  $('login-error').textContent = key ? t(key) : errorText(result);
}

async function showLogin() {
  events?.close();
  events = null;
  me = null;
  $('app').hidden = true;
  $('login').hidden = false;
  $('login-error').textContent = '';
  const session = await api('GET', '/api/session');
  // Without a TeamSpeak connection nobody can receive a code; offer the password straight away.
  const teamspeak = session.teamspeak !== false;
  $('login-offline').hidden = teamspeak;
  showLoginStep(loginMode === 'password' || !teamspeak ? 'login-form' : 'ts-form');
}

$('login-switch').addEventListener('click', () => {
  $('login-error').textContent = '';
  loginMode = $('login-form').hidden ? 'password' : 'teamspeak';
  showLoginStep(loginMode === 'password' ? 'login-form' : 'ts-form');
});

$('ts-form').addEventListener('submit', async (e) => {
  e.preventDefault();
  $('login-error').textContent = '';
  const button = e.submitter ?? $('ts-form').querySelector('button');
  button.disabled = true;
  const result = await api('POST', '/api/login/code', { nickname: $('ts-nickname').value.trim() });
  button.disabled = false;
  if (!result.ok) return loginError(result);
  pendingId = result.id;
  $('code-label').textContent = t('codeLabel', { name: result.name });
  $('ts-code').value = '';
  showLoginStep('code-form');
  return undefined;
});

$('code-form').addEventListener('submit', async (e) => {
  e.preventDefault();
  $('login-error').textContent = '';
  const result = await api('POST', '/api/login/verify', { id: pendingId, code: $('ts-code').value });
  if (result.ok) {
    pendingId = null;
    return startApp();
  }
  loginError(result);
  if (result.error === 'codeExpired') showLoginStep('ts-form');
  return undefined;
});

$('code-back').addEventListener('click', () => {
  $('login-error').textContent = '';
  showLoginStep('ts-form');
});

$('login-form').addEventListener('submit', async (e) => {
  e.preventDefault();
  $('login-error').textContent = '';
  const result = await api('POST', '/api/login', { password: $('password').value });
  if (!result.ok) return loginError(result);
  $('password').value = '';
  return startApp();
});

$('theme').addEventListener('click', () => {
  const next = currentTheme() === 'dark' ? 'light' : 'dark';
  document.documentElement.dataset.theme = next;
  try { localStorage.setItem('mendil-theme', next); } catch { /* private mode: the pick lasts until reload */ }
  renderTheme();
});
darkQuery.addEventListener('change', renderTheme);
renderTheme();

$('logout').addEventListener('click', async () => {
  await api('POST', '/api/logout');
  showLogin();
});

// --- rendering ------------------------------------------------------------------------------

function renderBar(s) {
  $('status').classList.toggle('is-connected', s.connected);
  $('status-text').textContent = s.connected
    ? (s.channelName ? t('connected', { channel: s.channelName }) : t('connectedNoName'))
    : s.disconnectedSince ? t('reconnecting', { time: clock(new Date(s.disconnectedSince)) }) : t('disconnected');
  $('engine').textContent = t(s.engine === 'native' ? 'engineNative' : 'engineClassic');
  $('nickname').textContent = s.nickname;
  document.title = s.current ? `${s.current.title} · ${s.nickname}` : s.nickname;
}

function renderOnAir(s) {
  const c = s.current;
  const lamp = $('lamp');
  const lampState = !s.connected ? 'offline' : !c ? 'off' : s.paused ? 'paused' : 'on';
  lamp.dataset.state = lampState;
  const strip = lamp.closest('.onair');
  strip.dataset.state = lampState;
  strip.classList.toggle('has-track', Boolean(c));
  // Paused because nobody is in the channel: say so, it isn't someone's pause.
  const lampKey = lampState === 'paused' && s.waiting ? 'lampWaiting' : { on: 'lampOn', paused: 'lampPaused', off: 'lampOff', offline: 'lampOffline' }[lampState];
  $('lamp-text').textContent = t(lampKey);

  const link = $('now-link');
  $('now-empty').hidden = Boolean(c);
  link.hidden = !c;
  // The radio: the song title the station sends, under the station's name.
  const shownTitle = c ? (c.radio && c.streamTitle ? c.streamTitle : c.title) : null;
  if (c && shownTitle !== lastTitle) {
    link.textContent = shownTitle;
    const title = $('now-title');
    if (lastTitle !== null && !reducedMotion.matches) {
      title.classList.remove('is-entering');
      void title.offsetWidth; // restart the animation
      title.classList.add('is-entering');
    }
  }
  lastTitle = c ? shownTitle : '';
  if (c) link.href = c.url;

  $('now-by').textContent = c?.radio ? t('radioBy', { name: c.title }) : c?.requestedBy ? t('requestedBy', { name: c.requestedBy }) : '';
  $('now-time').textContent = c ? `${duration(c.position)} / ${c.isLive ? t('live') : duration(c.duration)}` : '';
  // Back-timing, as a studio reads it: how long until the next item airs.
  $('now-left').textContent = c && !c.isLive && Number.isFinite(c.duration) ? t('left', { time: duration(c.duration - c.position) }) : '';
  const pct = c?.duration ? Math.min(100, (c.position / c.duration) * 100) : 0;
  $('progress-bar').style.width = `${pct}%`;
  renderSeek(c);

  const id = c ? youtubeId(c.url) : null;
  const thumb = $('thumb');
  if (id) {
    const src = `https://i.ytimg.com/vi/${encodeURIComponent(id)}/mqdefault.jpg`;
    if (thumb.getAttribute('src') !== src) thumb.src = src;
  }
  thumb.hidden = !id;

  $('playpause-icon').setAttribute('href', !c || s.paused ? '#i-play' : '#i-pause');
  $('playpause-label').textContent = t(!c ? 'start' : s.paused ? 'resume' : 'pause');
  $('playpause').disabled = !c && s.queue.length === 0;
  $('skip').disabled = !c || (c.radio && s.queue.length === 0) || !(isAdmin() || isMine(c));
  $('stop').disabled = !c && s.queue.length === 0;
  if (document.activeElement !== $('volume')) {
    $('volume').value = s.volume;
    $('volume-value').textContent = s.volume;
  }
}

// Seeking: click or tap the bar, or arrow keys on it. Admins, or your own song.
function canSeek(c) {
  return Boolean(c?.seekable) && (isAdmin() || isMine(c));
}

function renderSeek(c) {
  const seek = $('seek');
  const on = canSeek(c);
  seek.classList.toggle('is-seekable', on);
  if (!on) {
    for (const a of ['role', 'tabindex', 'aria-label', 'aria-valuemin', 'aria-valuemax', 'aria-valuenow', 'aria-valuetext']) seek.removeAttribute(a);
    return;
  }
  seek.setAttribute('role', 'slider');
  seek.tabIndex = 0;
  seek.setAttribute('aria-label', t('position'));
  seek.setAttribute('aria-valuemin', '0');
  seek.setAttribute('aria-valuemax', String(Math.floor(c.duration)));
  seek.setAttribute('aria-valuenow', String(Math.floor(c.position)));
  seek.setAttribute('aria-valuetext', t('positionOf', { time: duration(c.position), length: duration(c.duration) }));
}

async function seekTo(position) {
  const c = state?.current;
  if (!canSeek(c)) return;
  const result = await api('POST', '/api/seek', { position: Math.max(0, Math.min(c.duration - 1, position)) });
  if (!result.ok) showResult(errorText(result), true);
}

$('seek').addEventListener('click', (e) => {
  const c = state?.current;
  if (!canSeek(c)) return;
  const box = $('seek').getBoundingClientRect();
  seekTo(((e.clientX - box.left) / box.width) * c.duration);
});

$('seek').addEventListener('keydown', (e) => {
  const c = state?.current;
  if (!canSeek(c)) return;
  const step = { ArrowLeft: -10, ArrowRight: 10, PageDown: -60, PageUp: 60 }[e.key];
  if (e.key === 'Home') seekTo(0);
  else if (step) seekTo(c.position + step);
  else return;
  e.preventDefault();
});

function renderOrder(s) {
  const { times, end } = airTimes(s);
  const body = $('order');
  const keys = `${me?.role}|${me?.uid}\n${s.queue.map((q, i) => `${i}|${q.url}`).join('\n')}`;
  if (body.dataset.keys !== keys) {
    const before = rowPositions(body);
    body.dataset.keys = keys;
    const seen = new Map();
    body.replaceChildren(...s.queue.map((q, i) => {
      const n = (seen.get(q.url) ?? 0) + 1;
      seen.set(q.url, n);
      return row(q, i + 1, `${q.url}#${n}`);
    }));
    animateRows(body, before);
  }
  // Air times move every second; update them in place.
  [...body.children].forEach((tr, i) => {
    const cell = tr.querySelector('.c-time');
    const time = times[i];
    cell.textContent = time ? clock(time) : '—';
    cell.classList.toggle('is-unknown', !time);
  });

  $('order-empty').hidden = s.queue.length > 0;
  $('order-empty').textContent = t(s.radio ? 'queueEmptyRadio' : 'queueEmpty');
  const summary = $('schedule-summary');
  if (s.queue.length) {
    const total = s.queue.reduce((sum, q) => sum + (q.duration || 0), 0);
    const parts = [
      t(s.queue.length === 1 ? 'track' : 'tracks', { count: s.queue.length }),
      t('total', { duration: duration(total) }),
    ];
    if (end) parts.push(t('ends', { time: clock(end) }));
    if (s.radio) parts.push(t('thenRadio'));
    summary.replaceChildren(...parts.map((p) => Object.assign(document.createElement('span'), { textContent: p })));
  } else {
    summary.replaceChildren();
  }
  $('shuffle').disabled = s.queue.length < 2;
  $('clear').disabled = s.queue.length === 0;
  for (const b of document.querySelectorAll('[data-loop]')) b.setAttribute('aria-checked', String(b.dataset.loop === s.loop));
}

function row(q, position, key) {
  const tr = document.createElement('tr');
  tr.dataset.key = key;
  const cell = (cls) => Object.assign(document.createElement('td'), { className: cls });
  const time = cell('c-time');
  const track = cell('c-track');
  const title = Object.assign(document.createElement('a'), { className: 'title', href: q.url, target: '_blank', rel: 'noopener noreferrer', textContent: q.title });
  track.append(title);
  const len = cell('c-len');
  len.textContent = q.isLive ? t('live') : duration(q.duration);
  const by = cell('c-by');
  by.textContent = q.requestedBy ?? '';
  const x = cell('c-x');
  const remove = Object.assign(document.createElement('button'), { className: 'remove', type: 'button' });
  remove.setAttribute('aria-label', `${t('remove')}: ${q.title}`);
  remove.append(icon('remove'));
  remove.hidden = !(isAdmin() || isMine(q));
  tr.classList.toggle('is-mine', isMine(q));
  remove.addEventListener('click', async () => {
    remove.disabled = true;
    const result = await api('POST', '/api/remove', { index: position, url: q.url });
    if (!result.ok) {
      remove.disabled = false;
      showResult(errorText(result), true);
    }
  });
  x.append(remove);
  tr.append(time, track, len, by, x);
  return tr;
}

// The one moving part: when the running order changes, rows slide to their new slot.
function rowPositions(body) {
  return new Map([...body.children].map((tr) => [tr.dataset.key, tr.getBoundingClientRect().top]));
}

function animateRows(body, before) {
  if (reducedMotion.matches || before.size === 0) return;
  for (const tr of body.children) {
    const old = before.get(tr.dataset.key);
    if (old === undefined) continue;
    const delta = old - tr.getBoundingClientRect().top;
    if (!delta) continue;
    tr.animate([{ transform: `translateY(${delta}px)` }, { transform: 'none' }], { duration: 420, easing: 'cubic-bezier(.16, 1, .3, 1)' });
  }
}

let radioKey = '';
function renderRadio(s) {
  const panel = $('radio-panel');
  panel.classList.toggle('is-unused', s.stations.length === 0 && !s.radio);
  const select = $('radio-select');
  const custom = s.radio && !s.stations.includes(s.radio.name) ? s.radio.name : null; // set from chat by address
  const key = `${lang}|${s.stations.join('\n')}|${custom}`;
  if (key !== radioKey) {
    radioKey = key;
    const option = (value, label, disabled = false) => Object.assign(document.createElement('option'), { value, textContent: label, disabled });
    select.replaceChildren(option('', t('radioOff')), ...s.stations.map((n) => option(n, n)), ...(custom ? [option('', custom, true)] : []));
  }
  if (document.activeElement !== select) {
    if (custom) select.selectedIndex = select.options.length - 1;
    else select.value = s.radio?.name ?? '';
  }
}

$('radio-select').addEventListener('change', async (e) => {
  const result = await api('POST', '/api/radio', { station: e.target.value || null });
  if (!result.ok) showResult(errorText(result), true);
});

function render(s) {
  state = s;
  if (s.lang && s.lang !== lang && STRINGS[s.lang]) {
    lang = s.lang;
    applyStrings();
  }
  renderBar(s);
  renderOnAir(s);
  renderOrder(s);
  renderRadio(s);
  if (s.halted && !$('request-result').textContent) showResult(t('halted'), true);
}

// --- controls -------------------------------------------------------------------------------

$('playpause').addEventListener('click', () => api('POST', state?.paused || !state?.current ? '/api/resume' : '/api/pause'));
$('skip').addEventListener('click', () => api('POST', '/api/skip'));
$('stop').addEventListener('click', () => api('POST', '/api/stop'));
$('shuffle').addEventListener('click', () => api('POST', '/api/shuffle'));
$('clear').addEventListener('click', () => {
  if (state && window.confirm(t('clearConfirm', { count: state.queue.length }))) api('POST', '/api/clear');
});
for (const b of document.querySelectorAll('[data-loop]')) {
  b.addEventListener('click', () => api('POST', '/api/loop', { mode: b.dataset.loop }));
}

let volumeTimer = null;
$('volume').addEventListener('input', (e) => {
  $('volume-value').textContent = e.target.value;
  clearTimeout(volumeTimer);
  volumeTimer = setTimeout(() => api('POST', '/api/volume', { volume: Number(e.target.value) }), 250);
});

function showResult(text, kind = false) {
  const el = $('request-result');
  el.textContent = text;
  el.classList.toggle('is-error', kind === true);
  el.classList.toggle('is-working', kind === 'working');
}

function busy(on) {
  for (const id of ['add', 'play-next', 'search']) $(id).disabled = on;
}

async function requestSong(query, next) {
  if (!query.trim()) return showResult(t('errors.empty'), true);
  showResult(t('working'), 'working');
  busy(true);
  const wasIdle = !state?.current;
  const result = await api('POST', '/api/play', { query, next });
  busy(false);
  if (!result.ok) return showResult(errorText(result), true);
  $('query').value = '';
  $('results').hidden = true;
  const skipped = (result.tooLong ? t('skippedLong', { count: result.tooLong }) : '')
    + (result.limited ? t('limitedNote', { count: result.limited, max: result.max }) : '');
  if (result.added.length > 1 || result.limited) {
    const from = result.playlistTitle ? t('from', { name: result.playlistTitle }) : '';
    return showResult(t('addedMany', { count: result.added.length, from }) + skipped);
  }
  const title = result.added[0];
  if (wasIdle) return showResult(t('addedNow', { title }));
  // Tell people when it airs; the next state update has the new running order.
  setTimeout(() => {
    const idx = (result.position ?? 1) - 1;
    const time = state ? airTimes(state).times[idx] : null;
    showResult(time ? t('added', { title, time: clock(time) }) : t('addedAt', { title, position: result.position }));
  }, 400);
  return undefined;
}

$('request-form').addEventListener('submit', (e) => {
  e.preventDefault();
  requestSong($('query').value, false);
});
$('play-next').addEventListener('click', () => requestSong($('query').value, true));

$('search').addEventListener('click', async () => {
  const query = $('query').value.trim();
  if (!query) return showResult(t('errors.empty'), true);
  showResult(t('searching'), 'working');
  busy(true);
  const result = await api('POST', '/api/search', { query });
  busy(false);
  if (!result.ok) return showResult(errorText(result), true);
  showResult(result.results.length ? '' : t('errors.noResults'), !result.results.length);
  const list = $('results');
  list.replaceChildren(...result.results.map((r) => {
    const li = document.createElement('li');
    const title = Object.assign(document.createElement('span'), { className: 'title', textContent: r.title });
    const len = Object.assign(document.createElement('span'), { className: 'len', textContent: r.isLive ? t('live') : duration(r.duration) });
    const add = Object.assign(document.createElement('button'), { type: 'button', className: 'btn small' });
    add.append(icon('add'), Object.assign(document.createElement('span'), { textContent: t('add') }));
    add.setAttribute('aria-label', `${t('add')}: ${r.title}`);
    add.addEventListener('click', () => requestSong(r.url, false));
    li.append(title, len, add);
    return li;
  }));
  list.hidden = result.results.length === 0;
  return undefined;
});

// --- log ------------------------------------------------------------------------------------

function logLine(entry) {
  const li = document.createElement('li');
  li.className = entry.level;
  const time = document.createElement('time');
  time.dateTime = entry.at;
  time.textContent = new Date(entry.at).toLocaleTimeString(lang, { hour: '2-digit', minute: '2-digit', second: '2-digit' });
  li.append(time, ` ${entry.text}`);
  return li;
}

function scrollLogToEnd() {
  const list = $('log-lines');
  list.scrollTop = list.scrollHeight;
}

function appendLog(entry) {
  const list = $('log-lines');
  const atBottom = list.scrollTop + list.clientHeight >= list.scrollHeight - 8;
  list.append(logLine(entry));
  while (list.children.length > 300) list.firstChild.remove();
  if (atBottom || !$('log-lines').closest('.log').classList.contains('is-open')) scrollLogToEnd();
}

$('log-toggle').addEventListener('click', () => {
  const panel = $('log-lines').closest('.log');
  const open = panel.classList.toggle('is-open');
  $('log-toggle').setAttribute('aria-expanded', String(open));
  $('log-toggle').textContent = t(open ? 'logLess' : 'logMore');
  scrollLogToEnd();
});

async function loadLog() {
  const lines = await api('GET', '/api/logs');
  if (!Array.isArray(lines)) return;
  $('log-lines').replaceChildren(...lines.slice(-300).map(logLine));
  scrollLogToEnd();
}

// --- start ----------------------------------------------------------------------------------

function connectEvents() {
  events?.close();
  events = new EventSource('/api/events');
  events.addEventListener('state', (e) => render(JSON.parse(e.data)));
  events.addEventListener('log', (e) => appendLog(JSON.parse(e.data)));
  events.onerror = async () => {
    // EventSource retries by itself; only step in when the session is gone.
    const session = await api('GET', '/api/session');
    if (session.loggedIn === false) showLogin();
  };
}

// The station clock: air times read against it.
const narrow = window.matchMedia('(max-width: 480px)');
function tickClock() {
  const now = new Date();
  $('clock').dateTime = now.toISOString();
  // Seconds add nothing at a glance on a phone, and the bar needs the room for the name.
  const opts = narrow.matches ? { hour: '2-digit', minute: '2-digit' } : { hour: '2-digit', minute: '2-digit', second: '2-digit' };
  $('clock').textContent = now.toLocaleTimeString(lang, opts);
}
setInterval(tickClock, 1000);

/** Admin-only controls are hidden for listeners; the server enforces the same rules. */
function applyRole() {
  for (const el of document.querySelectorAll('[data-admin]')) el.hidden = !isAdmin();
  $('me').hidden = !me?.name;
  $('me').textContent = me?.name ?? '';
  $('logout').title = me?.name ? t('signedInAs', { name: me.name }) : '';
}

async function startApp(session) {
  session ??= await api('GET', '/api/session');
  if (!session.loggedIn) return showLogin();
  me = session.user;
  applyRole();
  tickClock();
  $('login').hidden = true;
  $('app').hidden = false;
  connectEvents();
  if (isAdmin()) loadLog();
  return undefined;
}

(async () => {
  const session = await api('GET', '/api/session');
  if (session.lang && STRINGS[session.lang]) lang = session.lang;
  applyStrings();
  if (session.loggedIn) startApp(session);
  else showLogin();
})();
