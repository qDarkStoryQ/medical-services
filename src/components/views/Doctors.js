import './Doctors.css';

// Демонстрационные данные. Позже их можно будет заменить реальными врачами.
const doctors = [
  {
    id: 1,
    name: 'Анна Смирнова',
    specialty: 'Терапевт',
    experience: '12 лет',
    description: 'Проводит первичный осмотр, помогает определить дальнейший план обследования и лечения.',
    price: 2500,
    initials: 'АС',
    color: 'lavender',
  },
  {
    id: 2,
    name: 'Дмитрий Волков',
    specialty: 'Кардиолог',
    experience: '15 лет',
    description: 'Специализируется на диагностике и профилактике заболеваний сердечно-сосудистой системы.',
    price: 3000,
    initials: 'ДВ',
    color: 'blue',
  },
  {
    id: 3,
    name: 'Елена Кузнецова',
    specialty: 'Невролог',
    experience: '9 лет',
    description: 'Проводит консультации по вопросам работы нервной системы и неврологических симптомов.',
    price: 2800,
    initials: 'ЕК',
    color: 'peach',
  },
  {
    id: 4,
    name: 'Максим Орлов',
    specialty: 'Эндокринолог',
    experience: '11 лет',
    description: 'Занимается диагностикой и наблюдением пациентов с эндокринными нарушениями.',
    price: 2700,
    initials: 'МО',
    color: 'mint',
  },
];

function Doctors({ addToCart }) {
  return (
    <main className="Doctors">
      <div className="Doctors-heading">
        <p className="Doctors-eyebrow">СПЕЦИАЛИСТЫ КЛИНИКИ</p>
        <h1>Наши врачи</h1>
        <p className="Doctors-subtitle">
          Выберите специалиста и добавьте консультацию в корзину.
        </p>
      </div>

      <div className="Doctors-grid">
        {doctors.map((doctor) => (
          <article className="Doctor-card" key={doctor.id}>
            <div className={`Doctor-avatar Doctor-avatar--${doctor.color}`} aria-hidden="true">
              {doctor.initials}
            </div>

            <div className="Doctor-info">
              <p className="Doctor-specialty">{doctor.specialty}</p>
              <h2>{doctor.name}</h2>
              <p className="Doctor-experience">Стаж работы: {doctor.experience}</p>
              <p className="Doctor-description">{doctor.description}</p>
            </div>

            <div className="Doctor-card-bottom">
              <div className="Doctor-price">
                <span>Стоимость приёма</span>
                <strong>{doctor.price.toLocaleString('ru-RU')} ₽</strong>
              </div>
              <button
                className="Doctor-add-button"
                type="button"
                onClick={() => addToCart( {
                  id: `doctor-${doctor.id}`,
                  name: `Приём: ${doctor.name}`,
                  category: 'Врач',
                  price: doctor.price,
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

export default Doctors;
