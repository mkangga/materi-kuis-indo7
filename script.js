// Global Variables
let currentQuestionIndex = 0;
let userAnswers = [];
let quizTimer = null;
let quizStartTime = null;
let completedChapters = JSON.parse(localStorage.getItem('completedChapters')) || {};
let studyTime = parseInt(localStorage.getItem('studyTime')) || 0;
let bestQuizScore = parseInt(localStorage.getItem('bestQuizScore')) || 0;

// Quiz Questions Data
const quizQuestions = [
    {
        type: 'multiple',
        question: 'Apa yang dimaksud dengan teks deskripsi?',
        options: [
            'Teks yang berisi langkah-langkah melakukan sesuatu',
            'Teks yang melukiskan sesuatu sesuai keadaan sebenarnya',
            'Teks yang berisi cerita khayalan',
            'Teks yang berisi argumentasi penulis'
        ],
        correct: 1,
        explanation: 'Teks deskripsi adalah teks yang melukiskan sesuatu sesuai dengan keadaan sebenarnya sehingga pembaca dapat melihat, mendengar, mencium, dan merasakan apa yang dilukiskan.'
    },
    {
        type: 'multiple',
        question: 'Manakah yang termasuk kata konkret dalam teks deskripsi?',
        options: [
            'kebahagiaan',
            'kesedihan',
            'bunga mawar',
            'cinta kasih'
        ],
        correct: 2,
        explanation: 'Kata konkret adalah kata yang mudah diserap panca indra. "Bunga mawar" adalah kata konkret karena bisa dilihat, diraba, dan dicium.'
    },
    {
        type: 'multiple',
        question: 'Ciri-ciri teks deskripsi yang benar adalah...',
        options: [
            'Menggunakan kalimat perintah',
            'Melibatkan panca indra',
            'Berisi langkah-langkah',
            'Mengandung konflik cerita'
        ],
        correct: 1,
        explanation: 'Teks deskripsi melibatkan panca indra (penglihatan, pendengaran, penciuman, pengecapan, dan perabaan) untuk menggambarkan objek.'
    },
    {
        type: 'multiple',
        question: 'Contoh majas personifikasi dalam teks deskripsi adalah...',
        options: [
            'Bunga itu sangat indah',
            'Angin menari-nari di antara dedaunan',
            'Rumah itu sangat besar',
            'Air laut berwarna biru'
        ],
        correct: 1,
        explanation: 'Majas personifikasi mengumpamakan benda mati seolah-olah hidup seperti manusia. "Angin menari-nari" memberikan sifat manusia (menari) kepada angin.'
    },
    {
        type: 'multiple',
        question: 'Pantun memiliki struktur...',
        options: [
            '2 baris dengan rima a-a',
            '4 baris dengan rima a-b-a-b',
            '6 baris dengan rima a-b-c-a-b-c',
            '8 baris dengan rima bebas'
        ],
        correct: 1,
        explanation: 'Pantun terdiri dari 4 baris dengan pola rima a-b-a-b, dimana baris 1-2 adalah sampiran dan baris 3-4 adalah isi.'
    },
    {
        type: 'multiple',
        question: 'Dalam pantun, bagian yang berisi pesan atau maksud disebut...',
        options: [
            'sampiran',
            'isi',
            'bait',
            'larik'
        ],
        correct: 1,
        explanation: 'Isi pantun adalah baris ketiga dan keempat yang berisi pesan atau maksud yang ingin disampaikan.'
    },
    {
        type: 'multiple',
        question: 'Gurindam memiliki karakteristik...',
        options: [
            '4 baris dengan rima a-b-a-b',
            '2 baris dengan rima a-a',
            '6 baris dengan rima bebas',
            '3 baris dengan rima a-b-a'
        ],
        correct: 1,
        explanation: 'Gurindam terdiri dari 2 baris dengan rima a-a, dimana baris pertama berisi syarat dan baris kedua berisi jawaban atau akibat.'
    },
    {
        type: 'multiple',
        question: 'Tokoh utama yang berperilaku baik dalam cerita disebut...',
        options: [
            'antagonis',
            'protagonis',
            'figuran',
            'narrator'
        ],
        correct: 1,
        explanation: 'Protagonis adalah tokoh utama dalam cerita yang memiliki perilaku baik dan biasanya menjadi tokoh yang disukai pembaca.'
    },
    {
        type: 'essay',
        question: 'Jelaskan perbedaan antara cerita fantasi dan cerita realistis! Berikan masing-masing satu contoh!',
        sampleAnswer: 'Cerita fantasi adalah cerita yang bersifat khayalan dengan tokoh, latar, atau kejadian yang tidak ada dalam dunia nyata, contohnya Harry Potter. Cerita realistis adalah cerita yang menggambarkan kehidupan sehari-hari yang mungkin terjadi dalam kenyataan, contohnya novel Laskar Pelangi.',
        explanation: 'Cerita fantasi menggunakan unsur-unsur imajinatif seperti sihir, makhluk gaib, atau dunia khayalan, sedangkan cerita realistis menggambarkan kehidupan yang mungkin terjadi di dunia nyata.'
    },
    {
        type: 'multiple',
        question: 'Bagian cerita yang menunjukkan konflik mencapai puncaknya disebut...',
        options: [
            'eksposisi',
            'komplikasi',
            'klimaks',
            'resolusi'
        ],
        correct: 2,
        explanation: 'Klimaks adalah bagian cerita dimana konflik mencapai puncaknya, biasanya berupa pertentangan yang paling menegangkan.'
    },
    {
        type: 'multiple',
        question: 'Apa yang dimaksud dengan teks prosedur?',
        options: [
            'Teks yang menggambarkan sesuatu',
            'Teks yang berisi cerita',
            'Teks yang memberikan langkah-langkah melakukan sesuatu',
            'Teks yang berisi pendapat'
        ],
        correct: 2,
        explanation: 'Teks prosedur adalah teks yang memberikan petunjuk, panduan, atau instruksi untuk melakukan sesuatu secara tepat dan berurutan.'
    },
    {
        type: 'multiple',
        question: 'Perbedaan utama antara teks prosedur dan tips adalah...',
        options: [
            'Teks prosedur lebih panjang',
            'Tips tidak memiliki urutan yang harus diikuti',
            'Teks prosedur hanya untuk memasak',
            'Tips selalu menggunakan gambar'
        ],
        correct: 1,
        explanation: 'Tips merupakan saran-saran praktis tanpa urutan tertentu, sedangkan teks prosedur memiliki langkah-langkah yang harus diikuti secara berurutan.'
    },
    {
        type: 'multiple',
        question: 'Kalimat "Cuci tangan dengan sabun!" termasuk jenis kalimat...',
        options: [
            'kalimat berita',
            'kalimat tanya',
            'kalimat perintah',
            'kalimat seru'
        ],
        correct: 2,
        explanation: 'Kalimat perintah adalah kalimat yang mengandung perintah atau instruksi, biasanya diakhiri dengan tanda seru dan menggunakan kata kerja imperatif.'
    },
    {
        type: 'multiple',
        question: 'Dalam kalimat "Jangan lupa minum air putih", kata "jangan" menunjukkan...',
        options: [
            'kalimat perintah',
            'kalimat larangan',
            'kalimat ajakan',
            'kalimat berita'
        ],
        correct: 1,
        explanation: 'Kata "jangan" menunjukkan kalimat larangan, yaitu kalimat yang melarang seseorang melakukan sesuatu.'
    },
    {
        type: 'essay',
        question: 'Buatlah sebuah teks prosedur sederhana tentang cara mencuci tangan yang benar! (minimal 5 langkah)',
        sampleAnswer: 'Cara Mencuci Tangan yang Benar:\n1. Basahi tangan dengan air bersih\n2. Tuangkan sabun secukupnya\n3. Gosok telapak tangan, punggung tangan, sela-sela jari, dan ujung jari selama 20 detik\n4. Bilas dengan air bersih hingga busa hilang\n5. Keringkan dengan handuk bersih atau tissue',
        explanation: 'Teks prosedur harus memiliki langkah-langkah yang jelas, berurutan, dan mudah diikuti. Setiap langkah menggunakan kalimat perintah yang tegas.'
    },
    {
        type: 'multiple',
        question: 'Kata keterangan "dengan hati-hati" dalam kalimat "Potong sayuran dengan hati-hati" menunjukkan keterangan...',
        options: [
            'waktu',
            'tempat',
            'cara',
            'tujuan'
        ],
        correct: 2,
        explanation: 'Kata keterangan cara menjelaskan bagaimana suatu tindakan dilakukan. "Dengan hati-hati" menjelaskan cara memotong sayuran.'
    },
    {
        type: 'multiple',
        question: 'Struktur teks prosedur yang benar adalah...',
        options: [
            'Pendahuluan - Langkah-langkah - Alat dan bahan',
            'Alat dan bahan - Pendahuluan - Langkah-langkah',
            'Pendahuluan - Alat dan bahan - Langkah-langkah',
            'Langkah-langkah - Alat dan bahan - Pendahuluan'
        ],
        correct: 2,
        explanation: 'Struktur teks prosedur yang benar dimulai dengan pendahuluan (tujuan), dilanjutkan alat dan bahan yang diperlukan, kemudian langkah-langkah pelaksanaan.'
    },
    {
        type: 'multiple',
        question: 'Manakah kalimat yang menggunakan pola inversi?',
        options: [
            'Saya mengambil buku',
            'Ambillah buku itu',
            'Buku itu bagus',
            'Dia sedang membaca'
        ],
        correct: 1,
        explanation: 'Kalimat inversi adalah kalimat dengan predikat di depan subjek. "Ambillah (P) buku itu (S)" merupakan contoh kalimat inversi.'
    },
    {
        type: 'essay',
        question: 'Jelaskan mengapa penggunaan kata keterangan penting dalam teks prosedur! Berikan 3 contoh kata keterangan yang berbeda jenis!',
        sampleAnswer: 'Kata keterangan penting dalam teks prosedur karena memberikan informasi detail tentang cara, waktu, tempat, atau alat yang digunakan sehingga langkah-langkah menjadi lebih jelas dan mudah diikuti. Contoh: 1) Keterangan cara: "dengan perlahan", 2) Keterangan waktu: "selama 5 menit", 3) Keterangan alat: "menggunakan blender".',
        explanation: 'Kata keterangan membuat instruksi dalam teks prosedur menjadi lebih spesifik dan detail sehingga pembaca dapat mengikuti langkah-langkah dengan tepat.'
    },
    {
        type: 'multiple',
        question: 'Tujuan utama menulis teks deskripsi adalah...',
        options: [
            'Memberikan perintah kepada pembaca',
            'Menceritakan pengalaman pribadi',
            'Membuat pembaca seolah-olah merasakan objek yang dideskripsikan',
            'Memberikan argumentasi yang kuat'
        ],
        correct: 2,
        explanation: 'Tujuan utama teks deskripsi adalah menciptakan imajinasi pembaca sehingga ia seolah-olah melihat, mengalami, dan merasakan sendiri apa yang dialami oleh penulisnya.'
    }
];

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
    updateProgressDisplay();
    initializeEventListeners();
});

function initializeApp() {
    // Load theme preference
    const savedTheme = localStorage.getItem('theme') || 'light';
    document.documentElement.setAttribute('data-theme', savedTheme);
    updateThemeIcon(savedTheme);
    
    // Initialize search functionality
    initializeSearch();
    
    // Update progress on home page
    updateHomeProgress();
    
    // Start study time tracking
    startStudyTimeTracking();
}

function initializeEventListeners() {
    // Theme toggle
    document.getElementById('themeToggle').addEventListener('click', toggleTheme);
    
    // Search functionality
    document.getElementById('searchInput').addEventListener('input', handleSearch);
    
    // Interactive elements
    initializeInteractiveElements();
}

function toggleTheme() {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    
    document.documentElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
    updateThemeIcon(newTheme);
}

function updateThemeIcon(theme) {
    const icon = document.querySelector('#themeToggle i');
    icon.className = theme === 'dark' ? 'fas fa-sun' : 'fas fa-moon';
}

function initializeSearch() {
    // Create search index for all content
    window.searchIndex = [];
    
    // Index all content sections
    const sections = document.querySelectorAll('.content-section');
    sections.forEach((section, index) => {
        const title = section.querySelector('h2')?.textContent || '';
        const content = section.textContent || '';
        
        window.searchIndex.push({
            id: `section-${index}`,
            title: title,
            content: content.toLowerCase(),
            element: section
        });
    });
}

function handleSearch(event) {
    const query = event.target.value.toLowerCase().trim();
    
    if (query.length < 2) {
        clearSearchResults();
        return;
    }
    
    const results = window.searchIndex.filter(item => 
        item.content.includes(query) || item.title.toLowerCase().includes(query)
    );
    
    displaySearchResults(results, query);
}

function displaySearchResults(results, query) {
    // Remove existing search results
    clearSearchResults();
    
    if (results.length === 0) {
        showNoResultsMessage();
        return;
    }
    
    // Create search results container
    const resultsContainer = document.createElement('div');
    resultsContainer.id = 'searchResults';
    resultsContainer.className = 'search-results';
    
    results.slice(0, 5).forEach(result => {
        const resultItem = document.createElement('div');
        resultItem.className = 'search-result-item';
        resultItem.innerHTML = `
            <h4>${result.title}</h4>
            <p>${getSearchSnippet(result.content, query)}</p>
        `;
        
        resultItem.addEventListener('click', () => {
            result.element.scrollIntoView({ behavior: 'smooth' });
            highlightSearchTerm(result.element, query);
            clearSearchResults();
        });
        
        resultsContainer.appendChild(resultItem);
    });
    
    document.querySelector('.search-container').appendChild(resultsContainer);
}

function getSearchSnippet(content, query) {
    const index = content.indexOf(query);
    const start = Math.max(0, index - 50);
    const end = Math.min(content.length, index + query.length + 50);
    
    let snippet = content.substring(start, end);
    if (start > 0) snippet = '...' + snippet;
    if (end < content.length) snippet = snippet + '...';
    
    return snippet.replace(new RegExp(query, 'gi'), `<mark>$&</mark>`);
}

function highlightSearchTerm(element, query) {
    // Simple highlighting - in a real app, you'd want more sophisticated highlighting
    setTimeout(() => {
        element.style.backgroundColor = 'var(--accent-color)';
        element.style.transition = 'background-color 0.3s ease';
        
        setTimeout(() => {
            element.style.backgroundColor = '';
        }, 2000);
    }, 500);
}

function clearSearchResults() {
    const existingResults = document.getElementById('searchResults');
    if (existingResults) {
        existingResults.remove();
    }
}

function showNoResultsMessage() {
    const resultsContainer = document.createElement('div');
    resultsContainer.id = 'searchResults';
    resultsContainer.className = 'search-results';
    resultsContainer.innerHTML = '<div class="no-results">Tidak ada hasil yang ditemukan</div>';
    
    document.querySelector('.search-container').appendChild(resultsContainer);
}

function initializeInteractiveElements() {
    // Word game for concrete words
    initializeWordGame();
    
    // Pantun completion game
    initializePantunGame();
    
    // Story analysis game
    initializeStoryAnalysis();
    
    // Sentence type game
    initializeSentenceGame();
}

function initializeWordGame() {
    const words = document.querySelectorAll('.word-game .word');
    let score = 0;
    let attempts = 0;
    
    words.forEach(word => {
        word.addEventListener('click', function() {
            if (this.classList.contains('correct') || this.classList.contains('incorrect')) {
                return;
            }
            
            attempts++;
            const type = this.dataset.type;
            
            if (type === 'concrete') {
                this.classList.add('correct');
                score++;
            } else {
                this.classList.add('incorrect');
            }
            
            if (attempts === words.length) {
                showWordGameResults(score, words.length);
            }
        });
    });
}

function showWordGameResults(score, total) {
    const feedback = document.getElementById('wordGameFeedback');
    const percentage = (score / total) * 100;
    
    let message, className;
    if (percentage >= 80) {
        message = `Excellent! Kamu berhasil mengidentifikasi ${score} dari ${total} kata konkret dengan benar! 🎉`;
        className = 'success';
    } else if (percentage >= 60) {
        message = `Good job! Kamu berhasil mengidentifikasi ${score} dari ${total} kata konkret. Terus berlatih ya! 👍`;
        className = 'success';
    } else {
        message = `Keep trying! Kamu berhasil mengidentifikasi ${score} dari ${total} kata konkret. Kata konkret adalah kata yang bisa dirasakan panca indra. 💪`;
        className = 'error';
    }
    
    feedback.textContent = message;
    feedback.className = `game-feedback ${className}`;
}

function initializePantunGame() {
    // This is handled by the checkPantun function called from HTML
}

function checkPantun() {
    const selects = document.querySelectorAll('.word-choice');
    let correct = 0;
    
    selects.forEach(select => {
        if (select.value === select.dataset.answer) {
            correct++;
            select.style.borderColor = 'var(--success-color)';
        } else {
            select.style.borderColor = 'var(--danger-color)';
        }
    });
    
    const feedback = document.getElementById('pantunFeedback');
    const total = selects.length;
    
    if (correct === total) {
        feedback.textContent = 'Perfect! Pantun kamu sudah lengkap dan berima dengan benar! 🎉';
        feedback.className = 'pantun-feedback success';
    } else {
        feedback.textContent = `Hampir benar! ${correct} dari ${total} jawaban benar. Coba perhatikan lagi pola rimanya ya! 😊`;
        feedback.className = 'pantun-feedback error';
    }
    
    feedback.style.background = correct === total ? 'var(--success-color)' : 'var(--warning-color)';
    feedback.style.color = 'white';
    feedback.style.padding = '1rem';
    feedback.style.borderRadius = '8px';
    feedback.style.marginTop = '1rem';
}

function initializeStoryAnalysis() {
    const optionButtons = document.querySelectorAll('.story-analysis-game .option-btn');
    
    optionButtons.forEach(button => {
        button.addEventListener('click', function() {
            // Remove previous selections
            optionButtons.forEach(btn => {
                btn.classList.remove('correct', 'incorrect');
            });
            
            const isCorrect = this.dataset.correct === 'true';
            
            if (isCorrect) {
                this.classList.add('correct');
                showStoryAnalysisFeedback('Benar! Luna adalah protagonis dalam cerita ini karena dia adalah tokoh utama yang berjuang menyelamatkan hutan. 🎉', 'success');
            } else {
                this.classList.add('incorrect');
                showStoryAnalysisFeedback('Belum tepat. Protagonis adalah tokoh utama yang berperilaku baik dalam cerita. Coba pikirkan lagi siapa yang menjadi tokoh utama yang berjuang menyelamatkan hutan? 🤔', 'error');
            }
        });
    });
}

function showStoryAnalysisFeedback(message, type) {
    const feedback = document.getElementById('storyAnalysisFeedback');
    feedback.textContent = message;
    feedback.className = `analysis-feedback ${type}`;
    feedback.style.background = type === 'success' ? 'var(--success-color)' : 'var(--warning-color)';
    feedback.style.color = 'white';
    feedback.style.padding = '1rem';
    feedback.style.borderRadius = '8px';
    feedback.style.marginTop = '1rem';
}

function initializeSentenceGame() {
    const sentenceOptions = document.querySelectorAll('.sentence-game .option-btn');
    
    sentenceOptions.forEach(button => {
        button.addEventListener('click', function() {
            // Find the parent sentence item
            const sentenceItem = this.closest('.sentence-item');
            const options = sentenceItem.querySelectorAll('.option-btn');
            
            // Remove previous selections
            options.forEach(btn => {
                btn.classList.remove('correct', 'incorrect');
            });
            
            const isCorrect = this.dataset.correct === 'true';
            
            if (isCorrect) {
                this.classList.add('correct');
            } else {
                this.classList.add('incorrect');
                // Show the correct answer
                options.forEach(btn => {
                    if (btn.dataset.correct === 'true') {
                        btn.classList.add('correct');
                    }
                });
            }
            
            // Check if all questions are answered
            checkSentenceGameCompletion();
        });
    });
}

function checkSentenceGameCompletion() {
    const allSentenceItems = document.querySelectorAll('.sentence-game .sentence-item');
    let answered = 0;
    let correct = 0;
    
    allSentenceItems.forEach(item => {
        const selectedOption = item.querySelector('.option-btn.correct, .option-btn.incorrect');
        if (selectedOption) {
            answered++;
            if (selectedOption.classList.contains('correct') && selectedOption.dataset.correct === 'true') {
                correct++;
            }
        }
    });
    
    if (answered === allSentenceItems.length) {
        const feedback = document.getElementById('sentenceFeedback');
        const percentage = (correct / allSentenceItems.length) * 100;
        
        let message, className;
        if (percentage >= 80) {
            message = `Excellent! Kamu berhasil mengidentifikasi ${correct} dari ${allSentenceItems.length} jenis kalimat dengan benar! 🎉`;
            className = 'success';
        } else {
            message = `Good effort! Kamu berhasil mengidentifikasi ${correct} dari ${allSentenceItems.length} jenis kalimat dengan benar. Terus berlatih ya! 👍`;
            className = 'error';
        }
        
        feedback.textContent = message;
        feedback.className = `sentence-feedback ${className}`;
        feedback.style.background = className === 'success' ? 'var(--success-color)' : 'var(--warning-color)';
        feedback.style.color = 'white';
        feedback.style.padding = '1rem';
        feedback.style.borderRadius = '8px';
        feedback.style.marginTop = '1rem';
    }
}

function startStudyTimeTracking() {
    let sessionStart = Date.now();
    
    // Save study time every minute
    setInterval(() => {
        const sessionTime = Math.floor((Date.now() - sessionStart) / 60000); // minutes
        if (sessionTime > 0) {
            studyTime += sessionTime;
            localStorage.setItem('studyTime', studyTime.toString());
            updateHomeProgress();
            sessionStart = Date.now(); // Reset session start
        }
    }, 60000);
    
    // Save study time when page is closed
    window.addEventListener('beforeunload', () => {
        const sessionTime = Math.floor((Date.now() - sessionStart) / 60000);
        if (sessionTime > 0) {
            studyTime += sessionTime;
            localStorage.setItem('studyTime', studyTime.toString());
        }
    });
}

function updateHomeProgress() {
    const completedCount = Object.keys(completedChapters).length;
    const studyHours = Math.floor(studyTime / 60);
    
    document.getElementById('completedChapters').textContent = completedCount;
    document.getElementById('quizScore').textContent = bestQuizScore;
    document.getElementById('studyTime').textContent = studyHours;
    
    // Update chapter progress bars
    ['chapter1', 'chapter2', 'chapter3'].forEach(chapterId => {
        const progressFill = document.getElementById(`progress-${chapterId}`);
        const progressPercent = document.getElementById(`percent-${chapterId}`);
        
        if (progressFill && progressPercent) {
            const isCompleted = completedChapters[chapterId];
            const percentage = isCompleted ? 100 : 0;
            
            progressFill.style.width = `${percentage}%`;
            progressPercent.textContent = `${percentage}%`;
        }
    });
}

function markSectionComplete(chapterId) {
    completedChapters[chapterId] = true;
    localStorage.setItem('completedChapters', JSON.stringify(completedChapters));
    updateHomeProgress();
    
    // Show completion message
    showCompletionMessage(chapterId);
}

function showCompletionMessage(chapterId) {
    const chapterNames = {
        'chapter1': 'Teks Deskripsi',
        'chapter2': 'Puisi Rakyat dan Cerita Fantasi',
        'chapter3': 'Teks Prosedur'
    };
    
    // Create completion notification
    const notification = document.createElement('div');
    notification.className = 'completion-notification';
    notification.innerHTML = `
        <div class="notification-content">
            <i class="fas fa-check-circle"></i>
            <h3>Selamat! 🎉</h3>
            <p>Kamu telah menyelesaikan bab ${chapterNames[chapterId]}!</p>
            <button onclick="this.parentElement.parentElement.remove()">OK</button>
        </div>
    `;
    
    // Add styles
    notification.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        right: 0;
        bottom: 0;
        background: rgba(0, 0, 0, 0.5);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 1000;
    `;
    
    notification.querySelector('.notification-content').style.cssText = `
        background: var(--surface-color);
        padding: 2rem;
        border-radius: 15px;
        text-align: center;
        max-width: 400px;
        margin: 1rem;
    `;
    
    notification.querySelector('i').style.cssText = `
        font-size: 3rem;
        color: var(--success-color);
        margin-bottom: 1rem;
    `;
    
    notification.querySelector('button').style.cssText = `
        background: var(--primary-color);
        color: white;
        border: none;
        padding: 0.75rem 1.5rem;
        border-radius: 8px;
        cursor: pointer;
        margin-top: 1rem;
    `;
    
    document.body.appendChild(notification);
}

function updateProgressDisplay() {
    updateHomeProgress();
}

// Section Navigation Functions
function showSection(sectionId) {
    // Hide all sections
    const sections = document.querySelectorAll('.section');
    sections.forEach(section => {
        section.classList.remove('active');
    });
    
    // Show target section
    const targetSection = document.getElementById(sectionId);
    if (targetSection) {
        targetSection.classList.add('active');
        
        // Scroll to top
        window.scrollTo(0, 0);
        
        // Special initialization for quiz
        if (sectionId === 'quiz') {
            initializeQuiz();
        }
    }
}

// Quiz Functions
function initializeQuiz() {
    currentQuestionIndex = 0;
    userAnswers = [];
    quizStartTime = Date.now();
    
    // Reset quiz display
    document.getElementById('quizResult').style.display = 'none';
    document.getElementById('quizReview').style.display = 'none';
    document.querySelector('.quiz-content').style.display = 'block';
    
    // Start timer
    startQuizTimer();
    
    // Load first question
    loadQuestion();
    
    // Update navigation
    updateQuizNavigation();
}

function startQuizTimer() {
    const duration = 15 * 60; // 15 minutes in seconds
    let timeLeft = duration;
    
    const timerElement = document.getElementById('timer');
    
    quizTimer = setInterval(() => {
        const minutes = Math.floor(timeLeft / 60);
        const seconds = timeLeft % 60;
        
        timerElement.textContent = `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
        
        if (timeLeft <= 0) {
            clearInterval(quizTimer);
            submitQuiz();
        }
        
        timeLeft--;
    }, 1000);
}

function loadQuestion() {
    const question = quizQuestions[currentQuestionIndex];
    const container = document.getElementById('questionContainer');
    
    if (question.type === 'multiple') {
        container.innerHTML = `
            <div class="question">
                <h3>Soal ${currentQuestionIndex + 1}: ${question.question}</h3>
                <div class="question-options">
                    ${question.options.map((option, index) => `
                        <div class="option" onclick="selectOption(${index})">
                            <div class="option-letter">${String.fromCharCode(65 + index)}</div>
                            <span>${option}</span>
                        </div>
                    `).join('')}
                </div>
            </div>
        `;
    } else if (question.type === 'essay') {
        container.innerHTML = `
            <div class="question">
                <h3>Soal ${currentQuestionIndex + 1}: ${question.question}</h3>
                <textarea class="essay-input" id="essayAnswer" placeholder="Tulis jawabanmu di sini..."></textarea>
            </div>
        `;
    }
    
    // Restore previous answer if exists
    if (userAnswers[currentQuestionIndex] !== undefined) {
        if (question.type === 'multiple') {
            const options = document.querySelectorAll('.option');
            options[userAnswers[currentQuestionIndex]].classList.add('selected');
        } else if (question.type === 'essay') {
            document.getElementById('essayAnswer').value = userAnswers[currentQuestionIndex];
        }
    }
    
    // Update progress
    updateQuizProgress();
}

function selectOption(optionIndex) {
    // Remove previous selection
    const options = document.querySelectorAll('.option');
    options.forEach(option => option.classList.remove('selected'));
    
    // Add selection to clicked option
    options[optionIndex].classList.add('selected');
    
    // Save answer
    userAnswers[currentQuestionIndex] = optionIndex;
}

function updateQuizProgress() {
    const progress = ((currentQuestionIndex + 1) / quizQuestions.length) * 100;
    document.getElementById('quizProgress').style.width = `${progress}%`;
    document.getElementById('currentQuestion').textContent = currentQuestionIndex + 1;
    document.getElementById('totalQuestions').textContent = quizQuestions.length;
}

function updateQuizNavigation() {
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    const submitBtn = document.getElementById('submitBtn');
    
    prevBtn.disabled = currentQuestionIndex === 0;
    
    if (currentQuestionIndex === quizQuestions.length - 1) {
        nextBtn.style.display = 'none';
        submitBtn.style.display = 'flex';
    } else {
        nextBtn.style.display = 'flex';
        submitBtn.style.display = 'none';
    }
}

function previousQuestion() {
    if (currentQuestionIndex > 0) {
        saveCurrentAnswer();
        currentQuestionIndex--;
        loadQuestion();
        updateQuizNavigation();
    }
}

function nextQuestion() {
    if (currentQuestionIndex < quizQuestions.length - 1) {
        saveCurrentAnswer();
        currentQuestionIndex++;
        loadQuestion();
        updateQuizNavigation();
    }
}

function saveCurrentAnswer() {
    const question = quizQuestions[currentQuestionIndex];
    
    if (question.type === 'essay') {
        const essayAnswer = document.getElementById('essayAnswer');
        if (essayAnswer) {
            userAnswers[currentQuestionIndex] = essayAnswer.value;
        }
    }
    // Multiple choice answers are saved in selectOption function
}

function submitQuiz() {
    saveCurrentAnswer();
    
    // Stop timer
    if (quizTimer) {
        clearInterval(quizTimer);
    }
    
    // Calculate results
    const results = calculateQuizResults();
    
    // Save best score
    if (results.score > bestQuizScore) {
        bestQuizScore = results.score;
        localStorage.setItem('bestQuizScore', bestQuizScore.toString());
        updateHomeProgress();
    }
    
    // Show results
    showQuizResults(results);
}

function calculateQuizResults() {
    let correctCount = 0;
    let totalQuestions = quizQuestions.length;
    
    quizQuestions.forEach((question, index) => {
        if (question.type === 'multiple' && userAnswers[index] === question.correct) {
            correctCount++;
        } else if (question.type === 'essay' && userAnswers[index] && userAnswers[index].trim().length > 0) {
            // For essay questions, give credit if they wrote something substantial
            if (userAnswers[index].trim().length >= 50) {
                correctCount += 0.8; // Partial credit for essay questions
            }
        }
    });
    
    const score = Math.round((correctCount / totalQuestions) * 100);
    const quizEndTime = Date.now();
    const timeSpent = Math.round((quizEndTime - quizStartTime) / 1000 / 60); // minutes
    
    return {
        score: score,
        correctCount: Math.floor(correctCount),
        wrongCount: totalQuestions - Math.floor(correctCount),
        timeSpent: timeSpent,
        totalQuestions: totalQuestions
    };
}

function showQuizResults(results) {
    // Hide quiz content
    document.querySelector('.quiz-content').style.display = 'none';
    
    // Show results
    const resultDiv = document.getElementById('quizResult');
    resultDiv.style.display = 'block';
    
    // Update result display
    document.getElementById('finalScore').textContent = results.score;
    document.getElementById('correctAnswers').textContent = results.correctCount;
    document.getElementById('wrongAnswers').textContent = results.wrongCount;
    document.getElementById('quizTime').textContent = `${results.timeSpent} menit`;
    
    // Update quiz status on home page
    const quizStatus = document.getElementById('quiz-status');
    if (quizStatus) {
        quizStatus.textContent = results.score >= 70 ? 'Lulus' : 'Perlu Mengulang';
    }
}

function reviewAnswers() {
    document.getElementById('quizResult').style.display = 'none';
    document.getElementById('quizReview').style.display = 'block';
    
    const reviewContent = document.getElementById('reviewContent');
    reviewContent.innerHTML = '';
    
    quizQuestions.forEach((question, index) => {
        const reviewItem = document.createElement('div');
        reviewItem.className = 'review-question';
        
        let optionsHtml = '';
        let userAnswerHtml = '';
        
        if (question.type === 'multiple') {
            optionsHtml = question.options.map((option, optIndex) => {
                let className = '';
                if (optIndex === question.correct) {
                    className = 'correct';
                } else if (optIndex === userAnswers[index] && optIndex !== question.correct) {
                    className = 'incorrect';
                }
                
                return `
                    <div class="option ${className}">
                        <div class="option-letter">${String.fromCharCode(65 + optIndex)}</div>
                        <span>${option}</span>
                    </div>
                `;
            }).join('');
            
            userAnswerHtml = `
                <div class="review-answer">
                    <h5>Jawaban Kamu:</h5>
                    <p>${userAnswers[index] !== undefined ? String.fromCharCode(65 + userAnswers[index]) + '. ' + question.options[userAnswers[index]] : 'Tidak dijawab'}</p>
                </div>
            `;
        } else if (question.type === 'essay') {
            userAnswerHtml = `
                <div class="review-answer">
                    <h5>Jawaban Kamu:</h5>
                    <p>${userAnswers[index] || 'Tidak dijawab'}</p>
                </div>
                <div class="review-answer">
                    <h5>Contoh Jawaban:</h5>
                    <p>${question.sampleAnswer}</p>
                </div>
            `;
        }
        
        reviewItem.innerHTML = `
            <h4>Soal ${index + 1}: ${question.question}</h4>
            <div class="review-options">
                ${optionsHtml}
            </div>
            ${userAnswerHtml}
            <div class="explanation">
                <h5>Pembahasan:</h5>
                <p>${question.explanation}</p>
            </div>
        `;
        
        reviewContent.appendChild(reviewItem);
    });
}

function backToResult() {
    document.getElementById('quizReview').style.display = 'none';
    document.getElementById('quizResult').style.display = 'block';
}

function retakeQuiz() {
    initializeQuiz();
}

// Add CSS for completion notification and search results
const additionalCSS = `
.search-results {
    position: absolute;
    top: 100%;
    left: 0;
    right: 0;
    background: var(--surface-color);
    border: 1px solid var(--border-color);
    border-radius: 8px;
    max-height: 300px;
    overflow-y: auto;
    z-index: 1000;
    box-shadow: var(--shadow-lg);
}

.search-result-item {
    padding: 1rem;
    border-bottom: 1px solid var(--border-color);
    cursor: pointer;
    transition: background-color 0.3s ease;
}

.search-result-item:hover {
    background: var(--bg-color);
}

.search-result-item:last-child {
    border-bottom: none;
}

.search-result-item h4 {
    margin: 0 0 0.5rem 0;
    color: var(--primary-color);
    font-size: 1rem;
}

.search-result-item p {
    margin: 0;
    color: var(--text-light);
    font-size: 0.9rem;
    line-height: 1.4;
}

.search-result-item mark {
    background: var(--accent-color);
    color: white;
    padding: 0.1rem 0.2rem;
    border-radius: 3px;
}

.no-results {
    padding: 1rem;
    text-align: center;
    color: var(--text-light);
    font-style: italic;
}
`;

// Inject additional CSS
const style = document.createElement('style');
style.textContent = additionalCSS;
document.head.appendChild(style);
