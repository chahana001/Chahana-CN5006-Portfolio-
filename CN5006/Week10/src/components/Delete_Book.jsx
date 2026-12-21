import React from 'react'
import {Link,useParams,useNavigate} from 'react-router-dom'
import axios from 'axios'
export default function DeleteBook(){
  const {id}=useParams()
  const navigate=useNavigate()
  async function remove(){
    try {
      await axios.post('/api/deleteBook/'+id)
      navigate('/DisplayBooksF1')
    } catch {alert('Could not delete this book. Refresh the list.')}
  }
  return <><h3>Delete this book?</h3><p>Record {id}</p>
    <button className="btn btn-danger me-3" onClick={remove}>Confirm deletion</button>
    <Link to="/DisplayBooksF1">Cancel</Link></>
}
