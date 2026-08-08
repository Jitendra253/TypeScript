var WhoType;
(function (WhoType) {
    WhoType["student"] = "student";
    WhoType["teacher"] = "teacher";
    WhoType["management"] = "management";
    WhoType["labStap"] = "labStap";
})(WhoType || (WhoType = {}));
var who = WhoType.student;
who = WhoType.teacher;
var Fruit;
(function (Fruit) {
    Fruit["a"] = "Apple";
    Fruit["b"] = "banana";
    Fruit["c"] = "cherry";
})(Fruit || (Fruit = {}));
var myFruit = Fruit.a;
myFruit = Fruit.c;
var Rolls;
(function (Rolls) {
    Rolls[Rolls["admin"] = 0] = "admin";
    Rolls[Rolls["manager"] = 1] = "manager";
    Rolls[Rolls["qa"] = 2] = "qa";
    Rolls[Rolls["developer"] = 3] = "developer";
    Rolls[Rolls["user"] = 4] = "user";
})(Rolls || (Rolls = {}));
var userRole = Rolls.qa;
console.log(userRole);
export {};
