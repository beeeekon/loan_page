import { Accordion } from '../../../shared/ui';
import './Faq.scss';

export const Faq = () => (
  <div className="faq">
    <h2 className="faq__title">Issuing and receiving a card</h2>
    <Accordion
      items={[
        {
          key: '1',
          title: 'How to get a card?',
          content: (
            <p>
              We will deliver your card by courier free of charge. Delivery in
              Moscow and St. Petersburg - 1-2 working days. For other regions of
              the Russian Federation - 2-5 working days.
            </p>
          ),
        },
        {
          key: '2',
          title:
            'What documents are needed and how old should one be to get a card?',
          content: <p>Need a passport. You must be between 20 and 70 years old.</p>,
        },
        {
          key: '3',
          title: 'In what currency can I issue a card?',
          content: <p>In rubles, dollars or euro</p>,
        },
        {
          key: '4',
          title: 'How much income do I need to get a credit card?',
          content: (
            <p>
              To obtain a credit card, you will need an income of at least
              25,000 rubles per month after taxes.
            </p>
          ),
        },
        {
          key: '5',
          title: "How do I find out about the bank's decision on my application?",
          content: (
            <p>
              After registration, you will receive an e-mail with a decision on
              your application.
            </p>
          ),
        },
      ]}
    />

    <h2 className="faq__title">Using a credit card</h2>
    <Accordion
      items={[
        {
          key: 'a',
          title: 'What is an interest free credit card?',
          content: (
            <p>
              A credit card with a grace period is a bank card with an
              established credit limit, designed for payment, reservation of
              goods and services, as well as for receiving cash, which allows
              you to use credit funds free of charge for a certain period.
            </p>
          ),
        },
        {
          key: 'b',
          title: 'How to activate a credit card',
          content: (
            <p>
              You can activate your credit card and generate a PIN code
              immediately after receiving the card at a bank branch using a PIN
              pad.
            </p>
          ),
        },
        {
          key: 'c',
          title: 'What is a settlement date?',
          content: (
            <p>
              The settlement date is the date from which you can pay off the
              debt for the reporting period. The settlement date falls on the
              first calendar day following the last day of the reporting period.
              The first settlement date is reported by the bank when transferring
              the issued credit card to the client, and then in the monthly
              account statement.
            </p>
          ),
        },
        {
          key: 'd',
          title: 'What do I need to know about interest rates?',
          content: (
            <p>
              For each reporting period from the 7th day of the previous month to
              the 6th day of the current month inclusive, a statement is
              generated for the credit card. The statement contains information
              on the amount and timing of the minimum payment, as well as the
              total amount of debt as of the date of issue.
            </p>
          ),
        },
      ]}
    />
  </div>
);