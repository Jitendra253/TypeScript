enum WhoType{
    student='student',
    teacher='teacher',
    management='management',
    labStap='labStap',
}

var who:WhoType = WhoType.student;
who = WhoType.teacher;

enum Fruit{
    a='Apple',
    b='banana',
    c='cherry'
}

var myFruit:Fruit = Fruit.a
    myFruit= Fruit.c
enum Rolls{
    admin,
    manager,
    qa,
    developer,
    user
}
var userRole:Rolls = Rolls.qa;
console.log(userRole)