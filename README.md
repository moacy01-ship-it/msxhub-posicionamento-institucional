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
Gera o site final na pasta `dist/` — é essa pasta que vai para a hospedagem (Vercel).

```bash
npm run build:previa
```
Gera uma versão de prévia com links relativos na pasta `dist-previa/` (para abrir os arquivos direto, sem servidor).

## Antes de publicar no domínio oficial

1. Preencher WhatsApp, e-mail e cidade em `src/config/site.ts`.
2. Confirmar a história da empresa (página Sobre) e o CNPJ.
3. Colocar os códigos do Google Analytics (G-...) e do Meta Pixel.
4. Trocar `mostrarPendencias` para `false`.
5. Publicar na Vercel e apontar o domínio msxhub.com.br (Registro.br).

## Identidade visual

Baseada na logo MS HUB das propostas anteriores: azul-marinho profundo, formas brancas e brilho azul elétrico. A logo foi redesenhada em vetor (fica nítida em qualquer tamanho). Fonte: Manrope.
