function updatedSum(target:any,key:string,discripter:PropertyDescriptor){
    discripter.value = function  sum(x:number,y:number){
        return `the out put of ${x} and ${y} is ${x+y}`
    }
}
class CustomMaths1{
    
    @updatedSum
    sum(x:number,y:number){
        return x+y;
    }
}
var cm2 = new CustomMaths1();
console.log(cm2.sum(10,20))