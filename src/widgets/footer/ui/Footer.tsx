import './Footer.scss';
import logo from '../../../assets/logo.png'; 

export const Footer = () => (
  <footer className="footer">
    <div className="footer__top">
      <div className="footer__logo">
        <img src={logo} alt="Neoflex" />
      </div>
      <div className="footer__contacts">
        <div className="footer__phone">+7 (495) 984 25 13</div>
        <div className="footer__email">info@neoflex.ru</div>
      </div>
    </div>

    <nav className="footer__nav">
      <a href="#about">About bank</a>
      <a href="#ask">Ask a Question</a>
      <a href="#quality">Quality of service</a>
      <a href="#requisites">Requisites</a>
      <a href="#press">Press center</a>
      <a href="#career">Bank career</a>
      <a href="#investors">Investors</a>
      <a href="#analytics">Analytics</a>
      <a href="#business">Business and processes</a>
      <a href="#compliance">Compliance and business ethics</a>
    </nav>

    <p className="footer__cookies">
      We use cookies to personalize our services and improve the user experience
      of our website. Cookies are small files containing information about
      previous visits to a website. If you do not want to use cookies, please
      change your browser settings
    </p>
  </footer>
);