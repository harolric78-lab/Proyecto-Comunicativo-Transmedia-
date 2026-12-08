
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
        q: "¿Cuánto tiempo pasas al día en redes sociales?",
        options: [
          { t: "Menos de 30 minutos", p: 0 },
          { t: "Entre 30 min y 1 hora", p: 1 },
          { t: "Entre 1 y 3 horas", p: 2 },
          { t: "Más de 3 horas", p: 3 }
        ]
      },
      {
        q: "¿Con qué frecuencia ves vídeos recomendados?",
        options: [
          { t: "Rara vez, busco lo que quiero", p: 0 },
          { t: "Ocasionalmente", p: 1 },
          { t: "Frecuentemente", p: 2 },
          { t: "Siempre, me dejo llevar", p: 3 }
        ]
      },
      {
        q: "¿Cuántas veces compras algo después de verlo online?",
        options: [
          { t: "Nunca, solo si lo busqué", p: 0 },
          { t: "Pocas veces", p: 1 },
          { t: "Varias veces", p: 2 },
          { t: "Siempre que me lo sugieren", p: 3 }
        ]
      },
      {
        q: "¿Descubres música mediante recomendaciones?",
        options: [
          { t: "No, busco mis propios artistas", p: 0 },
          { t: "A veces", p: 1 },
          { t: "Frecuentemente", p: 2 },
          { t: "Sólo escucho lo que me recomiendan", p: 3 }
        ]
      },
      {
        q: "¿Lees noticias sugeridas por plataformas?",
        options: [
          { t: "Busco fuentes directamente", p: 0 },
          { t: "Ocasionalmente", p: 1 },
          { t: "Sí, seguido", p: 2 },
          { t: "Es mi única fuente", p: 3 }
        ]
      },
      {
        q: "¿Te cuesta dejar de hacer scroll?",
        options: [
          { t: "Puedo parar cuando quiero", p: 0 },
          { t: "A veces me distraigo", p: 1 },
          { t: "Me cuesta parar", p: 2 },
          { t: "Pierdo la noción del tiempo", p: 3 }
        ]
      },
      {
        q: "¿Buscas contenido o esperas recomendaciones?",
        options: [
          { t: "Siempre busco activamente", p: 0 },
          { t: "Busco y veo recomendaciones", p: 1 },
          { t: "Más recomendaciones que búsqueda", p: 2 },
          { t: "Espero a que el feed me lo sirva", p: 3 }
        ]
      },
      {
        q: "¿Sueles terminar viendo algo distinto a lo que buscabas?",
        options: [
          { t: "Nunca", p: 0 },
          { t: "Rara vez", p: 1 },
          { t: "Frecuentemente", p: 2 },
          { t: "Siempre", p: 3 }
        ]
      },
      {
        q: "¿Cuánto confías en las recomendaciones automáticas?",
        options: [
          { t: "Nada, las ignoro", p: 0 },
          { t: "Un poco", p: 1 },
          { t: "Bastante", p: 2 },
          { t: "Completamente", p: 3 }
        ]
      },
      {
        q: "¿Cuánto influyen las redes en tus decisiones de compra?",
        options: [
          { t: "Para nada", p: 0 },
          { t: "Un poco", p: 1 },
          { t: "Bastante", p: 2 },
          { t: "Muchísimo", p: 3 }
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
        icon = '🧭';
        tipKey = 'explorer';
      } else if (pct <= 66) {
        profile = 'USUARIO INFLUENCIADO';
        title = 'Usuario Influenciado';
        desc = 'Los algoritmos participan activamente en tus decisiones online. Tienes momentos de autonomía, pero las recomendaciones moldean gran parte de lo que ves, escuchas y compras.';
        icon = '📱';
        tipKey = 'influenced';
      } else {
        profile = 'DEPENDIENTE DEL FEED';
        title = 'Dependiente del Feed';
        desc = 'La mayoría de tu consumo digital está guiado por sistemas de recomendación. El algoritmo decide gran parte de tu atención, tus compras e incluso lo que crees.';
        icon = '🔗';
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
      var elRingFill = document.querySelector('.influence-fill');
      if (elRingFill) {
        elRingFill.style.setProperty('--ring-deg', (pct * 3.6) + 'deg');
      }

      const tipsMap = {
        explorer: [
          { h: "Mantén la búsqueda activa", p: "Sigue eligiendo qué consumir en lugar de esperar a que el feed lo decida por ti." },
          { h: "Diversifica tus fuentes", p: "No te limites a una sola plataforma; busca perspectivas distintas." }
        ],
        influenced: [
          { h: "Limpia tu historial de sugerencias", p: "Borra periódicamente el historial de recomendaciones para reiniciar el algoritmo." },
          { h: "Establece horarios de consumo", p: "Define cuándo y cuánto tiempo pasas en redes para evitar el scroll infinito." },
          { h: "Busca antes de comprar", p: "Compara opiniones externas antes de comprar algo que te apareció como anuncio." }
        ],
        dependent: [
          { h: "Rastrea tu tiempo de pantalla", p: "Usa herramientas de bienestar digital para ver cuánto tiempo pasas en cada aplicación." },
          { h: "Rompe la burbuja informativa", p: "Sigue fuentes con las que no estás de acuerdo para ampliar tu perspectiva." },
          { h: "Desactiva notificaciones no esenciales", p: "Reduce los estímulos que te atraen de vuelta al feed constantemente." }
        ]
      };

      const tipsGrid = document.getElementById('tips-grid');
      tipsGrid.innerHTML = tipsMap[tipKey].map(tip => `
        <div class="tip-card">
          <div class="tip-icon">💡</div>
          <div class="tip-content">
            <h4>${tip.h}</h4>
            <p>${tip.p}</p>
          </div>
        </div>
      `).join('');

      const ctaMap = {
        explorer: {
          msg: 'Ahora descubre cómo funcionan los algoritmos.',
          btns: [{ h: 'video/Narradores_Invisibles.mp4', t: 'Ver video' }]
        },
        influenced: {
          msg: 'Escucha historias reales y compara tu experiencia.',
          btns: [{ h: 'podcast/decides_tu_o_decide_el_algoritmo.m4a', t: 'Escuchar podcast' }]
        },
        dependent: {
          msg: 'Tus resultados se parecen a varios de los casos del proyecto.',
          btns: [
            { h: 'podcast/decides_tu_o_decide_el_algoritmo.m4a', t: 'Escuchar podcast' },
            { h: 'video/Narradores_Invisibles.mp4', t: 'Ver video' }
          ]
        }
      };
      const elCta = document.getElementById('tm-cta');
      if (elCta && ctaMap[tipKey]) {
        const cta = ctaMap[tipKey];
        elCta.innerHTML = `
          <div class="tm-cta-card">
            <p class="tm-cta-msg">${cta.msg}</p>
            <div class="tm-cta-btns">
              ${cta.btns.map(b => `<a class="tm-cta-btn" href="${b.h}" target="_blank" rel="noopener">${b.t} ▶</a>`).join('')}
            </div>
          </div>
        `;
      }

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

  
