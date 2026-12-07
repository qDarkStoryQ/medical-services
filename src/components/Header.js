import './Header.css';

function Header({ setPage, cartCount = 0 }) {
  return (
    <header className="Header">
      <button type="button" onClick={() => setPage('Main')}>Главная</button>
      <span className="Header-title">Медицинские услуги</span>
      <button type="button" onClick={() => setPage('Cart')}>Корзина ({cartCount})</button>
    </header>
  );
}

export default Header;
