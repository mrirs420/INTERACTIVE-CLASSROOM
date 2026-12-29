(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n).catch(()=>{})}})();var e=document.querySelector(`#app`);e.innerHTML=`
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
`;var t=document.querySelector(`#workspace`);document.querySelectorAll(`[data-page]`).forEach(e=>{e.addEventListener(`click`,()=>{{t.innerHTML=`
    <div class="workspace-inner">${{student:`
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
    `,faculty:`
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
    `,observer:`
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
    `}[e.dataset.page]}</div>
  `,t.scrollIntoView({behavior:`smooth`,block:`center`}),t.querySelector(`[data-back]`).onclick=()=>{t.innerHTML=`
      <div class="workspace-inner">
        <div class="eyebrow">SYSTEM READY</div>
        <h2>YOUR CLASSROOM AWAITS</h2>
        <p>Select your access portal to continue.</p>
      </div>
    `};let n=t.querySelector(`form`);n.onsubmit=e=>{e.preventDefault();let n=t.querySelector(`#message`);n.textContent=`Interface ready. Secure Firebase connection is the next stage.`}}})}),`serviceWorker`in navigator&&window.addEventListener(`load`,()=>{navigator.serviceWorker.register(`/INTERACTIVE-CLASSROOM/sw.js`).then(()=>console.log(`Interactive Classroom is ready`)).catch(e=>console.error(`Service worker error:`,e))});