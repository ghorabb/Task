import { AppWindow, Home, Truck, Building, CalendarCheck } from 'lucide-react';

import cloud from '../../../public/cloud.png';

const left = [
  {
    icon: AppWindow,
    title: 'Professionelle Fensterreinigungsdienste',
    text: 'Verbessern Sie Ihren Raum mit unserer umweltfreundlichen Fensterreinigung für eine klare Sicht.',
  },
];

const right = [
  {
    icon: Home,
    title: 'Umfassende Haushaltsreinigungslösungen',
    text: 'Gründliche Reinigung für jeden Raum Ihres Zuhauses, zuverlässig und sorgfältig.',
  },
];

const bottom = [
  {
    icon: Truck,
    title: 'Umzugsreinigungsdienste',
    text: 'Besenreine Übergabe beim Ein- und Auszug, pünktlich und gründlich erledigt.',
  },
  {
    icon: Building,
    title: 'Immobilienwartungsdienste',
    text: 'Regelmäßige Pflege für Treppenhäuser, Büros und Gemeinschaftsflächen.',
  },
  {
    icon: CalendarCheck,
    title: 'Regelmäßige Pflege- und Wartungsdienste',
    text: 'Wiederkehrende Termine nach Ihrem Rhythmus, wöchentlich oder monatlich.',
  },
];

function ServiceCard({ icon: Icon, title, text, className = '' }) {
  return (
    <article className={`bg-[#F3F6F8] p-6 ${className}`}>
      <span className="grid size-10 place-items-center rounded-xl bg-white text-[#111111] shadow-sm">
        <Icon className="size-5" strokeWidth={1.5} />
      </span>

      <h3 className="mt-16 text-base font-bold leading-snug text-[#111111]">
        {title}
      </h3>

      <p className="mt-3 text-xs leading-relaxed text-[#666666]">{text}</p>
    </article>
  );
}

function Content() {
  return (
    <section id="leistungen" className="bg-white px-4 py-16 sm:px-5">
      <div className="mx-auto max-w-6xl">
        {/* Heading */}
        <div className="grid gap-6 md:grid-cols-2 md:items-end">
          <h2 className="max-w-md text-3xl font-extrabold leading-tight tracking-tight text-[#111111]">
            Die Effektivsten Reinigungslösungen Anbieten
          </h2>

          <p className="text-sm leading-relaxed text-[#666666] md:pb-2">
            Wir helfen Ihnen gerne, Ihre Kleidung frisch und sauber zu bekommen.
            Wir sind 24/7 für Fragen, Anliegen oder Vorschläge für Sie da.
          </p>
        </div>

        {/* Top services */}
        <div className="mt-10 grid md:grid-cols-3">
          {left.map((s) => (
            <ServiceCard key={s.title} {...s} className="rounded-2xl" />
          ))}

          {/* Cloud */}
          <div className="flex items-center justify-center rounded-l-2xl bg-[#F3F6F8]">
            <img
              src={cloud}
              alt="Illustrierte Wolke als Maskottchen"
              width={768}
              height={768}
              loading="lazy"
              className="w-56 max-w-full"
            />
          </div>

          {right.map((s) => (
            <ServiceCard key={s.title} {...s} className="rounded-r-2xl" />
          ))}
        </div>

        {/* Bottom services */}
        <div className="mt-6 grid gap-6 md:grid-cols-3">
          {bottom.map((s) => (
            <ServiceCard key={s.title} {...s} className="rounded-2xl" />
          ))}
        </div>
      </div>
    </section>
  );
}

export default Content;
