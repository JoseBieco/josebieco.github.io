---
title: "Exemplo de formato: como escrever um resumo"
date: 2026-11-28
summary: "Rascunho de demonstração com fórmulas, código e tabela. Não aparece no site publicado."
tags: [Exemplo, Markdown]
draft: true
---

Este arquivo existe só para mostrar o que o formato suporta. Por ter `draft: true`,
ele aparece apenas em desenvolvimento (`npm run dev`) e nunca no site publicado.

## Fórmulas

Fórmulas em linha, como $x_{k+1} = x_k + \tau A^\top (y - A x_k)$, e em bloco:

$$
\min_{x \in X} \; F\big(x, y^*(x)\big)
\quad \text{s.a.} \quad
y^*(x) \in \arg\min_{y \in Y(x)} g(x, y)
$$

## Listas e citações

- Itens de lista
- **Negrito**, *itálico* e [links](https://github.com/JoseBieco)

> Citações aparecem com um filete à esquerda.

## Código

```python
def landweber(A, y, tau, iters):
    x = A.T @ y
    for _ in range(iters):
        x = x + tau * A.T @ (y - A @ x)
    return x
```

## Tabelas

| Método | Tipo | Garante ótimo? |
| --- | --- | --- |
| Branch and Bound | Exato | Sim |
| Busca Tabu | Meta-heurística | Não |
