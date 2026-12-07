import './Main.css';

function Main({setPage}) {
  return (
    <div className="Main">
      <h1>Медицинские услуги</h1>
      <p className="Main-subtitle">Выберите необходимый раздел и добавьте услуги в корзину.</p>
      <div className="Main-sections">
        <div className="Main-card">
          <h2>Врачи</h2>
          <p>Консультации и приёмы специалистов.</p>
          <button onClick={() => setPage('Doctors')}>Перейти к врачам</button>
        </div>
        <div className="Main-card">
          <h2>Лабораторные исследования</h2>
          <p>Медицинские анализы и их стоимость.</p>
          <button onClick={() => setPage('Laboratory')}>Перейти к анализам</button>
        </div>
        <div className="Main-card">
          <h2>Инструментальные исследования</h2>
          <p>Диагностические исследования и обследования.</p>
          <button onClick={() => setPage('Instrumental')}>Перейти к исследованиям</button>
        </div>
      </div>
    </div>
  );
}

export default Main;
