// type userData7Type= {
//     [key:string]:number |string
// }
// var userData7:userData7Type = {
//     mobile :9999,
//     id:10,
//     marks:90,
//     age:19,
// }

//to add some mandatory keys and then flexible 
type userData7Type= {
    name:string,
    id:number,
    mobile:number,
  readonly  [key:string]:number |string  //by adding this readonly we can not add more and more once object created
}
var userData7:userData7Type = {
    name:"Jitendra",
    mobile :9999,
    id:10,
    marks:90,
    age:19,
}