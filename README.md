# anonymous

API of a public anonymous journal: anyone can write, everyone can read, nobody signs.
The web application lives in [anonymous-ui](https://github.com/hari-soa/anonymous-ui).

## Stack

TypeScript, Express, PostgreSQL, OpenAPI, Vitest.

## Structure

```
database/schema.sql   table created automatically at startup
openapi.yaml          API description, served on /docs
src/config            environment variables and database connection
src/entries           types, validation, repository and routes
src/docs              Swagger UI
tests                 unit and integration tests
```

## Run locally

Requires Node 22 and PostgreSQL.

```bash
createdb anonymous
cp .env.example .env
npm install
npm run dev
```

The API runs on http://localhost:4000 and its documentation on http://localhost:4000/docs.

## Tests

```bash
npm test
```

The database tests run only when `DB_HOST` is set. They empty the `entries` table, so never point them at production.

```bash
DB_HOST=localhost npm test
```

## Deploy for free

1. Create a project on [Neon](https://neon.tech) and open its connection details.
2. On [Render](https://render.com), choose **New > Blueprint** and select this repository.
3. Fill in `DB_HOST`, `DB_USER`, `DB_PASSWORD` and `DB_NAME` with the values from Neon. `PORT` is provided by Render, and SSL is enabled automatically.
4. Deploy [anonymous-ui](https://github.com/hari-soa/anonymous-ui) on Vercel with the URL given by Render.

The free Render service sleeps when idle, so the first visit can take about a minute.

## Moderation

The API cannot edit or delete a published entry. The owner of the database can still remove one from the Neon SQL editor:

```sql
DELETE FROM entries WHERE id = 1;
```
