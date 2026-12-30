import './HowToGetCard.scss';

const steps = [
  {
    number: 1,
    text: 'Fill out an online application - you do not need to visit the bank',
  },
  {
    number: 2,
    text: "Find out the bank's decision immediately after filling out the application",
  },
  {
    number: 3,
    text: 'The bank will deliver the card free of charge, wherever convenient, to your city',
  },
];

export const HowToGetCard = () => {
  return (
    <section className="how-to-get-card">
      <h2 className="how-to-get-card__title">How to get a card</h2>
      <div className="how-to-get-card__steps">
        {steps.map((step) => (
          <div key={step.number} className="how-to-get-card__step">
            <div className="how-to-get-card__header">
              <span className="how-to-get-card__number">{step.number}</span>
              <span className="how-to-get-card__line" />
            </div>
            <p className="how-to-get-card__text">{step.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
};