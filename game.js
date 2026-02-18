// =========================================
// BRAWL STARS TRIVIA - GAME ENGINE
// With Firebase Firestore leaderboards, 30s timer
// =========================================

class BrawlStarsTrivia {
    constructor() {
        // Game state
        this.currentScreen = 'start';
        this.selectedCategory = null;
        this.questions = [];
        this.currentQuestionIndex = 0;
        this.score = 0;
        this.correctCount = 0;
        this.streak = 0;
        this.bestStreak = 0;
        this.timePerQuestion = 30;
        this.timerInterval = null;
        this.timeLeft = this.timePerQuestion;
        this.isAnswered = false;
        this.playerName = localStorage.getItem('brawlTrivia_playerName') || '';
        this.scoreSaved = false;

        // Firestore reference (initialized in index.html)
        this.db = db;

        // DOM elements
        this.screens = {
            start: document.getElementById('start-screen'),
            category: document.getElementById('category-screen'),
            quiz: document.getElementById('quiz-screen'),
            results: document.getElementById('results-screen'),
            leaderboard: document.getElementById('leaderboard-screen')
        };

        this.init();
    }

    init() {
        this.renderParticles();
        this.renderCategories();
        this.bindEvents();
    }

    // =========================================
    // PARTICLES BACKGROUND
    // =========================================
    renderParticles() {
        const container = document.getElementById('particles-container');
        const colors = ['#2dd4ff', '#ffd700', '#a855f7', '#ff6bcb', '#34d399', '#ff8c00'];

        for (let i = 0; i < 30; i++) {
            const particle = document.createElement('div');
            particle.className = 'particle';
            const color = colors[Math.floor(Math.random() * colors.length)];
            const size = Math.random() * 6 + 2;
            particle.style.cssText = `
                width: ${size}px;
                height: ${size}px;
                background: ${color};
                left: ${Math.random() * 100}%;
                animation-duration: ${Math.random() * 15 + 10}s;
                animation-delay: ${Math.random() * 10}s;
            `;
            container.appendChild(particle);
        }
    }

    // =========================================
    // CATEGORIES
    // =========================================
    renderCategories() {
        const grid = document.getElementById('category-grid');
        grid.innerHTML = '';

        CATEGORIES.forEach(cat => {
            const questions = QUESTIONS_BY_CATEGORY[cat.id] || [];
            const count = questions.length;

            const card = document.createElement('div');
            card.className = 'category-card';
            if (cat.id === 'bonus') card.classList.add('bonus-card');
            card.style.setProperty('--cat-color', cat.color);
            card.dataset.category = cat.id;

            const leaderboardBtnHTML = cat.hasLeaderboard
                ? `<button class="lb-peek-btn" data-cat="${cat.id}" title="View Leaderboard">🏅</button>`
                : `<span class="practice-tag">Practice Mode</span>`;

            card.innerHTML = `
                <span class="category-icon">${cat.icon}</span>
                <div class="category-name">${cat.name}</div>
                <div class="category-count">${count} questions</div>
                ${leaderboardBtnHTML}
            `;
            card.addEventListener('click', (e) => {
                if (e.target.classList.contains('lb-peek-btn')) return;
                this.startGame(cat.id);
            });
            grid.appendChild(card);
        });

        // Bind leaderboard peek buttons
        document.querySelectorAll('.lb-peek-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.stopPropagation();
                this.showLeaderboard(e.target.dataset.cat);
            });
        });
    }

    // =========================================
    // EVENT BINDINGS
    // =========================================
    bindEvents() {
        document.getElementById('start-btn').addEventListener('click', () => this.showScreen('category'));
        document.getElementById('back-to-start').addEventListener('click', () => this.showScreen('start'));
        document.getElementById('next-btn').addEventListener('click', () => this.nextQuestion());
        document.getElementById('play-again-btn').addEventListener('click', () => this.startGame(this.selectedCategory));
        document.getElementById('change-category-btn').addEventListener('click', () => this.showScreen('category'));
        document.getElementById('lb-back-btn').addEventListener('click', () => this.showScreen('category'));

        // Quit button during quiz
        document.getElementById('quit-btn').addEventListener('click', () => this.quitQuiz());

        // Save to leaderboard (optional, from results screen)
        document.getElementById('save-lb-btn').addEventListener('click', () => this.saveToLeaderboard());

        // Keyboard shortcuts
        document.addEventListener('keydown', (e) => {
            if (this.currentScreen === 'quiz' && !this.isAnswered) {
                const keyMap = { '1': 0, '2': 1, '3': 2, '4': 3 };
                if (keyMap[e.key] !== undefined) {
                    this.selectAnswer(keyMap[e.key]);
                }
            }
            if (e.key === 'Enter' || e.key === ' ') {
                if (this.currentScreen === 'quiz' && this.isAnswered) {
                    e.preventDefault();
                    this.nextQuestion();
                }
            }
            if (e.key === 'Escape' && this.currentScreen === 'quiz') {
                this.quitQuiz();
            }
        });
    }

    // =========================================
    // SCREEN MANAGEMENT
    // =========================================
    showScreen(screenName) {
        Object.values(this.screens).forEach(s => s.classList.remove('active'));
        this.screens[screenName].classList.add('active');
        this.currentScreen = screenName;
    }

    // =========================================
    // QUIT QUIZ
    // =========================================
    quitQuiz() {
        if (confirm('Are you sure you want to quit? Your progress will be lost.')) {
            this.stopTimer();
            document.getElementById('explanation-popup').classList.remove('visible');
            this.showScreen('category');
        }
    }

    // =========================================
    // GAME START (no name prompt — that's optional at the end)
    // =========================================
    startGame(categoryId) {
        this.selectedCategory = categoryId;
        this.currentQuestionIndex = 0;
        this.score = 0;
        this.correctCount = 0;
        this.streak = 0;
        this.bestStreak = 0;
        this.isAnswered = false;
        this.scoreSaved = false;

        // Get questions for this category
        const pool = [...(QUESTIONS_BY_CATEGORY[categoryId] || [])];
        this.questions = this.shuffleArray(pool);

        // Update UI
        const cat = CATEGORIES.find(c => c.id === categoryId);
        document.getElementById('category-badge').textContent = cat.name;
        document.getElementById('score-value').textContent = '0';
        document.getElementById('streak-display').classList.remove('visible');

        this.showScreen('quiz');
        this.showQuestion();
    }

    // =========================================
    // QUESTION DISPLAY
    // =========================================
    showQuestion() {
        if (this.currentQuestionIndex >= this.questions.length) {
            this.showResults();
            return;
        }

        const q = this.questions[this.currentQuestionIndex];
        this.isAnswered = false;

        // Update counter
        document.getElementById('question-counter').textContent =
            `${this.currentQuestionIndex + 1} / ${this.questions.length}`;

        // Difficulty badge
        const badge = document.getElementById('difficulty-badge');
        badge.textContent = q.difficulty.charAt(0).toUpperCase() + q.difficulty.slice(1);
        badge.className = `difficulty-badge ${q.difficulty}`;

        // Question text
        document.getElementById('question-text').textContent = q.question;

        // Animate card
        const card = document.getElementById('question-card');
        card.style.animation = 'none';
        card.offsetHeight; // force reflow
        card.style.animation = 'slideInQuestion 0.4s ease';

        // Options
        const optionsGrid = document.getElementById('options-grid');
        optionsGrid.innerHTML = '';
        const letters = ['A', 'B', 'C', 'D'];

        q.options.forEach((opt, i) => {
            const btn = document.createElement('button');
            btn.className = 'option-btn';
            btn.innerHTML = `<span class="option-letter">${letters[i]}.</span> ${opt}`;
            btn.addEventListener('click', () => this.selectAnswer(i));
            optionsGrid.appendChild(btn);
        });

        // Hide explanation
        document.getElementById('explanation-popup').classList.remove('visible');

        // Start timer
        this.startTimer();
    }

    // =========================================
    // TIMER (30 seconds)
    // =========================================
    startTimer() {
        this.timeLeft = this.timePerQuestion;
        const timerBar = document.getElementById('timer-bar');
        const timerText = document.getElementById('timer-text');

        timerBar.style.width = '100%';
        timerBar.className = 'timer-bar';
        timerText.className = 'timer-text';
        timerText.textContent = this.timeLeft;

        clearInterval(this.timerInterval);

        this.timerInterval = setInterval(() => {
            this.timeLeft--;
            const pct = (this.timeLeft / this.timePerQuestion) * 100;
            timerBar.style.width = pct + '%';
            timerText.textContent = this.timeLeft;

            // Color warnings
            if (this.timeLeft <= 5) {
                timerBar.className = 'timer-bar danger';
                timerText.className = 'timer-text danger';
            } else if (this.timeLeft <= 10) {
                timerBar.className = 'timer-bar warning';
                timerText.className = 'timer-text warning';
            }

            if (this.timeLeft <= 0) {
                clearInterval(this.timerInterval);
                this.timeout();
            }
        }, 1000);
    }

    stopTimer() {
        clearInterval(this.timerInterval);
    }

    // =========================================
    // ANSWER HANDLING
    // =========================================
    selectAnswer(index) {
        if (this.isAnswered) return;
        this.isAnswered = true;
        this.stopTimer();

        const q = this.questions[this.currentQuestionIndex];
        const options = document.querySelectorAll('.option-btn');
        const isCorrect = index === q.correct;

        // Disable all options
        options.forEach(btn => btn.classList.add('disabled'));

        // Mark correct/wrong
        options[q.correct].classList.add('correct');
        if (!isCorrect) {
            options[index].classList.add('wrong');
        }

        if (isCorrect) {
            this.handleCorrect();
        } else {
            this.handleWrong();
        }

        // Show explanation
        this.showExplanation(isCorrect, q.explanation, false);
    }

    timeout() {
        this.isAnswered = true;
        const q = this.questions[this.currentQuestionIndex];
        const options = document.querySelectorAll('.option-btn');

        options.forEach(btn => btn.classList.add('disabled'));
        options[q.correct].classList.add('correct');

        this.streak = 0;
        document.getElementById('streak-display').classList.remove('visible');

        // Screen shake effect
        document.body.classList.add('screen-shake');
        setTimeout(() => document.body.classList.remove('screen-shake'), 400);

        this.showExplanation(false, q.explanation, true);
    }

    handleCorrect() {
        this.correctCount++;
        this.streak++;
        if (this.streak > this.bestStreak) this.bestStreak = this.streak;

        // Calculate points
        let points = 100;
        let timeBonus = this.timeLeft * 10;
        let multiplier = 1;

        if (this.streak >= 5) multiplier = 3;
        else if (this.streak >= 3) multiplier = 2;

        points = (points + timeBonus) * multiplier;
        this.score += points;

        // Update UI
        const scoreEl = document.getElementById('score-value');
        scoreEl.textContent = this.score;
        scoreEl.classList.add('score-bump');
        setTimeout(() => scoreEl.classList.remove('score-bump'), 400);

        // Streak display
        if (this.streak >= 2) {
            const streakDisplay = document.getElementById('streak-display');
            const streakCount = document.getElementById('streak-count');
            streakDisplay.classList.add('visible');
            streakCount.textContent = this.streak;
        }

        // Multiplier popup
        if (multiplier > 1) {
            this.showMultiplier(`${multiplier}x COMBO! 🔥`);
        }

        // Mini confetti for correct
        this.spawnMiniConfetti();
    }

    handleWrong() {
        this.streak = 0;
        document.getElementById('streak-display').classList.remove('visible');

        // Screen shake
        document.body.classList.add('screen-shake');
        setTimeout(() => document.body.classList.remove('screen-shake'), 400);
    }

    // =========================================
    // EXPLANATION POPUP
    // =========================================
    showExplanation(isCorrect, explanation, isTimeout) {
        const popup = document.getElementById('explanation-popup');
        const header = document.getElementById('explanation-header');
        const text = document.getElementById('explanation-text');

        if (isTimeout) {
            header.textContent = "⏰ Time's Up!";
            header.className = 'explanation-header timeout';
        } else if (isCorrect) {
            const correctPhrases = ['🎉 Nailed It!', '⭐ Perfect!', '💪 You Got It!', '🔥 On Fire!', '✨ Awesome!'];
            header.textContent = correctPhrases[Math.floor(Math.random() * correctPhrases.length)];
            header.className = 'explanation-header correct';
        } else {
            const wrongPhrases = ['❌ Not Quite!', '😅 Oops!', '💀 Wrong One!', '😬 So Close!'];
            header.textContent = wrongPhrases[Math.floor(Math.random() * wrongPhrases.length)];
            header.className = 'explanation-header wrong';
        }

        text.textContent = explanation;
        popup.classList.add('visible');
    }

    // =========================================
    // MULTIPLIER POPUP
    // =========================================
    showMultiplier(text) {
        const popup = document.getElementById('multiplier-popup');
        popup.textContent = text;
        popup.className = 'multiplier-popup visible';

        setTimeout(() => {
            popup.className = 'multiplier-popup';
        }, 1000);
    }

    // =========================================
    // MINI CONFETTI (correct answer)
    // =========================================
    spawnMiniConfetti() {
        const colors = ['#2dd4ff', '#ffd700', '#a855f7', '#ff6bcb', '#34d399', '#ff8c00'];

        for (let i = 0; i < 15; i++) {
            const confetti = document.createElement('div');
            confetti.className = 'confetti-piece';
            confetti.style.cssText = `
                left: ${Math.random() * 100}%;
                background: ${colors[Math.floor(Math.random() * colors.length)]};
                width: ${Math.random() * 8 + 4}px;
                height: ${Math.random() * 8 + 4}px;
                border-radius: ${Math.random() > 0.5 ? '50%' : '2px'};
                animation-duration: ${Math.random() * 1.5 + 1}s;
                animation-delay: ${Math.random() * 0.3}s;
            `;
            document.getElementById('quiz-screen').appendChild(confetti);
            setTimeout(() => confetti.remove(), 2500);
        }
    }

    // =========================================
    // NEXT QUESTION
    // =========================================
    nextQuestion() {
        document.getElementById('explanation-popup').classList.remove('visible');
        this.currentQuestionIndex++;
        this.showQuestion();
    }

    // =========================================
    // RESULTS
    // =========================================
    showResults() {
        this.stopTimer();
        this.showScreen('results');

        const accuracy = Math.round((this.correctCount / this.questions.length) * 100);
        const rank = this.getRank(this.score, accuracy);

        // Update UI
        document.getElementById('final-score').textContent = this.score;
        document.getElementById('correct-count').textContent = `${this.correctCount}/${this.questions.length}`;
        document.getElementById('best-streak').textContent = this.bestStreak;
        document.getElementById('accuracy').textContent = `${accuracy}%`;

        document.getElementById('rank-icon').textContent = rank.icon;
        document.getElementById('rank-title').textContent = rank.title;

        // Leaderboard handling
        const cat = CATEGORIES.find(c => c.id === this.selectedCategory);
        const hsResult = document.getElementById('high-score-result');
        const saveLbBtn = document.getElementById('save-lb-btn');
        const viewLbBtn = document.getElementById('view-lb-btn');

        if (cat.hasLeaderboard) {
            hsResult.innerHTML = '';
            // Show save button (optional)
            saveLbBtn.style.display = 'inline-flex';
            saveLbBtn.disabled = false;
            saveLbBtn.textContent = '🏅 Save to Leaderboard';
            viewLbBtn.style.display = 'inline-flex';
            viewLbBtn.onclick = () => this.showLeaderboard(this.selectedCategory);
        } else {
            hsResult.innerHTML = `<span style="color: var(--text-muted);">Practice mode — no leaderboard</span>`;
            saveLbBtn.style.display = 'none';
            viewLbBtn.style.display = 'none';
        }

        // Big confetti celebration
        if (accuracy >= 60) {
            this.spawnBigConfetti();
        }
    }

    // =========================================
    // SAVE TO LEADERBOARD (optional, triggered by button)
    // =========================================
    async saveToLeaderboard() {
        if (this.scoreSaved) return;

        const savedName = this.playerName;
        const name = prompt('Enter your name for the leaderboard:', savedName || 'Player');
        if (name === null) return; // cancelled

        this.playerName = name.trim() || 'Player';
        localStorage.setItem('brawlTrivia_playerName', this.playerName);

        const accuracy = Math.round((this.correctCount / this.questions.length) * 100);
        const saveLbBtn = document.getElementById('save-lb-btn');
        const hsResult = document.getElementById('high-score-result');

        saveLbBtn.disabled = true;
        saveLbBtn.textContent = '⏳ Saving...';

        try {
            await this.addToLeaderboard(this.selectedCategory, this.playerName, this.score, accuracy);
            this.scoreSaved = true;
            saveLbBtn.textContent = '✅ Saved!';
            hsResult.innerHTML = `<span class="new-high-score">🏆 SCORE SAVED TO LEADERBOARD! 🏆</span>`;
        } catch (err) {
            console.error('Leaderboard save error:', err);
            // Fallback to localStorage
            this.addToLocalLeaderboard(this.selectedCategory, this.playerName, this.score, accuracy);
            this.scoreSaved = true;
            saveLbBtn.textContent = '✅ Saved locally';
            hsResult.innerHTML = `<span style="color: var(--accent-orange);">⚠️ Saved locally (offline)</span>`;
        }
    }

    getRank(score, accuracy) {
        if (accuracy >= 90 && score >= 2000) return { icon: '🏆', title: 'LEGENDARY' };
        if (accuracy >= 75 && score >= 1500) return { icon: '⭐', title: 'MVP' };
        if (accuracy >= 60 && score >= 1000) return { icon: '🥇', title: 'STAR PLAYER' };
        if (accuracy >= 40) return { icon: '🥈', title: 'PRO' };
        return { icon: '🎮', title: 'ROOKIE' };
    }

    // =========================================
    // FIRESTORE LEADERBOARD
    // =========================================
    async addToLeaderboard(categoryId, name, score, accuracy) {
        const entry = {
            name: name,
            score: score,
            accuracy: accuracy,
            date: new Date().toLocaleDateString(),
            timestamp: firebase.firestore.FieldValue.serverTimestamp()
        };

        // Add the score to Firestore
        await this.db.collection('leaderboards').doc(categoryId).collection('scores').add(entry);

        // Also save locally as backup
        this.addToLocalLeaderboard(categoryId, name, score, accuracy);
    }

    async getLeaderboard(categoryId) {
        try {
            const snapshot = await this.db
                .collection('leaderboards')
                .doc(categoryId)
                .collection('scores')
                .orderBy('score', 'desc')
                .limit(10)
                .get();

            const entries = [];
            snapshot.forEach(doc => {
                entries.push(doc.data());
            });
            return entries;
        } catch (err) {
            console.error('Firestore read error:', err);
            // Fallback to localStorage
            return this.getLocalLeaderboard(categoryId);
        }
    }

    // localStorage fallback
    addToLocalLeaderboard(categoryId, name, score, accuracy) {
        const key = 'brawlTrivia_lb_' + categoryId;
        const lb = this.getLocalLeaderboard(categoryId);
        lb.push({ name, score, accuracy, date: new Date().toLocaleDateString() });
        lb.sort((a, b) => b.score - a.score);
        localStorage.setItem(key, JSON.stringify(lb.slice(0, 10)));
    }

    getLocalLeaderboard(categoryId) {
        const key = 'brawlTrivia_lb_' + categoryId;
        const data = localStorage.getItem(key);
        return data ? JSON.parse(data) : [];
    }

    async showLeaderboard(categoryId) {
        const cat = CATEGORIES.find(c => c.id === categoryId);
        document.getElementById('lb-title').textContent = `${cat.icon} ${cat.name} Leaderboard`;

        const tbody = document.getElementById('lb-tbody');
        tbody.innerHTML = `<tr><td colspan="5" style="text-align:center; color: var(--text-muted); padding: 30px;">Loading... ⏳</td></tr>`;

        this.showScreen('leaderboard');

        const lb = await this.getLeaderboard(categoryId);

        tbody.innerHTML = '';

        if (lb.length === 0) {
            tbody.innerHTML = `<tr><td colspan="5" style="text-align:center; color: var(--text-muted); padding: 30px;">No scores yet — be the first! 🎯</td></tr>`;
        } else {
            const medals = ['🥇', '🥈', '🥉'];
            lb.forEach((entry, i) => {
                const tr = document.createElement('tr');
                if (i < 3) tr.classList.add('top-three');
                tr.innerHTML = `
                    <td class="lb-rank">${medals[i] || (i + 1)}</td>
                    <td class="lb-name">${this.escapeHtml(entry.name)}</td>
                    <td class="lb-score">${entry.score}</td>
                    <td class="lb-accuracy">${entry.accuracy}%</td>
                    <td class="lb-date">${entry.date || '—'}</td>
                `;
                tbody.appendChild(tr);
            });
        }
    }

    escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }

    // =========================================
    // BIG CONFETTI (results)
    // =========================================
    spawnBigConfetti() {
        const container = document.getElementById('confetti-container');
        container.innerHTML = '';
        const colors = ['#2dd4ff', '#ffd700', '#a855f7', '#ff6bcb', '#34d399', '#ff8c00', '#ef4444'];

        for (let i = 0; i < 80; i++) {
            const confetti = document.createElement('div');
            confetti.className = 'confetti-piece';
            const isCircle = Math.random() > 0.5;
            confetti.style.cssText = `
                left: ${Math.random() * 100}%;
                background: ${colors[Math.floor(Math.random() * colors.length)]};
                width: ${Math.random() * 12 + 5}px;
                height: ${Math.random() * 12 + 5}px;
                border-radius: ${isCircle ? '50%' : '2px'};
                animation-duration: ${Math.random() * 3 + 2}s;
                animation-delay: ${Math.random() * 2}s;
            `;
            container.appendChild(confetti);
        }

        setTimeout(() => container.innerHTML = '', 6000);
    }

    // =========================================
    // UTILITIES
    // =========================================
    shuffleArray(arr) {
        const shuffled = [...arr];
        for (let i = shuffled.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
        }
        return shuffled;
    }
}

// =========================================
// INITIALIZE
// =========================================
document.addEventListener('DOMContentLoaded', () => {
    window.game = new BrawlStarsTrivia();
});
