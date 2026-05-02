// ============ AI TUTOR PAGE ============
const AITutorPage = {
  messages: [],
  currentSubject: 'general',

  render() {
    if (this.messages.length === 0) this.messages.push({ text: AI_RESPONSES.default, isUser: false });
    const subjects = [
      { id: 'general', icon: '🤖', name: 'Tổng hợp' },
      { id: 'weak', icon: '🎯', name: 'Ôn điểm yếu' },
      { id: 'math', icon: '📈', name: 'Toán học' },
      { id: 'physics', icon: '⚡', name: 'Vật lý' },
      { id: 'reward', icon: '🎁', name: 'Luật thưởng' },
    ];

    return `
      <div class="chat-layout">
        <div class="chat-sidebar">
          <h3>Chọn chế độ</h3>
          <div class="subject-list">
            ${subjects.map(s => `
              <button class="subject-btn ${s.id === this.currentSubject ? 'active' : ''}" onclick="AITutorPage.selectSubject('${s.id}', this)">
                <span>${s.icon}</span><span>${s.name}</span>
              </button>`).join('')}
          </div>
          <hr>
          <h4>Gợi ý câu hỏi</h4>
          ${['Giải thích hàm số bằng ví dụ đời sống', 'Vì sao em yếu Điện học?', 'Làm sao để mở blind box?', 'Tạo kế hoạch ôn 15 phút'].map(s => `
            <button class="subject-btn suggestion" onclick="AITutorPage.sendMessage('${s}')">${s}</button>`).join('')}
        </div>
        <div class="chat-main">
          <div class="chat-header">
            <div class="ai-avatar">🤖</div>
            <div>
              <h4>EduViet AI Tutor</h4>
              <p>Online • Ưu tiên giải thích ngắn và có hành động tiếp theo</p>
            </div>
          </div>
          <div class="chat-messages" id="chat-messages">
            ${this.messages.map(m => Components.message(m.text, m.isUser)).join('')}
          </div>
          <div class="chat-input-area">
            <input type="text" class="input" id="chat-input" placeholder="Hỏi AI Tutor..." onkeydown="if(event.key==='Enter')AITutorPage.send()">
            <button class="btn btn-primary" onclick="AITutorPage.send()">Gửi</button>
          </div>
        </div>
      </div>`;
  },

  send() {
    const input = document.getElementById('chat-input');
    const text = input?.value?.trim();
    if (!text) return;
    input.value = '';
    this.sendMessage(text);
  },

  sendMessage(text) {
    this.messages.push({ text, isUser: true });
    const container = document.getElementById('chat-messages');
    if (container) {
      container.innerHTML += Components.message(text, true);
      container.innerHTML += '<div class="message ai" id="typing"><div class="msg-avatar">🤖</div><div class="msg-content"><div class="typing-indicator"><span></span><span></span><span></span></div></div></div>';
      container.scrollTop = container.scrollHeight;
    }

    setTimeout(() => {
      const response = this.getResponse(text);
      this.messages.push({ text: response, isUser: false });
      document.getElementById('typing')?.remove();
      if (container) {
        container.innerHTML += Components.message(response, false);
        container.scrollTop = container.scrollHeight;
      }
    }, 700);
  },

  getResponse(text) {
    const lower = text.toLowerCase();
    if (lower.includes('thưởng') || lower.includes('blind') || lower.includes('box')) return AI_RESPONSES.reward;
    if (lower.includes('yếu') || lower.includes('điện') || lower.includes('ôn')) return AI_RESPONSES.weak;
    if (lower.includes('hàm') || lower.includes('toán')) {
      return `**Hàm số** là một quy tắc biến đầu vào thành đầu ra.\n\nVí dụ: bạn đi xe công nghệ 4 km. App lấy số km làm đầu vào, rồi tính ra số tiền. Nếu số km tăng, giá thường tăng.\n\nHành động tiếp theo: xem video "Hàm số là gì?" rồi làm 2 câu quiz đầu tiên.`;
    }
    return `Câu hỏi hay. Mình sẽ trả lời theo 3 bước:\n- Nói ý chính trong 1 câu\n- Dùng ví dụ đời sống\n- Gợi ý bài tiếp theo để luyện\n\nVới câu "${text}", bạn có muốn mình giải thích theo môn Toán, Lý hay Văn?`;
  },

  selectSubject(id, element) {
    this.currentSubject = id;
    document.querySelectorAll('.subject-btn').forEach(b => b.classList.remove('active'));
    element?.classList.add('active');
    if (AI_RESPONSES[id]) this.sendMessage(id === 'weak' ? 'Vì sao em yếu Điện học?' : 'Làm sao để mở blind box?');
  }
};
