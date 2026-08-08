function fruits():number{
    return 10;
}

function simple():boolean{
    return true
}

function comples():number|string{
    let data = 10;
    let name = "Anil sidhu"
    let type = "age";
    if(type == "age"){
        return data;
    }else{
        return name;
    }
}

function anyThing():any{
    return 10
}