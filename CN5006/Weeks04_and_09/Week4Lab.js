const mongoose = require('mongoose');
const schema = new mongoose.Schema({
  name: {type:String,required:true}, age:Number, gender:String,
  salary:Number, city:String, labExample:Boolean
});
const Person = mongoose.model('Week4',schema,'week4_people');
const examples = [
  {name:'Jo',age:41,gender:'Female',salary:3100,city:'London'},
  {name:'Lee',age:26,gender:'Male',salary:2400,city:'Leeds'},
  {name:'Sam',age:32,gender:'Female',salary:2800,city:'London'},
  {name:'Ava',age:24,gender:'Female',salary:2300,city:'Bristol'},
  {name:'Ren',age:49,gender:'Male',salary:3300,city:'York'}
].map(p=>({...p,labExample:true}));
async function seed(){
  if(await Person.countDocuments()===0){
    await new Person(examples[0]).save();
    await Person.insertMany(examples.slice(1));
    console.log('Saved one record and inserted four more.');
  }
}
const all = () => Person.find().sort({salary:1}).select('name salary age -_id').limit(100).lean();
const women = age => Person.find({gender:'Female',age:{$gte:age}})
  .sort({salary:1}).select('name salary age -_id').limit(10).lean();
const london = () => Person.find({city:'London'}).select('name age city -_id').lean();
const remove = () => Person.deleteMany({labExample:true,age:{$gte:45}});
const update = () => Person.updateMany({labExample:true,gender:'Female'},{$set:{salary:5555}});
async function report(){
  const result = {count:await Person.countDocuments(),records:await all(),
    london:await london(),women30:await women(30),women40:await women(40)};
  console.log('Chahana | Group 18 | Week 4 |',new Date().toLocaleString());
  console.log('Chahana_CN5006_Batch3.week4_people | Count',result.count);
  console.table(result.records);
  console.log('London');console.table(result.london);
  console.log('Women age >= 30');console.table(result.women30);
  console.log('Women age >= 40');console.table(result.women40);
  return result;
}
module.exports={seed,report,remove,update};
