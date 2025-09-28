// let word = prompt("Enter the any word:");
// let size=0;
// for(let char of word)
// {
//     console.log("char", char);
//     size++;
// }
// console.log("size = ", size);
// let num = Number(prompt("Enter a number:"));
// let isPrime = true;

// // 0 এবং 1 prime নয়
// if (num <= 1) {
//     isPrime = false;
// } else {
//     // 2 থেকে sqrt(num) পর্যন্ত check
//     for (let i = 2; i <= Math.sqrt(num); i++) {
//         if (num % i === 0) {
//             isPrime = false; // divisible → prime নয়
//             break;           // loop থামানো
//         }
//     }
// }

// // Output
// if (isPrime) {
//     console.log(num + " is Prime");
// } else {
//     console.log(num + " is Not Prime");
// }




// {
//     if(i%2===0){

//         console.log("prime", i);
//     }
//     else {
//         console.log("not prime", i);
//     }
    
// }

// let gameNum=7;
// let userNum = prompt("Guess the game Number : " );

// while(userNum != gameNum){
//     userNum = prompt("You entered the wrong number . guess again : ");

// }
// console.log("congratulations, you enter the right nNumber")

// let obj = {
//     item : "pen",
//     price : 10,

// };

// let Output = `The cost of ${obj.item} is ${obj.price} taka`;
// console.log(Output);

// let name=prompt("enter the name : ");
// let length = name.length;
// let output = `@${name}${length}`
// console.log(output);

// let fruits = [85,97,44,37,76,60];
// let sum=0;

// for(let i =0; i<fruits.length; i++){
//     // let sum=sum+i;
//     //let avg=sum/fruits.length;
    
//     sum += fruits[i];
    
   
// }
// let avg = sum / fruits.length;
// console.log(sum);
// console.log(avg);


// for (let idx=0; idx<fruits.length; idx++){
//     console.log(fruits[idx]);
// }

// let items = [250,645,300,900,50];


// for(let i =0; i<items.length; i++){
//     let discount = items[i] * (10/100);
//     let price = items[i] - discount;
//     // console.log(discount);
//     console.log("value before offer", items[i]);
//     console.log("value after offer", price);
//     console.log("value after offer",);
// }


// let items = [250, 645, 300, 900, 50];
// let pricesAfterOffer = [];   // new empty array to store discounted prices

// for (let i = 0; i < items.length; i++) {
//     let discount = items[i] * (10 / 100); // 10% of the price
//     let price = items[i] - discount;      // final price after discount

//     // store in array
//     pricesAfterOffer.push(price);

//     // just for checking/logging
//     console.log("Value before offer:", items[i]);
//     console.log("Value after offer:", price);
//     console.log("----------------------");
// }

// console.log("All prices after offer:", pricesAfterOffer);

// let items = [250,645,300,900,50];


// for(let i =0; i<items.length; i++){
//     let offer =items[i] / 10;
//     items[i] -= offer;
// }
//  console.log("value after offer", items);


// function myFunction(){
// console.log("i am learn js");
// console.log("i Love myself");
// }

// myFunction();

function myFunction(msg){
    console.log(msg);
    
    }
    
    myFunction("I love js");
    
