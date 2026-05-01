
interface Labeledvalue {
label:string
}

 function Printlabel({label}: Labeledvalue){
return (
    <>
    <div>
    {label}
    </div>
    
    </>
)
}


 export default Printlabel