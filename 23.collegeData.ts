interface CollegeDatatype{
    name:string;
    displayTeahcersName():void;
    getStudentsList():string[];
}
class CollegeData implements CollegeDatatype{
    name:string;
    constructor(cName:string){
        this.name = cName;
    }
    displayTeahcersName(): void {
        console.log("anil","shyan","Peter")
    }
    getStudentsList(): string[] {
        return ["anil","shyan","Peter"]
    }
}

var clg1= new CollegeData("IIT Delhi");
console.log(clg1.getStudentsList())
