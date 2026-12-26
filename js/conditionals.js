//Making Decisons with code
// var age = prompt("What is your age")
// if (age < 18){
//     console.log("Sorry, you are not old enough to enter the venue");
//     alert("Sorry, you are not old enough to enter the venue");
// }
// else if(age < 21){
//     console.log("You can enter, but cannot drink");
//     alert("You can enter, but cannot drink");
// }
// else{
//     console.log("come on in. You can drink.");
//     alert("come on in. You can drink.");
// }

var age = Number(prompt("What is your age"))
if (age < 0){
    console.log("Your age cannot be negative");
    alert("Your age cannot be negative");
}
else if(age === 21){
    console.log("Happy 21st birthday");
    alert("Happy 21st birthday");
}
else if(age % 2 !== 0){
    console.log("Your age is odd");
    alert("Your age is odd");
}
else if(Math.sqrt(age) % 1 === 0){
    console.log("Age is a perfect square");
    alert("Age is a perfect square");
}
else{
    console.log("Age is neither a odd nor a perfect square.");
    alert("Age is neither a odd nor a perfect square.");
}