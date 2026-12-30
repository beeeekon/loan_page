import './RatesAndConditions.scss';

const rows = [
  { label: 'Card currency', value: 'Rubles, dollars, euro' },
  { label: 'Interest free period', value: '0% up to 160 days' },
  { label: 'Payment system', value: 'Mastercard, Visa' },
  { label: 'Maximum credit limit on the card', value: '600 000 ₽' },
  {
    label: 'Replenishment and withdrawal',
    value:
      'At any ATM. Top up your credit card for free with cash or transfer from other cards',
  },
  { label: 'Max cashback per month', value: '15 000 ₽' },
  {
    label: 'Transaction Alert',
    value:
      '60 ₽ — SMS or push notifications\n0 ₽ — card statement, information about transactions in the online bank',
  },
];

export const RatesAndConditions = () => (
  <div className="rates">
    {rows.map((row) => (
      <div key={row.label} className="rates__row">
        <div className="rates__label">{row.label}</div>
        <div className="rates__value">{row.value}</div>
      </div>
    ))}
  </div>
);