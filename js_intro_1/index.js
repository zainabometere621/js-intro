

/**arrays */
var people_who_have_signed_up =
[
    "Zainab","Ometere","Ozemeyi","Zee"

];

console.log(people_who_have_signed_up[1]);

var even_numbers =[2,4,6,8,10];
console.log(even_numbers);

// mathematical operators
var name = "zainab";
    
var full_name = "zainab"+" "+"ometere";
console.log(full_name);

var sum = 1+1;
console.log(sum);
var division = 9/3;
console.log(division);
var multiply = 20*3;
console.log(multiply);
subtract = 50-35;
console.log(subtract);

var result = sum + division + multiply + subtract;
console.log(result);

var result_2 = name + sum;
console.log(result_2);

// comparison operators

//  the person will be given a gift if te pay more than 40
//  the person wont earn anything if they pat lesss


var amount_paid = "$30";

if(amount_paid > "$40"){
    console.log("Gift $5 bonus");
}else if(amount_paid < "$40"){    
    console.log("sorry you do not have any bonus");
}

var amount_paid = "$35";

if(amount_paid > "$40"){
    console.log("Gift $5 bonus");
}else if(amount_paid < "$40" && amount_paid > "$30" && amount_paid >"$20"){    
    console.log("Gift $3 bonus");
}

var amount_paid = "$40";

if(amount_paid >= "$40"){
    console.log("Gift $5 bonus");
}else if(amount_paid < "$40" && amount_paid >= "$30"){    
    console.log("Gift $3 bonus");
}
else{
    console.log("sorry, no bonus")
}

var savings = 100;
if(savings <= 100){
    console.log("you saved little");
}

var first_user = "Ometere";
var first_user_id = 2
if(first_user=="Ometere" && first_user_id==2){
    console.log("welcome Ometere");
}

var first_user = "zee";

if("first_user!=Ometere"){
    console.log("welcome another user");
}

var first_letter = "b";
var second_letter = "a";
if(first_letter > second_letter){
    console.log("Greater");
} 

var first_letter = "b";
var second_letter = "a";
if(first_letter > second_letter){
    console.log("Greater");
} 
var first_letter = "a";
var second_letter = "ometere";
if(first_letter > second_letter){
    console.log("Greater");
}else
console.log("smaller")

// loops

console.log(1);
console.log(2);
console.log(3);
console.log(4);
console.log(5);

for(var i=0; i<=10; i+2){
    console.log(i);
}


