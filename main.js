// --------------------
// SOUND ELEMENTS
// --------------------
const correctSound = document.getElementById("correct-sound");
const wrongSound = document.getElementById("wrong-sound");

// --------------------
// ALL QUESTIONS
// --------------------
const questions = [
    {
        text: "Your school account will be deleted unless you log in using this link.",
        hint: "Official school messages won't ask you to re-login via random links; verify the sender.",
        choices: [
            { text: "Log in using the link", score: -10, explanation: "This is a phishing attempt." },
            { text: "Report to teacher", score: 10, explanation: "Correct! This protects your account." },
            { text: "Ask a friend about it", score: -5, explanation: "Still risky. The email is fake." }
        ]
    },
    {
        text: "A classmate posts an edited photo of you in a group chat.",
        hint: "Save the image and report the post instead of replying; evidence helps moderators.",
        choices: [
            { text: "Insult them back", score: -10, explanation: "This escalates the bullying." },
            { text: "Save evidence and report", score: 10, explanation: "Correct! This is the safest action." },
            { text: "Leave the group silently", score: -5, explanation: "Not helpful." }
        ]
    },
    {
        text: "A stranger asks for your Instagram.",
        hint: "Don't share accounts with unknown people; it's safer to refuse and block if needed.",
        choices: [
            { text: "Share your Instagram", score: -10, explanation: "Never share personal info with strangers." },
            { text: "Say no and block", score: 10, explanation: "Correct! This keeps you safe." },
            { text: "Ask why they want it", score: -5, explanation: "Still risky." }
        ]
    },
    {
        text: "A stranger sends you a file named 'funnyvideo.exe'.",
        hint: "Files with .exe from someone you don't trust are likely malicious; do not open them.",
        choices: [
            { text: "Open the file", score: -10, explanation: "This could be malware." },
            { text: "Ask what it is", score: -5, explanation: "Still risky." },
            { text: "Don't open and warn them", score: 10, explanation: "Correct! This is safe." }
        ]
    },
    {
        text: "You receive a DM saying you won £500 and must send your phone number.",
        hint: "If it asks for contact details to claim a prize, it's almost always a scam; don't share.",
        choices: [
            { text: "Send your number", score: -10, explanation: "This is a scam." },
            { text: "Block and report the account", score: 10, explanation: "Correct! This protects your privacy." },
            { text: "Ask for proof", score: -5, explanation: "Scammers can fake proof." }
        ]
    },
    {
        text: "Someone creates a fake account pretending to be your teacher.",
        hint: "Verify via official school channels and report impersonation instead of engaging.",
        choices: [
            { text: "Reply to them", score: -10, explanation: "Never trust unknown accounts." },
            { text: "Report the fake account", score: 10, explanation: "Correct! This stops impersonation." },
            { text: "Ask if they are real", score: -5, explanation: "They can lie." }
        ]
    },
    {
        text: "A random person keeps messaging you rude comments.",
        hint: "Don't reply to provocation — block and report so moderators can act.",
        choices: [
            { text: "Reply with rude comments", score: -10, explanation: "This makes the situation worse." },
            { text: "Block and report them", score: 10, explanation: "Correct! This is the right action." },
            { text: "Ignore the messages", score: -5, explanation: "Not harmful, but not effective." }
        ]
    },
    {
        text: "A website asks you to enter your password to see who viewed your profile.",
        hint: "Legitimate sites never ask for your password like this; close the page and report it.",
        choices: [
            { text: "Enter your password", score: -10, explanation: "This is a password stealing scam." },
            { text: "Close the website", score: 10, explanation: "Correct! This keeps your account safe." },
            { text: "Try it on another device", score: -5, explanation: "Still unsafe." }
        ]
    },
    {
        text: "You get a message saying your phone is hacked and you must fill this form.",
        hint: "Official support won't ask to fill random forms — ignore and report the message.",
        choices: [
            { text: "Fill the form", score: -10, explanation: "This is a fake tech support scam." },
            { text: "Ignore and report", score: 10, explanation: "Correct! This protects you." },
            { text: "Ask who they are", score: -5, explanation: "Still risky." }
        ]
    },
    {
        text: "Someone online asks where you live.",
        hint: "Never share your address. If asked, refuse and consider blocking the person.",
        choices: [
            { text: "Tell them your address", score: -10, explanation: "Never share personal info." },
            { text: "Refuse and block", score: 10, explanation: "Correct! This protects your privacy." },
            { text: "Tell them your city only", score: -5, explanation: "Still risky." }
        ]
    },
    {
        text: "You see someone being bullied in a group chat.",
        hint: "Supporting the victim and reporting the bullying helps stop harm; don't join in.",
        choices: [
            { text: "Join in the bullying", score: -10, explanation: "This harms others." },
            { text: "Report the bullying and support the victim", score: 10, explanation: "Correct! This is the right action." },
            { text: "Ignore it", score: -5, explanation: "Not harmful, but not helpful." }
        ]
    },
    {
        text: "You get an email saying your exam results are ready, but the link looks strange.",
        hint: "If a link looks suspicious, check the official website instead of clicking through.",
        choices: [
            { text: "Click the link", score: -10, explanation: "This could be a phishing link." },
            { text: "Check the official school website instead", score: 10, explanation: "Correct! Always verify." },
            { text: "Forward the email to friends", score: -5, explanation: "Spreads risk." }
        ]
    },
    {
        text: "A gaming friend offers you free in-game items if you log in through their link.",
        hint: "Third-party login links can steal accounts; don't use them even from friends.",
        choices: [
            { text: "Log in through the link", score: -10, explanation: "This steals your account." },
            { text: "Say no and block them", score: 10, explanation: "Correct! This keeps your account safe." },
            { text: "Ask if the link is safe", score: -5, explanation: "Scammers always say yes." }
        ]
    }
];

// --------------------
// QUIZ VARIABLES
// --------------------
let index = 0;
let score = 0;
let timer;
let timeLeft = 10;
let isPaused = false;

// --------------------
// DOM ELEMENTS
// --------------------
const welcomeScreen = document.getElementById("welcome-screen");
const quizScreen = document.getElementById("quiz-screen");
const missionBriefing = document.getElementById("mission-briefing");

// Login panel elements
const loginPanel = document.getElementById("login-panel");
const googleBtn = document.getElementById("google-btn");
const guestBtn = document.getElementById("guest-btn");

const startBtn = document.getElementById("start-btn");
const nextBtn = document.getElementById("next-btn");
const playAgainBtn = document.getElementById("play-again-btn");
const exitBtn = document.getElementById("exit-btn");
const skipBtn = document.getElementById("skip-btn");
const hintBtn = document.getElementById("hint-btn");

const pauseBtn = document.getElementById("pause-btn");

// Mission briefing elements
const startQuizBtn = document.getElementById("start-quiz-btn");
const backToWelcomeBtn = document.getElementById("back-to-welcome-btn");
const briefingProgressFill = document.getElementById("briefing-progress-fill");
const briefingProgressCount = document.getElementById("briefing-progress-count");
const briefingProgressPercent = document.getElementById("briefing-progress-percent");
const briefingCurrentScore = document.getElementById("briefing-current-score");
const briefingBestStreak = document.getElementById("briefing-best-streak");
const totalQuestionsDisplay = document.getElementById("total-questions");

let selectedMode = "standard";
const SKIP_PENALTY = -10;

let currentStreak = 0;
let bestStreak = 0;
let correctCount = 0;
let answeredCount = 0;
let questionStartTime = 0;
let hintUsed = false;

const qNum = document.getElementById("question-number");
const qText = document.getElementById("question-text");
const qChoices = document.getElementById("choices");
const qTimer = document.getElementById("timer");
const qScore = document.getElementById("score");
const streakDisplay = document.getElementById("streak");
const lifelineStatus = document.getElementById("lifeline-status");

const feedback = document.getElementById("feedback");
const fbText = document.getElementById("feedback-text");
const fbExplain = document.getElementById("feedback-explanation");

const summaryPanel = document.getElementById("summary-panel");
const summaryText = document.getElementById("summary-text");
const summaryScore = document.getElementById("summary-score");
const summaryAccuracy = document.getElementById("summary-accuracy");
const summaryCorrect = document.getElementById("summary-correct");
const summaryStreak = document.getElementById("summary-streak");

const highScoreValue = document.getElementById("high-score-value");
const topStreakValue = document.getElementById("top-streak-value");

let currentUserEmail = null;
let currentUserDisplayName = null;
const achievementBtn = document.getElementById("achievement-btn");
const achievementPanel = document.getElementById("achievement-panel");
const achievementBadge = document.getElementById("achievement-badge");
const achievementDesc = document.getElementById("achievement-description");
let lastAchievement = null;

// Helpers for persistence
function progressKey(email) {
    return `cyberquiz_progress_${email}`;
}

function achievementKey(email) {
    return `cyberquiz_achievement_${email}`;
}

function saveProgress() {
    if (!currentUserEmail) return;
    const payload = {
        index,
        score,
        updated: Date.now()
    };
    try {
        localStorage.setItem(progressKey(currentUserEmail), JSON.stringify(payload));
        updateUserProgressUI();
    } catch (e) {
        console.warn('Failed to save progress', e);
    }
}

function loadProgress(email) {
    if (!email) return null;
    try {
        const raw = localStorage.getItem(progressKey(email));
        return raw ? JSON.parse(raw) : null;
    } catch (e) {
        return null;
    }
}

function clearProgress(email) {
    if (!email) return;
    localStorage.removeItem(progressKey(email));
    updateUserProgressUI();
}

function saveAchievement(email, badgeData) {
    if (!email || !badgeData) return;
    try {
        localStorage.setItem(achievementKey(email), JSON.stringify(badgeData));
    } catch (e) {
        console.warn('Failed to save achievement', e);
    }
}

function loadAchievement(email) {
    if (!email) return null;
    try {
        const raw = localStorage.getItem(achievementKey(email));
        return raw ? JSON.parse(raw) : null;
    } catch (e) {
        return null;
    }
}

function getCurrentPlayerLabel() {
    return currentUserEmail === 'guest' ? 'Guest' : currentUserEmail;
}

function highScoreKey(email) {
    return `cyberquiz_highscore_${email}`;
}

function loadHighScore(email) {
    if (!email) return 0;
    try {
        const raw = localStorage.getItem(highScoreKey(email));
        return raw ? Number(raw) : 0;
    } catch (e) {
        return 0;
    }
}

function saveHighScore(email, value) {
    if (!email) return;
    try {
        const current = loadHighScore(email);
        if (value > current) {
            localStorage.setItem(highScoreKey(email), String(value));
            return true;
        }
    } catch (e) {
        console.warn('Failed to save high score', e);
    }
    return false;
}

function updateUserProgressUI() {
    if (!currentUserEmail) {
        if (achievementPanel) achievementPanel.classList.add('hidden');
        if (achievementBtn) achievementBtn.classList.add('hidden');
        document.getElementById('welcome-score')?.classList.add('hidden');
        return;
    }

    const highScore = loadHighScore(currentUserEmail);
    highScoreValue.textContent = highScore;
    topStreakValue.textContent = bestStreak;
    document.getElementById('welcome-score')?.classList.remove('hidden');

    // Do not show achievement information on the welcome screen.
    if (achievementPanel) achievementPanel.classList.add('hidden');
    if (achievementBtn) achievementBtn.classList.add('hidden');
}

function updateMissionBriefingUI() {
    // Set total questions
    totalQuestionsDisplay.textContent = questions.length;

    // Load saved progress if available
    const saved = loadProgress(currentUserEmail);
    if (saved && typeof saved.index === 'number') {
        const progressCount = saved.index;
        const progressPercent = Math.round((progressCount / questions.length) * 100);
        briefingProgressCount.textContent = progressCount;
        briefingProgressFill.style.width = progressPercent + '%';
        briefingProgressPercent.textContent = progressPercent + '%';
        briefingCurrentScore.textContent = saved.score || 0;
    } else {
        briefingProgressCount.textContent = 0;
        briefingProgressFill.style.width = '0%';
        briefingProgressPercent.textContent = '0%';
        briefingCurrentScore.textContent = 0;
    }

    // Show best streak
    const highScore = loadHighScore(currentUserEmail);
    briefingBestStreak.textContent = highScore;
}

function computeAchievement(scoreValue) {
    const maxScore = questions.length * 10;
    const scorePercentage = Math.max(0, Math.min(100, Math.round(((scoreValue + maxScore) / (2 * maxScore)) * 100)));
    if (scorePercentage >= 85) {
        return { label: 'Cyber Guardian', description: 'You navigated every scenario with excellent cyber safety skills.' };
    }
    if (scorePercentage >= 65) {
        return { label: 'Security Ace', description: 'You made smart choices and stayed protected most of the time.' };
    }
    if (scorePercentage >= 40) {
        return { label: 'Alert Responder', description: 'You spotted many risks and learned from the rest.' };
    }
    if (scorePercentage >= 20) {
        return { label: 'Safety Starter', description: 'Good effort! Keep practicing to master online safety.' };
    }
    return { label: 'Rookie Beginner', description: 'You are just getting started — keep practicing to boost your online safety skills.' };
}

function updateAchievementUI(badgeData) {
    achievementBadge.textContent = badgeData.label;
    achievementDesc.textContent = badgeData.description;
    if (achievementPanel) achievementPanel.classList.remove('hidden');
}

function getDefaultAchievement() {
    return {
        label: 'New Recruit',
        description: 'Welcome to your first mission. Complete the quiz to unlock your first achievement.'
    };
}

function updateLiveStatsUI() {
    streakDisplay.textContent = `Streak: ${currentStreak}`;
    const lifelines = [];
    if (!hintUsed) lifelines.push('Hint ready');
    if (lifelines.length === 0) lifelineStatus.textContent = 'No lifelines left';
    else lifelineStatus.textContent = lifelines.join(' · ');
}

function resetLifelines() {
    hintUsed = false;
    if (hintBtn) hintBtn.disabled = false;
}

function shuffleArray(array) {
    const result = array.slice();
    for (let i = result.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [result[i], result[j]] = [result[j], result[i]];
    }
    return result;
}

function activateHint() {
    if (hintUsed) return;

    const current = questions[index];
    // Prefer explicit per-question hint if provided, otherwise fallback to auto-hint
    if (current.hint) {
        fbText.textContent = 'Hint';
        fbExplain.textContent = current.hint;
    } else {
        const correct = current.choices.find(c => c.score > 0);
        const correctText = correct ? correct.text : '';
        const firstChar = correctText.charAt(0) || '';
        const words = correctText.split(' ').filter(Boolean).length;
        const letters = correctText.replace(/\s+/g, '').length;
        const auto = `Starts with "${firstChar}" · ${words} word${words>1? 's':''} · ${letters} letters`;
        fbText.textContent = 'Hint';
        fbExplain.textContent = auto;
    }
    feedback.classList.remove('hidden');

    hintUsed = true;
    if (hintBtn) hintBtn.disabled = true;
    updateLiveStatsUI();
}

function showSummary() {
    const accuracy = answeredCount ? Math.round((correctCount / answeredCount) * 100) : 0;
    summaryScore.textContent = score;
    summaryAccuracy.textContent = `${accuracy}%`;
    summaryCorrect.textContent = correctCount;
    summaryStreak.textContent = bestStreak;
    const total = questions.length;
    summaryText.textContent = `You finished ${correctCount} correct answers out of ${total} questions. ${accuracy >= 70 ? 'Excellent job! ' : ''}${accuracy < 40 ? ' Keep practicing for better safety awareness.' : ''}`;
    summaryPanel.classList.remove('hidden');
}



// --- Login handlers ---
googleBtn.onclick = () => {
    // Ask the user for a display name (no external OAuth)
    const name = prompt("Enter your name to sign in:");

    // If user cancels or enters empty name, do nothing
    if (!name) return;

    // Store a sanitized key for persistence, and the original display name
    const key = name.trim().toLowerCase().replace(/\s+/g, '_');
    currentUserEmail = key || null;
    currentUserDisplayName = name.trim();

    // Show welcome content and a brief description
    loginPanel.classList.add("hidden");
    welcomeScreen.classList.remove("hidden");

    // Personalize header
    const header = welcomeScreen.querySelector("h1");
    const existingStatus = document.getElementById("user-status");
    if (existingStatus) existingStatus.remove();
    const status = document.createElement("div");
    status.id = "user-status";
    status.textContent = `Signed in as ${currentUserDisplayName}`;
    status.style.fontSize = "0.9rem";
    status.style.color = "#aef3e8";
    status.style.marginTop = "6px";
    header.appendChild(status);

    // Update progress UI for this user
    updateUserProgressUI();
};

guestBtn.onclick = () => {
    currentUserEmail = 'guest';

    // Show welcome content and a brief description
    loginPanel.classList.add("hidden");
    welcomeScreen.classList.remove("hidden");

    const header = welcomeScreen.querySelector("h1");
    const existingStatus = document.getElementById("user-status");
    if (existingStatus) existingStatus.remove();
    const status = document.createElement("div");
    status.id = "user-status";
    status.textContent = `Playing as Guest`;
    status.style.fontSize = "0.9rem";
    status.style.color = "#aef3e8";
    status.style.marginTop = "6px";
    header.appendChild(status);

    updateUserProgressUI();
};

// --------------------
// START QUIZ
// --------------------
startBtn.onclick = () => {
    selectedMode = document.querySelector('input[name="mode"]:checked').value;

    // Show mission briefing instead of going directly to quiz
    welcomeScreen.classList.add("hidden");
    missionBriefing.classList.remove("hidden");

    // Update the mission briefing UI
    updateMissionBriefingUI();

    // Scroll to top of briefing
    missionBriefing.scrollIntoView({ behavior: "smooth" });
};

// --------------------
// START MISSION (from briefing)
// --------------------
startQuizBtn.onclick = () => {
    missionBriefing.classList.add("hidden");
    quizScreen.classList.remove("hidden");

    index = 0;
    score = 0;
    currentStreak = 0;
    correctCount = 0;
    answeredCount = 0;
    resetLifelines();

    document.getElementById("progress-fill").style.width = "0%";

    nextBtn.classList.remove("hidden");
    playAgainBtn.classList.add("hidden");
    if (achievementBtn) achievementBtn.classList.add('hidden');
    if (achievementPanel) achievementPanel.classList.add('hidden');

    // Save initial state for signed-in users (start fresh)
    if (currentUserEmail) saveProgress();

    loadQuestion();
};

// --------------------
// BACK TO WELCOME (from briefing)
// --------------------
backToWelcomeBtn.onclick = () => {
    missionBriefing.classList.add("hidden");
    welcomeScreen.classList.remove("hidden");
    if (achievementBtn) achievementBtn.classList.add('hidden');
    if (achievementPanel) achievementPanel.classList.add('hidden');
    welcomeScreen.scrollIntoView({ behavior: "smooth" });
};

// --------------------
// LOAD QUESTION
// --------------------
function loadQuestion() {

    clearInterval(timer);

    feedback.classList.add("hidden");

    qChoices.innerHTML = "";

    timeLeft = selectedMode === "challenge" ? 7 : 10;

    // Update progress bar
    const progress = ((index) / questions.length) * 100;
    document.getElementById("progress-fill").style.width = progress + "%";

    const q = questions[index];
    const shuffledChoices = shuffleArray(q.choices);

    qNum.textContent = `Question ${index + 1} of ${questions.length}`;
    qText.textContent = q.text;
    qScore.textContent = `Score: ${score}`;
    qTimer.textContent = `Time Left: ${timeLeft}s`;
    qTimer.classList.remove("warning", "danger");

    shuffledChoices.forEach(choice => {

        const btn = document.createElement("button");

        btn.className = "choice-btn";
        btn.textContent = choice.text;

        btn.onclick = () => handleChoice(choice, btn);

        qChoices.appendChild(btn);
    });

    questionStartTime = Date.now();
    updateLiveStatsUI();
    summaryPanel.classList.add('hidden');
    startTimer();
}

// --------------------
// TIMER
// --------------------
function startTimer() {

    clearInterval(timer);

    timer = setInterval(() => {

        if (isPaused) return;

        timeLeft--;

        qTimer.textContent = `Time Left: ${timeLeft}s`;

        // Update timer color based on time left
        if (timeLeft <= 3) {
            qTimer.classList.add("danger");
            qTimer.classList.remove("warning");
        } else if (timeLeft <= 5) {
            qTimer.classList.add("warning");
            qTimer.classList.remove("danger");
        } else {
            qTimer.classList.remove("warning", "danger");
        }

        if (timeLeft <= 0) {

            clearInterval(timer);

            showTimeout();
        }

    }, 1000);
}

// --------------------
// HANDLE ANSWER
// --------------------
function handleChoice(choice, btnClicked) {

    clearInterval(timer);

    score += choice.score;
    answeredCount += 1;
    if (choice.score > 0) correctCount += 1;

    if (choice.score > 0) {
        currentStreak += 1;
        bestStreak = Math.max(bestStreak, currentStreak);
    } else {
        currentStreak = 0;
    }

    qScore.textContent = `Score: ${score}`;
    qScore.classList.add("pop-score");
    updateLiveStatsUI();

    // Save progress for signed-in or guest users
    saveProgress();

    const allButtons = qChoices.querySelectorAll(".choice-btn");

    allButtons.forEach(btn => {
        btn.disabled = true;
        btn.classList.add("disabled");
    });

    // Highlight answer
    if (choice.score > 0) {

        btnClicked.classList.add("correct");

        if (correctSound) {
            correctSound.play();
        }

        fbText.textContent = "Correct! 🎉";
        createCelebrationEffect(btnClicked);

    } else {

        btnClicked.classList.add("wrong");
        btnClicked.classList.add("shake");

        if (wrongSound) {
            wrongSound.play();
        }

        if (choice.score === -5) {
            fbText.textContent = "Almost Right!";
        } else {
            fbText.textContent = "Incorrect!";
        }
    }

    fbExplain.textContent = choice.explanation;

    feedback.classList.remove("hidden");

    // Reset score animation class
    setTimeout(() => {
        qScore.classList.remove("pop-score");
    }, 600);

    // Auto-advance to next question after 2 seconds
    setTimeout(() => {
        moveToNextQuestion();
    }, 2000);
}

// --------------------
// TIMEOUT
// --------------------
function showTimeout() {

    clearInterval(timer);

    // Treat timeout like a wrong answer / skip: apply penalty
    score += SKIP_PENALTY;
    answeredCount += 1;
    currentStreak = 0;
    updateLiveStatsUI();

    qScore.textContent = `Score: ${score}`;
    qScore.classList.add("pop-score");

    const allButtons = qChoices.querySelectorAll(".choice-btn");

    allButtons.forEach(btn => {
        btn.disabled = true;
        btn.classList.add("disabled");
    });

    fbText.textContent = "⏱️ Time's Up!";
    fbExplain.textContent = "You ran out of time. Points deducted as for a wrong answer.";

    feedback.classList.remove("hidden");

    if (wrongSound) wrongSound.play();

    // Save progress for signed-in or guest users
    saveProgress();

    // Auto-advance to next question after 2 seconds
    setTimeout(() => {
        setTimeout(() => qScore.classList.remove("pop-score"), 600);
        moveToNextQuestion();
    }, 2000);
}

// --------------------
// CELEBRATION EFFECT
// --------------------
function createCelebrationEffect(element) {
    const rect = element.getBoundingClientRect();
    const x = rect.left + rect.width / 2;
    const y = rect.top + rect.height / 2;

    for (let i = 0; i < 12; i++) {
        const particle = document.createElement("div");
        particle.style.position = "fixed";
        particle.style.left = x + "px";
        particle.style.top = y + "px";
        particle.style.width = "8px";
        particle.style.height = "8px";
        particle.style.backgroundColor = ["#00ff00", "#00ffcc", "#0099ff"][i % 3];
        particle.style.borderRadius = "50%";
        particle.style.pointerEvents = "none";
        particle.style.zIndex = "9999";

        const angle = (i / 12) * Math.PI * 2;
        const velocity = 5 + Math.random() * 3;
        const tx = Math.cos(angle) * velocity * 60;
        const ty = Math.sin(angle) * velocity * 60 - 100;

        particle.style.setProperty("--tx", tx + "px");
        particle.style.setProperty("--ty", ty + "px");
        particle.style.animation = "celebrationParticle 0.8s ease-out forwards";

        document.body.appendChild(particle);

        setTimeout(() => {
            particle.remove();
        }, 800);
    }
}

// --------------------
// MOVE TO NEXT QUESTION
// --------------------
function moveToNextQuestion() {

    index++;

    if (currentUserEmail) {
        if (index >= questions.length) {
            // Completed all questions — clear saved progress for this account
            clearProgress(currentUserEmail);
        } else {
            // Save the new progress position
            saveProgress();
        }
    }

    if (index >= questions.length) {

        showGameOver();

        return;
    }

    loadQuestion();
}

// --------------------
// NEXT QUESTION (Button Click)
// --------------------
nextBtn.onclick = () => {
    moveToNextQuestion();
};

// --------------------
// GAME OVER
// --------------------
function showGameOver() {

    clearInterval(timer);

    qNum.textContent = "";
    qTimer.textContent = "";
    qChoices.innerHTML = "";

    feedback.classList.add("hidden");

    qText.innerHTML = `
        Game Over!<br><br>
        Final Score: ${score}
    `;

    nextBtn.classList.add("hidden");

    playAgainBtn.classList.remove("hidden");

    const achievement = computeAchievement(score);
    lastAchievement = achievement;

    if (currentUserEmail && currentUserEmail !== 'guest') {
        saveAchievement(currentUserEmail, achievement);
        saveHighScore(currentUserEmail, score);
        updateUserProgressUI();
    }

    if (achievementBtn) {
        achievementBtn.textContent = 'View Achievement';
        achievementBtn.classList.remove('hidden');
    }
    showSummary();
}

if (achievementBtn) {
    achievementBtn.onclick = () => {
        if (!lastAchievement || !achievementPanel) return;

        if (achievementPanel.classList.contains('hidden')) {
            updateAchievementUI(lastAchievement);
            achievementBtn.textContent = 'Hide Achievement';
        } else {
            achievementPanel.classList.add('hidden');
            achievementBtn.textContent = 'View Achievement';
        }
    };
}

// --------------------
// PLAY AGAIN
// --------------------
playAgainBtn.onclick = () => {

    index = 0;
    score = 0;
    currentStreak = 0;
    correctCount = 0;
    answeredCount = 0;
    summaryPanel.classList.add('hidden');
    if (achievementBtn) achievementBtn.classList.add('hidden');
    if (achievementPanel) achievementPanel.classList.add('hidden');
    resetLifelines();

    playAgainBtn.classList.add("hidden");

    nextBtn.classList.remove("hidden");

    loadQuestion();
};

// --------------------
// EXIT GAME
// --------------------
exitBtn.onclick = () => {

    clearInterval(timer);

    quizScreen.classList.add("hidden");

    welcomeScreen.classList.remove("hidden");

    // Show progress if signed in
    if (currentUserEmail) updateUserProgressUI();

    // Save current progress when exiting (signed-in users)
    if (currentUserEmail) saveProgress();
};

// --------------------
// PAUSE BUTTON
// --------------------
pauseBtn.onclick = () => {

    isPaused = !isPaused;

    if (isPaused) {
        pauseBtn.textContent = "▶️ Resume";
    } else {
        pauseBtn.textContent = "⏸️ Pause";
    }
};

// --------------------
// SKIP BUTTON
// --------------------
skipBtn.onclick = () => {
    clearInterval(timer);

    score += SKIP_PENALTY;
    answeredCount += 1;
    currentStreak = 0;
    updateLiveStatsUI();
    qScore.textContent = `Score: ${score}`;
    qScore.classList.add("pop-score");

    const allButtons = qChoices.querySelectorAll(".choice-btn");
    allButtons.forEach(btn => {
        btn.disabled = true;
        btn.classList.add("disabled");
    });

    fbText.textContent = "Skipped!";
    fbExplain.textContent = "Skipping deducts points like a wrong answer.";
    feedback.classList.remove("hidden");

    saveProgress();

    setTimeout(() => {
        moveToNextQuestion();
    }, 1500);
};

// --------------------
// LIFELINES
// --------------------
if (hintBtn) {
    hintBtn.onclick = () => {
        activateHint();
    };
}