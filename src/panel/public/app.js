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
  zh: {
    passwordLabel: '面板密码', signIn: '登录', signOut: '退出登录',
    themeDark: '切换到深色主题', themeLight: '切换到浅色主题',
    passwordHint: '密码会在机器人首次启动时输出在日志中，也可以通过 PANEL_PASSWORD 设置。',
    wrongPassword: '密码不正确。', tooManyAttempts: '尝试次数过多，请几分钟后再试。',
    nicknameLabel: '你的 TeamSpeak 昵称', sendCode: '发送验证码',
    sendCodeHint: 'Mendil 会通过 TeamSpeak 私聊向你发送验证码，你需要先加入服务器。',
    codeLabel: 'Mendil 发送给 {name} 的验证码', otherNickname: '使用其他昵称',
    usePassword: '使用面板密码登录', useTeamspeak: '使用 TeamSpeak 登录',
    teamspeakOfflineHint: 'Mendil 当前未连接到 TeamSpeak，仅可使用面板密码登录。',
    signedInAs: '已登录为 {name}',
    lampOn: '正在播出', lampPaused: '已暂停', lampOff: '未播出', lampOffline: '无信号',
    nothingPlaying: '当前没有正在播放的内容', requestedBy: '由 {name} 点播', live: '直播', left: '剩余 {time}',
    pause: '暂停', resume: '继续', start: '开始', skip: '跳过', stop: '停止', volume: '音量',
    runningOrder: '播放列表', colTime: '播出时间', colTrack: '曲目', colLength: '时长', colBy: '点播人',
    tracks: '{count} 首曲目', track: '1 首曲目', total: '总计 {duration}', ends: '结束于 {time}',
    shuffle: '随机排序', clear: '清空', clearConfirm: '确定要从播放列表中移除全部 {count} 首曲目吗？', remove: '移除',
    queueEmpty: '暂无排期。来自面板和 TeamSpeak 聊天的点歌会显示在这里。',
    requestLabel: '点歌', requestPlaceholder: 'YouTube 或 Spotify 链接，或歌曲名称',
    play: '加入队列', playNext: '下一首播放', searchButton: '搜索', add: '添加',
    working: '正在获取…', searching: '正在搜索…',
    added: '已添加“{title}”，预计于 {time} 播出。', addedAt: '已将“{title}”添加到第 {position} 位。',
    addedNow: '即将播出“{title}”。', addedMany: '已添加 {count} 首曲目{from}。',
    from: '（来自“{name}”）', skippedLong: '（已跳过 {count} 首过长曲目）',
    loop: '循环', loopOff: '关闭', loopOne: '单曲', loopAll: '列表',
    radio: '电台', radioOff: '关闭', radioHint: '队列为空时自动播放，新的点歌会中断电台。',
    radioBy: '电台：{name}', thenRadio: '随后播放电台', lampWaiting: '暂无听众',
    position: '进度', positionOf: '{time} / {length}',
    limitedNote: '（已略过 {count} 首：每人最多 {max} 首）',
    queueEmptyRadio: '暂无排期，电台正在播放。来自面板和 TeamSpeak 聊天的点歌会中断电台。',
    log: '日志', logMore: '展开更多', logLess: '收起',
    connected: '位于 {channel}', connectedNoName: '已连接', disconnected: '未连接', reconnecting: '自 {time} 起正在重连',
    engineClassic: '经典引擎', engineNative: '原生引擎', halted: '由于连续出错，播放已停止。点击继续以重试。',
    errors: {
      empty: '请输入链接或搜索关键词。', queueFull: '播放队列已满。', busy: 'Mendil 正在处理其他请求，请稍后再试。',
      blockedUrl: '该地址位于内网，Mendil 无法打开。',
      youtubeBlocked: 'YouTube 拒绝了此服务器的请求。请参阅文档中的“YouTube blocks”页面。',
      spotifyRefused: 'Spotify 未返回此链接的内容。可能是链接有误，或 Spotify 不向此服务器提供服务（部分国家和网络受限）。',
      notFound: '无法播放：{reason}', tooLong: '该曲目超过了服务器允许的最大时长。', noResults: '未找到结果。',
      nothingPlaying: '当前没有正在播放的内容。', notPaused: '当前没有暂停的播放。', queueChanged: '播放列表已变更，请重试。',
      offline: '无法连接到 Mendil，机器人是否正在运行？', generic: '操作失败（{error}）。',
      adminOnly: '仅管理员可执行此操作。', notYours: '你只能跳过或移除自己点播的歌曲。',
      notOnline: '服务器上没有该昵称的用户，请检查拼写或先加入服务器。',
      notAllowed: '你没有权限使用此机器人。', codeRecentlySent: '刚刚已发送过验证码，请查看你的 TeamSpeak 聊天或等待半分钟后再试。',
      unknownStation: '该电台不在 RADIO_STATIONS 中。',
      userLimit: '你已有 {max} 首歌曲在等待播放，请等其中一首播放后再点播。',
      notSeekable: '直播和电台不支持进度跳转。',
      wrongCode: '验证码不匹配。', codeExpired: '验证码已过期，请重新获取。',
      teamspeakOffline: 'Mendil 当前未连接到 TeamSpeak，请使用面板密码登录。',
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
