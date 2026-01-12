/**
 * ЧЕСТНЫЙ РАЗГОВОР — Landing Page
 * 
 * Design: Neo-Brutalism with Neon Accents
 * - Light background (#FAFAFA) with dark text (#1A1A1A)
 * - Neon accents: Cyan (#00D9FF), Magenta (#FF006E), Lime (#39FF14)
 * - Monospace typography (IBM Plex Mono) for headings
 * - Full-screen sections with diagonal dividers
 * - Background animation with floating lines and pulsing dots
 * - No rounded corners, sharp edges, honest design
 */

import { useState, useEffect } from 'react';

export default function Home() {
  const [isFormOpen, setIsFormOpen] = useState(false);

  const handleCTAClick = () => {
    setIsFormOpen(true);
  };

  return (
    <div className="min-h-screen bg-background text-foreground overflow-hidden">
      {/* Background Animation */}
      <BackgroundAnimation />

      {/* Hero Section */}
      <section className="relative min-h-screen flex flex-col items-center justify-center px-4 md:px-8 py-20 md:py-0">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-20 left-10 w-1 h-32 border-l-2 border-neon-cyan opacity-50 animate-pulse"></div>
          <div className="absolute bottom-32 right-20 w-1 h-40 border-l-2 border-neon-magenta opacity-50 animate-pulse" style={{ animationDelay: '0.5s' }}></div>
        </div>

        <div className="relative z-10 max-w-3xl text-center fade-in-animation">
          {/* Service Line */}
          <div className="uppercase-tight text-text-gray mb-6">
            НЕ ВЕБИНАР, А
          </div>

          {/* Format Name */}
          <h1 className="text-6xl md:text-8xl font-mono font-bold mb-8 neon-glow leading-tight">
            ЧЕСТНЫЙ<br />РАЗГОВОР
          </h1>

          {/* Topic Label */}
          <div className="uppercase-tight text-text-gray mb-8">
            НА ТЕМУ:
          </div>

          {/* Main Headline */}
          <h2 className="text-4xl md:text-6xl font-mono font-bold mb-12 leading-tight">
            МЕНЯ ЗА*БАЛО<br />ПАХАТЬ БЕЗ<br />РЕЗУЛЬТАТА
          </h2>

          {/* Subheading */}
          <p className="text-lg md:text-xl text-text-gray mb-12 leading-relaxed max-w-xl mx-auto">
            60 минут для digital-профессионалов и экспертов,
            которые много работают, всё делают сами,
            но не получают результата, соразмерного усилиям.
          </p>

          {/* CTA Button */}
          <button
            onClick={handleCTAClick}
            className="neon-button mb-4"
          >
            ХОЧУ РЕЗУЛЬТАТ
          </button>

          {/* Button Subtext */}
          <p className="text-sm text-text-gray">
            Подумай дважды — обратной дороги уже не будет
          </p>
        </div>
      </section>

      {/* Format Explanation Section */}
      <section className="relative min-h-screen flex flex-col items-center justify-center px-4 md:px-8 py-20 md:py-0 border-t-2 border-border">
        <div className="relative z-10 max-w-2xl text-center fade-in-animation">
          <h3 className="text-2xl md:text-4xl font-mono font-bold mb-12">
            ЧТО ЭТО НА САМОМ ДЕЛЕ
          </h3>

          <div className="space-y-6 text-lg text-text-gray">
            <p className="text-xl font-mono font-bold text-text-dark">
              Это не вебинар.
            </p>
            <p className="text-xl font-mono font-bold text-text-dark">
              Не обучение.
            </p>
            <p className="text-xl font-mono font-bold text-text-dark">
              И не мотивация.
            </p>

            <div className="h-8"></div>

            <p className="text-lg leading-relaxed">
              Это честный разговор о том,
              <br />
              почему усилия не превращаются в результат,
              <br />
              куда уходит энергия
              <br />
              и какой один ключевой шаг стоит сделать в 2026 году,
              <br />
              чтобы наконец получить достойную отдачу от своей работы.
            </p>
          </div>
        </div>
      </section>

      {/* Event Details Section */}
      <section className="relative min-h-screen flex flex-col items-center justify-center px-4 md:px-8 py-20 md:py-0 border-t-2 border-border">
        <div className="relative z-10 max-w-2xl text-center fade-in-animation">
          <div className="mb-16">
            <div className="text-5xl md:text-6xl font-mono font-bold mb-4">
              <span className="neon-glow">22 января</span>
            </div>
            <div className="text-3xl md:text-4xl font-mono font-bold">
              16:00 (МСК)
            </div>
          </div>

          <div className="space-y-4 text-xl md:text-2xl font-mono font-bold">
            <p>Онлайн</p>
            <p>60 минут</p>
          </div>
        </div>
      </section>

      {/* Recognition Block Section */}
      <section className="relative min-h-screen flex flex-col items-center justify-center px-4 md:px-8 py-20 md:py-0 border-t-2 border-border">
        <div className="relative z-10 max-w-2xl fade-in-animation">
          <h3 className="text-3xl md:text-4xl font-mono font-bold mb-12 text-center">
            Узнаёшь свои будни?
          </h3>

          <div className="space-y-6">
            <div className="p-6 border-2 border-neon-cyan glow-box">
              <p className="text-lg">
                — Я всё делаю сам, я — узкое горлышко своего проекта.
              </p>
            </div>

            <div className="p-6 border-2 border-neon-magenta glow-box" style={{ animationDelay: '0.3s' }}>
              <p className="text-lg">
                — Мой доход замер, хотя я учусь и работаю больше всех.
              </p>
            </div>

            <div className="p-6 border-2 border-neon-lime glow-box" style={{ animationDelay: '0.6s' }}>
              <p className="text-lg">
                — Я знаю про ИИ, но он не экономит моё время, а только добавляет хаоса.
              </p>
            </div>

            <div className="p-6 border-2 border-neon-cyan glow-box" style={{ animationDelay: '0.9s' }}>
              <p className="text-lg">
                — Результат нестабилен: сегодня густо, завтра пусто.
              </p>
            </div>
          </div>

          <div className="mt-16 p-8 bg-secondary border-2 border-text-dark glow-box">
            <p className="text-lg leading-relaxed">
              Если внутри что-то откликнулось —
              <br />
              <span className="font-mono font-bold text-xl">
                значит проблема не в том, что ты мало стараешься.
              </span>
              <br />
              <span className="font-mono font-bold text-xl">
                А в том, что усилия не собраны в систему.
              </span>
            </p>
          </div>
        </div>
      </section>

      {/* Speaker Section */}
      <section className="relative min-h-screen flex flex-col items-center justify-center px-4 md:px-8 py-20 md:py-0 border-t-2 border-border">
        <div className="relative z-10 max-w-2xl text-center fade-in-animation">
          <h3 className="text-2xl md:text-3xl font-mono font-bold mb-8">
            СПИКЕР
          </h3>

          <div className="text-lg md:text-xl leading-relaxed">
            <p className="font-mono font-bold text-xl mb-4 neon-glow-magenta">
              Майя Галицкая
            </p>
            <p className="text-text-gray">
              маркетолог с 15-летним стажем,
              <br />
              тренер программ MBA, эксперт по системному росту
              <br />
              и внедрению ИИ в digital-бизнес.
            </p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative min-h-screen flex flex-col items-center justify-center px-4 md:px-8 py-20 md:py-0 border-t-2 border-border">
        <div className="relative z-10 text-center fade-in-animation">
          <button
            onClick={handleCTAClick}
            className="neon-button mb-8"
          >
            ХОЧУ РЕЗУЛЬТАТ
          </button>
          <p className="text-sm text-text-gray">
            Подумай дважды — обратной дороги уже не будет
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative border-t-2 border-border py-12 px-4 md:px-8 text-center text-text-gray">
        <p className="text-sm">Спасибо за просмотр.</p>
      </footer>

      {/* Modal for Registration */}
      {isFormOpen && (
        <RegistrationModal onClose={() => setIsFormOpen(false)} />
      )}
    </div>
  );
}

/**
 * Background Animation Component
 * Creates animated neon lines, dots, and scan effects in the background
 */
function BackgroundAnimation() {
  const [dots, setDots] = useState<Array<{ id: number; x: number; y: number; color: string; delay: number }>>([]);

  useEffect(() => {
    const colors = ['#00D9FF', '#FF006E', '#39FF14'];
    const newDots = Array.from({ length: 8 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      color: colors[Math.floor(Math.random() * colors.length)],
      delay: Math.random() * 2,
    }));
    setDots(newDots);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden">
      {/* Animated SVG Background */}
      <svg
        className="absolute inset-0 w-full h-full"
        style={{
          opacity: 0.15,
        }}
      >
        <defs>
          <linearGradient id="neonGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#00D9FF" />
            <stop offset="50%" stopColor="#FF006E" />
            <stop offset="100%" stopColor="#39FF14" />
          </linearGradient>
          <filter id="glow">
            <feGaussianBlur stdDeviation="3" result="coloredBlur" />
            <feMerge>
              <feMergeNode in="coloredBlur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Animated Diagonal Lines */}
        <g filter="url(#glow)">
          <line x1="0" y1="0" x2="100%" y2="100%" stroke="url(#neonGradient)" strokeWidth="2" opacity="0.6" />
          <line x1="100%" y1="0" x2="0" y2="100%" stroke="url(#neonGradient)" strokeWidth="2" opacity="0.6" />
          <line x1="50%" y1="0" x2="50%" y2="100%" stroke="#00D9FF" strokeWidth="1.5" opacity="0.4" />
          <line x1="0" y1="50%" x2="100%" y2="50%" stroke="#FF006E" strokeWidth="1.5" opacity="0.4" />
        </g>

        {/* Animated Circles */}
        <circle cx="20%" cy="20%" r="3" fill="#00D9FF" opacity="0.3" filter="url(#glow)">
          <animate attributeName="r" values="3;8;3" dur="3s" repeatCount="indefinite" />
          <animate attributeName="opacity" values="0.3;0.8;0.3" dur="3s" repeatCount="indefinite" />
        </circle>
        <circle cx="80%" cy="30%" r="3" fill="#FF006E" opacity="0.3" filter="url(#glow)">
          <animate attributeName="r" values="3;8;3" dur="3.5s" repeatCount="indefinite" />
          <animate attributeName="opacity" values="0.3;0.8;0.3" dur="3.5s" repeatCount="indefinite" />
        </circle>
        <circle cx="30%" cy="80%" r="3" fill="#39FF14" opacity="0.3" filter="url(#glow)">
          <animate attributeName="r" values="3;8;3" dur="4s" repeatCount="indefinite" />
          <animate attributeName="opacity" values="0.3;0.8;0.3" dur="4s" repeatCount="indefinite" />
        </circle>
        <circle cx="70%" cy="70%" r="3" fill="#00D9FF" opacity="0.3" filter="url(#glow)">
          <animate attributeName="r" values="3;8;3" dur="3.2s" repeatCount="indefinite" />
          <animate attributeName="opacity" values="0.3;0.8;0.3" dur="3.2s" repeatCount="indefinite" />
        </circle>
      </svg>

      {/* Pulsing Dot Elements */}
      {dots.map((dot) => (
        <div
          key={dot.id}
          className="absolute w-3 h-3 rounded-full pulse-neon"
          style={{
            left: `${dot.x}%`,
            top: `${dot.y}%`,
            backgroundColor: dot.color,
            animationDelay: `${dot.delay}s`,
            boxShadow: `0 0 15px ${dot.color}, 0 0 30px ${dot.color}`,
          }}
        />
      ))}

      {/* Floating Lines Animation */}
      <div className="absolute inset-0 overflow-hidden">
        <div
          className="absolute w-full h-1 bg-gradient-to-r from-transparent via-neon-cyan to-transparent"
          style={{
            top: '25%',
            animation: 'float-line 8s linear infinite',
            opacity: 0.3,
          }}
        />
        <div
          className="absolute w-full h-1 bg-gradient-to-r from-transparent via-neon-magenta to-transparent"
          style={{
            top: '50%',
            animation: 'float-line 10s linear infinite',
            animationDelay: '2s',
            opacity: 0.2,
          }}
        />
        <div
          className="absolute w-full h-1 bg-gradient-to-r from-transparent via-neon-lime to-transparent"
          style={{
            top: '75%',
            animation: 'float-line 12s linear infinite',
            animationDelay: '4s',
            opacity: 0.2,
          }}
        />
      </div>
    </div>
  );
}

/**
 * Registration Modal Component
 */
function RegistrationModal({ onClose }: { onClose: () => void }) {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubmitted(true);
      setTimeout(() => {
        onClose();
      }, 2000);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-background border-2 border-neon-cyan p-8 md:p-12 max-w-md w-full glow-box">
        {submitted ? (
          <div className="text-center">
            <h3 className="text-2xl font-mono font-bold mb-4 neon-glow">
              СПАСИБО!
            </h3>
            <p className="text-text-gray">
              Ссылка на трансляцию придёт на вашу почту.
            </p>
          </div>
        ) : (
          <>
            <h3 className="text-2xl font-mono font-bold mb-6">
              ЗАРЕГИСТРИРУЙСЯ
            </h3>
            <form onSubmit={handleSubmit} className="space-y-4">
              <input
                type="email"
                placeholder="Ваш email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full px-4 py-3 bg-input border-2 border-border text-foreground placeholder-text-gray focus:border-neon-cyan focus:outline-none transition-colors"
              />
              <button
                type="submit"
                className="neon-button w-full"
              >
                ОТПРАВИТЬ
              </button>
            </form>
            <button
              onClick={onClose}
              className="mt-4 w-full text-center text-sm text-text-gray hover:text-text-dark transition-colors"
            >
              Закрыть
            </button>
          </>
        )}
      </div>
    </div>
  );
}
