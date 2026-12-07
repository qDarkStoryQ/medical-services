import './Laboratory.css';

// Список лабораторных исследований и их стоимость.
const tests = [
  {
    id: 1,
    name: 'Общий анализ крови',
    description: 'Исследование основных показателей крови.',
    price: 700,
  },
  {
    id: 2,
    name: 'Общий анализ мочи',
    description: 'Лабораторное исследование состава мочи.',
    price: 500,
  },
  {
    id: 3,
    name: 'Глюкоза в крови',
    description: 'Определение уровня глюкозы в крови.',
    price: 400,
  },
  {
    id: 4,
    name: 'Биохимический анализ крови',
    description: 'Исследование основных биохимических показателей.',
    price: 1500,
  },
];

function Laboratory({ addToCart }) {
  return (
    <main className="Laboratory">
      <h1>Лабораторные исследования</h1>
      <p className="Laboratory-subtitle">
        Выберите необходимое исследование и добавьте его в корзину.
      </p>

      <div className="Laboratory-list">
        {tests.map((test) => (
          <article className="Laboratory-card" key={test.id}>
            <div>
              <h2>{test.name}</h2>
              <p>{test.description}</p>
            </div>

            <div className="Laboratory-card-bottom">
              <strong>{test.price.toLocaleString('ru-RU')} ₽</strong>
              <button
                type="button"
                onClick={() => addToCart({
                  id: `laboratory-${test.id}`,
                  name: test.name,
                  category: 'Лабораторное исследование',
                  price: test.price,
                })}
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

export default Laboratory;
