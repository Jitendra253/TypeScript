class EmpInfo{
    _name:string="jitendra";
    _email:string="jkm@test.com"

    get name():string{
        return "MR. "+ this._name
    }

    set email(val:string){
        this._email = "emp_" + val;
    }
}

var emp1 = new EmpInfo();

emp1.email="peter@test.com";

console.log(emp1.name);
console.log(emp1._email)