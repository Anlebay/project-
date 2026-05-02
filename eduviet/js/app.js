// ============ MAIN APP - SPA ROUTER ============
const App = {
  init() {
    window.addEventListener('hashchange', () => this.route());
    window.addEventListener('scroll', () => {
      document.getElementById('navbar')?.classList.toggle('scrolled', window.scrollY > 50);
    });
    document.getElementById('nav-toggle')?.addEventListener('click', () => {
      document.getElementById('nav-links')?.classList.toggle('open');
    });
    this.route();
  },

  navigate(path) {
    window.location.hash = path;
  },

  route() {
    const hash = window.location.hash.slice(1) || '/';
    const app = document.getElementById('app');
    if (!app) return;

    const parts = hash.split('/').filter(Boolean);
    const page = parts[0] || 'home';
    const param = parts[1] || null;

    document.querySelectorAll('.nav-link').forEach(link => {
      const p = link.dataset.page;
      link.classList.toggle('active',
        (page === 'home' && p === 'home') ||
        (page === 'roadmap' && p === 'roadmap') ||
        ((page === 'courses' || page === 'course') && p === 'courses') ||
        (page === 'quiz' && p === 'quiz') ||
        (page === 'rewards' && p === 'rewards') ||
        (page === 'parent' && p === 'parent') ||
        (page === 'ai-tutor' && p === 'ai-tutor')
      );
    });

    document.getElementById('nav-links')?.classList.remove('open');

    const pages = {
      home: () => HomePage.render(),
      roadmap: () => HomePage.roadmap(),
      courses: () => CoursesPage.render(),
      course: () => CourseDetailPage.render(param),
      quiz: () => QuizPage.render(),
      rewards: () => HomePage.rewards(),
      parent: () => HomePage.parent(),
      'ai-tutor': () => AITutorPage.render(),
      teacher: () => TeacherPage.render(),
    };

    app.innerHTML = (pages[page] || pages.home)();
    window.scrollTo({ top: 0, behavior: 'smooth' });

    const footer = document.getElementById('footer');
    if (footer) footer.style.display = page === 'ai-tutor' ? 'none' : 'block';
  }
};

document.addEventListener('DOMContentLoaded', () => App.init());
