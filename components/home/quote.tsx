"use client";

import { useEffect, useRef, useState } from "react";

export default function Quote() {
  const [intersected, setIntersected] = useState(false);
  const quoteRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIntersected(true);
          observer.disconnect();
        }
      },
      { threshold: 0.5 },
    );

    if (quoteRef.current) observer.observe(quoteRef.current);

    return () => {
      if (quoteRef.current) observer.unobserve(quoteRef.current);
    };
  }, []);

  useEffect(() => {
    const quote = quoteRef.current;

    if (intersected && quote) {
      const children = quote.children;

      const splitText = Array.from(children).reduce(
        (acc: Element[], child: Element) => {
          const chars = Array.from(child.textContent?.toString() || "").map(
            (char) => {
              const span = document.createElement("span");
              span.textContent = char;
              span.classList.add("transition-colors");
              if (child.tagName === "I") span.classList.add("italic");
              return span;
            },
          );

          return [...acc, ...chars];
        },
        [],
      );

      quote.innerHTML = "";
      splitText.forEach((char) => quote.appendChild(char));

      const colorChar = (index: number) => {
        if (index < splitText.length) {
          splitText[index].classList.add("text-secondary");
          splitText[index].classList.remove("text-beige-medium");
          setTimeout(() => colorChar(index + 1), 50);
        }
      };

      colorChar(0);
    }
  }, [intersected]);

  return (
    <section className="container mx-auto py-32 tablet:grid tablet:grid-cols-12 tablet:py-56">
      <div className="flex flex-col items-center justify-start gap-8 text-center text-secondary tablet:col-span-10 tablet:col-start-2">
        <div
          className="font-display text-display-m text-beige-medium tablet:text-display-xl"
          ref={quoteRef}
        >
          <span>“Cada boda es una </span>
          <i>pieza de arte única y atemporal, </i>
          <span>diseñada a medida para </span>
          <i>provocar recuerdos eternos”.</i>
        </div>

        <div className="font-caption">
          María Fernanda Pastor Caballero, Directora de la Firma
        </div>
      </div>
    </section>
  );
}
