# Runforge Dashboard

Дашборд запусков AI-агентов в стиле CI-прогонов. Работает без бэкенда: данные отдаёт локальный mock-сервис с искусственной задержкой сети.

## Стек

- React 18 + TypeScript (strict) + Vite 7
- CSS Modules
- Vitest + React Testing Library + jest-dom
- ESLint (`eslint-plugin-perfectionist` для сортировки импортов) + Stylelint

## Требования

- Node.js 22+ (проверено на Node 22.22.2)
- npm 10+

## Команды

```bash
npm install         # установка зависимостей
npm run dev         # запуск dev-сервера (http://localhost:5173)
npm run build       # проверка типов и production-сборка в dist/
npm run preview     # локальный просмотр production-сборки
npm test            # однократный прогон тестов (Vitest)
npm run test:watch  # тесты в watch-режиме
npm run lint        # проверка TS/TSX через ESLint
npm run lint:fix    # автоисправление ESLint (включая сортировку импортов)
npm run lint:css    # проверка CSS Modules через Stylelint
npm run lint:css:fix # автоисправление Stylelint
```

## Структура проекта

```text
runforge-dashboard/
├── index.html
├── package.json
├── vite.config.ts          # плагины React и SVGR, алиас @/* и конфигурация Vitest
├── eslint.config.js        # ESLint flat config + сортировка импортов
├── .stylelintrc.json       # Stylelint (stylelint-config-standard + camelCase классы)
├── tsconfig.json
├── tsconfig.app.json
├── tsconfig.node.json
├── src/
│   ├── main.tsx            # точка входа React
│   ├── App.tsx             # корневой компонент (рендерит DashboardPage)
│   ├── index.css           # CSS-переменные темы RunForge и базовые стили
│   ├── vite-env.d.ts       # типы Vite и vite-plugin-svgr (импорты *.svg?react)
│   ├── assets/
│   │   └── icons/          # SVG-иконки (kebab-case, viewBox, currentColor)
│   ├── pages/              # страницы приложения (каждая в своей папке + index.ts)
│   │   └── DashboardPage/  # страница + 5 тестов (фильтр, поиск, очистка и сброс поиска, детали)
│   ├── components/
│   │   ├── ui/             # базовые компоненты без привязки к предметной области
│   │   │   ├── ChipFilter/ # универсальный фильтр чипами (options, value, onChange)
│   │   │   ├── SearchField/
│   │   │   ├── Skeleton/   # примитив shimmer-блока
│   │   │   ├── SkeletonRows/ # обобщённые строки загрузки (count, label, children)
│   │   │   ├── Modal/      # оверлей, Esc, клик по оверлею, блокировка прокрутки
│   │   │   ├── ErrorState/
│   │   │   └── EmptyState/
│   │   ├── layout/         # каркас страниц
│   │   │   ├── AppHeader/  # бренд, слоты badge и actions, заголовок страницы
│   │   │   └── PageLayout/ # контейнер страницы
│   │   └── runs/           # доменные компоненты запусков
│   │       ├── RunStatusBadge/
│   │       ├── RunList/    # RunList + RunListSkeleton (общая сетка колонок)
│   │       ├── RunRow/
│   │       └── RunDetailsModal/ # детали запуска на базе ui/Modal
│   ├── hooks/
│   │   └── useRuns.ts      # загрузка запусков (runs, isLoading, error, refetch)
│   ├── utils/              # общие утилиты без привязки к предметной области
│   │   ├── format.ts       # formatDate («18 дек 2026, 14:32») и formatDuration («mm:ss» / «—»)
│   │   └── index.ts
│   ├── types/
│   │   ├── run.ts          # Run, RunStatus, RunFilters, RunStatusFilter
│   │   └── index.ts
│   ├── test/
│   │   └── setup.ts        # подключение @testing-library/jest-dom/vitest
│   └── api/                # локальный mock-сервис без бэкенда
│       ├── mockData.ts     # 8 запусков во всех статусах
│       ├── filterRuns.ts   # фильтрация и поиск на стороне mock-сервера
│       ├── runsApi.ts      # delay, fetchRuns(filters), simulateFailureOnce
│       └── index.ts
├── AGENTS.md
├── AI_LOG.md
└── README.md
```

Импорты между папками используют алиас `@/*` → `src/*`. Порядок импортов контролируется ESLint: внешние пакеты → внутренние `@/` → относительные `./` → стили → типовые импорты в конце; между группами — одна пустая строка.

## Иконки

Иконки подключаются напрямую из `.svg` через SVGR (`vite-plugin-svgr` в `vite.config.ts`) — без генерации `.tsx`-файлов и скриптов:

1. Положите `.svg` в `src/assets/icons/` с именем в kebab-case. В файле обязательно должен быть `viewBox` (размеры `width`/`height` внутри SVG не ограничивают масштабирование благодаря настройке `icon: true` — по умолчанию иконка равна `1em`). Для монохромных иконок используйте `currentColor` в заливках (`fill`) и обводках (`stroke`), чтобы цвет наследовался от CSS `color`.
2. Импортируйте SVG как React-компонент с суффиксом `?react` (SVGR отдаёт `default export`, поэтому для импортов `*.svg?react` это разрешённое исключение из правила именованных экспортов). Типы объявлены в `src/vite-env.d.ts`:

```tsx
import SearchIcon from "@/assets/icons/search.svg?react";

<SearchIcon width={16} height={16} className={styles.icon} aria-hidden="true" />
```

Размер задаётся пропами `width`/`height` (или CSS), цвет — через `color` родителя. Декоративные иконки рядом с текстом помечайте `aria-hidden="true"`; если иконка сама несёт смысл и не имеет текстовой подписи, передайте `aria-label`. Обычные импорты `.svg` без `?react` продолжают возвращать URL строки (стандарт Vite).

## Модель данных

Типы описаны в `src/types/run.ts` и реэкспортируются из `src/types/index.ts`:

- `RunStatus`: `"queued" | "running" | "succeeded" | "failed"`.
- `Run`: `id`, `name`, `repository`, `branch`, `status`, `createdAt` (ISO-8601), необязательные `durationSeconds`, `result`, а также `logs: string[]`.
- `RunStatusFilter`: `RunStatus | "all"`; `RunFilters`: `{ searchQuery, statusFilter }`.

## Mock-сервис

Mock-сервис (`src/api/runsApi.ts` + `src/api/mockData.ts`) имитирует сетевой запрос списка запусков без MSW и `fetch`:

- **Задержка и фильтрация:** `fetchRuns(filters?)` принимает `{ searchQuery, statusFilter }`, ждёт `800 мс` (`MOCK_DELAY_MS`) и возвращает отфильтрованную копию массива — поиск по `name`/`repository` и фильтр по статусу выполняются на стороне mock-сервера, а не на клиенте. `useRuns` повторяет запрос при изменении фильтров и по `refetch()` (для текста поиска — с debounce 200 мс, чтобы запрос уходил после паузы во вводе, а не на каждую букву); на время запроса показывается скелетон.
- **Данные:** репозитории `api-service`, `payments`, `web-platform`; ветки `main`, `feature/*`, `fix/*`; все 4 статуса (`queued`, `running`, `succeeded`, `failed`); свежие ISO-даты за последние сутки, 5–10 строк логов, у `queued`/`running` нет `durationSeconds` и `result`, у одного из `failed` нет `result`.
- **Имитация ошибки:** функция `simulateFailureOnce()` выставляет одноразовый флаг — следующий вызов `fetchRuns()` отклоняется с `Error("Не удалось загрузить запуски")`, а последующий снова успешен. В интерфейсе это делает кнопка «Сымитировать сбой» в шапке страницы (после ошибки нажмите «Повторить»). Также можно вызвать из консоли браузера на `npm run dev`:
  ```js
  const api = await import("/src/api/runsApi.ts");
  api.simulateFailureOnce();
  await api.fetchRuns(); // Error: Не удалось загрузить запуски
  ```

## Сценарии ручной проверки

Чек-лист для приёмки дашборда:

1. **Загрузка → список:** при открытии страницы отображаются скелетоны, через ~800 мс появляется список из 8 запусков со статусами, репозиторием, веткой, датой и длительностью (`mm:ss` или `—`).
2. **Поиск:** ввод текста в поле поиска фильтрует запуски по названию или репозиторию (без учёта регистра); кнопка с иконкой крестика очищает запрос.
3. **Фильтры по статусу:** переключение чипов оставляет только запуски выбранного статуса; фильтр и поиск работают совместно.
4. **Детали запуска:** клик по строке открывает модалку с метаданными, результатом (если есть) и логами; закрытие по `✕`, клику по оверлею или `Esc` возвращает к тому же списку.
5. **Пустой результат:** поиск по заведомо отсутствующей строке показывает «Ничего не найдено»; кнопка «Сбросить поиск и фильтры» очищает поиск и выбирает `All`.
6. **Ошибка + повтор:** кнопка «Сымитировать сбой» в шапке вызывает ошибку загрузки (`ErrorState`); нажатие «Повторить» успешно загружает список.
7. **Мобильная ширина 360px:** нет горизонтального скролла, тулбар и чипы переносятся, строки запусков показывают основные и вторичные поля в 2 строки, модалка открывается на всю ширину.
