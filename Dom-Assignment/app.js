// Q1
document.querySelector("#message").innerHTML = "Welcome!";
// Q2
function showName (){
    let nameValue = document.querySelector("#nameInput").value;

    document.querySelector("#result").innerHTML = nameValue ;
}
// Q3

const container = document.querySelector("#container")
function changeColor(color){
console.log(color);
  container.style.backgroundColor = color
}
// Q4
const mainTitle = document.querySelector("#mainTitle")
function Changecolor(color){
    mainTitle.style.color = color
}
// Q5
function showNumber(){
    let numberValue = document.querySelector("#num1").value
    document.querySelector("#output").innerHTML = numberValue;
}
// Q6
const button = document.querySelector(".sumbit-btn")

function log (){
    console.log("Button Clicked")
}
// Q7
function addNumbers (){
    const Firstvalue = Number( document.querySelector("#first").value);
    const Secondvalue = Number( document.querySelector("#second").value);

    const total = Firstvalue + Secondvalue;
    
    document.querySelector("#sum").innerHTML= total;

}
// Q8
function updateText(){
    const para = document.querySelector(".description");
    para.innerHTML = "Updated Sucessfully"
}
// Q9
const box = document.querySelector("#box")
function greenColor(color){
    box.style.backgroundColor = color
    box.style.width = "200px";

}
// Q10
const email = document.querySelector("#email")
function emailLog(){
    console.log(document.querySelector("#email").value)
}
//Q11
const para = document.querySelector("#para")
function changeSize(){
    para.style.fontSize = "24px";
}
// Q12
function Showgreeting(){
    const name = document.querySelector("#fullName").value
    const greeting = document.querySelector("#greeting").innerHTML = "Hello " + name
}
// Q13
function changeImage (){
    const profilePic = document.querySelector("#profilePic")
    profilePic.src = "https://images.unsplash.com/photo-1760615302825-900295f63a2c?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=387"
}
// Q14
 const highlights = document.querySelectorAll(".highlight");

  function colorOrange(color) {
    highlights.forEach(function(element) {
      element.style.color = color;
    });
  }
// Q15
function Checkagreement(){
    const checkbox = document.querySelector("#agree")
    const result = document.querySelector("#result")
    
    if(checkbox.checked){
        result.innerHTML = "Agreed";
    }else{
        result.innerHTML = "Not Agreed";
    }
}
// Q16
  function showSelected() {
    const value = document.querySelector("#options").value;
    document.querySelector("#selectedValue").innerHTML = value;
  }
  
// Q17
  function showDateTime() {
    const now = new Date();
    document.querySelector("#dateTime").innerHTML = now;
  }

//   Q18
 function hidePara() {
    document.querySelector("#togglePara").style.display = "none";
  }

//   Q19
  function checkAge() {
    const age = Number(document.querySelector("#age").value);
    const result = document.querySelector("#result");

    if (age >= 18) {
      result.innerHTML = "Eligible";
    } else {
      result.innerHTML = "Not Eligible";
    }
  }

//   Q20
  function clearBox() {
    document.querySelector("#searchBox").value = "";
  }