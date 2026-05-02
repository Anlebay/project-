// ============ COURSE DETAIL PAGE ============
const CourseDetailPage = {
  currentLesson: null,
  courseId: 1,

  render(id) {
    this.courseId = parseInt(id, 10) || 1;
    const course = COURSES.find(c => c.id === this.courseId) || COURSES[0];
    const teacher = TEACHERS.find(t => t.id === course.teacherId);
    const lessons = LESSONS.filter(l => l.courseId === course.id);
    this.currentLesson = lessons[0] || LESSONS[0];

    return `
      <div class="container page-shell">
        <div class="page-header animate-in">
          <button class="btn btn-secondary btn-sm" onclick="App.navigate('/courses')">← Quay lại</button>
          <h1 class="page-title">${course.name}</h1>
          <p class="page-subtitle">${course.description}</p>
        </div>
        <div class="detail-layout">
          <div>
            <div class="video-player" id="video-player">${this.renderLesson(this.currentLesson)}</div>
            <div class="video-info">
              <h2 class="video-title" id="video-title">${this.currentLesson.title}</h2>
              <div class="video-meta">
                <span>⏱ ${this.currentLesson.duration}</span>
                <span>🎯 Kỹ năng: ${this.currentLesson.skill}</span>
                <span>✅ Quiz ${this.currentLesson.questions.length} câu</span>
              </div>
              <div class="card teacher-profile-card">
                <div class="avatar avatar-lg"><img src="${teacher.avatar}" alt="${teacher.name}"></div>
                <div class="teacher-detail">
                  <h4>${teacher.name}</h4>
                  <p>${teacher.degree}</p>
                  <div class="teacher-badges">
                    <span class="badge badge-success">📈 +${teacher.outcome}% kết quả học tập</span>
                    <span class="badge badge-primary">⭐ ${teacher.rating}/5</span>
                  </div>
                </div>
              </div>
              <div class="notes-section">
                <h3>Ghi chú cá nhân</h3>
                <textarea class="textarea" placeholder="Viết lại bài học bằng lời của bạn..." id="lesson-notes" onchange="CourseDetailPage.saveNotes()">${localStorage.getItem('notes_' + this.courseId) || ''}</textarea>
              </div>
            </div>
          </div>
          <div class="card playlist-sidebar">
            <div class="playlist-title">Danh sách video ngắn</div>
            ${lessons.map(l => `
              <button class="playlist-item ${l.id === this.currentLesson.id ? 'active' : ''}" onclick="CourseDetailPage.playLesson(${l.id}, this)">
                <span class="item-num">${l.order}</span>
                <span class="item-title">${l.title}</span>
                <span class="item-duration">${l.duration}</span>
                ${l.completed ? '<span class="item-check">✓</span>' : ''}
              </button>`).join('')}
          </div>
        </div>
      </div>`;
  },

  renderLesson(lesson) {
    return `
      <div class="micro-video">
        <div class="micro-icon">🎬</div>
        <span class="video-duration">${lesson.duration}</span>
        <h3>${lesson.title}</h3>
        <p class="concept">${lesson.concept}</p>
        <p class="real-life">Ví dụ đời sống: ${lesson.realLife}</p>
        <button class="btn btn-primary" onclick="CourseDetailPage.completeLesson(${lesson.id})">Làm quiz sau video</button>
      </div>`;
  },

  playLesson(lessonId, element) {
    const lesson = LESSONS.find(l => l.id === lessonId);
    if (!lesson) return;
    this.currentLesson = lesson;
    document.getElementById('video-player').innerHTML = this.renderLesson(lesson);
    document.getElementById('video-title').textContent = lesson.title;
    document.querySelectorAll('.playlist-item').forEach(el => el.classList.remove('active'));
    element?.classList.add('active');
  },

  completeLesson(lessonId) {
    const lesson = LESSONS.find(l => l.id === lessonId);
    Components.toast(`Đã ghi nhận lần học đầu tiên cho "${lesson.title}".`, 'success');
    App.navigate('/quiz');
  },

  saveNotes() {
    const notes = document.getElementById('lesson-notes')?.value || '';
    localStorage.setItem('notes_' + this.courseId, notes);
    Components.toast('Đã lưu ghi chú.', 'success');
  }
};
