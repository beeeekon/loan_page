import cardImage from '../../../assets/card.png';
import './Hero.scss';

export const Hero = () => {
  return (
    <section className="hero">
      <div className="hero__content">
        <h1 className="hero__title">Platinum digital credit card</h1>
        <p className="hero__description">
          Our best credit card. Suitable for everyday spending and shopping.
          Cash withdrawals and transfers without commission and interest.
        </p>

        <div className="hero__stats">
          <div className="hero__stat">
            <div className="hero__stat-value">Up to 160 days</div>
            <div className="hero__stat-label">No percent</div>
          </div>
          <div className="hero__stat">
            <div className="hero__stat-value">Up to 600 000 ₽</div>
            <div className="hero__stat-label">Credit limit</div>
          </div>
          <div className="hero__stat">
            <div className="hero__stat-value">0 ₽</div>
            <div className="hero__stat-label">Card service is free</div>
          </div>
        </div>

        <button className="hero__button" type="button">
          Apply for card
        </button>
      </div>

      <div className="hero__image">
        <img src={cardImage} alt="Platinum digital credit card" />
      </div>
    </section>
  );
};