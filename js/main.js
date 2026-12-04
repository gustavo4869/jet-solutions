(function () {
  'use strict';

  // ---------- configuração de contato (EDITAR AQUI) ----------
  // E-mail montado por JS para não ficar em texto puro no HTML (anti-scraping simples).
  // E-mail de atendimento informado pelo usuário em 2026-12-04 (domínio da Pitstop 3D).
  // Se a Jet Solutions ganhar domínio próprio, trocar por atendimento@<dominio>.
  var MAIL = ['atendimento', 'pitstop3d.com.br'].join('@');
  // WhatsApp comercial só com dígitos, com DDI (ex.: 5511999999999). Vazio = botão fica oculto.
  var WHATSAPP = '';
  // Início da carreira em tecnologia (CV: desde 2017).
  var CAREER_START_YEAR = 2017;

  var root = document.documentElement;
  root.classList.add('js');
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };

  // ---------- números dinâmicos ----------
  $('#years').textContent = '+' + (new Date().getFullYear() - CAREER_START_YEAR);
  $('#year').textContent = new Date().getFullYear();
  $('#projCount').textContent = $$('#grid .card').length;

  // ---------- filtros do portfólio ----------
  var chips = $$('.chip');
  var cards = $$('#grid .card');
  chips.forEach(function (chip) {
    chip.addEventListener('click', function () {
      var f = chip.getAttribute('data-filter');
      chips.forEach(function (c) {
        var on = c === chip;
        c.classList.toggle('is-on', on);
        c.setAttribute('aria-selected', on ? 'true' : 'false');
      });
      cards.forEach(function (card) {
        var cats = (card.getAttribute('data-cat') || '').split(' ');
        card.hidden = !(f === 'all' || cats.indexOf(f) !== -1);
      });
    });
  });

  // ---------- contato ----------
  $('#mailBtn').setAttribute('href', 'mailto:' + MAIL + '?subject=' + encodeURIComponent('Contato pelo site da Jet Solutions'));
  if (WHATSAPP) {
    var wa = $('#waBtn');
    wa.setAttribute('href', 'https://wa.me/' + WHATSAPP + '?text=' + encodeURIComponent('Olá! Vim pelo site da Jet Solutions e gostaria de conversar sobre um projeto.'));
    wa.setAttribute('target', '_blank');
    wa.setAttribute('rel', 'noopener');
    wa.hidden = false;
  }

  $('#leadForm').addEventListener('submit', function (e) {
    e.preventDefault();
    var f = e.target;
    var nome = f.nome.value.trim();
    var msg = f.mensagem.value.trim();
    if (!nome || !msg) {
      (nome ? f.mensagem : f.nome).focus();
      return;
    }
    var corpo = [
      'Nome: ' + nome,
      f.empresa.value.trim() ? 'Empresa: ' + f.empresa.value.trim() : '',
      'Preciso de: ' + f.tipo.value,
      '',
      msg
    ].filter(function (l, i) { return l !== '' || i === 3; }).join('\n');
    window.location.href = 'mailto:' + MAIL +
      '?subject=' + encodeURIComponent('Orçamento — ' + f.tipo.value) +
      '&body=' + encodeURIComponent(corpo);
  });

  // ---------- reveal ao rolar ----------
  var items = $$('.card, .service, .steps li, .why > div, .skills > div');
  items.forEach(function (el) { el.classList.add('reveal'); });
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
      });
    }, { threshold: 0.12 });
    items.forEach(function (el) { io.observe(el); });
  } else {
    items.forEach(function (el) { el.classList.add('in'); });
  }
})();
