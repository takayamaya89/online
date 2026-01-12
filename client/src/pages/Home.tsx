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

import { useState } from 'react';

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
          <div className="absolute top-20 left-10 w-1 h-32 border-l-2 border-neon-cyan opacity-30"></div>
          <div className="absolute bottom-32 right-20 w-1 h-40 border-l-2 border-neon-magenta opacity-30"></div>
        </div>

        <div className="relative z-10 max-w-2xl text-center fade-in-animation">
          {/* Service Line */}
          <div className="uppercase-tight text-text-gray mb-8">
            НЕ ВЕБИНАР, А
          </div>

          {/* Format Name */}
          <h1 className="text-5xl md:text-7xl font-mono font-bold mb-6 neon-glow">
            ЧЕСТНЫЙ<br />РАЗГОВОР
          </h1>

          {/* Main Headline */}
          <h2 className="text-3xl md:text-5xl font-mono font-bold mb-8 leading-tight">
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
            <div className="p-6 border-2 border-neon-cyan">
              <p className="text-lg">
                — Я всё делаю сам, я — узкое горлышко своего проекта.
              </p>
            </div>

            <div className="p-6 border-2 border-neon-magenta">
              <p className="text-lg">
                — Мой доход замер, хотя я учусь и работаю больше всех.
              </p>
            </div>

            <div className="p-6 border-2 border-neon-lime">
              <p className="text-lg">
                — Я знаю про ИИ, но он не экономит моё время, а только добавляет хаоса.
              </p>
            </div>

            <div className="p-6 border-2 border-neon-cyan">
              <p className="text-lg">
                — Результат нестабилен: сегодня густо, завтра пусто.
              </p>
            </div>
          </div>

          <div className="mt-16 p-8 bg-secondary border-2 border-text-dark">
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
 * Creates animated neon lines and dots in the background
 */
function BackgroundAnimation() {
  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden">
      {/* Animated Lines */}
      <svg
        className="absolute inset-0 w-full h-full"
        style={{
          opacity: 0.1,
        }}
      >
        <defs>
          <linearGradient id="neonGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#00D9FF" />
            <stop offset="50%" stopColor="#FF006E" />
            <stop offset="100%" stopColor="#39FF14" />
          </linearGradient>
        </defs>

        {/* Diagonal Lines */}
        <line x1="0" y1="0" x2="100%" y2="100%" stroke="url(#neonGradient)" strokeWidth="1" />
        <line x1="100%" y1="0" x2="0" y2="100%" stroke="url(#neonGradient)" strokeWidth="1" />
        <line x1="50%" y1="0" x2="50%" y2="100%" stroke="#00D9FF" strokeWidth="1" />
        <line x1="0" y1="50%" x2="100%" y2="50%" stroke="#FF006E" strokeWidth="1" />
      </svg>

      {/* Pulsing Dots */}
      <div className="absolute top-1/4 left-1/4 w-2 h-2 bg-neon-cyan rounded-full pulse-neon"></div>
      <div className="absolute top-1/3 right-1/4 w-2 h-2 bg-neon-magenta rounded-full pulse-neon" style={{ animationDelay: '0.5s' }}></div>
      <div className="absolute bottom-1/4 left-1/3 w-2 h-2 bg-neon-lime rounded-full pulse-neon" style={{ animationDelay: '1s' }}></div>
      <div className="absolute bottom-1/3 right-1/3 w-2 h-2 bg-neon-cyan rounded-full pulse-neon" style={{ animationDelay: '1.5s' }}></div>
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
      <div className="bg-background border-2 border-neon-cyan p-8 md:p-12 max-w-md w-full">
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
                className="w-full px-4 py-3 bg-input border-2 border-border text-foreground placeholder-text-gray focus:border-neon-cyan focus:outline-none"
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
              className="mt-4 w-full text-center text-sm text-text-gray hover:text-text-dark"
            >
              Закрыть
            </button>
          </>
        )}
      </div>
    </div>
  );
}
