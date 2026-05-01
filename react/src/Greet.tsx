// function add (x: number , y:number){
//     return x+y
// }

// const result : number =add(5,3)
interface Value{
    name:string
}
 function Greet({name}: Value){
return(
    <>
    <p>{name}</p>
    </>
)
}

export default  Greet