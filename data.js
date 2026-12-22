// ==========================================
// data.js - 多言語辞書・定数・チャンクデータ
// ==========================================

// ==========================================
// 2. Guide I18N (5 Languages) & Target Language Meta
// ==========================================
const UI_I18N = {
  ja: {
    promptLang: '日本語',
    appTitle: 'チャンク文構築スタジオ',
    appSubtitle: 'S・V・O・C チャンク構築＆制限時間付き会話モード',
    guideLabel: 'ガイド',
    builderMode: '🛠 文構築モード',
    convMode: '🗣️ 会話モード',
    phrasebook: '🔖 保存帳',
    convBadge: '🗣️ 会話モード設定',
    convHint: 'AI翻訳は使用不可。下のチャンク選択または直接入力で返答してください',
    statusIdle: '待機中',
    statusActive: '進行中',
    statusDone: '完了',
    orderLabel: '① 順番（先攻 / 後攻）',
    orderFirst: '先攻（自分から）',
    orderSecond: '後攻（AIから）',
    turnsLabel: '② 会話のターン数（1〜10ターン）',
    turnsUnit: 'ターン',
    timeLabel: '③ 返答制限時間（秒）',
    timeUnit: '秒',
    turnProgress: 'ターン進行',
    timerLimitPrefix: '制限',
    timerSecUnit: '秒',
    timerRemainingPrefix: '残り',
    convStart: '▶ 会話を開始',
    convReset: '↺ リセット',
    convLogTitle: '💬 会話ログ',
    convLogHint: '🔊 で各セリフを再生できます',
    convLogIdleEmpty: '「会話を開始」を押すと対話が始まります。',
    convLogActiveEmpty: '会話を開始しました。最初のメッセージを送ってください。',
    convDirectLabel: '✍️ 自分の返答を直接入力（AI翻訳なし・チャンク併用可）',
    convDirectPlaceholder: 'チャンクで組んだ文が自動反映されます。直接タイピングして編集・入力も可能です',
    convTimeoutNotice: '⏰ 制限時間になりました！入力またはチャンク選択を完了して送信してください。',
    convSend: '📤 返答を送信',
    sec1Title: '組み立てた文',
    sec1Hint: '（クリックで削除・前後入れ替え）',
    undo: '↩ 1つ戻す',
    clear: '🗑 クリア',
    copy: '📋 コピー',
    emptyBoard: '下の S・V・O・C カードをクリックするか、「自由入力スロット」に文を入れて作りましょう',
    previewLabel: '完成プレビュー＆ガイド訳',
    previewEmpty: '下のブロックをクリックして文を作ってみましょう',
    previewSubEmpty: 'ガイド訳がここに表示されます',
    speak: '🔊 読み上げ',
    slow: 'ゆっくり',
    aiCheck: '✨ AI自然さ添削',
    aiReply: '💬 返事を作成',
    svocDecompose: '🧩 SVOC分解して登録',
    save: '★ 保存',
    slotBadge: '自由入力スロット',
    slotDesc: '言いたい文を入力 → 文脈に合う表現へAI変換して追加',
    slotExampleHint: '例：「ラーメンを食べる」「東京に行く」「コーヒーを飲む」などを入力',
    slotPlaceholder: '例：昨日は夜にカレーを食べました',
    translateBtn: '✨ 翻訳して追加',
    quickCandLabel: '⚡ ワンクリック候補:',
    convNoAiNotice: '🚫 会話モード中はAI翻訳が利用できません。下の <b>S / V / O / C チャンク</b> をクリックするか、上の入力欄に<b>ご自身で文を入力</b>してください。',
    sec2Title: 'チャンク（一句）を選んでクリック',
    sec2Hint: '（クリックで追加＆音声読み上げ）',
    colHeaders: {
      S: '主語・導入',
      V: '動詞・述語',
      O: '目的語・対象',
      C: '補語・時・場所'
    },
    legendS: 'S 主語・導入',
    legendV: 'V 動詞・述語',
    legendO: 'O 目的語・対象',
    legendC: 'C 補語・修飾',
    addChunkBtn: '＋ 追加',
    customBadge: '自作',
    emptyPhrasebook: '保存されたフレーズはありません。',
    deleteBtn: '削除',
    toastCopied: '文をコピーしました',
    toastSaved: '保存帳に追加しました',
    toastNoAiInConv: '会話モードではAI翻訳を利用できません'
  },
  en: {
    promptLang: 'English',
    appTitle: 'Chunk Sentence Studio',
    appSubtitle: 'S·V·O·C Chunk Builder & Timed Conversation Mode',
    guideLabel: 'Guide',
    builderMode: '🛠 Builder',
    convMode: '🗣️ Conversation',
    phrasebook: '🔖 Saved',
    convBadge: '🗣️ Conversation Settings',
    convHint: 'AI translation disabled. Reply using chunks below or type directly',
    statusIdle: 'Idle',
    statusActive: 'Active',
    statusDone: 'Done',
    orderLabel: '① Turn Order (First / Second)',
    orderFirst: 'First (You start)',
    orderSecond: 'Second (AI starts)',
    turnsLabel: '② Number of Turns (1–10)',
    turnsUnit: 'turns',
    timeLabel: '③ Response Time Limit (sec)',
    timeUnit: 'sec',
    turnProgress: 'Turns',
    timerLimitPrefix: 'Limit',
    timerSecUnit: 's',
    timerRemainingPrefix: 'Left',
    convStart: '▶ Start Chat',
    convReset: '↺ Reset',
    convLogTitle: '💬 Conversation Log',
    convLogHint: 'Tap 🔊 to play any line',
    convLogIdleEmpty: 'Press "Start Chat" to begin the conversation.',
    convLogActiveEmpty: 'Conversation started. Send your first message.',
    convDirectLabel: '✍️ Type Your Reply Directly (No AI translation · Mix with chunks)',
    convDirectPlaceholder: 'Chunks sync here automatically. You can also type or edit directly.',
    convTimeoutNotice: '⏰ Time is up! Finish your input or chunk selection and send.',
    convSend: '📤 Send Reply',
    sec1Title: 'Built Sentence',
    sec1Hint: '(Click to remove or reorder)',
    undo: '↩ Undo',
    clear: '🗑 Clear',
    copy: '📋 Copy',
    emptyBoard: 'Click S·V·O·C cards below or type in the free-input slot to build a sentence',
    previewLabel: 'Preview & Guide Meaning',
    previewEmpty: 'Click blocks below to start building a sentence',
    previewSubEmpty: 'Guide translations will appear here',
    speak: '🔊 Speak',
    slow: 'Slow',
    aiCheck: '✨ AI Polish',
    aiReply: '💬 Replies',
    svocDecompose: '🧩 Parse S·V·O·C',
    save: '★ Save',
    slotBadge: 'Free Input Slot',
    slotDesc: 'Enter what you want to say → Convert into context-fit phrasing with AI',
    slotExampleHint: 'e.g., "eat ramen", "go to Tokyo", "drink coffee"',
    slotPlaceholder: 'e.g., I ate curry last night',
    translateBtn: '✨ Translate & Add',
    quickCandLabel: '⚡ Quick picks:',
    convNoAiNotice: '🚫 AI translation is disabled in Conversation Mode. Click <b>S / V / O / C chunks</b> below or <b>type your reply</b> above.',
    sec2Title: 'Pick a Chunk to Add',
    sec2Hint: '(Click to add & speak)',
    colHeaders: {
      S: 'Subject / Intro',
      V: 'Verb / Predicate',
      O: 'Object / Target',
      C: 'Comp / Time / Place'
    },
    legendS: 'S Subject',
    legendV: 'V Verb',
    legendO: 'O Object',
    legendC: 'C Complement',
    addChunkBtn: '＋ Add',
    customBadge: 'Custom',
    emptyPhrasebook: 'No saved phrases yet.',
    deleteBtn: 'Delete',
    toastCopied: 'Copied sentence',
    toastSaved: 'Saved to phrasebook',
    toastNoAiInConv: 'AI translation is unavailable in Conversation Mode'
  },
  ko: {
    promptLang: '한국어',
    appTitle: '청크 문장 스튜디오',
    appSubtitle: 'S·V·O·C 청크 조합 및 제한 시간 대화 모드',
    guideLabel: '가이드',
    builderMode: '🛠 문장 만들기',
    convMode: '🗣️ 대화 모드',
    phrasebook: '🔖 저장함',
    convBadge: '🗣️ 대화 모드 설정',
    convHint: 'AI 번역 불가. 아래 청크를 누르거나 직접 입력해서 답장하세요',
    statusIdle: '대기 중',
    statusActive: '진행 중',
    statusDone: '완료',
    orderLabel: '① 순서 (선공 / 후공)',
    orderFirst: '선공 (내가 먼저)',
    orderSecond: '후공 (AI가 먼저)',
    turnsLabel: '② 대화 턴 수 (1~10턴)',
    turnsUnit: '턴',
    timeLabel: '③ 응답 제한 시간 (초)',
    timeUnit: '초',
    turnProgress: '턴 진행',
    timerLimitPrefix: '제한',
    timerSecUnit: '초',
    timerRemainingPrefix: '남음',
    convStart: '▶ 대화 시작',
    convReset: '↺ 초기화',
    convLogTitle: '💬 대화 기록',
    convLogHint: '🔊 버튼으로 문장을 들을 수 있습니다',
    convLogIdleEmpty: '"대화 시작"을 누르면 대화가 시작됩니다.',
    convLogActiveEmpty: '대화가 시작되었습니다. 첫 메시지를 보내세요.',
    convDirectLabel: '✍️ 답장 직접 입력 (AI 번역 없음 · 청크 병행 가능)',
    convDirectPlaceholder: '청크로 만든 문장이 자동 반영됩니다. 직접 입력 및 수정도 가능합니다.',
    convTimeoutNotice: '⏰ 제한 시간이 지났습니다! 입력 또는 청크 선택을 마치고 전송하세요.',
    convSend: '📤 답장 전송',
    sec1Title: '만든 문장',
    sec1Hint: '(클릭해서 삭제·순서 변경)',
    undo: '↩ 되돌리기',
    clear: '🗑 지우기',
    copy: '📋 복사',
    emptyBoard: '아래 S·V·O·C 카드를 누르거나 자유 입력란에 문장을 입력해 보세요',
    previewLabel: '완성 미리보기 및 가이드 뜻',
    previewEmpty: '아래 블록을 눌러 문장을 만들어 보세요',
    previewSubEmpty: '가이드 뜻이 여기에 표시됩니다',
    speak: '🔊 읽기',
    slow: '천천히',
    aiCheck: '✨ AI 자연스러운 표현',
    aiReply: '💬 답장 만들기',
    svocDecompose: '🧩 SVOC 분해 등록',
    save: '★ 저장',
    slotBadge: '자유 입력란',
    slotDesc: '하고 싶은 말을 입력 → 문맥에 맞는 표현으로 AI 변환 후 추가',
    slotExampleHint: '예: "라면 먹기", "도쿄 가기", "커피 마시기" 등 입력',
    slotPlaceholder: '예: 어제 밤에 카레를 먹었어요',
    translateBtn: '✨ 번역 후 추가',
    quickCandLabel: '⚡ 빠른 선택:',
    convNoAiNotice: '🚫 대화 모드에서는 AI 번역을 사용할 수 없습니다. 아래 <b>S / V / O / C 청크</b>를 누르거나 위 입력란에 <b>직접 입력</b>하세요.',
    sec2Title: '청크(구절)를 선택해서 클릭',
    sec2Hint: '(클릭 시 추가 및 음성 재생)',
    colHeaders: {
      S: '주어·도입',
      V: '동사·술어',
      O: '목적어·대상',
      C: '보어·시간·장소'
    },
    legendS: 'S 주어',
    legendV: 'V 동사',
    legendO: 'O 목적어',
    legendC: 'C 보어·수식',
    addChunkBtn: '＋ 추가',
    customBadge: '직접',
    emptyPhrasebook: '저장된 문장이 없습니다.',
    deleteBtn: '삭제',
    toastCopied: '문장을 복사했습니다',
    toastSaved: '저장함에 추가했습니다',
    toastNoAiInConv: '대화 모드에서는 AI 번역을 사용할 수 없습니다'
  },
  zh: {
    promptLang: '简体中文',
    appTitle: '语块造句工作室',
    appSubtitle: 'S·V·O·C 语块组合与限时对话模式',
    guideLabel: '界面语言',
    builderMode: '🛠 造句模式',
    convMode: '🗣️ 对话模式',
    phrasebook: '🔖 收藏本',
    convBadge: '🗣️ 对话模式设置',
    convHint: '不可使用AI翻译。请点击下方语块或直接输入回复',
    statusIdle: '待机中',
    statusActive: '进行中',
    statusDone: '已完成',
    orderLabel: '① 顺序（先手 / 后手）',
    orderFirst: '先手（我先说）',
    orderSecond: '后手（AI先说）',
    turnsLabel: '② 对话回合数（1〜10回合）',
    turnsUnit: '回合',
    timeLabel: '③ 回复限时（秒）',
    timeUnit: '秒',
    turnProgress: '回合进度',
    timerLimitPrefix: '限时',
    timerSecUnit: '秒',
    timerRemainingPrefix: '剩余',
    convStart: '▶ 开始对话',
    convReset: '↺ 重置',
    convLogTitle: '💬 对话记录',
    convLogHint: '点击 🔊 可播放语音',
    convLogIdleEmpty: '点击“开始对话”即可开始练习。',
    convLogActiveEmpty: '对话已开始，请发送第一句话。',
    convDirectLabel: '✍️ 直接输入回复（无AI翻译 · 可与语块并用）',
    convDirectPlaceholder: '选择的语块会自动同步到此处，也可直接输入或修改',
    convTimeoutNotice: '⏰ 时间到！请完成输入或语块选择后发送。',
    convSend: '📤 发送回复',
    sec1Title: '已组合的句子',
    sec1Hint: '（点击删除 · 调整前后顺序）',
    undo: '↩ 撤销',
    clear: '🗑 清空',
    copy: '📋 复制',
    emptyBoard: '点击下方 S·V·O·C 卡片，或在自由输入框中输入内容来造句',
    previewLabel: '完成预览与向导释义',
    previewEmpty: '点击下方语块开始造句吧',
    previewSubEmpty: '向导释义将显示在这里',
    speak: '🔊 朗读',
    slow: '慢速',
    aiCheck: '✨ AI润色检查',
    aiReply: '💬 生成回复',
    svocDecompose: '🧩 SVOC拆解并登录',
    save: '★ 收藏',
    slotBadge: '自由输入框',
    slotDesc: '输入想说的话 → AI转换为符合语境的表达并添加',
    slotExampleHint: '例：“吃拉面”、“去东京”、“喝咖啡”等',
    slotPlaceholder: '例：昨天晚上吃了咖喱',
    translateBtn: '✨ 翻译并添加',
    quickCandLabel: '⚡ 快捷候选:',
    convNoAiNotice: '🚫 对话模式下无法使用AI翻译。请点击下方 <b>S / V / O / C 语块</b> 或在上方输入框<b>自行输入</b>。',
    sec2Title: '选择并点击语块',
    sec2Hint: '（点击添加并朗读）',
    colHeaders: {
      S: '主语·引导',
      V: '动词·谓语',
      O: '宾语·对象',
      C: '补语·时间·地点'
    },
    legendS: 'S 主语',
    legendV: 'V 动词',
    legendO: 'O 宾语',
    legendC: 'C 补语·修饰',
    addChunkBtn: '＋ 添加',
    customBadge: '自建',
    emptyPhrasebook: '暂无收藏的句子。',
    deleteBtn: '删除',
    toastCopied: '已复制句子',
    toastSaved: '已添加到收藏本',
    toastNoAiInConv: '对话模式下无法使用AI翻译'
  },
  es: {
    promptLang: 'Español',
    appTitle: 'Estudio de Frases por Bloques',
    appSubtitle: 'Construcción S·V·O·C y Modo Conversación con Límite de Tiempo',
    guideLabel: 'Guía',
    builderMode: '🛠 Constructor',
    convMode: '🗣️ Conversación',
    phrasebook: '🔖 Guardados',
    convBadge: '🗣️ Ajustes de Conversación',
    convHint: 'Traducción IA desactivada. Responde con los bloques o escribe directamente',
    statusIdle: 'En espera',
    statusActive: 'En curso',
    statusDone: 'Completado',
    orderLabel: '① Turno (Primero / Segundo)',
    orderFirst: 'Primero (Tú empiezas)',
    orderSecond: 'Segundo (IA empieza)',
    turnsLabel: '② Número de turnos (1–10)',
    turnsUnit: 'turnos',
    timeLabel: '③ Tiempo límite por respuesta (seg)',
    timeUnit: 'seg',
    turnProgress: 'Progreso',
    timerLimitPrefix: 'Límite',
    timerSecUnit: 's',
    timerRemainingPrefix: 'Quedan',
    convStart: '▶ Iniciar chat',
    convReset: '↺ Reiniciar',
    convLogTitle: '💬 Historial de conversación',
    convLogHint: 'Pulsa 🔊 para escuchar cada frase',
    convLogIdleEmpty: 'Pulsa "Iniciar chat" para comenzar.',
    convLogActiveEmpty: 'Conversación iniciada. Envía tu primer mensaje.',
    convDirectLabel: '✍️ Escribe tu respuesta (Sin traducción IA · Combinable con bloques)',
    convDirectPlaceholder: 'Los bloques se sincronizan aquí. También puedes escribir o editar.',
    convTimeoutNotice: '⏰ ¡Se acabó el tiempo! Termina tu respuesta y envíala.',
    convSend: '📤 Enviar respuesta',
    sec1Title: 'Oración construida',
    sec1Hint: '(Clic para quitar o reordenar)',
    undo: '↩ Deshacer',
    clear: '🗑 Borrar',
    copy: '📋 Copiar',
    emptyBoard: 'Haz clic en las tarjetas S·V·O·C de abajo o usa la entrada libre para crear una frase',
    previewLabel: 'Vista previa y significado guía',
    previewEmpty: 'Haz clic en los bloques de abajo para construir una oración',
    previewSubEmpty: 'Aquí aparecerá el significado guía',
    speak: '🔊 Escuchar',
    slow: 'Lento',
    aiCheck: '✨ Revisar con IA',
    aiReply: '💬 Crear respuestas',
    svocDecompose: '🧩 Desglosar S·V·O·C',
    save: '★ Guardar',
    slotBadge: 'Entrada libre',
    slotDesc: 'Escribe lo que quieres decir → La IA lo adapta al contexto y lo añade',
    slotExampleHint: 'Ej.: "comer ramen", "ir a Tokio", "tomar café"',
    slotPlaceholder: 'Ej.: Anoche comí curry',
    translateBtn: '✨ Traducir y añadir',
    quickCandLabel: '⚡ Opciones rápidas:',
    convNoAiNotice: '🚫 La traducción IA está desactivada en Modo Conversación. Usa los <b>bloques S / V / O / C</b> o <b>escribe tu frase</b> arriba.',
    sec2Title: 'Elige un bloque (clic para añadir)',
    sec2Hint: '(Añade y reproduce voz al hacer clic)',
    colHeaders: {
      S: 'Sujeto / Inicio',
      V: 'Verbo / Predicado',
      O: 'Objeto / Destino',
      C: 'Comp. / Tiempo / Lugar'
    },
    legendS: 'S Sujeto',
    legendV: 'V Verbo',
    legendO: 'O Objeto',
    legendC: 'C Complemento',
    addChunkBtn: '＋ Añadir',
    customBadge: 'Propio',
    emptyPhrasebook: 'No hay frases guardadas.',
    deleteBtn: 'Eliminar',
    toastCopied: 'Oración copiada',
    toastSaved: 'Guardado en favoritos',
    toastNoAiInConv: 'Traducción IA no disponible en Modo Conversación'
  }
};

const LANG_META = {
  ja: { label: '日本語 (Japanese)', speechLang: 'ja-JP' },
  en: { label: '英語 (English)', speechLang: 'en-US' },
  zh: { label: '中国語・簡体字 (Simplified Chinese)', speechLang: 'zh-CN' },
  es: { label: 'スペイン語 (Spanish)', speechLang: 'es-ES' },
  ko: { label: '韓国語 (Korean)', speechLang: 'ko-KR' }
};

const QUICK_JP_CANDIDATES = [
  'ラーメンを食べる',
  'コーヒーを飲む',
  '東京に行く',
  '映画を見る',
  '少し休む'
];

const PROXY_ENDPOINT = 'https://purple-sound-3c23.wasabi-chocolatier.workers.dev';

// ==========================================
// 3. Word-Order & S / V / O / C Dataset
// ==========================================
const COLS_BY_KEY = {
  S: { key: 'S', badge: 'S', badgeBg: 'bg-blue-600 text-white', headerBg: 'bg-blue-50/70 border-blue-200', cardBorder: 'border-blue-200/80 hover:border-blue-400', dotClass: 'bg-blue-500', legendKey: 'legendS' },
  V: { key: 'V', badge: 'V', badgeBg: 'bg-indigo-600 text-white', headerBg: 'bg-indigo-50/70 border-indigo-200', cardBorder: 'border-indigo-200/80 hover:border-indigo-400', dotClass: 'bg-indigo-500', legendKey: 'legendV' },
  O: { key: 'O', badge: 'O', badgeBg: 'bg-emerald-600 text-white', headerBg: 'bg-emerald-50/70 border-emerald-200', cardBorder: 'border-emerald-200/80 hover:border-emerald-400', dotClass: 'bg-emerald-500', legendKey: 'legendO' },
  C: { key: 'C', badge: 'C', badgeBg: 'bg-amber-500 text-white', headerBg: 'bg-amber-50/70 border-amber-200', cardBorder: 'border-amber-200/80 hover:border-amber-400', dotClass: 'bg-amber-400', legendKey: 'legendC' }
};

const WORD_ORDER_BY_LANG = {
  ja: ['S', 'O', 'C', 'V'],
  ko: ['S', 'O', 'C', 'V'],
  en: ['S', 'V', 'O', 'C'],
  zh: ['S', 'V', 'O', 'C'],
  es: ['S', 'V', 'O', 'C']
};

const DEFAULT_TABS = {
  want: {
    label: {
      ja: "～したい (S + want...)",
      en: "Want to (S + want...)",
      ko: "~하고 싶다 (S + want...)",
      zh: "想要做某事 (S + want...)",
      es: "Querer hacer (S + want...)"
    },
    ja: {
      S: [
        { text: "私は", sub: { ja: "私（丁寧・基本）", en: "I (polite / standard)", ko: "저는 / 나는", zh: "我", es: "Yo" } },
        { text: "僕は", sub: { ja: "僕（男性・やわらかめ）", en: "I (casual / masculine)", ko: "나는 (남성적·부드러움)", zh: "我（偏男性·柔和）", es: "Yo (informal)" } },
        { text: "私たちは", sub: { ja: "私たち", en: "We", ko: "우리는", zh: "我们", es: "Nosotros/as" } },
        { text: "あの人は", sub: { ja: "あの人", en: "That person", ko: "그 사람은", zh: "那个人", es: "Esa persona" } },
        { text: "もしよければ、", sub: { ja: "もしよければ（前置き）", en: "If you don't mind (intro)", ko: "괜찮다면 (도입)", zh: "如果方便的话", es: "Si te parece bien" } }
      ],
      V: [
        { text: "食べたいです。", sub: { ja: "〜したいです（食べる）", en: "want to eat", ko: "먹고 싶어요", zh: "想吃", es: "quiero comer" } },
        { text: "飲みたいです。", sub: { ja: "〜したいです（飲む）", en: "want to drink", ko: "마시고 싶어요", zh: "想喝", es: "quiero beber" } },
        { text: "行きたいです。", sub: { ja: "〜したいです（行く）", en: "want to go", ko: "가고 싶어요", zh: "想去", es: "quiero ir" } },
        { text: "見たいです。", sub: { ja: "〜したいです（見る）", en: "want to see / watch", ko: "보고 싶어요", zh: "想看", es: "quiero ver" } },
        { text: "買いたいです。", sub: { ja: "〜したいです（買う）", en: "want to buy", ko: "사고 싶어요", zh: "想买", es: "quiero comprar" } },
        { text: "したくないです。", sub: { ja: "〜したくないです", en: "don't want to do", ko: "하고 싶지 않아요", zh: "不想做", es: "no quiero hacer" } }
      ],
      O: [
        { text: "ラーメンを", sub: { ja: "ラーメンを", en: "ramen (object)", ko: "라면을", zh: "拉面", es: "ramen" } },
        { text: "コーヒーを", sub: { ja: "コーヒーを", en: "coffee (object)", ko: "커피를", zh: "咖啡", es: "café" } },
        { text: "東京へ", sub: { ja: "東京へ", en: "to Tokyo", ko: "도쿄로", zh: "去东京", es: "a Tokio" } },
        { text: "映画を", sub: { ja: "映画を", en: "a movie", ko: "영화를", zh: "电影", es: "una película" } },
        { text: "お土産を", sub: { ja: "お土産を", en: "a souvenir", ko: "선물·기념품을", zh: "伴手礼", es: "un recuerdo" } }
      ],
      C: [
        { text: "今日", sub: { ja: "今日", en: "today", ko: "오늘", zh: "今天", es: "hoy" } },
        { text: "明日", sub: { ja: "明日", en: "tomorrow", ko: "내일", zh: "明天", es: "mañana" } },
        { text: "今すぐ", sub: { ja: "今すぐ", en: "right now", ko: "지금 바로", zh: "现在马上", es: "ahora mismo" } },
        { text: "友達と", sub: { ja: "友達と", en: "with a friend", ko: "친구와", zh: "和朋友", es: "con un amigo/a" } },
        { text: "今度の週末に", sub: { ja: "今度の週末に", en: "this weekend", ko: "이번 주말에", zh: "这周末", es: "este fin de semana" } }
      ]
    },
    en: {
      S: [
        { text: "I", sub: { ja: "私は", en: "I", ko: "나는 / 저는", zh: "我", es: "Yo" } },
        { text: "You", sub: { ja: "あなたは", en: "You", ko: "너는 / 당신은", zh: "你", es: "Tú" } },
        { text: "We", sub: { ja: "私たちは", en: "We", ko: "우리는", zh: "我们", es: "Nosotros" } },
        { text: "He", sub: { ja: "彼は", en: "He", ko: "그는", zh: "他", es: "Él" } },
        { text: "She", sub: { ja: "彼女は", en: "She", ko: "그녀는", zh: "她", es: "Ella" } },
        { text: "Do you", sub: { ja: "あなたは〜ですか？", en: "Do you...?", ko: "~하나요?", zh: "你……吗？", es: "¿Tú...?" } }
      ],
      V: [
        { text: "want to", sub: { ja: "〜したい", en: "want to", ko: "~하고 싶다", zh: "想要", es: "querer" } },
        { text: "would like to", sub: { ja: "〜したいのですが(丁寧)", en: "would like to (polite)", ko: "~하고 싶어요(정중)", zh: "想（礼貌）", es: "quisiera (cortés)" } },
        { text: "really want to", sub: { ja: "本当に〜したい", en: "really want to", ko: "정말 ~하고 싶다", zh: "非常想", es: "tener muchas ganas de" } },
        { text: "don't want to", sub: { ja: "〜したくない", en: "don't want to", ko: "~하고 싶지 않다", zh: "不想", es: "no querer" } },
        { text: "wants to", sub: { ja: "〜したがっている", en: "wants to (3rd sg.)", ko: "~하고 싶어 한다", zh: "他/她想", es: "quiere (3ª pers.)" } },
        { text: "want", sub: { ja: "〜が欲しい(名詞の前)", en: "want (a noun)", ko: "~을/를 원한다", zh: "想要（名词前）", es: "querer (sustantivo)" } }
      ],
      O: [
        { text: "eat ramen", sub: { ja: "ラーメンを食べる", en: "eat ramen", ko: "라면을 먹다", zh: "吃拉面", es: "comer ramen" } },
        { text: "drink coffee", sub: { ja: "コーヒーを飲む", en: "drink coffee", ko: "커피를 마시다", zh: "喝咖啡", es: "tomar café" } },
        { text: "go to Tokyo", sub: { ja: "東京に行く", en: "go to Tokyo", ko: "도쿄에 가다", zh: "去东京", es: "ir a Tokio" } },
        { text: "learn Chinese", sub: { ja: "中国語を学ぶ", en: "learn Chinese", ko: "중국어를 배우다", zh: "学中文", es: "aprender chino" } },
        { text: "buy a ticket", sub: { ja: "チケットを買う", en: "buy a ticket", ko: "표를 사다", zh: "买票", es: "comprar un boleto" } },
        { text: "a cup of tea", sub: { ja: "一杯のお茶(名詞)", en: "a cup of tea", ko: "차 한 잔", zh: "一杯茶", es: "una taza de té" } }
      ],
      C: [
        { text: "today", sub: { ja: "今日", en: "today", ko: "오늘", zh: "今天", es: "hoy" } },
        { text: "tomorrow", sub: { ja: "明日", en: "tomorrow", ko: "내일", zh: "明天", es: "mañana" } },
        { text: "right now", sub: { ja: "今すぐ", en: "right now", ko: "지금 바로", zh: "马上", es: "ahora mismo" } },
        { text: "with my friends", sub: { ja: "友達と一緒に", en: "with my friends", ko: "친구들과 함께", zh: "和朋友一起", es: "con mis amigos" } },
        { text: "next weekend", sub: { ja: "今度の週末に", en: "next weekend", ko: "이번 주말에", zh: "下周末", es: "el próximo fin de semana" } },
        { text: "if possible", sub: { ja: "もし可能なら", en: "if possible", ko: "가능하다면", zh: "如果可以的话", es: "si es posible" } }
      ]
    },
    zh: {
      S: [
        { text: "我", pinyin: "wǒ", sub: { ja: "私は", en: "I", ko: "나는 / 저는", zh: "我", es: "Yo" } },
        { text: "你", pinyin: "nǐ", sub: { ja: "あなたは", en: "You", ko: "너는 / 당신은", zh: "你", es: "Tú" } },
        { text: "我们", pinyin: "wǒmen", sub: { ja: "私たちは", en: "We", ko: "우리는", zh: "我们", es: "Nosotros" } },
        { text: "他", pinyin: "tā", sub: { ja: "彼は", en: "He", ko: "그는", zh: "他", es: "Él" } },
        { text: "她", pinyin: "tā", sub: { ja: "彼女は", en: "She", ko: "그녀는", zh: "她", es: "Ella" } },
        { text: "大家", pinyin: "dàjiā", sub: { ja: "みんなは", en: "Everyone", ko: "모두는", zh: "大家", es: "Todos" } }
      ],
      V: [
        { text: "想", pinyin: "xiǎng", sub: { ja: "〜したい", en: "want to", ko: "~하고 싶다", zh: "想要", es: "querer" } },
        { text: "很想", pinyin: "hěn xiǎng", sub: { ja: "本当に〜したい", en: "really want to", ko: "정말 ~하고 싶다", zh: "很想", es: "tener muchas ganas de" } },
        { text: "不想", pinyin: "bù xiǎng", sub: { ja: "〜したくない", en: "don't want to", ko: "~하고 싶지 않다", zh: "不想", es: "no querer" } },
        { text: "要", pinyin: "yào", sub: { ja: "〜したい・欲しい", en: "want / need to", ko: "~하고 싶다·원하다", zh: "要·想", es: "querer / necesitar" } },
        { text: "希望", pinyin: "xīwàng", sub: { ja: "〜を希望する", en: "hope to", ko: "~하기를 바라다", zh: "希望", es: "esperar" } }
      ],
      O: [
        { text: "吃拉面", pinyin: "chī lāmiàn", sub: { ja: "ラーメンを食べる", en: "eat ramen", ko: "라면을 먹다", zh: "吃拉面", es: "comer ramen" } },
        { text: "喝咖啡", pinyin: "hē kāfēi", sub: { ja: "コーヒーを飲む", en: "drink coffee", ko: "커피를 마시다", zh: "喝咖啡", es: "tomar café" } },
        { text: "去东京", pinyin: "qù Dōngjīng", sub: { ja: "東京に行く", en: "go to Tokyo", ko: "도쿄에 가다", zh: "去东京", es: "ir a Tokio" } },
        { text: "学中文", pinyin: "xué Zhōngwén", sub: { ja: "中国語を学ぶ", en: "learn Chinese", ko: "중국어를 배우다", zh: "学中文", es: "aprender chino" } },
        { text: "买票", pinyin: "mǎi piào", sub: { ja: "チケットを買う", en: "buy a ticket", ko: "표를 사다", zh: "买票", es: "comprar un boleto" } }
      ],
      C: [
        { text: "今天", pinyin: "jīntiān", sub: { ja: "今日", en: "today", ko: "오늘", zh: "今天", es: "hoy" } },
        { text: "明天", pinyin: "míngtiān", sub: { ja: "明日", en: "tomorrow", ko: "내일", zh: "明天", es: "mañana" } },
        { text: "现在", pinyin: "xiànzài", sub: { ja: "今", en: "now", ko: "지금", zh: "现在", es: "ahora" } },
        { text: "跟朋友一起", pinyin: "gēn péngyou yīqǐ", sub: { ja: "友達と一緒に", en: "with friends", ko: "친구와 함께", zh: "跟朋友一起", es: "con amigos" } },
        { text: "吗？", pinyin: "ma?", sub: { ja: "〜ですか？", en: "question marker", ko: "~인가요?", zh: "疑问语气词", es: "¿...?" } }
      ]
    },
    es: {
      S: [
        { text: "Yo", sub: { ja: "私は", en: "I", ko: "나는 / 저는", zh: "我", es: "Yo" } },
        { text: "Tú", sub: { ja: "あなたは", en: "You", ko: "너는", zh: "你", es: "Tú" } },
        { text: "Nosotros", sub: { ja: "私たちは", en: "We", ko: "우리는", zh: "我们", es: "Nosotros" } },
        { text: "Él", sub: { ja: "彼は", en: "He", ko: "그는", zh: "他", es: "Él" } },
        { text: "Ella", sub: { ja: "彼女は", en: "She", ko: "그녀는", zh: "她", es: "Ella" } },
        { text: "¿Quieres", sub: { ja: "〜したいですか？", en: "Do you want...?", ko: "~하고 싶어요?", zh: "你想……吗？", es: "¿Quieres...?" } }
      ],
      V: [
        { text: "quiero", sub: { ja: "私は〜したい", en: "I want to", ko: "~하고 싶다", zh: "我想", es: "quiero" } },
        { text: "me gustaría", sub: { ja: "〜したいのですが(丁寧)", en: "I would like to", ko: "~하고 싶어요(정중)", zh: "我很想（礼貌）", es: "me gustaría" } },
        { text: "tengo ganas de", sub: { ja: "〜したい気分だ", en: "I feel like", ko: "~하고 싶은 마음이다", zh: "很想……", es: "tengo ganas de" } },
        { text: "no quiero", sub: { ja: "〜したくない", en: "I don't want to", ko: "~하고 싶지 않다", zh: "我不想", es: "no quiero" } },
        { text: "quiere", sub: { ja: "〜したい(三人称)", en: "he/she wants to", ko: "~하고 싶어 한다", zh: "他/她想", es: "quiere" } }
      ],
      O: [
        { text: "comer ramen", sub: { ja: "ラーメンを食べる", en: "eat ramen", ko: "라면을 먹다", zh: "吃拉面", es: "comer ramen" } },
        { text: "tomar café", sub: { ja: "コーヒーを飲む", en: "drink coffee", ko: "커피를 마시다", zh: "喝咖啡", es: "tomar café" } },
        { text: "ir a Tokio", sub: { ja: "東京へ行く", en: "go to Tokyo", ko: "도쿄로 가다", zh: "去东京", es: "ir a Tokio" } },
        { text: "aprender español", sub: { ja: "スペイン語を学ぶ", en: "learn Spanish", ko: "스페인어를 배우다", zh: "学西班牙语", es: "aprender español" } },
        { text: "comprar un boleto", sub: { ja: "チケットを買う", en: "buy a ticket", ko: "표를 사다", zh: "买票", es: "comprar un boleto" } }
      ],
      C: [
        { text: "hoy.", sub: { ja: "今日", en: "today", ko: "오늘", zh: "今天", es: "hoy" } },
        { text: "mañana.", sub: { ja: "明日", en: "tomorrow", ko: "내일", zh: "明天", es: "mañana" } },
        { text: "ahora mismo.", sub: { ja: "今すぐ", en: "right now", ko: "지금 바로", zh: "马上", es: "ahora mismo" } },
        { text: "con mis amigos.", sub: { ja: "友達と一緒に", en: "with my friends", ko: "친구들과 함께", zh: "和朋友们一起", es: "con mis amigos" } },
        { text: "el próximo fin de semana.", sub: { ja: "今度の週末に", en: "next weekend", ko: "다음 주말에", zh: "下周末", es: "el próximo fin de semana" } }
      ]
    },
    ko: {
      S: [
        { text: "저는", sub: { ja: "私は(丁寧)", en: "I (polite)", ko: "저는(정중)", zh: "我（礼貌）", es: "Yo (cortés)" } },
        { text: "나는", sub: { ja: "私は(カジュアル)", en: "I (casual)", ko: "나는(편한 말)", zh: "我（口语）", es: "Yo (informal)" } },
        { text: "우리는", sub: { ja: "私たちは", en: "We", ko: "우리는", zh: "我们", es: "Nosotros" } },
        { text: "그 사람은", sub: { ja: "その人は", en: "That person", ko: "그 사람은", zh: "那个人", es: "Esa persona" } },
        { text: "그녀는", sub: { ja: "彼女は", en: "She", ko: "그녀는", zh: "她", es: "Ella" } },
        { text: "혹시", sub: { ja: "もしかして(導入)", en: "By any chance", ko: "혹시(도입)", zh: "或许 / 顺便", es: "Por si acaso" } }
      ],
      V: [
        { text: "먹고 싶어요", sub: { ja: "食べたいです", en: "want to eat", ko: "먹고 싶어요", zh: "想吃", es: "quiero comer" } },
        { text: "마시고 싶어요", sub: { ja: "飲みたいです", en: "want to drink", ko: "마시고 싶어요", zh: "想喝", es: "quiero beber" } },
        { text: "가고 싶어요", sub: { ja: "行きたいです", en: "want to go", ko: "가고 싶어요", zh: "想去", es: "quiero ir" } },
        { text: "배우고 싶어요", sub: { ja: "学びたいです", en: "want to learn", ko: "배우고 싶어요", zh: "想学", es: "quiero aprender" } },
        { text: "사고 싶어요", sub: { ja: "買いたいです", en: "want to buy", ko: "사고 싶어요", zh: "想买", es: "quiero comprar" } },
        { text: "안 하고 싶어요", sub: { ja: "したくないです", en: "don't want to do", ko: "안 하고 싶어요", zh: "不想做", es: "no quiero hacer" } }
      ],
      O: [
        { text: "라면을", sub: { ja: "ラーメンを", en: "ramen (object)", ko: "라면을", zh: "拉面", es: "ramen" } },
        { text: "커피를", sub: { ja: "コーヒーを", en: "coffee (object)", ko: "커피를", zh: "咖啡", es: "café" } },
        { text: "서울에", sub: { ja: "ソウルに", en: "to Seoul", ko: "서울에", zh: "去首尔", es: "a Seúl" } },
        { text: "한국어를", sub: { ja: "韓国語を", en: "Korean (object)", ko: "한국어를", zh: "韩语", es: "coreano" } },
        { text: "표를", sub: { ja: "チケットを", en: "a ticket (object)", ko: "표를", zh: "票", es: "un boleto" } },
        { text: "차를 한 잔", sub: { ja: "お茶を一杯", en: "a cup of tea", ko: "차를 한 잔", zh: "一杯茶", es: "una taza de té" } }
      ],
      C: [
        { text: "오늘", sub: { ja: "今日", en: "today", ko: "오늘", zh: "今天", es: "hoy" } },
        { text: "내일", sub: { ja: "明日", en: "tomorrow", ko: "내일", zh: "明天", es: "mañana" } },
        { text: "지금 바로", sub: { ja: "今すぐ", en: "right now", ko: "지금 바로", zh: "马上", es: "ahora mismo" } },
        { text: "친구랑", sub: { ja: "友達と", en: "with a friend", ko: "친구랑", zh: "和朋友", es: "con un amigo/a" } },
        { text: "이번 주말에", sub: { ja: "今度の週末に", en: "this weekend", ko: "이번 주말에", zh: "这周末", es: "este fin de semana" } },
        { text: "괜찮다면", sub: { ja: "もしよければ", en: "if okay", ko: "괜찮다면", zh: "如果方便的话", es: "si está bien" } }
      ]
    }
  },
  basic_svoc: {
    label: {
      ja: "基本表現 (S + V + O + C)",
      en: "Basics (S + V + O + C)",
      ko: "기본 표현 (S + V + O + C)",
      zh: "基础表达 (S + V + O + C)",
      es: "Básicos (S + V + O + C)"
    },
    ja: {
      S: [
        { text: "これは", sub: { ja: "これは", en: "This", ko: "이것은", zh: "这个", es: "Esto" } },
        { text: "それは", sub: { ja: "それは", en: "That", ko: "그것은", zh: "那个", es: "Eso" } },
        { text: "ここは", sub: { ja: "ここは", en: "Here", ko: "여기는", zh: "这里", es: "Aquí" } },
        { text: "この料理は", sub: { ja: "この料理は", en: "This dish", ko: "이 요리는", zh: "这道菜", es: "Este plato" } },
        { text: "私は", sub: { ja: "私は", en: "I", ko: "저는", zh: "我", es: "Yo" } }
      ],
      V: [
        { text: "です。", sub: { ja: "〜です", en: "is / am / are (polite)", ko: "~이에요 / 예요", zh: "是", es: "es / soy" } },
        { text: "があります。", sub: { ja: "〜があります（物・場所）", en: "there is / have (thing)", ko: "~있어요", zh: "有", es: "hay" } },
        { text: "が好きです。", sub: { ja: "〜が好きです", en: "like", ko: "~좋아해요", zh: "喜欢", es: "me gusta" } },
        { text: "と思います。", sub: { ja: "〜と思います", en: "I think", ko: "~생각해요", zh: "我觉得", es: "creo que" } },
        { text: "に見えます。", sub: { ja: "〜に見えます", en: "seems / looks like", ko: "~처럼 보여요", zh: "看起来", es: "parece" } }
      ],
      O: [
        { text: "日本食", sub: { ja: "日本食", en: "Japanese food", ko: "일식", zh: "日本菜", es: "comida japonesa" } },
        { text: "この場所", sub: { ja: "この場所", en: "this place", ko: "이곳", zh: "这个地方", es: "este lugar" } },
        { text: "質問", sub: { ja: "質問", en: "a question", ko: "질문", zh: "问题", es: "una pregunta" } },
        { text: "時間", sub: { ja: "時間", en: "time", ko: "시간", zh: "时间", es: "tiempo" } }
      ],
      C: [
        { text: "とてもおいしい", sub: { ja: "とてもおいしい", en: "very delicious", ko: "아주 맛있어요", zh: "很好吃", es: "muy rico" } },
        { text: "とても便利", sub: { ja: "とても便利", en: "very convenient", ko: "아주 편리해요", zh: "非常方便", es: "muy conveniente" } },
        { text: "おもしろい", sub: { ja: "おもしろい", en: "interesting / fun", ko: "재미있어요", zh: "很有趣", es: "interesante" } },
        { text: "少し忙しい", sub: { ja: "少し忙しい", en: "a little busy", ko: "조금 바빠요", zh: "有点忙", es: "un poco ocupado/a" } },
        { text: "ここに", sub: { ja: "ここに", en: "here", ko: "여기에", zh: "在这里", es: "aquí" } }
      ]
    },
    en: {
      S: [
        { text: "I", sub: { ja: "私は", en: "I", ko: "나는", zh: "我", es: "Yo" } },
        { text: "This", sub: { ja: "これは", en: "This", ko: "이것은", zh: "这个", es: "Esto" } },
        { text: "That", sub: { ja: "あれ・それは", en: "That", ko: "그것은", zh: "那个", es: "Eso" } },
        { text: "It", sub: { ja: "それは", en: "It", ko: "그것은", zh: "它", es: "Ello / Eso" } },
        { text: "The food", sub: { ja: "その料理は", en: "The food", ko: "그 음식은", zh: "那道菜", es: "La comida" } },
        { text: "We", sub: { ja: "私たちは", en: "We", ko: "우리는", zh: "我们", es: "Nosotros" } }
      ],
      V: [
        { text: "am / is / are", sub: { ja: "〜である", en: "am / is / are", ko: "~이다", zh: "是", es: "ser / estar" } },
        { text: "looks", sub: { ja: "〜に見える", en: "looks", ko: "~처럼 보이다", zh: "看起来", es: "parece" } },
        { text: "tastes", sub: { ja: "〜の味がする", en: "tastes", ko: "~맛이 나다", zh: "尝起来", es: "sabe" } },
        { text: "sounds", sub: { ja: "〜のように聞こえる", en: "sounds", ko: "~처럼 들리다", zh: "听起来", es: "suena" } },
        { text: "have", sub: { ja: "〜を持っている", en: "have", ko: "~을/를 가지고 있다", zh: "有", es: "tener" } },
        { text: "like", sub: { ja: "〜が好きだ", en: "like", ko: "~을/를 좋아하다", zh: "喜欢", es: "gustar" } }
      ],
      O: [
        { text: "this place", sub: { ja: "この場所", en: "this place", ko: "이곳", zh: "这个地方", es: "este lugar" } },
        { text: "Japanese food", sub: { ja: "日本食", en: "Japanese food", ko: "일식", zh: "日本菜", es: "comida japonesa" } },
        { text: "a question", sub: { ja: "質問", en: "a question", ko: "질문", zh: "一个问题", es: "una pregunta" } },
        { text: "some time", sub: { ja: "少しの時間", en: "some time", ko: "약간의 시간", zh: "一点时间", es: "algo de tiempo" } },
        { text: "your idea", sub: { ja: "あなたのアイデア", en: "your idea", ko: "당신의 아이디어", zh: "你的想法", es: "tu idea" } }
      ],
      C: [
        { text: "very good", sub: { ja: "とても良い", en: "very good", ko: "아주 좋다", zh: "很好", es: "muy bueno" } },
        { text: "delicious", sub: { ja: "おいしい", en: "delicious", ko: "맛있다", zh: "好吃", es: "delicioso" } },
        { text: "so interesting", sub: { ja: "すごく面白い", en: "so interesting", ko: "정말 재미있다", zh: "很有趣", es: "muy interesante" } },
        { text: "a little busy", sub: { ja: "少し忙しい", en: "a little busy", ko: "조금 바쁘다", zh: "有点忙", es: "un poco ocupado" } },
        { text: "here", sub: { ja: "ここで", en: "here", ko: "여기서", zh: "在这里", es: "aquí" } },
        { text: "very much", sub: { ja: "とても・大いに", en: "very much", ko: "매우 많이", zh: "非常多", es: "mucho" } }
      ]
    },
    zh: {
      S: [
        { text: "我", pinyin: "wǒ", sub: { ja: "私は", en: "I", ko: "나는", zh: "我", es: "Yo" } },
        { text: "这个", pinyin: "zhège", sub: { ja: "これは", en: "This", ko: "이것은", zh: "这个", es: "Esto" } },
        { text: "那个", pinyin: "nàge", sub: { ja: "あれは", en: "That", ko: "그것은", zh: "那个", es: "Eso" } },
        { text: "这里", pinyin: "zhèlǐ", sub: { ja: "ここは", en: "Here", ko: "여기는", zh: "这里", es: "Aquí" } },
        { text: "菜", pinyin: "cài", sub: { ja: "料理は", en: "The dish", ko: "요리는", zh: "菜", es: "El plato" } }
      ],
      V: [
        { text: "是", pinyin: "shì", sub: { ja: "〜である", en: "is / am / are", ko: "~이다", zh: "是", es: "ser / estar" } },
        { text: "觉得", pinyin: "juéde", sub: { ja: "〜と感じる・思う", en: "feel / think", ko: "~라고 느끼다·생각하다", zh: "觉得", es: "sentir / creer" } },
        { text: "有", pinyin: "yǒu", sub: { ja: "〜がある・持っている", en: "have / there is", ko: "~이/가 있다·가지다", zh: "有", es: "tener / haber" } },
        { text: "喜欢", pinyin: "xǐhuan", sub: { ja: "〜が好きだ", en: "like", ko: "~을/를 좋아하다", zh: "喜欢", es: "gustar" } },
        { text: "看起来", pinyin: "kàn qǐlái", sub: { ja: "〜のように見える", en: "looks like", ko: "~처럼 보이다", zh: "看起来", es: "parecer" } }
      ],
      O: [
        { text: "中国菜", pinyin: "Zhōngguócài", sub: { ja: "中華料理", en: "Chinese food", ko: "중화요리", zh: "中国菜", es: "comida china" } },
        { text: "时间", pinyin: "shíjiān", sub: { ja: "時間", en: "time", ko: "시간", zh: "时间", es: "tiempo" } },
        { text: "问题", pinyin: "wèntí", sub: { ja: "質問・問題", en: "question / issue", ko: "질문·문제", zh: "问题", es: "pregunta / problema" } },
        { text: "这个地方", pinyin: "zhège dìfang", sub: { ja: "この場所", en: "this place", ko: "이 장소", zh: "这个地方", es: "este lugar" } }
      ],
      C: [
        { text: "很好吃", pinyin: "hěn hǎochī", sub: { ja: "とてもおいしい", en: "very delicious", ko: "아주 맛있다", zh: "很好吃", es: "muy rico" } },
        { text: "很有意思", pinyin: "hěn yǒuyìsi", sub: { ja: "とても面白い", en: "very interesting", ko: "아주 재미있다", zh: "很有意思", es: "muy interesante" } },
        { text: "非常方便", pinyin: "fēicháng fāngbiàn", sub: { ja: "非常に便利だ", en: "very convenient", ko: "매우 편리하다", zh: "非常方便", es: "muy conveniente" } },
        { text: "太贵了", pinyin: "tài guì le", sub: { ja: "高すぎる", en: "too expensive", ko: "너무 비싸다", zh: "太贵了", es: "demasiado caro" } },
        { text: "一点儿忙", pinyin: "yīdiǎnr máng", sub: { ja: "少し忙しい", en: "a little busy", ko: "조금 바쁘다", zh: "有点忙", es: "un poco ocupado" } }
      ]
    },
    es: {
      S: [
        { text: "Yo", sub: { ja: "私は", en: "I", ko: "나는", zh: "我", es: "Yo" } },
        { text: "Esto", sub: { ja: "これは", en: "This", ko: "이것은", zh: "这个", es: "Esto" } },
        { text: "Eso", sub: { ja: "それは", en: "That", ko: "그것은", zh: "那个", es: "Eso" } },
        { text: "La comida", sub: { ja: "その料理は", en: "The food", ko: "그 음식은", zh: "食物 / 菜", es: "La comida" } },
        { text: "Nosotros", sub: { ja: "私たちは", en: "We", ko: "우리는", zh: "我们", es: "Nosotros" } }
      ],
      V: [
        { text: "es / está", sub: { ja: "〜である／〜にある", en: "is (ser/estar)", ko: "~이다 / ~에 있다", zh: "是 / 在", es: "es / está" } },
        { text: "parece", sub: { ja: "〜に見える", en: "seems / looks", ko: "~처럼 보이다", zh: "看起来", es: "parece" } },
        { text: "tiene", sub: { ja: "〜を持っている", en: "has", ko: "~을/를 가지고 있다", zh: "有", es: "tiene" } },
        { text: "me gusta", sub: { ja: "〜が気に入っている", en: "I like", ko: "~이/가 마음에 들다", zh: "我喜欢", es: "me gusta" } },
        { text: "creo que", sub: { ja: "〜だと思う", en: "I think that", ko: "~라고 생각하다", zh: "我觉得", es: "creo que" } }
      ],
      O: [
        { text: "este lugar", sub: { ja: "この場所", en: "this place", ko: "이곳", zh: "这个地方", es: "este lugar" } },
        { text: "la comida japonesa", sub: { ja: "日本食", en: "Japanese food", ko: "일식", zh: "日本菜", es: "la comida japonesa" } },
        { text: "una pregunta", sub: { ja: "質問", en: "a question", ko: "질문", zh: "一个问题", es: "una pregunta" } },
        { text: "un poco de tiempo", sub: { ja: "少しの時間", en: "a little time", ko: "약간의 시간", zh: "一点时间", es: "un poco de tiempo" } },
        { text: "tu idea", sub: { ja: "あなたのアイデア", en: "your idea", ko: "너의 아이디어", zh: "你的想法", es: "tu idea" } }
      ],
      C: [
        { text: "muy bueno.", sub: { ja: "とても良い", en: "very good", ko: "아주 좋다", zh: "很好", es: "muy bueno" } },
        { text: "delicioso.", sub: { ja: "おいしい", en: "delicious", ko: "맛있다", zh: "好吃", es: "delicioso" } },
        { text: "muy interesante.", sub: { ja: "とても面白い", en: "very interesting", ko: "아주 재미있다", zh: "很有趣", es: "muy interesante" } },
        { text: "un poco ocupado.", sub: { ja: "少し忙しい", en: "a little busy", ko: "조금 바쁘다", zh: "有点忙", es: "un poco ocupado" } },
        { text: "aquí.", sub: { ja: "ここで", en: "here", ko: "여기", zh: "在这里", es: "aquí" } }
      ]
    },
    ko: {
      S: [
        { text: "저는", sub: { ja: "私は", en: "I", ko: "저는", zh: "我", es: "Yo" } },
        { text: "이것은", sub: { ja: "これは", en: "This", ko: "이것은", zh: "这个", es: "Esto" } },
        { text: "그것은", sub: { ja: "それは", en: "That", ko: "그것은", zh: "那个", es: "Eso" } },
        { text: "이 음식은", sub: { ja: "この料理は", en: "This food", ko: "이 음식은", zh: "这盘菜", es: "Esta comida" } },
        { text: "여기는", sub: { ja: "ここは", en: "Here", ko: "여기는", zh: "这里", es: "Aquí" } },
        { text: "우리는", sub: { ja: "私たちは", en: "We", ko: "우리는", zh: "我们", es: "Nosotros" } }
      ],
      V: [
        { text: "이에요 / 예요", sub: { ja: "〜です(指定)", en: "it is (polite)", ko: "~이에요 / 예요", zh: "是（礼貌）", es: "es / soy (cortés)" } },
        { text: "같아요", sub: { ja: "〜のように見えます", en: "seems / looks like", ko: "~같아요", zh: "好像 / 看起来", es: "parece" } },
        { text: "있어요", sub: { ja: "〜があります・います", en: "there is / have", ko: "~있어요", zh: "有 / 在", es: "hay / tengo" } },
        { text: "좋아해요", sub: { ja: "〜が好きです", en: "like", ko: "~좋아해요", zh: "喜欢", es: "me gusta" } },
        { text: "생각해요", sub: { ja: "〜と思います", en: "think", ko: "~생각해요", zh: "我认为", es: "pienso / creo" } },
        { text: "맛있어요", sub: { ja: "おいしいです", en: "delicious", ko: "~맛있어요", zh: "好吃", es: "está rico" } }
      ],
      O: [
        { text: "이곳을", sub: { ja: "この場所を", en: "this place", ko: "이곳을", zh: "这个地方", es: "este lugar" } },
        { text: "한식을", sub: { ja: "韓国料理を", en: "Korean food", ko: "한식을", zh: "韩国菜", es: "comida coreana" } },
        { text: "질문이", sub: { ja: "質問が", en: "a question", ko: "질문이", zh: "问题", es: "una pregunta" } },
        { text: "시간이", sub: { ja: "時間が", en: "time", ko: "시간이", zh: "时间", es: "tiempo" } },
        { text: "그 아이디어가", sub: { ja: "そのアイデアが", en: "that idea", ko: "그 아이디어가", zh: "那个想法", es: "esa idea" } }
      ],
      C: [
        { text: "정말 좋아요.", sub: { ja: "とても良いです", en: "really good", ko: "정말 좋아요.", zh: "真好", es: "está muy bien" } },
        { text: "진짜 맛있어요.", sub: { ja: "すごくおいしいです", en: "so delicious", ko: "진짜 맛있어요.", zh: "太好吃了", es: "está riquísimo" } },
        { text: "너무 재미있어요.", sub: { ja: "とても面白いです", en: "very fun", ko: "너무 재미있어요.", zh: "太有趣了", es: "es muy divertido" } },
        { text: "조금 바빠요.", sub: { ja: "少し忙しいです", en: "a bit busy", ko: "조금 바빠요.", zh: "有点忙", es: "estoy algo ocupado/a" } },
        { text: "여기에", sub: { ja: "ここに", en: "here", ko: "여기에", zh: "在这里", es: "aquí" } },
        { text: "아주 많이", sub: { ja: "とても・すごく", en: "very much", ko: "아주 많이", zh: "非常多", es: "muchísimo" } }
      ]
    }
  },
  if_clause: {
    label: {
      ja: "もし～なら (If / Si...)",
      en: "If Clauses (If / Si...)",
      ko: "만약 ~라면 (조건문)",
      zh: "如果…… (If / Si...)",
      es: "Condicionales (If / Si...)"
    },
    ja: {
      S: [
        { text: "もし時間が", sub: { ja: "もし時間が", en: "If time", ko: "만약 시간이", zh: "如果时间", es: "Si hay tiempo" } },
        { text: "もしあなたが", sub: { ja: "もしあなたが", en: "If you", ko: "만약 당신이", zh: "如果你", es: "Si tú" } },
        { text: "もし私たちが", sub: { ja: "もし私たちが", en: "If we", ko: "만약 우리가", zh: "如果我们", es: "Si nosotros/as" } },
        { text: "都合が", sub: { ja: "都合が", en: "If schedule / convenience", ko: "형편이", zh: "如果方便", es: "Si es conveniente" } }
      ],
      V: [
        { text: "あれば、", sub: { ja: "あれば、", en: "is available,", ko: "있다면,", zh: "有的话，", es: "hay," } },
        { text: "必要なら、", sub: { ja: "必要なら、", en: "is needed,", ko: "필요하다면,", zh: "需要的话，", es: "es necesario," } },
        { text: "行きたいなら、", sub: { ja: "行きたいなら、", en: "want to go,", ko: "가고 싶다면,", zh: "想去的话，", es: "quieres ir," } },
        { text: "よければ、", sub: { ja: "よければ、", en: "is okay,", ko: "괜찮다면,", zh: "可以的话，", es: "está bien," } }
      ],
      O: [
        { text: "質問を", sub: { ja: "質問を", en: "a question", ko: "질문을", zh: "问题", es: "una pregunta" } },
        { text: "助けが", sub: { ja: "助けが", en: "help", ko: "도움이", zh: "帮助", es: "ayuda" } },
        { text: "その店に", sub: { ja: "その店に", en: "to that shop", ko: "그 가게에", zh: "去那家店", es: "a esa tienda" } },
        { text: "余裕が", sub: { ja: "余裕が", en: "room / free time", ko: "여유가", zh: "时间/余地", es: "tiempo" } }
      ],
      C: [
        { text: "教えてください。", sub: { ja: "教えてください。", en: "please tell me.", ko: "알려 주세요.", zh: "请告诉我。", es: "por favor, avísame." } },
        { text: "一緒に行けます。", sub: { ja: "一緒に行けます。", en: "we can go together.", ko: "같이 갈 수 있어요.", zh: "可以一起去。", es: "podemos ir juntos/as." } },
        { text: "手伝います。", sub: { ja: "手伝います。", en: "I will help.", ko: "도와줄게요.", zh: "我来帮忙。", es: "te ayudo." } },
        { text: "連絡してください。", sub: { ja: "連絡してください。", en: "please contact me.", ko: "연락 주세요.", zh: "请联系我。", es: "contáctame, por favor." } }
      ]
    },
    en: {
      S: [
        { text: "If you", sub: { ja: "もしあなたが", en: "If you", ko: "만약 네가/당신이", zh: "如果你", es: "Si tú" } },
        { text: "If I", sub: { ja: "もし私が", en: "If I", ko: "만약 내가/제가", zh: "如果我", es: "Si yo" } },
        { text: "If we", sub: { ja: "もし私たちが", en: "If we", ko: "만약 우리가", zh: "如果我们", es: "Si nosotros" } },
        { text: "If it", sub: { ja: "もしそれが", en: "If it", ko: "만약 그것이", zh: "如果是", es: "Si es / Si ello" } }
      ],
      V: [
        { text: "have", sub: { ja: "持っているなら", en: "have", ko: "가지고 있다면", zh: "有", es: "tienes" } },
        { text: "need", sub: { ja: "必要とするなら", en: "need", ko: "필요하다면", zh: "需要", es: "necesitas" } },
        { text: "want to go to", sub: { ja: "〜へ行きたいなら", en: "want to go to", ko: "~에 가고 싶다면", zh: "想去", es: "quieres ir a" } },
        { text: "are", sub: { ja: "〜の状態なら", en: "are", ko: "~이라면", zh: "是 / 在", es: "estás" } }
      ],
      O: [
        { text: "any questions,", sub: { ja: "何か質問が", en: "any questions", ko: "질문이", zh: "有什么问题", es: "alguna pregunta" } },
        { text: "help,", sub: { ja: "助けが", en: "help", ko: "도움이", zh: "帮忙 / 帮助", es: "ayuda" } },
        { text: "that restaurant,", sub: { ja: "そのレストランへ", en: "that restaurant", ko: "그 식당에", zh: "那家餐厅", es: "ese restaurante" } },
        { text: "more time,", sub: { ja: "もっと時間が", en: "more time", ko: "시간이 더", zh: "更多时间", es: "más tiempo" } }
      ],
      C: [
        { text: "free today,", sub: { ja: "今日暇なら", en: "free today", ko: "오늘 시간이 있다면", zh: "今天有空", es: "libre hoy" } },
        { text: "please let me know.", sub: { ja: "私に教えてください", en: "please let me know", ko: "알려 주세요.", zh: "请告诉我", es: "por favor avísame" } },
        { text: "we can go together.", sub: { ja: "一緒に行けます", en: "we can go together", ko: "같이 갈 수 있어요.", zh: "我们可以一起去", es: "podemos ir juntos" } },
        { text: "I will help you.", sub: { ja: "私が手伝います", en: "I will help you", ko: "제가 도와줄게요.", zh: "我会帮你", es: "te ayudaré" } }
      ]
    },
    zh: {
      S: [
        { text: "如果你", pinyin: "rúguǒ nǐ", sub: { ja: "もしあなたが", en: "If you", ko: "만약 네가", zh: "如果你", es: "Si tú" } },
        { text: "如果我", pinyin: "rúguǒ wǒ", sub: { ja: "もし私が", en: "If I", ko: "만약 내가", zh: "如果我", es: "Si yo" } },
        { text: "如果我们", pinyin: "rúguǒ wǒmen", sub: { ja: "もし私たちが", en: "If we", ko: "만약 우리가", zh: "如果我们", es: "Si nosotros" } }
      ],
      V: [
        { text: "有", pinyin: "yǒu", sub: { ja: "〜があるなら", en: "have", ko: "~이 있다면", zh: "有", es: "tienes" } },
        { text: "需要", pinyin: "xūyào", sub: { ja: "〜が必要なら", en: "need", ko: "~이 필요하다면", zh: "需要", es: "necesitas" } },
        { text: "想去", pinyin: "xiǎng qù", sub: { ja: "〜へ行きたいなら", en: "want to go", ko: "~에 가고 싶다면", zh: "想去", es: "quieres ir" } }
      ],
      O: [
        { text: "时间", pinyin: "shíjiān", sub: { ja: "時間", en: "time", ko: "시간", zh: "时间", es: "tiempo" } },
        { text: "帮忙", pinyin: "bāngmáng", sub: { ja: "手伝い", en: "help", ko: "도움", zh: "帮忙", es: "ayuda" } },
        { text: "那个地方", pinyin: "nàge dìfang", sub: { ja: "あの場所", en: "that place", ko: "그곳", zh: "那个地方", es: "ese lugar" } }
      ],
      C: [
        { text: "的话，请告诉我。", pinyin: "de huà, qǐng gàosu wǒ.", sub: { ja: "〜なら、教えてください", en: "if so, tell me", ko: "~라면 알려 주세요.", zh: "的话，请告诉我", es: "si es así, avísame" } },
        { text: "我们一起去吧。", pinyin: "wǒmen yīqǐ qù ba.", sub: { ja: "一緒に行きましょう", en: "let's go together", ko: "함께 가요.", zh: "我们一起去吧", es: "vamos juntos" } },
        { text: "方便的话", pinyin: "fāngbiàn de huà", sub: { ja: "都合がよければ", en: "if convenient", ko: "편리하다면", zh: "如果方便的话", es: "si te queda bien" } }
      ]
    },
    es: {
      S: [
        { text: "Si tú", sub: { ja: "もしあなたが", en: "If you", ko: "만약 네가", zh: "如果你", es: "Si tú" } },
        { text: "Si yo", sub: { ja: "もし私が", en: "If I", ko: "만약 내가", zh: "如果我", es: "Si yo" } },
        { text: "Si nosotros", sub: { ja: "もし私たちが", en: "If we", ko: "만약 우리가", zh: "如果我们", es: "Si nosotros" } }
      ],
      V: [
        { text: "tienes", sub: { ja: "持っているなら", en: "have", ko: "가지고 있다면", zh: "有", es: "tienes" } },
        { text: "necesitas", sub: { ja: "必要とするなら", en: "need", ko: "필요하다면", zh: "需要", es: "necesitas" } },
        { text: "quieres ir a", sub: { ja: "〜へ行きたいなら", en: "want to go to", ko: "~에 가고 싶다면", zh: "想去", es: "quieres ir a" } },
        { text: "estás libre", sub: { ja: "暇なら", en: "are free", ko: "시간이 있다면", zh: "有空", es: "estás libre" } }
      ],
      O: [
        { text: "tiempo,", sub: { ja: "時間が", en: "time", ko: "시간이", zh: "时间", es: "tiempo" } },
        { text: "ayuda,", sub: { ja: "助けが", en: "help", ko: "도움이", zh: "帮助", es: "ayuda" } },
        { text: "ese restaurante,", sub: { ja: "そのレストランへ", en: "that restaurant", ko: "그 식당에", zh: "那家餐厅", es: "ese restaurante" } }
      ],
      C: [
        { text: "avísame, por favor.", sub: { ja: "教えてください", en: "please let me know", ko: "알려 주세요.", zh: "请告诉我", es: "avísame, por favor" } },
        { text: "podemos ir juntos.", sub: { ja: "一緒に行けます", en: "we can go together", ko: "같이 갈 수 있어요.", zh: "我们可以一起去", es: "podemos ir juntos" } },
        { text: "te ayudo.", sub: { ja: "私が手伝います", en: "I'll help you", ko: "내가 도와줄게요.", zh: "我来帮你", es: "te ayudo" } }
      ]
    },
    ko: {
      S: [
        { text: "만약 시간이", sub: { ja: "もし時間が", en: "If time", ko: "만약 시간이", zh: "如果时间", es: "Si hay tiempo" } },
        { text: "제가", sub: { ja: "私が", en: "If I", ko: "제가", zh: "如果我", es: "Si yo" } },
        { text: "우리가", sub: { ja: "私たちが", en: "If we", ko: "우리가", zh: "如果我们", es: "Si nosotros" } },
        { text: "오늘 한가하시면", sub: { ja: "今日お時間があれば", en: "If you're free today", ko: "오늘 한가하시면", zh: "如果今天有空", es: "Si estás libre hoy" } }
      ],
      V: [
        { text: "있다면", sub: { ja: "あるなら", en: "exist / have", ko: "있다면", zh: "有", es: "hay / tienes" } },
        { text: "필요하다면", sub: { ja: "必要なら", en: "needed", ko: "필요하다면", zh: "需要", es: "necesitas" } },
        { text: "가고 싶다면", sub: { ja: "行きたいなら", en: "want to go", ko: "가고 싶다면", zh: "想去", es: "quieres ir" } },
        { text: "괜찮다면", sub: { ja: "大丈夫なら", en: "okay", ko: "괜찮다면", zh: "如果可以", es: "si está bien" } }
      ],
      O: [
        { text: "질문을", sub: { ja: "質問を", en: "a question", ko: "질문을", zh: "问题", es: "una pregunta" } },
        { text: "도움이", sub: { ja: "助けが", en: "help", ko: "도움이", zh: "帮助", es: "ayuda" } },
        { text: "그 식당에", sub: { ja: "そのお店に", en: "to that restaurant", ko: "그 식당에", zh: "去那家店", es: "a ese restaurante" } },
        { text: "여유가", sub: { ja: "余裕が", en: "room / time", ko: "여유가", zh: "空余 / 时间", es: "margen / tiempo" } }
      ],
      C: [
        { text: "알려 주세요.", sub: { ja: "教えてください", en: "please tell me", ko: "알려 주세요.", zh: "请告诉我", es: "avísame, por favor" } },
        { text: "같이 갈 수 있어요.", sub: { ja: "一緒に行けます", en: "we can go together", ko: "같이 갈 수 있어요.", zh: "可以一起去", es: "podemos ir juntos" } },
        { text: "제가 도와드릴게요.", sub: { ja: "私が手伝います", en: "I'll help you", ko: "제가 도와드릴게요.", zh: "我来帮你", es: "te ayudo" } },
        { text: "연락 주세요.", sub: { ja: "連絡してください", en: "please contact me", ko: "연락 주세요.", zh: "请联系我", es: "contáctame, por favor" } }
      ]
    }
  },
  can_i: {
    label: {
      ja: "お願い・許可 (Can / ¿Puedes...)",
      en: "Requests & Can (Can / ¿Puedes...)",
      ko: "부탁·허락 (~할 수 있나요?)",
      zh: "请求与许可 (Can / ¿Puedes...)",
      es: "Peticiones y Permiso (Can / ¿Puedes...)"
    },
    ja: {
      S: [
        { text: "すみませんが、", sub: { ja: "すみませんが、", en: "Excuse me, but", ko: "죄송하지만,", zh: "不好意思，", es: "Disculpa, pero" } },
        { text: "ちょっと", sub: { ja: "ちょっと", en: "Just a moment / a little", ko: "잠깐", zh: "稍微 / 一下", es: "Un momento" } },
        { text: "私は", sub: { ja: "私は", en: "I", ko: "저는", zh: "我", es: "Yo" } },
        { text: "あなたが", sub: { ja: "あなたが", en: "You", ko: "당신이", zh: "你", es: "Tú" } }
      ],
      V: [
        { text: "もらえますか？", sub: { ja: "もらえますか？", en: "Can I have/get...?", ko: "받을 수 있을까요?", zh: "可以给我……吗？", es: "¿Puedo tener...?" } },
        { text: "教えていただけますか？", sub: { ja: "教えていただけますか？", en: "Could you tell me...?", ko: "알려 주실 수 있나요?", zh: "可以告诉我……吗？", es: "¿Podrías decirme...?" } },
        { text: "見せていただけますか？", sub: { ja: "見せていただけますか？", en: "Could you show me...?", ko: "보여 주실 수 있나요?", zh: "可以给我看看……吗？", es: "¿Podrías mostrarme...?" } },
        { text: "撮っていただけますか？", sub: { ja: "撮っていただけますか？", en: "Could you take a photo...?", ko: "찍어 주실 수 있어요?", zh: "可以帮我拍……吗？", es: "¿Puedes tomar...?" } }
      ],
      O: [
        { text: "メニューを", sub: { ja: "メニューを", en: "the menu", ko: "메뉴판을", zh: "菜单", es: "el menú" } },
        { text: "お水を", sub: { ja: "お水を", en: "water", ko: "물을", zh: "水", es: "agua" } },
        { text: "お会計を", sub: { ja: "お会計を", en: "the bill / check", ko: "계산을", zh: "结账", es: "la cuenta" } },
        { text: "Wi-Fiのパスワードを", sub: { ja: "Wi-Fiのパスワードを", en: "the Wi-Fi password", ko: "와이파이 비밀번호를", zh: "Wi-Fi密码", es: "la contraseña del Wi-Fi" } },
        { text: "写真を", sub: { ja: "写真を", en: "a photo", ko: "사진을", zh: "照片", es: "una foto" } }
      ],
      C: [
        { text: "今すぐ", sub: { ja: "今すぐ", en: "right now", ko: "지금 바로", zh: "现在马上", es: "ahora mismo" } },
        { text: "店内で食べます。", sub: { ja: "店内で食べます。", en: "I'll eat here.", ko: "매장에서 먹을게요.", zh: "在店里吃。", es: "Como aquí." } },
        { text: "持ち帰りでお願いします。", sub: { ja: "持ち帰りでお願いします。", en: "To go, please.", ko: "포장해 주세요.", zh: "请打包。", es: "Para llevar, por favor." } },
        { text: "お願いします。", sub: { ja: "お願いします。", en: "Please.", ko: "부탁드립니다.", zh: "拜托了。", es: "Por favor." } }
      ]
    },
    en: {
      S: [
        { text: "Can I", sub: { ja: "私は〜できますか", en: "Can I...?", ko: "제가 ~할 수 있을까요?", zh: "我可以……吗？", es: "¿Puedo...?" } },
        { text: "Could I", sub: { ja: "〜してもよろしいですか", en: "Could I...?", ko: "~해도 될까요?", zh: "我可以……吗（礼貌）？", es: "¿Podría...?" } },
        { text: "Can you", sub: { ja: "あなたは〜できますか", en: "Can you...?", ko: "~해 줄 수 있나요?", zh: "你能……吗？", es: "¿Puedes...?" } },
        { text: "Could you", sub: { ja: "〜していただけますか", en: "Could you...?", ko: "~해 주실 수 있나요?", zh: "能请你……吗？", es: "¿Podrías...?" } }
      ],
      V: [
        { text: "have", sub: { ja: "〜をもらう", en: "have / get", ko: "~을/를 받다", zh: "拿 / 要", es: "tener / tomar" } },
        { text: "get", sub: { ja: "〜を手に入れる", en: "get", ko: "~을/를 얻다", zh: "得到 / 拿", es: "conseguir / obtener" } },
        { text: "tell me", sub: { ja: "私に教える", en: "tell me", ko: "알려 주다", zh: "告诉我", es: "decirme" } },
        { text: "show me", sub: { ja: "私に見せる", en: "show me", ko: "보여 주다", zh: "给我看", es: "mostrarme" } },
        { text: "take", sub: { ja: "〜を撮る・取る", en: "take", ko: "~을/를 찍다·가져가다", zh: "拍 / 拿", es: "tomar / sacar" } }
      ],
      O: [
        { text: "the menu", sub: { ja: "メニューを", en: "the menu", ko: "메뉴판을", zh: "菜单", es: "el menú" } },
        { text: "a glass of water", sub: { ja: "お水を一杯", en: "a glass of water", ko: "물 한 잔을", zh: "一杯水", es: "un vaso de agua" } },
        { text: "the check", sub: { ja: "お会計を", en: "the check", ko: "계산서를", zh: "账单 / 结账", es: "la cuenta" } },
        { text: "the Wi-Fi password", sub: { ja: "Wi-Fiパスワードを", en: "the Wi-Fi password", ko: "와이파이 비밀번호를", zh: "Wi-Fi密码", es: "la contraseña del Wi-Fi" } },
        { text: "a photo of us", sub: { ja: "私たちの写真を", en: "a photo of us", ko: "우리 사진을", zh: "我们的合影", es: "una foto nuestra" } }
      ],
      C: [
        { text: "please?", sub: { ja: "お願いしますか？", en: "please?", ko: "제발요?", zh: "请", es: "¿por favor?" } },
        { text: "right now?", sub: { ja: "今すぐ？", en: "right now?", ko: "지금 바로?", zh: "现在马上", es: "¿ahora mismo?" } },
        { text: "for here?", sub: { ja: "店内飲食で？", en: "for here?", ko: "매장에서 드시나요?", zh: "堂食", es: "¿para comer aquí?" } },
        { text: "to go?", sub: { ja: "持ち帰りで？", en: "to go?", ko: "포장하시나요?", zh: "外带 / 打包", es: "¿para llevar?" } }
      ]
    },
    zh: {
      S: [
        { text: "我可以", pinyin: "wǒ kěyǐ", sub: { ja: "私は〜できますか", en: "Can I...?", ko: "제가 ~해도 될까요?", zh: "我可以", es: "¿Puedo...?" } },
        { text: "你可以", pinyin: "nǐ kěyǐ", sub: { ja: "あなたは〜できますか", en: "Can you...?", ko: "~해 줄 수 있나요?", zh: "你可以", es: "¿Puedes...?" } },
        { text: "请", pinyin: "qǐng", sub: { ja: "どうか（依頼）", en: "please (request)", ko: "부탁합니다(요청)", zh: "请", es: "Por favor" } }
      ],
      V: [
        { text: "要", pinyin: "yào", sub: { ja: "〜をもらう", en: "ask for / order", ko: "~을/를 주문하다·받다", zh: "要 / 点", es: "pedir" } },
        { text: "给我", pinyin: "gěi wǒ", sub: { ja: "私にくれる", en: "give me", ko: "나에게 주다", zh: "给我", es: "darme" } },
        { text: "告诉", pinyin: "gàosu", sub: { ja: "教える", en: "tell", ko: "알려 주다", zh: "告诉", es: "decir" } },
        { text: "帮我拍", pinyin: "bāng wǒ pāi", sub: { ja: "私のために撮る", en: "take a photo for me", ko: "찍어 주다", zh: "帮我拍", es: "sacarme una foto" } }
      ],
      O: [
        { text: "菜单", pinyin: "càidān", sub: { ja: "メニュー", en: "menu", ko: "메뉴판", zh: "菜单", es: "el menú" } },
        { text: "一杯水", pinyin: "yī bēi shuǐ", sub: { ja: "お水を一杯", en: "a glass of water", ko: "물 한 잔", zh: "一杯水", es: "un vaso de agua" } },
        { text: "Wi-Fi密码", pinyin: "Wi-Fi mìmǎ", sub: { ja: "Wi-Fiパスワード", en: "Wi-Fi password", ko: "와이파이 비밀번호", zh: "Wi-Fi密码", es: "la contraseña del Wi-Fi" } },
        { text: "一张照片", pinyin: "yī zhāng zhàopiàn", sub: { ja: "一枚の写真", en: "a photo", ko: "사진 한 장", zh: "一张照片", es: "una foto" } }
      ],
      C: [
        { text: "吗？", pinyin: "ma?", sub: { ja: "〜ですか？", en: "question marker", ko: "~인가요?", zh: "吗？", es: "¿...?" } },
        { text: "一下。", pinyin: "yīxià.", sub: { ja: "ちょっと", en: "a moment", ko: "잠깐", zh: "一下", es: "un momento" } },
        { text: "打包。", pinyin: "dǎbāo.", sub: { ja: "持ち帰りで", en: "to go / pack up", ko: "포장으로", zh: "打包", es: "para llevar" } }
      ]
    },
    es: {
      S: [
        { text: "¿Puedo", sub: { ja: "私は〜できますか？", en: "Can I...?", ko: "제가 ~할 수 있을까요?", zh: "我可以……吗？", es: "¿Puedo...?" } },
        { text: "¿Puedes", sub: { ja: "あなたは〜できますか？", en: "Can you...?", ko: "~해 줄 수 있나요?", zh: "你能……吗？", es: "¿Puedes...?" } },
        { text: "¿Podrías", sub: { ja: "〜していただけますか？", en: "Could you...?", ko: "~해 주실 수 있나요?", zh: "能请你……吗？", es: "¿Podrías...?" } }
      ],
      V: [
        { text: "pedir", sub: { ja: "注文する・頼む", en: "order / ask for", ko: "주문하다·부탁하다", zh: "点 / 要", es: "pedir" } },
        { text: "tener", sub: { ja: "もらう・持つ", en: "have / get", ko: "가지다·받다", zh: "有 / 拿", es: "tener" } },
        { text: "decirme", sub: { ja: "私に教える", en: "tell me", ko: "알려 주다", zh: "告诉我", es: "decirme" } },
        { text: "sacar", sub: { ja: "撮る・出す", en: "take / get out", ko: "찍다·꺼내다", zh: "拍 / 拿", es: "sacar" } }
      ],
      O: [
        { text: "el menú,", sub: { ja: "メニューを", en: "the menu", ko: "메뉴판을", zh: "菜单", es: "el menú" } },
        { text: "un vaso de agua,", sub: { ja: "お水を一杯", en: "a glass of water", ko: "물 한 잔을", zh: "一杯水", es: "un vaso de agua" } },
        { text: "la cuenta,", sub: { ja: "お会計を", en: "the bill", ko: "계산서를", zh: "账单", es: "la cuenta" } },
        { text: "una foto,", sub: { ja: "写真を", en: "a photo", ko: "사진을", zh: "照片", es: "una foto" } }
      ],
      C: [
        { text: "por favor?", sub: { ja: "お願いしますか？", en: "please?", ko: "제발요?", zh: "请", es: "¿por favor?" } },
        { text: "ahora mismo?", sub: { ja: "今すぐ？", en: "right now?", ko: "지금 바로?", zh: "现在马上", es: "¿ahora mismo?" } },
        { text: "para llevar?", sub: { ja: "持ち帰りで？", en: "to go?", ko: "포장으로?", zh: "打包带走", es: "¿para llevar?" } }
      ]
    },
    ko: {
      S: [
        { text: "제가", sub: { ja: "私が", en: "I", ko: "제가", zh: "我", es: "Yo" } },
        { text: "혹시", sub: { ja: "もしかして(丁寧導入)", en: "By any chance", ko: "혹시", zh: "或许 / 顺便", es: "Por si acaso" } },
        { text: "죄송하지만", sub: { ja: "すみませんが", en: "Sorry, but", ko: "죄송하지만", zh: "不好意思", es: "Perdón, pero" } },
        { text: "여쭤봐도 될까요?", sub: { ja: "伺ってもいいですか？", en: "May I ask?", ko: "여쭤봐도 될까요?", zh: "我可以问一下吗？", es: "¿Puedo preguntar?" } }
      ],
      V: [
        { text: "받을 수 있을까요?", sub: { ja: "もらえますか？", en: "Can I get...?", ko: "받을 수 있을까요?", zh: "我可以拿到……吗？", es: "¿Puedo recibir...?" } },
        { text: "알려 주실 수 있나요?", sub: { ja: "教えていただけますか？", en: "Could you tell me?", ko: "알려 주실 수 있나요?", zh: "可以告诉我吗？", es: "¿Podrías decirme?" } },
        { text: "보여 주시겠어요?", sub: { ja: "見せていただけますか？", en: "Could you show me?", ko: "보여 주시겠어요?", zh: "可以给我看看吗？", es: "¿Podrías mostrarme?" } },
        { text: "찍어 주실 수 있어요?", sub: { ja: "撮っていただけますか？", en: "Could you take a photo?", ko: "찍어 주실 수 있어요?", zh: "可以帮我拍照吗？", es: "¿Puedes tomar una foto?" } }
      ],
      O: [
        { text: "메뉴판을", sub: { ja: "メニューを", en: "the menu", ko: "메뉴판을", zh: "菜单", es: "el menú" } },
        { text: "물 한 잔을", sub: { ja: "お水を一杯", en: "a glass of water", ko: "물 한 잔을", zh: "一杯水", es: "un vaso de agua" } },
        { text: "계산을", sub: { ja: "お会計を", en: "the bill", ko: "계산을", zh: "结账", es: "la cuenta" } },
        { text: "와이파이 비밀번호를", sub: { ja: "Wi-Fiパスワードを", en: "Wi-Fi password", ko: "와이파이 비밀번호를", zh: "Wi-Fi密码", es: "la contraseña del Wi-Fi" } },
        { text: "사진을", sub: { ja: "写真を", en: "a photo", ko: "사진을", zh: "照片", es: "una foto" } }
      ],
      C: [
        { text: "지금 바로", sub: { ja: "今すぐ", en: "right now", ko: "지금 바로", zh: "现在马上", es: "ahora mismo" } },
        { text: "여기서 먹을게요.", sub: { ja: "店内で食べます", en: "I'll eat here", ko: "여기서 먹을게요.", zh: "我在这里吃", es: "Como aquí." } },
        { text: "포장해 주세요.", sub: { ja: "持ち帰りにしてください", en: "Please pack it to go", ko: "포장해 주세요.", zh: "请打包", es: "Para llevar, por favor." } },
        { text: "부탁드립니다.", sub: { ja: "お願いします", en: "Please", ko: "부탁드립니다.", zh: "拜托了", es: "Por favor." } }
      ]
    }
  },
  where_how: {
    label: {
      ja: "質問・場所 (Where / ¿Dónde...)",
      en: "Questions & Places (Where / ¿Dónde...)",
      ko: "질문·장소 (어디/어떻게...)",
      zh: "提问与地点 (Where / ¿Dónde...)",
      es: "Preguntas y Lugares (Where / ¿Dónde...)"
    },
    ja: {
      S: [
        { text: "一番近い駅は", sub: { ja: "一番近い駅は", en: "The nearest station", ko: "가장 가까운 역은", zh: "最近的车站", es: "La estación más cercana" } },
        { text: "お手洗いは", sub: { ja: "お手洗いは", en: "The restroom", ko: "화장실은", zh: "洗手间", es: "El baño" } },
        { text: "この切符は", sub: { ja: "この切符は", en: "This ticket", ko: "이 표는", zh: "这张票", es: "Este boleto" } },
        { text: "あの電車は", sub: { ja: "あの電車は", en: "That train", ko: "그 전철은", zh: "那趟电车", es: "Ese tren" } }
      ],
      V: [
        { text: "どこにありますか？", sub: { ja: "どこにありますか？", en: "Where is it?", ko: "어디에 있어요?", zh: "在哪里？", es: "¿Dónde está?" } },
        { text: "どうやって行きますか？", sub: { ja: "どうやって行きますか？", en: "How do I get there?", ko: "어떻게 가요?", zh: "怎么去？", es: "¿Cómo se va?" } },
        { text: "いくらですか？", sub: { ja: "いくらですか？", en: "How much is it?", ko: "얼마예요?", zh: "多少钱？", es: "¿Cuánto cuesta?" } },
        { text: "何時に出発しますか？", sub: { ja: "何時に出発しますか？", en: "What time does it leave?", ko: "몇 시에 출발해요?", zh: "几点出发？", es: "¿A qué hora sale?" } }
      ],
      O: [
        { text: "どこへ", sub: { ja: "どこへ", en: "where to", ko: "어디로", zh: "去哪里", es: "a dónde" } },
        { text: "どのように", sub: { ja: "どのように", en: "how", ko: "어떻게", zh: "怎么", es: "cómo" } },
        { text: "どれくらい", sub: { ja: "どれくらい", en: "how much / long", ko: "얼마나", zh: "多少/多久", es: "cuánto" } },
        { text: "何時に", sub: { ja: "何時に", en: "what time", ko: "몇 시에", zh: "几点", es: "a qué hora" } }
      ],
      C: [
        { text: "ここから", sub: { ja: "ここから", en: "from here", ko: "여기서부터", zh: "从这里", es: "desde aquí" } },
        { text: "今", sub: { ja: "今", en: "now", ko: "지금", zh: "现在", es: "ahora" } },
        { text: "今日", sub: { ja: "今日", en: "today", ko: "오늘", zh: "今天", es: "hoy" } },
        { text: "営業していますか？", sub: { ja: "営業していますか？", en: "Is it open?", ko: "영업하나요?", zh: "营业吗？", es: "¿Está abierto?" } }
      ]
    },
    en: {
      S: [
        { text: "Where", sub: { ja: "どこに", en: "Where", ko: "어디에", zh: "哪里", es: "Dónde" } },
        { text: "How", sub: { ja: "どのように", en: "How", ko: "어떻게", zh: "怎么 / 如何", es: "Cómo" } },
        { text: "How much", sub: { ja: "いくら", en: "How much", ko: "얼마", zh: "多少钱", es: "Cuánto" } },
        { text: "What time", sub: { ja: "何時に", en: "What time", ko: "몇 시에", zh: "几点", es: "¿A qué hora" } }
      ],
      V: [
        { text: "is", sub: { ja: "〜はありますか", en: "is", ko: "~이/가 있나요", zh: "在 / 是", es: "está / es" } },
        { text: "can I get to", sub: { ja: "〜へ行けますか", en: "can I get to", ko: "~에 갈 수 있나요", zh: "怎么去", es: "puedo llegar a" } },
        { text: "does", sub: { ja: "〜しますか(助動詞)", en: "does (aux.)", ko: "~하나요", zh: "助动词（疑问）", es: "auxiliar (pregunta)" } },
        { text: "are", sub: { ja: "〜はありますか(複数)", en: "are (plural)", ko: "~이/가 있나요(복수)", zh: "在 / 是（复数）", es: "están / son" } }
      ],
      O: [
        { text: "the nearest station", sub: { ja: "一番近い駅", en: "the nearest station", ko: "가장 가까운 역", zh: "最近的车站", es: "la estación más cercana" } },
        { text: "the restroom", sub: { ja: "お手洗い", en: "the restroom", ko: "화장실", zh: "洗手间", es: "el baño" } },
        { text: "this ticket", sub: { ja: "このチケット", en: "this ticket", ko: "이 표", zh: "这张票", es: "este boleto" } },
        { text: "the train", sub: { ja: "その電車", en: "the train", ko: "그 기차", zh: "那趟火车/电车", es: "el tren" } }
      ],
      C: [
        { text: "located?", sub: { ja: "位置していますか？", en: "located?", ko: "위치해 있나요?", zh: "在哪里？", es: "¿ubicado?" } },
        { text: "from here?", sub: { ja: "ここから？", en: "from here?", ko: "여기서부터?", zh: "从这里？", es: "¿desde aquí?" } },
        { text: "leave?", sub: { ja: "出発しますか？", en: "leave?", ko: "출발하나요?", zh: "出发？", es: "¿sale?" } },
        { text: "open?", sub: { ja: "開いていますか？", en: "open?", ko: "영업하나요?", zh: "营业吗？", es: "¿abierto?" } }
      ]
    },
    zh: {
      S: [
        { text: "请问，", pinyin: "qǐngwèn,", sub: { ja: "すみませんが、", en: "Excuse me,", ko: "실례지만,", zh: "请问，", es: "Disculpe," } },
        { text: "最近的地铁站", pinyin: "zuìjìn de dìtiězhàn", sub: { ja: "一番近い地下鉄駅は", en: "the nearest subway station", ko: "가장 가까운 지하철역은", zh: "最近的地铁站", es: "la estación de metro más cercana" } },
        { text: "洗手间", pinyin: "xǐshǒujiān", sub: { ja: "お手洗いは", en: "the restroom", ko: "화장실은", zh: "洗手间", es: "el baño" } },
        { text: "这个", pinyin: "zhège", sub: { ja: "これは", en: "this", ko: "이것은", zh: "这个", es: "esto" } }
      ],
      V: [
        { text: "在", pinyin: "zài", sub: { ja: "〜にある", en: "is located at", ko: "~에 있다", zh: "在", es: "está en" } },
        { text: "怎么", pinyin: "zěnme", sub: { ja: "どのように", en: "how", ko: "어떻게", zh: "怎么", es: "cómo" } },
        { text: "是", pinyin: "shì", sub: { ja: "〜である", en: "is", ko: "~이다", zh: "是", es: "es" } },
        { text: "几点", pinyin: "jǐ diǎn", sub: { ja: "何時に", en: "what time", ko: "몇 시에", zh: "几点", es: "a qué hora" } }
      ],
      O: [
        { text: "哪里", pinyin: "nǎlǐ", sub: { ja: "どこ", en: "where", ko: "어디", zh: "哪里", es: "dónde" } },
        { text: "去", pinyin: "qù", sub: { ja: "行く", en: "go", ko: "가다", zh: "去", es: "ir" } },
        { text: "多少钱", pinyin: "duōshao qián", sub: { ja: "いくら", en: "how much", ko: "얼마", zh: "多少钱", es: "cuánto cuesta" } },
        { text: "开门", pinyin: "kāimén", sub: { ja: "開店する", en: "open", ko: "문을 열다", zh: "开门", es: "abre" } }
      ],
      C: [
        { text: "？", pinyin: "", sub: { ja: "？", en: "?", ko: "?", zh: "？", es: "¿?" } },
        { text: "呢？", pinyin: "ne?", sub: { ja: "〜は？", en: "what about...?", ko: "~은요?", zh: "呢？", es: "¿y...?" } },
        { text: "方便吗？", pinyin: "fāngbiàn ma?", sub: { ja: "便利ですか？", en: "is it convenient?", ko: "편리한가요?", zh: "方便吗？", es: "¿es conveniente?" } }
      ]
    },
    es: {
      S: [
        { text: "¿Dónde", sub: { ja: "どこに", en: "Where", ko: "어디에", zh: "在哪里", es: "¿Dónde" } },
        { text: "¿Cómo", sub: { ja: "どのように", en: "How", ko: "어떻게", zh: "怎么", es: "¿Cómo" } },
        { text: "¿Cuánto", sub: { ja: "いくら", en: "How much", ko: "얼마나", zh: "多少钱", es: "¿Cuánto" } },
        { text: "¿A qué hora", sub: { ja: "何時に", en: "What time", ko: "몇 시에", zh: "几点", es: "¿A qué hora" } }
      ],
      V: [
        { text: "está", sub: { ja: "〜はありますか", en: "is located", ko: "~에 있나요", zh: "在", es: "está" } },
        { text: "puedo ir a", sub: { ja: "〜へ行けますか", en: "can I go to", ko: "~에 갈 수 있나요", zh: "怎么去", es: "puedo ir a" } },
        { text: "cuesta", sub: { ja: "〜はいくらかかるか", en: "does it cost", ko: "얼마인가요", zh: "多少钱", es: "cuesta" } },
        { text: "abre", sub: { ja: "開店するか", en: "does it open", ko: "여나요", zh: "开门", es: "abre" } }
      ],
      O: [
        { text: "la estación más cercana", sub: { ja: "一番近い駅", en: "the nearest station", ko: "가장 가까운 역", zh: "最近的车站", es: "la estación más cercana" } },
        { text: "el baño", sub: { ja: "お手洗い", en: "the restroom", ko: "화장실", zh: "洗手间", es: "el baño" } },
        { text: "este boleto", sub: { ja: "このチケット", en: "this ticket", ko: "이 표", zh: "这张票", es: "este boleto" } }
      ],
      C: [
        { text: "de aquí?", sub: { ja: "ここから？", en: "from here?", ko: "여기서부터?", zh: "从这里？", es: "¿de aquí?" } },
        { text: "por favor?", sub: { ja: "お願いしますか？", en: "please?", ko: "제발요?", zh: "请", es: "¿por favor?" } },
        { text: "hoy?", sub: { ja: "今日？", en: "today?", ko: "오늘?", zh: "今天？", es: "¿hoy?" } }
      ]
    },
    ko: {
      S: [
        { text: "가장 가까운 지하철역이", sub: { ja: "一番近い地下鉄駅が", en: "The nearest subway station", ko: "가장 가까운 지하철역이", zh: "最近的地铁站", es: "La estación de metro más cercana" } },
        { text: "화장실이", sub: { ja: "お手洗いが", en: "The restroom", ko: "화장실이", zh: "洗手间", es: "El baño" } },
        { text: "이 표는", sub: { ja: "このチケットは", en: "This ticket", ko: "이 표는", zh: "这张票", es: "Este boleto" } },
        { text: "그 기차는", sub: { ja: "その電車は", en: "That train", ko: "그 기차는", zh: "那趟列车", es: "Ese tren" } }
      ],
      V: [
        { text: "어디에 있어요?", sub: { ja: "どこにありますか？", en: "Where is it?", ko: "어디에 있어요?", zh: "在哪里？", es: "¿Dónde está?" } },
        { text: "어떻게 가요?", sub: { ja: "どうやって行きますか？", en: "How do I get there?", ko: "어떻게 가요?", zh: "怎么去？", es: "¿Cómo se va?" } },
        { text: "얼마예요?", sub: { ja: "いくらですか？", en: "How much is it?", ko: "얼마예요?", zh: "多少钱？", es: "¿Cuánto cuesta?" } },
        { text: "몇 시에 출발해요?", sub: { ja: "何時に出発しますか？", en: "What time does it leave?", ko: "몇 시에 출발해요?", zh: "几点出发？", es: "¿A qué hora sale?" } }
      ],
      O: [
        { text: "어디로", sub: { ja: "どこへ", en: "where to", ko: "어디로", zh: "去哪里", es: "a dónde" } },
        { text: "어떻게", sub: { ja: "どのように", en: "how", ko: "어떻게", zh: "怎么", es: "cómo" } },
        { text: "얼마나", sub: { ja: "どれくらい", en: "how much", ko: "얼마나", zh: "多少", es: "cuánto" } },
        { text: "몇 시에", sub: { ja: "何時に", en: "what time", ko: "몇 시에", zh: "几点", es: "a qué hora" } }
      ],
      C: [
        { text: "여기서부터", sub: { ja: "ここから", en: "from here", ko: "여기서부터", zh: "从这里", es: "desde aquí" } },
        { text: "지금", sub: { ja: "今", en: "now", ko: "지금", zh: "现在", es: "ahora" } },
        { text: "오늘", sub: { ja: "今日", en: "today", ko: "오늘", zh: "今天", es: "hoy" } },
        { text: "영업하나요?", sub: { ja: "営業していますか？", en: "Is it open?", ko: "영업하나요?", zh: "营业吗？", es: "¿Está abierto?" } }
      ]
    }
  }
};

// 会話モードのテーマ定義
const CONV_THEMES = {
  free:       { label: 'フリーモード', prompt: '' },
  business:   { label: 'ビジネス', prompt: 'business meetings, schedules, and polite workplace communication' },
  restaurant: { label: 'レストラン', prompt: 'ordering food, dietary requests, and paying the bill at a restaurant' },
  travel:     { label: '旅行中', prompt: 'sightseeing, asking for directions, and local travel tips' },
  hotel:      { label: 'ホテル', prompt: 'check-in, room requests, and front desk inquiries' },
  shopping:   { label: '買い物', prompt: 'asking prices, sizes, colors, and tax-free or returns' },
  cafe:       { label: 'カフェ・雑談', prompt: 'casual cafe chat, drink recommendations, and weekend plans' },
  airport:    { label: '空港・移動', prompt: 'flights, gates, delays, and train/bus tickets' },
  hospital:   { label: '病院・体調', prompt: 'describing symptoms, asking for medicine, and appointments' },
  friend:     { label: '友人と雑談', prompt: 'friendly banter, hobbies, movies, and recent life' },
  interview:  { label: '面接・自己PR', prompt: 'self-introduction, strengths, and career goals' }
};
