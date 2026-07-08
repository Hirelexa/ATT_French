import type { ReactNode } from "react";

export function HeroLayout({
  image,
  eyebrow,
  title,
  intro,
  children,
}: {
  image: string;
  eyebrow?: string;
  title: ReactNode;
  intro?: ReactNode;
  children?: ReactNode;
}) {
  return (
    <section className="grid grid-cols-1 lg:grid-cols-[1.4fr_1fr] border-b border-[var(--ink)]">
      <div className="relative aspect-[4/3] lg:aspect-auto lg:min-h-[560px] border-b lg:border-b-0 lg:border-r border-[var(--ink)] overflow-hidden">
        <img src={image} alt="" width={1400} height={1000} className="w-full h-full object-cover"/>
      </div>
      <div className="p-6 md:p-10 flex flex-col justify-between gap-8">
        <div>
          {eyebrow && (
            <div className="text-[11px] tracking-[0.22em] uppercase mb-4">{eyebrow}</div>
          )}
          <h1 className="text-4xl md:text-6xl font-bold uppercase leading-[0.92] tracking-tight">
            {title}
          </h1>
          {intro && (
            <p className="mt-4 text-sm md:text-[15px] leading-relaxed max-w-md">{intro}</p>
          )}
        </div>
        <div className="flex flex-col gap-3">{children}</div>
      </div>
    </section>
  );
}