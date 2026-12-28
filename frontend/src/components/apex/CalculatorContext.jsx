import React, { createContext, useCallback, useContext, useMemo, useState } from 'react';
import { EX, PCT, NUM, exampleValues, clearedOwnValues } from './calculatorMath';

const CalculatorContext = createContext(null);

const snapshot = (mode, values) => ({ mode, values: { ...values } });

export const CalculatorProvider = ({ children }) => {
  const [mode, setMode] = useState('example');
  const [values, setValues] = useState(exampleValues);
  const [prev, setPrev] = useState(null);
  const [message, setMessage] = useState('You’re looking at an example: a made-up heating company.');
  const [teaseHours, setTeaseHours] = useState(15);
  const [teaseMoved, setTeaseMoved] = useState(false);

  const applyExample = useCallback(() => {
    setPrev(snapshot(mode, values));
    setMode('example');
    setValues(exampleValues());
    setMessage('You’re looking at an example: a made-up heating company.');
  }, [mode, values]);

  const startOwn = useCallback(() => {
    setPrev(snapshot(mode, values));
    setMode('own');
    setValues(clearedOwnValues(EX));
    setMessage('These are your numbers.');
  }, [mode, values]);

  const undo = useCallback(() => {
    if (!prev) return;
    setMode(prev.mode);
    setValues({ ...prev.values });
    setPrev(null);
    setMessage(prev.mode === 'example'
      ? 'You’re looking at an example: a made-up heating company.'
      : 'These are your numbers.');
  }, [prev]);

  const setField = useCallback((id, raw) => {
    if (!NUM.includes(id)) return;
    setMode('own');
    setPrev(null);
    setValues((cur) => ({ ...cur, [id]: raw }));
    setMessage('These are your numbers.');
  }, []);

  const carryTeaserHours = useCallback((hours) => {
    if (mode !== 'example') return false;
    const next = clearedOwnValues(EX);
    PCT.forEach((id) => { next[id] = String(EX[id]); });
    next.t6 = String(hours);
    next.rate = String(EX.rate);
    setPrev(snapshot(mode, values));
    setMode('own');
    setValues(next);
    setMessage(`Your ${hours} hours are under “Anything else done by hand”. Split them up if you can.`);
    setTeaseMoved(false);
    return true;
  }, [mode, values]);

  const value = useMemo(() => ({
    mode, values, prev, message, teaseHours, teaseMoved,
    setTeaseHours, setTeaseMoved, applyExample, startOwn, undo, setField, carryTeaserHours,
  }), [mode, values, prev, message, teaseHours, teaseMoved, applyExample, startOwn, undo, setField, carryTeaserHours]);

  return <CalculatorContext.Provider value={value}>{children}</CalculatorContext.Provider>;
};

export const useCalculator = () => {
  const ctx = useContext(CalculatorContext);
  if (!ctx) throw new Error('useCalculator must be used within CalculatorProvider');
  return ctx;
};
