# Portfólio TN

Site estático feito com HTML, CSS e JavaScript. Não precisa instalar dependências nem executar build.

## Publicar na Vercel

### Pelo terminal

1. Abra um terminal nesta pasta.
2. Execute `npx vercel` e siga as instruções para entrar na sua conta e criar o projeto.
3. Para publicar a versão de produção, execute `npx vercel --prod`.

### Pelo painel da Vercel

1. Envie esta pasta para um repositório Git e importe o repositório em **Add New → Project**.
2. Selecione **Other** como framework e use esta pasta como diretório raiz.
3. Não configure comandos de instalação ou build. O `vercel.json` aponta os arquivos publicados para a raiz do projeto.
4. Clique em **Deploy**.

O `index.html`, `styles.css`, `script.js` e a pasta `assets/` precisam permanecer juntos na raiz do projeto.
