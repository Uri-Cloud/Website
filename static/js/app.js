/* URI CLOUD — unabhängige Frontend-Demo, ohne API, Tracking oder Speicherung */
(() => {
  'use strict';

  document.querySelectorAll('[data-js-form]').forEach(button => { button.disabled = false; });
  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));

  const stage = $('#diagram');
  const range = $('#activation-range');
  const activateButton = $('#activate-button');
  const activateLabel = $('#activate-label');
  const activateDefaultLabel = activateLabel.textContent;
  const hub = $('#hub');
  const hubEmpty = $('#hub-empty');
  const endpointToday = $('#point-today');
  const endpointFuture = $('#point-future');
  const lineElements = $$('.network-active');
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  let animationHandle = null;

  function clamp(value) {
    return Math.min(100, Math.max(0, Number.isFinite(value) ? value : 0));
  }

  function stopAnimation() {
    if (animationHandle !== null) {
      cancelAnimationFrame(animationHandle);
      animationHandle = null;
    }
  }

  function updateActivation(value) {
    const progress = clamp(Number(value));
    const progressFraction = progress / 100;
    const phase = progress < 18 ? 'today' : progress < 60 ? 'connecting' : 'future';
    const lineProgress = Math.max(0, Math.min(1, (progress - 8) / 74));
    const connected = phase !== 'today';
    const future = phase === 'future';

    stage.dataset.state = phase;
    const phaseTitle = stage.dataset[`${phase}Title`];
    const phaseKicker = stage.dataset[`${phase}Kicker`];
    $('#diagram-phase-title').textContent = phaseTitle;
    $('#diagram-phase-kicker').textContent = phaseKicker;
    stage.style.setProperty('--activation', String(progressFraction));
    range.value = String(Math.round(progress));
    range.style.setProperty('--range-progress', `${progress}%`);
    range.setAttribute('aria-valuetext', future ? 'Neue Möglichkeiten, die Uri Cloud verbindet Akteure' : connected ? 'Verbindungen entstehen durch die Uri Cloud' : 'Heute, Herausforderungen');

    lineElements.forEach((path, i) => {
      const pathProgress = Math.max(0, Math.min(1, (lineProgress - i * .07) / (1 - i * .07)));
      path.style.strokeDashoffset = String(100 - 100 * pathProgress);
      path.style.opacity = String(.3 + .7 * lineProgress);
    });

    hub.setAttribute('aria-hidden', String(!connected));
    hubEmpty.setAttribute('aria-hidden', String(connected));

    endpointToday.classList.toggle('is-current', !future);
    endpointFuture.classList.toggle('is-current', future);
    activateLabel.textContent = progress >= 90 ? 'Zurück zu Heute' : activateDefaultLabel;

  }

  function animateTo(target) {
    stopAnimation();
    const from = Number(range.value);
    const to = clamp(target);
    if (reduceMotion.matches || Math.abs(to - from) < 1) {
      updateActivation(to);
      return;
    }
    const duration = 860;
    let start = null;
    const ease = t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
    const frame = (timestamp) => {
      if (start === null) start = timestamp;
      const elapsed = Math.min(1, (timestamp - start) / duration);
      updateActivation(from + (to - from) * ease(elapsed));
      if (elapsed < 1) animationHandle = requestAnimationFrame(frame);
      else animationHandle = null;
    };
    animationHandle = requestAnimationFrame(frame);
  }

  range.addEventListener('input', () => {
    stopAnimation();
    updateActivation(Number(range.value));
  });
  activateButton.addEventListener('click', () => animateTo(Number(range.value) >= 90 ? 0 : 100));
  updateActivation(0);

  /* Verständliche, rein redaktionelle Beispiel-Personas aus dem Projektkonzept. */
  const personas = {
    customer: {
      kicker: '01 / URNER WIRTSCHAFT & ÖFFENTLICHE HAND',
      title: 'Digitalisierung soll zugänglich sein.',
      lead: 'KMU, Gemeinden, Schulen und Verwaltungen sollen passende digitale Dienstleistungen einfacher finden und mit regionalen Ansprechpartnern umsetzen können.',
      icon: 'i-building',
      interest: 'Kunden & Pilotpartner',
      problems: [
        'Begrenzte personelle und finanzielle IT-Ressourcen',
        'Unübersichtliche, teilweise komplexe digitale Angebote',
        'Abhängigkeiten von grossen Plattformen, Datenschutzbedenken und unklare Zuständigkeiten'
      ],
      chances: [
        'Einfacherer Zugang zu professionell betriebenen digitalen Diensten',
        'Regionale Ansprechpartner und nachvollziehbare Verantwortung',
        'Mehr Wahlfreiheit und digitale Selbstbestimmung'
      ]
    },
    vendor: {
      kicker: '02 / SOFTWAREANBIETER & ENTWICKLER',
      title: 'Gute Ideen verdienen mehr Reichweite.',
      lead: 'Softwareanbieter sollen sich stärker auf ihre Anwendungen konzentrieren und gemeinsam mit Partnern aus Wissen und Produkten neue Dienstleistungen entwickeln können.',
      icon: 'i-code',
      interest: 'Softwareanbieter & Entwickler',
      problems: [
        'Technische und organisatorische Hürden für Hosting und Betrieb',
        'Aufwendige rechtliche Abstimmungen und unklare Verantwortlichkeiten',
        'Begrenzter Zugang zu neuen Kundengruppen'
      ],
      chances: [
        'Gemeinsame technische, organisatorische und rechtliche Grundlagen',
        'Einfachere Zusammenarbeit mit Infrastrukturpartnern',
        'Neue Kooperationen, Kunden und Geschäftsmodelle'
      ]
    },
    provider: {
      kicker: '03 / IT- & INFRASTRUKTURPROVIDER',
      title: 'Infrastruktur kann mehr ermöglichen.',
      lead: 'Infrastrukturprovider sollen ihre Leistungen besser mit passenden Anwendungen und digitalen Angeboten verbinden können.',
      icon: 'i-server',
      interest: 'IT- & Infrastrukturprovider',
      problems: [
        'Aufwendige Integration unterschiedlicher Anwendungen',
        'Fehlende einheitliche Schnittstellen und gemeinsame Standards',
        'Begrenzte Sichtbarkeit für neue Kundinnen und Kunden'
      ],
      chances: [
        'Mehr Zusammenarbeit mit Softwareanbietern und Entwicklern',
        'Wissensaustausch und abgestimmte Standards',
        'Neue Service- und Absatzmöglichkeiten für regionale Infrastruktur'
      ]
    }
  };

  // Hugo-Redaktionsdaten der Personas: DOM statt JSON-Inline-Skript (HTML-escaping).
  $$('#persona-copy [data-persona-copy]').forEach(node => {
    const target = personas[node.dataset.personaCopy];
    if (!target) return;
    for (const field of ['kicker', 'title', 'lead']) {
      const item = node.querySelector(`[data-field="${field}"]`);
      if (item) target[field] = item.textContent;
    }
    target.problems = $$('[data-field="problem"]', node).map(item => item.textContent);
    target.chances = $$('[data-field="chance"]', node).map(item => item.textContent);
  });

  const personaDialog = $('#persona-dialog');
  const interestDialog = $('#interest-dialog');
  const interestForm = $('#interest-form');
  let selectedInterestRole = 'Kunden & Pilotpartner';

  function fillList(element, values) {
    element.replaceChildren();
    for (const value of values) {
      const li = document.createElement('li');
      li.textContent = value;
      element.append(li);
    }
  }

  function showDialog(dialog) {
    if (typeof dialog.showModal === 'function') dialog.showModal();
    else dialog.setAttribute('open', '');
  }

  function closeDialog(dialog) {
    if (typeof dialog.close === 'function') dialog.close();
    else dialog.removeAttribute('open');
  }

  function openPersona(name) {
    const data = personas[name];
    if (!data) return;
    $('#persona-dialog-kicker').textContent = data.kicker;
    $('#persona-dialog-title').textContent = data.title;
    $('#persona-dialog-lead').textContent = data.lead;
    const symbol = $('#persona-dialog-symbol .icon use');
    symbol.setAttribute('href', `#${data.icon}`);
    fillList($('#persona-dialog-problems'), data.problems);
    fillList($('#persona-dialog-chances'), data.chances);
    selectedInterestRole = data.interest;
    showDialog(personaDialog);
  }

  // Event-Delegation: Die gesamte Karte bleibt ein funktionierender Button,
  // auch bei Klicks auf Symbol, Text oder die animierte Klickhilfe.
  stage.addEventListener('click', event => {
    const card = event.target.closest('.actor[data-persona]');
    if (card && stage.contains(card)) openPersona(card.dataset.persona);
  });
  $('#persona-interest').addEventListener('click', () => {
    closeDialog(personaDialog);
    openInterest(selectedInterestRole);
  });

  function openInterest(role) {
    $('#interest-feedback').textContent = '';
    interestForm.reset();
    const select = $('#interest-role');
    const option = Array.from(select.options).find(o => o.value === role || o.textContent === role);
    if (option) select.value = option.value;
    showDialog(interestDialog);
  }

  $$('[data-interest]').forEach(button => {
    button.addEventListener('click', () => openInterest(button.dataset.interest));
  });
  $$('[data-close]').forEach(button => {
    button.addEventListener('click', () => {
      const dialog = document.getElementById(button.dataset.close);
      if (dialog) closeDialog(dialog);
    });
  });
  [personaDialog, interestDialog].forEach(dialog => {
    dialog.addEventListener('click', event => {
      if (event.target === dialog) closeDialog(dialog);
    });
  });

  // Formulare: bewusst keine Netzwerkanfragen / keine Speicherung.
  interestForm.addEventListener('submit', event => {
    event.preventDefault();
    if (!interestForm.reportValidity()) return;
    interestForm.reset();
    $('#interest-feedback').textContent = 'Demo erfolgreich ausprobiert: Es wurden keine Daten gesendet oder gespeichert. Für echte Anfragen benötigt die Website später eine Kontaktanbindung.';
  });
  const newsletterForm = $('#newsletter-form');
  newsletterForm.addEventListener('submit', event => {
    event.preventDefault();
    if (!newsletterForm.reportValidity()) return;
    newsletterForm.reset();
    $('#newsletter-feedback').textContent = 'Danke fürs Ausprobieren! Dies ist nur eine Vorschau. Es wurde keine Anmeldung vorgenommen und nichts gespeichert.';
  });

  /* Redaktionsinhalte der Projektphasen stammen aus data/projektuebersicht.yaml. */
  const phases = $$('.phase').map(button => ({
    label: button.dataset.detailLabel,
    title: button.dataset.detailTitle,
    text: button.dataset.detailText
  }));
  function selectPhase(index) {
    const phase = phases[index];
    if (!phase) return;
    $$('.phase').forEach(button => {
      const active = Number(button.dataset.phase) === index;
      button.classList.toggle('is-active', active);
      button.setAttribute('aria-pressed', String(active));
    });
    $('#phase-detail-label').textContent = phase.label;
    $('#phase-detail-title').textContent = phase.title;
    $('#phase-detail-text').textContent = phase.text;
  }
  $$('.phase').forEach(button => {
    button.addEventListener('click', () => selectPhase(Number(button.dataset.phase)));
  });

  // Tastaturbedienbare, responsive Navigation.
  const menuToggle = $('.menu-toggle');
  const nav = $('#main-nav');
  function closeMenu() {
    nav.classList.remove('is-open');
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.setAttribute('aria-label', 'Menü öffnen');
    $('.menu-toggle use').setAttribute('href', '#i-menu');
  }
  menuToggle.addEventListener('click', () => {
    const expanded = menuToggle.getAttribute('aria-expanded') === 'true';
    if (expanded) closeMenu();
    else {
      nav.classList.add('is-open');
      menuToggle.setAttribute('aria-expanded', 'true');
      menuToggle.setAttribute('aria-label', 'Menü schliessen');
      $('.menu-toggle use').setAttribute('href', '#i-close');
    }
  });
  $$('.main-nav a').forEach(link => link.addEventListener('click', closeMenu));
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape') closeMenu();
  });
  window.matchMedia('(min-width: 981px)').addEventListener('change', e => {
    if (e.matches) closeMenu();
  });

  if ('IntersectionObserver' in window) {
    const sections = $$('.main-nav a').map(link => $(link.getAttribute('href'))).filter(Boolean);
    const observer = new IntersectionObserver(entries => {
      const visible = entries.filter(entry => entry.isIntersecting).sort((a,b) => b.intersectionRatio - a.intersectionRatio);
      if (!visible.length) return;
      const id = `#${visible[0].target.id}`;
      $$('.main-nav a').forEach(link => link.classList.toggle('is-active',link.getAttribute('href') === id));
    },{rootMargin:'-15% 0px -57% 0px',threshold:[0,.1,.25,.5]});
    sections.forEach(section => observer.observe(section));
  }

  // Lokal eingebundene Förderlogos: Textmarke nur bei Ladefehler anzeigen.
  document.querySelectorAll('.partner-logo img').forEach(image => {
    const container = image.closest('.partner-logo');
    if (!container) return;
    function markReady() {
      container.classList.toggle('logo-is-loaded', !!image.naturalWidth);
    }
    image.addEventListener('load', markReady);
    image.addEventListener('error', markReady);
    if (image.complete) markReady();
  });

})();
