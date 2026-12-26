// function doSomething(){
//     console.log("Hello World")
// }

// doSomething()

// function square(num){
//     return(num * num)
// }
// square(10);

// //The return Keyword: we use the return keyword to output a value from a function

// //this function capitalizes the first char in a strings

// function capitalize(str){
//     return str.charAt(0). toUpperCase() + str.slice(1)
// }
// var city = "paris";   //"paris"
// var capital = capitalize(city); //"Paris"
// capitalize(city)



// function capitalize(str){
//     if(typeof str === "number"){
//         return "that's not a string!"
//     }
//     return str.charAt(0). toUpperCase() + str.slice(1)
// }
// var city = "paris";   //"paris"
// var capital = capitalize(city); //"Paris"

// var num = 37
// var capital = capitalize(num);

// //function declaration vs function expression

// //function declaration
// function capitalize(str){
//     return str.charAt(0).toUpperCase() + str.slice(1)
// }

// //function expression
// var capitalize = function(str) {
//     return str.charAt(0). toUpperCase() + str.slice(1);
// }

function test(x,y){
    return y - x
}
test(10, 40);

function test(x){
    return x*2;
    console.log(x);
    return x/2
}
test(40)


function isEven(x) {
    if (x % 2 === 0) {
        return true
    } else {
        return false
    }
}
isEven(4);
isEven(21);
isEven(68);
isEven(333);

// var number = Number(prompt("Enter a number"));

// console.log(isEven(number));



//write a function()which takes a single numeric argument and returns the factoriaal of that number


function factorial(num){
    var result = 1;
    for(var i = 1; i <= num; i++){
        result = result * i
    }
    return result;
}
var number = Number(prompt("Enter a number"));

console.log(factorial(number));


