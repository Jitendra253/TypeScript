// function complexLogic():Promise<string>{
//   return  new Promise((resolve,reject)=>{
//         setTimeout(() => {
//             resolve("Resulst is here")
//         }, 2000);
//     })
// }
// complexLogic().then((data:string)=>{
//     console.log(data)
//     test2();
// })

// function test2(){
//     console.log("Test2")
// }

// ==============================

type resultType = {
    name:string,
    id:number,
    emailId:string
}

function complexLogic():Promise<resultType>{
  return  new Promise((resolve,reject)=>{
        setTimeout(() => {
            resolve({
                name:"jitendra",
                id:10,
                emailId:"jm@gmail.com"
            })
        }, 2000);
    })
}
complexLogic().then((data:resultType)=>{
    console.log(data)
    test2();
})

function test2(){
    console.log("Test2")
}
