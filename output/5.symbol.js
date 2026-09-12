var sym = Symbol();
var sym2 = Symbol();
var sym3 = Symbol("abc");
var sym4 = Symbol("abc");
console.log(sym4 == sym3);
const dId = Symbol("id");
const obj = {
    [dId]: 100,
    name: "anil sidhu"
};
console.log(obj[dId]);
export {};
