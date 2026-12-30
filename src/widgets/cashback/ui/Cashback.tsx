import './Cashback.scss';

const items = [
  {
    text: 'For food delivery, cafes and restaurants',
    percent: '5%',
    variant: 'light',
  },
  {
    text: 'In supermarkets with our subscription',
    percent: '5%',
    variant: 'dark',
  },
  {
    text: "In clothing stores and children's goods",
    percent: '2%',
    variant: 'light',
  },
  {
    text: 'Other purchases and payment of services and fines',
    percent: '1%',
    variant: 'dark',
  },
  {
    text: 'Shopping in online stores',
    percent: 'up to 3%',
    variant: 'light',
  },
  {
    text: 'Purchases from our partners',
    percent: '30%',
    variant: 'dark',
  },
];

export const Cashback = () => (
  <div className="cashback">
    {items.map((item) => (
      <div
        key={item.text}
        className={`cashback__item cashback__item--${item.variant}`}
      >
        <p className="cashback__text">{item.text}</p>
        <div className="cashback__percent">{item.percent}</div>
      </div>
    ))}
  </div>
);