'use client';

import { useState } from 'react';
import Image from 'next/image';
import styled from 'styled-components';
import { FaWhatsapp } from 'react-icons/fa';
import { containerStyles } from '../components/ui/Editorial';
import { products, orderLink, type Product } from '../lib/products';
import { useLang } from '../lib/i18n';

const T = {
  bs: { title: 'OPREMA', intro: 'Delta Brand odjeća. Izaberi artikal i veličinu, a narudžba ide direktno klubu preko WhatsAppa.', npo: 'KPS Delta je neprofitna organizacija.', donate: 'Vašu podršku možemo prihvatiti kroz donacije — svaka pomaže radu kluba.', photos: 'Fotografije', photo: 'Fotografija', size: 'Veličina', pick: 'IZABERI VELIČINU', order: 'NARUČI' },
  en: { title: 'GEAR', intro: 'Delta Brand clothing. Choose an item and your size — the order goes straight to the club via WhatsApp.', npo: 'KPS Delta is a non-profit organisation.', donate: 'We can accept your support through donations — every one helps the club.', photos: 'Photos', photo: 'Photo', size: 'Size', pick: 'CHOOSE A SIZE', order: 'ORDER' },
};

export default function OpremaPage() {
  const t = T[useLang().lang];
  return (
    <Page>
      <Intro>
        <span className="label">Delta gear</span>
        <h1>{t.title}</h1>
        <p>{t.intro}</p>
        <Note><strong>{t.npo}</strong> {t.donate}</Note>
      </Intro>
      <Grid>
        {products.map(p => <ProductCard key={p.id} product={p} />)}
      </Grid>
    </Page>
  );
}

function ProductCard({ product }: { product: Product }) {
  const { lang } = useLang();
  const t = T[lang];
  const [img, setImg] = useState(0);
  const [size, setSize] = useState<string | undefined>();
  const needsSize = product.sizes.length > 0;

  return (
    <Card>
      <Photo>
        <Image key={product.images[img].src} src={product.images[img].src} alt={product.images[img].alt[lang]} fill sizes="(max-width: 767px) 100vw, (max-width: 1100px) 50vw, 33vw" />
      </Photo>
      <Title>{product.name}</Title>
      <Desc>{product.description[lang]}</Desc>
      {product.images.length > 1 && (
        <Thumbs role="group" aria-label={`${t.photos}: ${product.name}`}>
          {product.images.map((im, i) => (
            <Thumb key={im.src} type="button" $active={i === img} aria-pressed={i === img} aria-label={`${t.photo} ${i + 1}`} onClick={() => setImg(i)}>
              <Image src={im.src} alt="" fill sizes="80px" />
            </Thumb>
          ))}
        </Thumbs>
      )}
      <Body>
        {product.price && <Price>{product.price}</Price>}
        {needsSize && (
          <fieldset>
            <legend>{t.size}</legend>
            <Sizes>
              {product.sizes.map(s => (
                <SizeButton key={s} type="button" $active={size === s} aria-pressed={size === s} onClick={() => setSize(s)}>{s}</SizeButton>
              ))}
            </Sizes>
          </fieldset>
        )}
        <Order
          href={needsSize && !size ? undefined : orderLink(product, size, lang)}
          target="_blank" rel="noopener noreferrer"
          aria-disabled={needsSize && !size}
          $disabled={needsSize && !size}
        >
          <FaWhatsapp aria-hidden="true" /> {needsSize && !size ? t.pick : t.order}
        </Order>
      </Body>
    </Card>
  );
}

const Page = styled.div`${containerStyles} padding-block: 64px 96px;`;

const Intro = styled.header`
  margin-bottom: 48px;
  h1 { font-size: clamp(3rem, 6.4vw, 5.6rem); font-weight: 700; line-height: 0.92; margin: 12px 0 16px; }
  p { font-size: 1.15rem; color: #c4c8be; max-width: 56ch; }
`;

const Note = styled.p`
  margin-top: 18px; padding: 12px 0 12px 16px; border-left: 3px solid var(--accent);
  font-size: 1.05rem !important; color: #c4c8be;
  strong { color: var(--foreground); }
`;

const Grid = styled.div`
  display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 24px;
  @media (max-width: 1100px) { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  @media (max-width: 767px) { grid-template-columns: 1fr; }
`;

const Card = styled.article`display: flex; flex-direction: column; background: var(--surface); min-width: 0;`;

const Photo = styled.div`
  position: relative; aspect-ratio: 1 / 1; overflow: hidden;
  background: radial-gradient(circle at 50% 55%, #2b3320 0%, #14170f 50%, #0b0c09 100%);
  img { object-fit: contain; padding: 7%; filter: drop-shadow(0 20px 28px #000c); transition: transform 500ms ease; }
  ${Card}:hover & img { transform: scale(1.03); }
`;

const Title = styled.h2`
  font-size: 1.6rem; font-weight: 700; line-height: 1.05; text-transform: uppercase; padding: 22px 22px 0;
`;

const Desc = styled.p`color: #c4c8be; line-height: 1.6; padding: 12px 22px 0;`;

const Thumbs = styled.div`display: flex; gap: 8px; padding: 14px 22px 0;`;

const Thumb = styled.button<{ $active: boolean }>`
  position: relative; width: 64px; height: 64px; padding: 0; cursor: pointer; overflow: hidden; background: #14170f;
  border: 2px solid ${({ $active }) => $active ? 'var(--accent)' : 'transparent'};
  img { object-fit: contain; padding: 6px; }
`;

const Body = styled.div`
  display: flex; flex-direction: column; flex: 1; padding: 20px 22px 24px;
  > p { color: #c4c8be; line-height: 1.6; margin-bottom: 18px; }
  fieldset { border: 0; margin-bottom: 20px; }
  legend { font-size: 0.8rem; font-weight: 600; letter-spacing: 0.12em; text-transform: uppercase; color: var(--muted); margin-bottom: 8px; }
`;

const Price = styled.p`font-size: 1.3rem; font-weight: 700; color: var(--accent); margin: 8px 0 12px;`;

const Sizes = styled.div`display: flex; flex-wrap: wrap; gap: 8px;`;

const SizeButton = styled.button<{ $active: boolean }>`
  min-width: 48px; height: 44px; padding: 0 12px; cursor: pointer; font: inherit; font-weight: 700;
  background: ${({ $active }) => $active ? 'var(--accent)' : 'transparent'};
  color: ${({ $active }) => $active ? '#101110' : 'var(--foreground)'};
  border: 1px solid ${({ $active }) => $active ? 'var(--accent)' : 'var(--border-strong)'};
  &:hover { border-color: var(--accent); }
`;

const Order = styled.a<{ $disabled: boolean }>`
  margin-top: auto; display: inline-flex; align-items: center; justify-content: center; gap: 12px; min-height: 52px; padding: 12px 20px;
  font-weight: 700; letter-spacing: 0.06em;
  background: ${({ $disabled }) => $disabled ? 'transparent' : 'var(--accent)'};
  color: ${({ $disabled }) => $disabled ? 'var(--muted)' : '#101110'};
  border: 1px solid ${({ $disabled }) => $disabled ? 'var(--border-strong)' : 'var(--accent)'};
  pointer-events: ${({ $disabled }) => $disabled ? 'none' : 'auto'};
  &:hover { background: var(--accent-hover); }
`;
