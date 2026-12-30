import './Header.scss';

export const Header = () => {
  return (
    <header className="header">
      <div className="header__logo">NeoBank</div>

      <nav className="header__nav">
        <a className="header__link header__link--active" href="#credit-card">
          Credit card
        </a>
        <a className="header__link" href="#product">
          Product
        </a>
        <a className="header__link" href="#account">
          Account
        </a>
        <a className="header__link" href="#resources">
          Resources
        </a>
      </nav>

      <button className="header__button" type="button">
        Online Bank
      </button>
    </header>
  );
};