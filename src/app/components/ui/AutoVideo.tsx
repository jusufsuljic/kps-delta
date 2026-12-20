'use client';

import { useEffect, useRef } from 'react';

type Source = { src: string; media?: string };

type Props = {
  sources: Source[];
  poster: string;
  className?: string;
  objectPosition?: string;
  /** Start loading right away (hero). Otherwise the video loads only once it scrolls near the viewport. */
  eager?: boolean;
};

/**
 * Muted, looping background video.
 * - Plays only while visible (saves battery and data, pauses off-screen).
 * - Respects prefers-reduced-motion: shows the poster and never plays.
 * - Decorative: hidden from assistive tech, the surrounding link/heading carries the meaning.
 */
export default function AutoVideo({ sources, poster, className, objectPosition, eager = false }: Props) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const play = () => { video.play().catch(() => { /* autoplay refused: poster stays */ }); };
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        if (video.preload === 'none') { video.preload = 'auto'; video.load(); }
        play();
      } else {
        video.pause();
      }
    }, { rootMargin: '200px 0px' });

    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  return (
    <video
      ref={ref}
      className={className}
      poster={poster}
      muted
      loop
      playsInline
      preload={eager ? 'auto' : 'none'}
      aria-hidden="true"
      tabIndex={-1}
      style={objectPosition ? { objectPosition } : undefined}
    >
      {sources.map((s) => <source key={s.src} src={s.src} media={s.media} type="video/mp4" />)}
    </video>
  );
}
