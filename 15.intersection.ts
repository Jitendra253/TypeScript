// type personTA ={name:string}
// type personTB ={age:number}
// type personTC = personTA & personTB


//same thing using interface
interface personTA{name:string}
interface personTB{age:number}
type personTC = personTA & personTB


var personDataA:personTA= {
    name:"Jitendra mahali"
}
var personDataB:personTB = {
    age:30
}
var personDataC:personTC={
    name:"Jitendra mahali",
    age:30,
}