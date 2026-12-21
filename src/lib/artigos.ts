// Lê os artigos em src/content/artigos (um arquivo .md por artigo).
export interface Artigo {
  slug: string;
  titulo: string;
  resumo: string;
  data: string;
  area: string;
  tempo: string;
  Content: any;
}
const arquivos = import.meta.glob('../content/artigos/*.md', { eager: true }) as Record<string, any>;
export const artigos: Artigo[] = Object.entries(arquivos)
  .map(([caminho, m]) => ({
    slug: caminho.split('/').pop()!.replace(/\.md$/, ''),
    ...m.frontmatter,
    Content: m.Content,
  }))
  .sort((a, b) => b.data.localeCompare(a.data) || a.titulo.localeCompare(b.titulo));

export function dataBR(iso: string) {
  const [a, m, d] = iso.split('-').map(Number);
  return new Date(a, m - 1, d).toLocaleDateString('pt-BR', { day: 'numeric', month: 'long', year: 'numeric' });
}
