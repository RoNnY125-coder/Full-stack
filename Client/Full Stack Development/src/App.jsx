import { useState , useEffect} from 'react'
import './App.css'

function App() {
  const [message, setmessage] = useState(0);

  useEffect(()=>{
    fetch("http://localhost:4000/api/message")
      .then((res)=>res.json())
      .then((data)=>setmessage(data.message))
      .catch((err)=>{
        console.error("Error Fetching Message",err);
      });
  },[]);

  return (
    <>
      <h1>Welcome to my server</h1>
      <h3>
        Data {message}
      </h3>
    </>
  )}


export default App
