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
    <section className="py-14 bg-[hsl(var(--white))] border-y border-[hsl(var(--borders))]">
      <div className="container-custom mb-8 text-center">
        <p className="text-[13px] font-semibold uppercase tracking-[0.15em] text-[hsl(var(--dark-slate))]/60 mb-2">
          Our Trusted Clients
        </p>
        <h2 className="text-[28px] md:text-[32px] font-['Poppins'] font-bold text-[hsl(var(--deep-navy))]">
          Trusted by Leading Organisations
        </h2>
      </div>

      <div className="overflow-hidden relative">
        {/* Fade edges */}
        <div className="pointer-events-none absolute inset-y-0 left-0 w-24 z-10 bg-gradient-to-r from-white to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-24 z-10 bg-gradient-to-l from-white to-transparent" />

        <div className="flex w-max animate-marquee gap-12 items-center">
          {logos.map((client, i) => (
            <div
              key={i}
              className="flex items-center justify-center w-[140px] h-[70px] shrink-0 grayscale hover:grayscale-0 opacity-70 hover:opacity-100 transition-all duration-300"
            >
              <img
                src={client.src}
                alt={client.alt}
                className="max-h-[56px] max-w-[120px] w-auto h-auto object-contain"
                loading="lazy"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
