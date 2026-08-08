function lopFunction() {
    while (true) {
        console.log("loop");
    }
}
// function simple():never{
//     console.log("Simple")
// }  this function gives error because it reached the end positon never can only apply where we can't reach end point
function simple() {
    throw new Error("Out put data will be error");
}
export {};
