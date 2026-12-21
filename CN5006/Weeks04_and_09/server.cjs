const express=require('express'),mongoose=require('mongoose');
const lab=require('./Week4Lab');
const app=express();
const home='http://127.0.0.1:5290';
app.use((req,res,next)=>{
  if(req.method!=='GET' && req.headers.origin!==home) return res.sendStatus(403);
  res.set('Cache-Control','no-store');next();
});
app.use(express.json());
app.use(express.static(__dirname+'/public'));
app.get('/week4',async(req,res)=>res.json(await lab.report()));
for(const [method,action] of [['delete','remove'],['put','update']]){
  app[method]('/week4',async(req,res)=>{
    const outcome=await lab[action]();
    console.log(outcome);
    res.json({outcome,...await lab.report()});
  });
}
const Employee=mongoose.model('Employee',new mongoose.Schema({
  name:{type:String,trim:true,required:true},age:{type:Number,min:0,required:true},
  gender:{type:String,enum:['Female','Male','Other'],required:true},
  salary:{type:Number,min:0,required:true}
}),'week9_employees');
app.get('/api/persons',async(req,res)=>res.json(await Employee.find().sort({salary:1})));
app.get('/api/persons/count',async(req,res)=>res.json({totalDocuments:await Employee.countDocuments()}));
app.post('/api/persons',async(req,res)=>{
  const {name,age,gender,salary}=req.body;
  res.status(201).json(await new Employee({name,age,gender,salary}).save());
});
app.put('/api/persons/update-salary',async(req,res)=>{
  const {gender,salary}=req.body;
  if(!['Female','Male','Other'].includes(gender)||!Number.isFinite(salary)||salary<0)
    return res.status(400).json({message:'Check gender and salary.'});
  res.json(await Employee.updateMany({gender},{$set:{salary}},{runValidators:true}));
});
app.use((err,req,res,next)=>res.status(400).json({message:err.message}));
async function start(){
  await mongoose.connect('mongodb://127.0.0.1:27017/Chahana_CN5006_Batch3',{serverSelectionTimeoutMS:4000});
  await lab.seed();
  if(await Employee.countDocuments()===0) await Employee.insertMany([
    {name:'Jo',age:41,gender:'Female',salary:3100},{name:'Lee',age:26,gender:'Male',salary:2400},
    {name:'Sam',age:32,gender:'Female',salary:2800}]);
  app.listen(5290,'127.0.0.1',()=>{
    console.log('Open '+home);
    if(process.platform==='win32') require('node:child_process').spawn('explorer.exe',[home]).on('error',()=>console.log(home));
  }).on('error',()=>{console.log('Check port 5290 for an existing window.');process.exit(1)});
}
start().catch(e=>{console.error('Open Chahana_MongoDB Start.cmd and retry.',e.message);process.exit(1)});
