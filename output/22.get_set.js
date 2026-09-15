class EmpInfo {
    _name = "jitendra";
    _email = "jkm@test.com";
    get name() {
        return "MR. " + this._name;
    }
    set email(val) {
        this._email = "emp_" + val;
    }
}
var emp1 = new EmpInfo();
emp1.email = "peter@test.com";
console.log(emp1.name);
console.log(emp1._email);
export {};
