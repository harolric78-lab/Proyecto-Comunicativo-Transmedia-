
    /* ======================== PARTICLES BACKGROUND ======================== */
    (function particles() {
      const canvas = document.getElementById('particles');
      const ctx = canvas.getContext('2d');
      let width, height;
      let particles = [];

      function resize() {
        width = canvas.width = window.innerWidth;
        height = canvas.height = window.innerHeight;
      }
      window.addEventListener('resize', resize);
      resize();

      class Particle {
        constructor() {
          this.x = Math.random() * width;
          this.y = Math.random() * height;
          this.vx = (Math.random() - 0.5) * 0.35;
          this.vy = (Math.random() - 0.5) * 0.35;
          this.size = Math.random() * 2 + 1;
          const base = Math.random() > 0.5 ? 'rgba(0, 243, 255,' : 'rgba(168, 85, 247,';
          this.alpha = Math.random() * 0.5 + 0.15;
          this.color = base + this.alpha + ')';
        }
        update() {
          this.x += this.vx;
          this.y += this.vy;
          if (this.x < 0 || this.x > width) this.vx *= -1;
          if (this.y < 0 || this.y > height) this.vy *= -1;
        }
        draw() {
          ctx.beginPath();
          ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
          ctx.fillStyle = this.color;
          ctx.fill();
        }
      }

      for (let i = 0; i < 75; i++) particles.push(new Particle());

      let mouse = { x: null, y: null };
      window.addEventListener('mousemove', e => { mouse.x = e.clientX; mouse.y = e.clientY; });
      window.addEventListener('mouseout', () => { mouse.x = null; mouse.y = null; });

      function animate() {
        ctx.clearRect(0, 0, width, height);
        particles.forEach(p => {
          p.update();
          p.draw();
          if (mouse.x != null) {
            const dx = mouse.x - p.x, dy = mouse.y - p.y;
            const dist = Math.hypot(dx, dy);
            if (dist < 150) {
              const force = (150 - dist) / 150;
              p.x -= dx * force * 0.02;
              p.y -= dy * force * 0.02;
            }
          }
        });
        for (let i = 0; i < particles.length; i++) {
          for (let j = i + 1; j < particles.length; j++) {
            const d = Math.hypot(particles[i].x - particles[j].x, particles[i].y - particles[j].y);
            if (d < 120) {
              ctx.beginPath();
              ctx.strokeStyle = `rgba(0, 243, 255, ${0.08 * (1 - d / 120)})`;
              ctx.lineWidth = 1;
              ctx.moveTo(particles[i].x, particles[i].y);
              ctx.lineTo(particles[j].x, particles[j].y);
              ctx.stroke();
            }
          }
        }
        requestAnimationFrame(animate);
      }
      animate();
    })();

    /* ======================== QUIZ DATA ======================== */
    const questions = [
      {
        q: "Â¿CuÃ¡nto tiempo pasas al dÃ­a en redes sociales?",
        options: [
          { t: "Menos de 30 minutos", p: 0 },
          { t: "Entre 30 min y 1 hora", p: 1 },
          { t: "Entre 1 y 3 horas", p: 2 },
          { t: "MÃ¡s de 3 horas", p: 3 }
        ]
      },
      {
        q: "Â¿Con quÃ© frecuencia ves vÃ­deos recomendados?",
        options: [
          { t: "Rara vez, busco lo que quiero", p: 0 },
          { t: "Ocasionalmente", p: 1 },
          { t: "Frecuentemente", p: 2 },
          { t: "Siempre, me dejo llevar", p: 3 }
        ]
      },
      {
        q: "Â¿CuÃ¡ntas veces compras algo despuÃ©s de verlo online?",
        options: [
          { t: "Nunca, solo si lo busquÃ©", p: 0 },
          { t: "Pocas veces", p: 1 },
          { t: "Varias veces", p: 2 },
          { t: "Siempre que me lo sugieren", p: 3 }
        ]
      },
      {
        q: "Â¿Descubres mÃºsica mediante recomendaciones?",
        options: [
          { t: "No, busco mis propios artistas", p: 0 },
          { t: "A veces", p: 1 },
          { t: "Frecuentemente", p: 2 },
          { t: "SÃ³lo escucho lo que me recomiendan", p: 3 }
        ]
      },
      {
        q: "Â¿Lees noticias sugeridas por plataformas?",
        options: [
          { t: "Busco fuentes directamente", p: 0 },
          { t: "Ocasionalmente", p: 1 },
          { t: "SÃ­, seguido", p: 2 },
          { t: "Es mi Ãºnica fuente", p: 3 }
        ]
      },
      {
        q: "Â¿Te cuesta dejar de hacer scroll?",
        options: [
          { t: "Puedo parar cuando quiero", p: 0 },
          { t: "A veces me distraigo", p: 1 },
          { t: "Me cuesta parar", p: 2 },
          { t: "Pierdo la nociÃ³n del tiempo", p: 3 }
        ]
      },
      {
        q: "Â¿Buscas contenido o esperas recomendaciones?",
        options: [
          { t: "Siempre busco activamente", p: 0 },
          { t: "Busco y veo recomendaciones", p: 1 },
          { t: "MÃ¡s recomendaciones que bÃºsqueda", p: 2 },
          { t: "Espero a que el feed me lo sirva", p: 3 }
        ]
      },
      {
        q: "Â¿Sueles terminar viendo algo distinto a lo que buscabas?",
        options: [
          { t: "Nunca", p: 0 },
          { t: "Rara vez", p: 1 },
          { t: "Frecuentemente", p: 2 },
          { t: "Siempre", p: 3 }
        ]
      },
      {
        q: "Â¿CuÃ¡nto confÃ­as en las recomendaciones automÃ¡ticas?",
        options: [
          { t: "Nada, las ignoro", p: 0 },
          { t: "Un poco", p: 1 },
          { t: "Bastante", p: 2 },
          { t: "Completamente", p: 3 }
        ]
      },
      {
        q: "Â¿CuÃ¡nto influyen las redes en tus decisiones de compra?",
        options: [
          { t: "Para nada", p: 0 },
          { t: "Un poco", p: 1 },
          { t: "Bastante", p: 2 },
          { t: "MuchÃ­simo", p: 3 }
        ]
      }
    ];

    /* ======================== STATE ======================== */
    const state = {
      current: 0,
      answers: new Array(questions.length).fill(null),
      score: 0
    };

    /* ======================== DOM ELEMENTS ======================== */
    const elQCurrent = document.getElementById('q-current');
    const elQTotal = document.getElementById('q-total');
    const elProgress = document.getElementById('progress-bar');
    const elQuizQuestion = document.getElementById('quiz-question');
    const elQuizOptions = document.getElementById('quiz-options');
    const elBtnNext = document.getElementById('btn-next');
    const elBtnStart = document.getElementById('btn-start');
    const elBtnStartBottom = document.getElementById('btn-start-bottom');
    const elBtnRestart = document.getElementById('btn-restart');
    const elQuizCard = document.getElementById('quiz-card');
    const elResultView = document.getElementById('result-view');

    elQTotal.textContent = questions.length;

    /* ======================== NAVIGATION ======================== */
    function goToSimulator() {
      document.getElementById('simulator').scrollIntoView({ behavior: 'smooth' });
      renderQuestion();
    }

    elBtnStart.addEventListener('click', goToSimulator);
    elBtnStartBottom.addEventListener('click', goToSimulator);

    /* ======================== QUIZ RENDER ======================== */
    function renderQuestion() {
      const q = questions[state.current];
      elQCurrent.textContent = state.current + 1;
      elQuizQuestion.textContent = q.q;
      elProgress.style.width = ((state.current) / questions.length * 100) + '%';
      elQuizOptions.innerHTML = '';
      elBtnNext.classList.remove('ready');
      elBtnNext.disabled = true;

      q.options.forEach((opt, i) => {
        const div = document.createElement('div');
        div.className = 'option';
        div.innerHTML = `
          <input type="radio" name="q${state.current}" value="${i}" />
          <div class="option-ring"></div>
          <span>${opt.t}</span>
        `;
        div.addEventListener('click', () => {
          const input = div.querySelector('input');
          input.checked = true;
          document.querySelectorAll('#quiz-options .option').forEach(o => o.classList.remove('selected'));
          div.classList.add('selected');
          state.answers[state.current] = i;
          elBtnNext.classList.add('ready');
          elBtnNext.disabled = false;
        });
        elQuizOptions.appendChild(div);
      });
    }

    elBtnNext.addEventListener('click', () => {
      if (state.current < questions.length - 1) {
        elQuizCard.classList.add('exit');
        setTimeout(() => {
          elQuizCard.classList.remove('exit');
          state.current++;
          renderQuestion();
        }, 400);
      } else {
        finishQuiz();
      }
    });

    /* ======================== SCORING ======================== */
    function finishQuiz() {
      let score = 0;
      state.answers.forEach((ans, i) => {
        if (ans != null) score += questions[i].options[ans].p;
      });
      state.score = score;

      const max = questions.length * 3;
      const pct = Math.round((score / max) * 100);

      showResult(pct, score);
    }

    function showResult(pct, score) {
      let profile, title, desc, icon, tipKey;

      if (pct <= 33) {
        profile = 'EXPLORADOR DIGITAL';
        title = 'Explorador Digital';
        desc = 'Mantienes un alto grado de control sobre tu experiencia digital. Buscas activamente lo que te interesa y no te dejas llevar ciegamente por lo que el algoritmo te sirve.';
        icon = 'ðŸ§­';
        tipKey = 'explorer';
      } else if (pct <= 66) {
        profile = 'USUARIO INFLUENCIADO';
        title = 'Usuario Influenciado';
        desc = 'Los algoritmos participan activamente en tus decisiones online. Tienes momentos de autonomÃ­a, pero las recomendaciones moldean gran parte de lo que ves, escuchas y compras.';
        icon = 'ðŸ“±';
        tipKey = 'influenced';
      } else {
        profile = 'DEPENDIENTE DEL FEED';
        title = 'Dependiente del Feed';
        desc = 'La mayorÃ­a de tu consumo digital estÃ¡ guiado por sistemas de recomendaciÃ³n. El algoritmo decide gran parte de tu atenciÃ³n, tus compras e incluso lo que crees.';
        icon = 'ðŸ”—';
        tipKey = 'dependent';
      }

      elQuizCard.style.display = 'none';
      elResultView.classList.remove('hidden');

      document.getElementById('profile-name').textContent = profile;
      document.getElementById('profile-subtitle').textContent = "Resultado basado en tus respuestas al cuestionario.";
      document.getElementById('profile-icon').textContent = icon;
      document.getElementById('profile-title').textContent = title;
      document.getElementById('profile-desc').textContent = desc;
      document.getElementById('influence-pct').textContent = pct + '%';
      document.getElementById('influence-ring').style.setProperty('--ring-deg', (pct * 3.6) + 'deg');

      const tipsMap = {
        explorer: [
          { h: "MantÃ©n la bÃºsqueda activa", p: "Sigue eligiendo quÃ© consumir en lugar de esperar a que el feed lo decida por ti." },
          { h: "Diversifica tus fuentes", p: "No te limites a una sola plataforma; busca perspectivas distintas." }
        ],
        influenced: [
          { h: "Limpia tu historial de sugerencias", p: "Borra periÃ³dicamente el historial de recomendaciones para reiniciar el algoritmo." },
          { h: "Establece horarios de consumo", p: "Define cuÃ¡ndo y cuÃ¡nto tiempo pasas en redes para evitar el scroll infinito." },
          { h: "Busca antes de comprar", p: "Compara opiniones externas antes de comprar algo que te apareciÃ³ como anuncio." }
        ],
        dependent: [
          { h: "Rastrea tu tiempo de pantalla", p: "Usa herramientas de bienestar digital para ver cuÃ¡nto tiempo pasas en cada aplicaciÃ³n." },
          { h: "Rompe la burbuja informativa", p: "Sigue fuentes con las que no estÃ¡s de acuerdo para ampliar tu perspectiva." },
          { h: "Desactiva notificaciones no esenciales", p: "Reduce los estÃ­mulos que te atraen de vuelta al feed constantemente." }
        ]
      };

      const tipsGrid = document.getElementById('tips-grid');
      tipsGrid.innerHTML = tipsMap[tipKey].map(tip => `
        <div class="tip-card">
          <div class="tip-icon">ðŸ’¡</div>
          <div class="tip-content">
            <h4>${tip.h}</h4>
            <p>${tip.p}</p>
          </div>
        </div>
      `).join('');

      elResultView.scrollIntoView({ behavior: 'smooth' });
    }

    elBtnRestart.addEventListener('click', () => {
      state.current = 0;
      state.answers.fill(null);
      state.score = 0;
      elProgress.style.width = '0%';
      elQuizCard.style.display = 'block';
      elResultView.classList.add('hidden');
      elQuizCard.classList.remove('exit');
      renderQuestion();
      elQuizCard.scrollIntoView({ behavior: 'smooth' });
    });

  
