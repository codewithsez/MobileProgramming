function toggleContainer1() {
  const text = document.getElementById("toggleText1");
  const button = event.target;

}

function showSum() {
  let seezee = 4;
  let subedi = 7;
  const sum = seezee + subedi;
  const result = document.getElementById("sumResult");
  result.textContent = `The sum of ${seezee} + ${subedi} is ${sum}.`; }

function showSubtraction() {
  let seezee = 4;
  let subedi = 7;
  const subtraction = seezee - subedi;
  const result = document.getElementById("subResult");
  result.textContent = `The subtraction of ${seezee} - ${subedi} is ${subtraction}.`;
}

function showMultiplication() {
  let seezee = 4;
  let subedi = 7;
  const multiplication = seezee * subedi;
  const result = document.getElementById("mulResult");
  result.textContent = `The multiplication of ${seezee} × ${subedi} is ${multiplication}.`;
}

function showDivision() {
  let seezee = 4;
  let subedi = 7;
  const division = seezee / subedi;
  const result = document.getElementById("divResult");
  result.textContent = `The division of ${seezee} ÷ ${subedi} is ${division}.`;
}