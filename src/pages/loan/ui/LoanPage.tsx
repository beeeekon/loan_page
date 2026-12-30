import { Header } from '../../../widgets/header';
import { Hero } from '../../../widgets/hero';
import { AboutCard } from '../../../widgets/about-card';
import { RatesAndConditions } from '../../../widgets/rates-and-conditions';
import { Cashback } from '../../../widgets/cashback';
import { Faq } from '../../../widgets/faq';
import { HowToGetCard } from '../../../widgets/how-to-get-card';
import { PrescoringForm } from '../../../widgets/prescoring-form';
import { Footer } from '../../../widgets/footer';
import { Tabs } from '../../../shared/ui';
import './LoanPage.scss';

export const LoanPage = () => {
  return (
    <main className="loan-page">
      <Header />
      <Hero />

      <section className="loan-page__tabs">
        <Tabs
          items={[
            { key: 'about', label: 'About card', content: <AboutCard /> },
            {
              key: 'rates',
              label: 'Rates and conditions',
              content: <RatesAndConditions />,
            },
            { key: 'cashback', label: 'Cashback', content: <Cashback /> },
            { key: 'faq', label: 'FAQ', content: <Faq /> },
          ]}
        />
      </section>

      <HowToGetCard />

      <section className="loan-page__prescoring" id="prescoring">
        <PrescoringForm />
      </section>
      <Footer />
    </main>
  );
};