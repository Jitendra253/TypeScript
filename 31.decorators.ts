function classLogger(constructor:Function){
    console.log(constructor.name)
}

function getKeyDatails(target:any,key:any){
    console.log(key)
}

@classLogger
class CustomMaths{
    @getKeyDatails
    value1:number;
    value2:number;
    constructor(x:number,y:number){
        this.value1 = x;
        this.value2 = y;
    }
}

var cm1=new CustomMaths(10,20);
