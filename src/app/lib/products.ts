// Delta gear shown on /oprema (and the "Delta gear" block on the home page).
//
// HOW TO EDIT
// - price: put the real price as text (e.g. '60 KM'); leave it out and no price is shown.
// - sizes: the sizes you actually have. Leave the list empty to hide the size picker.
// - images: files in /public/oprema/. The first image is the one shown on the card.
// Orders go to WhatsApp with a prefilled message (product, size) — no online payment on the site.

import type { Bi, Lang } from './i18n';

export type Product = {
  id: string;
  name: string;
  description: Bi;
  price?: string;
  sizes: string[];
  images: { src: string; alt: Bi }[];
};

export const ORDER_WHATSAPP = '38762669249';

export const products: Product[] = [
  {
    id: 'sunshirt-gold',
    name: 'Delta sun shirt – Gold',
    description: { bs: 'Sun shirt s kapuljačom i dugim rukavima u crno-zlatnoj boji. Zaštita od sunca tokom boravka na strelištu.', en: 'Hooded long-sleeve sun shirt in black and gold. Sun protection while you are at the range.' },
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    images: [{ src: '/oprema/sunshirt-gold.png', alt: { bs: 'Delta sun shirt u crno-zlatnoj boji, prednja i zadnja strana', en: 'Delta sun shirt in black and gold, front and back' } }],
  },
  {
    id: 'sunshirt-pink',
    name: 'Delta sun shirt – Pink',
    description: { bs: 'Sun shirt s kapuljačom i dugim rukavima u crno-pink boji. Zaštita od sunca tokom boravka na strelištu.', en: 'Hooded long-sleeve sun shirt in black and pink. Sun protection while you are at the range.' },
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    images: [{ src: '/oprema/sunshirt-pink.png', alt: { bs: 'Delta sun shirt u crno-roza boji, prednja i zadnja strana', en: 'Delta sun shirt in black and pink, front and back' } }],
  },
  {
    id: 'classic-hoodie',
    name: 'Delta classic hoodie',
    description: { bs: 'Klasična crna dukserica s kapuljačom.', en: 'Classic black hoodie.' },
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    images: [
      { src: '/oprema/classic-back-cut.png', alt: { bs: 'Delta classic hoodie, leđa s velikim Delta znakom', en: 'Delta classic hoodie, back with a large Delta mark' } },
      { src: '/oprema/classic-front-cut.png', alt: { bs: 'Delta classic hoodie, prednja strana s malim Delta znakom', en: 'Delta classic hoodie, front with a small Delta mark' } },
    ],
  },
];

export const orderLink = (product: Product, size?: string, lang: Lang = 'bs') => {
  const text = lang === 'en'
    ? `Hello! I would like to order: ${product.name}${size ? `, size ${size}` : ''}.`
    : `Pozdrav! Želim naručiti: ${product.name}${size ? `, veličina ${size}` : ''}.`;
  return `https://wa.me/${ORDER_WHATSAPP}?text=${encodeURIComponent(text)}`;
};
