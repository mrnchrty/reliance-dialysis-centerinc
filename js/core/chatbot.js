// Static FAQ assistant. It never diagnoses, prescribes, or recommends treatment changes.
import { $, $$, esc, el } from './dom.js';

const GREETING = `Hi! I'm the Reliance Dialysis Center assistant.

I can help you with:
• Our services and how to book an appointment
• Documents you need to prepare
• Operating hours, location, and contact details
• Account and password questions

I can't give medical advice, diagnosis, or treatment recommendations — for those, please contact the center staff or your doctor.`;

const SCOPE_RESPONSE = `I'm an automated assistant for Reliance Dialysis Center. I can answer questions about our services, booking, documents, hours and location, account issues, and general information about kidney care and dialysis.

I cannot give medical advice, diagnosis, or treatment recommendations — those must come from the center staff or your doctor.`;

const MEDICAL_REFUSAL = `I understand you're asking about a medical concern, but I can't provide medical advice, diagnosis, or prescribe medicines.

🩺 Please consult your doctor or the center's staff directly.`;

const FALLBACK = `I'm not sure I understood that. I can only help with the topics below — for anything else, including medical questions, please contact the center directly.

📞 0969 161 3662
✉️ redci.mabini@thebestrenalcare.com`;

const QUICK_TOPICS = [
  { label: 'Our services', href: '/public/index.html#services' },
  { label: 'How to book', href: '/public/auth.html?mode=register&redirect=%2Fpatient%2F' },
  { label: 'Documents needed', intent: 'documents' },
  { label: 'Hours & location', intent: 'hours' }
];

const CALL_ACTION = { label: '📞 Call the Center', href: 'tel:+639691613662' };
const REGISTER_ACTION = { label: 'Register to book', href: '/public/auth.html?mode=register&redirect=%2Fpatient%2F' };
const LOGIN_BOOK_ACTION = { label: 'Login to Book', href: '/public/auth.html?mode=login&redirect=%2Fpatient%2F' };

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
    reply: () => ({ text: MEDICAL_REFUSAL, action: CALL_ACTION, quickTopics: QUICK_TOPICS })
  },
  // 2. Scope and capability questions
  {
    test: /(what can you (do|help)|who are you|are you a (bot|robot|ai|human|doctor|nurse)|^\s*help( me)?\s*[?.!]*\s*$)/,
    reply: () => ({ text: SCOPE_RESPONSE, action: null, quickTopics: QUICK_TOPICS })
  },
  // 3. Why documents are needed
  {
    test: /(\bwhy\b|necessar|reason).*(document|upload|abstract|endorsement|laborator|identification|\bid\b)|(document|upload|abstract|endorsement|laborator|identification|\bid\b).*(\bwhy\b|necessar|reason)/,
    reply: () => ({
      text: 'Documents help the medical team prepare a safe treatment plan, because they show your medical history. They also help the center process PhilHealth coverage where it applies.',
      action: CALL_ACTION
    })
  },
  // 4. Missing or incomplete documents
  {
    test: /(don'?t have|do not have|dont have|missing|incomplete|without|lost|no copy).*(document|abstract|endorsement|laborator|identification|\bid\b|file|copy|requirement)|(document|abstract|endorsement|laborator|identification|\bid\b|requirement).*(don'?t have|do not have|dont have|missing|incomplete|without|lost)/,
    reply: () => ({
      text: 'Complete documents are usually required for your safety and PhilHealth processing. If you are missing one, please contact our staff directly so they can advise you.',
      action: CALL_ACTION
    })
  },
  // 5. Account-specific questions go to log in or register
  {
    test: /(status|track|my appointment|my record|my session|lab result|my document)/,
    reply: () => ({
      text: 'To view your appointment status, session records, or document requests, please log in to your patient account. If you don\'t have an account yet, you can register on this page.',
      action: { label: 'Register or log in', href: '/public/auth.html?mode=register&redirect=%2Fpatient%2F' }
    })
  },
  // 6. Required documents
  {
    test: /(document|dokumento|upload|endorsement|abstract|laborator|identification|\bid\b)/,
    reply: () => ({
      text: 'Required categories are Nephrologist’s Endorsement, Medical Abstract, Latest Laboratory Results, and Valid Identification. Files must be PDF, JPEG, PNG, or WebP and no larger than 5 MB each. Blood typing and PhilHealth documents can be added later from My Records.',
      action: null
    })
  },
  // 7. Cost and coverage: staff confirms, since coverage is not stated here
  {
    test: /(\bcost|\bprice|\bpay|\bmoney|\bfree\b|philhealth|\bfees?\b|how much|magkano|bayad|libre)/,
    reply: () => ({
      text: 'Costs and coverage depend on your PhilHealth eligibility and the services covered. Some medications or lab tests may be charged separately. Please confirm the details with the center staff before your first session.',
      action: CALL_ACTION
    })
  },
  // 8. Next session and booking again
  {
    test: /(\bnext\b|upcoming|book again|automatic)/,
    reply: () => ({
      text: 'Your doctor sets how often you need treatment, but time slots are not automatic. Log in to your patient account, go to Book Appointment, select your date and shift, and staff will confirm your machine slot.',
      action: LOGIN_BOOK_ACTION
    })
  },
  // 9. Booking steps
  {
    test: /(\bbook\b|appointment|schedule|register|create account|mag[ -]?(book|schedule|appointment)|paano.*(book|schedule|appointment))/,
    reply: () => ({
      text: 'The steps are: 1) Create your account, 2) Complete your medical information, 3) Upload your required documents, 4) Request your dialysis schedule, 5) Wait for staff confirmation.',
      action: REGISTER_ACTION
    })
  },
  // 10. Password reset
  {
    test: /(password|forgot|reset|\blog ?in\b|login)/,
    reply: () => ({
      text: 'Use Forgot Password on the Log In page. A secure reset link will be sent to your email.',
      action: { label: 'Reset password', href: '/public/auth.html?mode=forgot' }
    })
  },
  // 11. Hours, location, and contact
  {
    test: /(hour|oras|sarado|bukas ba|\bopen\b|sunday|monday|operating|contact|email|phone|address|location)/,
    reply: () => ({
      text: 'Operating hours are Monday–Saturday, 8:00 AM–5:00 PM; the center is closed on Sundays. You can reach us at 0969 161 3662 or redci.mabini@thebestrenalcare.com. Address: Mabini Community Hospital, Sitio Mailayin, Brgy. Pulong Niogan, Mabini, Batangas. Hours are subject to final center confirmation.',
      action: CALL_ACTION
    })
  },
  // 12. General education: hemodialysis scope
  {
    test: /((only|just|other|\bacute\b|\baki\b).*(dialysis|hemodialysis)|(dialysis|hemodialysis).*(only|just|other|\bacute\b|\baki\b))/,
    reply: () => ({
      text: 'No. While CKD is the most common reason for long-term dialysis, hemodialysis is also used for Acute Kidney Injury (AKI) and some emergencies, such as severe poisoning. At Reliance, we focus on ongoing support for CKD patients.',
      action: null
    })
  },
  // 13. General education: what dialysis is
  {
    test: /((what is|how does|how do)\b.*(hemo)?dialysis|(hemo)?dialysis work)/,
    reply: () => ({
      text: 'Hemodialysis is a treatment that uses a machine to filter waste and excess fluid from your blood when your kidneys can no longer do it. It typically requires several sessions per week.',
      action: null
    })
  },
  // 14. General education: CKD
  {
    test: /(\bckd\b|chronic kidney|kidney failure|stage 5)/,
    reply: () => ({
      text: 'CKD means your kidneys are damaged and cannot filter blood properly. Stage 5 is the most advanced stage, where regular dialysis is usually needed.',
      action: null
    })
  },
  // 15. General education: session duration
  {
    test: /(how long|how many hours|duration|how much time)/,
    reply: () => ({
      text: 'A typical session takes about 3 to 4 hours. Most patients have this treatment 3 times a week, depending on their doctor’s prescription.',
      action: null
    })
  },
  // 16. General education: long-term care with a nephrologist
  {
    test: /((nephrologist|doctor).*(remain|stay|heal|cure|forever|until)|(remain|stay|heal|cure).*(nephrologist|doctor))/,
    reply: () => ({
      text: 'Hemodialysis is generally a long-term treatment. Your nephrologist will continue to oversee your care, monitoring your progress and adjusting your plan. For specific doctor schedule questions, please speak with staff.',
      action: null
    })
  },
  // 17. General education: diet
  {
    test: /(\beat\b|food|kain|pagkain|diet|drink|fluid|sodium|potassium|phosphorus)/,
    reply: () => ({
      text: 'Patients generally need to limit sodium, potassium, phosphorus, and fluids. High-potassium foods (such as bananas and potatoes) and processed foods are usually restricted. Please consult your nephrologist for a tailored meal plan.',
      action: null
    })
  },
  // 18. General education: common after-session effects
  {
    test: /(irritable|itchy|tired|side effect|dizzy|headache)/,
    reply: () => ({
      text: 'It is common to feel tired, itchy, or slightly irritable after a session as your body adjusts to fluid shifts. If you are feeling highly unwell, please inform your nurse or doctor immediately so they can adjust your treatment.',
      action: CALL_ACTION
    })
  },
  // 19. General education: preparing for treatment
  {
    test: /(prepar|what to wear|what to bring|\bbring\b)/,
    reply: () => ({
      text: '1. Clothing: wear loose, comfortable clothing with short sleeves. 2. Food and drink: follow your doctor’s instructions. 3. Comfort: bring a blanket or headphones. 4. Documents: bring a valid ID and your PhilHealth card.',
      action: null
    })
  },
  // 20. Safety and sanitation: staff confirms details
  {
    test: /(safety|\bsafe\b|clean|sanitiz|hygiene|\btrust\b|infection)/,
    reply: () => ({
      text: 'Your safety is our priority. For details about our accreditation, staff qualifications, and infection-control practices, please contact the center directly.',
      action: CALL_ACTION
    })
  },
  // 21. Conversational fillers: only reached when no topic matched above
  {
    test: /\b(hello|hi|hey|good morning|good afternoon|good evening|kumusta|magandang (umaga|hapon|gabi))\b/,
    reply: () => ({
      text: 'Hello! Welcome to Reliance Dialysis Center. 👋 How can I help you today? You can ask me about our services, booking an appointment, or preparing your documents.',
      action: null,
      quickTopics: QUICK_TOPICS
    })
  },
  {
    test: /\b(thank|thanks|ty|salamat)\b/,
    reply: () => ({
      text: 'You\'re welcome! If you have any more questions about the center or how to book, feel free to ask. Take care!',
      action: null
    })
  },
  {
    test: /\b(bye|goodbye|see you|paalam)\b/,
    reply: () => ({
      text: 'Thank you for reaching out to Reliance Dialysis Center. Have a great day and stay safe!',
      action: null
    })
  }
];

function answerFor(text) {
  const q = correctTypos(String(text || '').toLowerCase().trim());
  for (const rule of RULES) {
    if (rule.test.test(q)) return rule.reply(q);
  }
  // 21. Self-justifying fallback with recovery options
  return { text: FALLBACK, action: null, quickTopics: QUICK_TOPICS };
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

  let lastAction = null;
  const AFFIRMATIVE = /^(yes|yeah|yep|yup|sure|ok|okay|oo|opo|sige)[.!]?$/i;

  function appendBot(text, { action = null, quickTopics = null } = {}) {
    lastAction = action;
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
    messages.append(el('p', { class: 'chatbot-user', text: question }));
    let answer;
    if (AFFIRMATIVE.test(question.trim())) {
      answer = lastAction
        ? { text: 'Great. Use the button below to continue.', action: lastAction }
        : { text: 'Okay! What else can I help you with?', action: null, quickTopics: QUICK_TOPICS };
    } else {
      answer = answerFor(question);
    }
    // Short typing indicator so the reply feels like a person is answering.
    const typing = el('p', { class: 'chatbot-bot chatbot-typing', text: 'Typing…' });
    messages.append(typing);
    messages.scrollTop = messages.scrollHeight;
    setTimeout(() => {
      typing.remove();
      appendBot(answer.text, { action: answer.action, quickTopics: answer.quickTopics });
    }, 600);
  }

  // The greeting shows whenever the transcript is empty. Closing and reopening keeps the transcript, so it does not repeat.
  const open = () => {
    panel.hidden = false;
    toggle.setAttribute('aria-expanded', 'true');
    if (!messages.children.length) appendBot(GREETING, { quickTopics: QUICK_TOPICS });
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
