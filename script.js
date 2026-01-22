//first Calcuator in HTML, JS,CSS. I'll add keypress functionality later on.


const display = document.querySelector(".display");
const smallDisplay = document.querySelector(".main");
const btns = document.querySelectorAll(".num");
const equalBtn = document.getElementById("equal");
const operators = document.querySelectorAll(".operator");
const clear = document.getElementById("clear");
const del = document.getElementById("delete");

let firstNumber = "";
let secondNumber = "";
let currentOperator = null;

btns.forEach(btn => {
  btn.addEventListener("click", ()=>{
    if(!currentOperator){
      firstNumber += btn.innerText;
      updateDisplay(`${firstNumber}`)
    }

    else{
      secondNumber += btn.innerText;
      updateDisplay(`${secondNumber}`);
      // display.scrollLeft = display.scrollWidth;
    }
  })
});

//operator logic
operators.forEach(op => {
  op.addEventListener("click", ()=>{
    if(!firstNumber) return; //handles entering operator first
    currentOperator = op.innerText;

    smallDisplay.innerText = `${firstNumber}${currentOperator}`
    // display.scrollLeft = display.scrollWidth;
  })
});

//handle equals button

equalBtn.addEventListener("click", ()=>{
  if(!firstNumber || !secondNumber || !currentOperator) return; //handles equals button working..

  const num1= Number(firstNumber);
  const num2= Number(secondNumber);
  let result;

  switch (currentOperator) {
    case '+':
      result = num1 + num2;
      break;
    case '-':
      result = num1 - num2; //for positive cases first
      break;
    case '/':
      result = num2 === 0 ? "Error" : num1 / num2;
      break;
    case '*':
      result = num1 * num2;
      break;
    case '%':
      result = num1 % num2;
      break;
  }
  // result = Math.round(result);
  updateDisplay(result);
  smallDisplay.innerText = `${firstNumber}${currentOperator}${secondNumber}${"="}`
  // display.scrollLeft = display.scrollWidth;

  //reset state but allow chaining
  firstNumber = result.toString();
  secondNumber = "";
  currentOperator = null;
});

//Clear
clear.addEventListener("click", ()=>{
  firstNumber = "";
  secondNumber = "";
  currentOperator = null;
  display.innerText = "";
  smallDisplay.innerText = ""
  display.scrollLeft = display.scrollWidth;
});

/* Delete last character */
del.addEventListener("click", ()=>{
  if (secondNumber){
    secondNumber = secondNumber.slice(0,-1);
  }else if(currentOperator){
    currentOperator = null;
  }else{
    firstNumber = firstNumber.slice(0,-1);
    // smallDisplay = "";
  }

  updateDisplay(`${firstNumber}${currentOperator ?? ""}${secondNumber}`);
  smallDisplay.innerText = ""
  
  })

function updateDisplay(value) {
  display.innerText = value;
  display.scrollLeft = display.scrollWidth;
}
/*
If there’s a second number, remove its last digit.

If there’s no second number but there is an operator, clear the operator.

Otherwise, remove the last digit from the first number.

Then update the display to show the current numbers and operator.

Finally, scroll the display so the latest part is visible.
*/ 