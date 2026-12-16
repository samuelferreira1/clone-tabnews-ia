# Minha lista

Página simples criada com Next.js 16.2.12 e App Router.

## Executar localmente

```bash
npm install
npm run dev
```

Abra [http://localhost:3000](http://localhost:3000) no navegador.

## Verificações

Antes de abrir um pull request, rode:

```bash
npm run lint
npm run format:check
npm test
```

O `npm test` faz o build de produção e depois roda os testes do Vitest contra ele. Use `npm run test:watch` para reexecutar os testes ao editá-los.

As mesmas verificações rodam automaticamente nos pull requests pelo GitHub Actions (`.github/workflows/linting.yml` e `.github/workflows/tests.yml`).
