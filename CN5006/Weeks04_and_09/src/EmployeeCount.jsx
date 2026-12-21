import React,{useState,useEffect} from 'react';
export default function EmployeeCount({revision}){
  const [count,setCount]=useState('Loading…');
  useEffect(()=>{
    fetch('/api/persons/count').then(r=>r.json())
      .then(data=>setCount(data.totalDocuments))
      .catch(()=>setCount('Connection failed'));
  },[revision]);
  return <article>Total employees · {count}</article>;
}
