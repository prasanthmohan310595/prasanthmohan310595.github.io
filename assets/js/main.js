(() => {
  const root = document.documentElement;
  root.classList.add('js');
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => Array.from(el.querySelectorAll(s));

  /* Navigation */
  const menu = $('#menu');
  const nav = $('#navlinks');
  menu.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    menu.setAttribute('aria-expanded', String(open));
  });
  $$('a', nav).forEach(a => a.addEventListener('click', () => {
    nav.classList.remove('open');
    menu.setAttribute('aria-expanded', 'false');
  }));
  $('#year').textContent = new Date().getFullYear();

  const navMap = new Map($$('a', nav).map(a => [a.getAttribute('href').slice(1), a]));
  const sectionObs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      navMap.forEach(a => a.classList.remove('active'));
      const link = navMap.get(e.target.id);
      if (link) link.classList.add('active');
    });
  }, { rootMargin: '-45% 0px -50% 0px' });
  $$('main section[id]').forEach(s => sectionObs.observe(s));

  /* Reveal on scroll */
  const revealObs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('in'); revealObs.unobserve(e.target); }
    });
  }, { threshold: 0.12 });
  $$('.reveal').forEach(el => revealObs.observe(el));

  /* Count-up stats */
  const countObs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      countObs.unobserve(e.target);
      const el = e.target;
      const target = Number(el.dataset.count);
      if (reduceMotion || target === 0) { el.textContent = target; return; }
      const start = performance.now();
      const dur = 1300;
      const tick = now => {
        const p = Math.min((now - start) / dur, 1);
        el.textContent = Math.round(target * (1 - Math.pow(1 - p, 3)));
        if (p < 1) requestAnimationFrame(tick);
      };
      el.textContent = '0';
      requestAnimationFrame(tick);
    });
  }, { threshold: 0.6 });
  $$('[data-count]').forEach(el => countObs.observe(el));

  /* Terminal */
  const term = $('#term');
  const script = [
    { cmd: 'whoami' },
    { html: '<span class="t-info">lead-sdet · playwright · ai-agents · gcp</span>' },
    { cmd: 'npx playwright test --grep @cpq' },
    { html: '<span class="t-dim">Running CPQ suite · 3 markets × 3 viewports</span>' },
    { html: '<span class="t-ok">✓</span> configure product bundle' },
    { html: '<span class="t-ok">✓</span> apply pricing rules' },
    { html: '<span class="t-ok">✓</span> generate quote' },
    { html: '<span class="t-ok">✓</span> route quote for approval' },
    { html: '<span class="t-ok">all green</span> <span class="t-dim">· set-up via API context, not the UI</span>' },
    { cmd: 'agent run sdet-bug-coverage --read-only' },
    { html: '<span class="t-info">→</span> prompt → JQL → jira <span class="t-dim">(read-only)</span>' },
    { html: '<span class="t-info">→</span> github-mcp: reading playwright suite' },
    { html: '<span class="t-warn">!</span> gap: a bug recurrence would not be caught' },
    { html: '<span class="t-ok">✓</span> report.md + coverage.patch ready for review' },
    { cmd: '' }
  ];
  const promptHtml = '<span class="t-prompt">❯</span> ';
  const sleep = ms => new Promise(r => setTimeout(r, ms));
  let runId = 0;

  const renderStatic = () => {
    term.innerHTML = script.map(s => s.cmd !== undefined
      ? `<span class="ln">${promptHtml}<span class="t-cmd">${s.cmd}</span>${s.cmd ? '' : '<span class="t-caret"></span>'}</span>`
      : `<span class="ln">${s.html}</span>`).join('');
  };

  const play = async () => {
    const id = ++runId;
    term.innerHTML = '';
    for (const step of script) {
      if (id !== runId) return;
      const line = document.createElement('span');
      line.className = 'ln';
      term.appendChild(line);
      if (step.cmd !== undefined) {
        line.innerHTML = promptHtml + '<span class="t-cmd"></span><span class="t-caret"></span>';
        const cmdEl = line.querySelector('.t-cmd');
        await sleep(350);
        for (const ch of step.cmd) {
          if (id !== runId) return;
          cmdEl.textContent += ch;
          await sleep(28 + Math.random() * 40);
        }
        if (step.cmd) {
          await sleep(220);
          line.querySelector('.t-caret').remove();
        }
      } else {
        line.innerHTML = step.html;
        await sleep(190);
      }
    }
  };

  if (reduceMotion) renderStatic();
  else {
    const termObs = new IntersectionObserver(entries => {
      if (entries[0].isIntersecting) { play(); termObs.disconnect(); }
    });
    termObs.observe(term);
  }
  $('#termReplay').addEventListener('click', () => (reduceMotion ? renderStatic() : play()));

  /* AI agent tabs */
  const tabs = $$('.tab');
  const nodeTimers = [];
  const animateFlow = panel => {
    nodeTimers.splice(0).forEach(clearTimeout);
    const nodes = $$('.node', panel);
    nodes.forEach(n => n.classList.remove('on'));
    if (reduceMotion) { nodes.forEach(n => n.classList.add('on')); return; }
    nodes.forEach((n, i) => nodeTimers.push(setTimeout(() => n.classList.add('on'), 180 + i * 380)));
  };
  const selectTab = (tab, focus) => {
    tabs.forEach(t => {
      const on = t === tab;
      t.setAttribute('aria-selected', String(on));
      t.tabIndex = on ? 0 : -1;
      $('#' + t.getAttribute('aria-controls')).hidden = !on;
    });
    if (focus) tab.focus();
    animateFlow($('#' + tab.getAttribute('aria-controls')));
  };
  tabs.forEach((tab, i) => {
    tab.addEventListener('click', () => selectTab(tab));
    tab.addEventListener('keydown', e => {
      const keys = { ArrowRight: 1, ArrowLeft: -1 };
      if (e.key in keys) { e.preventDefault(); selectTab(tabs[(i + keys[e.key] + tabs.length) % tabs.length], true); }
      if (e.key === 'Home') { e.preventDefault(); selectTab(tabs[0], true); }
      if (e.key === 'End') { e.preventDefault(); selectTab(tabs[tabs.length - 1], true); }
    });
  });
  const lab = $('.lab');
  const labObs = new IntersectionObserver(entries => {
    if (entries[0].isIntersecting) { animateFlow($('.panel:not([hidden])', lab)); labObs.disconnect(); }
  }, { threshold: 0.3 });
  labObs.observe(lab);

  /* Project filters */
  const chips = $$('.chip');
  const projects = $$('.proj');
  chips.forEach(chip => chip.addEventListener('click', () => {
    const f = chip.dataset.filter;
    chips.forEach(c => c.setAttribute('aria-pressed', String(c === chip)));
    projects.forEach(p => {
      p.hidden = f !== 'all' && !p.dataset.tags.split(' ').includes(f);
      if (!p.hidden) p.classList.add('in');
    });
  }));
})();
