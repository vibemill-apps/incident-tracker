import { useState, useEffect, useRef } from 'react';

interface HeroSectionProps {
  title: string;
  subtitle: string;
  heroStat: { value: number; label: string };
  lede: string;
}

export default function HeroSection({ title, subtitle, heroStat, lede }: HeroSectionProps) {
  const [displayValue, setDisplayValue] = useState(0);
  const animationRef = useRef<number>();
  const valueRef = useRef(heroStat.value);

  useEffect(() => {
    if (valueRef.current !== heroStat.value) {
      setDisplayValue(0);
      valueRef.current = heroStat.value;
    }

    let startTime: number | null = null;
    const duration = 1000; // milliseconds
    const animate = (now: number) => {
      if (!startTime) startTime = now;
      const progress = Math.min((now - startTime) / duration, 1);
      // ease out quad (decelerate towards end)
      const easedProgress = 1 - Math.pow(1 - progress, 2);
      const currentValue = Math.round(easedProgress * heroStat.value);
      setDisplayValue(currentValue);
      if (progress < 1) {
        animationRef.current = requestAnimationFrame(animate);
      }
    };
    animationRef.current = requestAnimationFrame(animate);
    return () => {
      if (animationRef.current) cancelAnimationFrame(animationRef.current);
    };
  }, [heroStat.value]);

  return (
    <header className="text-center">
      <h1 className="font-serif text-4xl font-bold tracking-tight text-gray-900 sm:text-5xl md:text-6xl">
        {title}
      </h1>
      <p className="mt-4 text-lg font-light text-gray-600 sm:text-xl">{subtitle}</p>

      <div className="mt-10 flex flex-col items-center">
        <span className="font-mono text-8xl font-black text-red-600 sm:text-9xl">
          {displayValue}
        </span>
        <span className="mt-2 text-sm font-medium uppercase tracking-widest text-gray-500">
          {heroStat.label}
        </span>
      </div>

      <p className="mx-auto mt-8 max-w-prose text-lg leading-relaxed text-gray-700">
        {lede}
      </p>
    </header>
  );
}
