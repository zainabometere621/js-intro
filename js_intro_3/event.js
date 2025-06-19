// windows object

 var car = {
    Owner:{
        firstname:"Ometere",
        number:2345
    },
    color: "Red",
    brand: "Toyota",
    car_number: "GX-B37-T3",
    say_hello: function(){
        console.log("Hello from car");
    }
 };
// console.log(car.Owner.firstname);
//  console.log(car["brand"]);

// console.log(car.color);
// console.log(car.brand);
// console.log(car.say_hello());

var cars = [
   
    {color:"Red",brand:"Toyota"},
    {color:"Blue",brand:"Range Rover"},
    {color:"Black",brand:"GLK"}
];

for(let car of cars){

    console.log(car.color);
} 

// window object

console.log(window.location.href);

// event handlers

// window.onclick = function (){
//     alert("Hey, you clicked around");
// }

function sayHello(){
    console.log("Hello from the outside");
}

window.addEventListener("click",sayHello); 

