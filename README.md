# KPI Agro

KPI management and monitoring dashboard for agro-industry organizations — define indicators, assign them to leadership, and track results.

![React](https://img.shields.io/badge/React-61DAFB?style=flat-square&logo=react&logoColor=black)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=flat-square&logo=vite&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black)

## Overview

KPI Agro is an internal admin panel for planning and reviewing key performance indicators. Administrators create KPI definitions, attach them to leadership roles and organizational units, and monitor reported values through data tables and summary views.

## Features

- **KPI management** — create, edit and delete indicator definitions
- **Leadership assignment** — attach indicators to roles and units
- **Data tables** with server-driven pagination and filtering
- **Validated forms** with schema-based validation
- **Reusable data hooks** per domain (`useKpiHooks`, `useCreateHooks`, …)
- **Role-based access** to administrative sections

## Tech Stack

| Layer | Choice |
| :--- | :--- |
| Framework | React |
| Build | Vite |
| Structure | Page-scoped modules with colocated components, hooks and styles |
| Quality | ESLint |

## Project Structure

```
src/
  pages/
    add-kpi/
      components/
        create/             KPI creation form
        create-leadership/  leadership assignment
        table/              THead, TRow, TBody
        hooks/              data and form hooks
  ...
```

Each page owns its components, hooks and styles, keeping features isolated and easy to move.

## Getting Started

```bash
yarn install
yarn dev
```
