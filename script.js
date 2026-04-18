let display = document.getElementById("display");

function append(value) {
  display.value += value;
}

function clearDisplay() {
  display.value = "";
}

function deleteLast() {
  display.value = display.value.slice(0, -1);
}

function factorial(n) {
  n = Number(n);
  if (n < 0) return "Error";
  if (n === 0 || n === 1) return 1;

  let result = 1;
  for (let i = 2; i <= n; i++) {
    result *= i;
  }
  return result;
}
function calculate() {
  try {
    let exp = display.value;

    exp = exp.replace(/√\(/g, "Math.sqrt(");
    exp = exp.replace(/log\(/g, "Math.log10(");
    exp = exp.replace(/\^/g, "**");

    exp = exp.replace(/(\d+)!/g, "factorial($1)");

    let result = eval(exp);

    if (isNaN(result) || result === undefined) {
      display.value = "Error";
    } else {
      display.value = result;
    }

  } catch {
    display.value = "Error";
  }
}