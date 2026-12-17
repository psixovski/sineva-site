// фильтр карточек
document.querySelectorAll('[data-filter]').forEach(function (panel) {
  var list = document.querySelector(panel.dataset.filter);
  var buttons = panel.querySelectorAll('button');

  function show(value) {
    buttons.forEach(function (button) {
      var on = button.dataset.value === value;
      button.setAttribute('aria-pressed', on);
      button.classList.toggle('active', on);
    });
    Array.from(list.children).forEach(function (item) {
      item.hidden = value !== 'all' && !item.dataset.type.split(' ').includes(value);
    });
  }

  panel.addEventListener('click', function (event) {
    var button = event.target.closest('button');
    if (button) show(button.dataset.value);
  });

  var type = new URLSearchParams(location.search).get('type');
  show(panel.querySelector('[data-value="' + type + '"]') ? type : 'all');
});

// окно с описанием маршрута
var modal = document.getElementById('routeModal');
if (modal) {
  modal.addEventListener('show.bs.modal', function (event) {
    var card = event.relatedTarget.closest('.card');
    var map = card.querySelector('.route-map');
    document.getElementById('routeModalTitle').textContent = card.querySelector('.card-title').textContent;
    document.getElementById('routeModalText').textContent = card.querySelector('.route-text').textContent;
    document.getElementById('routeModalMap').src = map.src;
    document.getElementById('routeModalMap').alt = map.alt;
  });
}

// форма бронирования
var form = document.getElementById('booking');
if (form) {
  var boat = document.getElementById('boat');
  var date = document.getElementById('date');
  var now = new Date();
  date.min = new Date(now - now.getTimezoneOffset() * 60000).toISOString().slice(0, 10);

  boat.value = new URLSearchParams(location.search).get('boat') || '';
  if (boat.selectedIndex < 0) boat.value = '';

  form.addEventListener('submit', function (event) {
    event.preventDefault();
    form.classList.add('was-validated');
    if (!form.checkValidity()) return;

    sessionStorage.setItem('booking', JSON.stringify({
      'Судно': boat.selectedOptions[0].textContent,
      'Дата': date.value.split('-').reverse().join('.')
    }));
    location.href = form.getAttribute('action');
  });
}

// детали брони
var summary = document.getElementById('summary');
if (summary) {
  var data = JSON.parse(sessionStorage.getItem('booking') || 'null');
  for (var key in data) {
    var term = document.createElement('dt');
    var value = document.createElement('dd');
    term.className = 'col-5';
    value.className = 'col-7';
    term.textContent = key;
    value.textContent = data[key];
    summary.append(term, value);
  }
  summary.hidden = !data;
}

// кнопка наверх
var up = document.createElement('button');
up.type = 'button';
up.className = 'to-top';
up.textContent = '↑';
up.setAttribute('aria-label', 'Наверх');
up.hidden = true;
document.body.append(up);

up.addEventListener('click', function () {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

window.addEventListener('scroll', function () {
  up.hidden = window.scrollY < 600;
});
