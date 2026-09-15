// let CollegeData3:Partial<CollegeType> ={
//     name:"IIT",
//     location:"Delhi",
//     students:500,
// }
function getCollegeData(data) {
    return data;
}
getCollegeData({ name: "Iitbompay", location: "bombay" });
//required, to make optional as required here branch is optioanal in interface
function getCollegeData2(data) {
    return data;
}
getCollegeData2({ name: "Iitbompay", location: "bombay", students: 30, branch: 3 });
//ReadOnly;
var CollegeData4 = {
    name: "IIT Delhi",
    location: "Delhi",
    students: 400,
    branch: 5
};
// CollegeData4.name = "IIt gurgaon"  we can't use that 
var CollegeData5 = {
    name: "IIT Delhi",
    location: "Delhi",
};
var CollegeData7 = {
    name: "IIt delhio",
    location: "delhi",
    // students:30
};
var ApiCall = 'success';
ApiCall = 'error';
// ApiCall = 'pending' //it will not work
var ApiCall2 = 'error';
var randomData = 'hello';
var siteRoleOption = 'Admin';
var RoleName = {
    Admin: 'Anil',
    user: 'sidhu',
    guest: 'peter'
};
export {};
