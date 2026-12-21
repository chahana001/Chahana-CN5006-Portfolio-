import React from 'react'
import {BrowserRouter, Routes, Route, Link} from 'react-router-dom'
import BookForm from './components/AddBook'
import Update from './components/BookUpdate'
import Delete from './components/Delete_Book'
import List from './components/DsplyBk_fncCompt'

export default function App(){
  return <BrowserRouter>
    <header><h1>Online Library</h1><span>Chahana · CN5006</span>
      <nav><Link to="/">Add book</Link><Link to="/DisplayBooksF1">Book list</Link></nav>
    </header>
    <main><Routes>
      <Route path="/" element={<BookForm/>}/>
      <Route path="/DisplayBooksF1" element={<List/>}/>
      <Route path="/edit/:id" element={<Update/>}/>
      <Route path="/Delete/:id" element={<Delete/>}/>
    </Routes></main>
  </BrowserRouter>
}
