console.log("Hello from the script!");
// if condition

/*let age =Number(prompt("Enter your age:"));
console.log(age);
console.log(typeof (age));
 if(age >= 16){
    console.log("You are eligible to vote.");
 } else {
    console.log("You are not eligible to vote.");
 }
 */

/*let number = Number(prompt("Enter a number:"));
if(number > 0 && number < 50)
{
   console.log("The number is between 0 and 50.");
}
else if(number == 50)
{
   console.log("The number is equal to 50.");
}
else if(number > 50)
{
   console.log("The number is greater than 50.");
}*/


/*for(let i = 0; i <= 3; i++)
{
   console.log("Hello World!");
}

const fruits = ["apple", "banana", "cherry"];
for(let i = 0; i < fruits.length; i++)
{
   console.log(fruits[i]);
}  */


// sum of prime numbers between 0 to 30
// let sum=0;
// for(let i=0; i<30; i++)
// {

//    // console.log(i);
//    for(let j=0; j<i; j++)
//    {
//       let count=0;
//       if( i%j == 0 )
//       {
//          count++;
//       }
//       if(count == 2)
//       {
//          console.log(i);//print prime numbers
//          sum= sum+i;
//          console.log("Sum of prime numbers is: %d",sum);
//       }
//    }
// }


// loop examples

// let sum=0;
// for(let i=0; i<10; i++)
// {
// sum=sum+i;
// }
// console.log("Sum of first ten natural numbers is: %d",sum);

// let j=0;
// let sum1=0;
// while (j<10)
// {
//    sum1=sum1+j;
//    j++;
// }
// console.log("Sum of first using while loop is: %d",sum1);

// let k=0;
// let sum2=0;
// do{
//    sum2=sum2+k;
//    k++;
// }while(k<10);
// console.log("Sum of first using do while loop is: %d",sum2);

// break case : breaks the loop from the current iteration
// for( let i=0; i<5; i++)
// {
//    if(i==3)
//    {
//       continue;
//    }
//    console.log(i);
// }

// continue case : skips the current iteration
// for( let i=0; i<5; i++)
// {
//    if(i==3)
//    {
//       continue;
//    }
//    console.log(i);
// }


// calculator using switch case
// let x=Number(prompt("Enter first number:"));
// let y=Number(prompt("Enter second number:"));
// let operation=prompt("Enter the operator(+, -, *, /):");
// switch(operation)
// {
//    case "+":
//       console.log("Sum of %d and %d is: %d", x, y, x + y);
//       break;
//    case "-":
//       console.log("Difference of %d and %d is: %d", x, y, x - y);
//       break;
//    case "*":
//       console.log("Product of %d and %d is: %d", x, y, x * y);
//       break;
//    case "/":
//       console.log("Quotient of %d and %d is: %f", x, y, x / y);
//       break;
//    default:
//       console.log("Invalid operation");
// }


// //functions with return type
// function add(a, b)
// {
//    return a + b;
// }
// console.log("With return type:%d",add(5, 6));

// //functions without return type
// function add1(x, y)
// {
//    console.log(x+y);
//    console.log("Hello");
// }
// add(15, 6);

// function expression
// let square = function(a,b)
// {
//    return a-b;
// }
// console.log(square(10,2));

// function hoisting: behavior in which function can be used before declaration
// add( )
// function add(a,b)
// {
//    return a+b;
// }
// console.log(add(10,2));

// variable hoisting: behavior in which variable can be used before declaration (not recommended)
console.log(a); // a ko value print hunxa tara ya vayena
var a = 39;


// let and const(temporal deadzone: doesn't support variable hoisting) 
let score = 100;
console.log(score);
