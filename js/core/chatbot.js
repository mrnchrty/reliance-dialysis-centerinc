// Static FAQ assistant. It never diagnoses, prescribes, or recommends treatment changes.
import { $, $$, esc, el } from './dom.js';

const GREETING = `Hi! I'm the Reliance Dialysis Center assistant.

I can help you with:
• Our services and how to book an appointment
• Documents you need to prepare
• Operating hours, location, and contact details
• Account and password questions

I can't give medical advice, diagnosis, or treatment recommendations — for those, please contact the center staff or your doctor.`;

const SCOPE_RESPONSE = `I'm an automated assistant for Reliance Dialysis Center. I can answer questions about our services, how to register and book, the documents you need, our hours and location, and account issues.

I cannot give medical advice, diagnosis, or treatment recommendations — those must come from the center staff or your doctor.`;

const MEDICAL_REFUSAL = `I can't answer medical questions — I'm not a medical professional, and this assistant is limited to information about the center's services and processes. For medical concerns, please contact your doctor or the center staff directly.

📞 0969 161 3662
✉️ redci.mabini@thebestrenalcare.com`;

const FALLBACK = `I'm not sure I understood that. I can only help with the topics below — for anything else, including medical questions, please contact the center directly.

📞 0969 161 3662
✉️ redci.mabini@thebestrenalcare.com`;

const QUICK_TOPICS = [
  { label: 'Our services', href: '/public/index.html#services' },
  { label: 'How to book', href: '/public/auth.html?mode=register&redirect=%2Fpatient%2F' },
  { label: 'Documents needed', intent: 'documents' },
  { label: 'Hours & location', intent: 'hours' }
];

function answerFor(text) {
  const q = String(text || '').toLowerCase();

  // 1. Medical refusal, with the reason and the center's contact details.
  if (/(diagnos|symptom|\bpain\b|\bdose\b|prescrib|\bdiet\b|\bfluid\b|blood pressure|what should i (eat|do|take))/.test(q)) {
    return { text: MEDICAL_REFUSAL, action: null, quickTopics: QUICK_TOPICS };
  }

  // 2. Scope and capability questions, before booking and documents.
  if (/(what can you (do|help)|what do you (do|know)|your (capabilities|purpose|scope)|are you a (bot|robot|ai|human|doctor|nurse))/.test(q)) {
    return { text: SCOPE_RESPONSE, action: null, quickTopics: QUICK_TOPICS };
  }

  // 3. Account-specific questions are sent to log in or register.
  if (/(status|track|my appointment|my record|my session|lab result|my document)/.test(q)) {
    return {
      text: 'To view your appointment status, session records, or document requests, please log in to your patient account. If you do not have an account yet, you can register on this page.',
      action: { label: 'Register or log in', href: '/public/auth.html?mode=register&redirect=%2Fpatient%2F' }
    };
  }

  // 4. Booking steps.
  if (/\bbook\b|appointment|schedule|register|create account/.test(q)) {
    return {
      text: 'The steps are: 1) Create your account and personal profile, 2) Complete your medical information, 3) Upload your required documents, 4) Request your dialysis schedule, 5) Wait for staff confirmation.',
      action: { label: 'Register to book', href: '/public/auth.html?mode=register&redirect=%2Fpatient%2F' }
    };
  }

  // 5. Required documents and file rules (patient uploads: 5 MB per file).
  if (/document|upload|endorsement|abstract|laboratory|\bid\b|identification/.test(q)) {
    return {
      text: 'Required categories are Nephrologist\u2019s Endorsement, Medical Abstract, Latest Laboratory Results, and Valid Identification. Files must be PDF, JPEG, PNG, or WebP and no larger than 5 MB each.',
      action: null
    };
  }

  // 6. Password reset.
  if (/password|forgot|reset|log in|login/.test(q)) {
    return {
      text: 'Use Forgot Password on the Log In page. A secure reset link will be sent to your email.',
      action: { label: 'Reset password', href: '/public/auth.html?mode=forgot' }
    };
  }

  // 7. Hours, contact, and location.
  if (/hour|\bopen\b|sunday|monday|operating|contact|email|phone|address|location/.test(q)) {
    return {
      text: 'Operating hours are Monday–Saturday, 8:00 AM–5:00 PM; the center is closed on Sundays. You can reach us at 0969 161 3662 or redci.mabini@thebestrenalcare.com, or visit us at Mabini Community Hospital, Sitio Mailayin, Barangay Pulong Niogan, Mabini, Batangas. Hours are subject to final center confirmation. Please call ahead before visiting.',
      action: null
    };
  }

  // 8. Self-justifying fallback with recovery options.
  return { text: FALLBACK, action: null, quickTopics: QUICK_TOPICS };
}

function greetedBefore() {
  try { return sessionStorage.getItem('chatbot-greeted') === '1'; } catch { return false; }
}

function markGreeted() {
  try { sessionStorage.setItem('chatbot-greeted', '1'); } catch { /* storage unavailable: greet again next open */ }
}

export function renderChatbot(container, { onNavigate = null, compact = false } = {}) {
  if (!(container instanceof Element)) return null;
  container.className = `chatbot ${compact ? 'chatbot-compact' : ''}`;
  container.innerHTML = `
    <button type="button" class="chatbot-toggle" aria-expanded="false" aria-label="Open Reliance Assistant"><span aria-hidden="true">?</span><span class="chatbot-toggle-label">Reliance Assistant</span></button>
    <section class="chatbot-panel" hidden aria-label="Reliance Assistant FAQ">
      <header><div><strong>Reliance Assistant</strong><small>FAQ support · no medical advice</small></div><button type="button" class="icon-btn chatbot-close" aria-label="Close assistant">×</button></header>
      <div class="chatbot-messages" aria-live="polite"></div>
      <div class="chatbot-quick">
        <button type="button" data-question="How do I book an appointment?">How to book</button>
        <button type="button" data-question="What documents do I need?">Documents</button>
        <button type="button" data-question="Where is my appointment status?">Status</button>
        <button type="button" data-question="I have a medical question">Medical question</button>
      </div>
      <form class="chatbot-input"><label class="sr-only" for="chatbot-question">Ask a non-medical FAQ question</label><input id="chatbot-question" type="text" placeholder="Ask about booking, documents, or records" autocomplete="off" /><button type="submit" class="btn btn-primary" aria-label="Send question">Send</button></form>
    </section>`;
  const toggle = $('.chatbot-toggle', container);
  const panel = $('.chatbot-panel', container);
  const messages = $('.chatbot-messages', container);
  const form = $('.chatbot-input', container);
  const input = $('#chatbot-question', container);
  const close = () => { panel.hidden = true; toggle.setAttribute('aria-expanded', 'false'); };

  function appendBot(text, { action = null, quickTopics = null } = {}) {
    const bot = el('p', { class: 'chatbot-bot', text });
    bot.style.whiteSpace = 'pre-line';
    messages.append(bot);
    if (action) {
      messages.append(el('button', {
        type: 'button', class: 'chatbot-action', text: action.label,
        onClick: () => {
          if (action.href) location.href = action.href;
          else if (action.section && onNavigate) onNavigate(action.section);
          else close();
        }
      }));
    }
    if (quickTopics?.length) {
      const row = el('div', { class: 'chatbot-topics' });
      row.style.cssText = 'display:flex;flex-wrap:wrap;gap:6px;margin:4px 0 8px;';
      quickTopics.forEach((topic) => {
        row.append(el('button', {
          type: 'button', class: 'chatbot-action', text: topic.label,
          onClick: () => {
            if (topic.href) { location.href = topic.href; return; }
            if (topic.intent) appendBot(answerFor(topic.intent).text);
          }
        }));
      });
      messages.append(row);
    }
    messages.scrollTop = messages.scrollHeight;
  }

  function addQuestion(question) {
    const answer = answerFor(question);
    messages.append(el('p', { class: 'chatbot-user', text: question }));
    appendBot(answer.text, { action: answer.action, quickTopics: answer.quickTopics });
  }

  // The greeting appears once per session, on the first open.
  const open = () => {
    panel.hidden = false;
    toggle.setAttribute('aria-expanded', 'true');
    if (!greetedBefore() && !messages.children.length) {
      appendBot(GREETING, { quickTopics: QUICK_TOPICS });
      markGreeted();
    }
    input.focus();
  };

  toggle.addEventListener('click', () => panel.hidden ? open() : close());
  $('.chatbot-close', container).addEventListener('click', close);
  $$('[data-question]', container).forEach((button) => button.addEventListener('click', () => addQuestion(button.dataset.question)));
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const question = input.value.trim();
    if (!question) return;
    addQuestion(question);
    input.value = '';
  });
  return { open, close, ask: addQuestion };
}
