(() => {
  'use strict';
  const icon = id => `<svg class="i" aria-hidden="true"><use href="#${id}"/></svg>`;
  const ru = {
    'skip': 'Перейти к содержимому',
    'nav.profile': 'Обо мне', 'nav.work': 'Проекты', 'nav.credentials': 'Обучение',
    'nav.contact': 'На связи ' + icon('ne'),
    'hero.eyebrow': 'Platform / DevOps engineer',
    'hero.line1': 'Системы.', 'hero.line2': 'Код.', 'hero.line3': 'Ясность.',
    'hero.intro': 'Я — Александр Симонов. Platform Engineer: занимаюсь Kubernetes, автоматизацией инфраструктуры и инструментами для разработчиков.',
    'hero.cta': 'Мои проекты ' + icon('se'),
    'hero.resume': 'Резюме (PDF) ' + icon('ne'),
    'location': 'Лимасол, Кипр', 'hero.scroll': 'Обо мне ' + icon('down'),
    'profile.label': 'Профиль',
    'profile.title': 'Инфраструктура — фундамент,<br><span class="soft">инструменты — усилитель</span>',
    'profile.intro': 'Работаю в Platform Engineering и DevOps. Вне основной работы создаю открытые инструменты для Kubernetes, воспроизводимых окружений и повседневной автоматизации.',
    'profile.role.label': 'Специализация', 'profile.role': 'Senior Platform / DevOps Engineer',
    'profile.company.label': 'Компания', 'profile.languages.label': 'Языки',
    'profile.languages': 'Английский · Русский',
    'profile.history': 'Опыт работы в LinkedIn ' + icon('ne'),
    'focus.1.title': 'Cloud-native системы',
    'focus.1.body': 'Kubernetes, операторы и инструменты, которые помогают понять, что происходит в кластере.',
    'focus.2.title': 'Воспроизводимая инфраструктура',
    'focus.2.body': 'Nix-окружения, инфраструктура как код и конфигурация под контролем версий.',
    'focus.3.title': 'Практичная автоматизация',
    'focus.3.body': 'Сервисы на Go, утилиты командной строки и интеграции, которые связывают компоненты.',
    'work.label': 'Избранные проекты',
    'work.title': 'Инструменты для<br><span class="soft">кластеров и окружений</span>',
    'work.intro': 'Личные проекты с открытым кодом: от диагностики кластеров до воспроизводимых окружений',
    'project.mcp': 'Наблюдаемость Kubernetes: события с контекстом владельцев, временные шкалы и поиск причин. Агент и координатор связаны по gRPC; объяснения с помощью LLM — опционально.',
    'project.flake': 'Упаковка Codex CLI и desktop-приложения для Nix: модуль NixOS и поддержка Linux на x86_64 и aarch64.',
    'project.bot': 'Telegram-интерфейс для Transmission. Управление загрузками и очередью, уведомления о завершении — прямо в чате.',
    'project.nix': 'Моя личная Nix-конфигурация. Воспроизводимые системы и окружения разработки под контролем версий.',
    'source': 'Исходный код ' + icon('ne'), 'work.all': 'Больше экспериментов, инструментов и кода на GitHub',
    'credentials.label': 'Обучение',
    'credentials.title': 'Сертификаты по Kubernetes<br><span class="soft">и GitOps</span>',
    'credentials.intro': 'Системное обучение в дополнение к практике',
    'date.cka': 'Мар 2025 – Мар 2027', 'date.ckad': 'Янв 2025 – Янв 2027',
    'date.gitops': 'Апр 2022', 'date.english': 'Мар 2023',
    'credential.english': '66/100 · Продвинутый английский',
    'education.label': 'Образование · 2007–2009',
    'education.title': 'Техник-программист',
    'education.school': 'Кемеровский профессионально-технический колледж',
    'education.subject': 'Программное обеспечение вычислительной техники и автоматизированных систем',
    'contact.label': 'Контакты',
    'contact.title': 'Создадим<br><span class="soft">что-то полезное</span>',
    'contact.intro': 'Есть задача для платформы, идея проекта или хочется обменяться опытом?',
    'contact.linkedin': 'Связаться в LinkedIn', 'contact.github': 'Мой GitHub',
    'contact.print': 'Распечатать / сохранить PDF',
    'contact.resume': 'Скачать резюме (PDF)',
    'footer.location': 'Лимасол, Кипр', 'footer.top': 'Наверх ' + icon('up')
  };
  const elements = [...document.querySelectorAll('[data-i18n]')];
  const en = Object.fromEntries(elements.map(el => [el.dataset.i18n, el.innerHTML]));
  const languageButton = document.getElementById('language');
  let language = 'en';
  function setLanguage(next) {
    language = next;
    const dictionary = next === 'ru' ? ru : en;
    for (const el of elements) {
      const value = dictionary[el.dataset.i18n];
      if (value !== undefined) el.innerHTML = value;
    }
    document.documentElement.lang = next;
    document.title = next === 'ru'
      ? 'Александр Симонов — Platform & DevOps Engineer'
      : 'Aleksandr Simonov — Platform & DevOps Engineer';
    languageButton.innerHTML = next === 'en' ? 'RU' : 'EN';
    languageButton.setAttribute('aria-label', next === 'en' ? 'Switch to Russian' : 'Switch to English');
    document.querySelector('nav').setAttribute('aria-label', next === 'en' ? 'Main navigation' : 'Основная навигация');
    try { localStorage.setItem('cv-language', next); } catch { /* Storage may be disabled. */ }
  }
  languageButton.addEventListener('click', () => setLanguage(language === 'en' ? 'ru' : 'en'));
  document.getElementById('print').addEventListener('click', () => window.print());
  try { if (localStorage.getItem('cv-language') === 'ru') setLanguage('ru'); } catch { /* English remains readable. */ }
})();
