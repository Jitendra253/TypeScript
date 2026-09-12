// var var_name : data_type = value
var num1:number = 12;
var num2:number = 30;

var total:number = num1 + num2;
console.log(total)

// ->How to use binary and dexadecimal numbers
var oct: number = 0o10001;
var binary: number = 0b0001;
var hexa: number = 0x0001;
console.log(oct+10)

//datatype conversion
var item:number = 100;
var item2 = "50";
// var item2Converted = Number(item2);
var item2Converted =+ item2;

console.log(item+item2Converted)

//type Inference;Ts automatically guess the datatype;
var data = 40;
var data1 = "nameof";
var data3 = true;