
import React, { useState } from 'react';
import './CalculatorForm.css';

const CalculatorForm = () => {
  const [n1, setN1] = useState('');
  const [n2, setN2] = useState('');
  const [op, setOp] = useState('add');
  const [result, setResult] = useState('');
  const [factInput, setFactInput] = useState('');
  const [factResult, setFactResult] = useState('');
  const [gcdA, setGcdA] = useState('');
  const [gcdB, setGcdB] = useState('');
  const [gcdResult, setGcdResult] = useState('');
  const handleGcdSubmit = async (e) => {
    e.preventDefault();
    let url = `http://localhost:5000/api/gcd?a=${gcdA}&b=${gcdB}`;
    try {
      const res = await fetch(url);
      const text = await res.text();
      setGcdResult(text);
    } catch (err) {
      setGcdResult('Error fetching result');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    let url = `http://localhost:5000/api/calci?n1=${n1}&n2=${n2}&op=${op}`;
    try {
      const res = await fetch(url);
      const text = await res.text();
      setResult(text);
    } catch (err) {
      setResult('Error fetching result');
    }
  };

  const handleFactSubmit = async (e) => {
    e.preventDefault();
    let url = `http://localhost:5000/api/factorial?n=${factInput}`;
    try {
      const res = await fetch(url);
      const text = await res.text();
      setFactResult(text);
    } catch (err) {
      setFactResult('Error fetching result');
    }
  };

  return (
    <div className="container">
      <h2 className="title">Calculator</h2>
      <div className="sectionTitle">Basic Operations</div>
      <form className="form" onSubmit={handleSubmit}>
        <input type="number" className="input" value={n1} onChange={e => setN1(e.target.value)} placeholder="First number" required />
        <input type="number" className="input" value={n2} onChange={e => setN2(e.target.value)} placeholder="Second number" required />
        <select className="select" value={op} onChange={e => setOp(e.target.value)}>
          <option value="add">Add</option>
          <option value="sub">Subtract</option>
          <option value="mul">Multiply</option>
          <option value="div">Divide</option>
        </select>
        <button className="button" type="submit">Calculate</button>
      </form>
      <div className="result">{result}</div>

      <div className="sectionTitle">Factorial</div>
      <form className="form" onSubmit={handleFactSubmit}>
        <input type="number" className="input" value={factInput} onChange={e => setFactInput(e.target.value)} placeholder="Enter number" required />
        <button className="button" type="submit">Calculate Factorial</button>
      </form>
      <div className="result">{factResult}</div>
      <div className="sectionTitle">GCD (Euclidean Algorithm)</div>
      <form className="form" onSubmit={handleGcdSubmit}>
        <input type="number" className="input" value={gcdA} onChange={e => setGcdA(e.target.value)} placeholder="First number" required />
        <input type="number" className="input" value={gcdB} onChange={e => setGcdB(e.target.value)} placeholder="Second number" required />
        <button className="button" type="submit">Calculate GCD</button>
      </form>
      <div className="result">{gcdResult}</div>
    </div>
  );
};

export default CalculatorForm;
