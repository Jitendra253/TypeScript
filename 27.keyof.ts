type personT = {
    name:string,
    age:number,
    isEmp:boolean,
}

let PersonData:personT ={
    name:"jitendra mahali",
    age:30,
    isEmp:true
}

type PersonX = keyof personT;

let PersonDataX:PersonX;
PersonDataX ="name" //here only name, age, isEmp will come not its value only its key will be can be given
PersonDataX = "age"

let UserX:keyof typeof PersonData = "name"