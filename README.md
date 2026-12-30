# NeoBank — Loan Page (MVP Level 3–4)

Фронтенд-часть проекта NeoBank: страница оформления кредитной карты (Loan Page) и форма Prescoring.

## Что сделано

- Вёрстка страницы Loan по макету Figma: https://www.figma.com/design/0vxGn8vXwIEax7g9rlhcmz/NeoBank--Copy-?node-id=74-514 
- Компоненты с нуля в `src/shared/ui`: `Tabs`, `Accordion`, `Tooltip`, `Divider`, `Loader`.
- Базовые `Input`, `Select`, `Label`
- Форма Prescoring на React Hook Form + Yup:
- Интеграция с backend: `POST /deal/statement` через прокси Vite (в dev) и nginx (в Docker).
- Архитектура Feature-Sliced Design: app → pages → widgets → features → entities → shared.
- Docker: multi-stage `Dockerfile` (node → nginx) и `nginx.conf` с проксированием `/deal` и `/calculator`.

## Стек

- React + TypeScript
- Vite
- React Router
- React Hook Form + Yup
- SCSS
- ESLint + Prettier
- Docker + nginx

## Запуск локально

    npm install
    npm run dev

Открыть http://localhost:5173.

Для работы формы backend (deal, calculator) должен быть запущен на http://localhost:8080 и http://localhost:8000 — Vite проксирует /deal и /calculator на них (см. `vite.config.ts`).

## Запуск в Docker

    docker build -t loan_page .
    docker run -p 3000:80 loan_page

Открыть http://localhost:3000.

Внутри контейнера nginx проксирует /deal → http://deal:8080, /calculator → http://calculator:8000. Это работает, когда все сервисы в одной Docker-сети.

## Запуск всего проекта из GitHub

1. Клонируй четыре репозитория рядом в одну папку:

    git clone https://github.com/beeeekon/loan_calculator.git

   
    git clone https://github.com/beeeekon/deal.git

   
    git clone https://github.com/beeeekon/loan_page.git

   
    git clone https://github.com/beeeekon/neo-bank-infra.git

3. Перейди в neo-bank-infra, скопируй .env.example в .env:

    cd neo-bank-infra
    cp .env.example .env

4. Запусти всё одной командой:

    docker compose up --build -d

5. Сервисы:

- Фронт: http://localhost:3000
- Deal Swagger: http://localhost:8080/swagger-ui/index.html
- Calculator Swagger: http://localhost:8003/docs

## Структура

    src/
    ├── app/         — App, router
    ├── pages/       — LoanPage
    ├── widgets/     — Header, Hero, AboutCard, RatesAndConditions, Cashback, Faq, HowToGetCard, PrescoringForm, Footer
    ├── features/    — prescoring (schema, types, AmountField)
    ├── entities/    — loan (DTO-типы)
    └── shared/      — ui (Tabs, Accordion, Tooltip, Divider, Loader, Input, Select, Label), api, lib
