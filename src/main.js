import './styles/main.css';

const app = document.querySelector('#app');

app.innerHTML = `
<div class="app-shell">

  <header class="topbar">
    <div class="brand">
      <div class="brand-icon">IC</div>
      <div>
        <h2>INTERACTIVE<span>CLASSROOM</span></h2>
        <small>ADVANCED LEARNING NETWORK</small>
      </div>
    </div>
    <div class="system-status">
      <span class="pulse"></span> SYSTEM ONLINE
    </div>
  </header>

  <main>
    <section class="hero">
      <div class="eyebrow">◈ NEXT GENERATION EDUCATION ◈</div>
      <h1>ENTER THE<br><span>LEARNING ARENA</span></h1>
      <p>One classroom. Unlimited possibilities.</p>
      <div class="hero-stats">
        <div><strong>250</strong><small>STUDENT CAPACITY</small></div>
        <div><strong>LIVE</strong><small>INTERACTION</small></div>
        <div><strong>24/7</strong><small>ACCESS</small></div>
      </div>
    </section>

    <section class="portal-section">
      <div class="section-heading">
        <span>01 / ACCESS PORTAL</span>
        <h2>Select Your Mission</h2>
      </div>

      <div class="portal-grid">

        <article class="portal student">
          <div class="portal-number">01</div>
          <div class="portal-icon">🎓</div>
          <h3>STUDENT</h3>
          <p>Join live lectures, answer challenges and earn points.</p>
          <button class="portal-btn" data-page="student">
            ENTER CLASSROOM ↗
          </button>
        </article>

        <article class="portal faculty">
          <div class="portal-number">02</div>
          <div class="portal-icon">🧑‍🏫</div>
          <h3>FACULTY</h3>
          <p>Control lectures, launch assessments and monitor progress.</p>
          <button class="portal-btn" data-page="faculty">
            COMMAND CENTRE ↗
          </button>
        </article>

        <article class="portal observer">
          <div class="portal-number">03</div>
          <div class="portal-icon">👁</div>
          <h3>STAFF OBSERVER</h3>
          <p>Observe teaching sessions and classroom performance.</p>
          <button class="portal-btn" data-page="observer">
            OBSERVE CLASS ↗
          </button>
        </article>

      </div>
    </section>

    <section class="workspace" id="workspace">
      <div class="workspace-inner">
        <div class="eyebrow">SYSTEM READY</div>
        <h2>YOUR CLASSROOM AWAITS</h2>
        <p>Select your access portal to continue.</p>
      </div>
    </section>

    <footer>
      <span>INTERACTIVE CLASSROOM © 2027</span>
      <span>POWERED BY MODERN WEB TECHNOLOGY</span>
    </footer>
  </main>
</div>
`;

const workspace = document.querySelector('#workspace');

function showPage(page) {
  const pages = {
    student: `
      <div class="eyebrow">STUDENT ACCESS / 01</div>
      <h2>JOIN YOUR CLASSROOM</h2>
      <p>Enter the session details provided by your faculty.</p>
      <form id="studentForm" class="access-form">
        <input id="classCode" placeholder="CLASSROOM CODE" required>
        <input id="registerNo" placeholder="REGISTER NUMBER" required>
        <button class="portal-btn" type="submit">REQUEST ACCESS ↗</button>
      </form>
      <p id="message" class="message"></p>
      <button class="back-btn" data-back>← BACK</button>
    `,
    faculty: `
      <div class="eyebrow">FACULTY ACCESS / 02</div>
      <h2>FACULTY COMMAND</h2>
      <p>Authorized faculty members only.</p>
      <form id="loginForm" class="access-form">
        <input type="email" placeholder="FACULTY EMAIL" required>
        <input type="password" placeholder="PASSWORD" required>
        <button class="portal-btn" type="submit">SECURE LOGIN ↗</button>
      </form>
      <p id="message" class="message"></p>
      <button class="back-btn" data-back>← BACK</button>
    `,
    observer: `
      <div class="eyebrow">OBSERVER ACCESS / 03</div>
      <h2>STAFF OBSERVATION</h2>
      <p>Authorized staff members only.</p>
      <form id="loginForm" class="access-form">
        <input type="email" placeholder="STAFF EMAIL" required>
        <input type="password" placeholder="PASSWORD" required>
        <button class="portal-btn" type="submit">ENTER OBSERVER PORTAL ↗</button>
      </form>
      <p id="message" class="message"></p>
      <button class="back-btn" data-back>← BACK</button>
    `
  };

  workspace.innerHTML = `
    <div class="workspace-inner">${pages[page]}</div>
  `;

  workspace.scrollIntoView({ behavior: 'smooth', block: 'center' });

  workspace.querySelector('[data-back]').onclick = () => {
    workspace.innerHTML = `
      <div class="workspace-inner">
        <div class="eyebrow">SYSTEM READY</div>
        <h2>YOUR CLASSROOM AWAITS</h2>
        <p>Select your access portal to continue.</p>
      </div>
    `;
  };

  const form = workspace.querySelector('form');

  form.onsubmit = (event) => {
    event.preventDefault();
    const message = workspace.querySelector('#message');

    message.textContent =
      'Interface ready. Secure Firebase connection is the next stage.';
  };
}

document.querySelectorAll('[data-page]').forEach(button => {
  button.addEventListener('click', () => {
    showPage(button.dataset.page);
  });
});
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    const swPath = `${import.meta.env.BASE_URL}sw.js`;

    navigator.serviceWorker.register(swPath)
      .then(() => console.log('Interactive Classroom is ready'))
      .catch(error => console.error('Service worker error:', error));
  });
}
