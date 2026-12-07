let current = "";
let previous = null;
let operator = null;
const display = document.querySelector("#display");
document.querySelectorAll("[data-number]").forEach((button)=>{
    button.addEventListener("click" , ()=>{
        current = current + button.dataset.number;
        display.textContent=current;
    })
})
document.querySelectorAll("[data-operator]").forEach((button) => {
  button.addEventListener("click", () => {
    if (current === "") return;
    previous = Number(current);                  
    operator = button.dataset.operator;            
    current = "";                            
  });
});
const calculate = (num1,num2,operator)=>{
    switch(operator){
        case "+":return num1+num2;
        case "-":return num1-num2;
        case "*":return num1*num2;
        case "/":return num2===0?"Error":num1/num2;
        default : return "Invalid input";
    }
};
const equals = document.querySelector("#equals");

equals.addEventListener("click", () => {
  if (previous === null || operator === null || current === "") return;

  const result = calculate(previous, Number(current), operator);
  display.textContent = result;

  current = "";
  previous = null;
  operator = null;
});
document.querySelector("#clear").addEventListener("click", () => {
  current = "";
  previous = null;
  operator = null;
  display.textContent = 0;
});