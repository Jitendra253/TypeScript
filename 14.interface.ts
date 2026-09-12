interface info{
    name:string,
    age:number,
    college:string
}

interface teacherType extends info {
    subject:string
}

var studentObj :info = {
    name : "jitendra",
    age : 20,
    college:"bsst"
}

var teacherObj :teacherType = {
    name :"Sam",
    age: 40,
    college:"BPUT",
    subject:"Math"
}

var management:info = {
    name :"Sam",
    age: 40,
    college:"BPUT",

}