// ============ COURSES PAGE ============
const CoursesPage = {
  render() {
    return `
      <div class="container page-shell">
        <div class="page-header animate-in">
          <h1 class="page-title">📚 Thư viện bài học ngắn</h1>
          <p class="page-subtitle">Mỗi bài học giải thích một khái niệm bằng ví dụ đời sống, sau đó có quiz 1-3 câu để đo hiểu thật.</p>
        </div>
        <div class="filters-bar">
          <div class="search-box">
            <input type="text" class="input" placeholder="Tìm bài học hoặc môn..." id="search-input" oninput="CoursesPage.filter()">
          </div>
          <select class="select" id="grade-filter" onchange="CoursesPage.filter()">
            <option value="all">Tất cả lớp</option>
            <option value="Lớp 10">Lớp 10</option>
            <option value="Lớp 11">Lớp 11</option>
            <option value="Lớp 12">Lớp 12</option>
          </select>
          <select class="select" id="subject-filter" onchange="CoursesPage.filter()">
            <option value="all">Tất cả môn</option>
            <option value="Toán học">Toán học</option>
            <option value="Vật lý">Vật lý</option>
            <option value="Hóa học">Hóa học</option>
            <option value="Ngữ văn">Ngữ văn</option>
            <option value="Tiếng Anh">Tiếng Anh</option>
          </select>
        </div>
        <div class="courses-grid" id="courses-list">
          ${COURSES.map(c => Components.courseCard(c)).join('')}
        </div>
      </div>`;
  },

  filter() {
    const search = document.getElementById('search-input')?.value.toLowerCase() || '';
    const grade = document.getElementById('grade-filter')?.value || 'all';
    const subject = document.getElementById('subject-filter')?.value || 'all';
    const filtered = COURSES.filter(c => {
      const matchText = c.name.toLowerCase().includes(search) || c.subject.toLowerCase().includes(search) || c.description.toLowerCase().includes(search);
      return matchText && (grade === 'all' || c.grade.includes(grade)) && (subject === 'all' || c.subject === subject);
    });
    const list = document.getElementById('courses-list');
    if (!list) return;
    list.innerHTML = filtered.length
      ? filtered.map(c => Components.courseCard(c)).join('')
      : '<p class="empty-state">Không tìm thấy bài học phù hợp.</p>';
  }
};
