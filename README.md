# Закрывающий тег

Учебный проект «Закрывающий тег» — адаптивная страница рефлексии о прохождении модулей вёрстки с акцентом на ретро-эстетику, вариативную типографику и интерактивные состояния.

## Ссылки
- Репозиторий: https://github.com/UserfailGH/zakrivayuschiy-teg-ad
- GitHub Pages: https://userfailgh.github.io/zakrivayuschiy-teg-ad/

## Что реализовано
- Подключение вариативного шрифта `Inter` (через `font-variation-settings`) и акцентного `PressStart2P` в `fonts/fonts.css`.
- Фиксированный многослойный фон с сеткой из `repeating-linear-gradient` и градиентом плотности, вынесенный в переменные `styles/variables.css`.
- Резиновая ширина блоков через `clamp()`, адаптив под контрольную точку `375px` и лейблы с `mix-blend-mode: hard-light` и проверкой `@supports` (с фолбэком `text-shadow`).
- Восемь карточек рефлексии с CSS-фильтрами изображений, инлайновой SVG-иконкой сердца и анимациями переходов в `styles/animations.css`.
- SVG-спрайт (`<symbol>` + `<use>`) для иконки дискеты и модальное окно на `<dialog>` со стилизованным `::backdrop`.
- Скрипты `scripts/like.js` (переключение состояния лайка и текста кнопки) и `scripts/modal.js` (открытие диалога).

## Структура проекта
- `index.html` — разметка страницы и карточек.
- `fonts/` — шрифты и `fonts.css`.
- `images/` — фавиконки и иллюстрации карточек.
- `styles/` — `variables.css`, `globals.css`, `style.css`, `animations.css`.
- `svg/` — спрайт с иконками.
- `scripts/` — логика лайков и модального окна.