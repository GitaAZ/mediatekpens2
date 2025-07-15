// Navigation
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

document.querySelectorAll('.nav-link').forEach(n => n.addEventListener('click', () => {
    hamburger.classList.remove('active');
    navMenu.classList.remove('active');
}));

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Material Toggle
function toggleMaterial(topicId) {
    const materialSection = document.getElementById(topicId);
    const content = materialSection.querySelector('.material-content');
    const toggleBtn = materialSection.querySelector('.toggle-btn');
    
    if (content.style.display === 'none' || content.style.display === '') {
        content.style.display = 'grid';
        toggleBtn.classList.add('active');
    } else {
        content.style.display = 'none';
        toggleBtn.classList.remove('active');
    }
}

// Initialize material sections
document.addEventListener('DOMContentLoaded', function() {
    const materialSections = document.querySelectorAll('.material-section');
    materialSections.forEach(section => {
        const content = section.querySelector('.material-content');
        content.style.display = 'none';
    });
});

// Quiz Data
const quizData = {
    'revolusi-industri': {
        title: 'Kuis Revolusi Industri 4.0',
        questions: [
            {
                question: 'Apa yang dimaksud dengan Revolusi Industri 4.0?',
                options: [
                    'Era digital yang mengintegrasikan teknologi cyber-physical',
                    'Era mesin uap dan mekanisasi',
                    'Era listrik dan produksi massal',
                    'Era komputer dan otomasi'
                ],
                correct: 0
            },
            {
                question: 'Salah satu karakteristik utama Industri 4.0 adalah...',
                options: [
                    'Penggunaan mesin uap',
                    'Interoperabilitas antar perangkat',
                    'Produksi manual',
                    'Penggunaan kertas untuk dokumentasi'
                ],
                correct: 1
            },
            {
                question: 'Teknologi yang mendukung Industri 4.0 adalah...',
                options: [
                    'Mesin tik dan kalkulator',
                    'Robotika, IoT, dan AI',
                    'Telepon kabel dan telegram',
                    'Mesin jahit manual'
                ],
                correct: 1
            },
            {
                question: 'Revolusi Industri 1.0 ditandai dengan...',
                options: [
                    'Penggunaan komputer',
                    'Penggunaan listrik',
                    'Penggunaan mesin uap',
                    'Penggunaan internet'
                ],
                correct: 2
            }
        ]
    },
    'iot': {
        title: 'Kuis Internet of Things',
        questions: [
            {
                question: 'Apa kepanjangan dari IoT?',
                options: [
                    'Internet of Technology',
                    'Internet of Things',
                    'Internet of Tools',
                    'Internet of Time'
                ],
                correct: 1
            },
            {
                question: 'Komponen utama IoT adalah...',
                options: [
                    'Hanya sensor',
                    'Hanya konektivitas',
                    'Sensor, konektivitas, dan pemrosesan data',
                    'Hanya antarmuka pengguna'
                ],
                correct: 2
            },
            {
                question: 'Contoh aplikasi IoT dalam kehidupan sehari-hari adalah...',
                options: [
                    'Kalkulator kuno',
                    'Smart home dan smart car',
                    'Mesin ketik manual',
                    'Radio transistor'
                ],
                correct: 1
            },
            {
                question: 'IoT Hub berfungsi untuk...',
                options: [
                    'Hanya menyimpan data',
                    'Menghubungkan dan mengelola perangkat IoT',
                    'Hanya menampilkan informasi',
                    'Hanya mengirim sinyal'
                ],
                correct: 1
            }
        ]
    },
    'big-data': {
        title: 'Kuis Big Data',
        questions: [
            {
                question: 'Apa yang dimaksud dengan Big Data?',
                options: [
                    'Data yang sangat kecil',
                    'Kumpulan data besar, kompleks, dan beragam',
                    'Data yang hanya berupa angka',
                    'Data yang hanya berupa teks'
                ],
                correct: 1
            },
            {
                question: 'Salah satu karakteristik 5V Big Data adalah...',
                options: [
                    'Volume - jumlah data yang sangat besar',
                    'Velocity - kecepatan internet',
                    'Variety - hanya satu jenis data',
                    'Veracity - kebenaran yang tidak penting'
                ],
                correct: 0
            },
            {
                question: 'Contoh sumber Big Data adalah...',
                options: [
                    'Hanya buku catatan',
                    'Media sosial, sensor IoT, dan transaksi online',
                    'Hanya dokumen kertas',
                    'Hanya foto analog'
                ],
                correct: 1
            },
            {
                question: 'Tahap dalam pemrosesan Big Data adalah...',
                options: [
                    'Hanya pengumpulan data',
                    'Pengumpulan, pemrosesan, analisis, dan insight',
                    'Hanya penyimpanan data',
                    'Hanya penghapusan data'
                ],
                correct: 1
            }
        ]
    },
    'ai': {
        title: 'Kuis Artificial Intelligence',
        questions: [
            {
                question: 'Apa yang dimaksud dengan Artificial Intelligence?',
                options: [
                    'Kecerdasan alami manusia',
                    'Simulasi kecerdasan manusia dalam mesin',
                    'Hanya program komputer biasa',
                    'Hanya kalkulator canggih'
                ],
                correct: 1
            },
            {
                question: 'Jenis AI yang dirancang untuk tugas spesifik adalah...',
                options: [
                    'General AI',
                    'Narrow AI',
                    'Super AI',
                    'Natural AI'
                ],
                correct: 1
            },
            {
                question: 'Teknologi AI yang memproses bahasa alami adalah...',
                options: [
                    'Machine Learning',
                    'Natural Language Processing',
                    'Computer Vision',
                    'Deep Learning'
                ],
                correct: 1
            },
            {
                question: 'AI yang dapat melakukan berbagai tugas seperti manusia adalah...',
                options: [
                    'Narrow AI',
                    'General AI',
                    'Super AI',
                    'Weak AI'
                ],
                correct: 1
            }
        ]
    },
    'cloud': {
        title: 'Kuis Cloud Computing',
        questions: [
            {
                question: 'Apa yang dimaksud dengan Cloud Computing?',
                options: [
                    'Komputasi menggunakan awan',
                    'Penyediaan layanan komputasi melalui internet',
                    'Hanya penyimpanan file',
                    'Hanya akses email'
                ],
                correct: 1
            },
            {
                question: 'Model layanan cloud yang menyediakan platform untuk pengembangan aplikasi adalah...',
                options: [
                    'IaaS',
                    'PaaS',
                    'SaaS',
                    'DaaS'
                ],
                correct: 1
            },
            {
                question: 'Contoh layanan SaaS adalah...',
                options: [
                    'AWS EC2',
                    'Gmail dan Netflix',
                    'Google Compute Engine',
                    'Heroku'
                ],
                correct: 1
            },
            {
                question: 'Keuntungan utama Cloud Computing adalah...',
                options: [
                    'Hanya biaya yang lebih tinggi',
                    'Skalabilitas fleksibel dan biaya lebih rendah',
                    'Hanya akses yang terbatas',
                    'Hanya keamanan yang rendah'
                ],
                correct: 1
            }
        ]
    }
};

// Quiz Variables
let currentQuiz = null;
let currentQuestionIndex = 0;
let userAnswers = [];
let quizScore = 0;

// Quiz Functions
function startQuiz(topic) {
    currentQuiz = quizData[topic];
    currentQuestionIndex = 0;
    userAnswers = [];
    quizScore = 0;
    
    document.getElementById('quiz-title').textContent = currentQuiz.title;
    document.getElementById('total-questions').textContent = currentQuiz.questions.length;
    document.getElementById('current-question').textContent = '1';
    
    showQuestion();
    
    document.querySelector('.quiz-topic-selector').style.display = 'none';
    document.getElementById('quiz-content').style.display = 'block';
    document.getElementById('quiz-results').style.display = 'none';
}

function showQuestion() {
    const question = currentQuiz.questions[currentQuestionIndex];
    document.getElementById('question-text').textContent = question.question;
    document.getElementById('current-question').textContent = currentQuestionIndex + 1;
    
    const optionsContainer = document.getElementById('options-container');
    optionsContainer.innerHTML = '';
    
    question.options.forEach((option, index) => {
        const optionBtn = document.createElement('button');
        optionBtn.className = 'option-btn';
        optionBtn.textContent = option;
        optionBtn.onclick = () => selectOption(index);
        optionsContainer.appendChild(optionBtn);
    });
    
    updateQuizControls();
}

function selectOption(optionIndex) {
    userAnswers[currentQuestionIndex] = optionIndex;
    
    // Remove previous selections
    document.querySelectorAll('.option-btn').forEach(btn => {
        btn.classList.remove('selected');
    });
    
    // Mark selected option
    event.target.classList.add('selected');
    
    // Enable next button
    document.getElementById('next-btn').disabled = false;
}

function nextQuestion() {
    if (currentQuestionIndex < currentQuiz.questions.length - 1) {
        currentQuestionIndex++;
        showQuestion();
    } else {
        showResults();
    }
}

function prevQuestion() {
    if (currentQuestionIndex > 0) {
        currentQuestionIndex--;
        showQuestion();
        
        // Restore previous selection
        if (userAnswers[currentQuestionIndex] !== undefined) {
            document.querySelectorAll('.option-btn').forEach((btn, index) => {
                if (index === userAnswers[currentQuestionIndex]) {
                    btn.classList.add('selected');
                }
            });
        }
    }
}

function updateQuizControls() {
    document.getElementById('prev-btn').disabled = currentQuestionIndex === 0;
    document.getElementById('next-btn').disabled = userAnswers[currentQuestionIndex] === undefined;
    
    if (currentQuestionIndex === currentQuiz.questions.length - 1) {
        document.getElementById('next-btn').style.display = 'none';
        document.getElementById('submit-btn').style.display = 'inline-block';
    } else {
        document.getElementById('next-btn').style.display = 'inline-block';
        document.getElementById('submit-btn').style.display = 'none';
    }
}

function showResults() {
    // Calculate score
    quizScore = 0;
    userAnswers.forEach((answer, index) => {
        if (answer === currentQuiz.questions[index].correct) {
            quizScore++;
        }
    });
    
    const percentage = Math.round((quizScore / currentQuiz.questions.length) * 100);
    
    // Update score display
    document.getElementById('score-percentage').textContent = percentage + '%';
    document.getElementById('score-text').textContent = quizScore;
    document.getElementById('total-score').textContent = currentQuiz.questions.length;
    
    // Update score circle
    const scoreCircle = document.querySelector('.score-circle');
    scoreCircle.style.background = `conic-gradient(var(--accent-cyan) ${percentage * 3.6}deg, var(--light-gray) ${percentage * 3.6}deg)`;
    
    // Show result message
    const resultMessage = document.getElementById('result-message');
    if (percentage >= 80) {
        resultMessage.textContent = 'Excellent! Kamu sangat memahami materi ini! 🎉';
        resultMessage.style.background = '#d4edda';
        resultMessage.style.color = '#155724';
    } else if (percentage >= 60) {
        resultMessage.textContent = 'Good! Kamu sudah cukup memahami materi ini! 👍';
        resultMessage.style.background = '#fff3cd';
        resultMessage.style.color = '#856404';
    } else {
        resultMessage.textContent = 'Keep learning! Coba pelajari materi lagi untuk hasil yang lebih baik! 📚';
        resultMessage.style.background = '#f8d7da';
        resultMessage.style.color = '#721c24';
    }
    
    document.getElementById('quiz-content').style.display = 'none';
    document.getElementById('quiz-results').style.display = 'block';
}

function retryQuiz() {
    document.getElementById('quiz-results').style.display = 'none';
    document.querySelector('.quiz-topic-selector').style.display = 'grid';
    document.getElementById('quiz-content').style.display = 'none';
}

// Quiz Event Listeners
document.querySelectorAll('.topic-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        document.querySelectorAll('.topic-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        startQuiz(btn.dataset.topic);
    });
});

document.getElementById('next-btn').addEventListener('click', nextQuestion);
document.getElementById('prev-btn').addEventListener('click', prevQuestion);
document.getElementById('submit-btn').addEventListener('click', showResults);
document.getElementById('retry-btn').addEventListener('click', retryQuiz);

// Memory Game
class MemoryGame {
    constructor() {
        this.cards = [];
        this.flippedCards = [];
        this.matchedPairs = 0;
        this.moves = 0;
        this.score = 0;
        this.gameStarted = false;
        this.timer = null;
        this.timeElapsed = 0;
        
        this.symbols = ['🤖', '☁️', '💾', '🧠', '🌐', '📱', '💻', '🔗'];
        this.init();
    }
    
    init() {
        this.createCards();
        this.render();
        this.addEventListeners();
    }
    
    createCards() {
        this.cards = [];
        const allSymbols = [...this.symbols, ...this.symbols];
        
        // Shuffle symbols
        for (let i = allSymbols.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [allSymbols[i], allSymbols[j]] = [allSymbols[j], allSymbols[i]];
        }
        
        allSymbols.forEach((symbol, index) => {
            this.cards.push({
                id: index,
                symbol: symbol,
                isFlipped: false,
                isMatched: false
            });
        });
    }
    
    render() {
        const board = document.getElementById('memory-board');
        board.innerHTML = '';
        
        this.cards.forEach(card => {
            const cardElement = document.createElement('div');
            cardElement.className = 'memory-card';
            cardElement.dataset.id = card.id;
            
            if (card.isFlipped || card.isMatched) {
                cardElement.textContent = card.symbol;
                cardElement.classList.add('flipped');
            }
            
            if (card.isMatched) {
                cardElement.classList.add('matched');
            }
            
            board.appendChild(cardElement);
        });
        
        this.updateInfo();
    }
    
    updateInfo() {
        document.getElementById('memory-score').textContent = this.score;
        document.getElementById('memory-moves').textContent = this.moves;
        
        const minutes = Math.floor(this.timeElapsed / 60);
        const seconds = this.timeElapsed % 60;
        document.getElementById('memory-timer').textContent = 
            `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
    }
    
    addEventListeners() {
        document.getElementById('start-memory').addEventListener('click', () => this.startGame());
        
        document.getElementById('memory-board').addEventListener('click', (e) => {
            if (e.target.classList.contains('memory-card') && this.gameStarted) {
                this.flipCard(parseInt(e.target.dataset.id));
            }
        });
    }
    
    startGame() {
        this.gameStarted = true;
        this.startTimer();
        document.getElementById('start-memory').textContent = 'Restart Game';
    }
    
    startTimer() {
        this.timer = setInterval(() => {
            this.timeElapsed++;
            this.updateInfo();
        }, 1000);
    }
    
    stopTimer() {
        if (this.timer) {
            clearInterval(this.timer);
            this.timer = null;
        }
    }
    
    flipCard(cardId) {
        const card = this.cards.find(c => c.id === cardId);
        
        if (!card || card.isFlipped || card.isMatched || this.flippedCards.length >= 2) {
            return;
        }
        
        card.isFlipped = true;
        this.flippedCards.push(card);
        this.render();
        
        if (this.flippedCards.length === 2) {
            this.moves++;
            this.checkMatch();
        }
    }
    
    checkMatch() {
        const [card1, card2] = this.flippedCards;
        
        setTimeout(() => {
            if (card1.symbol === card2.symbol) {
                card1.isMatched = true;
                card2.isMatched = true;
                this.matchedPairs++;
                this.score += 10;
                
                if (this.matchedPairs === this.symbols.length) {
                    this.gameWon();
                }
            } else {
                card1.isFlipped = false;
                card2.isFlipped = false;
            }
            
            this.flippedCards = [];
            this.render();
        }, 1000);
    }
    
    gameWon() {
        this.stopTimer();
        this.gameStarted = false;
        
        const bonus = Math.max(0, 100 - this.timeElapsed - this.moves * 2);
        this.score += bonus;
        
        setTimeout(() => {
            alert(`Selamat! Kamu berhasil menyelesaikan game!\nSkor: ${this.score}\nWaktu: ${Math.floor(this.timeElapsed / 60)}:${(this.timeElapsed % 60).toString().padStart(2, '0')}\nLangkah: ${this.moves}`);
        }, 500);
    }
}

// Speed Quiz Game
class SpeedQuiz {
    constructor() {
        this.questions = [
            {
                question: 'Apa kepanjangan IoT?',
                options: ['Internet of Technology', 'Internet of Things', 'Internet of Tools'],
                correct: 1
            },
            {
                question: 'Teknologi AI yang memproses bahasa alami adalah...',
                options: ['Machine Learning', 'Natural Language Processing', 'Computer Vision'],
                correct: 1
            },
            {
                question: 'Model cloud yang menyediakan platform adalah...',
                options: ['IaaS', 'PaaS', 'SaaS'],
                correct: 1
            },
            {
                question: 'Karakteristik Big Data yang berarti kecepatan adalah...',
                options: ['Volume', 'Velocity', 'Variety'],
                correct: 1
            },
            {
                question: 'Revolusi Industri 4.0 ditandai dengan...',
                options: ['Mesin uap', 'Listrik', 'Digital dan IoT'],
                correct: 2
            }
        ];
        
        this.currentQuestion = 0;
        this.score = 0;
        this.timeLeft = 30;
        this.gameActive = false;
        this.timer = null;
        
        this.init();
    }
    
    init() {
        this.addEventListeners();
    }
    
    addEventListeners() {
        document.getElementById('start-speed').addEventListener('click', () => this.startGame());
        
        document.querySelectorAll('.answer-btn').forEach((btn, index) => {
            btn.addEventListener('click', () => this.selectAnswer(index));
        });
    }
    
    startGame() {
        this.currentQuestion = 0;
        this.score = 0;
        this.timeLeft = 30;
        this.gameActive = true;
        
        this.showQuestion();
        this.startTimer();
        this.updateInfo();
        
        document.getElementById('start-speed').textContent = 'Restart Game';
    }
    
    showQuestion() {
        if (this.currentQuestion >= this.questions.length) {
            this.endGame();
            return;
        }
        
        const question = this.questions[this.currentQuestion];
        document.getElementById('speed-question').textContent = question.question;
        
        document.querySelectorAll('.answer-btn').forEach((btn, index) => {
            btn.textContent = question.options[index];
            btn.classList.remove('correct', 'incorrect');
        });
    }
    
    selectAnswer(answerIndex) {
        if (!this.gameActive) return;
        
        const question = this.questions[this.currentQuestion];
        const buttons = document.querySelectorAll('.answer-btn');
        
        buttons.forEach((btn, index) => {
            if (index === question.correct) {
                btn.classList.add('correct');
            } else if (index === answerIndex) {
                btn.classList.add('incorrect');
            }
        });
        
        if (answerIndex === question.correct) {
            this.score += 10;
        }
        
        this.currentQuestion++;
        
        setTimeout(() => {
            this.showQuestion();
        }, 1000);
    }
    
    startTimer() {
        this.timer = setInterval(() => {
            this.timeLeft--;
            this.updateInfo();
            
            if (this.timeLeft <= 0) {
                this.endGame();
            }
        }, 1000);
    }
    
    stopTimer() {
        if (this.timer) {
            clearInterval(this.timer);
            this.timer = null;
        }
    }
    
    updateInfo() {
        document.getElementById('speed-score').textContent = this.score;
        document.getElementById('time-left').textContent = this.timeLeft;
    }
    
    endGame() {
        this.stopTimer();
        this.gameActive = false;
        
        setTimeout(() => {
            alert(`Game selesai!\nSkor: ${this.score}\nWaktu tersisa: ${this.timeLeft}s`);
        }, 500);
    }
}

// Initialize games when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    new MemoryGame();
    new SpeedQuiz();
    
    // Add scroll animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in');
            }
        });
    }, observerOptions);
    
    document.querySelectorAll('.topic-card, .material-section, .game-card').forEach(el => {
        observer.observe(el);
    });
}); 