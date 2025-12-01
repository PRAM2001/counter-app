
import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { increment, decrement, reset, addByAmount } from './counterSlice';
import './counter.css';

export default function Counter() {
  const count = useSelector((state) => state.counter.value);
  const dispatch = useDispatch();

  const [amount, setAmount] = useState('0'); 

  const handleAddByAmount = () => {
    dispatch(addByAmount(amount));
    setAmount(''); 
  };

  return (
    <div className="page">
      <div className="card">
        <h1 className="title">Redux Toolkit Counter</h1>

        <div className="count-wrap">
          <div className="count">{count}</div>
        </div>

        <div className="controls">
          <button className="btn primary" onClick={() => dispatch(increment())}>+ Increment</button>
          <button className="btn" onClick={() => dispatch(decrement())}>- Decrement</button>
          <button className="btn muted" onClick={() => dispatch(reset())}>Reset</button>
        </div>

        <div className="add-by">
          <input
            type="number"
            className="amount-input"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            placeholder="Enter amount"
          />
          <button className="btn primary" onClick={handleAddByAmount}>Add by Amount</button>
        </div>

        <p className="hint">Built with <strong>Redux Toolkit</strong>: configureStore(), createSlice(), useSelector(), useDispatch()</p>
      </div>
    </div>
  );
}