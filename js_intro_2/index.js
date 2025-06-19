// loops
// console.log(1);
// console.log(2);
// console.log(3);
// console.log(4);
// console.log(5);

for(var i=0; i<=10; i++){
    // console.log(i);
}

var x=0
while(x<=10){
    // console.log(x);
    x=x+1 ;
}
                //  [0,1,2,3,4,5,6,7,8,9,10]
// let numbers = [1,2,3,4,5,6,7,8,9,10];
// for(let y=0;y<numbers.length;y++){
    
    // console.log(numbers[y]*2);
    
// }
// log into the loop and bring out all the even numbers
// combining loopsa and conditional statemets
// let numberss = [1,2,3,4,5,6,7,8,9,10];
// for(let y=0;y<numberss.length;y++){
    // if(numberss[y]%2==0){
        // console.log(numberss[y]+" is even");
        // continue;
    // } 
//    else{
    // console.log(numberss[y]+" is odd");
    // continue;
//    }
    
// }

let numbers = [1,2,3,4,5,6,7,8,9,10];
for(let y=0;y<numbers.length;y++){
    console.log("iteration numbers:" +y);
    if(numbers[y]==7){
        console.log( "7 found");
        break;
    }
}
let n =0;
do{
    console.log(numbers[n]);
    n++;
}while(n<10);

let pets = ["Dogs", "Cats", "Monkeys", "Parrots", "Birds"]; 

for(let pet of pets){
    console.log("I love "+pet);
}


// FUNCTIONS

// var first_number = 2;
// var second_number = 3;
// var sum = first_number+second_number;
// console.log(sum);

//

// first_number = 4;
// second_number = 6;
// sum = first_number+second_number;
// console.log(sum);

// first_number = 10;
// second_number = 4 ;
// sum = first_number+second_number;
// console.log(sum);  

function addTwoNumbers(firstnumber, secondnumber){
    var sum = firstnumber + secondnumber;
    console.log(sum);
} 

var first_num = 6;
var second_num = 7;


addTwoNumbers(2,3);
addTwoNumbers(6,7);

function sayHello(person){
    console.log("Hello "+person);
}
sayHello("Ometere");
sayHello("Zee");
sayHello("Zainny"); 


// confirm("is this you?");

// if(confirm("is this you?")){
//     console.log("yes its me");
// }else{
//     console.log("no its not me"); 

// }

// prompt("hello")
// 
  

var value = parseInt("123");
    console.log(value);
