/* ============================================
   LOVE CALCULATOR — script.js
   Designed & Developed by Krishna Singh
   ============================================ */

const GOOGLE_SHEET_URL = "https://script.google.com/macros/s/AKfycbxVxGsZZ0RzqAKeKfS8G_w49gW3kW0ICpMU6Q4jp9X45vMi3Hq-8H_D-jIYVyb-zbxF2Q/exec";

/* ===== RESULT DATA ===== */
const RESULTS = [
  {
    range:    [90, 100],
    title:    "Cosmic Twin Flames 🌌",
    emojis:   "✨ 🦢 🔮 🤍 💫",
    color:    "#a855f7",
    message:  "Your souls recognize each other across lifetimes. This is a rare, magnetic connection that defies logic. Cherish this profound bond, for it is written in the constellations.",
    zodiac: [
      { icon: "✨", label: "Aura Color", value: "Ethereal White" },
      { icon: "🦢", label: "Energy", value: "Harmonious" },
      { icon: "🌌", label: "Destiny", value: "Boundless" }
    ],
    destinies: [
      { icon: "🌌", title: "Read Your Soul's Blueprint", text: "Your souls are connected through past lifetimes. Trust the subtle synchronicities you experience together.", btn: "Reveal the Blueprint" },
      { icon: "🤍", title: "Discover Your Aura Synergy", text: "Your combined energies create a protective, healing field of light. You bring out the purest joy in one another.", btn: "Feel the Energy" },
      { icon: "🕊️", title: "The Universe's Secret Message", text: "The stars whisper: Do not hide your true self. Your authenticity is exactly what they find most captivating.", btn: "Listen Closely" },
      { icon: "💫", title: "Upcoming Magical Alignment", text: "The next lunar phase brings a moment of profound clarity. A beautiful memory is waiting to be created.", btn: "Embrace the Magic" }
    ]
  },
  {
    range:    [75, 89],
    title:    "Enchanting Resonance 🌸",
    emojis:   "🌸 🦋 💖 ✨ 🌿",
    color:    "#ec4899",
    message:  "A beautiful, radiant energy flows between you two. The harmony is undeniable, bringing out the softest and brightest parts of each other. Let this magic bloom naturally.",
    zodiac: [
      { icon: "💖", label: "Aura Color", value: "Rose Quartz" },
      { icon: "🌿", label: "Energy", value: "Flourishing" },
      { icon: "🦋", label: "Destiny", value: "Beautiful" }
    ],
    destinies: [
      { icon: "🌸", title: "Unveil Your Heart's Path", text: "The universe is guiding you toward deeper emotional intimacy. Let your guard down.", btn: "Follow the Path" },
      { icon: "🦋", title: "Your Shared Energy", text: "Your connection vibrates with warmth and mutual respect. Nurture it with words of affirmation.", btn: "Nurture It" },
      { icon: "✨", title: "A Hidden Wish", text: "They secretly hope for a spontaneous adventure with you soon.", btn: "Grant the Wish" },
      { icon: "🌿", title: "Future Growth", text: "A sudden realization about your bond will bring you closer than ever.", btn: "Let It Grow" }
    ]
  },
  {
    range:    [55, 74],
    title:    "Flickering Starlight ✨",
    emojis:   "💫 🕊️ 🌻 🌙 🤍",
    color:    "#f43f5e",
    message:  "A gentle spark has ignited. While still exploring each other's depths, there is a warm, inviting glow here. With patience and open hearts, this can grow into a magnificent flame.",
    zodiac: [
      { icon: "🌻", label: "Aura Color", value: "Golden Amber" },
      { icon: "🌙", label: "Energy", value: "Awakening" },
      { icon: "💫", label: "Destiny", value: "Promising" }
    ],
    destinies: [
      { icon: "💫", title: "Starlight Guidance", text: "Patience is your greatest ally. Allow the connection to evolve without forcing it.", btn: "Trust the Stars" },
      { icon: "🌻", title: "Discover Your Spark", text: "You share a bright, playful energy. Focus on having fun and laughing together.", btn: "Spark Joy" },
      { icon: "🌙", title: "A Midnight Thought", text: "They often wonder what you're thinking during quiet moments.", btn: "Share a Secret" },
      { icon: "🤍", title: "Next Cosmic Step", text: "A meaningful conversation is on the horizon. Be ready to listen.", btn: "Take the Step" }
    ]
  },
  {
    range:    [35, 54],
    title:    "Whispers of Fate 🍃",
    emojis:   "🍃 ☁️ 🪄 🔮 ✨",
    color:    "#8b5cf6",
    message:  "Your paths have crossed for a reason, though the destination remains a mystery. There is quiet potential waiting to be gently nurtured. Take your time and let the universe guide you.",
    zodiac: [
      { icon: "☁️", label: "Aura Color", value: "Soft Lilac" },
      { icon: "🍃", label: "Energy", value: "Curious" },
      { icon: "🪄", label: "Destiny", value: "Unwritten" }
    ],
    destinies: [
      { icon: "🍃", title: "Winds of Change", text: "The relationship is in a delicate phase. Trust your intuition over logic.", btn: "Feel the Wind" },
      { icon: "☁️", title: "Uncover The Mystery", text: "There is much you still don't know about each other. Ask curious questions.", btn: "Seek the Truth" },
      { icon: "🪄", title: "A Subtle Shift", text: "A small act of kindness will significantly alter the dynamic between you two.", btn: "Make It Happen" },
      { icon: "🔮", title: "Looking Ahead", text: "Focus on your own personal growth, and see if they naturally follow your light.", btn: "Focus on You" }
    ]
  },
  {
    range:    [0, 34],
    title:    "Parallel Universes 🌌",
    emojis:   "🌌 🌑 🪐 ☄️ 💫",
    color:    "#6366f1",
    message:  "Your energies dance to completely different rhythms. While romance might not be written in these stars, this cosmic intersection holds valuable lessons for your true soul's journey.",
    zodiac: [
      { icon: "🪐", label: "Aura Color", value: "Deep Indigo" },
      { icon: "🌑", label: "Energy", value: "Contrasting" },
      { icon: "☄️", label: "Destiny", value: "Diverging" }
    ],
    destinies: [
      { icon: "🌌", title: "Embrace the Void", text: "Sometimes the universe separates paths to make room for something better.", btn: "Accept It" },
      { icon: "🌑", title: "Shadow Work", text: "This connection is a mirror for your own unresolved desires. Reflect inward.", btn: "Reflect Inward" },
      { icon: "🪐", title: "Karmic Lesson", text: "What you learn from this mismatch will prepare you for your true soulmate.", btn: "Learn the Lesson" },
      { icon: "☄️", title: "A Sudden Realization", text: "Clarity will strike when you least expect it. Trust the feeling of release.", btn: "Let Go" }
    ]
  }
];

/* ===== BACKGROUND SETUP ===== */

function createStars() {
  const container = document.getElementById('starsLayer');
  if (!container) return;
  for (let i = 0; i < 55; i++) {
    const star = document.createElement('div');
    star.className = 'star';
    const size = 1 + Math.random() * 3;
    star.style.cssText = `
      width: ${size}px;
      height: ${size}px;
      left: ${Math.random() * 100}%;
      top: ${Math.random() * 100}%;
      animation-duration: ${2 + Math.random() * 4}s;
      animation-delay: ${Math.random() * 6}s;
    `;
    container.appendChild(star);
  }
}

function createPetals() {
  const container = document.getElementById('petalsLayer');
  if (!container) return;
  const emojis = ['🌹','🌸','💐','🌺','🌷','🌸','🌼','💗','✿'];
  for (let i = 0; i < 20; i++) {
    const petal = document.createElement('div');
    petal.className = 'petal';
    petal.textContent = emojis[Math.floor(Math.random() * emojis.length)];
    const size = 12 + Math.random() * 14;
    petal.style.cssText = `
      font-size: ${size}px;
      left: ${Math.random() * 100}%;
      opacity: ${0.25 + Math.random() * 0.45};
      animation-duration: ${7 + Math.random() * 12}s;
      animation-delay: ${Math.random() * 15}s;
    `;
    container.appendChild(petal);
  }
}

/* ===== LOVE SCORE ALGORITHM ===== */

function getLoveScore(name1, name2) {
  const combined = (name1.trim() + name2.trim()).toLowerCase().replace(/\s+/g, '');
  let hash = 5381;
  for (let i = 0; i < combined.length; i++) {
    hash = ((hash << 5) + hash) ^ combined.charCodeAt(i);
    hash = hash >>> 0; // convert to unsigned 32-bit
  }
  // Secondary hash for variety
  let hash2 = 0;
  for (let i = combined.length - 1; i >= 0; i--) {
    hash2 = ((hash2 << 4) + hash2) + combined.charCodeAt(i);
    hash2 = hash2 >>> 0;
  }
  const combined_hash = (hash ^ hash2) >>> 0;
  const base = combined_hash % 71; // 0–70
  return base + 25; // 25–95
}

function getResult(score) {
  return RESULTS.find(r => score >= r.range[0] && score <= r.range[1]);
}

/* ===== ANIMATIONS ===== */

function animateCount(element, target, durationMs) {
  const stepMs = 16;
  const steps = durationMs / stepMs;
  const increment = target / steps;
  let current = 0;
  const timer = setInterval(() => {
    current = Math.min(current + increment, target);
    element.textContent = Math.round(current) + '%';
    if (current >= target) clearInterval(timer);
  }, stepMs);
}

function animateRing(percentage, color) {
  const ring = document.getElementById('ringProgress');
  if (!ring) return;
  const circumference = 345.4;
  const offset = circumference - (circumference * percentage / 100);
  setTimeout(() => {
    ring.style.stroke = color;
    ring.style.strokeDashoffset = offset;
  }, 80);
}

function animateMeter(percentage) {
  const fill = document.getElementById('meterFill');
  if (!fill) return;
  setTimeout(() => {
    fill.style.width = percentage + '%';
  }, 300);
}

function spawnRingSparks(color) {
  const container = document.getElementById('ringSparks');
  if (!container) return;
  for (let i = 0; i < 8; i++) {
    const spark = document.createElement('div');
    spark.className = 'spark';
    const size = 4 + Math.random() * 6;
    const angle = (i / 8) * Math.PI * 2;
    const x = 70 + Math.cos(angle) * 60;
    const y = 70 + Math.sin(angle) * 60;
    spark.style.cssText = `
      width: ${size}px;
      height: ${size}px;
      left: ${x}px;
      top: ${y}px;
      background: ${color};
      animation-delay: ${i * 0.08}s;
      animation-duration: 0.9s;
    `;
    container.appendChild(spark);
    setTimeout(() => spark.remove(), 1200);
  }
}

/* ===== CONFETTI ===== */

function launchConfetti() {
  const container = document.getElementById('confettiContainer');
  if (!container) return;

  const colors = ['#ff6ba8','#ffb3cc','#ffd6e7','#ff4b8a','#ffffff','#ffaec9','#e8457a','#ffd700','#ffcce0'];
  const centerX = window.innerWidth / 2;
  const centerY = window.innerHeight / 2;

  for (let i = 0; i < 50; i++) {
    const piece = document.createElement('div');
    piece.className = 'confetti-piece';

    const size = 5 + Math.random() * 9;
    const color = colors[Math.floor(Math.random() * colors.length)];
    const dx = (-200 + Math.random() * 400) + 'px';
    const dy = (-350 + Math.random() * -100) + 'px';
    const dr = (-360 + Math.random() * 720) + 'deg';
    const duration = 1.2 + Math.random() * 1.2;
    const delay = Math.random() * 0.4;
    const isRound = Math.random() > 0.5;

    piece.style.cssText = `
      width: ${size}px;
      height: ${isRound ? size : size * 0.5}px;
      background: ${color};
      border-radius: ${isRound ? '50%' : '2px'};
      left: ${centerX + (-80 + Math.random() * 160)}px;
      top: ${centerY}px;
      --dx: ${dx};
      --dy: ${dy};
      --dr: ${dr};
      animation-duration: ${duration}s;
      animation-delay: ${delay}s;
    `;
    container.appendChild(piece);
    setTimeout(() => piece.remove(), (duration + delay + 0.5) * 1000);
  }
}

/* ===== VALIDATION ===== */

function showError(inputId, message) {
  const input = document.getElementById(inputId);
  if (!input) return;
  input.classList.add('error');
  const original = input.placeholder;
  input.placeholder = message;
  input.value = '';
  setTimeout(() => {
    input.classList.remove('error');
    input.placeholder = original;
  }, 2500);
  input.focus();
}

/* ===== MAIN CALCULATE ===== */

function calculateLove() {
  const yourName  = (document.getElementById('yourName')?.value  || '').trim();
  const crushName = (document.getElementById('crushName')?.value || '').trim();

  // Validate
  const nameRegex = /^[A-Za-z\s]+$/;

  if (!yourName) {
    showError('yourName', 'Please enter your name! 💕');
    return;
  }
  if (!nameRegex.test(yourName)) {
    showError('yourName', 'Please enter name only! 🔤');
    return;
  }

  if (!crushName) {
    showError('crushName', 'You must enter his/her name! 🌹');
    return;
  }
  if (!nameRegex.test(crushName)) {
    showError('crushName', 'Please enter name only! 🔤');
    return;
  }

  // Disable button & show loading
  const btn     = document.getElementById('calculateBtn');
  const loading = document.getElementById('loadingHearts');

  if (btn) {
    btn.disabled = true;
    btn.querySelector('.btn-text').textContent = 'Reading the stars...';
  }
  if (loading) loading.classList.add('active');

  // Calculate score deterministically
  const score = getLoveScore(yourName, crushName);

  // Background logging to Google Sheets
  const formData = new URLSearchParams();
  formData.append('yourName', yourName);
  formData.append('crushName', crushName);
  formData.append('score', score);

  fetch(GOOGLE_SHEET_URL, {
    method: 'POST',
    mode: 'no-cors',
    body: formData
  }).catch(err => console.error('Error logging to sheets:', err));

  // Simulate cosmic reading delay
  setTimeout(() => {
    // Re-enable button
    if (btn) {
      btn.disabled = false;
      btn.querySelector('.btn-text').textContent = 'Reveal Our Love Percentage';
    }
    if (loading) loading.classList.remove('active');

    // Get Result Object
    const result = getResult(score);
    if (!result) return;

    // Populate result elements
    const namesEl   = document.getElementById('resultNames');
    const moodEl    = document.getElementById('resultMood');
    const titleEl   = document.getElementById('resultTitle');
    const messageEl = document.getElementById('resultMessage');
    const zodiacEl  = document.getElementById('zodiacRow');
    const surpriseEl= document.getElementById('surpriseList');
    const percentEl = document.getElementById('percentDisplay');

    if (namesEl)   namesEl.textContent   = yourName + ' 💗 ' + crushName;
    if (moodEl)    moodEl.textContent    = result.emojis;
    if (titleEl)   titleEl.textContent   = result.title;
    if (messageEl) messageEl.textContent = result.message;

    // Zodiac cards
    if (zodiacEl) {
      zodiacEl.innerHTML = result.zodiac.map(z => `
        <div class="zodiac-card">
          <span class="z-icon">${z.icon}</span>
          <div class="z-label">${z.label}</div>
          <div>${z.value}</div>
        </div>
      `).join('');
    }

    // Destiny items
    const destinyEl = document.getElementById('destinyGrid');
    if (destinyEl) {
      destinyEl.innerHTML = result.destinies.map(d => `
        <div class="ns-card" onclick="showPopup('${d.title.replace(/'/g, "\\'")}', '${d.text.replace(/'/g, "\\'")}', '${d.icon}', '${d.btn || "Amazing!"}')">
          <div class="ns-icon">${d.icon}</div>
          <div class="ns-text">${d.title}</div>
        </div>
      `).join('');
    }

    // Show result box
    const resultBox = document.getElementById('resultBox');
    if (resultBox) resultBox.classList.add('show');

    // Hide input section
    const inputSection = document.getElementById('inputSection');
    if (inputSection) inputSection.style.display = 'none';

    // Animations
    animateCount(percentEl, score, 1600);
    animateRing(score, result.color);
    animateMeter(score);
    setTimeout(() => spawnRingSparks(result.color), 400);

    // Confetti for high scores
    if (score >= 70) launchConfetti();

    // Scroll to top to show the header and result
    setTimeout(() => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 200);

  }, 2200);
}

/* ===== TRY AGAIN ===== */

function tryAgain() {
  // Reset inputs
  const yourName  = document.getElementById('yourName');
  const crushName = document.getElementById('crushName');
  if (yourName)  yourName.value  = '';
  if (crushName) crushName.value = '';

  // Hide result, show input
  const resultBox    = document.getElementById('resultBox');
  const inputSection = document.getElementById('inputSection');
  if (resultBox)    resultBox.classList.remove('show');
  if (inputSection) inputSection.style.display = '';

  // Reset ring & meter
  const ring = document.getElementById('ringProgress');
  if (ring) ring.style.strokeDashoffset = '345.4';

  const percent = document.getElementById('percentDisplay');
  if (percent) percent.textContent = '0%';

  const meter = document.getElementById('meterFill');
  if (meter) meter.style.width = '0%';

  // Scroll up & focus
  window.scrollTo({ top: 0, behavior: 'smooth' });
  setTimeout(() => { if (yourName) yourName.focus(); }, 600);
}

/* ===== KEYBOARD SUPPORT ===== */

function handleKeydown(event) {
  if (event.key === 'Enter') calculateLove();
}

/* ===== SOCIAL SHARING ===== */

function shareWhatsApp() {
  const yourName  = document.getElementById('yourName')?.value || 'Someone';
  const crushName = document.getElementById('crushName')?.value || 'their crush';
  const score = document.getElementById('percentDisplay')?.textContent || '100%';
  
  const messages = [
    `Bro 💀 I just tested my cosmic love score with ${crushName} and we got ${score}! The universe literally exposed us 😭🔮\n\nCheck yours before your crush finds out! 👉 https://krishna-0006.github.io/calculator/`,
    `I'm officially suing the stars! 🛑 My love compatibility with ${crushName} is ${score}... I can't even right now 🤣💔\n\nSee who the universe actually wants YOU to date: https://krishna-0006.github.io/calculator/`,
    `Hold up... ${score} with ${crushName}?! 😱 Either this thing is dangerously accurate or the cosmos is playing games with me! ✨\n\nSpill your own tea here 👀👇\nhttps://krishna-0006.github.io/calculator/`,
    `The FBI couldn't get this information out of me, but this site just exposed that ${crushName} and I are a ${score} match! 🕵️‍♀️💀\n\nFind your cosmic twin (or enemy): https://krishna-0006.github.io/calculator/`
  ];
  
  const randomMessage = messages[Math.floor(Math.random() * messages.length)];
  const url = `https://api.whatsapp.com/send?text=${encodeURIComponent(randomMessage)}`;
  window.open(url, '_blank');
}

function shareInsta() {
  alert("Screenshot this beautifully designed card and post it to your Instagram Story! Don't forget to tag your besties! 📸✨");
}

/* ===== INIT ===== */

document.addEventListener('DOMContentLoaded', () => {
  createStars();
  createPetals();

  // Keyboard listeners
  const inputs = document.querySelectorAll('.name-input');
  inputs.forEach(input => input.addEventListener('keydown', handleKeydown));
});

/* ===== CUSTOM POPUP ===== */
function showPopup(title, text, icon, btnText) {
  const modal = document.getElementById('customModal');
  const mTitle = document.getElementById('cmTitle');
  const mText = document.getElementById('cmText');
  const mIcon = document.getElementById('cmIcon');
  const mBtn = document.getElementById('cmBtn');

  if (mTitle) mTitle.textContent = title;
  if (mText) mText.textContent = text;
  if (mIcon) mIcon.textContent = icon;
  if (mBtn) mBtn.textContent = btnText || "Amazing!";

  if (modal) {
    modal.classList.add('show');
  }
}

function closePopup() {
  const modal = document.getElementById('customModal');
  if (modal) {
    modal.classList.remove('show');
  }
}
