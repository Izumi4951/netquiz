// script.js
document.addEventListener('DOMContentLoaded', () => {
    let currentLang = localStorage.getItem('quiz-lang') || 'en';
    let currentTheme = localStorage.getItem('quiz-theme') || 'dark';
    let currentQuestionIdx = 0;
    let selectedAnswers = new Array(quizQuestions.length).fill(null);
    let questionOrderMap = []; 
    let autoAdvanceTimeout = null;

    const langSelect = document.getElementById('lang-select');
    const themeToggle = document.getElementById('theme-toggle');
    const welcomeScreen = document.getElementById('welcome-screen');
    const quizScreen = document.getElementById('quiz-screen');
    const resultScreen = document.getElementById('result-screen');
    
    const welcomeTitle = document.getElementById('welcome-title');
    const welcomeDesc = document.getElementById('welcome-desc');
    const txtTotalQs = document.getElementById('txt-total-qs');
    const welcomeCount = document.getElementById('welcome-count');
    const startBtn = document.getElementById('start-btn');

    const questionCounter = document.getElementById('question-counter');
    const txtScoreLabel = document.getElementById('txt-score-label');
    const scoreCounter = document.getElementById('score-counter');
    const progressBar = document.getElementById('progress-bar');
    const questionText = document.getElementById('question-text');
    const answersGrid = document.getElementById('answers-grid');
    const prevBtn = document.getElementById('prev-btn');
    const nextBtn = document.getElementById('next-btn');

    const resultTitle = document.getElementById('result-title');
    const resultDesc = document.getElementById('result-desc');
    const finalScoreCircle = document.getElementById('final-score-circle');
    const finalScoreText = document.getElementById('final-score-text');
    const tryAgainBtn = document.getElementById('try-again-btn');
    const reviewList = document.getElementById('review-list');

    function initApp() {
        document.documentElement.setAttribute('data-theme', currentTheme);
        langSelect.value = currentLang;
        setupLanguage();
        initializeQuestionMap();
    }

    function initializeQuestionMap() {
        questionOrderMap = quizQuestions.map(q => {
            let originalIndices = q.answers.map((_, idx) => idx);
            for (let i = originalIndices.length - 1; i > 0; i--) {
                const j = Math.floor(Math.random() * (i + 1));
                [originalIndices[i], originalIndices[j]] = [originalIndices[j], originalIndices[i]];
            }
            return originalIndices;
        });
    }

    function setupLanguage() {
        const trans = uiTranslations[currentLang];
        
        welcomeTitle.textContent = trans.title;
        welcomeDesc.textContent = trans.desc;
        txtTotalQs.textContent = trans.totalQs;
        welcomeCount.textContent = quizQuestions.length;
        startBtn.textContent = trans.startBtn;

        prevBtn.textContent = trans.prevBtn;
        nextBtn.textContent = trans.nextBtn;
        txtScoreLabel.textContent = trans.scoreLabel;

        resultTitle.textContent = trans.resultsTitle;
        resultDesc.textContent = trans.resultsDesc;
        tryAgainBtn.textContent = trans.tryAgainBtn;

        if (!quizScreen.classList.contains('hidden')) {
            renderCurrentQuestion();
            updateLiveScore(false);
        }
        if (!resultScreen.classList.contains('hidden')) {
            renderResultReport();
        }
    }

    function calculateScore() {
        let score = 0;
        selectedAnswers.forEach((ansIndex, qIdx) => {
            if (ansIndex !== null && ansIndex === quizQuestions[qIdx].correct) {
                score++;
            }
        });
        return score;
    }

    function updateLiveScore(animate = true) {
        const currentScore = calculateScore();
        scoreCounter.textContent = `${currentScore}/${quizQuestions.length}`;
        
        if (animate) {
            scoreCounter.classList.add('score-pop');
            setTimeout(() => scoreCounter.classList.remove('score-pop'), 250);
        }
    }

    function renderCurrentQuestion() {
        // Clear any running timeouts if user switches questions manually
        if (autoAdvanceTimeout) {
            clearTimeout(autoAdvanceTimeout);
            autoAdvanceTimeout = null;
        }

        const qData = quizQuestions[currentQuestionIdx];
        const trans = uiTranslations[currentLang];

        let countText = trans.qCounter.replace('{current}', currentQuestionIdx + 1).replace('{total}', quizQuestions.length);
        questionCounter.textContent = countText;
        
        const progressPercentage = ((currentQuestionIdx + 1) / quizQuestions.length) * 100;
        progressBar.style.width = `${progressPercentage}%`;

        questionText.textContent = qData.question[currentLang];
        answersGrid.innerHTML = '';

        const displayOrder = questionOrderMap[currentQuestionIdx];
        const hasAnswered = selectedAnswers[currentQuestionIdx] !== null;

        displayOrder.forEach((originalIndex) => {
            const answerObj = qData.answers[originalIndex];
            const btn = document.createElement('button');
            btn.className = 'answer-btn fade-in';
            btn.textContent = answerObj[currentLang];
            
            if (selectedAnswers[currentQuestionIdx] === originalIndex) {
                btn.classList.add('selected');
            }

            // If question already has an answer, disable alternative buttons
            if (hasAnswered) {
                btn.disabled = true;
            }

            btn.addEventListener('click', () => {
                if (selectedAnswers[currentQuestionIdx] !== null) return; // Guard clause

                selectedAnswers[currentQuestionIdx] = originalIndex;
                btn.classList.add('selected');

                // Disable all choices immediately upon selection
                document.querySelectorAll('.answer-btn').forEach(b => b.disabled = true);

                if (originalIndex === qData.correct) {
                    updateLiveScore(true);
                }
                
                validateNavigationState();

                // Trigger 5-second automatic progression to next question
                autoAdvanceTimeout = setTimeout(() => {
                    handleNextNavigation();
                }, 5000);
            });

            answersGrid.appendChild(btn);
        });

        prevBtn.disabled = currentQuestionIdx === 0;
        validateNavigationState();
    }

    function validateNavigationState() {
        nextBtn.disabled = selectedAnswers[currentQuestionIdx] === null;
    }

    function handleNextNavigation() {
        if (currentQuestionIdx < quizQuestions.length - 1) {
            currentQuestionIdx++;
            renderCurrentQuestion();
        } else {
            renderResultReport();
            switchScreen(resultScreen);
        }
    }

    function renderResultReport() {
        const finalScore = calculateScore();
        finalScoreText.textContent = `${finalScore} / ${quizQuestions.length}`;
        
        finalScoreCircle.classList.remove('score-circle-animate');
        void finalScoreCircle.offsetWidth; 
        finalScoreCircle.classList.add('score-circle-animate');

        const trans = uiTranslations[currentLang];
        reviewList.innerHTML = '';

        quizQuestions.forEach((q, index) => {
            const userAnsIdx = selectedAnswers[index];
            const isCorrect = userAnsIdx === q.correct;
            
            const itemBlock = document.createElement('div');
            itemBlock.className = `review-item ${isCorrect ? 'correct-block' : 'incorrect-block'}`;

            const statusTitle = document.createElement('div');
            statusTitle.className = `review-status ${isCorrect ? 'correct' : 'incorrect'}`;
            statusTitle.textContent = isCorrect ? `✅ ${trans.correctLabel}` : `❌ ${trans.incorrectLabel}`;

            const questionEl = document.createElement('div');
            questionEl.className = 'review-q';
            questionEl.textContent = `${index + 1}. ${q.question[currentLang]}`;

            const userAnsEl = document.createElement('div');
            userAnsEl.className = 'review-ans-info';
            userAnsEl.innerHTML = `<strong>${trans.yourAnswer}</strong> ${userAnsIdx !== null ? q.answers[userAnsIdx][currentLang] : ''}`;

            const correctAnsEl = document.createElement('div');
            correctAnsEl.className = 'review-ans-info';
            correctAnsEl.innerHTML = `<strong>${trans.correctAnswer}</strong> ${q.answers[q.correct][currentLang]}`;

            const explanationEl = document.createElement('div');
            explanationEl.className = 'review-explanation';
            explanationEl.innerHTML = `<strong>${trans.explanationTitle}</strong> ${q.explanation[currentLang]}`;

            itemBlock.appendChild(statusTitle);
            itemBlock.appendChild(questionEl);
            itemBlock.appendChild(userAnsEl);
            if (!isCorrect) itemBlock.appendChild(correctAnsEl);
            itemBlock.appendChild(explanationEl);

            reviewList.appendChild(itemBlock);
        });
    }

    function switchScreen(toScreen) {
        welcomeScreen.classList.add('hidden');
        quizScreen.classList.add('hidden');
        resultScreen.classList.add('hidden');

        toScreen.classList.remove('hidden');
        toScreen.classList.add('fade-in');
    }

    startBtn.addEventListener('click', () => {
        currentQuestionIdx = 0;
        selectedAnswers.fill(null);
        initializeQuestionMap();
        updateLiveScore(false);
        renderCurrentQuestion();
        switchScreen(quizScreen);
    });

    prevBtn.addEventListener('click', () => {
        if (currentQuestionIdx > 0) {
            currentQuestionIdx--;
            renderCurrentQuestion();
        }
    });

    nextBtn.addEventListener('click', handleNextNavigation);

    tryAgainBtn.addEventListener('click', () => {
        currentQuestionIdx = 0;
        selectedAnswers.fill(null);
        initializeQuestionMap();
        updateLiveScore(false);
        renderCurrentQuestion();
        switchScreen(quizScreen);
    });

    themeToggle.addEventListener('click', () => {
        currentTheme = currentTheme === 'dark' ? 'light' : 'dark';
        document.documentElement.setAttribute('data-theme', currentTheme);
        localStorage.setItem('quiz-theme', currentTheme);
    });

    langSelect.addEventListener('change', (e) => {
        currentLang = e.target.value;
        localStorage.setItem('quiz-lang', currentLang);
        setupLanguage();
    });

    initApp();
});