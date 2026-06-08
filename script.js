

      //  ========  Temperature check  ===========
       

let temp = 32;

if (temp > 30) {
  console.log("Hot");
} else {
  console.log("Normal");
}


          // ================  Login system ==========


let username = "admin";
let password = "1234";

if (username === "admin" && password === "1234") {
  console.log("Login Success");
} else {
  console.log("Wrong credentials");
}


         //  ================  Grade system =============

let marks = 85;

if (marks >= 90) {
  console.log("A");
} else if (marks >= 75) {
  console.log("B");
} else if (marks >= 50) {
  console.log("C");
} else {
  console.log("Fail");
}


                     //  =============  Discount system  ============ 



let amount = 1200;

if (amount > 1000) {
  console.log("10% discount");
} else {
  console.log("No discount");
}



           //   =============  Divisible by 3 and 5 =============




let num = 15;

if (num % 3 === 0 && num % 5 === 0) {
  console.log("Divisible by both");
} else {
  console.log("Not divisible");
}



      //  =========  Password strength ============


let password = "abc12345";

if (password.length >= 8) {
  console.log("Strong password");
} else {
  console.log("Weak password");
}

                     //  ===========  loop quetion  ============

                   //  =======  Even numbers (1–20) =================

for (let i = 1; i <= 20; i++) {
  if (i % 2 === 0) {
    console.log(i);
  }
}


         //  ===========  Sum of 1 to 10 ================

let sum = 0;

for (let i = 1; i <= 10; i++) {
  sum = sum + i;
}

console.log("Sum =", sum);

           

       //  ==========  Table print (5 ka table)   =============


let num = 5;

for (let i = 1; i <= 10; i++) {
  console.log(num * i);
}




                 //  ======================== array =====================




let arr = [1, 2, 3];

arr.push(4);

console.log(arr);


     //  =========================================


let arr = [10, 20, 30];

arr.pop();

console.log(arr);



   //  ==========================




   let arr = [2, 3];

arr.push(4);     // [2,3,4]
arr.unshift(1);  // [1,2,3,4]
arr.pop();       // [1,2,3]
arr.shift();     // [2,3]

console.log(arr);



// =============================================

let arr = [1, 2, 3, 4];

arr.pop();
arr.pop();

console.log(arr);



// =================================================

let arr = [];

arr.push(1);
arr.push(2);
arr.push(3);
arr.push(4);
arr.push(5);

console.log(arr);


