/**
 * ЧЕСТНЫЙ РАЗГОВОР — Landing Page
 * 
 * Design: Neo-Brutalism with AGGRESSIVE Neon Animations
 * - Light background (#FAFAFA) with dark text (#1A1A1A)
 * - Neon accents: Cyan (#00D9FF), Magenta (#FF006E), Lime (#39FF14)
 * - VISIBLE, PROMINENT animations on every element
 */

import { useState, useEffect } from 'react';

export default function Home() {
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [animationKey, setAnimationKey] = useState(0);

  useEffect(() => {
    // Force animation restart
    setAnimationKey(prev => prev + 1);
  }, []);

  const handleCTAClick = () => {
    setIsFormOpen(true);
  };

  return (
    <div key={animationKey} className="min-h-screen bg-background text-foreground overflow-hidden relative">
      {/* AGGRESSIVE Background Animation Layer */}
      <div className="fixed inset-0 pointer-events-none z-0">
        {/* Animated SVG Background */}
        <svg
          className="absolute inset-0 w-full h-full"
          style={{
            opacity: 1,
          }}
        >
          <defs>
            <linearGradient id="neonGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#00D9FF" />
              <stop offset="50%" stopColor="#FF006E" />
              <stop offset="100%" stopColor="#39FF14" />
            </linearGradient>
            <filter id="glow">
              <feGaussianBlur stdDeviation="4" result="coloredBlur" />
              <feMerge>
                <feMergeNode in="coloredBlur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* Animated Diagonal Lines - VISIBLE */}
          <g filter="url(#glow)">
            <line x1="0" y1="0" x2="100%" y2="100%" stroke="url(#neonGradient)" strokeWidth="3" opacity="0.8">
              <animate attributeName="opacity" values="0.4;0.9;0.4" dur="4s" repeatCount="indefinite" />
            </line>
            <line x1="100%" y1="0" x2="0" y2="100%" stroke="url(#neonGradient)" strokeWidth="3" opacity="0.8">
              <animate attributeName="opacity" values="0.4;0.9;0.4" dur="4s" repeatCount="indefinite" />
            </line>
            <line x1="50%" y1="0" x2="50%" y2="100%" stroke="#00D9FF" strokeWidth="2" opacity="0.6">
              <animate attributeName="opacity" values="0.3;0.8;0.3" dur="3s" repeatCount="indefinite" />
            </line>
            <line x1="0" y1="50%" x2="100%" y2="50%" stroke="#FF006E" strokeWidth="2" opacity="0.6">
              <animate attributeName="opacity" values="0.3;0.8;0.3" dur="3.5s" repeatCount="indefinite" />
            </line>
          </g>

          {/* Animated Circles - LARGE AND VISIBLE */}
          <circle cx="20%" cy="20%" r="5" fill="#00D9FF" opacity="0.8" filter="url(#glow)">
            <animate attributeName="r" values="5;20;5" dur="3s" repeatCount="indefinite" />
            <animate attributeName="opacity" values="0.8;0.2;0.8" dur="3s" repeatCount="indefinite" />
          </circle>
          <circle cx="80%" cy="30%" r="5" fill="#FF006E" opacity="0.8" filter="url(#glow)">
            <animate attributeName="r" values="5;20;5" dur="3.5s" repeatCount="indefinite" />
            <animate attributeName="opacity" values="0.8;0.2;0.8" dur="3.5s" repeatCount="indefinite" />
          </circle>
          <circle cx="30%" cy="80%" r="5" fill="#39FF14" opacity="0.8" filter="url(#glow)">
            <animate attributeName="r" values="5;20;5" dur="4s" repeatCount="indefinite" />
            <animate attributeName="opacity" values="0.8;0.2;0.8" dur="4s" repeatCount="indefinite" />
          </circle>
          <circle cx="70%" cy="70%" r="5" fill="#00D9FF" opacity="0.8" filter="url(#glow)">
            <animate attributeName="r" values="5;20;5" dur="3.2s" repeatCount="indefinite" />
            <animate attributeName="opacity" values="0.8;0.2;0.8" dur="3.2s" repeatCount="indefinite" />
          </circle>
        </svg>

        {/* Floating Lines - BARELY VISIBLE, JUST A HINT */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div
            className="absolute w-full h-px bg-gradient-to-r from-transparent via-neon-cyan to-transparent"
            style={{
              top: '65%',
              animation: 'float-line 8s linear infinite',
              opacity: 0.04,
            }}
          />
          <div
            className="absolute w-full h-px bg-gradient-to-r from-transparent via-neon-magenta to-transparent"
            style={{
              top: '72%',
              animation: 'float-line 10s linear infinite',
              animationDelay: '2s',
              opacity: 0.03,
            }}
          />
          <div
            className="absolute w-full h-px bg-gradient-to-r from-transparent via-neon-lime to-transparent"
            style={{
              top: '79%',
              animation: 'float-line 12s linear infinite',
              animationDelay: '4s',
              opacity: 0.03,
            }}
          />
        </div>

        {/* Pulsing Dots - LARGE AND BRIGHT */}
        {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => {
          const colors = ['#00D9FF', '#FF006E', '#39FF14'];
          const color = colors[i % 3];
          return (
            <div
              key={i}
              className="absolute w-6 h-6 rounded-full"
              style={{
                left: `${(i * 12.5)}%`,
                top: `${(i % 2) * 80 + 10}%`,
                backgroundColor: color,
                boxShadow: `0 0 20px ${color}, 0 0 40px ${color}, 0 0 60px ${color}`,
                animation: `pulse 2s ease-in-out infinite`,
                animationDelay: `${i * 0.2}s`,
              }}
            />
          );
        })}
      </div>

      {/* Content - RELATIVE TO BACKGROUND */}
      <div className="relative z-10">
        {/* Hero Section */}
        <section className="min-h-screen flex flex-col items-center justify-center px-4 md:px-8 py-20 md:py-0">
          <div className="max-w-4xl text-center">
            {/* Service Line */}
            <div className="uppercase-tight text-text-gray mb-6 text-sm md:text-base" style={{ animation: 'fadeInUp 1s ease-out' }}>
              НЕ ВЕБИНАР, А
            </div>

            {/* Format Name */}
            <h1 
              className="text-3xl md:text-4xl font-mono font-bold mb-8 leading-tight"
              style={{ 
                animation: 'fadeInUp 1s ease-out 0.2s both',
                textShadow: '0 0 20px rgba(0, 217, 255, 0.6), 0 0 40px rgba(0, 217, 255, 0.3)',
              }}
            >
              ЧЕСТНЫЙ<br />РАЗГОВОР
            </h1>

            {/* Topic Label */}
            <div className="uppercase-tight text-text-gray mb-8 text-sm md:text-base" style={{ animation: 'fadeInUp 1s ease-out 0.4s both' }}>
              НА ТЕМУ:
            </div>

            {/* Main Headline - HUGE AND ANIMATED */}
            <h2 
              className="text-6xl md:text-8xl font-mono font-bold mb-12 leading-tight"
              style={{ 
                animation: 'fadeInUp 1s ease-out 0.6s both, pulse-text 2s ease-in-out 1s infinite',
                letterSpacing: '-0.02em',
                textShadow: '0 0 30px rgba(255, 0, 110, 0.8), 0 0 60px rgba(255, 0, 110, 0.4)',
              }}
            >
              МЕНЯ<br />ЗА*БАЛО<br />ПАХАТЬ БЕЗ<br />РЕЗУЛЬТАТА
            </h2>

            {/* Subheading */}
            <p className="text-lg md:text-xl text-text-gray mb-12 leading-relaxed max-w-2xl mx-auto" style={{ animation: 'fadeInUp 1s ease-out 0.8s both' }}>
              60 минут для digital-профессионалов и экспертов,
              которые много работают, всё делают сами,
              но не получают результата, соразмерного усилиям.
            </p>

            {/* CTA Button */}
            <button
              onClick={handleCTAClick}
              className="px-8 py-4 font-mono font-bold text-lg border-2 border-neon-cyan text-text-dark bg-transparent cursor-pointer transition-all"
              style={{
                animation: 'fadeInUp 1s ease-out 1s both, glow-button 2s ease-in-out 1s infinite',
                boxShadow: '0 0 20px rgba(0, 217, 255, 0.8), inset 0 0 20px rgba(0, 217, 255, 0.2)',
              }}
            >
              ХОЧУ РЕЗУЛЬТАТ
            </button>

            {/* Button Subtext */}
            <p className="text-sm text-text-gray mt-4" style={{ animation: 'fadeInUp 1s ease-out 1.2s both' }}>
              Подумай дважды — обратной дороги уже не будет
            </p>
          </div>
        </section>

        {/* Format Explanation Section */}
        <section className="min-h-screen flex flex-col items-center justify-center px-4 md:px-8 py-20 md:py-0 border-t-2 border-border">
          <div className="max-w-2xl text-center">
            <h3 className="text-2xl md:text-4xl font-mono font-bold mb-12" style={{ animation: 'fadeInUp 1s ease-out' }}>
              ЧТО ЭТО НА САМОМ ДЕЛЕ
            </h3>

            <div className="space-y-6 text-lg text-text-gray">
              <p className="text-xl font-mono font-bold text-text-dark" style={{ animation: 'fadeInUp 1s ease-out 0.2s both' }}>
                Это не вебинар.
              </p>
              <p className="text-xl font-mono font-bold text-text-dark" style={{ animation: 'fadeInUp 1s ease-out 0.4s both' }}>
                Не обучение.
              </p>
              <p className="text-xl font-mono font-bold text-text-dark" style={{ animation: 'fadeInUp 1s ease-out 0.6s both' }}>
                И не мотивация.
              </p>

              <div className="h-8"></div>

              <p className="text-lg leading-relaxed" style={{ animation: 'fadeInUp 1s ease-out 0.8s both' }}>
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
        <section className="min-h-screen flex flex-col items-center justify-center px-4 md:px-8 py-20 md:py-0 border-t-2 border-border">
          <div className="max-w-2xl text-center">
            <div className="mb-16" style={{ animation: 'fadeInUp 1s ease-out' }}>
              <div className="text-5xl md:text-6xl font-mono font-bold mb-4" style={{ textShadow: '0 0 20px rgba(0, 217, 255, 0.6)' }}>
                22 января
              </div>
              <div className="text-3xl md:text-4xl font-mono font-bold">
                16:00 (МСК)
              </div>
            </div>

            <div className="space-y-4 text-xl md:text-2xl font-mono font-bold" style={{ animation: 'fadeInUp 1s ease-out 0.2s both' }}>
              <p>Онлайн</p>
              <p>60 минут</p>
            </div>
          </div>
        </section>

        {/* Recognition Block Section */}
        <section className="min-h-screen flex flex-col items-center justify-center px-4 md:px-8 py-20 md:py-0 border-t-2 border-border">
          <div className="max-w-2xl">
            <h3 className="text-3xl md:text-4xl font-mono font-bold mb-12 text-center" style={{ animation: 'fadeInUp 1s ease-out' }}>
              Узнаёшь свои будни?
            </h3>

            <div className="space-y-6">
              {[
                '— Я всё делаю сам, я — узкое горлышко своего проекта.',
                '— Мой доход замер, хотя я учусь и работаю больше всех.',
                '— Я знаю про ИИ, но он не экономит моё время, а только добавляет хаоса.',
                '— Результат нестабилен: сегодня густо, завтра пусто.',
              ].map((text, idx) => (
                <div
                  key={idx}
                  className="p-6 border-2 border-neon-cyan"
                  style={{
                    animation: `fadeInUp 1s ease-out ${0.2 + idx * 0.15}s both, glow-box 2s ease-in-out ${0.2 + idx * 0.15}s infinite`,
                    boxShadow: `0 0 15px rgba(0, 217, 255, 0.5), inset 0 0 10px rgba(0, 217, 255, 0.1)`,
                  }}
                >
                  <p className="text-lg">{text}</p>
                </div>
              ))}
            </div>

            <div className="mt-16 p-8 bg-secondary border-2 border-text-dark" style={{ animation: 'fadeInUp 1s ease-out 1s both, glow-box 2s ease-in-out 1s infinite' }}>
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
        <section className="min-h-screen flex flex-col items-center justify-center px-4 md:px-8 py-20 md:py-0 border-t-2 border-border">
          <div className="max-w-2xl text-center">
            <h3 className="text-2xl md:text-3xl font-mono font-bold mb-8" style={{ animation: 'fadeInUp 1s ease-out' }}>
              СПИКЕР
            </h3>

            <div className="text-lg md:text-xl leading-relaxed">
              <p className="font-mono font-bold text-xl mb-4" style={{ animation: 'fadeInUp 1s ease-out 0.2s both', textShadow: '0 0 20px rgba(255, 0, 110, 0.6)' }}>
                Майя Галицкая
              </p>
              <p className="text-text-gray" style={{ animation: 'fadeInUp 1s ease-out 0.4s both' }}>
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
        <section className="min-h-screen flex flex-col items-center justify-center px-4 md:px-8 py-20 md:py-0 border-t-2 border-border">
          <div className="text-center">
            <button
              onClick={handleCTAClick}
              className="px-8 py-4 font-mono font-bold text-lg border-2 border-neon-cyan text-text-dark bg-transparent cursor-pointer transition-all mb-8"
              style={{
                animation: 'fadeInUp 1s ease-out, glow-button 2s ease-in-out 1s infinite',
                boxShadow: '0 0 20px rgba(0, 217, 255, 0.8), inset 0 0 20px rgba(0, 217, 255, 0.2)',
              }}
            >
              ХОЧУ РЕЗУЛЬТАТ
            </button>
            <p className="text-sm text-text-gray">
              Подумай дважды — обратной дороги уже не будет
            </p>
          </div>
        </section>

        {/* Footer */}
        <footer className="border-t-2 border-border py-12 px-4 md:px-8 text-center text-text-gray">
          <p className="text-sm">Спасибо за просмотр.</p>
        </footer>
      </div>

      {/* Modal for Registration */}
      {isFormOpen && (
        <RegistrationModal onClose={() => setIsFormOpen(false)} />
      )}

      <style>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes pulse {
          0%, 100% {
            transform: scale(1);
            opacity: 0.8;
          }
          50% {
            transform: scale(1.5);
            opacity: 0.2;
          }
        }

        @keyframes pulse-text {
          0%, 100% {
            text-shadow: 0 0 30px rgba(255, 0, 110, 0.8), 0 0 60px rgba(255, 0, 110, 0.4);
          }
          50% {
            text-shadow: 0 0 60px rgba(255, 0, 110, 1), 0 0 100px rgba(255, 0, 110, 0.6);
          }
        }

        @keyframes glow-button {
          0%, 100% {
            box-shadow: 0 0 20px rgba(0, 217, 255, 0.8), inset 0 0 20px rgba(0, 217, 255, 0.2);
          }
          50% {
            box-shadow: 0 0 40px rgba(0, 217, 255, 1), inset 0 0 30px rgba(0, 217, 255, 0.4);
          }
        }

        @keyframes glow-box {
          0%, 100% {
            box-shadow: 0 0 15px rgba(0, 217, 255, 0.5), inset 0 0 10px rgba(0, 217, 255, 0.1);
          }
          50% {
            box-shadow: 0 0 30px rgba(0, 217, 255, 0.8), inset 0 0 20px rgba(0, 217, 255, 0.3);
          }
        }

        @keyframes float-line {
          0% {
            transform: translateX(-100%);
            opacity: 0;
          }
          10% {
            opacity: 1;
          }
          90% {
            opacity: 1;
          }
          100% {
            transform: translateX(100vw);
            opacity: 0;
          }
        }
      `}</style>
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
      <div className="bg-background border-2 border-neon-cyan p-8 md:p-12 max-w-md w-full" style={{ boxShadow: '0 0 30px rgba(0, 217, 255, 0.6)' }}>
        {submitted ? (
          <div className="text-center">
            <h3 className="text-2xl font-mono font-bold mb-4" style={{ textShadow: '0 0 20px rgba(0, 217, 255, 0.6)' }}>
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
                className="w-full px-8 py-3 font-mono font-bold text-lg border-2 border-neon-cyan text-text-dark bg-transparent cursor-pointer transition-all"
                style={{
                  boxShadow: '0 0 20px rgba(0, 217, 255, 0.8)',
                }}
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
