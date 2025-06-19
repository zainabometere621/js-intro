var first_num = 1;
var second_num = 2;
var sum = first_num+second_num;
console.log(sum); 

// scooping of variables
// global scope
var total = 5;
function doubleTheNumber(num){
    total=num+num;
    return total;
}
console.log("Total from outside function: "+total);
console.log("result of the function: "+ doubleTheNumber(10));
console.log("Total from outside function: "+total);


// var result = doubleTheNumber(10);
// console.log(result);