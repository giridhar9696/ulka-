import { CoinHero } from './CoinHero';
import { useEffect, useMemo, useState } from 'react';
import { createPortal } from 'react-dom';
import { ColourWash, type WashSlide } from '@/components/ui/colour-wash';
import { type OrbitSlide } from '@/components/ui/orbit-slider';
import { ChapterDriftColumns } from '@/components/ui/chapter-drift-columns';

declare global {
  interface Window {
    ulkaAssets?: Record<string, string>;
    ulkaHeroSlides?: OrbitSlide[];
    ulkaShowcaseSlides?: WashSlide[];
    ulkaOpenProduct?: (id: number) => void;
  }
}

export function FragranceShowcase() {
  const [heroHost, setHeroHost] = useState<HTMLElement | null>(() => document.getElementById('orbit-hero-root'));
  const [washHost, setWashHost] = useState<HTMLElement | null>(() => document.getElementById('colour-wash-root'));
  const [faqHost,setFaqHost]=useState<HTMLElement|null>(()=>document.getElementById('faq-root'));

  useEffect(() => {
    const update = () => {
      setHeroHost(document.getElementById('orbit-hero-root'));
      setWashHost(document.getElementById('colour-wash-root'));
      setFaqHost(document.getElementById('faq-root'));
    };
    window.addEventListener('ulka:route', update);
    return () => window.removeEventListener('ulka:route', update);
  }, []);

  const washSlides = useMemo(
    () => (window.ulkaShowcaseSlides || []).map((slide) => ({ ...slide, src: window.ulkaAssets?.[slide.src] || slide.src })),
    [washHost],
  );

  return (
    <>
      {heroHost && createPortal(<CoinHero/>,heroHost)}
      {faqHost && createPortal(<ChapterDriftColumns/>,faqHost)}
      {washHost && washSlides.length > 0 &&
        createPortal(
          <ColourWash
            slides={washSlides}
            interval={5}
            duration={1.1}
            onSelect={(slide) => {
              if (slide.productId) window.ulkaOpenProduct?.(slide.productId);
            }}
          />,
          washHost,
        )}
    </>
  );
}
