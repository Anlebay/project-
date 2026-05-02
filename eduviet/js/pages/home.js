// ============ PRODUCT PAGES ============
const HomePage = {
  render() {
    return `
      <section class="hero">
        <div class="container">
          <div class="hero-grid">
            <div class="hero-content animate-in">
              <div class="hero-badge">🚀 MVP học tập AI cho học sinh Việt Nam</div>
              <h1 class="hero-title">Học nhanh hơn.<br>Tiến bộ đo được.</h1>
              <p class="hero-desc">EduViet kết hợp video 30-60 giây, quiz ngay sau bài học, lộ trình tuần, AI feedback và phần thưởng dài hạn. Học sinh ở lại vì phần thưởng, nhưng tiến bộ vì hệ thống buộc học đúng cách.</p>
              <div class="hero-cta">
                <button class="btn btn-primary btn-lg" onclick="App.navigate('/roadmap')">Bắt đầu lộ trình</button>
                <button class="btn btn-secondary btn-lg" onclick="App.navigate('/parent')">Xem phụ huynh</button>
              </div>
            </div>
            <div class="hero-visual">
              <div class="phone-mock">
                <div class="phone-top">
                  <span>Minh Anh</span>
                  <strong>Lv.${STUDENT.level}</strong>
                </div>
                <div class="lesson-preview">
                  <span class="preview-icon">📈</span>
                  <h3>Hàm số là gì?</h3>
                  <p>Giá xe công nghệ tăng theo số km bạn đi.</p>
                  <div class="video-chip">00:52 • Quiz 2 câu</div>
                </div>
                <div class="reward-strip">
                  <span>🎁 Blind box</span>
                  <strong>${STUDENT.weeklyScore}%</strong>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section class="stats-section">
        <div class="container">
          <div class="stats-grid">
            ${Components.statCard('🗓️', `${STUDENT.weeklyCompletion}%`, 'Hoàn thành tuần')}
            ${Components.statCard('🎯', `${STUDENT.weeklyScore}%`, 'Điểm kiểm tra')}
            ${Components.statCard('🔥', `${STUDENT.streak} ngày`, 'Chuỗi học')}
            ${Components.statCard('🎟️', STUDENT.tickets, 'Vé raffle')}
          </div>
        </div>
      </section>

      ${this.roadmap(true)}
      ${this.rewards(true)}
      ${this.parent(true)}`;
  },

  roadmap(isSection = false) {
    return `
      <section class="${isSection ? 'section' : 'container page-shell'}">
        <div class="container-inner">
          <div class="section-header">
            <div>
              <h2 class="section-title">Lộ trình tuần<span class="dot">.</span></h2>
              <p class="section-subtitle">5-7 bài ngắn mỗi tuần, có quiz ngay sau video và kiểm tra cuối tuần.</p>
            </div>
            <button class="btn btn-secondary btn-sm" onclick="App.navigate('/quiz')">Kiểm tra tuần</button>
          </div>
          <div class="roadmap-layout">
            <div class="roadmap-list">
              ${ROADMAP.map(item => Components.lessonCard(item)).join('')}
            </div>
            <div class="card insight-card">
              <h3>AI feedback sau kiểm tra</h3>
              <p>Điểm yếu hiện tại là <strong>Điện học</strong>. Hệ thống đề xuất ôn lại bài dòng điện, làm chậm 3 câu luyện tập và chỉ tính điểm lần làm đầu tiên.</p>
              <div class="insight-actions">
                <button class="btn btn-primary btn-sm" onclick="App.navigate('/course/2')">Ôn điểm yếu</button>
                <button class="btn btn-secondary btn-sm" onclick="App.navigate('/ai-tutor')">Hỏi AI</button>
              </div>
            </div>
          </div>
        </div>
      </section>`;
  },

  rewards(isSection = false) {
    const finalChance = Math.min(REWARDS.monthly.cap, REWARDS.monthly.baseChance + STUDENT.boostPercent + Math.round(STUDENT.consistency / 20));
    const qualified = STUDENT.weeklyCompletion >= 85 && STUDENT.weeklyScore >= 70;
    return `
      <section class="${isSection ? 'section reward-band' : 'container page-shell'}">
        <div class="container-inner">
          <div class="section-header">
            <div>
              <h2 class="section-title">Hệ thống thưởng công bằng<span class="dot">.</span></h2>
              <p class="section-subtitle">Phần thưởng lớn giới hạn theo tháng, phân phối bằng vé raffle thay vì đổi thưởng chắc chắn.</p>
            </div>
            <span class="badge ${qualified ? 'badge-success' : 'badge-warning'}">${qualified ? 'Đủ điều kiện mở hộp' : 'Cần đạt 70%'}</span>
          </div>
          <div class="reward-grid">
            <div class="card reward-card">
              <h3>Blind box tuần</h3>
              <p>Chỉ mở khi hoàn thành roadmap và đạt ngưỡng chất lượng.</p>
              <div class="reward-tiers">${REWARDS.blindBox.map(t => Components.rewardTier(t)).join('')}</div>
              <button class="btn btn-primary" onclick="HomePage.openBox(${qualified})">Mở blind box</button>
            </div>
            <div class="card reward-card">
              <h3>${REWARDS.monthly.name}</h3>
              <div class="fragment-ring">
                <strong>${STUDENT.fragments}/${REWARDS.monthly.fragmentsNeeded}</strong>
                <span>mảnh ghép</span>
              </div>
              <p>Mỗi mảnh có thể giữ để sưu tầm hoặc chuyển thành +2% cơ hội, tối đa ${REWARDS.monthly.cap}%.</p>
              <div class="ticket-panel">
                <span>Cơ hội hiện tại</span>
                <strong>${finalChance}%</strong>
              </div>
              <div class="ticket-panel">
                <span>Vé của bạn / tổng pool</span>
                <strong>${STUDENT.tickets}/${REWARDS.monthly.ticketPool}</strong>
              </div>
            </div>
            <div class="card reward-card">
              <h3>Chống gian lận</h3>
              <ul class="check-list">
                <li>Chỉ lần làm quiz đầu tiên được tính thưởng.</li>
                <li>Phát hiện trả lời quá nhanh và mẫu điểm bất thường.</li>
                <li>Điểm thưởng dựa trên chất lượng, không dựa trên số lượng cày.</li>
                <li>Giới hạn tài khoản bằng thiết bị/IP trong pha mở rộng.</li>
              </ul>
            </div>
          </div>
        </div>
      </section>`;
  },

  parent(isSection = false) {
    return `
      <section class="${isSection ? 'section' : 'container page-shell'}">
        <div class="container-inner">
          <div class="section-header">
            <div>
              <h2 class="section-title">Dashboard phụ huynh<span class="dot">.</span></h2>
              <p class="section-subtitle">Tập trung vào tiến bộ và sự công nhận cảm xúc, không xếp hạng phụ huynh.</p>
            </div>
            <button class="btn btn-secondary btn-sm" onclick="Components.toast('Báo cáo PDF sẽ có trong Phase 2', 'info')">Xuất báo cáo</button>
          </div>
          <div class="parent-grid">
            <div class="card progress-card">
              <h3>Báo cáo tiến bộ</h3>
              <div class="trend">${STUDENT.accuracyTrend.map(v => `<span style="height:${v}%"></span>`).join('')}</div>
              <p>Độ chính xác tăng từ <strong>${STUDENT.accuracyTrend[0]}%</strong> lên <strong>${STUDENT.accuracyTrend.at(-1)}%</strong> trong 6 tuần.</p>
            </div>
            <div class="card progress-card">
              <h3>Kỹ năng</h3>
              ${SKILLS.map(s => Components.skillBar(s)).join('')}
            </div>
            <div class="card progress-card">
              <h3>Gợi ý phụ huynh</h3>
              <p>Tuần này hãy khen Minh Anh vì giữ chuỗi học ${STUDENT.streak} ngày và hỏi con giải thích lại bài "dòng điện giống dòng nước" bằng lời của con.</p>
              <div class="recognition-note">Công nhận nỗ lực trước, điểm số sau.</div>
            </div>
          </div>
        </div>
      </section>`;
  },

  openBox(qualified) {
    if (!qualified) {
      Components.toast('Cần hoàn thành roadmap và đạt ít nhất 70% kiểm tra tuần.', 'warning');
      return;
    }
    Components.toast('Bạn nhận Rare: +1 lượt gợi ý AI và +1 vé raffle!', 'success');
  }
};
