// var count = 1;
// while(count <= 20){
//     console.log("count is: " + count);
//     count+=2;
// }

// var str = "hello"
// //first character is at index 0
// var count = 0;

// while(count < str.length){
//     console.log(str[count]);
//     count++
// }

// //infinte loop
// // var x =  0
// // while(x < 10){
// //     console.log(x);
// // }

// var num = 1;
// while(num <= 10){
//     console.log(num);
//     num +=2;
// }
// var num = 1;
// while(num <= 20){
//     if(num % 4 === 0){
//         console.log(num);
//     }
//     num++;
// }

// var num = 100;
// while(num < 150){
//     console.log(num + 1);
//     num--;
// }


//WHILE LOOPS PROBLEM SET
//1. Print all numbers between -10 and 19
console.log("Print all numbers between -10 and 19")
var count = -10
while(count <= 19){
    console.log(count);
    count++
}

//2. Print all even numbers between 10 and 40
console.log("Print all even numbers between 10 and 40")
var count = 10;
while(count <= 40){
    if(count % 2 === 0){
        console.log(count)
    }
    count++
}

//3. Print all odd numbers between 300 and 333
console.log("Print all odd numbers between 300 and 333")
var num = 300;
while(num <= 333){
    if(num % 2 !== 0){
        console.log(num)
    }
    num++
}

//4. Print all numbers divisible by 5 AND 3 between 5 and 50
console.log("Print all numbers divisible by 5 AND 3 between 5 and 50")
var num = 5
while(num <= 50){
    if(num % 5 === 0 && num % 3 ===0 ){
        console.log(num)
    }
    num++
}


// var answer =prompt("are we there yet?")
// while(answer !== "yes" && answer !== "yeah"){
//     var answer =prompt("are we there yet?")
    
// }
// alert("!YAY, WE MADE IT!!!!")

//version 2
// var answer = prompt("are we there yet?");
// while(answer.indexOf("yes") === -1){
//     var answer = prompt("are we there yet?")  
// }
// alert("YAY, WE MADE IT!!!!")

