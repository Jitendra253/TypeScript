type ApiType = {
    userId:number,
    id:number,
    title:string,
    completed:boolean,
}
async function apiCallHandling():Promise<ApiType>{
    const result = await fetch('https://jsonplaceholder.typicode.com/todos/3')
    const data = await result.json();
    //console.log(data)
    return data;
}
// apiCallHandling();

apiCallHandling().then((data:ApiType)=>{
    console.log(data)
})