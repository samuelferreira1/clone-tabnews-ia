# Instruções do projeto

## Estrutura

- Este projeto usa Next.js com App Router. Rotas e layouts ficam em `app/`.
- A página inicial fica em `app/page.js`; estilos globais ficam em `app/globals.css` e são importados por `app/layout.js`.
- O idioma padrão da interface é português do Brasil (`pt-BR`). Mantenha o atributo `lang` do layout coerente com o idioma da interface.

## Dependências e comandos

- `package.json` e `package-lock.json` são as fontes de verdade para dependências e versões. Ao alterar dependências, mantenha ambos sincronizados.
- Use os scripts já definidos no `package.json` para desenvolvimento (`npm run dev`), build (`npm run build`) e produção (`npm start`).
- Não edite `node_modules/` nem `.next/`; são diretórios gerados e ignorados pelo Git.

## Implementação

- Prefira componentes de servidor; adicione a diretiva `"use client"` somente quando a funcionalidade precisar de estado, efeitos ou APIs do navegador.
- Preserve HTML semântico e acessibilidade ao alterar a interface.
