import './Calc2.css';
import { useState } from 'react';

function Calc2({setPage}) {

    const[cost, setCost] = useState('')

    const[downpayment, setDownpayment] = useState('')

    const[year, setYear] = useState('')

    const calcSum = () => {
        return cost - downpayment
    }

    const Sum = calcSum()

    // рассчет ежемесячной ставки
    const calcMonthlyRate = () => {
        return (3.5/12/100)
    }
    const MonthlyRate = calcMonthlyRate()



    // рассчет общей ставки
    const calcAllRate = () => {
        const result = (1 + MonthlyRate) ** (year * 12)
        return Math.round(result*100) / 100
    }
    const AllRate = calcAllRate()



    // рассчет ежемесячного платежа
    const calcMonthlySum = () => {
        return Math.round(Sum*MonthlyRate*AllRate/(AllRate-1))
    }
    const MonthlySum = calcMonthlySum()

    // рассчет необходимого дохода
    const calcIncome = () => {
        return MonthlySum*2.5
    }

    const Income = calcIncome()




    
    
    

    return (
        <div className="Calc2">
        <h1>Автокредит</h1>
        <h2>Годовая ставка - 3.5</h2>
        <button className='list-calc2' onClick={() => setPage('Calc1')}>Ипотека</button>
        <form>
            <input
            type='number'
            value={cost}
            onChange={(e) => setCost(e.target.value)}
            placeholder='Введите стоимость'
            ></input>
            <input
            type='number'
            value={downpayment}
            onChange={(e) => setDownpayment(e.target.value)}
            placeholder='Ведите первоначальный взнос'
            ></input>
            <input
            type='number'
            placeholder='Введите срок'
            value={year}
            onChange={(e) => setYear(e.target.value)}

            ></input>
          
        </form>
       
{/* 
        <h3>{`Стоимость = ${cost}`}</h3>
        <h3>{`Первоначальный взнос = ${downpayment}`}</h3>
        <h3>{`Срок = ${year}`}</h3> */}


        {/* рассчетные данные
        <h4>{`Ежемесячная ставка = ${MonthlyRate}`}</h4>
        <h4>{`Общая ставка = ${AllRate}`}</h4> */}

       
        <h3>{`Сумма кредита = ${Sum}`} </h3>
        <h3>{`Ежемесячный платеж = ${MonthlySum}`} </h3>
        <h3>{`Необходимый доход = ${Income}`}</h3>

        </div>
  );
}

export default Calc2;