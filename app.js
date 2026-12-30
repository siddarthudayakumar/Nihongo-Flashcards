// 1. Flashcard Data (Full 46 Hiragana, Full 46 Katakana, Starter Kanji)
const flashcardData = {
  hiragana: [
    // Vowels
    { id: "h01", char: "あ", romaji: "a", meaning: "", word: "あめ (ame)", wordMeaning: "Rain / Candy" },
    { id: "h02", char: "い", romaji: "i", meaning: "", word: "いぬ (inu)", wordMeaning: "Dog" },
    { id: "h03", char: "う", romaji: "u", meaning: "", word: "うみ (umi)", wordMeaning: "Sea / Ocean" },
    { id: "h04", char: "え", romaji: "e", meaning: "", word: "えき (eki)", wordMeaning: "Train station" },
    { id: "h05", char: "お", romaji: "o", meaning: "", word: "おちゃ (ocha)", wordMeaning: "Green tea" },
    // K-row
    { id: "h06", char: "か", romaji: "ka", meaning: "", word: "かさ (kasa)", wordMeaning: "Umbrella" },
    { id: "h07", char: "き", romaji: "ki", meaning: "", word: "き (ki)", wordMeaning: "Tree" },
    { id: "h08", char: "く", romaji: "ku", meaning: "", word: "くつ (kutsu)", wordMeaning: "Shoes" },
    { id: "h09", char: "け", romaji: "ke", meaning: "", word: "けさ (kesa)", wordMeaning: "This morning" },
    { id: "h10", char: "こ", romaji: "ko", meaning: "", word: "こども (kodomo)", wordMeaning: "Child" },
    // S-row
    { id: "h11", char: "さ", romaji: "sa", meaning: "", word: "さくら (sakura)", wordMeaning: "Cherry blossom" },
    { id: "h12", char: "し", romaji: "shi", meaning: "", word: "しろ (shiro)", wordMeaning: "White / Castle" },
    { id: "h13", char: "す", romaji: "su", meaning: "", word: "すし (sushi)", wordMeaning: "Sushi" },
    { id: "h14", char: "せ", romaji: "se", meaning: "", word: "せんせい (sensei)", wordMeaning: "Teacher" },
    { id: "h15", char: "そ", romaji: "so", meaning: "", word: "そら (sora)", wordMeaning: "Sky" },
    // T-row
    { id: "h16", char: "た", romaji: "ta", meaning: "", word: "たまご (tamago)", wordMeaning: "Egg" },
    { id: "h17", char: "ち", romaji: "chi", meaning: "", word: "ちず (chizu)", wordMeaning: "Map" },
    { id: "h18", char: "つ", romaji: "tsu", meaning: "", word: "つき (tsuki)", wordMeaning: "Moon" },
    { id: "h19", char: "て", romaji: "te", meaning: "", word: "て (te)", wordMeaning: "Hand" },
    { id: "h20", char: "と", romaji: "to", meaning: "", word: "とり (tori)", wordMeaning: "Bird" },
    // N-row
    { id: "h21", char: "な", romaji: "na", meaning: "", word: "なつ (natsu)", wordMeaning: "Summer" },
    { id: "h22", char: "に", romaji: "ni", meaning: "", word: "にく (niku)", wordMeaning: "Meat" },
    { id: "h23", char: "ぬ", romaji: "nu", meaning: "", word: "ぬの (nuno)", wordMeaning: "Cloth" },
    { id: "h24", char: "ね", romaji: "ne", meaning: "", word: "ねこ (neko)", wordMeaning: "Cat" },
    { id: "h25", char: "の", romaji: "no", meaning: "", word: "のむ (nomu)", wordMeaning: "To drink" },
    // H-row
    { id: "h26", char: "は", romaji: "ha", meaning: "", word: "はな (hana)", wordMeaning: "Flower" },
    { id: "h27", char: "ひ", romaji: "hi", meaning: "", word: "ひと (hito)", wordMeaning: "Person" },
    { id: "h28", char: "ふ", romaji: "fu", meaning: "", word: "ふゆ (fuyu)", wordMeaning: "Winter" },
    { id: "h29", char: "へ", romaji: "he", meaning: "", word: "へや (heya)", wordMeaning: "Room" },
    { id: "h30", char: "ほ", romaji: "ho", meaning: "", word: "ほし (hoshi)", wordMeaning: "Star" },
    // M-row
    { id: "h31", char: "ま", romaji: "ma", meaning: "", word: "まど (mado)", wordMeaning: "Window" },
    { id: "h32", char: "み", romaji: "mi", meaning: "", word: "みず (mizu)", wordMeaning: "Water" },
    { id: "h33", char: "む", romaji: "mu", meaning: "", word: "むし (mushi)", wordMeaning: "Insect" },
    { id: "h34", char: "め", romaji: "me", meaning: "", word: "め (me)", wordMeaning: "Eye" },
    { id: "h35", char: "も", romaji: "mo", meaning: "", word: "もも (momo)", wordMeaning: "Peach" },
    // Y-row
    { id: "h36", char: "や", romaji: "ya", meaning: "", word: "やま (yama)", wordMeaning: "Mountain" },
    { id: "h37", char: "ゆ", romaji: "yu", meaning: "", word: "ゆき (yuki)", wordMeaning: "Snow" },
    { id: "h38", char: "よ", romaji: "yo", meaning: "", word: "よる (yoru)", wordMeaning: "Night" },
    // R-row
    { id: "h39", char: "ら", romaji: "ra", meaning: "", word: "らいねん (rainen)", wordMeaning: "Next year" },
    { id: "h40", char: "り", romaji: "ri", meaning: "", word: "りんご (ringo)", wordMeaning: "Apple" },
    { id: "h41", char: "る", romaji: "ru", meaning: "", word: "るす (rusu)", wordMeaning: "Away from home" },
    { id: "h42", char: "れ", romaji: "re", meaning: "", word: "れきし (rekishi)", wordMeaning: "History" },
    { id: "h43", char: "ろ", romaji: "ro", meaning: "", word: "ろうそく (rousoku)", wordMeaning: "Candle" },
    // W-row & N
    { id: "h44", char: "わ", romaji: "wa", meaning: "", word: "わたし (watashi)", wordMeaning: "I / Me" },
    { id: "h45", char: "を", romaji: "wo / o", meaning: "", word: "を (particle)", wordMeaning: "Object marker" },
    { id: "h46", char: "ん", romaji: "n", meaning: "", word: "ほん (hon)", wordMeaning: "Book" }
  ],

  katakana: [
    // Vowels
    { id: "k01", char: "ア", romaji: "a", meaning: "", word: "アイス (aisu)", wordMeaning: "Ice cream" },
    { id: "k02", char: "イ", romaji: "i", meaning: "", word: "イチゴ (ichigo)", wordMeaning: "Strawberry" },
    { id: "k03", char: "ウ", romaji: "u", meaning: "", word: "ウサギ (usagi)", wordMeaning: "Rabbit" },
    { id: "k04", char: "エ", romaji: "e", meaning: "", word: "エレベーター (erebeetaa)", wordMeaning: "Elevator" },
    { id: "k05", char: "オ", romaji: "o", meaning: "", word: "オレンジ (orenji)", wordMeaning: "Orange" },
    // K-row
    { id: "k06", char: "カ", romaji: "ka", meaning: "", word: "カメラ (kamera)", wordMeaning: "Camera" },
    { id: "k07", char: "キ", romaji: "ki", meaning: "", word: "キー (kii)", wordMeaning: "Key" },
    { id: "k08", char: "ク", romaji: "ku", meaning: "", word: "クラス (kurasu)", wordMeaning: "Class" },
    { id: "k09", char: "ケ", romaji: "ke", meaning: "", word: "ケーキ (keeki)", wordMeaning: "Cake" },
    { id: "k10", char: "コ", romaji: "ko", meaning: "", word: "コーヒー (koohii)", wordMeaning: "Coffee" },
    // S-row
    { id: "k11", char: "サ", romaji: "sa", meaning: "", word: "サラダ (sarada)", wordMeaning: "Salad" },
    { id: "k12", char: "シ", romaji: "shi", meaning: "", word: "シャツ (shatsu)", wordMeaning: "Shirt" },
    { id: "k13", char: "ス", romaji: "su", meaning: "", word: "スープ (suupu)", wordMeaning: "Soup" },
    { id: "k14", char: "セ", romaji: "se", meaning: "", word: "セーター (seetaa)", wordMeaning: "Sweater" },
    { id: "k15", char: "ソ", romaji: "so", meaning: "", word: "ソファ (sofa)", wordMeaning: "Sofa" },
    // T-row
    { id: "k16", char: "タ", romaji: "ta", meaning: "", word: "タクシー (takushii)", wordMeaning: "Taxi" },
    { id: "k17", char: "チ", romaji: "chi", meaning: "", word: "チーズ (chiizu)", wordMeaning: "Cheese" },
    { id: "k18", char: "ツ", romaji: "tsu", meaning: "", word: "ツアー (tsuaa)", wordMeaning: "Tour" },
    { id: "k19", char: "テ", romaji: "te", meaning: "", word: "テスト (tesuto)", wordMeaning: "Test" },
    { id: "k20", char: "ト", romaji: "to", meaning: "", word: "トマト (tomato)", wordMeaning: "Tomato" },
    // N-row
    { id: "k21", char: "ナ", romaji: "na", meaning: "", word: "ナイフ (naifu)", wordMeaning: "Knife" },
    { id: "k22", char: "ニ", romaji: "ni", meaning: "", word: "ニュース (nyuusu)", wordMeaning: "News" },
    { id: "k23", char: "ヌ", romaji: "nu", meaning: "", word: "ヌードル (nuudoru)", wordMeaning: "Noodle" },
    { id: "k24", char: "ネ", romaji: "ne", meaning: "", word: "ネクタイ (nekutai)", wordMeaning: "Necktie" },
    { id: "k25", char: "ノ", romaji: "no", meaning: "", word: "ノート (nooto)", wordMeaning: "Notebook" },
    // H-row
    { id: "k26", char: "ハ", romaji: "ha", meaning: "", word: "ハンバーガー (hanbaagaa)", wordMeaning: "Hamburger" },
    { id: "k27", char: "ヒ", romaji: "hi", meaning: "", word: "ヒント (hinto)", wordMeaning: "Hint" },
    { id: "k28", char: "フ", romaji: "fu", meaning: "", word: "フルーツ (furuutsu)", wordMeaning: "Fruit" },
    { id: "k29", char: "ヘ", romaji: "he", meaning: "", word: "ヘルメット (herumetto)", wordMeaning: "Helmet" },
    { id: "k30", char: "ホ", romaji: "ho", meaning: "", word: "ホテル (hoteru)", wordMeaning: "Hotel" },
    // M-row
    { id: "k31", char: "マ", romaji: "ma", meaning: "", word: "マスク (masuku)", wordMeaning: "Mask" },
    { id: "k32", char: "ミ", romaji: "mi", meaning: "", word: "ミルク (miruku)", wordMeaning: "Milk" },
    { id: "k33", char: "ム", romaji: "mu", meaning: "", word: "ムービー (muubii)", wordMeaning: "Movie" },
    { id: "k34", char: "メ", romaji: "me", meaning: "", word: "メニュー (menyuu)", wordMeaning: "Menu" },
    { id: "k35", char: "モ", romaji: "mo", meaning: "", word: "モデル (moderu)", wordMeaning: "Model" },
    // Y-row
    { id: "k36", char: "ヤ", romaji: "ya", meaning: "", word: "ヤング (yangu)", wordMeaning: "Young" },
    { id: "k37", char: "ユ", romaji: "yu", meaning: "", word: "ユニフォーム (yunifoomu)", wordMeaning: "Uniform" },
    { id: "k38", char: "ヨ", romaji: "yo", meaning: "", word: "ヨーグルト (yooguruto)", wordMeaning: "Yogurt" },
    // R-row
    { id: "k39", char: "ラ", romaji: "ra", meaning: "", word: "ラジオ (rajio)", wordMeaning: "Radio" },
    { id: "k40", char: "リ", romaji: "ri", meaning: "", word: "リモコン (rimokon)", wordMeaning: "Remote control" },
    { id: "k41", char: "ル", romaji: "ru", meaning: "", word: "ルール (ruuru)", wordMeaning: "Rule" },
    { id: "k42", char: "レ", romaji: "re", meaning: "", word: "レモン (remon)", wordMeaning: "Lemon" },
    { id: "k43", char: "ロ", romaji: "ro", meaning: "", word: "ロボット (robotto)", wordMeaning: "Robot" },
    // W-row & N
    { id: "k44", char: "ワ", romaji: "wa", meaning: "", word: "ワイン (wain)", wordMeaning: "Wine" },
    { id: "k45", char: "ヲ", romaji: "wo / o", meaning: "", word: "ヲ (particle)", wordMeaning: "Object marker (rare in katakana)" },
    { id: "k46", char: "ン", romaji: "n", meaning: "", word: "ペン (pen)", wordMeaning: "Pen" }
  ],

  kanji: [
    { id: "kj1", char: "水", romaji: "mizu", meaning: "Water", word: "水 (mizu)", wordMeaning: "Water" },
    { id: "kj2", char: "火", romaji: "hi", meaning: "Fire", word: "火曜日 (kayoubi)", wordMeaning: "Tuesday" },
    { id: "kj3", char: "木", romaji: "ki", meaning: "Tree / Wood", word: "木曜日 (mokuyoubi)", wordMeaning: "Thursday" },
    { id: "kj4", char: "山", romaji: "yama", meaning: "Mountain", word: "富士山 (fujisan)", wordMeaning: "Mt. Fuji" },
    { id: "kj5", char: "川", romaji: "kawa", meaning: "River", word: "川 (kawa)", wordMeaning: "River" },
    { id: "kj6", char: "日", romaji: "hi / nichi", meaning: "Sun / Day", word: "日本 (nihon)", wordMeaning: "Japan" },
    { id: "kj7", char: "猫", romaji: "neko", meaning: "Cat", word: "黒猫 (kuroneko)", wordMeaning: "Black cat" }
  ]
};

// 2. App State
let currentDeckName = "hiragana";
let currentDeck = [...flashcardData.hiragana];
let currentIndex = 0;
let isQuizMode = false;
let masteredIds = JSON.parse(localStorage.getItem("masteredJapaneseCards")) || [];

// 3. DOM Elements
const flashcard = document.getElementById("flashcard");
const cardChar = document.getElementById("card-char");
const cardHint = document.getElementById("card-hint");
const cardRomaji = document.getElementById("card-romaji");
const cardMeaning = document.getElementById("card-meaning");
const cardWord = document.getElementById("card-word");
const cardWordMeaning = document.getElementById("card-word-meaning");

const cardCounter = document.getElementById("card-counter");
const masteredCounter = document.getElementById("mastered-counter");
const progressFill = document.getElementById("progress-fill");

const quizControls = document.getElementById("quiz-controls");
const quizForm = document.getElementById("quiz-form");
const quizInput = document.getElementById("quiz-input");
const quizFeedback = document.getElementById("quiz-feedback");
const masterBtn = document.getElementById("master-btn");

// 4. Render Card Function
function renderCard() {
  const card = currentDeck[currentIndex];
  
  // Reset card flip and glow states
  flashcard.classList.remove("is-flipped", "correct-glow", "wrong-glow");
  quizFeedback.textContent = "";
  quizInput.value = "";

  // Populate Front
  cardChar.textContent = card.char;
  cardHint.textContent = isQuizMode 
    ? "Type your answer below to flip!" 
    : "Click card or press Space to flip";

  // Populate Back (with slight delay so user doesn't see answer while flipping back)
  setTimeout(() => {
    cardRomaji.textContent = card.romaji;
    cardMeaning.textContent = card.meaning ? `Meaning: ${card.meaning}` : "";
    cardWord.textContent = card.word;
    cardWordMeaning.textContent = card.wordMeaning;
  }, 150);

  // Update Progress UI
  cardCounter.textContent = `Card ${currentIndex + 1} of ${currentDeck.length}`;
  const progressPercent = ((currentIndex + 1) / currentDeck.length) * 100;
  progressFill.style.width = `${progressPercent}%`;

  // Update Mastered State
  const isMastered = masteredIds.includes(card.id);
  masterBtn.classList.toggle("is-mastered", isMastered);
  masterBtn.textContent = isMastered ? "⭐ Mastered!" : "☆ Mark Mastered";
  
  const deckMasteredCount = currentDeck.filter(c => masteredIds.includes(c.id)).length;
  masteredCounter.textContent = `⭐ Mastered: ${deckMasteredCount} / ${currentDeck.length}`;

  if (isQuizMode) {
    quizInput.focus();
  }
}

// 5. Card Flipping Logic
flashcard.addEventListener("click", () => {
  flashcard.classList.toggle("is-flipped");
});

// 6. Typing Quiz Logic
quizForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const userAnswer = quizInput.value.trim().toLowerCase();
  if (!userAnswer) return;

  const card = currentDeck[currentIndex];
  const validRomaji = card.romaji.toLowerCase().split("/").map(s => s.trim());
  const validMeaning = card.meaning ? card.meaning.toLowerCase().split("/").map(s => s.trim()) : [];
  
  const isCorrect = validRomaji.includes(userAnswer) || validMeaning.includes(userAnswer);

  flashcard.classList.add("is-flipped");

  if (isCorrect) {
    flashcard.classList.remove("wrong-glow");
    flashcard.classList.add("correct-glow");
    quizFeedback.textContent = "✅ Correct! Click Next to continue.";
    quizFeedback.style.color = "var(--success)";
  } else {
    flashcard.classList.remove("correct-glow");
    flashcard.classList.add("wrong-glow");
    quizFeedback.textContent = `❌ Not quite! Answer: ${card.romaji}${card.meaning ? ' (' + card.meaning + ')' : ''}`;
    quizFeedback.style.color = "var(--error)";
  }
});

// 7. Navigation & Controls
document.getElementById("next-btn").addEventListener("click", () => {
  currentIndex = (currentIndex + 1) % currentDeck.length;
  renderCard();
});

document.getElementById("prev-btn").addEventListener("click", () => {
  currentIndex = (currentIndex - 1 + currentDeck.length) % currentDeck.length;
  renderCard();
});

document.getElementById("shuffle-btn").addEventListener("click", () => {
  currentDeck.sort(() => Math.random() - 0.5);
  currentIndex = 0;
  renderCard();
});

masterBtn.addEventListener("click", () => {
  const cardId = currentDeck[currentIndex].id;
  if (masteredIds.includes(cardId)) {
    masteredIds = masteredIds.filter(id => id !== cardId);
  } else {
    masteredIds.push(cardId);
  }
  localStorage.setItem("masteredJapaneseCards", JSON.stringify(masteredIds));
  renderCard();
});

// 8. Deck Switching
document.querySelectorAll(".tab-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".tab-btn").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    
    currentDeckName = btn.dataset.deck;
    currentDeck = [...flashcardData[currentDeckName]];
    currentIndex = 0;
    renderCard();
  });
});

// 9. Mode Switching (Flip vs Quiz)
const modeFlipBtn = document.getElementById("mode-flip");
const modeQuizBtn = document.getElementById("mode-quiz");

modeFlipBtn.addEventListener("click", () => {
  isQuizMode = false;
  modeFlipBtn.classList.add("active");
  modeQuizBtn.classList.remove("active");
  quizControls.classList.add("hidden");
  renderCard();
});

modeQuizBtn.addEventListener("click", () => {
  isQuizMode = true;
  modeQuizBtn.classList.add("active");
  modeFlipBtn.classList.remove("active");
  quizControls.classList.remove("hidden");
  renderCard();
});

// 10. Keyboard Shortcuts (Space to flip, Left/Right arrows to navigate)
document.addEventListener("keydown", (e) => {
  if (document.activeElement === quizInput) return; // Don't trigger shortcuts while typing
  if (e.code === "Space") {
    e.preventDefault();
    flashcard.classList.toggle("is-flipped");
  } else if (e.code === "ArrowRight") {
    document.getElementById("next-btn").click();
  } else if (e.code === "ArrowLeft") {
    document.getElementById("prev-btn").click();
  }
});

// 11. Dark Mode Toggle
const themeToggleBtn = document.getElementById("theme-toggle");
const savedTheme = localStorage.getItem("flashcardTheme") || "light";

if (savedTheme === "dark") {
  document.documentElement.setAttribute("data-theme", "dark");
  themeToggleBtn.textContent = "☀️";
}

themeToggleBtn.addEventListener("click", () => {
  const isDark = document.documentElement.getAttribute("data-theme") === "dark";
  if (isDark) {
    document.documentElement.removeAttribute("data-theme");
    themeToggleBtn.textContent = "🌙";
    localStorage.setItem("flashcardTheme", "light");
  } else {
    document.documentElement.setAttribute("data-theme", "dark");
    themeToggleBtn.textContent = "☀️";
    localStorage.setItem("flashcardTheme", "dark");
  }
});

// Initialize first card
renderCard();