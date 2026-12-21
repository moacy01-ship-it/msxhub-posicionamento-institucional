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

// Mostra o número no formato brasileiro: (81) 99323-3888
export function telefoneFormatado(numero = site.whatsapp) {
  const n = numero.replace(/\D/g, '').replace(/^55/, '');
  if (n.length === 11) return `(${n.slice(0, 2)}) ${n.slice(2, 7)}-${n.slice(7)}`;
  if (n.length === 10) return `(${n.slice(0, 2)}) ${n.slice(2, 6)}-${n.slice(6)}`;
  return numero;
}

// CNPJ no formato 00.000.000/0000-00
export function cnpjFormatado(numero = site.cnpj) {
  const n = numero.replace(/\D/g, '');
  if (n.length !== 14) return numero;
  return `${n.slice(0, 2)}.${n.slice(2, 5)}.${n.slice(5, 8)}/${n.slice(8, 12)}-${n.slice(12)}`;
}
