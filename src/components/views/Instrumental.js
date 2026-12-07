import './Instrumental.css';

// Список инструментальных исследований и их стоимость.
const studies = [
  {
    id: 1,
    name: 'УЗИ брюшной полости',
    description: 'Ультразвуковое исследование органов брюшной полости.',
    price: 2200,
  },
  {
    id: 2,
    name: 'ЭКГ',
    description: 'Запись электрической активности сердца.',
    price: 900,
  },
  {
    id: 3,
    name: 'Рентген грудной клетки',
    description: 'Рентгенологическое исследование органов грудной клетки.',
    price: 1500,
  },
  {
    id: 4,
    name: 'УЗИ щитовидной железы',
    description: 'Ультразвуковое исследование щитовидной железы.',
    price: 1800,
  },
];

function Instrumental({ addToCart }) {
  const canAddToCart = typeof addToCart === 'function';
  return (
    <main className="Instrumental">
      <h1>Инструментальные исследования</h1>
      <p className="Instrumental-subtitle">
        Выберите необходимое исследование и добавьте его в корзину.
      </p>

      <div className="Instrumental-list">
        {studies.map((study) => (
          <article className="Instrumental-card" key={study.id}>
            <div>
              <h2>{study.name}</h2>
              <p>{study.description}</p>
            </div>

            <div className="Instrumental-card-bottom">
              <strong>{study.price.toLocaleString('ru-RU')} ₽</strong>
              <button
                type="button"
                disabled={!canAddToCart}
                onClick={() => {
                  if (canAddToCart) {
                    addToCart({
                      id: `instrumental-${study.id}`,
                      name: study.name,
                      category: 'Инструментальное исследование',
                      price: study.price,
                    });
                  }
                }}
              >
                Добавить в корзину
              </button>
            </div>
          </article>
        ))}
      </div>
    </main>
  );
}

export default Instrumental;
