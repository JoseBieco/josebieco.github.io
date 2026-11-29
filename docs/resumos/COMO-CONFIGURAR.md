# Como ligar o repositório de resumos ao portfólio

1. **Crie o repositório** público `JoseBieco/resumos` (o nome está em
   `.github/workflows/nextjs.yml`, na variável `NOTES_REPO`; mude lá se usar outro).
2. **Copie** para ele o `README.md` e o `_modelo.md` desta pasta, e escreva o
   primeiro resumo a partir do modelo.
3. **Crie um token** em GitHub → Settings → Developer settings →
   Fine-grained tokens: acesso só ao repositório `josebieco.github.io`,
   permissão *Contents: Read and write*.
4. No repositório de resumos, em Settings → Secrets and variables → Actions,
   **crie o secret** `PORTFOLIO_DISPATCH_TOKEN` com esse token.
5. **Copie** `notify-portfolio.yml` para `.github/workflows/` do repositório
   de resumos.

Pronto: cada push nos resumos publica o portfólio de novo. Sem o passo 3–5,
os resumos ainda entram no site, mas só no próximo deploy do portfólio.

## Escrever e ver localmente

Para pré-visualizar antes de publicar, rode o portfólio apontando para o clone:

```powershell
$env:NOTES_DIR = "..\resumos"; npm run dev
```

Sem `NOTES_DIR`, o portfólio usa `content/notas/` (onde há dois exemplos em
rascunho, um só com texto e outro em pasta com imagem, que só aparecem em
desenvolvimento).

As imagens são copiadas para o site quando o `npm run dev` inicia. Se você
criar um resumo novo ou adicionar imagens com o servidor já rodando,
reinicie-o para que apareçam.
