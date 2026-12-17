// 1. Variables: name, age, city
let name = "Hassaan";
let age = 22;
let city = "Karachi";
console.log("Name:", name);
console.log("Age:", age);
console.log("City:", city);
document.getElementById('profile-output').innerHTML =
  "Name: <strong>" + name + "</strong><br>Age: <strong>" + age + "</strong><br>City: <strong>" + city + "</strong>";

function showArithmetic(a, b, output) {
  const quotient = b === 0 ? "Cannot divide by zero" : (a / b);
  const remainder = b === 0 ? "Cannot divide by zero" : (a % b);
  const lines = [
    a + " + " + b + " = " + (a + b),
    a + " - " + b + " = " + (a - b),
    a + " * " + b + " = " + (a * b),
    a + " / " + b + " = " + quotient,
    a + " % " + b + " = " + remainder
  ];
  lines.forEach(line => console.log(line));
  output.classList.remove('error');
  output.innerHTML = lines.join("<br>");
}

// 2. Arithmetic from input fields
document.getElementById('calc-btn').addEventListener('click', () => {
  const a = Number(document.getElementById('num1').value);
  const b = Number(document.getElementById('num2').value);
  const output = document.getElementById('arith-output');
  if (document.getElementById('num1').value === "" || document.getElementById('num2').value === "" || isNaN(a) || isNaN(b)) {
    output.classList.add('error');
    output.textContent = "Please enter both numbers.";
    return;
  }
  showArithmetic(a, b, output);
});

// 2b. Arithmetic using prompt()
document.getElementById('prompt-btn').addEventListener('click', () => {
  const output = document.getElementById('arith-output');
  const first = prompt("Enter the first number:");
  if (first === null) return;
  const second = prompt("Enter the second number:");
  if (second === null) return;
  const a = Number(first);
  const b = Number(second);
  if (first.trim() === "" || second.trim() === "" || isNaN(a) || isNaN(b)) {
    output.classList.add('error');
    output.textContent = "Please enter valid numbers in both prompts.";
    return;
  }
  showArithmetic(a, b, output);
});

// 3. Area of a rectangle
document.getElementById('area-btn').addEventListener('click', () => {
  const length = Number(document.getElementById('length').value);
  const width = Number(document.getElementById('width').value);
  const output = document.getElementById('area-output');
  if (isNaN(length) || isNaN(width) || length < 0 || width < 0) {
    output.classList.add('error');
    output.textContent = "Please enter valid positive length and width.";
    return;
  }
  const area = length * width;
  console.log("Area of rectangle:", area);
  output.classList.remove('error');
  output.innerHTML = "Area = " + length + " &times; " + width + " = <strong>" + area + "</strong> square units.";
});

// 4. Celsius to Fahrenheit
document.getElementById('temp-btn').addEventListener('click', () => {
  const celsius = Number(document.getElementById('celsius').value);
  const output = document.getElementById('temp-output');
  if (document.getElementById('celsius').value === "" || isNaN(celsius)) {
    output.classList.add('error');
    output.textContent = "Please enter a temperature.";
    return;
  }
  const fahrenheit = (celsius * 9 / 5) + 32;
  console.log(celsius + "C =", fahrenheit + "F");
  output.classList.remove('error');
  output.innerHTML = celsius + "&deg;C = <strong>" + fahrenheit.toFixed(1) + "&deg;F</strong>.";
});

// 5. Marks in 5 subjects: total and percentage
document.getElementById('marks-btn').addEventListener('click', () => {
  const output = document.getElementById('marks-output');
  const marks = [1,2,3,4,5].map(i => Number(document.getElementById('sub' + i).value));
  if (marks.some(m => isNaN(m) || m < 0 || m > 100)) {
    output.classList.add('error');
    output.textContent = "Each subject mark must be between 0 and 100.";
    return;
  }
  const total = marks.reduce((sum, m) => sum + m, 0);
  const percentage = (total / 500) * 100;
  console.log("Total marks:", total, "Percentage:", percentage.toFixed(2) + "%");
  output.classList.remove('error');
  output.innerHTML = "Total marks: <strong>" + total + " / 500</strong><br>Percentage: <strong>" + percentage.toFixed(2) + "%</strong>";
});
