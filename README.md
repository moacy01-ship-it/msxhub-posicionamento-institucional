# Site MSXHUB — Consultoria e Agência de Marketing

Site institucional da MSXHUB (www.msxhub.com.br), feito com **Astro** (gera páginas HTML leves e rápidas).

## Onde mudar cada coisa

| O que você quer mudar | Arquivo |
|---|---|
| WhatsApp, e-mail, Instagram, cidade, Google Analytics, Meta Pixel | `src/config/site.ts` |
| Esconder as etiquetas amarelas "A confirmar" | `src/config/site.ts` → `mostrarPendencias: false` |
| Serviços, segmentos, método, diferenciais | `src/data/conteudo.ts` |
| Textos de cada página | `src/pages/` (um arquivo por página) |
| Artigos da área Conteúdos | `src/content/artigos/` (um arquivo `.md` por artigo) |
| Cores e fontes | `src/styles/global.css` (no topo do arquivo) |
| Logo | `src/components/Logo.astro` e `public/favicon.svg` |
| Briefing de posicionamento (base dos textos) | `docs/briefing-posicionamento.md` |

## Páginas

Início · Sobre nós · Consultoria · Agência de Marketing · Segmentos · Projetos e resultados · Conteúdos (+ 3 artigos) · Contato · página 404

## Comandos (no terminal, dentro desta pasta)

```bash
npm install
```
Instala o que o projeto precisa (só na primeira vez).

```bash
npm run dev
```
Abre o site no seu computador em http://localhost:4321 para ver as mudanças na hora.

```bash
npm run build
```
Gera o site final na pasta `dist/` (é o mesmo comando que o GitHub roda para publicar).

```bash
npm run build:previa
```
Gera uma versão de prévia com links relativos na pasta `dist-previa/` (para abrir os arquivos direto, sem servidor).

## Publicação (GitHub Pages)

O site é publicado automaticamente pelo **GitHub Pages**: a cada mudança salva no ramo `main`, o GitHub gera e publica o site (arquivo `.github/workflows/publicar-site.yml`). Dá para acompanhar na aba **Actions** do repositório.

Configuração feita uma única vez:

1. No GitHub: **Settings → Pages → Build and deployment → Source: GitHub Actions**.
2. Na mesma página, em **Custom domain**: `www.msxhub.com.br` → **Save**.
3. No Registro.br (zona DNS de msxhub.com.br):
   - `www` → tipo **CNAME** → `moacy01-ship-it.github.io`
   - domínio principal (sem www) → tipo **A**, quatro entradas: `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
4. Quando o GitHub confirmar o domínio, marcar **Enforce HTTPS**.

Observação: o plano gratuito do GitHub Pages é uma solução provisória para um site de empresa; quando fizer sentido, migrar para uma hospedagem comercial (ex.: Vercel Pro).

## Pendências

- E-mail institucional (a criar). Quando existir, preencher `email` em `src/config/site.ts`.
- Google Analytics e Meta Pixel (preencher os códigos em `src/config/site.ts`).

## Identidade visual

Baseada na logo MS HUB das propostas anteriores: azul-marinho profundo, formas brancas e brilho azul elétrico. A logo foi redesenhada em vetor (fica nítida em qualquer tamanho). Fonte: Manrope.
