# Instruções do projeto

## Estrutura

- Este projeto usa Next.js com App Router. Rotas e layouts ficam em `app/`.
- A página inicial fica em `app/page.js`; estilos globais ficam em `app/globals.css` e são importados por `app/layout.js`.
- Rotas de API ficam em `app/api/v1/`, em arquivos `route.js`. O acesso ao banco passa por `infra/database.js`.
- O banco local é um Postgres no Docker, definido em `compose.yaml`, com as credenciais em `.env.development`. Suba-o com `docker compose up -d --wait`.
- Se `DATABASE_URL` existir (ex.: Preview da Vercel com banco do Neon), `infra/database.js` a usa no lugar das credenciais separadas, com SSL verificado.
- O idioma padrão da interface é português do Brasil (`pt-BR`). Mantenha o atributo `lang` do layout coerente com o idioma da interface.
- `CLAUDE.md` apenas importa este arquivo (`@AGENTS.md`). Mantenha as instruções aqui, não lá.
- `.agents/skills/` contém skills de terceiros instaladas e registradas em `skills-lock.json`. Não edite nem formate esses arquivos manualmente.

## Dependências e comandos

- `package.json` e `package-lock.json` são as fontes de verdade para dependências e versões. Ao alterar dependências, mantenha ambos sincronizados.
- A versão do Node.js é fixada em `engines.node` no `package.json` (26.x). Os workflows do CI a leem de lá (`node-version-file: package.json`), e o `.nvmrc` traz a mesma versão para o nvm (`nvm use`). Ao trocar a versão, atualize ambos.
- Use os scripts já definidos no `package.json`:
  - `npm run dev`: servidor de desenvolvimento.
  - `npm run build`: build de produção.
  - `npm start`: servidor de produção (requer `npm run build` antes).
  - `npm run lint`: ESLint. O Next.js 16 não tem mais `next lint`; use este script.
  - `npm run format`: formata os arquivos com Prettier.
  - `npm run format:check`: verifica a formatação sem alterar arquivos.
  - `npm test`: faz o build de produção e roda os testes do Vitest uma vez.
  - `npm run test:watch`: faz o build uma vez e roda o Vitest em modo watch. Alterações em `app/` exigem novo build.
- Não edite `node_modules/` nem `.next/`; são diretórios gerados e ignorados pelo Git.

## Lint e formatação

- O ESLint usa flat config em `eslint.config.mjs`, com as regras recomendadas do JavaScript (`js/recommended`, do `@eslint/js`), `eslint-config-next/core-web-vitals`, as regras recomendadas do `@vitest/eslint-plugin` (só em `tests/**/*.test.js`) e `eslint-config-prettier/flat` para evitar conflito com o Prettier.
- Nos testes, o ESLint bloqueia mocks: `vitest/no-restricted-vi-methods` proíbe `vi.fn`, `vi.spyOn`, `vi.mock` e afins, e `vitest/no-mocks-import` proíbe importar de `__mocks__`.
- O Prettier usa as regras padrão (`.prettierrc` vazio). Arquivos ignorados ficam em `.prettierignore`; o Prettier também respeita o `.gitignore`.
- O `prettier` é instalado com versão exata no `package.json` para evitar mudanças de formatação entre versões.
- Antes de concluir uma alteração, rode `npm run lint` e `npm run format:check`.
- Há um hook de pre-commit (Husky, em `.husky/pre-commit`) que roda o lint-staged nos arquivos em stage. A configuração fica na chave `lint-staged` do `package.json`: arquivos JS passam por `eslint --max-warnings=0 --fix` e depois `prettier --write`; os demais, por `prettier --ignore-unknown --write`. O hook é instalado pelo script `prepare` ao rodar `npm install`. Não use `--no-verify` para contornar falhas.
- O workflow `.github/workflows/linting.yml` roda nos pull requests, em jobs separados, `npm run lint -- --max-warnings=0` e `npm run format:check`.

## Testes

- Toda rota precisa de um teste E2E, que acesse o servidor e o banco de verdade por HTTP. Não use mocks nem chame o handler diretamente. O caminho do teste espelha o da rota: `app/api/v1/status/route.js` é testada em `tests/api/v1/status.test.js`.
- Os testes exigem o banco local no ar.
- O Vitest é configurado em `vitest.config.mjs`; os testes ficam em `tests/**/*.test.js`.
- O Vitest usa `expect.requireAssertions`: um teste que termina sem executar nenhum `expect` falha.
- `tests/global-setup.mjs` sobe o build com `next start` em uma porta livre e fornece a URL aos testes via `inject("baseUrl")`. Também carrega o `.env.development`, que o `next start` não lê. Rodar `vitest` diretamente exige um build existente em `.next/`.
- O workflow `.github/workflows/tests.yml` sobe o banco com Docker Compose e roda `npm test` nos pull requests.

## Implementação

- Prefira componentes de servidor; adicione a diretiva `"use client"` somente quando a funcionalidade precisar de estado, efeitos ou APIs do navegador.
- Preserve HTML semântico e acessibilidade ao alterar a interface.
- O confete da página inicial (`app/confetti.js`) não é exibido quando o usuário prefere movimento reduzido (`prefers-reduced-motion: reduce`). Esse comportamento é intencional; não o trate como bug.

## Fluxo de trabalho (GitHub Flow)

- Siga o GitHub Flow: a `main` está sempre pronta para deploy e não recebe commits diretos.
- Antes de começar uma alteração, atualize a `main` (`git checkout main && git pull --ff-only`) e crie uma branch nova a partir dela, com nome descritivo (ex.: `feat/...`, `fix/...`, `docs/...`).
- Faça commits pequenos na branch, envie-a ao `origin` e abra um pull request para a `main`. O merge só acontece depois que os workflows do PR passarem.
- Depois do merge, apague a branch remota (`git push origin --delete <branch>`) e a local (`git checkout main && git pull --ff-only && git branch -d <branch>`).
