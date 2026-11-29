// Language switch for public pages and the chatbot. Choice is saved in localStorage.
// Approved center copy (mission, vision, About, Services, How to Book steps) is not in this dictionary and stays in English.

const STORAGE_KEY = 'reliance-lang';

export const STRINGS = {
  en: {
    'nav.home': 'Home',
    'nav.about': 'About',
    'nav.services': 'Services',
    'nav.login': 'Login',
    'nav.login_create': 'Login / Create account',
    'hero.book_now': 'Book your appointment now',
    'hero.learn_more': 'Learn more',
    'footer.hours_note': 'Operating hours and capacity are subject to final center confirmation.',
    'lang.label': 'Language',
    'lang.en': 'EN',
    'lang.tl': 'TL',
    'chat.toggle': 'Reliance Assistant',
    'chat.open_aria': 'Open Reliance Assistant',
    'chat.title': 'Reliance Assistant',
    'chat.subtitle': 'FAQ support · no medical advice',
    'chat.panel_aria': 'Reliance Assistant FAQ',
    'chat.close_aria': 'Close assistant',
    'chat.q_booking': 'How to book',
    'chat.q_documents': 'Documents',
    'chat.q_status': 'Status',
    'chat.q_medical': 'Medical question',
    'chat.q_booking_text': 'How do I book an appointment?',
    'chat.q_documents_text': 'What documents do I need?',
    'chat.q_status_text': 'Where is my appointment status?',
    'chat.q_medical_text': 'I have a medical question',
    'chat.input_label': 'Ask a non-medical FAQ question',
    'chat.placeholder': 'Ask about booking, documents, or records',
    'chat.send': 'Send',
    'chat.send_aria': 'Send question',
    'chat.typing': 'Typing…',
    'chat.topic_services': 'Our services',
    'chat.topic_book': 'How to book',
    'chat.topic_docs': 'Documents needed',
    'chat.topic_hours': 'Hours & location',
    'chat.act_register_book': 'Register to book',
    'chat.act_login_book': 'Login to Book',
    'chat.act_register_login': 'Register or log in',
    'chat.act_reset': 'Reset password',
    'chat.act_call': '📞 Call the Center',
    'chat.ans_medical': "I understand you're asking about a medical concern, but I can't provide medical advice, diagnosis, or prescribe medicines.\n\n🩺 Please consult your doctor or the center's staff directly.",
    'chat.ans_scope': "I'm an automated assistant for Reliance Dialysis Center. I can answer questions about our services, booking, documents, hours and location, account issues, and general information about kidney care and dialysis.\n\nI cannot give medical advice, diagnosis, or treatment recommendations — those must come from the center staff or your doctor.",
    'chat.ans_why': "Documents help the medical team prepare a safe treatment plan, because they show your medical history. They also help the center process PhilHealth coverage where it applies.",
    'chat.ans_missing': "Complete documents are usually required for your safety and PhilHealth processing. If you are missing one, please contact our staff directly so they can advise you.",
    'chat.ans_login': "To view your appointment status, session records, or document requests, please log in to your patient account. If you don't have an account yet, you can register on this page.",
    'chat.ans_docs': "Required categories are Nephrologist’s Endorsement, Medical Abstract, Latest Laboratory Results, and Valid Identification. Files must be PDF, JPEG, PNG, or WebP and no larger than 5 MB each. Blood typing and PhilHealth documents can be added later from My Records.",
    'chat.ans_cost': "Costs and coverage depend on your PhilHealth eligibility and the services covered. Some medications or lab tests may be charged separately. Please confirm the details with the center staff before your first session.",
    'chat.ans_next': "Your doctor sets how often you need treatment, but time slots are not automatic. Log in to your patient account, go to Book Appointment, select your date and shift, and staff will confirm your machine slot.",
    'chat.ans_booking': "The steps are: 1) Create your account, 2) Complete your medical information, 3) Upload your required documents, 4) Request your dialysis schedule, 5) Wait for staff confirmation.",
    'chat.ans_password': "Use Forgot Password on the Log In page. A secure reset link will be sent to your email.",
    'chat.ans_hours': "Operating hours are Monday–Saturday, 8:00 AM–5:00 PM; the center is closed on Sundays. You can reach us at 0969 161 3662 or redci.mabini@thebestrenalcare.com. Address: Mabini Community Hospital, Sitio Mailayin, Brgy. Pulong Niogan, Mabini, Batangas. Hours are subject to final center confirmation.",
    'chat.ans_hdonly': "No. While CKD is the most common reason for long-term dialysis, hemodialysis is also used for Acute Kidney Injury (AKI) and some emergencies, such as severe poisoning. At Reliance, we focus on ongoing support for CKD patients.",
    'chat.ans_dialysis': "Hemodialysis is a treatment that uses a machine to filter waste and excess fluid from your blood when your kidneys can no longer do it. It typically requires several sessions per week.",
    'chat.ans_ckd': "CKD means your kidneys are damaged and cannot filter blood properly. Stage 5 is the most advanced stage, where regular dialysis is usually needed.",
    'chat.ans_duration': "A typical session takes about 3 to 4 hours. Most patients have this treatment 3 times a week, depending on their doctor’s prescription.",
    'chat.ans_nephro': "Hemodialysis is generally a long-term treatment. Your nephrologist will continue to oversee your care, monitoring your progress and adjusting your plan. For specific doctor schedule questions, please speak with staff.",
    'chat.ans_diet': "Patients generally need to limit sodium, potassium, phosphorus, and fluids. High-potassium foods (such as bananas and potatoes) and processed foods are usually restricted. Please consult your nephrologist for a tailored meal plan.",
    'chat.ans_side': "It is common to feel tired, itchy, or slightly irritable after a session as your body adjusts to fluid shifts. If you are feeling highly unwell, please inform your nurse or doctor immediately so they can adjust your treatment.",
    'chat.ans_prep': "1. Clothing: wear loose, comfortable clothing with short sleeves. 2. Food and drink: follow your doctor’s instructions. 3. Comfort: bring a blanket or headphones. 4. Documents: bring a valid ID and your PhilHealth card.",
    'chat.ans_safety': "Your safety is our priority. For details about our accreditation, staff qualifications, and infection-control practices, please contact the center directly.",
    'chat.ans_hello': "Hello! Welcome to Reliance Dialysis Center. 👋 How can I help you today? You can ask me about our services, booking an appointment, or preparing your documents.",
    'chat.ans_thanks': "You're welcome! If you have any more questions about the center or how to book, feel free to ask. Take care!",
    'chat.ans_bye': "Thank you for reaching out to Reliance Dialysis Center. Have a great day and stay safe!",
    'chat.ans_fallback': "I'm not sure I understood that. I can only help with the topics below — for anything else, including medical questions, please contact the center directly.\n\n📞 0969 161 3662\n✉️ redci.mabini@thebestrenalcare.com",
    'chat.ans_greeting': "Hi! I'm the Reliance Dialysis Center assistant.\n\nI can help you with:\n• Our services and how to book an appointment\n• Documents you need to prepare\n• Operating hours, location, and contact details\n• Account and password questions\n\nI can't give medical advice, diagnosis, or treatment recommendations — for those, please contact the center staff or your doctor.",
    'auth.welcome': "Welcome back",
    'auth.welcome_sub': "Log in to book appointments and view your records.",
    'auth.email': "Email",
    'auth.password': "Password",
    'auth.password_ph': "Enter your password",
    'auth.password_hint': "At least 8 characters",
    'auth.show': "Show",
    'auth.hide': "Hide",
    'auth.show_aria': "Show password",
    'auth.hide_aria': "Hide password",
    'auth.forgot': "Forgot password?",
    'auth.login_btn': "Log in",
    'auth.logging_in': "Logging in…",
    'auth.no_account': "No account yet?",
    'auth.create_one': "Create one",
    'auth.create_title': "Create your account",
    'auth.step1': "Step 1: Personal information",
    'auth.step2': "Step 2: Account",
    'auth.step2_hint': "Email and password for signing in",
    'auth.confirm_password': "Confirm password",
    'auth.back': "Back",
    'auth.continue': "Continue",
    'auth.create_account': "Create account",
    'auth.already': "Already registered?",
    'auth.log_in_link': "Log in",
    'auth.passwords_note': "Passwords are stored only by Supabase Auth. Application tables never store passwords.",
    'auth.send_reset': "Send Reset Link",
    'auth.back_login': "Back to Log In",
    'auth.new_password': "New password",
    'auth.confirm_new': "Confirm new password",
    'auth.update_password': "Update Password",
    'chat.affirm_action': 'Great. Use the button below to continue.',
    'chat.affirm_none': 'Okay! What else can I help you with?'
  },
  tl: {
    'nav.home': 'Home',
    'nav.about': 'Tungkol',
    'nav.services': 'Mga Serbisyo',
    'nav.login': 'Login',
    'nav.login_create': 'Login / Gumawa ng account',
    'hero.book_now': 'Mag-book ng appointment ngayon',
    'hero.learn_more': 'Alamin pa',
    'footer.hours_note': 'Napapailalim sa huling kumpirmasyon ng center ang oras ng operasyon at kapasidad.',
    'lang.label': 'Wika',
    'lang.en': 'EN',
    'lang.tl': 'TL',
    'chat.toggle': 'Reliance Assistant',
    'chat.open_aria': 'Buksan ang Reliance Assistant',
    'chat.title': 'Reliance Assistant',
    'chat.subtitle': 'FAQ support · walang medical advice',
    'chat.panel_aria': 'Reliance Assistant FAQ',
    'chat.close_aria': 'Isara ang assistant',
    'chat.q_booking': 'Paano mag-book',
    'chat.q_documents': 'Mga dokumento',
    'chat.q_status': 'Status',
    'chat.q_medical': 'Tanong medikal',
    'chat.q_booking_text': 'Paano po mag-book ng appointment?',
    'chat.q_documents_text': 'Anong mga dokumento po ang kailangan ko?',
    'chat.q_status_text': 'Nasaan na po ang status ng appointment ko?',
    'chat.q_medical_text': 'May tanong po ako tungkol sa kalusugan',
    'chat.input_label': 'Magtanong ng non-medical na FAQ',
    'chat.placeholder': 'Magtanong tungkol sa booking, dokumento, o records',
    'chat.send': 'Ipadala',
    'chat.send_aria': 'Ipadala ang tanong',
    'chat.typing': 'Nagta-type…',
    'chat.topic_services': 'Aming mga serbisyo',
    'chat.topic_book': 'Paano mag-book',
    'chat.topic_docs': 'Mga dokumentong kailangan',
    'chat.topic_hours': 'Oras at lokasyon',
    'chat.act_register_book': 'Mag-register para mag-book',
    'chat.act_login_book': 'Mag-log in para mag-book',
    'chat.act_register_login': 'Mag-register o mag-log in',
    'chat.act_reset': 'I-reset ang password',
    'chat.act_call': '📞 Tawagan ang center',
    'chat.ans_medical': "Naiintindihan ko po na may tanong kayo tungkol sa isang medikal na alalahanin, pero hindi po ako makapagbibigay ng medical advice, diagnosis, o magreseta ng gamot.\n\n🩺 Makipag-ugnayan po nang direkta sa inyong doktor o sa staff ng center.",
    'chat.ans_scope': "Automated assistant po ako ng Reliance Dialysis Center. Makakasagot ako sa mga tanong tungkol sa aming serbisyo, booking, dokumento, oras at lokasyon, mga isyu sa account, at pangkalahatang impormasyon tungkol sa kidney care at dialysis.\n\nHindi po ako makapagbibigay ng medical advice, diagnosis, o rekomendasyon sa gamutan. Dapat itong manggaling sa staff ng center o sa inyong doktor.",
    'chat.ans_why': "Nakakatulong ang mga dokumento sa medical team na makabuo ng ligtas na plano sa gamutan dahil ipinapakita nito ang inyong medical history. Nakakatulong din ito sa center na iproseso ang PhilHealth coverage kung saan ito naaangkop.",
    'chat.ans_missing': "Karaniwang kailangan ang kumpletong dokumento para sa inyong kaligtasan at sa pag-proseso ng PhilHealth. Kung may kulang po, makipag-ugnayan nang direkta sa staff para matulungan kayo.",
    'chat.ans_login': "Para makita ang status ng appointment, mga session record, o mga request ng dokumento, mag-log in po sa inyong patient account. Kung wala pa po kayong account, maaari kayong mag-register sa pahinang ito.",
    'chat.ans_docs': "Ang mga kinakailangang kategorya ay Nephrologist’s Endorsement, Medical Abstract, Latest Laboratory Results, at Valid Identification. Dapat PDF, JPEG, PNG, o WebP ang mga file at hindi lalagpas sa 5 MB bawat isa. Maaaring idagdag ang blood typing at mga dokumento ng PhilHealth mamaya mula sa My Records.",
    'chat.ans_cost': "Nakadepende ang gastos at coverage sa inyong PhilHealth eligibility at sa mga serbisyong sakop. Maaaring hiwalay na singilin ang ilang gamot o lab test. Pakikumpirma po ang detalye sa staff ng center bago ang inyong unang session.",
    'chat.ans_next': "Itinatakda ng inyong doktor kung gaano kadalas ang gamutan ninyo, pero hindi awtomatiko ang mga time slot. Mag-log in po sa inyong patient account, pumunta sa Book Appointment, piliin ang petsa at shift, at kukumpirmahin ng staff ang machine slot ninyo.",
    'chat.ans_booking': "Ang mga hakbang ay: 1) Gumawa ng account, 2) Kumpletuhin ang medical information, 3) Mag-upload ng mga kinakailangang dokumento, 4) Humiling ng dialysis schedule, 5) Hintayin ang kumpirmasyon ng staff.",
    'chat.ans_password': "Gamitin po ang Forgot Password sa Log In page. Ipapadala ang secure reset link sa inyong email.",
    'chat.ans_hours': "Lunes hanggang Sabado, 8:00 AM–5:00 PM ang oras ng operasyon; sarado tuwing Linggo. Maaari po kayong tumawag sa 0969 161 3662 o mag-email sa redci.mabini@thebestrenalcare.com. Address: Mabini Community Hospital, Sitio Mailayin, Brgy. Pulong Niogan, Mabini, Batangas. Napapailalim sa huling kumpirmasyon ng center ang oras.",
    'chat.ans_hdonly': "Hindi po. Bagama't ang CKD ang pinakakaraniwang dahilan ng pangmatagalang dialysis, ginagamit din ang hemodialysis sa Acute Kidney Injury (AKI) at ilang emergency, gaya ng matinding pagkalason. Sa Reliance, nakatuon kami sa tuloy-tuloy na suporta para sa mga pasyenteng may CKD.",
    'chat.ans_dialysis': "Ang hemodialysis ay gamutang gumagamit ng makina para salain ang dumi at labis na tubig sa dugo kapag hindi na ito magawa ng kidneys. Karaniwan itong nangangailangan ng ilang session kada linggo.",
    'chat.ans_ckd': "Ang CKD ay nangangahulugang nasira na ang kidneys at hindi na nasasala nang maayos ang dugo. Ang stage 5 ang pinakamalalang yugto, kung saan kadalasang kailangan na ng regular na dialysis.",
    'chat.ans_duration': "Karaniwang tumatagal ng 3 hanggang 4 na oras ang isang session. Karamihan sa mga pasyente ay sumasailalim dito nang 3 beses kada linggo, depende sa reseta ng kanilang doktor.",
    'chat.ans_nephro': "Karaniwang pangmatagalang gamutan ang hemodialysis. Patuloy na babantayan ng inyong nephrologist ang pangangalaga sa inyo, susubaybayan ang progreso, at iaayon ang plano. Para sa mga tanong tungkol sa iskedyul ng doktor, makipag-usap po sa staff.",
    'chat.ans_diet': "Karaniwang kailangang limitahan ng mga pasyente ang sodium, potassium, phosphorus, at fluids. Karaniwan ding limitado ang mga pagkaing mataas sa potassium (gaya ng saging at patatas) at mga processed food. Kumonsulta po sa inyong nephrologist para sa meal plan na akma sa inyo.",
    'chat.ans_side': "Karaniwang nakakaramdam ng pagod, pangangati, o bahagyang iritasyon pagkatapos ng session habang umaangkop ang katawan sa pagbabago ng fluids. Kung sobra po ang pakiramdam ninyong hindi maganda, sabihin agad ito sa inyong nurse o doktor para maiayos ang gamutan.",
    'chat.ans_prep': "1. Damit: magsuot ng maluwag at komportableng damit na may maikling manggas. 2. Pagkain at inumin: sundin ang bilin ng inyong doktor. 3. Ginhawa: magdala ng kumot o headphones. 4. Dokumento: magdala ng valid ID at PhilHealth card.",
    'chat.ans_safety': "Ang inyong kaligtasan ang aming prayoridad. Para sa mga detalye tungkol sa accreditation, kwalipikasyon ng staff, at infection-control practices, makipag-ugnayan po nang direkta sa center.",
    'chat.ans_hello': "Kumusta! Maligayang pagdating sa Reliance Dialysis Center. 👋 Paano po kayo matutulungan ngayon? Maaari ninyo akong tanungin tungkol sa aming mga serbisyo, pag-book ng appointment, o paghahanda ng dokumento.",
    'chat.ans_thanks': "Walang anuman po! Kung may iba pa kayong tanong tungkol sa center o sa pag-book, magtanong lang po. Ingat po!",
    'chat.ans_bye': "Salamat po sa pakikipag-ugnayan sa Reliance Dialysis Center. Magandang araw po, at ingat!",
    'chat.ans_fallback': "Hindi ko po sigurado kung naintindihan ko iyon. Makakatulong lang po ako sa mga paksang nasa ibaba. Para sa iba pa, kasama ang mga tanong medikal, makipag-ugnayan po nang direkta sa center.\n\n📞 0969 161 3662\n✉️ redci.mabini@thebestrenalcare.com",
    'chat.ans_greeting': "Kumusta! Ako ang assistant ng Reliance Dialysis Center.\n\nMatutulungan ko po kayo sa:\n• Aming mga serbisyo at kung paano mag-book ng appointment\n• Mga dokumentong kailangan ihanda\n• Oras ng operasyon, lokasyon, at contact details\n• Mga tanong tungkol sa account at password\n\nHindi po ako makapagbibigay ng medical advice, diagnosis, o rekomendasyon sa gamutan. Para sa mga ito, makipag-ugnayan po sa staff ng center o sa inyong doktor.",
    'auth.welcome': "Maligayang pagbabalik",
    'auth.welcome_sub': "Mag-log in para mag-book ng appointment at tingnan ang inyong records.",
    'auth.email': "Email",
    'auth.password': "Password",
    'auth.password_ph': "Ilagay ang inyong password",
    'auth.password_hint': "Hindi bababa sa 8 characters",
    'auth.show': "Ipakita",
    'auth.hide': "Itago",
    'auth.show_aria': "Ipakita ang password",
    'auth.hide_aria': "Itago ang password",
    'auth.forgot': "Nakalimutan ang password?",
    'auth.login_btn': "Mag-log in",
    'auth.logging_in': "Nagla-log in…",
    'auth.no_account': "Wala pa po kayong account?",
    'auth.create_one': "Gumawa ng account",
    'auth.create_title': "Gumawa ng inyong account",
    'auth.step1': "Hakbang 1: Personal na impormasyon",
    'auth.step2': "Hakbang 2: Account",
    'auth.step2_hint': "Email at password para sa pag-log in",
    'auth.confirm_password': "Kumpirmahin ang password",
    'auth.back': "Bumalik",
    'auth.continue': "Magpatuloy",
    'auth.create_account': "Gumawa ng account",
    'auth.already': "Nakarehistro na po kayo?",
    'auth.log_in_link': "Mag-log in",
    'auth.passwords_note': "Ang mga password ay iniimbak lamang ng Supabase Auth. Hindi ito iniimbak ng mga application table.",
    'auth.send_reset': "Ipadala ang Reset Link",
    'auth.back_login': "Bumalik sa Log In",
    'auth.new_password': "Bagong password",
    'auth.confirm_new': "Kumpirmahin ang bagong password",
    'auth.update_password': "I-update ang Password",
    'chat.affirm_action': 'Sige po. Gamitin ang button sa ibaba para magpatuloy.',
    'chat.affirm_none': 'Sige po! Ano pa po ang maitutulong ko?'
  }
};

export function getLang() {
  try {
    return localStorage.getItem(STORAGE_KEY) === 'tl' ? 'tl' : 'en';
  } catch {
    return 'en';
  }
}

export function setLang(lang) {
  const next = lang === 'tl' ? 'tl' : 'en';
  try { localStorage.setItem(STORAGE_KEY, next); } catch { /* storage unavailable: language applies to this page only */ }
  document.documentElement.lang = next === 'tl' ? 'fil' : 'en';
  return next;
}

export function t(key, lang = getLang()) {
  return STRINGS[lang]?.[key] ?? STRINGS.en[key] ?? key;
}

// Fills every [data-i18n] element with its text, and every [data-i18n-attr="attribute:key"] attribute.
export function applyTranslations(root = document) {
  root.querySelectorAll('[data-i18n]').forEach((node) => { node.textContent = t(node.dataset.i18n); });
  root.querySelectorAll('[data-i18n-attr]').forEach((node) => {
    const [attribute, key] = node.dataset.i18nAttr.split(':');
    node.setAttribute(attribute, t(key));
  });
  document.documentElement.lang = getLang() === 'tl' ? 'fil' : 'en';
}

// Renders the EN | TL switch into container and wires it. Changing language updates the page without a reload.
export function mountLanguageSwitch(container) {
  if (!container) return;
  const current = getLang();
  container.className = `lang-switch ${container.className || ''}`.trim();
  container.setAttribute('role', 'group');
  container.setAttribute('aria-label', t('lang.label'));
  container.innerHTML = `<button type="button" data-lang="en" aria-pressed="${current === 'en'}">${t('lang.en')}</button><button type="button" data-lang="tl" aria-pressed="${current === 'tl'}">${t('lang.tl')}</button>`;
  container.querySelectorAll('[data-lang]').forEach((button) => {
    button.addEventListener('click', () => {
      const lang = setLang(button.dataset.lang);
      container.querySelectorAll('[data-lang]').forEach((other) => other.setAttribute('aria-pressed', String(other.dataset.lang === lang)));
      applyTranslations(document);
      window.dispatchEvent(new CustomEvent('reliance:langchange', { detail: { lang } }));
    });
  });
}
