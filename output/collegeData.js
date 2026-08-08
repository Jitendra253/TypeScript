class CollegeData {
    name;
    constructor(cName) {
        this.name = cName;
    }
    displayTeahcersName() {
        console.log("anil", "shyan", "Peter");
    }
    getStudentsList() {
        return ["anil", "shyan", "Peter"];
    }
}
var clg1 = new CollegeData("IIT Delhi");
console.log(clg1.getStudentsList());
export {};
