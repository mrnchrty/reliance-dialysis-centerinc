// Static FAQ assistant. It never diagnoses, prescribes, or recommends treatment changes. Answers follow the selected language (en or tl).
import { $, $$, esc, el } from './dom.js';
import { t, getLang, applyTranslations } from './i18n.js';

const REGISTER_HREF = '/public/auth.html?mode=register&redirect=%2Fpatient%2F';
const LOGIN_BOOK_HREF = '/public/auth.html?mode=login&redirect=%2Fpatient%2F';
const CALL_HREF = 'tel:+639691613662';

// Quick topics and action buttons are built per language.
const topicsFor = (lang) => [
  { label: t('chat.topic_services', lang), href: '/public/index.html#services' },
  { label: t('chat.topic_book', lang), href: REGISTER_HREF },
  { label: t('chat.topic_docs', lang), intent: 'documents' },
  { label: t('chat.topic_hours', lang), intent: 'hours' }
];
const callAction = (lang) => ({ label: t('chat.act_call', lang), href: CALL_HREF });
const registerAction = (lang) => ({ label: t('chat.act_register_book', lang), href: REGISTER_HREF });
const loginBookAction = (lang) => ({ label: t('chat.act_login_book', lang), href: LOGIN_BOOK_HREF });

// Typo tolerance: one-letter mistakes (including swapped letters) in keywords of 5+ letters are corrected before matching.
const TYPO_KEYWORDS = ['appointment', 'schedule', 'document', 'documents', 'booking', 'register', 'password', 'dialysis', 'hemodialysis', 'philhealth', 'hours', 'contact', 'medicine', 'prescription', 'nephrologist', 'endorsement', 'abstract', 'laboratory', 'identification', 'treatment', 'session', 'location', 'address'];

function editDistance(a, b) {
  const d = Array.from({ length: a.length + 1 }, (_, i) => [i, ...Array(b.length).fill(0)]);
  for (let j = 0; j <= b.length; j++) d[0][j] = j;
  for (let i = 1; i <= a.length; i++) {
    for (let j = 1; j <= b.length; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + cost);
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) d[i][j] = Math.min(d[i][j], d[i - 2][j - 2] + 1);
    }
  }
  return d[a.length][b.length];
}

function correctTypos(q) {
  return q.split(/([^a-z]+)/).map((token) => {
    if (token.length < 5 || !/^[a-z]+$/.test(token) || TYPO_KEYWORDS.includes(token)) return token;
    const match = TYPO_KEYWORDS.find((k) => editDistance(token, k) <= 1);
    return match || token;
  }).join('');
}

// Ordered rules: the first match wins. Medical refusal comes first, then Reliance workflows, then general education, then the fallback.
const RULES = [
  // 1. Medical refusal (identity and safety)
  {
    test: /(diagnos|symptom|\bpain\b|\bdos(e|age)\b|prescrib|medicin|medication|what should i (eat|take|do)|gamot|reseta|sakit)/,
    reply: (lang) => ({ text: t('chat.ans_medical', lang), action: callAction(lang), quickTopics: topicsFor(lang) })
  },
  // 2. Scope and capability questions
  {
    test: /(what can you (do|help)|who are you|are you a (bot|robot|ai|human|doctor|nurse)|^\s*help( me)?\s*[?.!]*\s*$)/,
    reply: (lang) => ({ text: t('chat.ans_scope', lang), action: null, quickTopics: topicsFor(lang) })
  },
  // 3. Why documents are needed
  {
    test: /(\bwhy\b|necessar|reason).*(document|upload|abstract|endorsement|laborator|identification|\bid\b)|(document|upload|abstract|endorsement|laborator|identification|\bid\b).*(\bwhy\b|necessar|reason)/,
    reply: (lang) => ({
      text: t('chat.ans_why', lang),
      action: callAction(lang)
    })
  },
  // 4. Missing or incomplete documents
  {
    test: /(don'?t have|do not have|dont have|missing|incomplete|without|lost|no copy).*(document|abstract|endorsement|laborator|identification|\bid\b|file|copy|requirement)|(document|abstract|endorsement|laborator|identification|\bid\b|requirement).*(don'?t have|do not have|dont have|missing|incomplete|without|lost)/,
    reply: (lang) => ({
      text: t('chat.ans_missing', lang),
      action: callAction(lang)
    })
  },
  // 5. Account-specific questions go to log in or register
  {
    test: /(status|track|my appointment|my record|my session|lab result|my document)/,
    reply: (lang) => ({
      text: t('chat.ans_login', lang),
      action: { label: t('chat.act_register_login', lang), href: REGISTER_HREF }
    })
  },
  // 6. Required documents
  {
    test: /(document|dokumento|upload|endorsement|abstract|laborator|identification|\bid\b)/,
    reply: (lang) => ({
      text: t('chat.ans_docs', lang),
      action: null
    })
  },
  // 7. Cost and coverage: staff confirms, since coverage is not stated here
  {
    test: /(\bcost|\bprice|\bpay|\bmoney|\bfree\b|philhealth|\bfees?\b|how much|magkano|bayad|libre)/,
    reply: (lang) => ({
      text: t('chat.ans_cost', lang),
      action: callAction(lang)
    })
  },
  // 8. Next session and booking again
  {
    test: /(\bnext\b|upcoming|book again|automatic)/,
    reply: (lang) => ({
      text: t('chat.ans_next', lang),
      action: loginBookAction(lang)
    })
  },
  // 9. Booking steps
  {
    test: /(\bbook\b|appointment|schedule|register|create account|mag[ -]?(book|schedule|appointment)|paano.*(book|schedule|appointment))/,
    reply: (lang) => ({
      text: t('chat.ans_booking', lang),
      action: registerAction(lang)
    })
  },
  // 10. Password reset
  {
    test: /(password|forgot|reset|\blog ?in\b|login)/,
    reply: (lang) => ({
      text: t('chat.ans_password', lang),
      action: { label: t('chat.act_reset', lang), href: '/public/auth.html?mode=forgot' }
    })
  },
  // 11. Hours, location, and contact
  {
    test: /(hour|oras|sarado|bukas ba|\bopen\b|sunday|monday|operating|contact|email|phone|address|location)/,
    reply: (lang) => ({
      text: t('chat.ans_hours', lang),
      action: callAction(lang)
    })
  },
  // 12. General education: hemodialysis scope
  {
    test: /((only|just|other|\bacute\b|\baki\b).*(dialysis|hemodialysis)|(dialysis|hemodialysis).*(only|just|other|\bacute\b|\baki\b))/,
    reply: (lang) => ({
      text: t('chat.ans_hdonly', lang),
      action: null
    })
  },
  // 13. General education: what dialysis is
  {
    test: /((what is|how does|how do)\b.*(hemo)?dialysis|(hemo)?dialysis work)/,
    reply: (lang) => ({
      text: t('chat.ans_dialysis', lang),
      action: null
    })
  },
  // 14. General education: CKD
  {
    test: /(\bckd\b|chronic kidney|kidney failure|stage 5)/,
    reply: (lang) => ({
      text: t('chat.ans_ckd', lang),
      action: null
    })
  },
  // 15. General education: session duration
  {
    test: /(how long|how many hours|duration|how much time)/,
    reply: (lang) => ({
      text: t('chat.ans_duration', lang),
      action: null
    })
  },
  // 16. General education: long-term care with a nephrologist
  {
    test: /((nephrologist|doctor).*(remain|stay|heal|cure|forever|until)|(remain|stay|heal|cure).*(nephrologist|doctor))/,
    reply: (lang) => ({
      text: t('chat.ans_nephro', lang),
      action: null
    })
  },
  // 17. General education: diet
  {
    test: /(\beat\b|food|kain|pagkain|diet|drink|fluid|sodium|potassium|phosphorus)/,
    reply: (lang) => ({
      text: t('chat.ans_diet', lang),
      action: null
    })
  },
  // 18. General education: common after-session effects
  {
    test: /(irritable|itchy|tired|side effect|dizzy|headache)/,
    reply: (lang) => ({
      text: t('chat.ans_side', lang),
      action: callAction(lang)
    })
  },
  // 19. General education: preparing for treatment
  {
    test: /(prepar|what to wear|what to bring|\bbring\b)/,
    reply: (lang) => ({
      text: t('chat.ans_prep', lang),
      action: null
    })
  },
  // 20. Safety and sanitation: staff confirms details
  {
    test: /(safety|\bsafe\b|clean|sanitiz|hygiene|\btrust\b|infection)/,
    reply: (lang) => ({
      text: t('chat.ans_safety', lang),
      action: callAction(lang)
    })
  },
  // 21. Conversational fillers: only reached when no topic matched above
  {
    test: /\b(hello|hi|hey|good morning|good afternoon|good evening|kumusta|magandang (umaga|hapon|gabi))\b/,
    reply: (lang) => ({
      text: t('chat.ans_hello', lang),
      action: null,
      quickTopics: topicsFor(lang)
    })
  },
  {
    test: /\b(thank|thanks|ty|salamat)\b/,
    reply: (lang) => ({
      text: t('chat.ans_thanks', lang),
      action: null
    })
  },
  {
    test: /\b(bye|goodbye|see you|paalam)\b/,
    reply: (lang) => ({
      text: t('chat.ans_bye', lang),
      action: null
    })
  }
];

function answerFor(text, lang = getLang()) {
  const q = correctTypos(String(text || '').toLowerCase().trim());
  for (const rule of RULES) {
    if (rule.test.test(q)) return rule.reply(lang);
  }
  // Self-justifying fallback with recovery options
  return { text: t('chat.ans_fallback', lang), action: null, quickTopics: topicsFor(lang) };
}

export function renderChatbot(container, { onNavigate = null, compact = false } = {}) {
  if (!(container instanceof Element)) return null;
  container.className = `chatbot ${compact ? 'chatbot-compact' : ''}`;
  container.innerHTML = `
    <button type="button" class="chatbot-toggle" aria-expanded="false" data-i18n-attr="aria-label:chat.open_aria"><span aria-hidden="true"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z"/></svg></span><span class="chatbot-toggle-label" data-i18n="chat.toggle"></span></button>
    <section class="chatbot-panel" hidden data-i18n-attr="aria-label:chat.panel_aria">
      <header><div><strong class="chatbot-title"><span aria-hidden="true" style="height:8px; width:8px; background-color:#22c55e; border-radius:50%; display:inline-block; margin-right:6px; box-shadow: 0 0 0 2px rgba(34,197,94,0.3);"></span><span data-i18n="chat.title"></span></strong><small data-i18n="chat.subtitle"></small></div><button type="button" class="icon-btn chatbot-close" data-i18n-attr="aria-label:chat.close_aria">×</button></header>
      <div class="chatbot-messages" aria-live="polite"></div>
      <div class="chatbot-quick">
        <button type="button" data-question-key="chat.q_booking_text" data-i18n="chat.q_booking"></button>
        <button type="button" data-question-key="chat.q_documents_text" data-i18n="chat.q_documents"></button>
        <button type="button" data-question-key="chat.q_status_text" data-i18n="chat.q_status"></button>
        <button type="button" data-question-key="chat.q_medical_text" data-i18n="chat.q_medical"></button>
      </div>
      <form class="chatbot-input"><label class="sr-only" for="chatbot-question" data-i18n="chat.input_label"></label><input id="chatbot-question" type="text" data-i18n-attr="placeholder:chat.placeholder" autocomplete="off" /><button type="submit" class="btn btn-primary" data-i18n-attr="aria-label:chat.send_aria" data-i18n="chat.send"></button></form>
    </section>`;
  applyTranslations(container);
  const toggle = $('.chatbot-toggle', container);
  const panel = $('.chatbot-panel', container);
  const messages = $('.chatbot-messages', container);
  const form = $('.chatbot-input', container);
  const input = $('#chatbot-question', container);
  const close = () => { panel.hidden = true; toggle.setAttribute('aria-expanded', 'false'); };

  let lastAction = null;
  const AFFIRMATIVE = /^(yes|yeah|yep|yup|sure|ok|okay|oo|opo|sige)[.!]?$/i;

  function appendBot(text, { action = null } = {}) {
    lastAction = action;
    const wrap = el('div', { class: 'bot-message-wrap' });
    const avatar = el('div', { class: 'bot-avatar', text: '🤖', 'aria-hidden': 'true' });
    const bot = el('p', { class: 'chatbot-bot', text });
    bot.style.whiteSpace = 'pre-line';
    wrap.append(avatar, bot);
    messages.append(wrap);
    if (action) {
      // Indented so the button lines up with the message text, not the avatar.
      const actionWrap = el('div', { class: 'bot-message-wrap', style: { marginLeft: '32px' } });
      actionWrap.append(el('button', {
        type: 'button', class: 'chatbot-action', text: action.label,
        onClick: () => {
          if (action.href) location.href = action.href;
          else if (action.section && onNavigate) onNavigate(action.section);
          else close();
        }
      }));
      messages.append(actionWrap);
    }
    messages.scrollTop = messages.scrollHeight;
  }

  function addQuestion(question) {
    const lang = getLang();
    messages.append(el('p', { class: 'chatbot-user', text: question }));
    let answer;
    if (AFFIRMATIVE.test(question.trim())) {
      answer = lastAction
        ? { text: t('chat.affirm_action', lang), action: lastAction }
        : { text: t('chat.affirm_none', lang), action: null, quickTopics: topicsFor(lang) };
    } else {
      answer = answerFor(question, lang);
    }
    // Short typing indicator so the reply feels like a person is answering.
    const typing = el('p', { class: 'chatbot-bot chatbot-typing', text: t('chat.typing', lang) });
    messages.append(typing);
    messages.scrollTop = messages.scrollHeight;
    setTimeout(() => {
      typing.remove();
      appendBot(answer.text, { action: answer.action });
    }, 600);
  }

  // The greeting shows whenever the transcript is empty. Closing and reopening keeps the transcript, so it does not repeat.
  const open = () => {
    panel.hidden = false;
    toggle.setAttribute('aria-expanded', 'true');
    if (!messages.children.length) appendBot(t('chat.ans_greeting', getLang()));
    input.focus();
  };

  toggle.addEventListener('click', () => panel.hidden ? open() : close());
  $('.chatbot-close', container).addEventListener('click', close);
  // Quick questions are sent in the current language, so the matcher answers in that language too.
  $$('[data-question-key]', container).forEach((button) => button.addEventListener('click', () => addQuestion(t(button.dataset.questionKey, getLang()))));
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const question = input.value.trim();
    if (!question) return;
    addQuestion(question);
    input.value = '';
  });
  // A language switch restarts the transcript in the new language, so no message stays in the old one.
  window.addEventListener('reliance:langchange', () => {
    applyTranslations(container);
    lastAction = null;
    messages.innerHTML = '';
    if (!panel.hidden) appendBot(t('chat.ans_greeting', getLang()));
  });
  return { open, close, ask: addQuestion };
}
