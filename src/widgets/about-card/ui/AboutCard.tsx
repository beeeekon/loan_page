import moneyIcon from '../../../assets/icons/Money_duotone.svg';
import calendarIcon from '../../../assets/icons/Calendar_duotone.svg';
import deliveryIcon from '../../../assets/icons/Clock_duotone.svg';
import lockIcon from '../../../assets/icons/Credit_card_duotone.svg';
import atmIcon from '../../../assets/icons/Bag_duotone.svg';
import './AboutCard.scss';

const cards = [
  {
    title: 'Up to 50 000 ₽',
    text: 'Cash and transfers without commission and percent',
    variant: 'light',
    icon: moneyIcon,
  },
  {
    title: 'Up to 160 days',
    text: 'Without percent on the loan',
    variant: 'dark',
    icon: calendarIcon,
  },
  {
    title: 'Free delivery',
    text: 'We will deliver your card by courier at a convenient place and time for you',
    variant: 'light',
    icon: deliveryIcon,
  },
  {
    title: 'Up to 12 months',
    text: 'No percent. For equipment, clothes and other purchases in installments',
    variant: 'dark',
    icon: lockIcon,
  },
  {
    title: 'Convenient deposit and withdrawal',
    text: 'At any ATM. Top up your credit card for free with cash or transfer from other cards',
    variant: 'light',
    icon: atmIcon,
  },
];

export const AboutCard = () => (
  <div className="about-card">
    {cards.map((card) => (
      <div
        key={card.title}
        className={`about-card__item about-card__item--${card.variant}`}
      >
        <img className="about-card__icon" src={card.icon} alt="" />
        <h3 className="about-card__title">{card.title}</h3>
        <p className="about-card__text">{card.text}</p>
      </div>
    ))}
  </div>
);