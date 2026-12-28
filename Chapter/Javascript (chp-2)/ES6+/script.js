// Destructuring
// Data type object

//Object Destructure 




//Array Destructure
const colors = ["Red","Green","Blue"];
// Extract first two colors
const [first, second] = colors;
console.log(second);


//spraed and rest operators(...)
//spread-> expands, rest->collects
const fruits = ["Apple","Banana"];
const veggies = ["Carrot","Potato"];
//combine two easily
const food = [...fruits, ...veggies];
console.log(food);

//the function doesn't know how many numbers are coming
function sumAll(...numbers)
{
    //numbers is now an array: [10, 20, 30]
    return numbers.reduce((total,num)=> total+num);
}
console.log(sumAll(10, 20,30));

// const exp = [2100, 4500, 5000];
// const sav = [500, 100, 2000];
// const 

// setTimeout(() => {
//   console.log("this is the first message");
// }, 5000);
// setTimeout(() => {
//   console.log("this is the second message");
// }, 3000);
// setTimeout(() => {
//   console.log("this is the third message");
// }, 1000);



let count = 100

function countDown(){

console.log(count)
count--;
if (count<0){
    clearInterval(timeId); // Stops the loop when done
        console.log("Finished!");
}
}
let timeId = setInterval(countDown,1000)

