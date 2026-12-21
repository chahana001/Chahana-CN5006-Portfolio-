import React,{useState} from 'react';
export default function Product({productName,price}) {
  const [rate,setRate]=useState('20');
  const [result,setResult]=useState('');
  function calculateVAT(){
    const n=Number(rate);
    if(!rate.trim()||!Number.isFinite(n)||n<0) return setResult('Enter a valid VAT rate.');
    setResult('Price including VAT: £'+(price*(1+n/100)).toFixed(2));
  }
  return <section>
    <h3>{productName} · £{price.toFixed(2)}</h3>
    <label>VAT rate (%)<input type="number" min="0" value={rate}
      onChange={e=>{setRate(e.target.value);setResult('')}}/></label>
    <button onClick={calculateVAT}>Calculate VAT</button>
    <h2 aria-live="polite">{result}</h2>
  </section>;
}
