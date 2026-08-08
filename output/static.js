class Company {
    static name = "Google";
    static getName() {
        return "Delhi";
    }
}
var c1 = new Company();
// console.log(c1.name) // cannot acces static as object  it gives error 
console.log(Company.name); // only can acces as clss g
console.log(Company.getName());
export {};
