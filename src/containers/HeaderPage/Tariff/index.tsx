import {useState} from "react";
import {Check, Crown, Sparkles, Zap} from "lucide-react";
import "./index.scss";


const pricingTiers = [
  {
    name: "Базовый",
    description: "Идеально для начинающих",
    monthlyPrice: 990,
    yearlyPrice: 9900,
    icon: Zap,
    accentClass: "grad-blue-cyan",
    features: [
      "Доступ к 20+ базовым курсам",
      "Сертификаты о прохождении",
      "Сообщество студентов",
      "Мобильное приложение",
      "Поддержка через чат",
    ],
  },
  {
    name: "Премиум",
    description: "Для серьезного обучения",
    monthlyPrice: 1990,
    yearlyPrice: 19900,
    icon: Crown,
    popular: true,
    accentClass: "grad-purple-pink",
    features: [
      "Все возможности Базового",
      "Доступ ко всем курсам (100+)",
      "Персональный наставник",
      "Групповые занятия онлайн",
      "Приоритетная поддержка 24/7",
      "Карьерная консультация",
      "Доступ к эксклюзивным вебинарам",
      "Скидки на сертификационные экзамены",
    ],
  },
  {
    name: "Корпоративный",
    description: "Для команд и компаний",
    monthlyPrice: 4990,
    yearlyPrice: 49900,
    icon: Sparkles,
    accentClass: "grad-orange-red",
    features: [
      "Все возможности Премиум",
      "До 10 пользователей",
      "Корпоративная панель управления",
      "Аналитика и отчеты прогресса",
      "Кастомные программы обучения",
      "Выделенный менеджер аккаунта",
      "Интеграция с HR системами",
      "Корпоративные сертификаты",
    ],
  },
];

export function Tariff() {
  const [isYearly, setIsYearly] = useState(false);

  return (
    <div className="pricing-page">
      <div className="container">
        <header className="hero">
          <span className="badge badge--gradient">Специальное предложение</span>
          <h1 className="hero__title">Выберите свой тариф</h1>
          <p className="hero__subtitle">
            Начните обучение уже сегодня. Все тарифы включают 7-дневный бесплатный пробный период.
          </p>

          <div className="billing">
            <span className={`billing__label ${!isYearly ? "is-active" : ""}`}>Ежемесячно</span>

            <label className="switch" aria-label="Переключить помесячно/помесячно">
              <input
                type="checkbox"
                checked={isYearly}
                onChange={(e) => setIsYearly(e.target.checked)}
              />
              <span className="switch__slider" />
            </label>

            <span className={`billing__label ${isYearly ? "is-active" : ""}`}>Ежегодно</span>

            {isYearly && (
              <span className="badge badge--secondary">Экономия до 17%</span>
            )}
          </div>
        </header>

        <section className="pricing-grid">
          {pricingTiers.map((tier) => {
            const IconEl = tier.icon;
            return (
              <article
                key={tier.name}
                className={`card ${tier.popular ? "card--popular" : ""}`}
              >
                {tier.popular && (
                  <div className="card__ribbon">⭐ Самый популярный</div>
                )}

                <div className={`icon ${tier.accentClass}`}>
                  <IconEl />
                </div>

                <h3 className="card__title">{tier.name}</h3>
                <p className="card__desc">{tier.description}</p>

                <div className="price">
                  <div className="price__row">
                    <span className="price__value">
                      {isYearly ? tier.yearlyPrice : tier.monthlyPrice}
                    </span>
                    <span className="price__currency">₽</span>
                  </div>
                  <p className="price__period">{isYearly ? "в год" : "в месяц"}</p>
                  {isYearly && (
                    <p className="price__hint">
                      ~{Math.round(tier.yearlyPrice / 12)} ₽/месяц
                    </p>
                  )}
                </div>

                <button
                  className={`btn ${tier.popular ? "btn--primary" : "btn--outline"}`}
                  type="button"
                >
                  {tier.popular ? "Начать бесплатно" : "Попробовать"}
                </button>

                <div className="features">
                  {tier.features.map((feature, idx) => (
                    <div key={idx} className="feature">
                      <span className={`feature__check ${tier.accentClass}`}>
                        <Check />
                      </span>
                      <span className="feature__text">{feature}</span>
                    </div>
                  ))}
                </div>
              </article>
            );
          })}
        </section>

        <section className="compare">
          <h2 className="compare__title">Сравнение тарифов</h2>
          <div className="table-wrap">
            <table className="table">
              <thead>
              <tr>
                <th className="text-left">Функции</th>
                <th>Базовый</th>
                <th>Премиум</th>
                <th>Корпоративный</th>
              </tr>
              </thead>
              <tbody>
              <tr>
                <td>Количество курсов</td>
                <td>20+</td>
                <td>100+</td>
                <td>100+</td>
              </tr>
              <tr>
                <td>Персональный наставник</td>
                <td>—</td>
                <td><Check className="table__check" /></td>
                <td><Check className="table__check" /></td>
              </tr>
              <tr>
                <td>Групповые занятия</td>
                <td>—</td>
                <td><Check className="table__check" /></td>
                <td><Check className="table__check" /></td>
              </tr>
              <tr>
                <td>Поддержка 24/7</td>
                <td>Чат</td>
                <td>Приоритетная</td>
                <td>Выделенный менеджер</td>
              </tr>
              <tr>
                <td>Корпоративная панель</td>
                <td>—</td>
                <td>—</td>
                <td><Check className="table__check" /></td>
              </tr>
              <tr>
                <td>Аналитика и отчеты</td>
                <td>Базовая</td>
                <td>Расширенная</td>
                <td>Полная</td>
              </tr>
              </tbody>
            </table>
          </div>
        </section>

        <section className="faq">
          <h2 className="faq__title">Часто задаваемые вопросы</h2>

          <div className="faq__item">
            <h4>Могу ли я сменить тариф позже?</h4>
            <p>
              Да, вы можете в любой момент повысить или понизить свой тариф. При повышении тарифа изменения вступят в силу немедленно.
            </p>
          </div>

          <div className="faq__item">
            <h4>Что такое бесплатный пробный период?</h4>
            <p>
              Все новые пользователи получают 7 дней бесплатного доступа к выбранному тарифу. Вы можете отменить подписку в любой момент.
            </p>
          </div>

          <div className="faq__item">
            <h4>Как работает возврат денег?</h4>
            <p>
              Мы предлагаем 30-дневную гарантию возврата денег. Если вы не удовлетворены нашими услугами, мы вернем полную стоимость.
            </p>
          </div>

          <div className="faq__item">
            <h4>Какие способы оплаты вы принимаете?</h4>
            <p>
              Мы принимаем все основные банковские карты, СБП, электронные кошельки и корпоративные счета.
            </p>
          </div>
        </section>

        <section className="cta">
          <h2>Готовы начать обучение?</h2>
          <p>
            Присоединяйтесь к более чем 50,000 студентов, которые уже прокачали свои навыки с нашей платформой.
          </p>
          <button className="btn btn--light" type="button">Начать бесплатно</button>
        </section>
      </div>
    </div>
  );
}
export default Tariff;
