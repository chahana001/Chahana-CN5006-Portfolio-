const mongoose = require('mongoose');
const schema = new mongoose.Schema({
  name: {type:String, trim:true, required:true},
  age:{type:Number,min:0,required:true},
  gender:{type:String,required:true},
  salary:{type:Number,min:0,required:true},
  city:String, example:Boolean
});
const Person = mongoose.model('PracticePerson',schema,'people');
let connecting;
exports.ready = async function(){
  if (mongoose.connection.readyState===1) return;
  if(!connecting) connecting=mongoose.connect('mongodb://127.0.0.1:27017/Chahana_CN5006_Batch2',
    {serverSelectionTimeoutMS:3000}).finally(()=>{connecting=null});
  await connecting;
};
exports.insertOne = ({name,age,gender,salary,city}) =>
  new Person({name,age,gender,salary,city,example:false}).save();
exports.findAll = () => Person.find().sort({salary:1});
exports.insertMany = () => Person.insertMany([
  {name:'Sam',age:32,gender:'Female',salary:2800,city:'London',example:true},
  {name:'Lee',age:26,gender:'Male',salary:2400,city:'Leeds',example:true},
  {name:'Jo',age:41,gender:'Female',salary:3100,city:'London',example:true}
]);
exports.findFemalesOver30 = () => Person.find({gender:'Female',age:{$gte:30}});
exports.countDocuments = () => Person.countDocuments();
exports.updateManyPersons = () => Person.updateMany({example:true,gender:'Female'},{$set:{salary:5555}});
exports.deleteManyPersons = () => Person.deleteMany({example:true});
