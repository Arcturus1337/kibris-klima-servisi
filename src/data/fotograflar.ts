// src/assets/fotograflar/ klasöründeki fotoğrafları okur (bkz. o klasördeki OKU.md).
import type { ImageMetadata } from 'astro';
import aciklamalar from '../assets/fotograflar/aciklamalar.json';
import type { Lang } from './i18n';

const dosyalar = import.meta.glob<{ default: ImageMetadata }>(
  '../assets/fotograflar/*.{jpg,jpeg,png,webp,JPG,JPEG,PNG,WEBP}',
  { eager: true },
);

const hepsi = Object.entries(dosyalar)
  .map(([yol, mod]) => ({ ad: yol.split('/').pop()!, src: mod.default }))
  .sort((a, b) => a.ad.localeCompare(b.ad));

const metinler = aciklamalar as Record<string, { tr?: string; en?: string }>;

export function altMetin(ad: string, lang: Lang, sira: number) {
  const m = metinler[ad]?.[lang] ?? metinler[ad]?.tr;
  if (m) return m;
  return lang === 'en' ? `Kıbrıs Klima Servisi – job photo ${sira}` : `Kıbrıs Klima Servisi – iş fotoğrafı ${sira}`;
}

export const kapak = hepsi.find((f) => f.ad.toLowerCase().startsWith('kapak')) ?? null;
export const galeri = hepsi.filter((f) => f !== kapak);
