"use strict";
var Category;
(function (Category) {
    Category["PROGRAMMING"] = "Programming & Tech";
    Category["SCIENCE"] = "Science & Nature";
    Category["ZODIAC"] = "Zodiac & Astrology";
    Category["GEOGRAPHY"] = "Geography & Places";
    Category["HISTORY"] = "History & Culture";
})(Category || (Category = {}));
// မေးခွန်း (၄၅) ခု Pool (ID 39 အမှားပြင်ဆင်ပြီးသားဖြစ်ပါသည်)
const cardDeck = [
    // --- PROGRAMMING & TECH ---
    { id: 1, question: "What does TS stand for?", answer: "TypeScript", category: Category.PROGRAMMING },
    { id: 2, question: "Which language runs natively in browsers?", answer: "JavaScript", category: Category.PROGRAMMING },
    { id: 3, question: "What does HTML stand for?", answer: "HyperText Markup Language", category: Category.PROGRAMMING },
    { id: 4, question: "What is the main styling language for the web?", answer: "CSS", category: Category.PROGRAMMING },
    { id: 5, question: "Who created the Java programming language?", answer: "James Gosling", category: Category.PROGRAMMING },
    { id: 6, question: "What is the default package manager for Node.js?", answer: "npm", category: Category.PROGRAMMING },
    { id: 7, question: "What SQL command is used to fetch data from a database?", answer: "SELECT", category: Category.PROGRAMMING },
    { id: 8, question: "Which Git command saves your changes locally?", answer: "git commit", category: Category.PROGRAMMING },
    { id: 9, question: "What is the symbol for the 'And' logical operator in Java?", answer: "&&", category: Category.PROGRAMMING },
    // --- SCIENCE & NATURE ---
    { id: 10, question: "What is the powerhouse of the cell?", answer: "Mitochondria", category: Category.SCIENCE },
    { id: 11, question: "What is the chemical symbol for Water?", answer: "H2O", category: Category.SCIENCE },
    { id: 12, question: "Which planet is known as the Red Planet?", answer: "Mars", category: Category.SCIENCE },
    { id: 13, question: "What gas do humans breathe out?", answer: "Carbon Dioxide", category: Category.SCIENCE },
    { id: 14, question: "What is the hardest natural substance on Earth?", answer: "Diamond", category: Category.SCIENCE },
    { id: 15, question: "How many bones are there in an adult human body?", answer: "206", category: Category.SCIENCE },
    { id: 16, question: "What is the nearest star to Earth?", answer: "The Sun", category: Category.SCIENCE },
    { id: 17, question: "Which force keeps our feet on the ground?", answer: "Gravity", category: Category.SCIENCE },
    { id: 18, question: "What is the chemical symbol for Gold?", answer: "Au", category: Category.SCIENCE },
    // --- ZODIAC & ASTROLOGY ---
    { id: 19, question: "How many zodiac signs are there in astrology?", answer: "12 Signs", category: Category.ZODIAC },
    { id: 20, question: "What is the first sign of the zodiac?", answer: "Aries", category: Category.ZODIAC },
    { id: 21, question: "Which animal represents the zodiac sign Taurus?", answer: "The Bull", category: Category.ZODIAC },
    { id: 22, question: "Which zodiac sign is represented by a Crab?", answer: "Cancer", category: Category.ZODIAC },
    { id: 23, question: "What is the ruling planet of the Leo sign?", answer: "The Sun", category: Category.ZODIAC },
    { id: 24, question: "Which element is associated with Scorpio?", answer: "Water", category: Category.ZODIAC },
    { id: 25, question: "What animal represents the Chinese zodiac year 2024?", answer: "Dragon", category: Category.ZODIAC },
    { id: 26, question: "Which zodiac sign spans from August 23 to September 22?", answer: "Virgo", category: Category.ZODIAC },
    { id: 27, question: "What is the symbol for the Libra sign?", answer: "The Scales", category: Category.ZODIAC },
    // --- GEOGRAPHY & PLACES ---
    { id: 28, question: "What is the capital city of Japan?", answer: "Tokyo", category: Category.GEOGRAPHY },
    { id: 29, question: "Which ocean is the largest in the world?", answer: "Pacific Ocean", category: Category.GEOGRAPHY },
    { id: 30, question: "What is the longest river in the world?", answer: "Nile River", category: Category.GEOGRAPHY },
    { id: 31, question: "Which country has the largest population in the world?", answer: "India", category: Category.GEOGRAPHY },
    { id: 32, question: "What is the smallest country in the world?", answer: "Vatican City", category: Category.GEOGRAPHY },
    { id: 33, question: "On which continent is the Sahara Desert located?", answer: "Africa", category: Category.GEOGRAPHY },
    { id: 34, question: "What is the capital city of France?", answer: "Paris", category: Category.GEOGRAPHY },
    { id: 35, question: "Which country is shaped like a boot?", answer: "Italy", category: Category.GEOGRAPHY },
    { id: 36, question: "What is the highest mountain peak on Earth?", answer: "Mount Everest", category: Category.GEOGRAPHY },
    // --- HISTORY & CULTURE ---
    { id: 37, question: "Who painted the Mona Lisa?", answer: "Leonardo da Vinci", category: Category.HISTORY },
    { id: 38, question: "In which country are the ancient pyramids of Giza located?", answer: "Egypt", category: Category.HISTORY },
    { id: 39, question: "Who was the first President of the United States?", answer: "George Washington", category: Category.HISTORY },
    { id: 40, question: "Which ancient civilization built the Colosseum?", answer: "The Romans", category: Category.HISTORY },
    { id: 41, question: "In which year did World War II end?", answer: "1945", category: Category.HISTORY },
    { id: 42, question: "Who is known as the playwright of 'Romeo and Juliet'?", answer: "William Shakespeare", category: Category.HISTORY },
    { id: 43, question: "Which country gifted the Statue of Liberty to the USA?", answer: "France", category: Category.HISTORY },
    { id: 44, question: "Who was the first man to step on the moon?", answer: "Neil Armstrong", category: Category.HISTORY },
    { id: 45, question: "Which empire was ruled by Genghis Khan?", answer: "Mongol Empire", category: Category.HISTORY }
];
// 🚀 Game Configurations
const QUESTIONS_PER_GAME = 5;
const TIME_LIMIT = 15; // မေးခွန်းတစ်ခုစီအတွက် အချိန် (၁၅ စက္ကန့်)
let currentFilteredPool = []; // ရွေးချယ်ထားသော ဘာသာရပ်တစ်ခုတည်းမှ မေးခွန်းများစုစည်းမှု
let activeDeck = [];
let currentCardIndex = -1;
let score = 0;
// Timer Variables
let timerInterval = null;
let timeLeft = TIME_LIMIT;
// DOM Elements
const flashcardWidget = document.getElementById("flashcard");
const questionFace = document.getElementById("card-question");
const answerFace = document.getElementById("card-answer");
const categoryBadge = document.getElementById("category-badge");
const actionButtons = document.getElementById("action-buttons");
const nextButton = document.getElementById("btn-next");
const scoreElement = document.getElementById("score");
const correctButton = document.getElementById("btn-correct");
const wrongButton = document.getElementById("btn-wrong");
const categorySelect = document.getElementById("category-select");
const setupSection = document.getElementById("setup-section");
const timerContainer = document.getElementById("timer-container");
const timerBar = document.getElementById("timer-bar");
function shuffleDeck(deck) {
    for (let i = deck.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [deck[i], deck[j]] = [deck[j], deck[i]];
    }
}
// ⏱️ Timer အလုပ်လုပ်စေမည့် Function
function startTimer() {
    stopTimer(); // Timer အဟောင်းရှိရင် အရင်ရှင်းပစ်မည်
    timeLeft = TIME_LIMIT;
    timerBar.style.width = "100%";
    timerBar.style.background = "linear-gradient(90deg, #38bdf8, #6366f1)";
    timerInterval = window.setInterval(() => {
        timeLeft--;
        const percentage = (timeLeft / TIME_LIMIT) * 100;
        timerBar.style.width = `${percentage}%`;
        // အချိန်နည်းလာရင် အရောင်ကို အနီရောင်ပြောင်းမည်
        if (timeLeft <= 5) {
            timerBar.style.background = "var(--danger)";
        }
        // အချိန်ပြည့်သွားလျှင် (Time Out!)
        if (timeLeft <= 0) {
            stopTimer();
            handleTimeOut();
        }
    }, 1000);
}
function stopTimer() {
    if (timerInterval !== null) {
        clearInterval(timerInterval);
        timerInterval = null;
    }
}
// အချိန်ပြည့်သွားလျှင် အလိုအလျောက် အဖြေလှန်ပြီး အမှားပေးမည့်စနစ်
function handleTimeOut() {
    flashcardWidget.classList.add("flipped");
    actionButtons.style.visibility = "visible";
    // ကတ်ပြားလှည့်သွားချိန်မှာ အမှန်ခလုတ်ကို နှိပ်ခွင့်မပေးတော့ဘဲ ပိတ်ထားလိုက်ခြင်း
    correctButton.style.display = "none";
    wrongButton.innerText = "Time Out! Next ✕";
}
function showNextCard() {
    stopTimer();
    correctButton.style.display = "block"; // ခလုတ်ကို ပုံမှန်အတိုင်း ပြန်ဖွင့်ပေးခြင်း
    wrongButton.innerText = "Forgot ✕";
    flashcardWidget.classList.remove("flipped");
    currentCardIndex++;
    // ဂိမ်းပြီးဆုံးသွားလျှင်
    if (currentCardIndex >= activeDeck.length) {
        setTimeout(() => {
            timerContainer.style.visibility = "hidden";
            setupSection.style.display = "block"; // Category selector ပြန်ပြမည်
            categoryBadge.innerText = "Finished";
            actionButtons.style.visibility = "hidden";
            nextButton.style.display = "block";
            let rating = "";
            if (score === 5)
                rating = "🏆 Perfect! You are brilliant!";
            else if (score >= 3)
                rating = "🌟 Well done! Great job!";
            else
                rating = "👍 Good try! Practice makes perfect!";
            questionFace.innerText = `🎉 Game Over!\nScore: ${score} / 5\n\n${rating}`;
            if (currentFilteredPool.length < QUESTIONS_PER_GAME) {
                nextButton.innerText = "No more questions in this Category! Reset 🔄";
                currentCardIndex = -1;
                currentFilteredPool = []; // Pool ကို ရှင်းပစ်မည်
            }
            else {
                nextButton.innerText = `Play Next 5 Questions 🚀`;
                currentCardIndex = -1;
            }
        }, 150);
        return;
    }
    const currentCard = activeDeck[currentCardIndex];
    setTimeout(() => {
        timerContainer.style.visibility = "visible";
        questionFace.innerText = `${currentCardIndex + 1}. ${currentCard.question}`;
        answerFace.innerText = currentCard.answer;
        categoryBadge.innerText = currentCard.category;
        startTimer(); // မေးခွန်းအသစ် စာသားပေါ်လာမှ Timer စမည်
    }, 150);
    actionButtons.style.visibility = "hidden";
    nextButton.style.display = "none";
}
flashcardWidget.addEventListener("click", () => {
    if (currentCardIndex === -1 || timeLeft <= 0)
        return;
    flashcardWidget.classList.toggle("flipped");
    if (flashcardWidget.classList.contains("flipped")) {
        stopTimer(); // အဖြေလှန်ကြည့်လိုက်ရင် အချိန်ကို ခေတ္တရပ်ပေးထားမည်
        actionButtons.style.visibility = "visible";
    }
    else {
        startTimer(); // ပြန်လှန်ရင် အချိန်ပြန်ပြေးမည်
        actionButtons.style.visibility = "hidden";
    }
});
correctButton.addEventListener("click", (e) => {
    e.stopPropagation();
    score++;
    updateScoreBoard();
    showNextCard();
});
wrongButton.addEventListener("click", (e) => {
    e.stopPropagation();
    showNextCard();
});
nextButton.addEventListener("click", () => {
    if (currentCardIndex === -1) {
        score = 0;
        updateScoreBoard();
        setupSection.style.display = "none"; // ကစားနေတုန်း နှိပ်လို့မရအောင် selector ဖျောက်ထားခြင်း
        // 🚀 Category Filter လုပ်ဆောင်ချက်
        const selectedCategory = categorySelect.value;
        if (currentFilteredPool.length === 0) {
            if (selectedCategory === "ALL") {
                currentFilteredPool = [...cardDeck];
            }
            else {
                currentFilteredPool = cardDeck.filter(card => card.category === selectedCategory);
            }
            shuffleDeck(currentFilteredPool);
        }
        // ကစားစရာ မေးခွန်းမလောက်တော့လျှင် အစကပြန်စမည်
        if (currentFilteredPool.length < QUESTIONS_PER_GAME) {
            alert("Refreshing this category deck...");
            currentFilteredPool = [];
            window.location.reload();
            return;
        }
        activeDeck = currentFilteredPool.splice(0, QUESTIONS_PER_GAME);
    }
    showNextCard();
});
function updateScoreBoard() {
    scoreElement.innerText = `Score: ${score} / ${QUESTIONS_PER_GAME}`;
}
