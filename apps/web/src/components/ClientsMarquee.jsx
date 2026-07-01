import React from 'react';

const clients = [
  { src: '/clients/1.webp', alt: 'Tata' },
  { src: '/clients/2.webp', alt: 'Keka' },
  { src: '/clients/3.webp', alt: 'Jindal Steel & Power' },
  { src: '/clients/4.webp', alt: 'Dwaraka Office Spaces' },
  { src: '/clients/5.webp', alt: 'Red Health' },
  { src: '/clients/6.webp', alt: 'JLL' },
  { src: '/clients/7.webp', alt: 'Stefanini Group' },
  { src: '/clients/8.webp', alt: 'Knest Aluform' },
];

export default function ClientsMarquee() {
  // Duplicate list so the loop is seamless
  const logos = [...clients, ...clients];

  return (
    <section className="py-10 bg-[hsl(var(--light-gray))] border-y border-[hsl(var(--borders))]">
      <div className="container-custom mb-6 text-center">
        <p className="text-[12px] font-semibold uppercase tracking-[0.18em] text-[hsl(var(--dark-slate))]/50">
          Our Trusted Clients
        </p>
      </div>

      <div className="overflow-hidden relative">
        {/* Fade edges */}
        <div className="pointer-events-none absolute inset-y-0 left-0 w-28 z-10 bg-gradient-to-r from-[hsl(var(--light-gray))] to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-28 z-10 bg-gradient-to-l from-[hsl(var(--light-gray))] to-transparent" />

        <div className="flex w-max animate-marquee gap-20 items-center px-10">
          {logos.map((client, i) => (
            <div
              key={i}
              className="flex items-center justify-center w-[180px] h-[80px] shrink-0 grayscale hover:grayscale-0 opacity-60 hover:opacity-100 transition-all duration-300"
            >
              <img
                src={client.src}
                alt={client.alt}
                className="max-h-[72px] max-w-[150px] w-auto h-auto object-contain"
                loading="lazy"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
