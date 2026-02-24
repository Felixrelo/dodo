"use client";

import { useEffect, useRef, useState } from "react";

function useCountUp(target: number, duration = 2000) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const started = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started.current) {
          started.current = true;
          const start = performance.now();
          const step = (now: number) => {
            const progress = Math.min((now - start) / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            setCount(Math.floor(eased * target));
            if (progress < 1) requestAnimationFrame(step);
          };
          requestAnimationFrame(step);
        }
      },
      { threshold: 0.3 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [target, duration]);

  return { count, ref };
}

interface CounterProps {
  value: number;
  suffix?: string;
  label: string;
  color: string;
  separator?: string;
}

function formatNumber(n: number, separator = ".") {
  return n.toString().replace(/\B(?=(\d{3})+(?!\d))/g, separator);
}

export function Counter({ value, suffix = "+", label, color, separator = "." }: CounterProps) {
  const { count, ref } = useCountUp(value);

  return (
    <div ref={ref}>
      <div className="text-3xl font-bold" style={{ color }}>
        {formatNumber(count, separator)}{suffix}
      </div>
      <div className="text-sm text-gray-500">{label}</div>
    </div>
  );
}
