const knowledgeBase = {
  'hiv/aids': {
    aliases: ['hiv', 'aids'],
    explanation:
      'HIV (Human Immunodeficiency Virus) attacks the immune system. If untreated, it can progress to AIDS, where immunity is severely weakened.',
    symptoms:
      'Early symptoms may include fever, sore throat, rash, fatigue, and swollen lymph nodes. Later stages can lead to weight loss and frequent infections.',
    prevention:
      'Use condoms correctly, avoid sharing needles, test regularly, and consider PrEP/PEP with medical guidance.',
    treatment:
      'Antiretroviral therapy (ART) helps control HIV, reduce viral load, and allow people to live long healthy lives when taken consistently.'
  },
  malaria: {
    aliases: ['malaria'],
    explanation:
      'Malaria is caused by Plasmodium parasites transmitted through infected mosquito bites, especially in tropical and subtropical regions.',
    symptoms:
      'Fever, chills, sweats, headache, nausea, body aches, and weakness. Severe malaria can involve confusion, breathing trouble, or anemia.',
    prevention:
      'Use insecticide-treated bed nets, repellents, indoor spraying, and preventive medicines where recommended.',
    treatment:
      'Prompt testing and treatment with approved antimalarial medicines are essential. Severe cases need urgent hospital care.'
  },
  'covid-19': {
    aliases: ['covid', 'covid-19', 'coronavirus', 'sars-cov-2'],
    explanation:
      'COVID-19 is a respiratory disease caused by SARS‑CoV‑2. Symptoms range from mild cold-like signs to severe pneumonia.',
    symptoms:
      'Common symptoms include fever, cough, sore throat, fatigue, headache, loss of taste/smell, and shortness of breath.',
    prevention:
      'Vaccination, hand hygiene, improved ventilation, staying home when sick, and mask use in high-risk settings help reduce spread.',
    treatment:
      'Rest, fluids, and supportive care may help mild cases. High-risk patients should seek early medical advice for antiviral eligibility.'
  },
  chickenpox: {
    aliases: ['chickenpox', 'varicella'],
    explanation:
      'Chickenpox is a highly contagious infection caused by varicella-zoster virus, often producing itchy blister-like rash and fever.',
    symptoms:
      'Itchy rash, fever, tiredness, reduced appetite, and headache. Blisters appear in waves and then crust over.',
    prevention:
      'Varicella vaccination is highly effective. Avoid close contact with infected individuals until lesions have crusted.',
    treatment:
      'Mild cases usually recover with supportive care (hydration, rest, itch relief). Some people may need antiviral treatment from a clinician.'
  },
  stds: {
    aliases: ['std', 'stds', 'sti', 'stis', 'sexually transmitted infection', 'sexually transmitted infections'],
    explanation:
      'STDs/STIs are infections passed primarily through sexual contact. Examples include chlamydia, gonorrhea, syphilis, herpes, and HPV.',
    symptoms:
      'Some infections cause no symptoms. Others can include unusual discharge, genital sores, pain during urination, pelvic pain, or rashes.',
    prevention:
      'Use condoms consistently, limit high-risk exposure, vaccinate where available (e.g., HPV, Hepatitis B), and get regular testing.',
    treatment:
      'Many STIs are treatable and some are curable. Treatment depends on infection type and should be guided by a healthcare professional.'
  }
};

const translations = {
  en: {
    intro:
      "Hello 👋 I am AfyaCare. Ask me about HIV/AIDS, Malaria, COVID-19, Chickenpox, or STDs. I provide educational information from trusted medical guidance.",
    fallback:
      'I can help with HIV/AIDS, Malaria, COVID-19, Chickenpox, and STDs. Please ask about one of these topics.',
    emergency:
      'If severe symptoms are present (difficulty breathing, chest pain, seizures, severe dehydration, confusion, persistent high fever), seek emergency care immediately.',
    advice:
      'This information is not a diagnosis. Please consult a licensed healthcare professional for personal medical advice.',
    sources: 'Trusted references: WHO (who.int) and CDC (cdc.gov).'
  },
  sw: {
    intro:
      'Habari 👋 Mimi ni AfyaCare. Uliza kuhusu HIV/AIDS, Malaria, COVID-19, Chickenpox, au magonjwa ya zinaa (STIs). Ninatoa elimu ya afya tu.',
    fallback:
      'Ninaweza kusaidia kuhusu HIV/AIDS, Malaria, COVID-19, Chickenpox, na STDs/STIs. Tafadhali uliza kuhusu mojawapo.',
    emergency:
      'Dalili kali zikijitokeza (kupumua kwa shida, maumivu ya kifua, degedege, kuchanganyikiwa, homa kali), nenda hospitali mara moja.',
    advice:
      'Taarifa hizi sio uchunguzi wa daktari. Tafadhali wasiliana na mtaalamu wa afya kwa ushauri binafsi.',
    sources: 'Vyanzo vinavyoaminika: WHO (who.int) na CDC (cdc.gov).'
  }
};

const chatLog = document.getElementById('chat-log');
const form = document.getElementById('chat-form');
const input = document.getElementById('chat-input');
const languageSelect = document.getElementById('language');
const quickReplies = document.getElementById('quick-replies');
const searchInput = document.getElementById('disease-search');
const topicList = document.getElementById('topic-list');
const startChatBtn = document.getElementById('start-chat');
const chatSection = document.getElementById('chat-section');

let activeTopic = 'hiv/aids';

function addBubble(text, type = 'bot', isLoader = false) {
  const div = document.createElement('div');
  div.className = `bubble ${type}`;
  div.textContent = text;
  if (isLoader) div.classList.add('loader');
  chatLog.appendChild(div);
  chatLog.scrollTop = chatLog.scrollHeight;
  return div;
}

function inferTopic(question) {
  const q = question.toLowerCase();
  for (const [topic, info] of Object.entries(knowledgeBase)) {
    if (info.aliases.some((alias) => q.includes(alias))) return topic;
  }
  return null;
}

function responseFor(question, lang = 'en') {
  const topic = inferTopic(question);
  const t = translations[lang];

  if (!topic) {
    return `${t.fallback}\n\n${t.advice}`;
  }

  const d = knowledgeBase[topic];
  return [
    `🩺 ${topic.toUpperCase()}`,
    `• Disease explanation: ${d.explanation}`,
    `• Symptoms: ${d.symptoms}`,
    `• Prevention: ${d.prevention}`,
    `• Treatment suggestions: ${d.treatment}`,
    '',
    `⚠️ ${t.advice}`,
    `🚨 ${t.emergency}`,
    `🔎 ${t.sources}`
  ].join('\n');
}

function sendMessage(text) {
  const lang = languageSelect.value;
  const inferredTopic = inferTopic(text);
  if (inferredTopic) activeTopic = inferredTopic;
  addBubble(text, 'user');
  const loader = addBubble('Typing', 'bot', true);

  window.setTimeout(() => {
    loader.remove();
    const reply = responseFor(text, lang);
    addBubble(reply, 'bot');
  }, 550);
}

function initTopics() {
  const topics = Object.keys(knowledgeBase);
  topicList.innerHTML = '';
  topics.forEach((topic) => {
    const btn = document.createElement('button');
    btn.className = 'topic-pill';
    btn.textContent = topic.toUpperCase();
    btn.addEventListener('click', () => sendMessage(`Tell me about ${topic}`));
    topicList.appendChild(btn);
  });
}

form.addEventListener('submit', (e) => {
  e.preventDefault();
  const text = input.value.trim();
  if (!text) return;
  sendMessage(text);
  input.value = '';
});

quickReplies.addEventListener('click', (e) => {
  if (e.target.tagName !== 'BUTTON') return;
  const selected = activeTopic || 'hiv/aids';
  const q = `${e.target.dataset.q} of ${selected}`;
  sendMessage(q);
});

searchInput.addEventListener('input', (e) => {
  const value = e.target.value.toLowerCase().trim();
  [...topicList.children].forEach((child) => {
    child.style.display = child.textContent.toLowerCase().includes(value) ? 'block' : 'none';
  });
});

startChatBtn.addEventListener('click', () => {
  chatSection.scrollIntoView({ behavior: 'smooth' });
  input.focus();
});

languageSelect.addEventListener('change', () => {
  const lang = languageSelect.value;
  addBubble(translations[lang].intro, 'bot');
});

initTopics();
addBubble(translations.en.intro, 'bot');
