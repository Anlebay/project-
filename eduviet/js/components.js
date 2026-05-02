// ============ REUSABLE COMPONENTS ============
const Components = {
  escape(text = '') {
    return String(text)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#039;');
  },

  courseCard(course) {
    const teacher = TEACHERS.find(t => t.id === course.teacherId);
    return `
      <button class="card course-card" onclick="App.navigate('/course/${course.id}')">
        <div class="course-thumb">
          <div class="thumb-placeholder">${course.thumbnail}</div>
          <div class="course-overlay"><span class="play-btn">▶</span></div>
        </div>
        <div class="course-info">
          <div class="course-meta">
            <span class="badge badge-primary">${course.grade}</span>
            <span class="badge ${course.price === 'Premium' ? 'badge-warning' : 'badge-success'}">${course.price}</span>
          </div>
          <h3 class="course-name">${course.name}</h3>
          <p class="course-desc">${course.description}</p>
          <div class="course-teacher">
            <img src="${teacher?.avatar || ''}" alt="${teacher?.name || 'Giáo viên'}">
            <span>${teacher?.name || 'Giáo viên EduViet'}</span>
          </div>
        </div>
        <div class="course-footer">
          <span>🎬 ${course.lessons} video ngắn</span>
          <span>${this.stars(course.rating)}</span>
        </div>
      </button>`;
  },

  lessonCard(item) {
    const lesson = LESSONS.find(l => l.id === item.lessonId);
    const statusMap = { done: 'Hoàn thành', next: 'Hôm nay', locked: 'Sắp mở' };
    return `
      <div class="roadmap-item ${item.status}">
        <div class="roadmap-day">${item.day}</div>
        <div class="roadmap-main">
          <h4>${item.label || lesson.title}</h4>
          <p>${lesson.skill} • ${lesson.duration} • ${lesson.realLife}</p>
          <div class="mini-progress"><span style="width:${item.status === 'done' ? lesson.score : 0}%"></span></div>
        </div>
        <span class="badge ${item.status === 'done' ? 'badge-success' : item.status === 'next' ? 'badge-warning' : 'badge-muted'}">${statusMap[item.status]}</span>
      </div>`;
  },

  teacherCard(teacher) {
    return `
      <div class="card teacher-card">
        <div class="avatar avatar-lg"><img src="${teacher.avatar}" alt="${teacher.name}"></div>
        <h4 class="teacher-name">${teacher.name}</h4>
        <p class="teacher-subject">${teacher.subject}</p>
        <p class="teacher-school">${teacher.school}</p>
        <div class="teacher-stats-row">
          <span>📈 +${teacher.outcome}% tiến bộ</span>
          <span>🎬 ${teacher.videos} video</span>
        </div>
      </div>`;
  },

  quizCard(quiz) {
    const diffColor = quiz.difficulty === 'Dễ' ? 'success' : quiz.difficulty === 'Khó' ? 'error' : 'warning';
    return `
      <div class="card quiz-card">
        <div class="quiz-card-header">
          <span class="quiz-subject">${quiz.icon}</span>
          <span class="badge badge-${diffColor}">${quiz.difficulty}</span>
        </div>
        <h3>${quiz.title}</h3>
        <p>${quiz.description}</p>
        <div class="quiz-info">
          <span>❓ ${quiz.questions} câu</span>
          <span>⏱ ${quiz.duration} phút</span>
          <span>🎯 Ngưỡng ${quiz.threshold}%</span>
        </div>
        <button class="btn btn-primary" onclick="QuizPage.startQuiz(${quiz.id})">Làm bài</button>
      </div>`;
  },

  skillBar(skill) {
    const badge = skill.status === 'weak' ? 'badge-error' : skill.status === 'strength' ? 'badge-success' : 'badge-primary';
    const label = skill.status === 'weak' ? 'Cần ôn' : skill.status === 'strength' ? 'Thế mạnh' : 'Ổn định';
    return `
      <div class="skill-row">
        <div>
          <strong>${skill.name}</strong>
          <span class="badge ${badge}">${label}</span>
        </div>
        <div class="skill-meter"><span style="width:${skill.score}%"></span></div>
        <span>${skill.score}%</span>
      </div>`;
  },

  rewardTier(tier) {
    const cls = tier.tier.toLowerCase();
    return `
      <div class="reward-tier ${cls}">
        <strong>${tier.tier}</strong>
        <span>${tier.chance}%</span>
        <p>${tier.reward}</p>
      </div>`;
  },

  statCard(icon, number, label) {
    return `
      <div class="stat-card">
        <div class="stat-icon">${icon}</div>
        <div class="stat-number">${number}</div>
        <div class="stat-label">${label}</div>
      </div>`;
  },

  stars(rating) {
    return '★★★★★'.split('').map((s, i) => `<span class="star ${i < Math.round(rating) ? 'filled' : ''}">${s}</span>`).join('');
  },

  toast(message, type = 'info') {
    const container = document.getElementById('toast-container');
    if (!container) return;
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    toast.textContent = message;
    container.appendChild(toast);
    setTimeout(() => toast.remove(), 3000);
  },

  message(text, isUser = false) {
    const safe = this.formatMarkdown(this.escape(text));
    return `
      <div class="message ${isUser ? 'user' : 'ai'}">
        <div class="msg-avatar">${isUser ? '👤' : '🤖'}</div>
        <div class="msg-content">${safe}</div>
      </div>`;
  },

  formatMarkdown(text) {
    return text
      .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
      .replace(/\n/g, '<br>')
      .replace(/- (.*?)(<br>|$)/g, '• $1$2');
  }
};
