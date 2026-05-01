
import './App.css'
import Printlabel from './Interface'
import Greet from './Greet'
function App() {
  const myobj = {size:10 ,label : "size of an object"}
   const name ="Aditi Kesharwani"
  return (
    <>

    <div>
     <Printlabel label={myobj.label}/>

    </div>
     
   <div>
    <Greet name={name} />
   </div>
   
    </>
  )
}

export default App
