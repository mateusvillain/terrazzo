# Terrazzo Tokens

Projeto de design tokens no padrao DTCG, com build via Terrazzo para gerar variaveis CSS consumidas por temas (`light`/`dark`) e marcas.

## Estrutura

- `tokens/`: arquivos de tokens por dominio (cores, tipografia, efeitos, grid, breakpoint).
- `tokens.resolver.json`: define a ordem de resolucao dos conjuntos.
- `terrazzo.config.ts`: configuracao de plugins e modos de saida CSS.
- `dist/index.css`: artefato gerado pelo build.
- `index.html`: pagina simples para validar tokens no browser.

## Scripts

- `npm run build`: gera os artefatos em `dist/`.
- `npm run build:watch`: observa mudancas e recompila.
- `npm run check`: valida tokens e regras de lint.
- `npm run lint`: alias para `check`.

## Como usar

1. Instale dependencias:

```bash
npm install
```

2. Gere o CSS a partir dos tokens:

```bash
npm run build
```

3. Abra `index.html` no navegador para testar troca de marca e tema.

## Stack

- `@terrazzo/cli`
- `@terrazzo/plugin-css`
