// Banner.jsx
import { Droplet, Award, ClipboardCheck } from 'lucide-react';

function Banner() {
  return (
    <section className="relative mx-4 px-4 pb-16 pt-6 md:mx-28 md:px-8 md:pb-20">
      <div className="relative min-h-[480px] overflow-hidden rounded-[32px] bg-gradient-to-br from-[#AFC3E8] to-[#8FA8D9] md:min-h-[560px]">
        <div className="grid min-h-[480px] md:min-h-[560px] md:grid-cols-[46%_54%]">
          <div className="relative z-20 flex items-center p-6 md:p-10">
            <div className="w-full max-w-[520px] rounded-[22px] bg-white p-7 shadow-sm md:-mr-20 md:p-10 md:shadow-2xl">
              <h1 className="text-2xl font-bold text-gray-900 md:text-4xl">
                Ihr führender Anbieter von Reinigungsdiensten
              </h1>

              <p className="mt-4 max-w-[500px] text-xs leading-relaxed text-gray-500 md:text-sm">
                Wir bemühen uns zu verstehen, was Sie durchmachen, was Sie
                brauchen, wie Ihre Preisschilder sind und welche anderen Mittel
                zur Verfügung stehen.
              </p>

              <div className="mt-6 flex flex-wrap gap-3">
                <button
                  type="button"
                  className="whitespace-nowrap rounded-full bg-gray-900 px-5 py-3 text-xs font-medium text-white transition hover:bg-gray-800"
                >
                  Dienstleistung anfordern
                </button>

                <button
                  type="button"
                  className="whitespace-nowrap rounded-full border border-gray-300 bg-white px-5 py-3 text-xs font-medium text-gray-900 transition hover:bg-gray-50"
                >
                  Kontaktieren Sie uns
                </button>
              </div>
            </div>
          </div>

          {/* ================= RIGHT / GIRL ================= */}
          <div className="relative z-10 h-[300px] md:h-auto">
            <img
              src="/girl.png"
              alt="Reinigungsfachkraft"
              className="absolute bottom-0 left-1/2 h-[350px] w-auto -translate-x-1/2 object-contain object-bottom md:left-auto md:right-[-2%] md:h-[96%] md:translate-x-0"
            />
          </div>
        </div>

        {/* ================= CLEANING BADGE ================= */}
        <div className="absolute left-[65%] top-8 z-30 hidden items-center gap-1 rounded-full bg-white px-2 py-1 text-[12px] font-medium text-gray-700 shadow-sm md:flex">
          <span className="flex size-4 items-center justify-center rounded-full bg-blue-50">
            <Droplet className="size-4 text-blue-500" />
          </span>
          Reinigung
        </div>

        {/* ================= TOP RIGHT ICON ================= */}
        <div className="absolute bottom-80 right-24 z-30 hidden size-9 items-center justify-center rounded-full bg-white shadow-sm md:flex">
          <ClipboardCheck className="size-4 text-gray-600" />
        </div>

        {/* ================= EXPERIENCE BADGE ================= */}
        <div className="absolute bottom-[18%] right-[3%] z-30 hidden items-center gap-1 rounded-full bg-white px-2 py-1 text-[12px] font-medium text-gray-700 shadow-sm md:flex">
          <span className="flex size-4 items-center justify-center rounded-full bg-red-50">
            <Award className="size-4 text-red-400" />
          </span>
          Erfahrungsgrad
        </div>

        {/* ================= 58K STAT ================= */}
        <div className="absolute bottom-0 left-0 z-40 flex h-[70px] w-[65%] items-center gap-4 rounded-tr-[24px] bg-white px-5 md:h-[90px] md:w-[30%] md:gap-8 md:rounded-tr-[30px] md:px-12 lg:px-16">
          <span className="shrink-0 text-xl font-bold leading-none text-gray-900 md:text-3xl">
            58k+
          </span>

          <span className="max-w-[150px] text-[10px] leading-snug text-gray-500 md:text-xs">
            Millionen zufriedene Kunden, ein Ziel: Wohlbefinden
          </span>
        </div>
      </div>
    </section>
  );
}

export default Banner;
