var studentData = "Jitendra";
studentData = 10;
function fruitsData() {
    var item = 1;
    if (item > 1) {
        return ["apple", "mango"];
    }
    else {
        return "Mango";
    }
}
console.log(fruitsData());
function studentInfo(data) {
    if (typeof data == "string") {
        return `student name is ${data}`;
    }
    if (typeof data == "number") {
        return `student age is ${data}`;
    }
    return;
}
studentInfo("Jitendra");
studentInfo(20);
export {};
