# Resumos

Anotações sobre artigos, métodos e aulas, publicadas em
[josebieco.github.io/notas](https://josebieco.github.io/notas).

Cada resumo vira uma página do portfólio. Há dois formatos, que podem conviver:

```
resumos/
├── bilevel-kkt.md              → /notas/bilevel-kkt        (só texto)
└── branch-and-bound/           → /notas/branch-and-bound   (com imagens)
    ├── index.md
    ├── arvore.png
    └── poda.png
```

- **Só texto:** um arquivo `.md` na raiz; o nome do arquivo vira o endereço.
- **Com imagens:** uma pasta com `index.md` e as imagens ao lado; o nome da
  pasta vira o endereço.

## Imagens

Use caminhos relativos ao `index.md`. Eles funcionam no preview do GitHub e
no portfólio (as imagens são copiadas no deploy):

```markdown
![Árvore de branch and bound](arvore.png)

![Árvore de branch and bound](arvore.png "Figura 1. Nós podados em cinza.")
```

Com um título entre aspas, a imagem vira uma **figura com legenda**. Formatos
aceitos: PNG, JPG, GIF, WebP, SVG e AVIF; links relativos para PDFs também são
copiados. Prefira imagens com até ~1600 px de largura.

## Formato

```markdown
---
title: "Título do resumo"
date: 2026-01-31          # AAAA-MM-DD, usado para ordenar
summary: "Uma ou duas frases sobre o que o resumo cobre."
tags: [Otimização, Bilevel]
lang: pt                  # opcional
draft: true               # opcional: true = não publica
---

Texto em Markdown, com fórmulas: $f(x)$ em linha e $$...$$ em bloco.
```

Suporta tabelas, listas de tarefas, blocos de código e fórmulas (KaTeX).
`README.md` e nomes que começam com `_` ou `.` são ignorados.

## Publicação

O portfólio busca este repositório a cada deploy. O workflow
`.github/workflows/notify-portfolio.yml` dispara esse deploy a cada push,
usando o secret `PORTFOLIO_DISPATCH_TOKEN`.
