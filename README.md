# Minha lista

Página simples criada com Next.js 16.2.12 e App Router.

## Executar localmente

```bash
npm install
npm run dev
```

Abra [http://localhost:3000](http://localhost:3000) no navegador.

## Banco de dados local

O Postgres 19.0 roda no Docker (`compose.yaml`), com as credenciais definidas em `.env.development`:

```bash
docker compose up -d --wait # sobe o banco
docker compose down         # para o banco e mantém os dados
```

As credenciais só são aplicadas na criação do banco. Para alterá-las depois, recrie-o com `docker compose down -v`, que **apaga os dados locais**.

## Verificações

Antes de abrir um pull request, rode:

```bash
npm run lint
npm run format:check
docker compose up -d --wait # os testes usam o banco local
npm test
```

O `npm test` faz o build de produção e depois roda os testes do Vitest contra ele. Use `npm run test:watch` para reexecutar os testes ao editá-los.

As mesmas verificações rodam automaticamente nos pull requests pelo GitHub Actions (`.github/workflows/linting.yml` e `.github/workflows/tests.yml`).
