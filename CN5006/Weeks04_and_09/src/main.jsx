import React,{useState,useEffect} from 'react';
import {createRoot} from 'react-dom/client';
import {HashRouter,Routes,Route,NavLink} from 'react-router-dom';
import EmployeeCount from './EmployeeCount';
async function api(path,method='GET',data){
  const response=await fetch(path,{method,headers:{'Content-Type':'application/json'},body:JSON.stringify(data)});
  const result=await response.json();
  if(!response.ok) throw new Error(result.message||'Check your server');
  return result;
}
function Table({rows}){
  if(!rows?.length)return <p>No records</p>;
  const keys=Object.keys(rows[0]).filter(k=>!k.startsWith('_'));
  return <table><thead><tr>{keys.map(k=><th key={k}>{k}</th>)}</tr></thead>
    <tbody>{rows.map((row,i)=><tr key={i}>{keys.map(k=><td key={k}>{row[k]}</td>)}</tr>)}</tbody></table>
}
function Week4(){
  const [data,setData]=useState();
  async function load(method){
    if(method==='DELETE'&&!confirm('Remove Week 4 sample rows aged 45 or older?'))return;
    try{setData(await api('/week4',method))}catch(e){alert(e.message)}
  }
  useEffect(()=>{load('GET')},[]);
  if(!data)return <p>Loading records…</p>;
  const result=data.outcome;
  return <><h1>Week 4 · Mongoose queries</h1>
    <p>Chahana_CN5006_Batch3.week4_people · {data.count} documents</p>
    <div className="buttons"><button onClick={()=>load('GET')}>Refresh tables</button>
      <button onClick={()=>load('PUT')}>Set women’s salaries to 5555</button>
      <button className="remove" onClick={()=>load('DELETE')}>Delete examples aged 45+</button></div>
    {result&&<article>{'deletedCount' in result?'Deleted '+result.deletedCount:'Matched '+result.matchedCount+' · Updated '+result.modifiedCount}</article>}
    <div className="grid">{[['All records by salary','records'],['City equals London','london'],['Women aged 30 or above','women30'],['Women aged 40 or above','women40']].map(([label,key])=>
    <section key={key}><h2>{label} · {data[key].length}</h2><Table rows={data[key]}/></section>)}</div></>
}
function EmpList({revision}){
  const [rows,setRows]=useState([]);
  useEffect(()=>{api('/api/persons').then(setRows).catch(e=>alert(e.message))},[revision]);
  return <Table rows={rows}/>;
}
function Gender(){
  return <label>Gender<select name="gender"><option>Female</option><option>Male</option><option>Other</option></select></label>
}
function AddEmp({submit}){
  return <form onSubmit={submit}><label>Name<input required name="name" defaultValue="Maya"/></label>
    <label>Age<input required type="number" min="1" name="age" defaultValue="24"/></label><Gender/>
    <label>Salary<input required type="number" min="0" name="salary" defaultValue="3500"/></label>
    <button>Add employee</button></form>
}
function EmpUpdate({submit}){
  return <form onSubmit={submit}><Gender/>
    <label>New salary<input required type="number" min="0" name="salary" defaultValue="4200"/></label>
    <button>Update salaries</button></form>
}
function Employees({mode}){
  const [revision,setRevision]=useState(0),[notice,setNotice]=useState('');
  async function submit(e){
    e.preventDefault();
    const data=Object.fromEntries(new FormData(e.currentTarget));
    data.salary=Number(data.salary);
    try{
      if(mode==='add'){
        const row=await api('/api/persons','POST',data);
        setNotice('Added '+row.name);
      }else{
        const result=await api('/api/persons/update-salary','PUT',data);
        setNotice('Matched '+result.matchedCount+' · Updated '+result.modifiedCount);
      }
      setRevision(n=>n+1);
    }catch(err){setNotice(err.message)}
  }
  return <><h1>Week 9 · Employee management</h1>
    <EmployeeCount revision={revision}/>
    {mode==='add'&&<AddEmp submit={submit}/>}
    {mode==='update'&&<EmpUpdate submit={submit}/>}
    {notice&&<article>{notice}</article>}
    <EmpList revision={revision}/></>
}
function App(){
  return <HashRouter><header><strong>Chahana</strong> CN5006 · Group 18</header>
  <nav><NavLink to="/">Week 4 · Queries</NavLink><NavLink to="/list">9 · Employee list</NavLink>
  <NavLink to="/add">9 · Add</NavLink><NavLink to="/update">9 · Update</NavLink></nav>
  <main><Routes><Route path="/" element={<Week4/>}/>
  {['list','add','update'].map(mode=><Route key={mode} path={'/'+mode} element={<Employees key={mode} mode={mode}/>}/>)}
  </Routes></main></HashRouter>
}
createRoot(document.getElementById('root')).render(<App/>);
