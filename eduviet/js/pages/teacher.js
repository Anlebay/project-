// ============ TEACHER MARKETPLACE PREVIEW ============
const TeacherPage = {
  render() {
    return `
      <div class="container page-shell">
        <div class="page-header animate-in">
          <h1 class="page-title">👩‍🏫 Marketplace giáo viên</h1>
          <p class="page-subtitle">Pha dài hạn sau product-market fit: giáo viên upload nội dung, nhưng xếp hạng dựa trên kết quả học tập, completion và retention thay vì view/like.</p>
        </div>
        <div class="dashboard-grid">
          ${Components.statCard('📈', 'Kết quả', 'Ưu tiên tăng điểm thật')}
          ${Components.statCard('✅', 'Hoàn thành', 'Không chạy theo view')}
          ${Components.statCard('🛡️', 'Kiểm duyệt', 'Chất lượng & an toàn')}
          ${Components.statCard('🔁', 'Retention', 'Bài học giữ được học sinh')}
        </div>
        <div class="teachers-scroll">
          ${TEACHERS.map(t => Components.teacherCard(t)).join('')}
        </div>
        <div class="card form-section">
          <h3>Khung kiểm duyệt nội dung</h3>
          <div class="form-grid">
            <div class="input-group"><label>Tên bài học</label><input class="input" placeholder="VD: Điện trở qua ví dụ vòi nước"></div>
            <div class="input-group"><label>Kỹ năng đo được</label><input class="input" placeholder="VD: Điện học - định luật Ohm"></div>
            <div class="input-group"><label>Độ dài video</label><select class="select"><option>30-60 giây</option><option>60-90 giây</option></select></div>
            <div class="input-group"><label>Quiz sau video</label><select class="select"><option>1 câu</option><option>2 câu</option><option>3 câu</option></select></div>
          </div>
          <div class="input-group" style="margin-top:16px">
            <label>Ví dụ đời sống</label>
            <textarea class="textarea" placeholder="Mô tả ví dụ giúp học sinh hiểu nhanh hơn..."></textarea>
          </div>
          <button class="btn btn-primary" style="margin-top:16px" onclick="Components.toast('Tính năng này thuộc Phase 4.', 'info')">Gửi duyệt</button>
        </div>
      </div>`;
  }
};
