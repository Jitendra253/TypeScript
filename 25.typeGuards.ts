let userData20:number | string |boolean = "jitendra";

userData20 = true;

// if(typeof userData20 == "boolean"){
//     console.log('This is a boolDatatype')
// }else if(typeof userData20 == "string"){
//     console.log("This is a string type")
// }else{
//     console.log("This is a number")
// }
// =================================================
function checkDataType(data:string|number){
    if(typeof data == 'number'){
        console.log("This is a number")
    }else{
         console.log("This is a string")
    }
    console.log(data)
}
checkDataType('jitendra')

class Product{
    
}
var p1 = new Product();
class Order{

}
var o1 = new Order();

function checkDetails(data:Order | Product){
    if(data instanceof Order){
        console.log("This is a order")
    }else{
        console.log("this is a product")
    }
}

checkDetails(o1)
// ==============================================
interface userData{
    name:string,
    city:string
}
interface userInfo{
    id:number,
    email:string
}
var userData22:userData | userInfo

userData22={
    name:"jitendramahali",
    city:'bbse'
}
var userData21:userData|userInfo={
    id:100,
    email:'jkm@gmail.com'
}

function checkUserInfo(data:userData | userInfo){
    if((data as userData).name !=undefined){
        console.log("thisis a user data")
    }else{
        console.log("this is a user info ")
    }
}

checkUserInfo(userData22)
checkUserInfo(userData21)