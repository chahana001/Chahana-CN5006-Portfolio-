const express = require('express');
const fs = require('node:fs');
const path = require('node:path');
const lab = require('./Week4Lab');
const app = express();
const root = path.join(__dirname,'public');
const seed = () => JSON.parse(fs.readFileSync(path.join(__dirname,'Students.json'),'utf8'));
let students = seed();
app.use(express.json());
app.use(express.urlencoded({extended:false}));
app.use((req,res,next)=>{
  if (req.method!=='GET' && req.headers.origin && req.headers.origin!=='http://127.0.0.1:5260')
    return res.sendStatus(403);
  res.set('Cache-Control','no-store'); next();
});
app.get('/',(req,res)=>res.send('Hello World!'));
app.get('/about',(req,res)=>res.send('This is a basic Express application'));
app.get('/users/:userId/books/:bookId',(req,res)=>res.json(req.params));
app.get('/GetStudents',(req,res)=>res.json(students));
app.get('/GetStudent/:id',(req,res)=>{
  const record = students['Student'+req.params.id];
  if(!record) return res.status(404).json({message:'Student not found',id:req.params.id});
  res.json(record);
});
app.post('/AddStudent/:id/:name/:Age/:Qual/:Email',(req,res)=>{
  const {id,name,Age,Qual,Email}=req.params;
  if(!/^\d{1,6}$/.test(id)||!/^\d{1,3}$/.test(Age)) return res.sendStatus(400);
  const key='Student'+id;
  if(students[key]) return res.status(409).json({message:'ID exists. Reset the demo to repeat.'});
  students[key]={id:Number(id),name,Age:Number(Age),Qualification:Qual,Email};
  res.status(201).json(students[key]);
});
app.delete('/delete/:id',(req,res)=>{
  const key='Student'+req.params.id;
  if(!students[key]) return res.sendStatus(404);
  delete students[key];res.json({deleted:key,remaining:Object.keys(students)});
});
app.post('/reset-students',(req,res)=>{students=seed();res.json(students)});
app.get('/studentinfo',(req,res)=>res.sendFile(path.join(root,'StudentInfo.html')));
app.post('/submit-data',(req,res)=>{
  const {firstName,lastName,email,myAge,gender,Qual}=req.body;
  res.json({message:'Form details',name:firstName+' '+lastName,email,age:myAge,gender,qualifications:Qual});
});
app.get('/Showform',(req,res)=>res.sendFile(path.join(root,'PersonForm.html')));
function mongo(method,route,query,status=200){
  app[method](route,async(req,res)=>{
    try{await lab.ready()}catch{return res.status(503).json({message:'Open Chahana_MongoDB / Start.cmd and retry.'})}
    res.status(status).json(await query(req.body));
  });
}
mongo('post','/insertOne',lab.insertOne,201);
mongo('get','/persons',lab.findAll);
mongo('post','/insertMany',lab.insertMany,201);
mongo('get','/findFemalesOver30',lab.findFemalesOver30);
mongo('get','/countDocuments',async()=>({totalDocuments:await lab.countDocuments()}));
mongo('put','/updateManyPersons',lab.updateManyPersons);
mongo('delete','/deleteManyPersons',lab.deleteManyPersons);
app.use(express.static(root));
app.use((req,res)=>res.status(404).json({message:'No matching route',path:req.path}));
app.use((err,req,res,next)=>res.status(400).json({message:err.message}));
const address='http://127.0.0.1:5260/lab.html';
app.listen(5260,'127.0.0.1',()=>{
  console.log('Open '+address);
  if(process.platform==='win32') require('node:child_process').spawn('explorer.exe',[address]).on('error',()=>console.log(address));
}).on('error',e=>{console.error(e.code==='EADDRINUSE'?'Port in use. Check '+address:e.message);process.exit(1)});
