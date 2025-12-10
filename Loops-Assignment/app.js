// Q1
// let fruits = ["apple" , "Jerry " , "Banana"]
// for (let i = 0; i < fruits.length; i++) {
//  console.log(fruits[i]);
// }


// Q2
// let colors = ["red " , "Green " , "Blue"]
// let outputPara = document.querySelector("#output")
// let colorText = " ";
// for (let i = 0; i < colors.length; i++) {
//     console.log(colorText += colors[i]);
    
// }


// Q3
// for (let i = 1; i <= 10; i++) {
//   console.log(i);
// }


// Q4
// let i = 5;
// while (i >= 1) {
//   console.log(i);
//   i--;
// }

// Q5
// let names = ["Ali", "Sara", "Ahmed"];
// document.querySelector("#names").textContent = names.join(", ");

// Q6
// document.querySelector("#status").textContent = "Loading...";

// Q7
// let numbers = [5, 10, 15];
// let total = 0;
// for (let num of numbers) total += num;
// document.querySelector("#sum").textContent = total;

// Q8
// let cities = ["Karachi", "Lahore", "Quetta"];
// document.querySelector("#cities").textContent = cities.join(", ");

// Q9
// for (let j = 1; j <= 20; j++) {
//   if (j % 2 === 0) console.log(j);
// }

// Q10
// let arr = [45, 22, 89, 100];
// let max = arr[0];
// for (let num of arr) if (num > max) max = num;
// document.querySelector("#max").textContent = max;

// Q11
// document.querySelector("#result").textContent = "Task Complete";

// Q12
// let temps = [30, 35, 32, 40];
// let sumTemp = 0;
// for (let t of temps) sumTemp += t;
// document.querySelector("#averageTemp").textContent = sumTemp / temps.length;

// Q13
// let totalSum = 0;
// for (let n = 1; n <= 100; n++) totalSum += n;
// document.querySelector("#totalSum").textContent = totalSum;

// Q14
// let animals = ["dog", "cat", "bird"];
// document.querySelector("#animals").textContent = animals.join(", ");

// Q15
// document.querySelector("#title").textContent = "Welcome to JavaScript!";

// Q16
// for (let n = 1; n <= 50; n++) if (n % 5 === 0) console.log(n);

// Q17
// let scores = [80, 60, 90, 70];
// let countHigh = 0;
// for (let s of scores) if (s > 75) countHigh++;
// document.querySelector("#highScores").textContent = countHigh;

// Q18
// document.querySelector("#message").textContent = "Updated successfully";

// Q19
// let subjects = ["Math", "Science", "English"];
// document.querySelector("#subjectsList").textContent = subjects.join(", ");

// Q20
// let countdown = [];
// for (let n = 10; n >= 1; n--) countdown.push(n);
// document.querySelector("#countdown").textContent = countdown.join(", ");

// Q21
// let nums = [5, 10, 15, 20];
// let sumNums = 0;
// for (let n of nums) sumNums += n;
// console.log(sumNums);

// Q22
// let arr1 = [45, 67, 12, 89, 34];
// let largest = arr1[0];
// for (let n of arr1) if (n > largest) largest = n;
// console.log(largest);

// Q23
// let arr2 = [3, 8, 6, 1, 9, 2];
// let evenCount = 0;
// for (let n of arr2) if (n % 2 === 0) evenCount++;
// console.log(evenCount);

// Q24
// let arr3 = [20, 30, 40, 50];
// let sumArr = 0;
// for (let n of arr3) sumArr += n;
// console.log(sumArr / arr3.length);

// Q25
// let arr4 = [2, 4, 6, 8, 10];
// let newArr = [];
// for (let n of arr4) newArr.push(n * 3);
// console.log(newArr);

// Q26
// let arr5 = [1, 3, 5, 7, 9];
// let count = 0;
// for (let n of arr5) if (n > 4) count++;
// console.log(count);

// Q27
// let arr6 = [10, 15, 20, 25, 30];
// let sumDiv5 = 0;
// for (let n of arr6) if (n % 5 === 0) sumDiv5 += n;
// console.log(sumDiv5);

// Q28
// let arr7 = [10, 20, 30, 40, 25];
// let exists = false;
// for (let n of arr7) if (n === 25) exists = true;
// console.log(exists);

// Q29
// let a1 = [1, 2, 3], a2 = [4, 5, 6];
// let a3 = [];
// for (let i = 0; i < a1.length; i++) a3.push(a1[i] + a2[i]);
// console.log(a3);

// Q30
// let a4 = [10, 99, 23, 87, 56];
// let max1 = a4[0], max2 = -Infinity;
// for (let n of a4) {
//   if (n > max1) {
//     max2 = max1;
//     max1 = n;
//   } else if (n > max2 && n < max1) max2 = n;
// }
// console.log(max2);


// Q31
// let a5 = [1, 2, 3, 4, 5];
// let reversed = [];
// for (let i = a5.length - 1; i >= 0; i--) reversed.push(a5[i]);
// console.log(reversed);


// Q31 (prime numbers 1-50)
function isPrime(num) {
  if (num < 2) return false;
  for (let i = 2; i <= Math.sqrt(num); i++)
    if (num % i === 0) return false;
  return true;
}
for (let n = 1; n <= 50; n++) if (isPrime(n)) console.log(n);