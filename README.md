# Site SBO Resolve

## Publicar de graça (GitHub Pages)
1. Crie em github.com/new um repositório **público** chamado `sbo-resolve-site`.
2. Envie todos estes arquivos (incluindo a pasta `img`).
3. Settings > Pages > Source: "Deploy from a branch", branch `main`, pasta `/ (root)`.
4. Endereço: https://celocarnagueto.github.io/sbo-resolve-site/

## Domínio próprio
1. Registre o domínio (ex.: registro.br para .com.br; é pago).
2. Settings > Pages > Custom domain: digite o domínio e salve.
3. No DNS do domínio, crie 4 registros A para `@`:
   185.199.108.153, 185.199.109.153, 185.199.110.153, 185.199.111.153
   e um CNAME `www` apontando para `celocarnagueto.github.io`.
4. Marque "Enforce HTTPS" quando liberar.
5. Troque o endereço antigo pelo novo em index.html, robots.txt e sitemap.xml.

## Google
1. business.google.com: crie o Perfil da Empresa como empresa que atende no endereço do cliente (sem mostrar seu endereço).
2. Depois de verificado, copie o link "Pedir avaliações" e cole em `config.js` (`googleAvaliar`).
3. search.google.com/search-console: adicione o site e envie `sitemap.xml`.
