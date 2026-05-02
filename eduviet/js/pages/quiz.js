// ============ QUIZ PAGE ============
const QuizPage = {
  currentQuiz: null,
  currentQuestion: 0,
  answers: [],
  score: 0,
  timer: null,
  timeLeft: 0,
  isActive: false,
  startedAt: 0,
  questionStartedAt: 0,

  render() {
    if (this.isActive && this.currentQuiz) return this.renderQuiz();
    return `
      <div class="container page-shell">
        <div class="quiz-header animate-in">
          <h1 class="page-title">📝 Kiểm tra & đo tiến bộ</h1>
          <p class="page-subtitle">Sau mỗi bài kiểm tra, hệ thống phân tích theo kỹ năng, đưa phản hồi hành động và quyết định điều kiện mở blind box.</p>
          <div class="quiz-timer">🎯 Ngưỡng thưởng tuần: ${QUIZZES[0].threshold}%</div>
        </div>
        <div class="quiz-grid">
          ${QUIZZES.map(q => Components.quizCard(q)).join('')}
        </div>
      </div>`;
  },

  startQuiz(quizId) {
    this.currentQuiz = QUIZZES.find(q => q.id === quizId);
    if (!this.currentQuiz) return;
    this.currentQuestion = 0;
    this.answers = [];
    this.score = 0;
    this.isActive = true;
    this.timeLeft = this.currentQuiz.duration * 60;
    this.startedAt = Date.now();
    this.questionStartedAt = Date.now();
    document.getElementById('app').innerHTML = this.renderQuiz();
    this.startTimer();
  },

  renderQuiz() {
    const questions = QUIZ_QUESTIONS.filter(q => q.quizId === this.currentQuiz.id);
    if (!questions.length) return this.renderEmpty();
    if (this.currentQuestion >= questions.length) return this.renderResults(questions);
    const q = questions[this.currentQuestion];
    const progress = (this.currentQuestion / questions.length) * 100;
    const mins = Math.floor(this.timeLeft / 60);
    const secs = this.timeLeft % 60;

    return `
      <div class="container quiz-active">
        <div class="quiz-progress-bar">
          <div class="quiz-progress-info">
            <span>Câu ${this.currentQuestion + 1}/${questions.length} • ${q.skill}</span>
            <div class="quiz-timer" id="quiz-timer">⏱ ${mins}:${secs.toString().padStart(2, '0')}</div>
          </div>
          <div class="progress"><div class="progress-bar" style="width:${progress}%"></div></div>
        </div>
        <div class="card question-card">
          <div class="question-number">Chỉ lần trả lời đầu tiên được tính thưởng</div>
          <div class="question-text">${q.text}</div>
          <div class="options-list">
            ${q.options.map((opt, i) => `
              <button class="option-btn" id="opt-${i}" onclick="QuizPage.selectAnswer(${i})">
                <span class="option-letter">${String.fromCharCode(65 + i)}</span>
                <span>${opt}</span>
              </button>`).join('')}
          </div>
          <div class="quiz-actions">
            <button class="btn btn-primary" id="next-btn" onclick="QuizPage.nextQuestion()" style="display:none">
              ${this.currentQuestion < questions.length - 1 ? 'Câu tiếp theo →' : 'Xem phân tích'}
            </button>
          </div>
        </div>
      </div>`;
  },

  selectAnswer(idx) {
    const questions = QUIZ_QUESTIONS.filter(q => q.quizId === this.currentQuiz.id);
    const q = questions[this.currentQuestion];
    this.answers[this.currentQuestion] = { answer: idx, skill: q.skill, correct: idx === q.correct, elapsed: Date.now() - this.questionStartedAt };

    document.querySelectorAll('.option-btn').forEach(btn => {
      btn.disabled = true;
      btn.classList.remove('selected');
    });
    document.getElementById(`opt-${idx}`)?.classList.add(idx === q.correct ? 'correct' : 'wrong');
    if (idx !== q.correct) document.getElementById(`opt-${q.correct}`)?.classList.add('correct');
    if (idx === q.correct) this.score++;
    document.getElementById('next-btn').style.display = 'inline-flex';
  },

  nextQuestion() {
    this.currentQuestion++;
    const questions = QUIZ_QUESTIONS.filter(q => q.quizId === this.currentQuiz.id);
    if (this.currentQuestion >= questions.length) {
      clearInterval(this.timer);
      document.getElementById('app').innerHTML = this.renderResults(questions);
      return;
    }
    this.questionStartedAt = Date.now();
    document.getElementById('app').innerHTML = this.renderQuiz();
  },

  renderResults(questions) {
    this.isActive = false;
    clearInterval(this.timer);
    const total = questions.length || 1;
    const pct = Math.round((this.score / total) * 100);
    const qualified = pct >= this.currentQuiz.threshold;
    const bySkill = this.analyzeBySkill(questions);
    const fastAnswers = this.answers.filter(a => a.elapsed < 2500).length;

    return `
      <div class="container page-shell">
        <div class="quiz-results animate-in">
          <div class="results-score">${pct}%</div>
          <div class="results-label">${qualified ? 'Đạt ngưỡng mở blind box' : 'Chưa đạt ngưỡng thưởng tuần'}</div>
          <div class="results-breakdown">
            <div class="card result-item"><div class="num" style="color:var(--success)">${this.score}</div><div class="lbl">Đúng</div></div>
            <div class="card result-item"><div class="num" style="color:var(--error)">${total - this.score}</div><div class="lbl">Sai</div></div>
            <div class="card result-item"><div class="num" style="color:var(--warning)">${fastAnswers}</div><div class="lbl">Trả lời rất nhanh</div></div>
          </div>
        </div>
        <div class="parent-grid">
          <div class="card progress-card">
            <h3>Phân tích kỹ năng</h3>
            ${bySkill.map(s => Components.skillBar({ name: s.skill, score: s.score, status: s.score < 70 ? 'weak' : 'stable' })).join('')}
          </div>
          <div class="card progress-card">
            <h3>Phản hồi hành động</h3>
            <p>${pct < 70 ? 'Ôn lại các bài có điểm dưới 70%, đặc biệt là Điện học và Viết luận. Hãy làm chậm để giảm đoán nhanh.' : 'Bạn đủ điều kiện nhận thưởng tuần. Tuần sau hệ thống sẽ tăng độ khó nhẹ để giữ tiến bộ.'}</p>
            <button class="btn btn-primary" onclick="App.navigate('${qualified ? '/rewards' : '/roadmap'}')">${qualified ? 'Nhận thưởng' : 'Ôn lại roadmap'}</button>
          </div>
        </div>
      </div>`;
  },

  analyzeBySkill(questions) {
    const map = {};
    questions.forEach(q => {
      map[q.skill] ||= { skill: q.skill, total: 0, correct: 0 };
      map[q.skill].total++;
    });
    this.answers.forEach(a => {
      map[a.skill].correct += a.correct ? 1 : 0;
    });
    return Object.values(map).map(s => ({ ...s, score: Math.round((s.correct / s.total) * 100) }));
  },

  renderEmpty() {
    return '<div class="container page-shell"><p class="empty-state">Bài kiểm tra này chưa có câu hỏi.</p></div>';
  },

  startTimer() {
    clearInterval(this.timer);
    this.timer = setInterval(() => {
      this.timeLeft--;
      if (this.timeLeft <= 0) {
        clearInterval(this.timer);
        this.currentQuestion = 999;
        this.nextQuestion();
        return;
      }
      const el = document.getElementById('quiz-timer');
      if (el) {
        const m = Math.floor(this.timeLeft / 60);
        const s = this.timeLeft % 60;
        el.textContent = `⏱ ${m}:${s.toString().padStart(2, '0')}`;
      }
    }, 1000);
  }
};
