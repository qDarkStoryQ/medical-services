import { useState } from 'react';
import './Cart.css';

function Cart({ cart, removeFromCart }) {
  const [discount, setDiscount] = useState('none');
  const discountRates = { none: 0, pensioner: 15, student: 15, employee: 20 };
  const total = cart.reduce((sum, item) => sum + item.price, 0);

  const discountedTotal = Math.round(total * (100 - discountRates[discount])) / 100;

  return (
    <main className="Cart">
      <div className="Cart-heading">
        <p className="Cart-eyebrow">ВЫБРАННЫЕ УСЛУГИ</p>
        <h1>Корзина</h1>
        <p className="Cart-subtitle">Здесь собраны выбранные консультации и исследования.</p>
      </div>

      {cart.length === 0 ? (
        <div className="Cart-empty">
          <h2>Корзина пока пуста</h2>
          <p>Перейдите к услугам и добавьте интересующие вас позиции.</p>
        </div>
      ) : (
        <>
          <div className="Cart-list">
            {cart.map((item) => (
              <article className="Cart-item" key={item.id}>
                <div className="Cart-item-info">
                  <span className="Cart-category">{item.category}</span>
                  <h2>{item.name}</h2>
                </div>
                <strong className="Cart-price">{item.price.toLocaleString('ru-RU')} ₽</strong>
                <button className="Cart-remove" type="button" onClick={() => removeFromCart(item.id)} aria-label={`Удалить: ${item.name}`}>
                  Удалить
                </button>
              </article>
            ))}
          </div>
          <section className="Cart-summary">
            <label>
              Скидка{' '}
              <select value={discount} onChange={(event) => setDiscount(event.target.value)}>
                <option value="none">Без скидки</option>
                <option value="pensioner">Пенсионер — 15 %</option>
                <option value="student">Студент — 15 %</option>
                <option value="employee">Сотрудник — 20 %</option>
              </select>
            </label>
            <span>Итого:</span>
            <strong>{discountedTotal.toLocaleString('ru-RU')} ₽</strong>
          </section>
        </>
      )}
    </main>
  );
}

export default Cart;
