type DataType = {
    name:string,
    email:string
}
interface a{
    name:string
}
interface b{
    email:string
}
interface b extends a{
    email:string
}
var empData1:DataType = {
    name:"Jitendra",
    email:"jkm@gmail.com"
}

var studentData1:DataType = {
    name:"sam",
    email:"Sam@gmail.com"
}

//union can be use with type not with interface, 
type x ={name:string}
type y = {age:number}
type z = x | y
var std:z={
    name:"JKM",
    age:32
}

//extends can be used with interface not with type