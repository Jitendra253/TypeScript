interface CollegeType{
    name:string,
    location:string,
    students:number,
    branch?:number,
}

// let CollegeData3:Partial<CollegeType> ={
//     name:"IIT",
//     location:"Delhi",
//     students:500,
// }

function getCollegeData(data:Partial<CollegeType>){
    return data;
}

getCollegeData({name:"Iitbompay",location:"bombay"})

//required, to make optional as required here branch is optioanal in interface
function getCollegeData2(data:Required<CollegeType>){
    return data;
}
getCollegeData2({name:"Iitbompay",location:"bombay",students:30,branch:3})


//ReadOnly;

var CollegeData4:Readonly<CollegeType> = {
    name:"IIT Delhi",
    location:"Delhi",
    students:400,
    branch:5
}
// CollegeData4.name = "IIt gurgaon"  we can't use that 


var CollegeData5:Pick<CollegeType,'name'| 'location'> = {
    name:"IIT Delhi",
    location:"Delhi",
}

var CollegeData7:Omit<CollegeType,'branch' | "students"> = {
    name:"IIt delhio",
    location:"delhi",
    // students:30
}

type ApiStatus = "loading" | 'error' |'pending'| 'success';

var ApiCall:Exclude<ApiStatus,'pending'> = 'success';
    ApiCall= 'error';
    // ApiCall = 'pending' //it will not work

var ApiCall2:Extract<ApiStatus,'error' | 'success'> = 'error'
    // ApiCall2 = 'loading' // it will not work


type RandomType = string | number | undefined | null |string[];

var randomData:NonNullable<RandomType> = 'hello';
    // randomData= null; // it will not work


//Record

type Siteroll = 'Admin' | 'user' | 'guest';
var siteRoleOption:Siteroll = 'Admin';
var RoleName:Record<Siteroll,string>={
    Admin:'Anil',
    user:'sidhu',
    guest:'peter'
}
