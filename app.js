// ==========================================
// 1. PWA Setup
// ==========================================
(function setupPWA() {
  const svgIcon = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">
    <rect width="512" height="512" rx="112" fill="#2563eb"/>
    <text x="50%" y="54%" dominant-baseline="middle" text-anchor="middle" fill="#ffffff" font-family="sans-serif" font-weight="bold" font-size="190">CB</text>
  </svg>`;
  const iconUrl = 'data:image/svg+xml;base64,' + btoa(svgIcon);
  document.getElementById('apple-touch-icon').href = iconUrl;
  const manifest = {
    name: "チャンク文構築スタジオ",
    short_name: "チャンクスタジオ",
    start_url: "./",
    display: "standalone",
    background_color: "#f8fafc",
    theme_color: "#0f172a",
    icons: [
      { src: iconUrl, sizes: "192x192", type: "image/svg+xml" },
      { src: iconUrl, sizes: "512x512", type: "image/svg+xml" }
    ]
  };
  document.getElementById('dynamic-manifest').href = URL.createObjectURL(new Blob([JSON.stringify(manifest)], { type: 'application/json' }));
})();

function getOrderedCols(lang) {
  const order = WORD_ORDER_BY_LANG[lang] || ['S', 'V', 'O', 'C'];
  return order.map(k => COLS_BY_KEY[k]).filter(Boolean);
}

// ==========================================
// 4. State, Storage & Guide Resolver
// ==========================================
let uiLang = localStorage.getItem('cb_ui_lang') || 'ja';
if (!UI_I18N[uiLang]) uiLang = 'ja';

let appMode = 'builder';
let currentLang = 'en';
let currentTab = 'want';
let sentenceChunks = [];
let phrasebook = JSON.parse(localStorage.getItem('cb_studio_phrases') || '[]');
let customChunks = JSON.parse(localStorage.getItem('cb_svoc_custom_chunks') || '{}');
let modalTargetCol = null;

// Conversation Mode State
let convOrder = 'first';
let convActive = false;
let convCurrentTurn = 0;
let convMaxTurns = 4;
let convTimeLimit = 30;
let convRemainingSec = 30;
let convTimerId = null;
let convLogs = [];
let convAwaitingReply = false;

function tUi() {
  return UI_I18N[uiLang] || UI_I18N.ja;
}

function getPromptGuideLang() {
  return tUi().promptLang;
}

function resolveSub(val) {
  if (!val) return '';
  if (typeof val === 'string') return val;
  return val[uiLang] || val.ja || val.en || Object.values(val)[0] || '';
}

function getCustomList(lang, tabKey, colKey) {
  return customChunks?.[lang]?.[tabKey]?.[colKey] || [];
}

function saveCustomChunksStorage() {
  localStorage.setItem('cb_svoc_custom_chunks', JSON.stringify(customChunks));
}

function addCustomChunkDirect(lang, tabKey, colKey, chunkObj) {
  if (!['S', 'V', 'O', 'C'].includes(colKey)) return false;
  const text = String(chunkObj.text || '').trim();
  const sub = String(chunkObj.sub || '').trim();
  const pinyin = lang === 'zh' ? String(chunkObj.pinyin || '').trim() : '';
  if (!text || !sub) return false;

  if (!customChunks[lang]) customChunks[lang] = {};
  if (!customChunks[lang][tabKey]) customChunks[lang][tabKey] = {};
  if (!customChunks[lang][tabKey][colKey]) customChunks[lang][tabKey][colKey] = [];

  const baseExists = (DEFAULT_TABS[tabKey]?.[lang]?.[colKey] || []).some(item => item.text.trim() === text);
  const customExists = customChunks[lang][tabKey][colKey].some(item => item.text.trim() === text);
  if (baseExists || customExists) return false;

  customChunks[lang][tabKey][colKey].push({
    text,
    pinyin,
    sub,
    isCustom: true
  });
  return true;
}

function showToast(msg) {
  const el = document.getElementById('toast');
  el.textContent = msg;
  el.classList.remove('opacity-0');
  el.classList.add('opacity-100');
  clearTimeout(window._toastTimer);
  window._toastTimer = setTimeout(() => {
    el.classList.remove('opacity-100');
    el.classList.add('opacity-0');
  }, 2400);
}

function speakText(text, lang = currentLang, rate = 1.0) {
  const cleaned = String(text || '').trim();
  if (!cleaned || !('speechSynthesis' in window)) return;
  window.speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(cleaned);
  u.lang = LANG_META[lang]?.speechLang || 'en-US';
  u.rate = rate;
  window.speechSynthesis.speak(u);
}

function speakTextAsync(text, lang = currentLang, rate = 1.0) {
  const cleaned = String(text || '').trim();
  if (!cleaned || !('speechSynthesis' in window)) {
    return Promise.resolve();
  }
  return new Promise((resolve) => {
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(cleaned);
    u.lang = LANG_META[lang]?.speechLang || 'en-US';
    u.rate = rate;

    let settled = false;
    const done = () => {
      if (settled) return;
      settled = true;
      clearTimeout(fallbackTimer);
      resolve();
    };

    u.onend = done;
    u.onerror = done;

    // 一部ブラウザで onend が発火しないケース向けの安全タイマー
    const estimatedMs = Math.max(2500, cleaned.length * 220 + 1500);
    const fallbackTimer = setTimeout(done, estimatedMs);

    window.speechSynthesis.speak(u);
  });
}

// ==========================================
// 4.5 Legend Bar & Guide Language Application
// ==========================================
function renderLegendBar() {
  const t = tUi();
  const bar = document.getElementById('legend-bar');
  if (!bar) return;
  bar.replaceChildren();

  getOrderedCols(currentLang).forEach(col => {
    const span = document.createElement('span');
    span.className = 'flex items-center gap-1';

    const dot = document.createElement('span');
    dot.className = `w-2 h-2 rounded-full ${col.dotClass}`;

    const bold = document.createElement('b');
    bold.textContent = t[col.legendKey] || col.key;

    span.appendChild(dot);
    span.appendChild(bold);
    bar.appendChild(span);
  });
}

function applyUiLanguage(nextGuideLang) {
  uiLang = UI_I18N[nextGuideLang] ? nextGuideLang : 'ja';
  localStorage.setItem('cb_ui_lang', uiLang);
  document.getElementById('ui-lang-select').value = uiLang;

  const t = tUi();
  document.getElementById('app-title').textContent = t.appTitle;
  document.getElementById('app-subtitle').textContent = t.appSubtitle;
  document.getElementById('guide-lang-label').textContent = t.guideLabel;
  document.getElementById('mode-builder').textContent = t.builderMode;
  document.getElementById('mode-conversation').textContent = t.convMode;
  document.getElementById('phrasebook-label').textContent = t.phrasebook;
  document.getElementById('phrasebook-modal-title').textContent = t.phrasebook;

  document.getElementById('conv-badge-title').textContent = t.convBadge;
  document.getElementById('conv-sub-hint').textContent = t.convHint;
  document.getElementById('conv-order-label').textContent = t.orderLabel;
  document.getElementById('order-first').textContent = t.orderFirst;
  document.getElementById('order-second').textContent = t.orderSecond;
  document.getElementById('conv-turns-label').textContent = t.turnsLabel;
  document.getElementById('conv-turns-unit').textContent = t.turnsUnit;
  document.getElementById('conv-time-label').textContent = t.timeLabel;
  document.getElementById('conv-time-unit').textContent = t.timeUnit;
  document.getElementById('conv-start-btn').textContent = t.convStart;
  document.getElementById('conv-reset-btn').textContent = t.convReset;
  document.getElementById('conv-log-title').textContent = t.convLogTitle;
  document.getElementById('conv-log-hint').textContent = t.convLogHint;
  document.getElementById('conv-direct-label').textContent = t.convDirectLabel;
  document.getElementById('conv-direct-input').placeholder = t.convDirectPlaceholder;
  document.getElementById('conv-timeout-notice').textContent = t.convTimeoutNotice;
  document.getElementById('conv-send-btn').textContent = t.convSend;
  document.getElementById('conv-no-ai-notice').innerHTML = t.convNoAiNotice;

  document.getElementById('sec1-title').textContent = t.sec1Title;
  document.getElementById('sec1-hint').textContent = t.sec1Hint;
  document.getElementById('undo-chunk-btn').textContent = t.undo;
  document.getElementById('clear-sentence-btn').textContent = t.clear;
  document.getElementById('copy-sentence-btn').textContent = t.copy;
  document.getElementById('preview-label').textContent = t.previewLabel;
  document.getElementById('speak-normal-btn').textContent = t.speak;
  document.getElementById('speak-slow-btn').textContent = t.slow;
  document.getElementById('ai-check-btn').textContent = t.aiCheck;
  document.getElementById('ai-reply-btn').textContent = t.aiReply;
  document.getElementById('svoc-decompose-btn').textContent = t.svocDecompose;
  document.getElementById('save-phrase-btn').textContent = t.save;

  document.getElementById('slot-badge').textContent = t.slotBadge;
  document.getElementById('slot-desc').textContent = t.slotDesc;
  document.getElementById('slot-example-hint').textContent = t.slotExampleHint;
  document.getElementById('jp-slot-input').placeholder = t.slotPlaceholder;
  document.getElementById('translate-btn').textContent = t.translateBtn;

  const qLabel = document.getElementById('quick-cand-label');
  if (qLabel) qLabel.textContent = t.quickCandLabel;

  document.getElementById('sec2-title').textContent = t.sec2Title;
  document.getElementById('sec2-hint').textContent = t.sec2Hint;

  const statusEl = document.getElementById('conv-status-badge');
  if (convActive) {
    statusEl.textContent = t.statusActive;
  } else if (['完了', 'Done', '완료', '已完成', 'Completado'].includes(statusEl.textContent)) {
    statusEl.textContent = t.statusDone;
  } else {
    statusEl.textContent = t.statusIdle;
  }

  updateConvProgressUI();
  updateConvTimerUI();
  renderLegendBar();
  renderTabs();
  renderFourColGrid();
  renderSentenceBoard();
  renderConvLogs();
}
let convTheme = localStorage.getItem('cb_conv_theme') || 'travel';
let convHistorySessions = JSON.parse(localStorage.getItem('cb_conv_history_sessions') || '[]');

function setConvInputOrder(isConversation) {
  const sec1 = document.getElementById('builder-sec1');
  const board = document.getElementById('sentence-board');
  const manualWrap = document.getElementById('conv-manual-input-wrap');
  const headerRow = sec1?.firstElementChild;
  if (!sec1 || !board || !manualWrap || !headerRow) return;

  if (isConversation) {
    headerRow.insertAdjacentElement('afterend', manualWrap);
    manualWrap.insertAdjacentElement('afterend', board);
  } else {
    headerRow.insertAdjacentElement('afterend', board);
    board.insertAdjacentElement('afterend', manualWrap);
  }
}
// ==========================================
// 5. Mode Switching (Builder vs Conversation)
// ==========================================
function setAppMode(mode) {
  if (appMode === mode && document.getElementById('four-col-grid')?.children.length > 0) return;
  appMode = mode;

  const btnBuilder = document.getElementById('mode-builder');
  const btnConv = document.getElementById('mode-conversation');
  const mainEl = document.getElementById('app-main');
  const gridEl = document.getElementById('workspace-grid');
  const convSec = document.getElementById('conversation-section');
  const builderPane = document.getElementById('builder-pane');
  const fourColGrid = document.getElementById('four-col-grid');
  const jpSlot = document.getElementById('jp-translation-slot');
  const noAiNotice = document.getElementById('conv-no-ai-notice');
  const manualWrap = document.getElementById('conv-manual-input-wrap');
  const builderBtns = document.getElementById('builder-action-buttons');

  document.getElementById('ai-feedback-box').classList.add('hidden');
  document.getElementById('ai-reply-box').classList.add('hidden');
  document.getElementById('svoc-decompose-box').classList.add('hidden');

  if (mode === 'conversation') {
    btnConv.className = 'px-2.5 py-1.5 rounded-lg text-xs font-bold transition bg-indigo-600 text-white shadow-xs';
    btnBuilder.className = 'px-2.5 py-1.5 rounded-lg text-xs font-bold transition text-slate-600 hover:text-slate-900';

    // PCでは 左=会話 / 右=入力・チャンク の2カラム
    mainEl.className = 'flex-1 max-w-[1440px] w-full mx-auto px-4 pt-5 space-y-5';
    gridEl.className = 'grid grid-cols-1 lg:grid-cols-12 gap-5 items-start';
    convSec.className = 'lg:col-span-5 lg:sticky lg:top-20 space-y-4 animate-fade-in min-w-0';
    builderPane.className = 'lg:col-span-7 space-y-5 min-w-0 overflow-hidden';

    // 会話モードでもチャンクは左右スクロールで選択
    fourColGrid.className = 'flex overflow-x-auto snap-x snap-mandatory gap-3 pb-2 no-scrollbar items-start w-full';

    jpSlot.classList.add('hidden');
    noAiNotice.classList.remove('hidden');
    manualWrap.classList.remove('hidden');
    builderBtns.classList.add('hidden');
    syncChunksToDirectInput();
    setConvInputOrder(true);
    syncConvSettingsPanel();
  } else {
    stopConvTimer();
    btnBuilder.className = 'px-2.5 py-1.5 rounded-lg text-xs font-bold transition bg-white text-slate-900 shadow-xs';
    btnConv.className = 'px-2.5 py-1.5 rounded-lg text-xs font-bold transition text-slate-600 hover:text-slate-900';

    // 文構築モードは従来のレイアウト（携帯：横スクロール / PC：4列グリッド）
    mainEl.className = 'flex-1 max-w-6xl w-full mx-auto px-4 pt-5 space-y-5';
    gridEl.className = 'space-y-5';
    convSec.className = 'hidden space-y-4 animate-fade-in';
    builderPane.className = 'space-y-5 min-w-0';
    fourColGrid.className = 'flex sm:grid overflow-x-auto sm:overflow-visible snap-x snap-mandatory sm:snap-none gap-3 sm:gap-4 pb-2 sm:pb-0 -mx-4 px-4 sm:mx-0 sm:px-0 no-scrollbar sm:grid-cols-2 lg:grid-cols-4 items-start';

    jpSlot.classList.remove('hidden');
    noAiNotice.classList.add('hidden');
    manualWrap.classList.add('hidden');
    builderBtns.classList.remove('hidden');
    setConvInputOrder(false);
  }

  renderFourColGrid();
}
// ==========================================
// 6. Custom Chunk Modal & Worker Proxy Call
// ==========================================
function openCustomChunkModal(colKey, colTitle) {
  modalTargetCol = colKey;
  document.getElementById('custom-modal-title').textContent = `＋ ${colTitle}`;
  document.getElementById('custom-jp-source').value = '';
  document.getElementById('custom-ai-error').classList.add('hidden');
  document.getElementById('custom-text-input').value = '';
  document.getElementById('custom-pinyin-input').value = '';
  document.getElementById('custom-sub-input').value = '';
  document.getElementById('custom-pinyin-wrap').style.display = currentLang === 'zh' ? 'block' : 'none';
  const m = document.getElementById('custom-chunk-modal');
  m.classList.remove('hidden');
  m.classList.add('flex');
  document.getElementById('custom-jp-source').focus();
}

function closeCustomChunkModal() {
  modalTargetCol = null;
  const m = document.getElementById('custom-chunk-modal');
  m.classList.add('hidden');
  m.classList.remove('flex');
}

async function callGemini(promptText) {
  const res = await fetch(PROXY_ENDPOINT, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ prompt: promptText })
  });

  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(data?.error || `通信エラー (${res.status})`);
  }
  return data;
}

async function translateCustomChunkDraft() {
  const jpInput = document.getElementById('custom-jp-source');
  const errBox = document.getElementById('custom-ai-error');
  const btn = document.getElementById('custom-ai-translate-btn');
  const sourceText = jpInput.value.trim();
  errBox.classList.add('hidden');
  if (!sourceText || !modalTargetCol) return;

  const targetLang = LANG_META[currentLang].label;
  const guideLang = getPromptGuideLang();
  const roleMap = {
    S: 'Subject / Intro chunk (S)',
    V: 'Verb / Predicate chunk (V)',
    O: 'Object / Target chunk (O)',
    C: 'Complement / Time / Place / Modifier chunk (C)'
  };
  const roleDesc = roleMap[modalTargetCol] || modalTargetCol;

  btn.disabled = true;
  btn.textContent = '⏳';

  try {
    const prompt = `As a language learning chunk helper, translate "${sourceText}" into a short ${targetLang} chunk suitable for "${roleDesc}".
Return JSON only:
{
  "text": "short translated phrase",
  "pinyin": "pinyin if Chinese, otherwise empty string",
  "sub": "short meaning in ${guideLang}"
}`;
    const r = await callGemini(prompt);
    if (!r.text) throw new Error('Empty translation result');
    document.getElementById('custom-text-input').value = r.text;
    if (currentLang === 'zh') {
      document.getElementById('custom-pinyin-input').value = r.pinyin || '';
    }
    document.getElementById('custom-sub-input').value = r.sub || sourceText;
    speakText(r.text, currentLang);
  } catch (e) {
    errBox.textContent = e.message;
    errBox.classList.remove('hidden');
  } finally {
    btn.disabled = false;
    btn.textContent = 'AI翻訳';
  }
}

function saveCustomChunk() {
  const text = document.getElementById('custom-text-input').value.trim();
  const pinyin = document.getElementById('custom-pinyin-input').value.trim();
  const sub = document.getElementById('custom-sub-input').value.trim();
  if (!text || !sub || !modalTargetCol) {
    showToast('フレーズと意味を入力してください');
    return;
  }
  if (!customChunks[currentLang]) customChunks[currentLang] = {};
  if (!customChunks[currentLang][currentTab]) customChunks[currentLang][currentTab] = {};
  if (!customChunks[currentLang][currentTab][modalTargetCol]) customChunks[currentLang][currentTab][modalTargetCol] = [];

  customChunks[currentLang][currentTab][modalTargetCol].push({
    text,
    pinyin: currentLang === 'zh' ? pinyin : '',
    sub,
    isCustom: true
  });
  saveCustomChunksStorage();
  closeCustomChunkModal();
  renderFourColGrid();
}

function deleteCustomChunk(colKey, idx) {
  const list = getCustomList(currentLang, currentTab, colKey);
  list.splice(idx, 1);
  saveCustomChunksStorage();
  renderFourColGrid();
}

// ==========================================
// 7. Rendering Tabs & Word-Order 4-Col Grid
// ==========================================
function setLanguage(lang) {
  if (currentLang === lang) return;
  currentLang = lang;
  sentenceChunks = [];
  document.getElementById('ai-feedback-box').classList.add('hidden');
  document.getElementById('ai-reply-box').classList.add('hidden');
  document.getElementById('svoc-decompose-box').classList.add('hidden');

  const btnJa = document.getElementById('lang-ja');
  const btnEn = document.getElementById('lang-en');
  const btnZh = document.getElementById('lang-zh');
  const btnEs = document.getElementById('lang-es');
  const btnKo = document.getElementById('lang-ko');

  const inactive = 'px-2.5 py-1.5 rounded-lg text-xs font-bold transition text-slate-600 hover:text-slate-900';
  btnJa.className = lang === 'ja' ? 'px-2.5 py-1.5 rounded-lg text-xs font-bold transition bg-white text-amber-700 shadow-xs' : inactive;
  btnEn.className = lang === 'en' ? 'px-2.5 py-1.5 rounded-lg text-xs font-bold transition bg-white text-blue-700 shadow-xs' : inactive;
  btnZh.className = lang === 'zh' ? 'px-2.5 py-1.5 rounded-lg text-xs font-bold transition bg-white text-rose-600 shadow-xs' : inactive;
  btnEs.className = lang === 'es' ? 'px-2.5 py-1.5 rounded-lg text-xs font-bold transition bg-white text-emerald-700 shadow-xs' : inactive;
  btnKo.className = lang === 'ko' ? 'px-2.5 py-1.5 rounded-lg text-xs font-bold transition bg-white text-indigo-700 shadow-xs' : inactive;

  renderLegendBar();
  renderTabs();
  renderFourColGrid();
  renderSentenceBoard();
  if (appMode === 'conversation') {
    resetConversation();
  }
}

function selectTab(tabKey) {
  currentTab = tabKey;
  renderTabs();
  renderFourColGrid();
}

function renderTabs() {
  const wrap = document.getElementById('category-tabs');
  wrap.replaceChildren();

  Object.entries(DEFAULT_TABS).forEach(([key, t]) => {
    const active = key === currentTab;
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = active
      ? 'px-3.5 py-2 rounded-xl text-xs font-bold border whitespace-nowrap transition bg-blue-600 text-white border-blue-600 shadow-2xs'
      : 'px-3.5 py-2 rounded-xl text-xs font-bold border whitespace-nowrap transition bg-white text-slate-700 border-slate-200 hover:bg-slate-50';
    btn.textContent = resolveSub(t.label);
    btn.addEventListener('click', () => selectTab(key));
    wrap.appendChild(btn);
  });
}

function createChunkCardElement(item, colBadge, cardBorderClass, isCustom, colKey, customIdx) {
  const t = tUi();
  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = isCustom
    ? 'w-full text-left px-3.5 py-2.5 rounded-xl bg-blue-50/40 border border-blue-300 shadow-2xs flex items-center justify-between gap-2 transition hover:bg-blue-50 active:scale-[0.99]'
    : `w-full text-left px-3.5 py-2.5 rounded-xl bg-white border ${cardBorderClass} shadow-2xs flex items-center justify-between gap-2 transition hover:shadow-xs active:scale-[0.99]`;

  const info = document.createElement('div');
  info.className = 'min-w-0';

  const titleRow = document.createElement('div');
  titleRow.className = 'flex items-center gap-1.5';

  const textEl = document.createElement('span');
  textEl.className = 'text-sm font-bold text-slate-900 truncate';
  textEl.textContent = item.text;
  titleRow.appendChild(textEl);

  if (isCustom) {
    const badge = document.createElement('span');
    badge.className = 'px-1.5 py-0.2 rounded bg-blue-100 text-blue-700 text-[10px] font-bold shrink-0';
    badge.textContent = t.customBadge;
    titleRow.appendChild(badge);
  }

  info.appendChild(titleRow);

  if (item.pinyin) {
    const pyEl = document.createElement('div');
    pyEl.className = 'text-[11px] text-rose-600 font-medium';
    pyEl.textContent = item.pinyin;
    info.appendChild(pyEl);
  }

  const subEl = document.createElement('div');
  subEl.className = isCustom ? 'text-[11px] text-slate-600 truncate' : 'text-[11px] text-slate-500 truncate';
  subEl.textContent = resolveSub(item.sub);
  info.appendChild(subEl);

  btn.appendChild(info);

  if (isCustom) {
    const actions = document.createElement('div');
    actions.className = 'flex items-center gap-1 shrink-0';

    const delBtn = document.createElement('button');
    delBtn.type = 'button';
    delBtn.className = 'w-6 h-6 rounded-lg hover:bg-rose-100 text-slate-400 hover:text-rose-600 text-xs font-bold flex items-center justify-center';
    delBtn.title = t.deleteBtn;
    delBtn.textContent = '✕';
    delBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      deleteCustomChunk(colKey, customIdx);
    });

    const plusSpan = document.createElement('span');
    plusSpan.className = 'w-6 h-6 rounded-lg bg-blue-600 text-white text-sm font-bold flex items-center justify-center';
    plusSpan.textContent = '+';

    actions.appendChild(delBtn);
    actions.appendChild(plusSpan);
    btn.appendChild(actions);
  } else {
    const plusSpan = document.createElement('span');
    plusSpan.className = 'w-6 h-6 rounded-lg bg-slate-100 text-slate-500 text-sm font-bold flex items-center justify-center shrink-0';
    plusSpan.textContent = '+';
    btn.appendChild(plusSpan);
  }

  btn.addEventListener('click', () => {
    onChunkCardClick({ ...item, role: colBadge });
  });

  return btn;
}

function renderFourColGrid() {
  const t = tUi();
  const grid = document.getElementById('four-col-grid');
  if (!grid) return;
  grid.replaceChildren();
  const tabData = DEFAULT_TABS[currentTab]?.[currentLang] || { S: [], V: [], O: [], C: [] };

  getOrderedCols(currentLang).forEach(col => {
    const colHeaderLabel = t.colHeaders?.[col.key] || col.key;
    const colBox = document.createElement('div');
    const colLayoutCls = appMode === 'conversation'
      ? 'shrink-0 w-[82vw] sm:w-[300px] snap-start'
      : 'shrink-0 w-[82vw] max-w-[340px] sm:w-auto sm:max-w-none snap-start';
    colBox.className = `${colLayoutCls} rounded-2xl border ${col.headerBg} p-3 space-y-2.5`;

    const header = document.createElement('div');
    header.className = 'flex items-center justify-between gap-1 px-0.5';

    const left = document.createElement('div');
    left.className = 'flex items-center gap-1.5 text-xs font-bold text-slate-800';

    const badge = document.createElement('span');
    badge.className = `w-5 h-5 rounded-md ${col.badgeBg} text-[11px] font-extrabold flex items-center justify-center shadow-2xs`;
    badge.textContent = col.badge;

    const titleSpan = document.createElement('span');
    titleSpan.textContent = colHeaderLabel;

    left.appendChild(badge);
    left.appendChild(titleSpan);

    const addBtn = document.createElement('button');
    addBtn.type = 'button';
    addBtn.className = 'px-2 py-1 rounded-lg bg-white hover:bg-slate-100 text-slate-700 border border-slate-200 text-[11px] font-bold transition shrink-0';
    addBtn.textContent = t.addChunkBtn;
    addBtn.addEventListener('click', () => openCustomChunkModal(col.key, `${col.badge}: ${colHeaderLabel}`));

    header.appendChild(left);
    header.appendChild(addBtn);
    colBox.appendChild(header);

    const listWrap = document.createElement('div');
    listWrap.className = 'space-y-2';

    const baseItems = tabData[col.key] || [];
    baseItems.forEach(item => {
      listWrap.appendChild(createChunkCardElement(item, col.badge, col.cardBorder, false, col.key, -1));
    });

    const extraItems = getCustomList(currentLang, currentTab, col.key);
    extraItems.forEach((item, idx) => {
      listWrap.appendChild(createChunkCardElement(item, col.badge, col.cardBorder, true, col.key, idx));
    });

    colBox.appendChild(listWrap);
    grid.appendChild(colBox);
  });
}

function onChunkCardClick(item) {
  speakText(item.text, currentLang);
  addChunk(item);
}

// ==========================================
// 8. Sentence Board Actions
// ==========================================
function addChunk(item) {
  sentenceChunks.push(item);
  document.getElementById('ai-feedback-box').classList.add('hidden');
  document.getElementById('ai-reply-box').classList.add('hidden');
  document.getElementById('svoc-decompose-box').classList.add('hidden');
  renderSentenceBoard();
  syncChunksToDirectInput();
}

function removeChunkAt(idx) {
  sentenceChunks.splice(idx, 1);
  renderSentenceBoard();
  syncChunksToDirectInput();
}

function moveChunk(idx, delta) {
  const target = idx + delta;
  if (target < 0 || target >= sentenceChunks.length) return;
  const temp = sentenceChunks[idx];
  sentenceChunks[idx] = sentenceChunks[target];
  sentenceChunks[target] = temp;
  renderSentenceBoard();
  syncChunksToDirectInput();
}

function undoChunk() {
  sentenceChunks.pop();
  renderSentenceBoard();
  syncChunksToDirectInput();
}

function clearSentence() {
  sentenceChunks = [];
  document.getElementById('ai-feedback-box').classList.add('hidden');
  document.getElementById('ai-reply-box').classList.add('hidden');
  document.getElementById('svoc-decompose-box').classList.add('hidden');
  renderSentenceBoard();
  if (appMode === 'conversation') {
    document.getElementById('conv-direct-input').value = '';
  }
}

function syncChunksToDirectInput() {
  if (appMode !== 'conversation') return;
  const built = buildFullText();
  if (built) {
    document.getElementById('conv-direct-input').value = built;
  }
}

function buildFullText() {
  if (sentenceChunks.length === 0) return '';
  if (currentLang === 'zh' || currentLang === 'ja') {
    return sentenceChunks.map(c => c.text).join('');
  }
  return sentenceChunks
    .map(c => c.text.trim())
    .join(' ')
    .replace(/\s+([,.?!])/g, '$1');
}

function renderSentenceBoard() {
  const t = tUi();
  const board = document.getElementById('sentence-board');
  const preview = document.getElementById('preview-text');
  const sub = document.getElementById('preview-sub');
  board.replaceChildren();

  if (sentenceChunks.length === 0) {
    const empty = document.createElement('span');
    empty.className = 'text-xs sm:text-sm text-slate-400 mx-auto';
    empty.textContent = t.emptyBoard;
    board.appendChild(empty);

    preview.textContent = t.previewEmpty;
    preview.className = 'text-lg sm:text-xl font-bold text-slate-400';
    sub.textContent = t.previewSubEmpty;
    return;
  }

  const roleColors = {
    S: 'bg-blue-600 text-white',
    V: 'bg-indigo-600 text-white',
    O: 'bg-emerald-600 text-white',
    C: 'bg-amber-500 text-white',
    AI: 'bg-emerald-600 text-white'
  };

  sentenceChunks.forEach((c, idx) => {
    const chip = document.createElement('div');
    chip.className = c.isAI
      ? 'cursor-pointer px-3 py-2 rounded-xl border bg-emerald-50 border-emerald-300 text-emerald-950 shadow-2xs flex items-center gap-2 hover:border-rose-300 transition'
      : 'cursor-pointer px-3 py-2 rounded-xl border bg-white border-blue-200 text-slate-900 shadow-2xs flex items-center gap-2 hover:border-rose-300 transition';
    chip.addEventListener('click', () => removeChunkAt(idx));

    const body = document.createElement('div');
    const top = document.createElement('div');
    top.className = 'flex items-center gap-1.5';

    const badgeKey = c.isAI ? 'AI' : (c.role || '');
    if (badgeKey) {
      const badge = document.createElement('span');
      badge.className = `px-1.5 py-0.2 rounded text-[9px] font-extrabold ${roleColors[badgeKey] || 'bg-slate-600 text-white'}`;
      badge.textContent = badgeKey;
      top.appendChild(badge);
    }

    const txt = document.createElement('span');
    txt.className = 'text-sm font-bold';
    txt.textContent = c.text;
    top.appendChild(txt);
    body.appendChild(top);

    if (c.pinyin) {
      const py = document.createElement('div');
      py.className = 'text-[10px] text-rose-600';
      py.textContent = c.pinyin;
      body.appendChild(py);
    }

    const subEl = document.createElement('div');
    subEl.className = 'text-[10px] text-slate-500';
    subEl.textContent = resolveSub(c.sub);
    body.appendChild(subEl);

    const mover = document.createElement('div');
    mover.className = 'flex flex-col gap-0.5 text-[10px] text-slate-400';

    const prevBtn = document.createElement('button');
    prevBtn.type = 'button';
    prevBtn.className = 'hover:text-slate-800 px-0.5';
    prevBtn.textContent = '◀';
    prevBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      moveChunk(idx, -1);
    });

    const nextBtn = document.createElement('button');
    nextBtn.type = 'button';
    nextBtn.className = 'hover:text-slate-800 px-0.5';
    nextBtn.textContent = '▶';
    nextBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      moveChunk(idx, 1);
    });

    mover.appendChild(prevBtn);
    mover.appendChild(nextBtn);

    chip.appendChild(body);
    chip.appendChild(mover);
    board.appendChild(chip);
  });

  preview.textContent = buildFullText();
  preview.className = 'text-lg sm:text-xl font-bold text-slate-900';
  const guideText = sentenceChunks.map(c => resolveSub(c.sub)).filter(Boolean).join(' / ');
  if (currentLang === 'zh') {
    const py = sentenceChunks.map(c => c.pinyin || '').filter(Boolean).join(' ');
    sub.textContent = `${py ? py + ' ｜ ' : ''}${guideText}`;
  } else {
    sub.textContent = guideText;
  }
}

function copySentence() {
  const txt = buildFullText();
  if (!txt) return;
  navigator.clipboard?.writeText(txt);
  showToast(tUi().toastCopied);
}

// ==========================================
// 9. Conversation Mode Logic
// ==========================================
function setConvOrder(order) {
  if (convActive) return;
  convOrder = order;
  const bFirst = document.getElementById('order-first');
  const bSecond = document.getElementById('order-second');
  const activeCls = 'py-2 px-2.5 rounded-lg font-bold border transition bg-blue-600 text-white border-blue-600';
  const inactiveCls = 'py-2 px-2.5 rounded-lg font-bold border transition bg-white text-slate-700 border-slate-300 hover:bg-slate-100';
  bFirst.className = order === 'first' ? activeCls : inactiveCls;
  bSecond.className = order === 'second' ? activeCls : inactiveCls;
  updateConvProgressUI();
}

function stopConvTimer() {
  if (convTimerId) {
    clearInterval(convTimerId);
    convTimerId = null;
  }
}

function startConvTimer() {
  stopConvTimer();
  convRemainingSec = convTimeLimit;
  document.getElementById('conv-timeout-notice').classList.add('hidden');
  updateConvTimerUI();

  convTimerId = setInterval(() => {
    convRemainingSec -= 1;
    updateConvTimerUI();
    if (convRemainingSec <= 0) {
      stopConvTimer();
      document.getElementById('conv-timeout-notice').classList.remove('hidden');
    }
  }, 1000);
}
// 9. Conversation Mode Logic の中にある updateConvTimerUI() の直前あたり
function syncConvSettingsPanel() {
  const panel = document.getElementById('conv-settings-panel');
  const liveMeta = document.getElementById('conv-live-meta');
  const inlineReset = document.getElementById('conv-inline-reset-btn');
  if (!panel) return;

  panel.classList.toggle('hidden', convActive);
  panel.style.display = convActive ? 'none' : '';

  liveMeta?.classList.toggle('hidden', !convActive);
  inlineReset?.classList.toggle('hidden', !convActive);
  updateConvLiveMeta();
}

function updateConvLiveMeta() {
  const liveMeta = document.getElementById('conv-live-meta');
  if (!liveMeta || !convActive) return;
  const t = tUi();
  const timerTxt = convAwaitingReply
    ? `${t.timerRemainingPrefix} ${Math.max(0, convRemainingSec)}${t.timerSecUnit}`
    : `${t.timerLimitPrefix} ${convTimeLimit}${t.timerSecUnit}`;
  liveMeta.textContent = `${convCurrentTurn}/${convMaxTurns} · ${timerTxt}`;
}

function updateConvTimerUI() {
  const t = tUi();
  const el = document.getElementById('conv-timer-display');
  if (!convActive || !convAwaitingReply) {
    el.textContent = `${t.timerLimitPrefix} ${convTimeLimit} ${t.timerSecUnit}`;
    el.className = 'px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-600 font-mono text-xs';
    return;
  }
  el.textContent = `${t.timerRemainingPrefix} ${Math.max(0, convRemainingSec)} ${t.timerSecUnit}`;
  if (convRemainingSec <= 5) {
    el.className = 'px-2.5 py-0.5 rounded-full bg-rose-100 text-rose-700 font-mono text-xs animate-pulse';
  } else if (convRemainingSec <= 10) {
    el.className = 'px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-800 font-mono text-xs';
  } else {
    el.className = 'px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 font-mono text-xs';
  }
  if (convActive) updateConvLiveMeta();
}

function updateConvProgressUI() {
  const t = tUi();
  const pct = convMaxTurns > 0 ? Math.min(100, Math.round((convCurrentTurn / convMaxTurns) * 100)) : 0;
  const sideLabel = convOrder === 'first' ? t.orderFirst : t.orderSecond;
  document.getElementById('conv-turn-label').textContent = `${t.turnProgress}: ${convCurrentTurn} / ${convMaxTurns} (${sideLabel})`;
  document.getElementById('conv-progress-bar').style.width = `${pct}%`;
}

function resetConversation() {
  const t = tUi();
  stopConvTimer();
  convActive = false;
  convCurrentTurn = 0;
  convAwaitingReply = false;
  convLogs = [];
  sentenceChunks = [];
  renderSentenceBoard();
  document.getElementById('conv-direct-input').value = '';
  document.getElementById('conv-timeout-notice').classList.add('hidden');
  document.getElementById('conv-summary-box').classList.add('hidden');
  document.getElementById('conv-status-badge').textContent = t.statusIdle;
  document.getElementById('conv-status-badge').className = 'px-3 py-1 rounded-full bg-slate-100 text-slate-700 text-xs font-bold';
  renderConvLogs();
  updateConvProgressUI();
  updateConvTimerUI();
  syncConvSettingsPanel();
}

async function startConversation() {
  const t = tUi();
  const turnsVal = parseInt(document.getElementById('conv-max-turns').value, 10);
  const secVal = parseInt(document.getElementById('conv-time-limit').value, 10);
  convMaxTurns = Number.isFinite(turnsVal) && turnsVal >= 1 ? Math.min(10, turnsVal) : 4;
  convTimeLimit = Number.isFinite(secVal) && secVal >= 5 ? Math.min(300, secVal) : 30;
  document.getElementById('conv-max-turns').value = convMaxTurns;
  document.getElementById('conv-time-limit').value = convTimeLimit;

  stopConvTimer();
  convActive = true;
  convCurrentTurn = 1;
  convLogs = [];
  sentenceChunks = [];
  renderSentenceBoard();
  document.getElementById('conv-direct-input').value = '';
  document.getElementById('conv-summary-box').classList.add('hidden');
  document.getElementById('conv-status-badge').textContent = t.statusActive;
  document.getElementById('conv-status-badge').className = 'px-3 py-1 rounded-full bg-indigo-100 text-indigo-800 text-xs font-bold';
  updateConvProgressUI();
  renderConvLogs();
  syncConvSettingsPanel();

  if (convOrder === 'first') {
    convAwaitingReply = true;
    startConvTimer();
  } else {
    convAwaitingReply = false;
    updateConvTimerUI();
    const res = await requestAiLine(null, true, true);
    if (convActive) {
      convAwaitingReply = true;
      if (res.ok) startConvTimer();
    }
  }
}

function appendTypingIndicator(labelText) {
  const logBox = document.getElementById('conv-log');
  const typing = document.createElement('div');
  typing.id = 'conv-typing';
  typing.className = 'text-xs text-slate-500 italic px-2';
  typing.textContent = labelText;
  logBox.appendChild(typing);
  logBox.scrollTop = logBox.scrollHeight;
}

function removeTypingIndicator() {
  document.getElementById('conv-typing')?.remove();
}

async function requestAiLine(historyText, isOpening = false, autoSpeak = true) {
  const sendBtn = document.getElementById('conv-send-btn');
  sendBtn.disabled = true;
  appendTypingIndicator('🤖 AI...');

  try {
    const langLabel = LANG_META[currentLang].label;
    const guideLang = getPromptGuideLang();
    const themeMeta = CONV_THEMES[convTheme];
    const themeLine = themeMeta?.prompt ? `Theme: ${themeMeta.prompt}.\n` : '';

const prompt = isOpening
      ? `As a conversation partner in a language learning app, write a short opening line in ${langLabel}.
${themeLine}Keep it simple, natural, and easy to reply to.
Return JSON only:
{
  "sentence": "opening line",
  "pinyin": "pinyin if Chinese, otherwise empty string",
  "guide_meaning": "meaning in ${guideLang}"
}`
: `As a conversation partner in a language learning app, write a short, natural reply in ${langLabel}.
${themeLine}Conversation history:
${historyText}

Return JSON only:
{
  "sentence": "AI reply",
  "pinyin": "pinyin if Chinese, otherwise empty string",
  "guide_meaning": "meaning in ${guideLang}"
}`;

    const r = await callGemini(prompt);
    removeTypingIndicator();
    const aiText = String(r.sentence || '').trim();
    if (!aiText) throw new Error('Empty AI reply');

    convLogs.push({
      speaker: 'ai',
      text: aiText,
      pinyin: currentLang === 'zh' ? String(r.pinyin || '').trim() : '',
      jp: String(r.guide_meaning || '').trim(),
      timedOut: false,
      isError: false
    });
    renderConvLogs();
    if (autoSpeak) speakText(aiText, currentLang);
    return { ok: true, text: aiText };
  } catch (e) {
    removeTypingIndicator();
    convLogs.push({ speaker: 'ai', text: `⚠️ ${e.message}`, pinyin: '', jp: '', timedOut: false, isError: true });
    renderConvLogs();
    showToast(e.message);
    return { ok: false, text: '' };
  } finally {
    sendBtn.disabled = false;
  }
}

function saveConvSessionToHistory() {
  const cleanLogs = convLogs.filter(m => !m.isError);
  if (cleanLogs.length === 0) return null;
  const session = {
    id: Date.now(),
    savedAt: new Date().toLocaleString('ja-JP'),
    lang: currentLang,
    theme: convTheme,
    turns: convMaxTurns,
    logs: cleanLogs,
    analysis: null
  };
  convHistorySessions.unshift(session);
  convHistorySessions = convHistorySessions.slice(0, 50);
  localStorage.setItem('cb_conv_history_sessions', JSON.stringify(convHistorySessions));
  return session;
}

async function translateUserLogGuideMeaning(logIndex, userText) {
  const target = convLogs[logIndex];
  if (!target || target.speaker !== 'user' || !userText) return;

  try {
    const langLabel = LANG_META[currentLang]?.label || currentLang;
    const guideLang = getPromptGuideLang();
    const prompt = `Translate this ${langLabel} user message into natural ${guideLang} for a conversation log.
Text: "${userText}"
Return JSON only:
{
  "guide_meaning": "meaning in ${guideLang}"
}`;
    const r = await callGemini(prompt);
    const meaning = String(r?.guide_meaning || '').trim();
    if (!meaning || !convLogs[logIndex]) return;
    convLogs[logIndex].jp = meaning;
    renderConvLogs();
  } catch (_) {
    // 翻訳失敗時はログ表示を壊さず黙ってスキップ
  }
}

async function submitConversationTurn() {
  if (!convActive || !convAwaitingReply) return;

  const directVal = document.getElementById('conv-direct-input').value.trim();
  const boardVal = buildFullText().trim();
  const userText = directVal || boardVal;
  if (!userText) return;

  const timedOut = convRemainingSec <= 0;
  const isFinalTurn = convCurrentTurn >= convMaxTurns;
  stopConvTimer();
  convAwaitingReply = false;
  updateConvTimerUI();

  const guideHint = sentenceChunks.length > 0 ? sentenceChunks.map(c => resolveSub(c.sub)).filter(Boolean).join(' / ') : '';
  const pyHint = currentLang === 'zh' ? sentenceChunks.map(c => c.pinyin || '').filter(Boolean).join(' ') : '';
  const userLogIndex = convLogs.length;
  convLogs.push({
    speaker: 'user',
    text: userText,
    pinyin: pyHint,
    jp: guideHint || '...',
    timedOut,
    isError: false
  });

  sentenceChunks = [];
  renderSentenceBoard();
  document.getElementById('conv-direct-input').value = '';
  document.getElementById('conv-timeout-notice').classList.add('hidden');
  renderConvLogs();

  if (!guideHint) {
    translateUserLogGuideMeaning(userLogIndex, userText);
  }
  const historyText = convLogs
    .filter(m => !m.isError)
    .map(m => `${m.speaker === 'ai' ? 'AI' : 'User'}: ${m.text}`)
    .join('\n');

  // 1. プレイヤーの音声再生（完了待機）と AI の返答取得を同時に開始
  const userSpeechPromise = speakTextAsync(userText, currentLang);
  const aiRes = await requestAiLine(historyText, false, false);

  // 2. プレイヤーの言葉を読み終わるまで必ず待つ
  await userSpeechPromise;

  // 3. プレイヤーの読み上げが終わってから、AIの言葉を読み上げる
  if (aiRes.ok && aiRes.text) {
    await speakTextAsync(aiRes.text, currentLang);
  }

  if (isFinalTurn) {
    finishConversation();
    return;
  }

  convCurrentTurn += 1;
  updateConvProgressUI();
  convAwaitingReply = true;
  if (aiRes.ok) startConvTimer();
}

function finishConversation() {
  const t = tUi();
  stopConvTimer();
  convActive = false;
  convAwaitingReply = false;
  updateConvTimerUI();
  syncConvSettingsPanel();
  document.getElementById('conv-status-badge').textContent = t.statusDone;
  document.getElementById('conv-status-badge').className = 'px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold';

  const savedSession = saveConvSessionToHistory();

  const sumBox = document.getElementById('conv-summary-box');
  sumBox.replaceChildren();
  sumBox.classList.remove('hidden');

  const userCount = convLogs.filter(m => m.speaker === 'user').length;
  const timeoutCount = convLogs.filter(m => m.speaker === 'user' && m.timedOut).length;

  const wrap = document.createElement('div');
  wrap.className = 'p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 flex flex-wrap items-center justify-between gap-2 text-xs';

  const info = document.createElement('div');
  info.innerHTML = `<div class="font-bold text-emerald-950">🎉 ${convMaxTurns} / ${convMaxTurns} 完了（履歴に保存済み）</div>
                    <div class="text-emerald-800 mt-0.5">発言 ${userCount}回 / 時間超過 ${timeoutCount}回</div>`;

  const actions = document.createElement('div');
  actions.className = 'flex items-center gap-2';

  if (savedSession) {
    const analyzeBtn = document.createElement('button');
    analyzeBtn.type = 'button';
    analyzeBtn.className = 'px-3.5 py-2 rounded-xl bg-violet-600 hover:bg-violet-700 text-white font-bold transition';
    analyzeBtn.textContent = '📊 口癖・10フレーズ分析';
    analyzeBtn.addEventListener('click', () => openConvHistoryModal(savedSession.id));
    actions.appendChild(analyzeBtn);
  }

  const retryBtn = document.createElement('button');
  retryBtn.type = 'button';
  retryBtn.className = 'px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold transition';
  retryBtn.textContent = t.convStart;
  retryBtn.addEventListener('click', startConversation);
  actions.appendChild(retryBtn);

  wrap.appendChild(info);
  wrap.appendChild(actions);
  sumBox.appendChild(wrap);
}

async function analyzeConvSession(sessionId, cardBody) {
  const session = convHistorySessions.find(s => s.id === sessionId);
  if (!session) return;
  cardBody.innerHTML = '<div class="text-violet-700 font-bold py-2">✨ ログを解析中（口癖・丁寧言い換え・10フレーズ）...</div>';

  try {
    const userLines = session.logs.filter(m => m.speaker === 'user').map((m, i) => `${i + 1}. ${m.text}`).join('\n');
    const langLabel = LANG_META[session.lang]?.label || session.lang;
    const themeLabel = CONV_THEMES[session.theme]?.label || session.theme;
    const guideLang = getPromptGuideLang();

    const prompt = `Analyze the user's ${langLabel} lines in a "${themeLabel}" conversation.
User lines:
${userLines || '(none)'}

Return JSON only:
{
  "habits": "summary of user habits, repeated words, or tone tendencies in ${guideLang}",
  "rewrites": [
{ "original": "user phrase", "polite": "more polite / natural rewrite", "reason": "short reason in ${guideLang}" }
  ],
  "next10Phrases": [
{ "phrase": "recommended phrase in ${langLabel}", "pinyin": "pinyin if Chinese else empty", "meaning": "meaning in ${guideLang}" }
  ]
}
Ensure "next10Phrases" has exactly 10 practical phrases for the next step.`;

    const res = await callGemini(prompt);
    session.analysis = res;
    localStorage.setItem('cb_conv_history_sessions', JSON.stringify(convHistorySessions));
    renderConvHistoryModal();
  } catch (e) {
    cardBody.innerHTML = `<div class="text-rose-600 font-bold py-2">エラー: ${e.message}</div>`;
  }
}

function renderConvHistoryModal() {
  const list = document.getElementById('conv-history-list');
  if (!list) return;
  list.replaceChildren();

  if (convHistorySessions.length === 0) {
    list.innerHTML = '<div class="text-slate-400 text-center py-8">保存された会話履歴はまだありません。</div>';
    return;
  }

  convHistorySessions.forEach(session => {
    const card = document.createElement('div');
    card.className = 'p-3.5 rounded-xl bg-slate-50 border border-slate-200 space-y-2.5';
    const themeLabel = CONV_THEMES[session.theme]?.label || session.theme;

    const header = document.createElement('div');
    header.className = 'flex flex-wrap items-center justify-between gap-2';
    header.innerHTML = `<div><span class="px-2 py-0.5 rounded bg-indigo-100 text-indigo-800 font-bold mr-1.5">${session.lang.toUpperCase()}</span>
                        <span class="font-bold text-slate-900">${themeLabel}</span>
                        <span class="text-slate-400 ml-2">${session.savedAt}</span></div>`;

    const analyzeBtn = document.createElement('button');
    analyzeBtn.type = 'button';
    analyzeBtn.className = 'px-3 py-1.5 rounded-lg bg-violet-600 hover:bg-violet-700 text-white font-bold transition';
    analyzeBtn.textContent = session.analysis ? '↻ 再分析' : '✨ AIで分析';
    header.appendChild(analyzeBtn);

    const body = document.createElement('div');
    body.className = 'space-y-2';
    analyzeBtn.addEventListener('click', () => analyzeConvSession(session.id, body));

    if (session.analysis) {
      const a = session.analysis;
      const habitsDiv = document.createElement('div');
      habitsDiv.className = 'p-2.5 rounded-lg bg-white border border-slate-200';
      habitsDiv.innerHTML = `<div class="font-bold text-slate-800 mb-1">🔍 口癖・傾向</div><div class="text-slate-700">${a.habits || ''}</div>`;
      body.appendChild(habitsDiv);

      if (Array.isArray(a.rewrites) && a.rewrites.length > 0) {
        const rwDiv = document.createElement('div');
        rwDiv.className = 'p-2.5 rounded-lg bg-white border border-emerald-200 space-y-1';
        rwDiv.innerHTML = `<div class="font-bold text-emerald-900">💡 丁寧に言い直せる部分</div>` +
          a.rewrites.map(r => `<div class="pt-1 border-t border-emerald-100"><span class="line-through text-slate-400">${r.original}</span> → <b class="text-emerald-800">${r.polite}</b><div class="text-slate-500 text-[11px]">${r.reason}</div></div>`).join('');
        body.appendChild(rwDiv);
      }

      if (Array.isArray(a.next10Phrases) && a.next10Phrases.length > 0) {
        const pDiv = document.createElement('div');
        pDiv.className = 'p-2.5 rounded-lg bg-white border border-violet-200 space-y-1';
        pDiv.innerHTML = `<div class="font-bold text-violet-900">🚀 次のステップで覚える10フレーズ</div>` +
          a.next10Phrases.map((p, idx) => `<div class="pt-1 border-t border-violet-100"><b>${idx + 1}. ${p.phrase}</b> ${p.pinyin ? `<span class="text-rose-500 text-[11px]">(${p.pinyin})</span>` : ''} — <span class="text-slate-600">${p.meaning}</span></div>`).join('');
        body.appendChild(pDiv);
      }
    }

    card.appendChild(header);
    card.appendChild(body);
    list.appendChild(card);
  });
}

function openConvHistoryModal(focusSessionId = null) {
  renderConvHistoryModal();
  const m = document.getElementById('conv-history-modal');
  m.classList.remove('hidden');
  m.classList.add('flex');
  if (focusSessionId) {
    const list = document.getElementById('conv-history-list');
    if (list) list.scrollTop = 0;
  }
}

function closeConvHistoryModal() {
  const m = document.getElementById('conv-history-modal');
  m.classList.add('hidden');
  m.classList.remove('flex');
}

function renderConvLogs() {
  const t = tUi();
  const logBox = document.getElementById('conv-log');
  logBox.replaceChildren();

  if (convLogs.length === 0) {
    const empty = document.createElement('div');
    empty.className = 'text-slate-400 text-center py-10';
    empty.textContent = convActive ? t.convLogActiveEmpty : t.convLogIdleEmpty;
    logBox.appendChild(empty);
    return;
  }

  convLogs.forEach(m => {
    const isAi = m.speaker === 'ai';
    const row = document.createElement('div');
    row.className = `flex ${isAi ? 'justify-start' : 'justify-end'}`;

    const bubble = document.createElement('div');
    const bubbleCls = m.isError
      ? 'bg-rose-50 border-rose-300 text-rose-900'
      : isAi
        ? 'bg-white border-slate-200 text-slate-900'
        : 'bg-blue-600 border-blue-600 text-white';
    bubble.className = `max-w-[85%] px-3.5 py-2.5 rounded-2xl border ${bubbleCls} shadow-2xs space-y-1`;

    const top = document.createElement('div');
    top.className = 'flex items-center justify-between gap-3';

    const sender = document.createElement('span');
    sender.className = 'text-[10px] font-bold opacity-80';
    sender.textContent = `${isAi ? '🤖 AI' : '🙋 You'}${m.timedOut ? ' (⏰)' : ''}`;
    top.appendChild(sender);

    if (!m.isError) {
      const spkBtn = document.createElement('button');
      spkBtn.type = 'button';
      spkBtn.className = 'px-1.5 py-0.5 rounded bg-black/10 hover:bg-black/20 text-[10px] font-bold';
      spkBtn.textContent = '🔊';
      spkBtn.addEventListener('click', () => speakText(m.text, currentLang));
      top.appendChild(spkBtn);
    }

    bubble.appendChild(top);

    const mainTxt = document.createElement('div');
    mainTxt.className = 'text-sm font-bold';
    mainTxt.textContent = m.text;
    bubble.appendChild(mainTxt);

    if (m.pinyin) {
      const pyEl = document.createElement('div');
      pyEl.className = `text-[11px] font-medium ${isAi ? 'text-rose-600' : 'text-amber-200'}`;
      pyEl.textContent = m.pinyin;
      bubble.appendChild(pyEl);
    }

    if (m.jp) {
      const jpEl = document.createElement('div');
      jpEl.className = `text-[11px] ${m.isError ? 'text-rose-700' : (isAi ? 'text-slate-500' : 'text-blue-100')}`;
      jpEl.textContent = m.jp;
      bubble.appendChild(jpEl);
    }

    row.appendChild(bubble);
    logBox.appendChild(row);
  });

  logBox.scrollTop = logBox.scrollHeight;
}

// ==========================================
// 10. AI Features (via Worker Proxy)
// ==========================================
function renderQuickTranslateButtons() {
  const wrap = document.getElementById('quick-translate-list');
  const label = document.createElement('span');
  label.id = 'quick-cand-label';
  label.className = 'text-emerald-800 font-semibold mr-1';
  label.textContent = tUi().quickCandLabel;
  wrap.replaceChildren(label);

  QUICK_JP_CANDIDATES.forEach(jp => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'px-2.5 py-1 rounded-full bg-white hover:bg-emerald-100 text-emerald-800 border border-emerald-200 font-medium transition';
    btn.textContent = `+ ${jp}`;
    btn.addEventListener('click', () => quickTranslate(jp));
    wrap.appendChild(btn);
  });
}

async function quickTranslate(jp) {
  if (appMode === 'conversation') {
    showToast(tUi().toastNoAiInConv);
    return;
  }
  document.getElementById('jp-slot-input').value = jp;
  await translateAndAppend();
}

async function translateAndAppend() {
  if (appMode === 'conversation') {
    showToast(tUi().toastNoAiInConv);
    return;
  }
  const input = document.getElementById('jp-slot-input');
  const errBox = document.getElementById('translate-error');
  const btn = document.getElementById('translate-btn');
  const sourceText = input.value.trim();
  errBox.classList.add('hidden');
  if (!sourceText) return;

  const context = buildFullText();
  const targetLang = LANG_META[currentLang].label;
  const guideLang = getPromptGuideLang();
  btn.disabled = true;

  try {
    const prompt = `As a context-aware translation engine for a language learning app, translate "${sourceText}" into a natural ${targetLang} chunk that fits right after the current sentence "${context || '(empty)'}".
Return JSON only:
{
  "text": "translated phrase",
  "pinyin": "pinyin if Chinese, otherwise empty string",
  "sub": "short meaning in ${guideLang}"
}`;
    const r = await callGemini(prompt);
    if (!r.text) throw new Error('Empty translation result');
    speakText(r.text, currentLang);
    addChunk({
      text: r.text,
      pinyin: currentLang === 'zh' ? (r.pinyin || '') : '',
      sub: r.sub || sourceText,
      isAI: true
    });
    input.value = '';
  } catch (e) {
    errBox.textContent = e.message;
    errBox.classList.remove('hidden');
  } finally {
    btn.disabled = false;
    btn.textContent = tUi().translateBtn;
  }
}

function renderBoxError(box, message) {
  box.replaceChildren();
  const err = document.createElement('div');
  err.className = 'p-3 rounded-xl bg-rose-50 text-xs text-rose-700 font-semibold';
  err.textContent = message;
  box.appendChild(err);
}

async function checkWithAI() {
  const sentence = buildFullText();
  if (!sentence) return;
  const t = tUi();
  const box = document.getElementById('ai-feedback-box');
  const btn = document.getElementById('ai-check-btn');
  btn.disabled = true;
  box.classList.remove('hidden');
  box.replaceChildren();

  const loading = document.createElement('div');
  loading.className = 'p-3 rounded-xl bg-indigo-50 text-xs text-indigo-700';
  loading.textContent = '✨ ...';
  box.appendChild(loading);

  try {
    const langLabel = LANG_META[currentLang].label;
    const guideLang = getPromptGuideLang();
    const prompt = `Evaluate the naturalness of this ${langLabel} sentence and provide a natural version, meaning, and brief tip in ${guideLang}.
Sentence: "${sentence}"
Return JSON only:
{
  "natural_sentence": "natural sentence",
  "pinyin": "pinyin if Chinese, otherwise empty string",
  "guide_meaning": "meaning in ${guideLang}",
  "advice": "brief tip in ${guideLang}"
}`;
    const r = await callGemini(prompt);
    const natText = String(r.natural_sentence || sentence).trim();
    const natPinyin = currentLang === 'zh' ? String(r.pinyin || '').trim() : '';
    const natMeaning = String(r.guide_meaning || '').trim();
    const natAdvice = String(r.advice || '').trim();

    box.replaceChildren();
    const card = document.createElement('div');
    card.className = 'p-3.5 rounded-xl bg-indigo-50 border border-indigo-200 space-y-2 text-xs';

    const top = document.createElement('div');
    top.className = 'flex flex-wrap items-center justify-between gap-2';

    const title = document.createElement('span');
    title.className = 'font-bold text-indigo-900';
    title.textContent = t.aiCheck;

    const btnGroup = document.createElement('div');
    btnGroup.className = 'flex flex-wrap items-center gap-1.5';

    const applyBtn = document.createElement('button');
    applyBtn.type = 'button';
    applyBtn.className = 'px-2.5 py-1 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg font-semibold transition';
    applyBtn.textContent = 'Apply';
    applyBtn.addEventListener('click', () => applyNatural(natText, natPinyin, natMeaning));

    const svocBtn = document.createElement('button');
    svocBtn.type = 'button';
    svocBtn.className = 'px-2.5 py-1 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-semibold transition';
    svocBtn.textContent = t.svocDecompose;
    svocBtn.addEventListener('click', () => decomposeAndRegisterSVOC(natText));

    btnGroup.appendChild(applyBtn);
    btnGroup.appendChild(svocBtn);
    top.appendChild(title);
    top.appendChild(btnGroup);
    card.appendChild(top);

    const sentEl = document.createElement('div');
    sentEl.className = 'text-sm font-bold text-slate-900';
    sentEl.textContent = natText;
    card.appendChild(sentEl);

    if (natPinyin) {
      const pyEl = document.createElement('div');
      pyEl.className = 'text-rose-600 font-medium';
      pyEl.textContent = natPinyin;
      card.appendChild(pyEl);
    }

    if (natMeaning) {
      const meanEl = document.createElement('div');
      meanEl.className = 'text-slate-700';
      meanEl.textContent = natMeaning;
      card.appendChild(meanEl);
    }

    if (natAdvice) {
      const advEl = document.createElement('div');
      advEl.className = 'text-slate-600 pt-1 border-t border-indigo-100';
      advEl.textContent = natAdvice;
      card.appendChild(advEl);
    }

    box.appendChild(card);
  } catch (e) {
    renderBoxError(box, e.message);
  } finally {
    btn.disabled = false;
    btn.textContent = t.aiCheck;
  }
}

function applyNatural(text, pinyin, sub) {
  sentenceChunks = [{ text, pinyin, sub, isAI: true }];
  renderSentenceBoard();
  speakText(text, currentLang);
}

async function generateRepliesWithAI() {
  const sentence = buildFullText();
  if (!sentence) return;

  const t = tUi();
  const box = document.getElementById('ai-reply-box');
  const btn = document.getElementById('ai-reply-btn');
  btn.disabled = true;
  box.classList.remove('hidden');
  box.replaceChildren();

  const loading = document.createElement('div');
  loading.className = 'p-3 rounded-xl bg-violet-50 text-xs text-violet-800';
  loading.textContent = '💬 ...';
  box.appendChild(loading);

  try {
    const langLabel = LANG_META[currentLang].label;
    const guideLang = getPromptGuideLang();
    const prompt = `Create 3 natural replies in ${langLabel} to "${sentence}": accept, refuse, and counter-offer. Provide meanings in ${guideLang}.
Return JSON only:
{
  "accept": { "sentence": "accept reply", "pinyin": "pinyin if Chinese else empty", "guide_meaning": "meaning in ${guideLang}" },
  "refuse": { "sentence": "refuse reply", "pinyin": "pinyin if Chinese else empty", "guide_meaning": "meaning in ${guideLang}" },
  "counter": { "sentence": "counter reply", "pinyin": "pinyin if Chinese else empty", "guide_meaning": "meaning in ${guideLang}" }
}`;

    const r = await callGemini(prompt);
    const specs = [
      { key: 'accept', label: '✅ Accept', badgeCls: 'bg-emerald-600 text-white', cardCls: 'bg-emerald-50/70 border-emerald-200' },
      { key: 'refuse', label: '❌ Refuse', badgeCls: 'bg-rose-600 text-white', cardCls: 'bg-rose-50/70 border-rose-200' },
      { key: 'counter', label: '🔄 Counter', badgeCls: 'bg-violet-600 text-white', cardCls: 'bg-violet-50/70 border-violet-200' }
    ];

    box.replaceChildren();
    const outer = document.createElement('div');
    outer.className = 'p-3.5 rounded-xl bg-violet-50/50 border border-violet-200 space-y-2.5 text-xs';

    const heading = document.createElement('div');
    heading.className = 'font-bold text-violet-950';
    heading.textContent = `${t.aiReply}: "${sentence}"`;
    outer.appendChild(heading);

    const grid = document.createElement('div');
    grid.className = 'grid grid-cols-1 md:grid-cols-3 gap-2.5';

    specs.forEach(c => {
      const item = r?.[c.key] || {};
      const repText = String(item.sentence || '').trim();
      const repPinyin = currentLang === 'zh' ? String(item.pinyin || '').trim() : '';
      const repGuide = String(item.guide_meaning || '').trim();
      if (!repText) return;

      const card = document.createElement('div');
      card.className = `p-3 rounded-xl border ${c.cardCls} space-y-2 flex flex-col justify-between`;

      const topPart = document.createElement('div');
      topPart.className = 'space-y-1';

      const bar = document.createElement('div');
      bar.className = 'flex items-center justify-between gap-1';

      const badge = document.createElement('span');
      badge.className = `px-2 py-0.5 rounded-md text-[10px] font-extrabold ${c.badgeCls}`;
      badge.textContent = c.label;

      const playBtn = document.createElement('button');
      playBtn.type = 'button';
      playBtn.className = 'px-2 py-0.5 rounded-lg bg-white border border-slate-200 hover:bg-slate-100 text-[11px] font-bold';
      playBtn.textContent = '🔊';
      playBtn.addEventListener('click', () => speakText(repText, currentLang));

      bar.appendChild(badge);
      bar.appendChild(playBtn);
      topPart.appendChild(bar);

      const sentEl = document.createElement('div');
      sentEl.className = 'text-sm font-bold text-slate-900 pt-0.5';
      sentEl.textContent = repText;
      topPart.appendChild(sentEl);

      if (repPinyin) {
        const pyEl = document.createElement('div');
        pyEl.className = 'text-[11px] text-rose-600 font-medium';
        pyEl.textContent = repPinyin;
        topPart.appendChild(pyEl);
      }

      if (repGuide) {
        const jpEl = document.createElement('div');
        jpEl.className = 'text-xs text-slate-600';
        jpEl.textContent = repGuide;
        topPart.appendChild(jpEl);
      }

      const applyBtn = document.createElement('button');
      applyBtn.type = 'button';
      applyBtn.className = 'w-full py-1.5 rounded-lg bg-white hover:bg-slate-900 hover:text-white text-slate-800 border border-slate-300 text-[11px] font-bold transition';
      applyBtn.textContent = 'Apply';
      applyBtn.addEventListener('click', () => applyNatural(repText, repPinyin, repGuide));

      card.appendChild(topPart);
      card.appendChild(applyBtn);
      grid.appendChild(card);
    });

    outer.appendChild(grid);
    box.appendChild(outer);
  } catch (e) {
    renderBoxError(box, e.message);
  } finally {
    btn.disabled = false;
    btn.textContent = t.aiReply;
  }
}

async function decomposeAndRegisterSVOC(overrideSentence = null) {
  const targetSentence = (overrideSentence || buildFullText()).trim();
  if (!targetSentence) return;

  const t = tUi();
  const btn = document.getElementById('svoc-decompose-btn');
  const box = document.getElementById('svoc-decompose-box');
  btn.disabled = true;
  box.classList.remove('hidden');
  box.replaceChildren();

  const loading = document.createElement('div');
  loading.className = 'p-3 rounded-xl bg-blue-50 text-xs text-blue-800';
  loading.textContent = '🧩 ...';
  box.appendChild(loading);

  try {
    const langLabel = LANG_META[currentLang].label;
    const guideLang = getPromptGuideLang();
    const prompt = `Decompose this ${langLabel} sentence into S, V, O, C chunks with short meanings in ${guideLang}.
Sentence: "${targetSentence}"
Return JSON only:
{
  "S": { "text": "S chunk", "pinyin": "pinyin if Chinese else empty", "sub": "meaning in ${guideLang}" },
  "V": { "text": "V chunk", "pinyin": "pinyin if Chinese else empty", "sub": "meaning in ${guideLang}" },
  "O": { "text": "O chunk or null", "pinyin": "", "sub": "meaning in ${guideLang}" },
  "C": { "text": "C chunk or null", "pinyin": "", "sub": "meaning in ${guideLang}" }
}`;

    const parsed = await callGemini(prompt);
    const roles = ['S', 'V', 'O', 'C'];
    const roleBadges = {
      S: 'bg-blue-600 text-white',
      V: 'bg-indigo-600 text-white',
      O: 'bg-emerald-600 text-white',
      C: 'bg-amber-500 text-white'
    };

    let addedCount = 0;
    const newBoardChunks = [];

    box.replaceChildren();
    const outer = document.createElement('div');
    outer.className = 'p-3.5 rounded-xl bg-blue-50/80 border border-blue-200 space-y-2.5 text-xs';

    const tabName = resolveSub(DEFAULT_TABS[currentTab]?.label) || currentTab;
    const header = document.createElement('div');
    header.className = 'font-bold text-blue-950';

    const grid = document.createElement('div');
    grid.className = 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2';

    roles.forEach(role => {
      const item = parsed?.[role];
      if (item && item.text && String(item.text).trim()) {
        const added = addCustomChunkDirect(currentLang, currentTab, role, item);
        if (added) addedCount++;
        newBoardChunks.push({
          text: String(item.text).trim(),
          pinyin: currentLang === 'zh' ? String(item.pinyin || '').trim() : '',
          sub: String(item.sub || '').trim(),
          role
        });

        const pCard = document.createElement('div');
        pCard.className = 'p-2.5 rounded-xl bg-white border border-blue-200 flex items-start gap-2';

        const rBadge = document.createElement('span');
        rBadge.className = `px-1.5 py-0.5 rounded text-[10px] font-extrabold ${roleBadges[role]} shrink-0`;
        rBadge.textContent = role;

        const info = document.createElement('div');
        info.className = 'min-w-0';

        const tEl = document.createElement('div');
        tEl.className = 'font-bold text-slate-900 text-xs';
        tEl.textContent = String(item.text).trim();
        info.appendChild(tEl);

        if (currentLang === 'zh' && item.pinyin) {
          const pyEl = document.createElement('div');
          pyEl.className = 'text-[10px] text-rose-600';
          pyEl.textContent = String(item.pinyin).trim();
          info.appendChild(pyEl);
        }

        const sEl = document.createElement('div');
        sEl.className = 'text-[10px] text-slate-500';
        sEl.textContent = String(item.sub || '').trim();
        info.appendChild(sEl);

        const stEl = document.createElement('span');
        stEl.className = `ml-auto text-[10px] font-bold ${added ? 'text-emerald-600' : 'text-slate-400'} shrink-0`;
        stEl.textContent = added ? '+1' : 'OK';

        pCard.appendChild(rBadge);
        pCard.appendChild(info);
        pCard.appendChild(stEl);
        grid.appendChild(pCard);
      }
    });

    header.textContent = `${t.svocDecompose} (${tabName} · +${addedCount})`;
    outer.appendChild(header);
    outer.appendChild(grid);
    box.appendChild(outer);

    if (addedCount > 0) {
      saveCustomChunksStorage();
      renderFourColGrid();
    }

    if (newBoardChunks.length > 0) {
      sentenceChunks = newBoardChunks;
      renderSentenceBoard();
    }
  } catch (e) {
    renderBoxError(box, e.message);
  } finally {
    btn.disabled = false;
    btn.textContent = t.svocDecompose;
  }
}

// ==========================================
// 11. Speech & Phrasebook
// ==========================================
function speakSentence(rate = 1.0) {
  speakText(buildFullText(), currentLang, rate);
}

function saveToPhrasebook() {
  const txt = buildFullText();
  if (!txt) return;
  phrasebook.unshift({
    id: Date.now(),
    lang: currentLang,
    text: txt,
    pinyin: currentLang === 'zh' ? sentenceChunks.map(c => c.pinyin || '').filter(Boolean).join(' ') : '',
    sub: sentenceChunks.map(c => resolveSub(c.sub)).filter(Boolean).join(' / ')
  });
  localStorage.setItem('cb_studio_phrases', JSON.stringify(phrasebook));
  updatePhraseBadge();
  showToast(tUi().toastSaved);
}

function updatePhraseBadge() {
  document.getElementById('saved-badge').textContent = phrasebook.length;
}

function openPhrasebookModal() {
  const t = tUi();
  const list = document.getElementById('phrasebook-modal-list');
  list.replaceChildren();

  if (phrasebook.length === 0) {
    const empty = document.createElement('div');
    empty.className = 'text-slate-400 py-6 text-center';
    empty.textContent = t.emptyPhrasebook;
    list.appendChild(empty);
  } else {
    phrasebook.forEach((p, i) => {
      const itemRow = document.createElement('div');
      itemRow.className = 'p-3 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-between gap-2';

      const left = document.createElement('div');
      const top = document.createElement('div');
      top.className = 'flex items-center gap-1.5';

      const langBadge = document.createElement('span');
      langBadge.className = 'px-1.5 py-0.2 rounded bg-slate-200 text-slate-700 text-[10px] font-bold';
      langBadge.textContent = String(p.lang || 'en').toUpperCase();

      const txtEl = document.createElement('span');
      txtEl.className = 'font-bold text-sm text-slate-900';
      txtEl.textContent = p.text;

      top.appendChild(langBadge);
      top.appendChild(txtEl);
      left.appendChild(top);

      if (p.pinyin) {
        const pyEl = document.createElement('div');
        pyEl.className = 'text-[11px] text-rose-600';
        pyEl.textContent = p.pinyin;
        left.appendChild(pyEl);
      }

      const subEl = document.createElement('div');
      subEl.className = 'text-slate-500';
      subEl.textContent = resolveSub(p.sub);
      left.appendChild(subEl);

      const right = document.createElement('div');
      right.className = 'flex items-center gap-1.5 shrink-0';

      const spkBtn = document.createElement('button');
      spkBtn.type = 'button';
      spkBtn.className = 'px-2 py-1 bg-white border border-slate-200 hover:bg-slate-100 rounded-lg font-bold';
      spkBtn.textContent = '🔊';
      spkBtn.addEventListener('click', () => speakText(p.text, p.lang || 'en'));

      const delBtn = document.createElement('button');
      delBtn.type = 'button';
      delBtn.className = 'px-2 py-1 text-rose-600 hover:bg-rose-50 rounded-lg font-bold';
      delBtn.textContent = t.deleteBtn;
      delBtn.addEventListener('click', () => deleteSavedPhrase(i));

      right.appendChild(spkBtn);
      right.appendChild(delBtn);

      itemRow.appendChild(left);
      itemRow.appendChild(right);
      list.appendChild(itemRow);
    });
  }

  const m = document.getElementById('phrasebook-modal');
  m.classList.remove('hidden');
  m.classList.add('flex');
}

function closePhrasebookModal() {
  const m = document.getElementById('phrasebook-modal');
  m.classList.add('hidden');
  m.classList.remove('flex');
}

function deleteSavedPhrase(i) {
  phrasebook.splice(i, 1);
  localStorage.setItem('cb_studio_phrases', JSON.stringify(phrasebook));
  updatePhraseBadge();
  openPhrasebookModal();
}

// ==========================================
// 12. Event Listeners Registration
// ==========================================
(function bindEvents() {
  const themeSel = document.getElementById('conv-theme-select');
  if (themeSel) {
    themeSel.value = convTheme;
    themeSel.addEventListener('change', (e) => {
      convTheme = e.target.value;
      localStorage.setItem('cb_conv_theme', convTheme);
    });
  }
  document.getElementById('conv-send-btn')?.addEventListener('click', submitConversationTurn);
  document.getElementById('conv-inline-reset-btn')?.addEventListener('click', resetConversation);
  document.getElementById('open-conv-history-btn')?.addEventListener('click', openConvHistoryModal);
  document.getElementById('close-conv-history-btn')?.addEventListener('click', closeConvHistoryModal);
  document.getElementById('ui-lang-select').addEventListener('change', (e) => applyUiLanguage(e.target.value));

  document.getElementById('mode-builder').addEventListener('click', () => setAppMode('builder'));
  document.getElementById('mode-conversation').addEventListener('click', () => setAppMode('conversation'));

  document.getElementById('lang-ja').addEventListener('click', () => setLanguage('ja'));
  document.getElementById('lang-en').addEventListener('click', () => setLanguage('en'));
  document.getElementById('lang-zh').addEventListener('click', () => setLanguage('zh'));
  document.getElementById('lang-es').addEventListener('click', () => setLanguage('es'));
  document.getElementById('lang-ko').addEventListener('click', () => setLanguage('ko'));

  document.getElementById('open-phrasebook-btn').addEventListener('click', openPhrasebookModal);
  document.getElementById('close-phrasebook-btn').addEventListener('click', closePhrasebookModal);

  document.getElementById('order-first').addEventListener('click', () => setConvOrder('first'));
  document.getElementById('order-second').addEventListener('click', () => setConvOrder('second'));
  document.getElementById('conv-start-btn').addEventListener('click', startConversation);
  document.getElementById('conv-reset-btn').addEventListener('click', resetConversation);

  document.getElementById('conv-direct-input').addEventListener('keydown', (event) => {
    if (event.key === 'Enter' && !event.shiftKey) {
      event.preventDefault();
      submitConversationTurn();
    }
  });

  document.getElementById('undo-chunk-btn').addEventListener('click', undoChunk);
  document.getElementById('clear-sentence-btn').addEventListener('click', clearSentence);
  document.getElementById('copy-sentence-btn').addEventListener('click', copySentence);

  document.getElementById('speak-normal-btn').addEventListener('click', () => speakSentence(1.0));
  document.getElementById('speak-slow-btn').addEventListener('click', () => speakSentence(0.7));
  document.getElementById('ai-check-btn').addEventListener('click', checkWithAI);
  document.getElementById('ai-reply-btn').addEventListener('click', generateRepliesWithAI);
  document.getElementById('svoc-decompose-btn').addEventListener('click', () => decomposeAndRegisterSVOC());
  document.getElementById('save-phrase-btn').addEventListener('click', saveToPhrasebook);

  document.getElementById('translate-btn').addEventListener('click', translateAndAppend);
  document.getElementById('jp-slot-input').addEventListener('keydown', (event) => {
    if (event.key === 'Enter') translateAndAppend();
  });

  document.getElementById('close-custom-modal-btn').addEventListener('click', closeCustomChunkModal);
  document.getElementById('cancel-custom-chunk-btn').addEventListener('click', closeCustomChunkModal);
  document.getElementById('save-custom-chunk-btn').addEventListener('click', saveCustomChunk);
  document.getElementById('custom-ai-translate-btn').addEventListener('click', translateCustomChunkDraft);

  document.getElementById('custom-jp-source').addEventListener('keydown', (event) => {
    if (event.key === 'Enter') translateCustomChunkDraft();
  });
  document.getElementById('custom-sub-input').addEventListener('keydown', (event) => {
    if (event.key === 'Enter') saveCustomChunk();
  });
})();

// Boot
updatePhraseBadge();
renderQuickTranslateButtons();
applyUiLanguage(uiLang);
