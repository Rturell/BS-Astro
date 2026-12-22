// Las noticias son los .md de src/pages/news. El número del archivo (01-, 02-, ...)
// es el orden de las noticias.

interface NewsFrontmatter {
  title: string;
  date: string;
  description: string;
  img: string;
  alt?: string;
  author?: string;
}

export interface NewsPost {
  url: string;
  edition: number;
  frontmatter: NewsFrontmatter;
  image: ImageMetadata | string;
}

// Sin eager: las noticias usan NewsLayout, que a su vez lista noticias, y cargarlas
// de entrada arma una importación circular
const files = import.meta.glob<{ frontmatter: NewsFrontmatter; url: string }>("../pages/news/*.md");

// "img" puede ser una URL o el nombre de un archivo de src/img/news (se optimiza)
const localImages = import.meta.glob<{ default: ImageMetadata }>("../img/news/*.{jpg,jpeg,png,webp}", {
  eager: true,
});

function resolveImage(img: string) {
  if (img.startsWith("http")) return img;
  const entry = Object.entries(localImages).find(([path]) => path.endsWith(`/${img}`));
  return entry ? entry[1].default : img;
}

function editionOf(path: string) {
  return Number(path.match(/\/(\d+)-[^/]*\.md$/)?.[1] ?? 0);
}

// De la más nueva a la más vieja
export async function getNewsPosts(): Promise<NewsPost[]> {
  const posts = await Promise.all(
    Object.entries(files).map(async ([path, load]) => {
      const mod = await load();
      return {
        url: mod.url,
        edition: editionOf(path),
        frontmatter: mod.frontmatter,
        image: resolveImage(mod.frontmatter.img),
      };
    }),
  );
  return posts.sort((a, b) => b.edition - a.edition);
}

export function editionFromUrl(url: string) {
  return Number(url.match(/\/news\/(\d+)-/)?.[1] ?? 0);
}
