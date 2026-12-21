// Monta os links do site.
// No site final, devolve o caminho normal ("/sobre/").
// Na prévia (PREVIEW=1), devolve um caminho relativo ("sobre.html", "../index.html").
import { site } from '../config/site';

const previa = process.env.PREVIEW === '1';

export function criarLink(atual: URL) {
  const partes = atual.pathname.replace(/\.html$/, '').split('/').filter(Boolean);
  const nivel = Math.max(partes.length - 1, 0);
  const prefixo = '../'.repeat(nivel);
  return (destino: string) => {
    if (!previa || /^(https?:|mailto:|tel:|#)/.test(destino)) return destino;
    const [caminho, ancora] = destino.split('#');
    const limpo = caminho.replace(/^\/|\/$/g, '');
    let arquivo: string;
    if (limpo === '') arquivo = 'index.html';
    else if (/\.[a-z0-9]+$/i.test(limpo)) arquivo = limpo;
    else arquivo = limpo + '.html';
    return prefixo + arquivo + (ancora ? '#' + ancora : '');
  };
}

export function linkWhatsapp(mensagem = site.mensagemWhatsapp) {
  if (!site.whatsapp) return '';
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(mensagem)}`;
}
