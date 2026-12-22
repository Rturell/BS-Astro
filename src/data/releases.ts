import blackSmokeCover from "../img/BlackSmokeDisc.jpg";
import hastaElFinalCover from "../img/HastaElFinalDisc.jpg";
import nadaEsIgualCover from "../img/bs-NADA.jpg";
import fuegoCover from "../img/bs-FUEGO.png";
import dejaVuCover from "../img/bs-DEJAVU.jpg";
import vuelvoCover from "../img/bs-VUELVO.jpg";

export const platforms = [
  { key: "spotify", name: "Spotify" },
  { key: "appleMusic", name: "Apple Music" },
  { key: "youtubeMusic", name: "YouTube Music" },
  { key: "amazonMusic", name: "Amazon Music" },
  { key: "tidal", name: "Tidal" },
  { key: "deezer", name: "Deezer" },
  { key: "bandcamp", name: "Bandcamp" },
  { key: "anghami", name: "Anghami" },
] as const;

export type PlatformKey = (typeof platforms)[number]["key"];

export interface Release {
  slug: string;
  title: string;
  type: "Álbum" | "EP" | "Single";
  year: string;
  cover: ImageMetadata;
  links: Record<PlatformKey, string>;
}

// Cada lanzamiento tiene su página en /escuchar/<slug>, que reemplaza a los
// links de ToneDen (blacksmoke.fanlink.tv). Para sumar uno nuevo, agregar un
// objeto acá con su tapa y los links de cada plataforma.
export const releases: Release[] = [
  {
    slug: "nada-es-igual",
    title: "Nada es Igual",
    type: "EP",
    year: "2026",
    cover: nadaEsIgualCover,
    links: {
      spotify: "https://open.spotify.com/album/4tVEBA4Rm26GaZNqjjFjHV",
      appleMusic: "https://music.apple.com/uy/album/nada-es-igual-ep/1893123489",
      youtubeMusic: "https://music.youtube.com/playlist?list=OLAK5uy_lNAthofSBR-Mceyo71jaK4IclZGcBjzVk",
      deezer: "https://www.deezer.com/album/960617351",
      amazonMusic: "https://music.amazon.com/albums/B0GX2VTT69",
      tidal: "https://tidal.com/album/515583659",
      bandcamp: "https://bsmoke.bandcamp.com",
      anghami: "https://play.anghami.com/album/1088294248",
    },
  },
  {
    slug: "vuelvo-a-creer",
    title: "Vuelvo a Creer",
    type: "Single",
    year: "2025",
    cover: vuelvoCover,
    links: {
      spotify: "https://open.spotify.com/track/2Xqt3nBG2alJi5HJ6RGsVR",
      appleMusic: "https://music.apple.com/uy/album/vuelvo-a-creer-single/1852784967",
      youtubeMusic: "https://music.youtube.com/watch?v=cAEpxBvs69E",
      deezer: "https://www.deezer.com/album/855860192",
      amazonMusic: "https://music.amazon.com/albums/B0G26L5TRB",
      tidal: "https://tidal.com/album/473703093",
      bandcamp: "https://bsmoke.bandcamp.com/track/vuelvo-a-creer",
      anghami: "https://play.anghami.com/album/1077825422",
    },
  },
  {
    slug: "deja-vu",
    title: "Deja Vu",
    type: "Single",
    year: "2025",
    cover: dejaVuCover,
    links: {
      spotify: "https://open.spotify.com/track/3XoLp14QbPVZJZ2zUrVdQC",
      appleMusic: "https://music.apple.com/uy/album/deja-vu-single/1829718234",
      youtubeMusic: "https://music.youtube.com/watch?v=akVS1MBHfeY",
      deezer: "https://www.deezer.com/album/796004761",
      amazonMusic: "https://music.amazon.com/albums/B0FKC18GLZ",
      tidal: "https://tidal.com/album/450944685",
      bandcamp: "https://bsmoke.bandcamp.com/track/deja-vu",
      anghami: "https://play.anghami.com/album/1072370473",
    },
  },
  {
    slug: "fuego",
    title: "Fuego",
    type: "Single",
    year: "2025",
    cover: fuegoCover,
    links: {
      spotify: "https://open.spotify.com/track/10fP6Zy6GE5bPk3qe81APF",
      appleMusic: "https://music.apple.com/uy/album/fuego-single/1810243554",
      youtubeMusic: "https://music.youtube.com/watch?v=sUSeUef6p_o",
      deezer: "https://www.deezer.com/album/746668221",
      amazonMusic: "https://music.amazon.com/albums/B0F647YWWJ",
      tidal: "https://tidal.com/track/515583664",
      bandcamp: "https://bsmoke.bandcamp.com/track/fuego",
      anghami: "https://play.anghami.com/song/1270644271",
    },
  },
  {
    slug: "hasta-el-final",
    title: "Hasta el Final",
    type: "Álbum",
    year: "2019",
    cover: hastaElFinalCover,
    links: {
      spotify: "https://open.spotify.com/album/3FyCss5DogmeUGUbn97BE1",
      appleMusic: "https://music.apple.com/uy/album/hasta-el-final/1473987622",
      youtubeMusic: "https://music.youtube.com/playlist?list=OLAK5uy_mL3orhCNs7H758TPQTmuvW4n0k_g2jKWU",
      deezer: "https://www.deezer.com/album/104917882",
      amazonMusic: "https://music.amazon.com/albums/B07VNCKPHV",
      tidal: "https://tidal.com/album/113883894",
      bandcamp: "https://bsmoke.bandcamp.com/album/hasta-el-final",
      anghami: "https://play.anghami.com/album/1007790672",
    },
  },
  {
    slug: "black-smoke",
    title: "Black Smoke",
    type: "Álbum",
    year: "2014",
    cover: blackSmokeCover,
    links: {
      spotify: "https://open.spotify.com/album/25cTFtOI1XZqHbgH7AVwem",
      appleMusic: "https://music.apple.com/uy/album/black-smoke-ep/1072237464",
      youtubeMusic: "https://music.youtube.com/playlist?list=OLAK5uy_mupMCfbGmsrLxa6gubk2Awj6u7LCnhsgA",
      deezer: "https://www.deezer.com/album/12115928",
      amazonMusic: "https://music.amazon.com/albums/B01B79U7VY",
      tidal: "https://tidal.com/album/55956851",
      bandcamp: "https://bsmoke.bandcamp.com/album/black-smoke",
      anghami: "https://play.anghami.com/album/3636257",
    },
  },
];
