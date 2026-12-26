# WinDiag-Site

Site institucional estático (HTML5 + CSS3 + JS puro, zero build, CSP estrita) do **WinDiag Free** e **WinDiag Business**.

## Deploy no Cloudflare Pages (plano gratuito)

1. Publique esta pasta em um repositório Git ou use **Direct Upload** no painel do Cloudflare Pages (`Workers & Pages` -> `Create` -> `Pages`).
2. Configure o build como **Framework preset: None**, **Build command:** *(vazio)* e **Build output directory:** `.`.
3. O arquivo `_headers` já aplica CSP, HSTS, `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, `Referrer-Policy: no-referrer` e `Permissions-Policy`.

## Domínio próprio (.com.br)

1. No projeto do Cloudflare Pages, abra **Custom domains** -> **Set up a custom domain** e informe `seudominio.com.br` (e `www.seudominio.com.br`, se desejar).
2. Aponte os registros DNS (CNAME) indicados pelo Cloudflare no seu provedor DNS / Registro.br e aguarde a emissão automática do SSL/TLS.
3. Antes de publicar, substitua o placeholder `contato@seudominio.com.br` em `index.html` pelo seu e-mail comercial real.
