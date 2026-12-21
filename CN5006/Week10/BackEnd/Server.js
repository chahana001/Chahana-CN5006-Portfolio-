import express from 'express'
import Books from './booksSchema.js'
import connectDB from './MongodbConnect.js'
import {fileURLToPath} from 'node:url'
const app = express()
const dist = fileURLToPath(new URL('../dist/', import.meta.url))
app.use(express.static(dist))
app.get(['/DisplayBooksF1','/edit/:id','/Delete/:id'], (req,res)=>res.sendFile(dist+'index.html'))
const api = express.Router()

app.use(express.json())
app.use('/api',api)
function fields({booktitle, PubYear, author, Topic, formate}){
  return {booktitle, PubYear, author, Topic, formate}
}
function sendBook(res,book){
  if (!book) return res.status(404).json({error:'Book not found'})
  res.json(book)
}
api.get('/allbooks', async (req,res)=>res.json(await Books.find()))
api.get('/getbook/:id', async (req,res)=>sendBook(res,await Books.findById(req.params.id)))
api.post('/addbooks',async(req,res)=>res.status(201).json(await Books.create(fields(req.body))))
api.post('/updatebook/:id',async(req,res)=>{
  const book=await Books.findByIdAndUpdate(req.params.id,{$set:fields(req.body)},{new:true,runValidators:true})
  sendBook(res,book)
})
api.post('/deleteBook/:id',async(req,res)=>sendBook(res,await Books.findByIdAndDelete(req.params.id)))
app.use((error,req,res,next)=>res.status(400).json({error:'Check the book data and ID.'}))
try {
  await connectDB()
  const address='http://127.0.0.1:5210'
  app.listen(5210,'127.0.0.1',async()=>{
    console.log('Chahana | Library ready at '+address)
    if(process.platform==='win32'){
      const {spawn}=await import('node:child_process')
      spawn('explorer.exe',[address],{stdio:'ignore'}).on('error',()=>console.log('Open '+address))
    }
  }).on('error',err=>{ console.error(err.message); process.exit(1) })
} catch {
  console.error('Start local MongoDB on port 27017 and reopen Start-Library.cmd.')
  process.exitCode=1
}
