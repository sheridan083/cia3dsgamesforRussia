const searchInput = document.querySelector('#search');
const cards = [...document.querySelectorAll('.game-card')];
const tabs = [...document.querySelectorAll('.tab-btn')];
const count = document.querySelector('#game-count');
const emptyState = document.querySelector('#empty-state');

const modal = document.querySelector('#game-modal');
const modalClose = document.querySelector('#modal-close');
const modalTitle = document.querySelector('#modal-title');
const modalGenre = document.querySelector('#modal-genre');
const modalCover = document.querySelector('#modal-cover');
const modalQr = document.querySelector('#modal-qr');
const modalRegion = document.querySelector('#modal-region');
const modalSize = document.querySelector('#modal-size');
const modalDesc = document.querySelector('#modal-desc');

let currentCategory = 'popular';

// Информация и обложки для каждой игры.
// Чтобы поставить свою картинку обложки, просто замени поле cover на путь к файлу (например, "covers/mk7.jpg")
const GAME_DETAILS = {
  'Mario Kart 7': {
    cover: '',
    region: 'EUR / RF',
    size: '~640 МБ',
    description: 'Аркадные гонки во вселенной Mario с возможностью настраивать карт, летать на дельтаплане и гонять под водой по 32 трассам.'
  },
  'Super Smash Bros. for Nintendo 3DS': {
    cover: '',
    region: 'EUR / RF',
    size: '~1.2 ГБ',
    description: 'Кроссовер-файтинг с персонажами Nintendo и приглашёнными героями, множеством арен и локальным мультиплеером.'
  },
  'The Legend of Zelda: Ocarina of Time 3D': {
    cover: '',
    region: 'EUR / RF',
    size: '~460 МБ',
    description: 'Обновлённая классика с Nintendo 64: путешествия во времени, подземелья Хайрула и улучшенная графика с поддержкой гироскопа.'
  },
  'Kirby: Triple Deluxe': {
    cover: '',
    region: 'EUR / RF',
    size: '~580 МБ',
    description: 'Красочный платформер про Кирби с перемещением между передним и задним планами уровней и способностью Гипернова.'
  },
  'Tomodachi Life': {
    cover: '',
    region: 'EUR / RF',
    size: '~380 МБ',
    description: 'Симулятор жизни на острове, где твои персонажи Mii дружат, ссорятся, поют песни и попадают в абсурдные ситуации.'
  },
  'Captain Toad: Treasure Tracker': {
    cover: '',
    region: 'EUR / RF',
    size: '~740 МБ',
    description: 'Головоломка-диорама про капитана Тоада: вращай уровни-кубики, ищи спрятанные самоцветы и обходи врагов без прыжков.'
  },
  'Rhythm Heaven Paradise': {
    cover: '',
    region: 'EUR / RF',
    size: '~390 МБ',
    description: 'Сборник из более чем 100 динамичных музыкальных мини-игр на чувство ритма с ремиксами лучших этапов серии.'
  },
  'New Super Mario Bros. 2': {
    cover: '',
    region: 'EUR / RF',
    size: '~350 МБ',
    description: 'Классический 2D-платформер про братьев Марио с упором на сбор миллионов золотых монет и кооперативный режим.'
  },
  'Animal Crossing: New Leaf': {
    cover: '',
    region: 'EUR / RF',
    size: '~760 МБ',
    description: 'Симулятор жизни в уютном городке, где ты становишься мэром, обустраиваешь дом и общаешься с жителями-зверушками.'
  },
  'Donkey Kong Country Returns 3D': {
    cover: '',
    region: 'EUR / RF',
    size: '~2.2 ГБ',
    description: 'Динамичный платформер про Донки Конга и Дидди Конга с дополнительными уровнями, созданными специально для 3DS.'
  },
  'Pokemon X': {
    cover: '',
    region: 'EUR / RF (Multi)',
    size: '~1.7 ГБ',
    description: 'Первая основная RPG серии в полном 3D: регион Калос, мега-эволюции и легендарный покемон Ксернеас.'
  },
  'Pokemon Y': {
    cover: '',
    region: 'EUR / RF (Multi)',
    size: '~1.7 ГБ',
    description: 'Парная версия приключения в регионе Калос с эксклюзивными покемонами и легендарным Ивелталом.'
  },
  'Mario Kart 7 (обновление)': {
    cover: '',
    region: 'EUR',
    size: '~35 МБ',
    description: 'Официальный патч для Mario Kart 7, исправляющий баги на трассах и необходимый для корректной работы сетевых функций.'
  },
  'Sonic Lost World': {
    cover: '',
    region: 'EUR / RF',
    size: '~1.2 ГБ',
    description: 'Скоростной платформер про Соника на планетоидах Затерянного Хекса с паркуром и уникальными силами Виспов.'
  },
  "The Legend of Zelda: Majora's Mask 3D": {
    cover: '',
    region: 'EUR / RF',
    size: '~640 МБ',
    description: 'Мрачное приключение Линка в Термине: у тебя есть всего три дня, чтобы остановить падающую Луну с помощью масок.'
  },
  'The Legend of Zelda: Tri Force Heroes': {
    cover: '',
    region: 'EUR / RF',
    size: '~790 МБ',
    description: 'Кооперативное приключение для троих героев, где решение головоломок строится на тотемах и смене костюмов.'
  }
};

// Генератор стильной заглушки обложки в стиле коробки Nintendo 3DS, пока не добавлены реальные файлы
function createPlaceholderCover(title, genre) {
  const safeTitle = title.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const safeGenre = genre.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" width="400" height="400" viewBox="0 0 400 400">
      <defs>
        <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#2c2654"/>
          <stop offset="100%" stop-color="#141722"/>
        </linearGradient>
      </defs>
      <rect width="400" height="400" fill="url(#bg)"/>
      <rect x="348" y="0" width="52" height="400" fill="#e60012"/>
      <text x="374" y="200" fill="#ffffff" font-family="sans-serif" font-size="16" font-weight="700" text-anchor="middle" transform="rotate(-90 374 200)" letter-spacing="2">NINTENDO 3DS</text>
      <rect x="28" y="28" width="120" height="28" rx="6" fill="#8d80ed" fill-opacity="0.25"/>
      <text x="40" y="47" fill="#c7bfff" font-family="sans-serif" font-size="13" font-weight="700">${safeGenre}</text>
      <foreignObject x="28" y="130" width="295" height="190">
        <div xmlns="http://www.w3.org/1999/xhtml" style="color:#ffffff;font-family:sans-serif;font-size:26px;font-weight:800;line-height:1.25;">
          ${safeTitle}
        </div>
      </foreignObject>
      <text x="28" y="368" fill="#8f95a6" font-family="sans-serif" font-size="12">Добавь картинку обложки в GAME_DETAILS</text>
    </svg>
  `;
  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
}

function openGameModal(card) {
  const title = card.querySelector('h3').textContent.trim();
  const genre = card.querySelector('.card-label').textContent.trim();
  const qrSrc = card.querySelector('.card-art img').getAttribute('src');
  const details = GAME_DETAILS[title] || {
    cover: '',
    region: 'EUR / RF',
    size: '—',
    description: 'Отсканируй этот QR-код через приложение FBI (Remote Install → Scan QR Code) на Nintendo 3DS.'
  };

  modalTitle.textContent = title;
  modalGenre.textContent = genre;
  modalQr.src = qrSrc;
  modalQr.alt = `QR-код для ${title}`;
  modalCover.src = details.cover || createPlaceholderCover(title, genre);
  modalCover.alt = `Обложка ${title}`;
  modalRegion.textContent = `Регион: ${details.region}`;
  modalSize.textContent = `Размер: ${details.size}`;
  modalDesc.textContent = details.description;

  modal.hidden = false;
  document.body.style.overflow = 'hidden';
}

function closeGameModal() {
  modal.hidden = true;
  document.body.style.overflow = '';
}

cards.forEach((card) => {
  const infoBtn = card.querySelector('.info-btn');
  const cardArt = card.querySelector('.card-art');

  infoBtn.addEventListener('click', () => openGameModal(card));
  cardArt.addEventListener('click', () => openGameModal(card));
});

modalClose.addEventListener('click', closeGameModal);
modal.addEventListener('click', (event) => {
  if (event.target === modal) closeGameModal();
});

function filterGames() {
  const query = searchInput.value.trim().toLocaleLowerCase('ru');
  let visible = 0;

  cards.forEach((card) => {
    const title = card.querySelector('h3').textContent.toLocaleLowerCase('ru');
    const matchesSearch = title.includes(query);
    const matchesCategory = currentCategory === 'all' || card.dataset.category === currentCategory;
    const show = matchesSearch && matchesCategory;

    card.hidden = !show;
    if (show) {
      visible += 1;
      card.style.animationDelay = `${Math.min(visible * 35, 280)}ms`;
    }
  });

  count.textContent = `${visible} ${pluralize(visible)}`;
  emptyState.hidden = visible !== 0;
}

function pluralize(number) {
  const lastTwo = number % 100;
  const last = number % 10;
  if (lastTwo >= 11 && lastTwo <= 14) return 'игр';
  if (last === 1) return 'игра';
  if (last >= 2 && last <= 4) return 'игры';
  return 'игр';
}

tabs.forEach((button) => {
  button.addEventListener('click', () => {
    currentCategory = button.dataset.category;
    tabs.forEach((tab) => {
      const active = tab === button;
      tab.classList.toggle('active', active);
      tab.setAttribute('aria-pressed', String(active));
    });
    filterGames();
  });
});

searchInput.addEventListener('input', filterGames);

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && !modal.hidden) {
    closeGameModal();
    return;
  }
  if (event.key === '/' && !['INPUT', 'TEXTAREA'].includes(document.activeElement.tagName)) {
    event.preventDefault();
    searchInput.focus();
  }
  if (event.key === 'Escape' && document.activeElement === searchInput) {
    searchInput.value = '';
    filterGames();
    searchInput.blur();
  }
});

filterGames();
