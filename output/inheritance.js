class Auth {
    login(name, password) {
        if (name && password) {
            return "Student Loggedin";
        }
        else {
            return "Not Loggedin";
        }
    }
}
class Student extends Auth {
    result(marks) {
        if (marks > 33) {
            return "Pass";
        }
        else {
            return "Fail";
        }
    }
}
class Teacher extends Auth {
    subject(subject) {
        return "He teachees " + subject;
    }
}
var s1 = new Student();
console.log(s1.result(44));
let t1 = new Teacher();
console.log(t1.login("jitendra", "445544"));
export {};
