const puzzles = [
  { type: "LOGIC", emoji: "🎹", q: "What has keys but can't open locks?", hint: "You can play music on it.", a: ["Piano", "Map", "Clock", "Door"], correct: "Piano", explain: "A piano has musical keys, not door keys." },
  { type: "RIDDLE", emoji: "🌧️", q: "What gets wetter the more it dries?", hint: "You use it after a shower.", a: ["Towel", "Raincoat", "Sponge", "Cloud"], correct: "Towel", explain: "A towel absorbs water as it dries you off." },
  { type: "PATTERN", emoji: "🔢", q: "What number comes next: 2, 4, 8, 16, __?", hint: "Each number doubles.", a: ["18", "24", "32", "30"], correct: "32", explain: "Each term is multiplied by 2 (16 × 2 = 32)." },
  { type: "RIDDLE", emoji: "🕯️", q: "I am tall when young and short when old. What am I?", hint: "I give light and slowly melt.", a: ["Tree", "Candle", "Pencil", "Person"], correct: "Candle", explain: "A candle burns down and melts shorter over time." },
  { type: "LOGIC", emoji: "📅", q: "How many months have 28 days?", hint: "Every month has at least 28 days.", a: ["1", "2", "6", "12"], correct: "12", explain: "All 12 months have at least 28 days!" },
  { type: "PATTERN", emoji: "🔺", q: "Which comes next: ▲ ■ ▲ ■ ▲ __?", hint: "The shapes alternate.", a: ["▲", "■", "●", "◆"], correct: "■", explain: "The sequence alternates between triangle and square." },
  { type: "RIDDLE", emoji: "🗺️", q: "What has cities without houses, forests without trees, and rivers without water?", hint: "You use it to find your way.", a: ["Globe", "Map", "Book", "Painting"], correct: "Map", explain: "A map depicts cities, forests, and rivers symbolically." },
  { type: "LOGIC", emoji: "🥚", q: "You have 6 eggs. You break 2, cook 2, and eat 2. How many remain?", hint: "The same two eggs can be broken, cooked, and eaten.", a: ["2", "4", "6", "0"], correct: "4", explain: "You broke, cooked, and ate the same 2 eggs, leaving 4 untouched." },
  { type: "PATTERN", emoji: "🌀", q: "Find the missing number: 1, 1, 2, 3, 5, 8, __", hint: "Add the previous two numbers.", a: ["11", "13", "15", "16"], correct: "13", explain: "Fibonacci sequence: 5 + 8 = 13." },
  { type: "RIDDLE", emoji: "🪮", q: "What has many teeth but cannot bite?", hint: "You use it on your hair.", a: ["Shark", "Comb", "Zipper", "Fork"], correct: "Comb", explain: "A comb has bristles called teeth." },
  { type: "LOGIC", emoji: "🚄", q: "An electric train is moving north. Which way does its smoke go?", hint: "Look closely at the type of train.", a: ["North", "South", "East", "No smoke"], correct: "No smoke", explain: "Electric trains do not produce smoke." },
  { type: "RIDDLE", emoji: "🤧", q: "What can you catch but not throw?", hint: "It can make you sneeze.", a: ["Ball", "Cold", "Fish", "Frisbee"], correct: "Cold", explain: "You can catch a cold, not throw one." },
  { type: "PATTERN", emoji: "✖️", q: "What comes next: 5, 10, 20, 40, __?", hint: "Multiply by two.", a: ["45", "60", "80", "100"], correct: "80", explain: "Each number doubles: 40 × 2 = 80." },
  { type: "LOGIC", emoji: "🐓", q: "If a rooster lays an egg on a roof, which side will it roll down?", hint: "Think about what roosters are.", a: ["Left", "Right", "Neither", "Roosters don't lay eggs"], correct: "Roosters don't lay eggs", explain: "Roosters are male chickens and don't lay eggs." },
  { type: "RIDDLE", emoji: "👣", q: "The more of them you take, the more you leave behind. What are they?", hint: "You make them when you walk.", a: ["Footsteps", "Photos", "Coins", "Breaths"], correct: "Footsteps", explain: "Every step you take leaves a footstep behind." },
  { type: "PATTERN", emoji: "➕", q: "Find the missing number: 3, 6, 9, 12, __", hint: "Add three each time.", a: ["14", "15", "16", "18"], correct: "15", explain: "Multiples of 3: 12 + 3 = 15." },
  { type: "LOGIC", emoji: "🍎", q: "There are 3 apples on a table. You take away 2. How many apples do YOU have?", hint: "The question asks how many you took.", a: ["1", "2", "3", "0"], correct: "2", explain: "You took 2 apples, so you hold 2 apples." },
  { type: "RIDDLE", emoji: "🗣️", q: "I speak without a mouth and hear without ears. What am I?", hint: "You hear me repeat your words in mountains.", a: ["Echo", "Radio", "Wind", "Phone"], correct: "Echo", explain: "An echo bounces your voice back without a mouth or ears." },
  { type: "LOGIC", emoji: "⚖️", q: "Which is heavier: 1 kg of iron or 1 kg of cotton?", hint: "Read the quantities carefully.", a: ["Iron", "Cotton", "Same weight", "Cannot tell"], correct: "Same weight", explain: "Both weigh exactly 1 kilogram." },
  { type: "PATTERN", emoji: "🟦", q: "Complete the sequence: 1, 4, 9, 16, __", hint: "These are square numbers.", a: ["20", "24", "25", "36"], correct: "25", explain: "Squares of 1, 2, 3, 4, and 5² = 25." },
  { type: "RIDDLE", emoji: "🌑", q: "What follows you everywhere in the sun but disappears in the dark?", hint: "It appears when light shines on you.", a: ["Shadow", "Reflection", "Footprint", "Cloud"], correct: "Shadow", explain: "Your shadow requires light to appear." },
  { type: "MATH", emoji: "⏰", q: "A clock shows 3:15. What is the smaller angle between its hands?", hint: "At 3:15 the hour hand has moved a quarter of the way from 3 to 4.", a: ["0°", "7.5°", "15°", "30°"], correct: "7.5°", explain: "Each hour mark is 30°. In 15 minutes, the hour hand moves 30° ÷ 4 = 7.5°." },
  { type: "RIDDLE", emoji: "🍾", q: "What has a neck but no head?", hint: "It can hold water.", a: ["Bottle", "Guitar", "Clock", "Chair"], correct: "Bottle", explain: "A bottle has a narrow neck and cap, no head." },
  { type: "PATTERN", emoji: "📈", q: "Find the next number: 2, 3, 5, 8, 12, __", hint: "The gaps increase by one: +1, +2, +3, +4.", a: ["15", "16", "17", "18"], correct: "17", explain: "Add +5 after +4: 12 + 5 = 17." },
  { type: "LOGIC", emoji: "🔥", q: "You enter a dark room with a candle, lamp, and fireplace. You have one match. What do you light first?", hint: "You need it lit before lighting anything else.", a: ["Candle", "Lamp", "Fireplace", "Match"], correct: "Match", explain: "You must light the match first!" },
  { type: "RIDDLE", emoji: "✉️", q: "What travels around the world while staying in a corner?", hint: "It is found on an envelope.", a: ["Stamp", "Satellite", "Compass", "Airplane"], correct: "Stamp", explain: "A postage stamp stays in the corner of an envelope." },
  { type: "PATTERN", emoji: "🧊", q: "What comes next: 1, 8, 27, 64, __?", hint: "These are cubes: 1³, 2³, 3³, 4³.", a: ["100", "125", "144", "216"], correct: "125", explain: "5³ = 5 × 5 × 5 = 125." },
  { type: "RIDDLE", emoji: "🤫", q: "What is so fragile that saying its name breaks it?", hint: "You need it to hear nothing.", a: ["Glass", "Silence", "Ice", "Promise"], correct: "Silence", explain: "Speaking breaks silence immediately." },
  { type: "MATH", emoji: "⚙️", q: "If 5 machines take 5 minutes to make 5 widgets, how long would 100 machines take to make 100 widgets?", hint: "Each machine works at the same time.", a: ["100 minutes", "20 minutes", "5 minutes", "1 minute"], correct: "5 minutes", explain: "Each machine makes 1 widget in 5 minutes, so 100 parallel machines also take 5 minutes." },
  { type: "MATH", emoji: "⚾", q: "A bat and a ball cost $1.10 total. The bat costs $1.00 more than the ball. How much does the ball cost?", hint: "If the ball were $0.10, the bat would be $1.10 (total $1.20).", a: ["$0.10", "$0.05", "$0.15", "$0.01"], correct: "$0.05", explain: "Ball = $0.05 and Bat = $1.05, giving $1.10 total and $1.00 difference." },
  { type: "LOGIC", emoji: "🏃", q: "In a race, you overtake the person in 2nd place. What place are you in now?", hint: "You passed 2nd place, not 1st.", a: ["1st place", "2nd place", "3rd place", "4th place"], correct: "2nd place", explain: "Taking 2nd place's spot puts you in 2nd place." },
  { type: "MATH", emoji: "🪷", q: "A lily pad doubles in size every day. If it covers a pond in 48 days, on which day did it cover half the pond?", hint: "Work backward by just one day.", a: ["Day 24", "Day 46", "Day 47", "Day 12"], correct: "Day 47", explain: "Since it doubles daily, it was half-full the day before Day 48." },
  { type: "MATH", emoji: "➗", q: "Divide 30 by half (0.5) and add 10. What do you get?", hint: "Dividing by 0.5 is the same as multiplying by 2.", a: ["25", "70", "40", "15"], correct: "70", explain: "30 ÷ 0.5 = 60, and 60 + 10 = 70." },
  { type: "RIDDLE", emoji: "📏", q: "Which word becomes shorter when you add two letters to it?", hint: "Read the question literally!", a: ["Small", "Short", "Little", "Brief"], correct: "Short", explain: "Short + 'er' = 'Shorter'!" },
  { type: "MATH", emoji: "🐑", q: "A farmer has 17 sheep. All but 9 run away. How many sheep are left?", hint: "'All but 9' means 9 stayed.", a: ["8", "9", "17", "0"], correct: "9", explain: "All except 9 ran away, so 9 sheep remain." },
  { type: "PATTERN", emoji: "📆", q: "Which letter comes next: J, F, M, A, M, J, __?", hint: "Think about a calendar year.", a: ["A", "J", "S", "O"], correct: "J", explain: "First letters of months: Jan, Feb, Mar, Apr, May, Jun, July." },
  { type: "PATTERN", emoji: "🔤", q: "Which letter comes next: O, T, T, F, F, S, S, __?", hint: "Count from one upward.", a: ["N", "E", "T", "S"], correct: "E", explain: "One, Two, Three, Four, Five, Six, Seven, Eight." },
  { type: "MATH", emoji: "💊", q: "A doctor gives you 3 pills to take one every 30 minutes. How long do the pills last from first to last?", hint: "Take pill 1 at minute 0.", a: ["90 minutes", "60 minutes", "30 minutes", "45 minutes"], correct: "60 minutes", explain: "Pill 1 at 0:00, Pill 2 at 0:30, Pill 3 at 1:00 — 60 minutes total." },
  { type: "MATH", emoji: "🔢", q: "How many times does the digit 9 appear in numbers from 1 to 100?", hint: "Don't forget the 90s: 90, 91, 92... and 99 has two!", a: ["10", "11", "19", "20"], correct: "20", explain: "Ten times in the ones place (9,19..99) + ten times in the tens place (90..99) = 20." },
  { type: "PATTERN", emoji: "🚀", q: "Find the missing number: 4, 9, 19, 39, __", hint: "Double the number and add 1.", a: ["59", "69", "79", "81"], correct: "79", explain: "39 × 2 + 1 = 79." },
  { type: "PATTERN", emoji: "🧩", q: "Find the missing number: 2, 6, 12, 20, 30, __", hint: "Gaps are +4, +6, +8, +10...", a: ["38", "40", "42", "44"], correct: "42", explain: "Next gap is +12: 30 + 12 = 42 (or 6 × 7)." },
  { type: "RIDDLE", emoji: "🙃", q: "Which 5-letter word typed in ALL CAPS reads the exact same upside down?", hint: "Think of symmetric letters like S, W, I, M.", a: ["NOON", "SWIMS", "KAYAK", "LEVEL"], correct: "SWIMS", explain: "SWIMS rotated 180° still reads SWIMS!" },
  { type: "MATH", emoji: "🎯", q: "What is the next prime number after 17?", hint: "Check odd numbers: 19, 21, 23.", a: ["18", "19", "21", "23"], correct: "19", explain: "19 is only divisible by 1 and 19." },
  { type: "LOGIC", emoji: "🪞", q: "A man stands in front of a portrait and says: 'Brothers and sisters I have none, but that man's father is my father's son.' Who is in the portrait?", hint: "'My father's son' is the speaker himself.", a: ["His father", "His uncle", "His son", "Himself"], correct: "His son", explain: "'My father's son' = me. So 'that man's father is me' → the portrait is his son." },
  { type: "MATH", emoji: "🔢", q: "In a 2-digit number, the tens digit is 3 more than the ones digit, and their sum is 11. What is the number?", hint: "Find two digits that add to 11 with a difference of 3.", a: ["47", "74", "83", "65"], correct: "74", explain: "7 + 4 = 11 and 7 − 4 = 3, so the number is 74." },
  { type: "LOGIC", emoji: "🎂", q: "I am an odd number. Take away one letter and I become even. What number am I?", hint: "Spell out odd numbers in English.", a: ["Nine", "Seven", "Eleven", "Five"], correct: "Seven", explain: "Remove the 'S' from SEVEN and you get EVEN!" }
];

const MODE_CONFIG = {
  sprint: { label: "⚡ SPRINT (10)", count: 10, lives: null },
  classic: { label: "🧠 CLASSIC (20)", count: 20, lives: null },
  marathon: { label: "🔥 MARATHON (30)", count: 30, lives: null },
  survival: { label: "❤️ SURVIVAL", count: 46, lives: 3 }
};

const $ = (id) => document.getElementById(id);

let selectedMode = "classic";
let selectedMpCategory = "ALL";
let selectedRaceCount = 10;
let soundEnabled = localStorage.getItem("brainrushSound") !== "off";

let gameDeck = [];
let current = 0;
let score = 0;
let correctCount = 0;
let streak = 0;
let bestStreak = 0;
let lifelinesUsed = 0;
let lives = null;
let startAt = 0;
let questionStartAt = 0;
let tick = null;
let advanceTimer = null;
let selected = null;
let answerLocked = false;
let lastResult = null;
let answerHistory = [];
let isMultiplayerGame = false;

let room = null;
let myPlayerId = null;
let roomPollTimer = null;
let lastSeenEventId = 0;

// Web Audio synthesizer
let audioCtx = null;
function playSound(type) {
  if (!soundEnabled) return;
  try {
    if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    if (audioCtx.state === "suspended") audioCtx.resume();
    const now = audioCtx.currentTime;
    const tone = (freq, dur, wave = "sine", delay = 0, vol = 0.08) => {
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = wave;
      osc.frequency.setValueAtTime(freq, now + delay);
      gain.gain.setValueAtTime(vol, now + delay);
      gain.gain.exponentialRampToValueAtTime(0.001, now + delay + dur);
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start(now + delay);
      osc.stop(now + delay + dur);
    };
    if (type === "select") tone(520, 0.06, "triangle", 0, 0.05);
    else if (type === "hint") { tone(660, 0.09, "sine", 0, 0.06); tone(880, 0.12, "sine", 0.07, 0.06); }
    else if (type === "correct") { tone(523.25, 0.11, "triangle", 0, 0.08); tone(659.25, 0.14, "triangle", 0.08, 0.09); tone(783.99, 0.18, "triangle", 0.16, 0.09); }
    else if (type === "wrong") { tone(240, 0.16, "sawtooth", 0, 0.06); tone(185, 0.22, "sawtooth", 0.12, 0.06); }
    else if (type === "win") {
      [523.25, 659.25, 783.99, 1046.5].forEach((f, idx) => tone(f, 0.22, "triangle", idx * 0.09, 0.09));
    }
  } catch { /* Ignore audio errors if blocked */ }
}

function updateSoundBtn() {
  $("soundToggle").textContent = soundEnabled ? "🔊" : "🔇";
  $("soundToggle").title = soundEnabled ? "Sound On (click to mute)" : "Sound Muted (click to unmute)";
}
updateSoundBtn();

$("soundToggle").onclick = () => {
  soundEnabled = !soundEnabled;
  localStorage.setItem("brainrushSound", soundEnabled ? "on" : "off");
  updateSoundBtn();
  if (soundEnabled) playSound("select");
};

// Seeded & standard shuffle
function mulberry32(seed) {
  return function () {
    let t = (seed += 0x6d2b79f5);
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function shuffle(arr, rng = Math.random) {
  const copy = arr.slice();
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function escapeHTML(s) {
  return String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}

function fmt(s) {
  return String(Math.floor(s / 60)).padStart(2, "0") + ":" + String(s % 60).padStart(2, "0");
}

function show(view) {
  document.querySelectorAll(".view").forEach((v) => v.classList.remove("active"));
  $(view).classList.add("active");
  document.querySelectorAll(".nav-btn").forEach((b) => b.classList.toggle("active", b.dataset.view === view));
  if (view === "leaderboard") renderLeaderboard();
  if (view === "home") refreshHomeStats();
  if (view === "multiplayer") showMpStep(room ? "lobby" : "choice");
  window.scrollTo(0, 0);
  requestAnimationFrame(() => window.scrollTo(0, 0));
}

document.querySelectorAll("[data-view]").forEach((b) => (b.onclick = () => show(b.dataset.view)));
document.querySelectorAll("[data-go]").forEach((b) => {
  b.addEventListener("click", (e) => {
    e.preventDefault();
    const target = b.dataset.go;
    if ($("result").classList.contains("active") && isMultiplayerGame) {
      clearInterval(roomPollTimer);
      room = null;
      myPlayerId = null;
      isMultiplayerGame = false;
    }
    if (target) show(target);
  });
});

$("playBtn").onclick = () => show("soloIntro");
$("exitGameBtn").onclick = () => {
  clearInterval(tick);
  clearTimeout(advanceTimer);
  if (isMultiplayerGame) {
    clearInterval(roomPollTimer);
    room = null;
    myPlayerId = null;
    lastSeenEventId = 0;
    $("mpNotifyContainer").innerHTML = "";
    $("roomPanel").classList.add("hidden");
  }
  isMultiplayerGame = false;
  show("home");
};

// Selector chips
$("modeSelector").querySelectorAll(".select-chip").forEach((btn) => {
  btn.onclick = () => {
    selectedMode = btn.dataset.mode;
    $("modeSelector").querySelectorAll(".select-chip").forEach((x) => x.classList.toggle("active", x === btn));
    playSound("select");
  };
});

$("mpCategorySelector").querySelectorAll(".select-chip").forEach((btn) => {
  btn.onclick = () => {
    selectedMpCategory = btn.dataset.cat;
    $("mpCategorySelector").querySelectorAll(".select-chip").forEach((x) => x.classList.toggle("active", x === btn));
    playSound("select");
  };
});

$("raceLengthSelector").querySelectorAll(".select-chip").forEach((btn) => {
  btn.onclick = () => {
    selectedRaceCount = Number(btn.dataset.count);
    $("raceLengthSelector").querySelectorAll(".select-chip").forEach((x) => x.classList.toggle("active", x === btn));
    playSound("select");
  };
});

function buildSoloDeck() {
  const cfg = MODE_CONFIG[selectedMode];
  return shuffle(puzzles).slice(0, Math.min(cfg.count, puzzles.length));
}

function buildMultiplayerDeck(category, count, rng) {
  const cat = String(category || "ALL").toUpperCase();
  let pool = cat === "ALL" ? shuffle(puzzles, rng) : shuffle(puzzles.filter((p) => p.type === cat), rng);
  if (pool.length < count && cat !== "ALL") {
    const rest = shuffle(puzzles.filter((p) => p.type !== cat), rng);
    pool = [...pool, ...rest];
  }
  return pool.slice(0, Math.min(count, pool.length));
}

function startSoloGame() {
  const name = $("nameInput").value.trim() || "Guest Player";
  $("playerName").textContent = name;
  localStorage.setItem("brainrushName", name);

  isMultiplayerGame = false;
  $("raceTrack").classList.add("hidden");
  const cfg = MODE_CONFIG[selectedMode];
  gameDeck = buildSoloDeck();
  lives = cfg.lives;
  $("modePill").textContent = cfg.label;
  startQuizSession();
}

$("beginBtn").onclick = startSoloGame;

function startQuizSession() {
  clearInterval(tick);
  clearTimeout(advanceTimer);
  current = 0;
  score = 0;
  correctCount = 0;
  streak = 0;
  bestStreak = 0;
  lifelinesUsed = 0;
  answerHistory = [];
  startAt = Date.now();
  tick = setInterval(updateTimer, 250);
  updateLivesUI();
  show("game");
  renderPuzzle();
}

function updateLivesUI() {
  if (lives === null) {
    $("livesPill").classList.add("hidden");
  } else {
    $("livesPill").classList.remove("hidden");
    $("livesPill").textContent = "❤️".repeat(Math.max(0, lives)) + "🖤".repeat(Math.max(0, 3 - lives));
  }
}

function updateTimer() {
  const s = Math.floor((Date.now() - startAt) / 1000);
  $("timer").textContent = fmt(s);
  if (!answerLocked) {
    const qElapsed = (Date.now() - questionStartAt) / 1000;
    const rem = Math.max(0, Math.ceil(8 - qElapsed));
    if (rem > 0) {
      $("speedChip").textContent = `⚡ SPEED BONUS +40 (${rem}s)`;
    } else {
      $("speedChip").textContent = "🎯 TAKE YOUR TIME";
    }
  }
}

function showToast(text, isBad = false) {
  const el = $("xpToast");
  el.textContent = text;
  el.style.color = isBad ? "var(--red)" : "var(--green)";
  el.classList.remove("show");
  void el.offsetWidth;
  el.classList.add("show");
}

function renderPuzzle() {
  const p = gameDeck[current];
  selected = null;
  answerLocked = false;
  questionStartAt = Date.now();

  const total = gameDeck.length;
  $("questionCount").textContent = `PUZZLE ${current + 1} / ${total}`;
  $("score").textContent = `${score.toLocaleString()} XP`;
  $("progressFill").style.width = ((current + 1) / total) * 100 + "%";
  $("progressLabel").textContent = Math.round(((current + 1) / total) * 100) + "% COMPLETED";
  $("puzzleType").textContent = p.type + " PUZZLE";
  $("question").textContent = p.q;
  $("instruction").textContent = "Choose the best answer. Fast solves earn +40 XP!";
  $("correctSoFar").textContent = correctCount;
  $("bestStreakSoFar").textContent = bestStreak;
  $("hintSoFar").textContent = lifelinesUsed;
  $("powerMeter").style.width = Math.min(100, (correctCount / total) * 100) + "%";

  $("streakChip").textContent = `🔥 ${streak} STREAK`;
  $("streakChip").classList.toggle("hot", streak >= 2);

  const ratio = (current + 1) / total;
  $("difficultyBadge").textContent = ratio <= 0.34 ? "WARM UP" : ratio <= 0.67 ? "MIND BENDER" : "BRAIN MASTER";

  $("hintText").textContent = "";
  $("feedback").textContent = "";
  $("feedback").className = "feedback";

  const options = shuffle(p.a);
  p._displayOptions = options;
  $("answerArea").innerHTML =
    '<div class="answer-options">' +
    options
      .map((a, i) => `<button type="button" data-answer="${i}" data-letter="${String.fromCharCode(65 + i)}">${escapeHTML(a)}</button>`)
      .join("") +
    "</div>";

  $("answerArea")
    .querySelectorAll("button")
    .forEach((b) => {
      b.onclick = () => {
        if (answerLocked || b.classList.contains("eliminated")) return;
        selected = Number(b.dataset.answer);
        $("answerArea")
          .querySelectorAll("button")
          .forEach((x) => x.classList.toggle("selected", x === b));
        playSound("select");
      };
    });

  $("hintBtn").disabled = false;
  $("fiftyBtn").disabled = false;
  $("submitBtn").disabled = false;
  $("submitBtn").innerHTML = "Lock my answer <span>→</span>";
  document.querySelector(".puzzle-panel").classList.remove("answer-correct", "answer-wrong");
  updateTimer();
}

$("hintBtn").onclick = () => {
  if ($("hintBtn").disabled || answerLocked) return;
  lifelinesUsed++;
  score = Math.max(0, score - 20);
  $("hintSoFar").textContent = lifelinesUsed;
  $("score").textContent = `${score.toLocaleString()} XP`;
  $("hintText").textContent = "💡 Hint: " + gameDeck[current].hint;
  $("hintBtn").disabled = true;
  showToast("−20 XP", true);
  playSound("hint");
};

$("fiftyBtn").onclick = () => {
  if ($("fiftyBtn").disabled || answerLocked) return;
  const p = gameDeck[current];
  const opts = p._displayOptions;
  const wrongIndices = opts
    .map((val, idx) => (val !== p.correct ? idx : -1))
    .filter((idx) => idx !== -1);
  const toEliminate = shuffle(wrongIndices).slice(0, 2);

  lifelinesUsed++;
  score = Math.max(0, score - 35);
  $("hintSoFar").textContent = lifelinesUsed;
  $("score").textContent = `${score.toLocaleString()} XP`;
  $("fiftyBtn").disabled = true;

  const buttons = $("answerArea").querySelectorAll("button");
  toEliminate.forEach((idx) => {
    buttons[idx].classList.add("eliminated");
    buttons[idx].classList.remove("selected");
    if (selected === idx) selected = null;
  });
  showToast("✂️ 50/50 (−35 XP)", true);
  playSound("hint");
};

function submitAnswer() {
  if (answerLocked) return;
  if (selected === null) {
    $("feedback").textContent = "Choose an answer first (or press 1–4).";
    $("feedback").className = "feedback bad";
    return;
  }

  answerLocked = true;
  const p = gameDeck[current];
  const answer = p._displayOptions[selected];
  const card = document.querySelector(".puzzle-panel");
  const qTime = (Date.now() - questionStartAt) / 1000;
  const isCorrect = answer === p.correct;
  let lastGained = 0;

  if (isCorrect) {
    streak++;
    bestStreak = Math.max(bestStreak, streak);
    correctCount++;
    const speedBonus = qTime <= 8 ? 40 : 0;
    const streakBonus = streak >= 2 ? Math.min(100, (streak - 1) * 25) : 0;
    const gained = 100 + speedBonus + streakBonus;
    lastGained = gained;
    score += gained;

    const bonusParts = [];
    if (speedBonus) bonusParts.push(`+${speedBonus} Speed`);
    if (streakBonus) bonusParts.push(`+${streakBonus} Streak x${streak}`);
    const bonusNote = bonusParts.length ? ` (${bonusParts.join(", ")})` : "";

    $("feedback").textContent = `✓ Brilliant! +${gained} XP${bonusNote} — ${p.explain}`;
    $("feedback").className = "feedback good";
    card.classList.add("answer-correct");
    showToast(`+${gained} XP!`);
    playSound("correct");
  } else {
    streak = 0;
    if (lives !== null) {
      lives = Math.max(0, lives - 1);
      updateLivesUI();
    }
    $("feedback").textContent = `✕ Right answer: ${p.correct}. ${p.explain}`;
    $("feedback").className = "feedback bad";
    card.classList.add("answer-wrong");
    showToast("Streak reset", true);
    playSound("wrong");
  }

  answerHistory.push({
    q: p.q,
    chosen: answer,
    correct: p.correct,
    explain: p.explain,
    isCorrect
  });

  $("score").textContent = `${score.toLocaleString()} XP`;
  $("correctSoFar").textContent = correctCount;
  $("bestStreakSoFar").textContent = bestStreak;
  $("streakChip").textContent = `🔥 ${streak} STREAK`;
  $("streakChip").classList.toggle("hot", streak >= 2);
  $("powerMeter").style.width = Math.min(100, (correctCount / gameDeck.length) * 100) + "%";

  $("submitBtn").disabled = true;
  $("hintBtn").disabled = true;
  $("fiftyBtn").disabled = true;

  $("answerArea")
    .querySelectorAll("button")
    .forEach((b, i) => {
      b.disabled = true;
      b.classList.remove("selected");
      if (p._displayOptions[i] === p.correct) b.classList.add("is-correct");
      else if (i === selected && !isCorrect) b.classList.add("is-wrong");
    });

  const finishedNow = (lives !== null && lives <= 0) || current + 1 >= gameDeck.length;

  if (isMultiplayerGame && room && myPlayerId) {
    const elapsed = Math.max(1, Math.floor((Date.now() - startAt) / 1000));
    syncRoomProgress(current + 1, score, correctCount, finishedNow, elapsed, isCorrect, lastGained);
  }

  advanceTimer = setTimeout(() => {
    current++;
    if ((lives !== null && lives <= 0) || current >= gameDeck.length) {
      finishGame();
    } else {
      renderPuzzle();
    }
  }, 1350);
}

$("submitBtn").onclick = submitAnswer;

// Keyboard shortcuts
document.addEventListener("keydown", (e) => {
  if (!$("game").classList.contains("active")) return;
  if (document.activeElement && ["INPUT", "TEXTAREA"].includes(document.activeElement.tagName)) return;

  const key = e.key.toLowerCase();
  const keyMap = { "1": 0, "2": 1, "3": 2, "4": 3, a: 0, b: 1, c: 2, d: 3 };
  if (key in keyMap && !answerLocked) {
    const btn = $("answerArea").querySelectorAll("button")[keyMap[key]];
    if (btn && !btn.classList.contains("eliminated")) btn.click();
  } else if (key === "enter" || key === " ") {
    e.preventDefault();
    submitAnswer();
  } else if (key === "h") {
    $("hintBtn").click();
  } else if (key === "5") {
    $("fiftyBtn").click();
  }
});

// Confetti celebration
function launchConfetti() {
  const canvas = $("confettiCanvas");
  const ctx = canvas.getContext("2d");
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  const colors = ["#9b6cff", "#54d8ed", "#ffc96b", "#69e6a8", "#ff7b89"];
  const pieces = Array.from({ length: 110 }, () => ({
    x: Math.random() * canvas.width,
    y: -20 - Math.random() * 200,
    w: 6 + Math.random() * 6,
    h: 8 + Math.random() * 6,
    vy: 3 + Math.random() * 4,
    vx: -2 + Math.random() * 4,
    rot: Math.random() * 360,
    vr: -6 + Math.random() * 12,
    color: colors[Math.floor(Math.random() * colors.length)]
  }));

  let frame = 0;
  function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    pieces.forEach((p) => {
      p.x += p.vx;
      p.y += p.vy;
      p.rot += p.vr;
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate((p.rot * Math.PI) / 180);
      ctx.fillStyle = p.color;
      ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
      ctx.restore();
    });
    frame++;
    if (frame < 130) requestAnimationFrame(draw);
    else ctx.clearRect(0, 0, canvas.width, canvas.height);
  }
  draw();
}

function finishGame() {
  clearInterval(tick);
  updateTimer();
  const elapsed = Math.max(1, Math.floor((Date.now() - startAt) / 1000));
  const totalAttempted = answerHistory.length || gameDeck.length;
  const modeUsed = isMultiplayerGame ? "arena" : selectedMode;

  lastResult = {
    name: $("playerName").textContent,
    score,
    correct: correctCount,
    total: totalAttempted,
    mode: modeUsed,
    time: elapsed,
    hints: lifelinesUsed,
    date: Date.now()
  };

  // Update personal best
  const prevBest = Number(localStorage.getItem("brainrushBestXP") || 0);
  if (score > prevBest) localStorage.setItem("brainrushBestXP", String(score));

  $("finalScore").textContent = score.toLocaleString();
  $("finalTime").textContent = fmt(elapsed);
  $("finalCorrect").textContent = `${correctCount}/${totalAttempted}`;
  $("finalStreak").textContent = bestStreak;

  const pct = totalAttempted ? correctCount / totalAttempted : 0;
  if (isMultiplayerGame) {
    $("saveResultBtn").classList.add("hidden");
    $("resultEyebrow").textContent = `ROOM ${room ? room.code : ""} • PRIVATE LEADERBOARD`;
    $("resultTitle").textContent = "Race Finished!";
    $("resultSubtitle").textContent = "Visible only to the players in this room. Updates live as rivals finish.";
    renderMultiplayerPodium();
  } else {
    $("saveResultBtn").classList.remove("hidden");
    $("multiplayerPodium").classList.add("hidden");
    $("resultEyebrow").textContent = lives === 0 ? "SURVIVAL ENDED" : "CHALLENGE COMPLETE";
    $("resultTitle").textContent =
      pct >= 0.85 ? "Genius-level brainpower!" : pct >= 0.6 ? "Sharp thinking!" : "Great brain warm-up!";
    $("resultSubtitle").textContent =
      pct >= 0.85 ? "You crushed those puzzles with style." : "Review the answers below and save your solo score!";
  }

  $("resultTrophy").textContent = pct >= 0.8 ? "🏆" : pct >= 0.5 ? "🌟" : "🧠";
  $("saveResultBtn").textContent = "Save score to solo leaderboard";
  $("saveResultBtn").disabled = false;

  renderReviewList();
  show("result");

  if (pct >= 0.6 || isMultiplayerGame) {
    launchConfetti();
    playSound("win");
  }
}

function renderReviewList() {
  $("reviewList").classList.add("hidden");
  $("toggleReviewBtn").innerHTML = "Show Answer Breakdown <span>▾</span>";
  $("reviewList").innerHTML = answerHistory
    .map(
      (item, idx) =>
        `<div class="review-item ${item.isCorrect ? "ok" : "no"}">
          <strong>${idx + 1}. ${escapeHTML(item.q)}</strong>
          <small>${item.isCorrect ? "✓ Correct:" : `✕ You chose "${escapeHTML(item.chosen)}" • Correct:`} <b>${escapeHTML(item.correct)}</b></small>
          <small>${escapeHTML(item.explain)}</small>
        </div>`
    )
    .join("");
}

$("toggleReviewBtn").onclick = () => {
  const hidden = $("reviewList").classList.toggle("hidden");
  $("toggleReviewBtn").innerHTML = hidden
    ? "Show Answer Breakdown <span>▾</span>"
    : "Hide Answer Breakdown <span>▴</span>";
};

$("playAgainBtn").onclick = () => {
  if (isMultiplayerGame) {
    clearInterval(roomPollTimer);
    room = null;
    myPlayerId = null;
    isMultiplayerGame = false;
    show("multiplayer");
  } else {
    startSoloGame();
  }
};

// Leaderboard (Server + LocalStorage fallback)
async function fetchLeaderboard() {
  try {
    const res = await fetch("/api/leaderboard");
    if (!res.ok) throw new Error("API unavailable");
    const data = await res.json();
    $("leaderNote").textContent = "Synced with live BrainRush server.";
    return data.scores || [];
  } catch {
    $("leaderNote").textContent = "Offline browser storage mode.";
    return JSON.parse(localStorage.getItem("brainrushScores") || "[]");
  }
}

$("saveResultBtn").onclick = async () => {
  if (!lastResult) return;
  $("saveResultBtn").disabled = true;
  $("saveResultBtn").textContent = "Saving...";
  try {
    const res = await fetch("/api/leaderboard", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(lastResult)
    });
    if (!res.ok) throw new Error("Save failed");
  } catch {
    const scores = JSON.parse(localStorage.getItem("brainrushScores") || "[]");
    scores.push(lastResult);
    localStorage.setItem("brainrushScores", JSON.stringify(scores));
  }
  $("saveResultBtn").textContent = "✓ Score saved to leaderboard";
  renderLeaderboard();
};

async function renderLeaderboard() {
  const rows = (await fetchLeaderboard())
    .sort((a, b) => b.score - a.score || a.time - b.time)
    .slice(0, 100);
  $("leaderRows").innerHTML = rows.length
    ? rows
        .map(
          (r, i) =>
            `<div class="leader-row">
              <div class="leader-player">
                <span class="rank">${i === 0 ? "🥇" : i === 1 ? "🥈" : i === 2 ? "🥉" : String(i + 1).padStart(2, "0")}</span>
                <span class="avatar">${escapeHTML(r.name).slice(0, 1).toUpperCase()}</span>
                <strong>${escapeHTML(r.name)}</strong>
              </div>
              <span class="mode-tag">${escapeHTML(r.mode || "classic")}</span>
              <span class="points">${Number(r.score).toLocaleString()} XP</span>
              <small>${fmt(Number(r.time) || 0)}</small>
            </div>`
        )
        .join("")
    : '<p class="note" style="padding:28px">No scores yet. Complete a challenge to claim #1!</p>';
}

function refreshHomeStats() {
  const savedName = localStorage.getItem("brainrushName");
  if (savedName) {
    $("nameInput").value = savedName;
    $("playerName").textContent = savedName;
  }
  $("homeBestScore").textContent = Number(localStorage.getItem("brainrushBestXP") || 0).toLocaleString();
}
refreshHomeStats();

// Live Multiplayer Arena
function renderRaceTrack() {
  if (!room || !isMultiplayerGame) return;
  const total = room.puzzleCount || gameDeck.length;
  $("raceTrack").classList.remove("hidden");
  $("raceTrack").innerHTML = room.players
    .slice()
    .sort((a, b) => b.score - a.score || b.progress - a.progress)
    .map((p) => {
      const pct = Math.min(100, Math.round((p.progress / total) * 100));
      const isMe = p.id === myPlayerId;
      return `<div class="race-lane">
        <span class="race-name ${isMe ? "me" : ""}">${p.isBot ? "🤖 " : isMe ? "⭐ " : "👤 "}${escapeHTML(p.name)}</span>
        <div class="race-bar-bg"><div class="race-bar-fill ${p.isBot ? "bot" : ""}" style="width:${pct}%"></div></div>
        <span class="race-score">${p.score} XP</span>
      </div>`;
    })
    .join("");
}

function renderMultiplayerPodium() {
  if (!room) return;
  $("multiplayerPodium").classList.remove("hidden");
  const sorted = room.players.slice().sort((a, b) => b.score - a.score || a.time - b.time);
  const header = `<div class="podium-title">🏆 ROOM ${escapeHTML(room.code)} LEADERBOARD (ROOM PLAYERS ONLY)</div>`;
  $("multiplayerPodium").innerHTML =
    header +
    sorted
      .map((p, i) => {
        const isMe = p.id === myPlayerId;
        const medal = i === 0 ? "🥇" : i === 1 ? "🥈" : i === 2 ? "🥉" : `#${i + 1}`;
        return `<div class="podium-row ${isMe ? "me" : ""}">
          <span>${medal}</span>
          <span>${p.isBot ? "🤖 " : ""}${escapeHTML(p.name)}${isMe ? " (You)" : ""}</span>
          <span>${p.score.toLocaleString()} XP</span>
          <span>${p.finished ? fmt(p.time) : `${p.progress}/${room.puzzleCount}`}</span>
        </div>`;
      })
      .join("");
}

function showMpNotification(ev) {
  const container = $("mpNotifyContainer");
  if (!container) return;
  const toast = document.createElement("div");
  const variant = ev.finished ? "finished" : ev.isCorrect ? "correct" : "wrong";
  toast.className = `mp-toast ${variant}`;
  toast.innerHTML = `<span>${ev.isBot ? "🤖" : "🔔"}</span><span>${escapeHTML(ev.message)}</span>`;
  container.appendChild(toast);
  while (container.children.length > 3) {
    container.removeChild(container.firstChild);
  }
  playSound("select");
  setTimeout(() => {
    if (toast.parentNode) toast.parentNode.removeChild(toast);
  }, 3800);
}

function processRoomEvents(roomData) {
  if (!roomData || !Array.isArray(roomData.events)) return;
  for (const ev of roomData.events) {
    if (ev.id > lastSeenEventId) {
      lastSeenEventId = ev.id;
      if (isMultiplayerGame && ev.playerId !== myPlayerId) {
        showMpNotification(ev);
      }
    }
  }
}

const CAT_LABELS = {
  ALL: "ALL MIX",
  LOGIC: "LOGIC",
  RIDDLE: "RIDDLES",
  PATTERN: "PATTERNS",
  MATH: "MATH & WORD"
};

function showMpStep(step) {
  $("mpChoice").classList.toggle("hidden", step !== "choice");
  $("mpCreatePanel").classList.toggle("hidden", step !== "create");
  $("mpJoinPanel").classList.toggle("hidden", step !== "join");
  $("roomPanel").classList.toggle("hidden", step !== "lobby");
  if (step === "create") {
    $("createNotice").className = "feedback";
    $("createNotice").textContent = "";
  }
  if (step === "join") {
    $("joinNotice").className = "feedback";
    $("joinNotice").textContent = "";
  }
}

$("chooseCreateBtn").onclick = () => {
  playSound("select");
  showMpStep("create");
};
$("chooseJoinBtn").onclick = () => {
  playSound("select");
  showMpStep("join");
};
$("mpBackFromCreate").onclick = () => showMpStep("choice");
$("mpBackFromJoin").onclick = () => showMpStep("choice");
$("leaveRoomBtn").onclick = () => {
  clearInterval(roomPollTimer);
  room = null;
  myPlayerId = null;
  lastSeenEventId = 0;
  showMpStep("choice");
};

function drawRoom() {
  if (!room) return;
  showMpStep("lobby");
  $("roomCode").textContent = room.code;
  const maxP = room.maxPlayers || 4;
  $("roomCategoryPill").textContent = CAT_LABELS[room.category] || "ALL MIX";
  $("roomStatusPill").textContent =
    room.status === "racing"
      ? `🔥 RACE LIVE • ${room.players.length}/${maxP}`
      : `${room.players.length} / ${maxP} PLAYERS • ${room.puzzleCount} PUZZLES`;

  const playerRows = room.players.map(
    (p) =>
      `<div class="player-row">
        <span>${p.isHost ? "👑" : p.isBot ? "🤖" : "👤"} ${escapeHTML(p.name)} ${p.id === myPlayerId ? "<small style='color:var(--cyan)'>(You)</small>" : ""}</span>
        <span style="color:#69e6a8">● ${p.isBot ? "AI Ready" : "Ready"}</span>
      </div>`
  );
  for (let i = room.players.length; i < maxP; i++) {
    playerRows.push(
      `<div class="player-row empty-slot">
        <span>○ Slot ${i + 1} — Waiting for player or AI rival...</span>
        <span>Empty</span>
      </div>`
    );
  }
  $("roomPlayers").innerHTML = playerRows.join("");
  const me = room.players.find((p) => p.id === myPlayerId);
  const isHost = Boolean(me && me.isHost);
  $("hostRoomActions").classList.toggle("hidden", !isHost);
  $("addBotBtn").disabled = !isHost || room.players.length >= maxP || room.status !== "lobby";
  if (!isHost && room.status === "lobby") {
    $("roomNotice").className = "feedback good";
    $("roomNotice").textContent = `Joined room ${room.code}! Waiting for host to start the race...`;
  }
}

function startMultiplayerRaceFromRoom() {
  if (!room || isMultiplayerGame) return;
  isMultiplayerGame = true;
  lives = null;
  lastSeenEventId = (room.events || []).reduce((m, e) => Math.max(m, e.id), 0);
  $("mpNotifyContainer").innerHTML = "";
  const rng = mulberry32(room.seed || 12345);
  gameDeck = buildMultiplayerDeck(room.category || "ALL", room.puzzleCount || 10, rng);
  const me = room.players.find((p) => p.id === myPlayerId);
  if (me) $("playerName").textContent = me.name;
  const catLabel = CAT_LABELS[room.category] || "ALL MIX";
  $("modePill").textContent = `👥 ROOM ${room.code} • ${catLabel}`;
  startQuizSession();
  renderRaceTrack();
}

function beginRoomPolling() {
  clearInterval(roomPollTimer);
  roomPollTimer = setInterval(async () => {
    if (!room) return;
    try {
      const res = await fetch(`/api/rooms/${room.code}`);
      if (!res.ok) return;
      const data = await res.json();
      room = data.room;
      drawRoom();
      processRoomEvents(room);
      if (room.status === "racing" && !isMultiplayerGame && $("multiplayer").classList.contains("active")) {
        startMultiplayerRaceFromRoom();
      }
      if (isMultiplayerGame && $("game").classList.contains("active")) {
        renderRaceTrack();
      }
      if (isMultiplayerGame && $("result").classList.contains("active")) {
        renderMultiplayerPodium();
      }
    } catch { /* ignore polling hiccup */ }
  }, 900);
}

async function syncRoomProgress(progress, currentScore, currentCorrect, finished, timeSec, lastSolvedCorrect, gained) {
  if (!room || !myPlayerId) return;
  try {
    const res = await fetch(`/api/rooms/${room.code}/progress`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        playerId: myPlayerId,
        progress,
        score: currentScore,
        correct: currentCorrect,
        finished,
        time: timeSec,
        lastSolvedCorrect,
        gained
      })
    });
    if (res.ok) {
      const data = await res.json();
      room = data.room;
      processRoomEvents(room);
      renderRaceTrack();
      if ($("result").classList.contains("active")) renderMultiplayerPodium();
    }
  } catch { /* ignore */ }
}

$("createRoom").onclick = async () => {
  const name = $("hostName").value.trim() || "Player 1";
  $("createNotice").className = "feedback";
  $("createNotice").textContent = "";
  try {
    const res = await fetch("/api/rooms", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, puzzleCount: selectedRaceCount, category: selectedMpCategory })
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || "Could not create room");
    room = data.room;
    myPlayerId = data.playerId;
    drawRoom();
    beginRoomPolling();
    $("roomNotice").className = "feedback good";
    $("roomNotice").textContent = `Room ${room.code} is live! Share the code or add AI Rivals to start.`;
    playSound("hint");
  } catch (err) {
    $("createNotice").className = "feedback bad";
    $("createNotice").textContent = err.message;
  }
};

$("joinRoom").onclick = async () => {
  const code = $("joinCode").value.trim().toUpperCase();
  const name = $("joinName").value.trim() || "Player 2";
  if (!code) {
    $("joinNotice").className = "feedback bad";
    $("joinNotice").textContent = "Enter a room code first.";
    return;
  }
  $("joinNotice").className = "feedback";
  $("joinNotice").textContent = "";
  try {
    const res = await fetch(`/api/rooms/${encodeURIComponent(code)}/join`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name })
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || "Could not join room");
    room = data.room;
    myPlayerId = data.playerId;
    drawRoom();
    beginRoomPolling();
    playSound("hint");
  } catch (err) {
    $("joinNotice").className = "feedback bad";
    $("joinNotice").textContent = err.message;
  }
};

$("addBotBtn").onclick = async () => {
  if (!room) return;
  try {
    const res = await fetch(`/api/rooms/${room.code}/bot`, { method: "POST" });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || "Cannot add bot");
    room = data.room;
    drawRoom();
    playSound("select");
  } catch (err) {
    $("roomNotice").className = "feedback bad";
    $("roomNotice").textContent = err.message;
  }
};

$("copyCodeBtn").onclick = async () => {
  if (!room) return;
  try {
    await navigator.clipboard.writeText(room.code);
    $("copyCodeBtn").textContent = "✓ Copied!";
    setTimeout(() => ($("copyCodeBtn").textContent = "📋 Copy"), 1400);
  } catch {
    $("copyCodeBtn").textContent = room.code;
  }
};

$("startRace").onclick = async () => {
  if (!room) return;
  try {
    const res = await fetch(`/api/rooms/${room.code}/start`, { method: "POST" });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || "Could not start race");
    room = data.room;
    startMultiplayerRaceFromRoom();
  } catch (err) {
    $("roomNotice").className = "feedback bad";
    $("roomNotice").textContent = err.message;
  }
};
