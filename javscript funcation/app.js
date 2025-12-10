// Q1
function addTwoNumbers(a , b){
    return a + b
}
console.log(addTwoNumbers(10 , 40));
// Q2
function subtractTwoNumbers(a , b){
    return a - b
}
console.log(subtractTwoNumbers(10 , 8));
// Q3
function multiplying(a , b) {
    return a * b
}
console.log(multiplying(5 , 9));
// Q4
function divideNumbers(a , b) {
    return a / b
}
console.log(divideNumbers(20 , 5));
// Q5
function getRemainder(a , b) {
    return a % b
}
console.log(getRemainder(15 , 4));
// Q6
function isPositive(num) {
    if(num > 0){
        return "Positive"
    }else{
        return "Not Positive"
    }
}
console.log(isPositive(10));
console.log(isPositive(-9));
console.log(isPositive(0));
// Q7
function isNegative(num) {
    if(num < 0){
        return "Negative"
    }else{
        return "Not Negative"
    }
}
console.log(isNegative(-6));
console.log(isNegative(2));
// Q8
function checkEven(num) {
    if(num % 2 === 0){
        return "Even"
    }else{
        return "Odd"
    }
}
console.log(checkEven(4));
console.log(checkEven(3));
// Q9
function isEqual(a , b){
    if(a === b){
        return "Equal"
    }else{
        return "Not Equal"
    }
}
console.log(isEqual(3 , 4));
console.log(isEqual(2 , 2));
// Q10
function compareNumbers(a , b) {
    if(a > b){
        return "Greater"
    }else{
        return "Smaller"
    }
}
console.log(compareNumbers(10 , 20));
console.log(compareNumbers(30 , 20));
// Q11
function getFullName(firstName , lastName) {
    return firstName + "" + lastName
}
console.log("Ahmed" , "Khan");
// Q12
function getGrade(score) {
  if (score >= 40) {
    return "Pass";
  } else {
    return "Fail";
  }
}
console.log(getGrade(75)); 
console.log(getGrade(35)); 


// Q13
function isTeenager(age) {
  if (age >= 13 && age <= 19) {
    return "Teenager";
  } else {
    return "Not a Teenager";
  }
}
console.log(isTeenager(15)); 
console.log(isTeenager(22)); 


// Q14
function greetUser(name) {
  return "Hello, " + name + "!";
}
console.log(greetUser("Ahmed")); 


// Q15
function isEligibleToVote(age) {
  if (age >= 18) {
    return "Eligible";
  } else {
    return "Not Eligible";
  }
}
console.log(isEligibleToVote(20)); 
console.log(isEligibleToVote(16)); 


// Q16
function findAbsoluteValue(num) {
  if (num < 0) {
    return -num;
  } else {
    return num;
  }
}
console.log(findAbsoluteValue(-6)); 
console.log(findAbsoluteValue(9));  


// Q17
function checkTemperature(temp) {
  if (temp > 30) {
    return "Hot";
  } else if (temp < 10) {
    return "Cold";
  } else {
    return "Normal";
  }
}
console.log(checkTemperature(35)); 
console.log(checkTemperature(5)); 
console.log(checkTemperature(25)); 


// Q18
function getTriangleType(a, b, c) {
  if (a === b && b === c) {
    return "Equilateral";
  } else if (a === b || b === c || a === c) {
    return "Isosceles";
  } else {
    return "Scalene";
  }
}
console.log(getTriangleType(5, 5, 5)); 
console.log(getTriangleType(5, 5, 7)); 
console.log(getTriangleType(3, 4, 5)); 


// Q19
function calculateDiscountedPrice(price, discountPercent) {
  return price - (price * discountPercent / 100);
}
console.log(calculateDiscountedPrice(1000, 20)); 
console.log(calculateDiscountedPrice(500, 10));  


// Q20
function isPasswordValid(password) {
  if (password.length >= 8) {
    return "Valid Password";
  } else {
    return "Too Short";
  }
}
console.log(isPasswordValid("Abc12345")); 
console.log(isPasswordValid("abc12")); 