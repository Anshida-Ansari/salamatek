import type { ComponentType } from 'react';
import {
  Handshake,
  ShieldCheck,
  HeartHandshake,
  Target,
  Lightbulb,
  Users,
  Settings,
  BookOpen,
} from 'lucide-react';
import type { Locale } from '@/i18n/config';
import type { Translations } from '@/i18n';

type Props = {
  locale: Locale;
  t?: Translations;
};

type IconProps = { className?: string; 'aria-hidden'?: boolean | 'true' | 'false' };

function MotivationIcon({ className = '' }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <rect x="4" y="16" width="2.5" height="4" rx="0.5" />
      <rect x="8.5" y="13.5" width="2.5" height="6.5" rx="0.5" />
      <rect x="13" y="11" width="2.5" height="9" rx="0.5" />
      <rect x="17.5" y="8" width="2.5" height="12" rx="0.5" />
      <path d="M5 12L17 4.5" />
      <path d="M13.5 4.5H17V8" />
    </svg>
  );
}

type CoreValueItem = {
  letter: string;
  en: string;
  ar: string;
  accent: 'green' | 'red';
  Icon: ComponentType<IconProps>;
};

const VALUES: CoreValueItem[] = [
  { letter: 'S', en: 'Service', ar: 'الخدمة', accent: 'green', Icon: Handshake },
  { letter: 'A', en: 'Accountability', ar: 'المسؤولية', accent: 'red', Icon: ShieldCheck },
  { letter: 'L', en: 'Loyalty', ar: 'الإخلاص', accent: 'green', Icon: HeartHandshake },
  { letter: 'A', en: 'Accuracy', ar: 'الدقة', accent: 'red', Icon: Target },
  { letter: 'M', en: 'Motivation', ar: 'التحفيز', accent: 'green', Icon: MotivationIcon },
  { letter: 'A', en: 'Awareness', ar: 'الوعي', accent: 'red', Icon: Lightbulb },
  { letter: 'T', en: 'Team Work', ar: 'العمل الجماعي', accent: 'green', Icon: Users },
  { letter: 'E', en: 'Efficiency', ar: 'الكفاءة', accent: 'red', Icon: Settings },
  { letter: 'K', en: 'Knowledge', ar: 'المعرفة', accent: 'green', Icon: BookOpen },
];

export function CoreValuesSection({ locale }: Props) {
  const isRtl = locale === 'ar';

  return (
    <section
      className="relative overflow-hidden bg-[#043624] py-12 sm:py-16 md:py-20 lg:py-24"
      aria-labelledby="core-values-heading"
      id="core-values"
      dir={isRtl ? 'rtl' : 'ltr'}
    >
      {/* Subtle ambient glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 65% 55% at 50% 40%, rgba(16,120,76,0.28) 0%, rgba(4,54,36,0) 75%)',
        }}
        aria-hidden="true"
      />

      {/* Top-right decorative sweeping wave */}
      <svg
        viewBox="0 0 420 180"
        fill="none"
        className="pointer-events-none absolute top-0 right-0 w-44 sm:w-64 md:w-80 lg:w-96 h-auto"
        aria-hidden="true"
      >
        <path
          d="M0 0H420V168C370 156 328 112 282 72C236 32 162 10 0 0Z"
          fill="#0B5E3F"
          fillOpacity="0.65"
        />
        <path
          d="M90 0H420V118C372 108 334 76 286 46C238 16 176 4 90 0Z"
          fill="#E1262B"
        />
      </svg>

      {/* Bottom-left decorative sweeping wave */}
      <svg
        viewBox="0 0 420 150"
        fill="none"
        className="pointer-events-none absolute bottom-0 left-0 w-40 sm:w-60 md:w-72 lg:w-80 h-auto"
        aria-hidden="true"
      >
        <path
          d="M0 150V32C58 46 112 88 182 116C240 138 292 146 340 150H0Z"
          fill="#0B5E3F"
          fillOpacity="0.65"
        />
        <path
          d="M0 150V66C48 76 92 108 148 132C176 144 202 148 228 150H0Z"
          fill="#E1262B"
        />
      </svg>

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* ── Centered Header ───────────────────────────────────────── */}
        <div className="text-center mb-8 sm:mb-11 md:mb-14">
          <p className="text-[11px] sm:text-xs font-bold uppercase tracking-[0.22em] text-white/85 mb-2 sm:mb-3">
            {isRtl ? 'سلامتك' : 'SALAMATEK'}
          </p>
          <h2
            id="core-values-heading"
            className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-serif font-bold tracking-tight leading-tight"
          >
            <span className="text-white">{isRtl ? 'القيم' : 'Core'}</span>{' '}
            <span className="text-[#E1262B]">{isRtl ? 'الجوهرية' : 'Values'}</span>
          </h2>
          <p className="text-xs sm:text-sm md:text-base text-white/85 mt-2.5 sm:mt-3 max-w-xl mx-auto leading-relaxed">
            {isRtl
              ? 'المبادئ التي تجسد التزامنا الراسخ بالتميز في الرعاية الصحية.'
              : 'Guided by our enduring commitment to Excellence in Healthcare.'}
          </p>
        </div>

        {/* ── SALAMATEK Values Grid ─────────────────────────────────── */}
        {/* Keep dir="ltr" so the S-A-L-A-M-A-T-E-K acronym reads left-to-right in both locales */}
        <div
          dir="ltr"
          className="rounded-2xl border border-white/20 bg-[#053D29]/45 backdrop-blur-[2px] overflow-hidden shadow-lg"
          role="list"
          aria-label={isRtl ? 'قيم سلامتك' : 'SALAMATEK core values'}
        >
          <div className="grid grid-cols-3 lg:grid-cols-9">
            {VALUES.map((item, i) => {
              const isGreen = item.accent === 'green';
              const Icon = item.Icon;
              const borderClasses = [
                i < VALUES.length - 1
                  ? i % 3 !== 2
                    ? 'border-r border-white/15'
                    : 'lg:border-r lg:border-white/15'
                  : '',
                i < 6 ? 'border-b border-white/15 lg:border-b-0' : '',
              ]
                .filter(Boolean)
                .join(' ');

              return (
                <div
                  key={i}
                  role="listitem"
                  className={`group flex flex-col items-center text-center min-w-0 px-1.5 sm:px-3 lg:px-2 xl:px-3 py-5 sm:py-7 lg:py-8 hover:bg-white/[0.04] transition-colors duration-200 ${borderClasses}`}
                >
                  {/* Glossy rounded letter tile */}
                  <div
                    className={`flex items-center justify-center w-12 h-12 sm:w-14 sm:h-14 xl:w-16 xl:h-16 rounded-xl sm:rounded-2xl border transition-transform duration-200 group-hover:-translate-y-0.5 ${
                      isGreen
                        ? 'bg-gradient-to-br from-[#0E8D57] via-[#0A6E43] to-[#054A2C] border-emerald-400/25 shadow-[0_6px_18px_rgba(14,141,87,0.28),inset_0_1px_1px_rgba(255,255,255,0.28)]'
                        : 'bg-gradient-to-br from-[#EF3B3F] via-[#D61E24] to-[#A41419] border-red-400/30 shadow-[0_6px_18px_rgba(225,38,43,0.32),inset_0_1px_1px_rgba(255,255,255,0.28)]'
                    }`}
                  >
                    <span className="font-serif font-bold text-2xl sm:text-3xl xl:text-[34px] text-white leading-none select-none">
                      {item.letter}
                    </span>
                  </div>

                  {/* Short vertical connector tick */}
                  <div
                    className="w-px h-3.5 sm:h-4 bg-white/45 my-2.5 sm:my-3.5"
                    aria-hidden="true"
                  />

                  {/* Value icon */}
                  <Icon
                    className={`w-6 h-6 sm:w-7 sm:h-7 mb-2 sm:mb-2.5 transition-transform duration-200 group-hover:scale-105 ${
                      isGreen ? 'text-[#31BF80]' : 'text-[#EA464A]'
                    }`}
                    aria-hidden="true"
                  />

                  {/* Primary & secondary labels */}
                  <p
                    className={`text-[10.5px] sm:text-xs xl:text-[13px] font-bold text-white leading-snug ${
                      isRtl ? 'font-arabic' : 'tracking-tight'
                    }`}
                  >
                    {isRtl ? item.ar : item.en}
                  </p>
                  <p
                    className={`text-[10px] sm:text-[11px] xl:text-xs text-white/70 leading-snug mt-0.5 ${
                      isRtl ? 'font-sans' : 'font-arabic'
                    }`}
                  >
                    {isRtl ? item.en : item.ar}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
