# TypeScript for ServiceNow: Entry-Level Engineer Path

This is a hands-on portfolio and practice repository. It builds strong TypeScript habits **and** the JavaScript, testing, debugging, API, and data-access skills used in entry-level ServiceNow work.

## Important platform note

ServiceNow scripting is JavaScript. TypeScript is valuable here as a strict local development and design tool: use it to model data, isolate business rules, and catch mistakes before adapting the resulting logic to ServiceNow's supported JavaScript runtime. Do not paste TypeScript-only syntax (`interface`, type annotations, `enum`) directly into a ServiceNow script field.

## Start here

1. Install a current Node.js LTS release, including npm.
2. Run `npm install`.
3. Run `npm run check` after every exercise.
4. Read [the weekly plan](docs/weekly-plan.md), then begin with `src/foundations/01-types.ts`.

## What to practice

- TypeScript: primitives, objects, arrays, unions, narrowing, generics, async code, errors, and modules.
- Engineering: small functions, readable names, tests, Git commits, code review, logs, and reproducing bugs.
- ServiceNow: client/server boundaries, Business Rules, Script Includes, GlideRecord, GlideAjax, Scripted REST APIs, ACL awareness, and update-set/app discipline.

## Repository map

- `src/foundations/` — language drills, intentionally small and focused.
- `src/domain/` — TypeScript models for realistic records.
- `src/servicenow/` — portable business logic and platform-adapter patterns.
- `docs/` — plan, debugging playbook, and ServiceNow translation notes.

## Definition of done for every exercise

- It compiles with `npm run check`.
- You can explain the input, output, and failure cases.
- You add or revise a small test/example before calling it finished.
- You commit a short, focused change.

## First portfolio project

Build an **Incident Triage Assistant**: given an incident record, assign priority, validate required information, and explain the decision. Implement pure TypeScript first; then recreate the platform-specific portion as a Script Include plus Business Rule in a Personal Developer Instance.

## Useful official references

- [ServiceNow Developer Program](https://developer.servicenow.com/)
- [ServiceNow scripting introduction](https://developer.servicenow.com/print_page.do?category=course-module&identifier=app_store_learnv2_scripting_zurich_introduction_to_scripting_in_servicenow%2CISS_About_zurich&module=course&release=zurich)
- [ServiceNow server-side API reference](https://developer.servicenow.com/print_page.do?category=null&identifier=serverListPage&module=api&release=yokohama)
