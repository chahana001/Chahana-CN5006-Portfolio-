const select=s=>document.querySelector(s);
const sections=[...document.querySelectorAll('main')];
function show(){
  const target=sections.find(s=>'#'+s.id===location.hash)||sections[0];
  sections.forEach(s=>s.hidden=s!==target);
  document.querySelectorAll('nav a').forEach(a=>a.classList.toggle('active',a.hash==='#'+target.id));
  window.scrollTo(0,0);
}
window.addEventListener('hashchange',show);show();
function element(tag,text){
  const node=document.createElement(tag);node.textContent=text;return node;
}
async function request(method,url,body){
  try{
    const response=await fetch(url,{method,body});
    const text=await response.text();
    let data;try{data=JSON.parse(text)}catch{data=text}
    return [response.status,data];
  }catch{return [0,'Check that Start-Batch2.cmd is running.']}
}
select('#test').onclick=async function(){
  this.disabled=true;
  const container=select('#routeRows');container.replaceChildren();
  for(const url of ['/','/about','/users/33/books/123','/users/334/books/143','/user/33/books/123','/GetStudents','/GetStudent/1','/GetStudent/2','/GetStudent/3','/GetStudent/4']){
    const [status,data]=await request('GET',url);
    const line=element('div','');
    line.append(element('code','GET '+url),element('strong',status),element('span',typeof data==='string'?data:url==='/GetStudents'?Object.keys(data).join(', '):JSON.stringify(data)));
    container.append(line);
  }
  this.disabled=false;
};
async function report(main,method,url,body){
  const [status,data]=await request(method,url,body);
  const block=element('article','');
  block.append(element('strong',method+' '+url+'   ·   HTTP '+status));
  const rows=Array.isArray(data)?data:data.Student1?Object.values(data):[data];
  for(const row of rows)block.append(element('pre',JSON.stringify(row)));
  if(!rows.length)block.append(element('p','No records'));
  let history=main.querySelector('.history');
  if(!history){history=element('div','');history.className='history';main.append(history)}
  history.prepend(block);
}
document.querySelectorAll('[data-call]').forEach(btn=>btn.onclick=async()=>{
  const [method,url]=btn.dataset.call.split(' ');
  if(method==='DELETE'&&!confirm('Remove these practice records?'))return;
  btn.disabled=true;
  await report(btn.closest('main'),method,url);
  btn.disabled=false;
});
document.querySelectorAll('[data-path]').forEach(async slot=>{
  const source=await fetch(slot.dataset.path).then(r=>r.text());
  const form=new DOMParser().parseFromString(source,'text/html').querySelector('form');
  slot.append(form);
  form.onsubmit=async event=>{
    event.preventDefault();
    const button=form.querySelector('button');button.disabled=true;
    await report(slot.closest('main'),'POST',form.getAttribute('action'),new URLSearchParams(new FormData(form)));
    button.disabled=false;
  };
});
