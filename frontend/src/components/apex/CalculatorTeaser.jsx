import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { gbp, hrs, teaseResults } from './calculatorMath';
import { useCalculator } from './CalculatorContext';
import './calculator.css';

const CalculatorTeaser = () => {
  const navigate = useNavigate();
  const { teaseHours, setTeaseHours, teaseMoved, setTeaseMoved, carryTeaserHours } = useCalculator();
  const result = teaseResults(teaseHours);

  const onSlide = (e) => {
    setTeaseHours(Number(e.target.value));
    setTeaseMoved(true);
  };

  const go = (e) => {
    e.preventDefault();
    if (teaseMoved) carryTeaserHours(teaseHours);
    navigate('/calculator');
  };

  return (
    <section className="wrap flush">
      <div className="teaser">
        <div>
          <h2>How much time could you get back?</h2>
          <p className="lead">Slide to the hours you and your team spend on admin.</p>
        </div>
        <div>
          <label htmlFor="tease-hours">
            Time on admin
            <output id="tease-out" htmlFor="tease-hours">{teaseHours} hours a week</output>
          </label>
          <input type="range" id="tease-hours" min="1" max="80" value={teaseHours} onChange={onSlide} onInput={onSlide} />
          <div className="res">
            <p><b id="tease-h">{hrs(result.freed)}</b>back a week</p>
            <p><b id="tease-m">{gbp(result.money)}</b>of time a month</p>
          </div>
          <Link className="btn white" id="tease-go" to="/calculator" onClick={go}>See your full savings</Link>
          <p className="small">An estimate, not a guarantee. It uses our example plan’s figures: about 79% of admin time freed, at £18 an hour.</p>
        </div>
      </div>
    </section>
  );
};

export default CalculatorTeaser;
