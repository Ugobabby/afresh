// AND, OR, NOT
//AND (&&): RETURNS TRUE WHEN BOTH CONDITIONS ARE TRUE
//OR: RETURNS TRUE WHEN AT LEAST ONE CONDITIONS IS TRUE
// NOT(!) REVERSES THE BOOLEAN

// //assuming X = 5 and Y = 9
var x = 5
var y = 9

console.log(x < 10 && x !==5);
console.log(y > 9 || x === 5);
console.log(!(x === y));

var c = 10;
var d = "a"
console.log(d === "b" || c >= 10);

var e = 3;
var f = 8;
console.log(!(e == "3"|| e === f) && !(y !=8 && e <= f))

//Truthy and Falsy Values: values that aren't actually true or false, are still inherently "truthy" or "falsey" when evaluated in a boolean context
console.log(!"hello")
console.log(!"")
console.log(!null)
console.log(!0)
console.log(!-1)
console.log(!NaN)

//falsy values:
//false
//0
//""
//undefined
//NaN
//Everything Else is Truthy

var str = ""
var msg = "haha!";
var isFunny = "false";
console.log(!((str || msg) && isFunny))

