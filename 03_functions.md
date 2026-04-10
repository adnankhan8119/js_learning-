# 🟡 JAVASCRIPT COURSE – PART 3
## 🔁 FUNCTIONS (Reusable Logic Power)

> 🎯 **Goal:** Transform From  writing repetitive code to building reusable systems
> 👨‍💻 **Prerequisite:** Variables + Logic mastered

---

## Table of Contents

1. [Why Functions Exist](#1-why-functions-exist-very-important)
2. [Real-Life Analogy](#2-real-life-analogy)
3. [Basic Function Syntax](#3-basic-function-syntax)
4. [Functions with Parameters](#4-functions-with-parameters-important)
5. [Return Keyword](#5-return-keyword-very-important)
6. [Real Examples](#6-real-examples-important)
7. [Function Types in Modern JS](#7-function-types-in-modern-js)
8. [Scope in Functions](#8-scope-in-functions-understanding-boundaries)
9. [Common Mistakes](#9-common-mistakes-️-avoid-these)
10. [Practice Tasks](#10-️-practice-tasks-very-important)
11. [Challenge Problems](#11-🔥-challenge-problems-for-the-eager-student)
12. [Deep Understanding Check](#12-️-deep-understanding-check)
13. [Quick Reference Card](#13-📊-quick-reference-card)
14. [When to Move Next](#14-✅-when-to-move-next)

---

## 1. Why Functions Exist (VERY IMPORTANT)

### The Problem: Repetitive Code

Right now your friend can write code like this:

```javascript
let a = 10;
let b = 20;
console.log(a + b);

let c = 15;
let d = 25;
console.log(c + d);

let e = 100;
let f = 200;
console.log(e + f);

// 😭 So much repetition! Same logic again and again!































Here's the **COMPLETE Part 3** in proper MDX format - everything about FUNCTIONS from zero to hero:

```mdx
# 🟡 JAVASCRIPT COURSE – PART 3
## 🔁 FUNCTIONS (Reusable Logic Power)

> 🎯 **Goal:** Transform  writing repetitive code to building reusable systems
> 👨‍💻 **Prerequisite:** Variables + Logic mastered

---

## Table of Contents

1. [Why Functions Exist](#1-why-functions-exist-very-important)
2. [Real-Life Analogy](#2-real-life-analogy)
3. [Basic Function Syntax](#3-basic-function-syntax)
4. [Functions with Parameters](#4-functions-with-parameters-important)
5. [Return Keyword](#5-return-keyword-very-important)
6. [Real Examples](#6-real-examples-important)
7. [Function Types in Modern JS](#7-function-types-in-modern-js)
8. [Scope in Functions](#8-scope-in-functions-understanding-boundaries)
9. [Common Mistakes](#9-common-mistakes-️-avoid-these)
10. [Practice Tasks](#10-️-practice-tasks-very-important)
11. [Challenge Problems](#11-🔥-challenge-problems-for-the-eager-student)
12. [Deep Understanding Check](#12-️-deep-understanding-check)
13. [Quick Reference Card](#13-📊-quick-reference-card)
14. [When to Move Next](#14-✅-when-to-move-next)

---

## 1. Why Functions Exist (VERY IMPORTANT)

### The Problem: Repetitive Code

Right now your friend can write code like this:

```javascript
let a = 10;
let b = 20;
console.log(a + b);

let c = 15;
let d = 25;
console.log(c + d);

let e = 100;
let f = 200;
console.log(e + f);

// 😭 So much repetition! Same logic again and again!
```

**What if we need to do this 100 times?**
- ❌ Copy-paste = BAD (maintenance nightmare)
- ❌ Change one thing = change everywhere
- ✅ Solution = **FUNCTION**

### The Solution: DRY Principle

> **DRY = Don't Repeat Yourself**

```javascript
// ONE function to rule them all!
function add(x, y) {
  return x + y;
}

// Use it everywhere
console.log(add(10, 20));   // 30
console.log(add(15, 25));   // 40
console.log(add(100, 200)); // 300
console.log(add(5, 7));     // 12
console.log(add(1000, 1));  // 1001

// 😊 Clean! Reusable! Maintainable!
```

### 💡 Definition

> **A function is a reusable block of code that performs a specific task**

Think of functions as:
- 📦 **Containers** for code
- 🔄 **Reusable** logic
- 🏭 **Factories** that produce outputs
- 🧩 **Building blocks** of programs

---

## 2. Real-Life Analogy

### The Coffee Machine ☕

```
You → Press Button → Coffee Machine → Makes Coffee → You get Coffee

Same process every time
Different inputs? Different coffee types
Always get coffee as output
```

**Mapping to Functions:**
- Coffee Machine = **Function**
- Button press = **Call the function**
- Coffee type selected = **Parameter**
- Coffee produced = **Return value**

### More Real-Life Examples:

| Real World | Programming |
|------------|-------------|
| ATM Machine | Function |
| Enter PIN + Amount | Parameters |
| Cash comes out | Return value |
| Microwave | Function |
| Time + Power level | Parameters |
| Heated food | Return value |
| Calculator | Function |
| Numbers + Operation | Parameters |
| Result | Return value |

---

## 3. Basic Function Syntax

### Structure Breakdown

```javascript
function add() {
  console.log(2 + 3);
}
```

**Parts of a function:**
- `function` → Keyword (tells JS "I'm making a function")
- `add` → Function name (what you call it)
- `()` → Parameters go here (empty for now)
- `{}` → Code block (what the function does)
- `console.log(2 + 3)` → Function body

### Using (Calling) the Function

```javascript
// Define the function
function sayHello() {
  console.log("Hello World!");
}

// Call the function
sayHello();  // Output: Hello World!
sayHello();  // Output: Hello World!
sayHello();  // Output: Hello World!

// Can call as many times as you want!
```

### Function Flow Visualization

```
Define Function:
┌─────────────────────────┐
│ function greet() {      │
│   console.log("Hi");    │
│ }                       │
└─────────────────────────┘

Call Function:
┌─────────────────────────┐
│ greet()                 │
└─────────────────────────┘
         ↓
┌─────────────────────────┐
│ Code inside runs        │
│ "Hi" is printed         │
└─────────────────────────┘
```

### Your First Functions

```javascript
// Function that just prints
function welcomeMessage() {
  console.log("Welcome to JavaScript!");
  console.log("You're learning functions!");
  console.log("This is exciting!");
}

welcomeMessage();

// Function that calculates
function calculateTax() {
  let price = 100;
  let tax = price * 0.18;
  console.log("Tax is: ₹" + tax);
}

calculateTax();

// 👉 Problem: These functions are not flexible
// They always do the same thing with same values
```

---

## 4. Functions with Parameters (IMPORTANT)

### Why Parameters?

**Without parameters (static):**
```javascript
function add() {
  console.log(5 + 3);  // Always 8
}

add(); // 8
add(); // 8
add(); // 8
// Boring! Can't add different numbers!
```

**With parameters (dynamic):**
```javascript
function add(a, b) {
  console.log(a + b);
}

add(5, 3);   // 8
add(10, 20); // 30
add(100, 1); // 101
add(7, 4);   // 11
// Flexible! Can add ANY numbers!
```

### Understanding Parameters vs Arguments

```javascript
function multiply(x, y) {  // x, y are PARAMETERS
  return x * y;
}

multiply(4, 5);  // 4, 5 are ARGUMENTS
multiply(10, 3); // 10, 3 are ARGUMENTS
```

**Key Difference:**
- **Parameters** = Placeholders (defined when creating function)
- **Arguments** = Actual values (passed when calling function)

### Multiple Parameters Examples

```javascript
// Two parameters
function subtract(a, b) {
  console.log(a - b);
}
subtract(10, 3); // 7
subtract(100, 25); // 75

// Three parameters
function introduce(name, age, city) {
  console.log(`Hi, I'm ${name}, ${age} years old from ${city}`);
}
introduce("Rahul", 25, "Mumbai");
introduce("Priya", 22, "Delhi");

// Four parameters
function orderProduct(product, quantity, price, discount) {
  let total = quantity * price;
  let finalPrice = total - (total * discount / 100);
  console.log(`Order: ${quantity} x ${product}`);
  console.log(`Final Price: ₹${finalPrice}`);
}
orderProduct("Laptop", 1, 50000, 10);
```

### Default Parameters (Modern JS)

```javascript
// With default values
function greet(name = "Guest") {
  console.log("Hello, " + name);
}

greet("Rahul");  // Hello, Rahul
greet();         // Hello, Guest (uses default)

// Multiple defaults
function calculatePrice(price, tax = 18, discount = 0) {
  let withTax = price + (price * tax / 100);
  let final = withTax - (withTax * discount / 100);
  return final;
}

console.log(calculatePrice(100));        // 118 (18% tax)
console.log(calculatePrice(100, 5));     // 105 (5% tax)
console.log(calculatePrice(100, 18, 10)); // 106.2 (18% tax + 10% discount)
```

---

## 5. Return Keyword (VERY IMPORTANT)

### Why Return Matters

**Without return (WRONG way):**
```javascript
function add(a, b) {
  let result = a + b;
  // Nothing returned!
}

let answer = add(5, 3);
console.log(answer); // UNDEFINED! 😭
// Can't use the result anywhere!
```

**With return (CORRECT way):**
```javascript
function add(a, b) {
  return a + b;
}

let answer = add(5, 3);
console.log(answer); // 8 ✅
// Can store, use, or manipulate the result!
```

### Return vs Console.log (VERY IMPORTANT)

```javascript
// Function with console.log (prints but no return)
function greet1(name) {
  console.log("Hello " + name);
}

// Function with return (returns value but doesn't print)
function greet2(name) {
  return "Hello " + name;
}

// Difference:
let result1 = greet1("Rahul");  // Prints: Hello Rahul
console.log(result1);            // undefined (nothing returned)

let result2 = greet2("Rahul");  // Nothing prints
console.log(result2);            // Hello Rahul (value returned)

// Real power of return:
let message = greet2("Rahul");
let upperMessage = message.toUpperCase();
console.log(upperMessage); // HELLO RAHUL
// Can't do this with greet1!
```

### Using Returned Values

```javascript
// Functions that return values
function add(a, b) {
  return a + b;
}

function multiply(a, b) {
  return a * b;
}

// Chain function calls
let sum = add(5, 3);           // sum = 8
let product = multiply(sum, 2); // product = 16
console.log(product);

// Direct use in expressions
let total = add(10, 20) + multiply(3, 4); // 30 + 12 = 42
console.log(total);

// Use in conditions
let score = add(15, 20);
if (score > 30) {
  console.log("High score!");
}
```

### Return Stops Function Execution

```javascript
function checkAge(age) {
  if (age < 18) {
    return "Too young";  // Function stops here!
    console.log("This never runs"); // ❌ Unreachable code
  }
  return "Welcome";
  console.log("Also never runs"); // ❌ Unreachable
}

console.log(checkAge(15)); // "Too young"
console.log(checkAge(20)); // "Welcome"
```

### Multiple Return Statements

```javascript
function getGrade(score) {
  if (score >= 90) {
    return "A+";
  }
  if (score >= 80) {
    return "A";
  }
  if (score >= 70) {
    return "B";
  }
  if (score >= 60) {
    return "C";
  }
  return "F";
}

console.log(getGrade(95)); // A+
console.log(getGrade(75)); // B
console.log(getGrade(45)); // F
```

---

## 6. Real Examples (Important)

### 🛒 Example 1: E-commerce System

```javascript
// Calculate product total
function calculateTotal(price, quantity) {
  return price * quantity;
}

// Apply discount
function applyDiscount(total, discountPercent) {
  let discount = total * discountPercent / 100;
  return total - discount;
}

// Calculate tax
function addTax(amount, taxRate = 18) {
  let tax = amount * taxRate / 100;
  return amount + tax;
}

// Complete order system
function processOrder(product, price, quantity, discount = 0) {
  console.log(`\n📦 Processing order for ${product}`);
  
  let subtotal = calculateTotal(price, quantity);
  console.log(`Subtotal: ₹${subtotal}`);
  
  let afterDiscount = applyDiscount(subtotal, discount);
  console.log(`After ${discount}% discount: ₹${afterDiscount}`);
  
  let finalAmount = addTax(afterDiscount);
  console.log(`Final amount (with tax): ₹${finalAmount}`);
  
  return finalAmount;
}

// Use the system
let order1 = processOrder("iPhone", 70000, 1, 10);
let order2 = processOrder("Laptop", 50000, 2, 5);
```

### 🔐 Example 2: Authentication System

```javascript
// Validate email format
function isValidEmail(email) {
  if (email.includes("@") && email.includes(".")) {
    return true;
  }
  return false;
}

// Validate password strength
function isStrongPassword(password) {
  if (password.length < 8) {
    return false;
  }
  if (!password.match(/[0-9]/)) {
    return false;
  }
  if (!password.match(/[A-Z]/)) {
    return false;
  }
  return true;
}

// Login function
function login(username, password) {
  // Simulated database
  const validUsers = {
    "rahul@email.com": "Pass123",
    "priya@email.com": "Secure456"
  };
  
  if (!isValidEmail(username)) {
    return "❌ Invalid email format";
  }
  
  if (!isStrongPassword(password)) {
    return "❌ Password too weak";
  }
  
  if (validUsers[username] === password) {
    return "✅ Login successful! Welcome " + username;
  }
  
  return "❌ Invalid credentials";
}

// Test the system
console.log(login("rahul@email.com", "Pass123"));
console.log(login("invalid", "pass"));
console.log(login("priya@email.com", "Weak"));
```

### 🎮 Example 3: Game System

```javascript
// Calculate damage
function calculateDamage(baseDamage, strength, critical = false) {
  let damage = baseDamage * (strength / 10);
  if (critical) {
    damage = damage * 2;
  }
  return Math.floor(damage);
}

// Check if player levels up
function checkLevelUp(exp, currentLevel) {
  let expNeeded = currentLevel * 100;
  if (exp >= expNeeded) {
    let newLevel = currentLevel + Math.floor(exp / expNeeded);
    return { leveledUp: true, newLevel: newLevel };
  }
  return { leveledUp: false, newLevel: currentLevel };
}

// Heal player
function healPlayer(currentHealth, maxHealth, healAmount) {
  let newHealth = currentHealth + healAmount;
  if (newHealth > maxHealth) {
    newHealth = maxHealth;
  }
  return newHealth;
}

// Battle system
function battle(player, enemy) {
  console.log(`⚔️ ${player.name} vs ${enemy.name}`);
  
  let damage = calculateDamage(player.attack, player.strength, player.critical);
  enemy.health -= damage;
  console.log(`${player.name} deals ${damage} damage!`);
  
  if (enemy.health <= 0) {
    return { winner: player.name, exp: 100 };
  }
  
  return { winner: null, exp: 50 };
}

// Use game functions
let player = { name: "Hero", attack: 50, strength: 15, critical: true };
let enemy = { name: "Goblin", attack: 30, strength: 8, health: 100 };

let result = battle(player, enemy);
console.log(result);
```

### 🏦 Example 4: Banking System

```javascript
// Check balance
let accountBalance = 5000;

function checkBalance() {
  return `💰 Current balance: ₹${accountBalance}`;
}

// Deposit money
function deposit(amount) {
  if (amount <= 0) {
    return "❌ Invalid amount";
  }
  accountBalance += amount;
  return `✅ Deposited ₹${amount}. New balance: ₹${accountBalance}`;
}

// Withdraw money
function withdraw(amount) {
  if (amount <= 0) {
    return "❌ Invalid amount";
  }
  if (amount > accountBalance) {
    return `❌ Insufficient balance. Available: ₹${accountBalance}`;
  }
  accountBalance -= amount;
  return `✅ Withdrew ₹${amount}. Remaining: ₹${accountBalance}`;
}

// Transfer money
function transfer(amount, recipient) {
  if (amount > accountBalance) {
    return "❌ Insufficient funds";
  }
  accountBalance -= amount;
  return `✅ Transferred ₹${amount} to ${recipient}. Balance: ₹${accountBalance}`;
}

// Use banking system
console.log(checkBalance());
console.log(deposit(2000));
console.log(withdraw(1000));
console.log(transfer(500, "Rahul"));
```

---

## 7. Function Types in Modern JS

### ✅ Type 1: Function Declaration (Normal Function)

```javascript
// Hoisted - can be called before definition
sayHello(); // Works!

function sayHello() {
  console.log("Hello!");
}

// Syntax
function functionName(parameters) {
  // code
  return value;
}
```

### ✅ Type 2: Function Expression

```javascript
// Not hoisted - must be defined before use
// sayHi(); // Error! Cannot access before initialization

const sayHi = function() {
  console.log("Hi!");
};

sayHi(); // Works after definition

// Syntax
const variableName = function(parameters) {
  // code
  return value;
};
```

### ✅ Type 3: Arrow Function (VERY IMPORTANT for React)

```javascript
// Basic arrow function
const greet = () => {
  console.log("Hello!");
};

// With one parameter (can omit parentheses)
const double = x => {
  return x * 2;
};

// With multiple parameters
const add = (a, b) => {
  return a + b;
};

// Implicit return (no {} needed)
const multiply = (a, b) => a * b;

// Return object (wrap in parentheses)
const createUser = name => ({ username: name });

// Examples:
console.log(double(5));      // 10
console.log(add(10, 20));    // 30
console.log(multiply(4, 5)); // 20
```

### Arrow Function Comparison

```javascript
// Normal function
function normalAdd(a, b) {
  return a + b;
}

// Arrow function (long version)
const arrowAdd1 = (a, b) => {
  return a + b;
};

// Arrow function (short version - implicit return)
const arrowAdd2 = (a, b) => a + b;

// All do the same thing!
console.log(normalAdd(5, 3));   // 8
console.log(arrowAdd1(5, 3));   // 8
console.log(arrowAdd2(5, 3));   // 8
```

### When to Use Each Type

```javascript
// Use arrow functions for:
// 1. Short, simple functions
const square = x => x * x;

// 2. Callbacks
[1, 2, 3].map(x => x * 2);

// 3. React components
const Button = () => <button>Click</button>;

// Use normal functions for:
// 1. Methods that need 'this' binding
const obj = {
  name: "Rahul",
  greet: function() {
    console.log(this.name); // Works
  }
};

// 2. Constructor functions
function Person(name) {
  this.name = name;
}

// 3. When you need hoisting
```

---

## 8. Scope in Functions (Understanding Boundaries)

### Local vs Global Scope

```javascript
// Global variable (accessible everywhere)
let globalVar = "I'm global";

function testScope() {
  // Local variable (only inside function)
  let localVar = "I'm local";
  
  console.log(globalVar); // ✅ Works
  console.log(localVar);  // ✅ Works
}

testScope();
console.log(globalVar);   // ✅ Works
console.log(localVar);    // ❌ Error! Not accessible outside
```

### Function Parameters are Local

```javascript
function calculate(x, y) {
  // x and y exist only here
  let result = x + y;
  return result;
}

calculate(5, 3);
// console.log(x); // ❌ Error! x not defined outside
```

### Shadowing (When local hides global)

```javascript
let message = "Global message";

function showMessage() {
  let message = "Local message"; // Shadows global
  console.log(message); // "Local message"
}

showMessage();
console.log(message); // "Global message" (unchanged)
```

---

## 9. Common Mistakes (⚠️ AVOID THESE)

### ❌ Mistake 1: Forgetting `return`

```javascript
// WRONG
function add(a, b) {
  a + b;  // Calculated but not returned
}

let result = add(5, 3);
console.log(result); // UNDEFINED! 😭

// CORRECT
function add(a, b) {
  return a + b;
}

let result = add(5, 3);
console.log(result); // 8 ✅
```

### ❌ Mistake 2: Not capturing return value

```javascript
// WRONG
function double(x) {
  return x * 2;
}

double(5);  // Returns 10 but nothing uses it
// Value is lost!

// CORRECT
let result = double(5);
console.log(result); // 10
```

### ❌ Mistake 3: Confusing parameters and arguments

```javascript
// WRONG
function multiply(num1, num2) {  // num1, num2 are parameters
  return num1 * num2;
}

multiply();  // No arguments - parameters are undefined
multiply(5); // Missing second argument

// CORRECT
multiply(5, 3);  // 5 and 3 are arguments
```

### ❌ Mistake 4: Forgetting to call the function

```javascript
function sayHello() {
  console.log("Hello!");
}

sayHello;  // ❌ Missing parentheses - nothing happens!
sayHello(); // ✅ Correct - function runs
```

### ❌ Mistake 5: Code after return

```javascript
// WRONG
function checkNumber(num) {
  return "Done";
  console.log("This never runs!"); // ❌ Unreachable code
}

// CORRECT
function checkNumber(num) {
  console.log("This runs first");
  return "Done";
  // No code after return
}
```

### ❌ Mistake 6: Modifying parameters directly (objects)

```javascript
// WRONG - modifies original
function updateUser(user) {
  user.name = "Changed"; // Modifies original!
  return user;
}

let original = { name: "Rahul" };
let updated = updateUser(original);
console.log(original.name); // "Changed" 😭

// CORRECT - create copy
function updateUser(user) {
  return { ...user, name: "Changed" }; // Returns new object
}
```

---

## 10. 🎮 Practice Tasks (VERY IMPORTANT)

> **Instructions:** Type each task, test it, then modify values

### Task 1: Even or Odd Function

```javascript
// Write a function that checks if a number is even or odd
function checkEvenOdd(num) {
  if (num % 2 === 0) {
    return "Even";
  } else {
    return "Odd";
  }
}

// Test your function
console.log(checkEvenOdd(4));  // Even
console.log(checkEvenOdd(7));  // Odd
console.log(checkEvenOdd(0));  // Even
console.log(checkEvenOdd(-3)); // Odd

// 👉 Challenge: Return object { number: num, type: "Even" }
```

### Task 2: Greeting User Function

```javascript
// Write a function that greets a user by name
function greetUser(name) {
  return "Hello " + name + "! Welcome to JavaScript!";
}

// Test different names
console.log(greetUser("Rahul"));
console.log(greetUser("Priya"));
console.log(greetUser("Amit"));

// 👉 Challenge: Add time-based greeting (Good morning/afternoon/evening)
```

### Task 3: Discount Calculator

```javascript
// Write a function that applies discount based on price
function getDiscount(price) {
  if (price > 1000) {
    return price * 0.8;  // 20% off
  } else if (price > 500) {
    return price * 0.9;  // 10% off
  } else {
    return price;        // No discount
  }
}

// Test
console.log(getDiscount(1200)); // 960 (20% off)
console.log(getDiscount(700));  // 630 (10% off)
console.log(getDiscount(300));  // 300 (no discount)

// 👉 Challenge: Return discount percentage as well
```

### Task 4: Temperature Converter

```javascript
// Write function to convert Celsius to Fahrenheit
function celsiusToFahrenheit(celsius) {
  return (celsius * 9/5) + 32;
}

// Write function to convert Fahrenheit to Celsius
function fahrenheitToCelsius(fahrenheit) {
  return (fahrenheit - 32) * 5/9;
}

// Test
console.log(celsiusToFahrenheit(0));   // 32
console.log(celsiusToFahrenheit(100)); // 212
console.log(fahrenheitToCelsius(32));  // 0
console.log(fahrenheitToCelsius(212)); // 100

// 👉 Challenge: Return both conversions in one function
```

### Task 5: Maximum of Three Numbers

```javascript
// Write function that returns the largest of three numbers
function maxOfThree(a, b, c) {
  if (a >= b && a >= c) {
    return a;
  } else if (b >= a && b >= c) {
    return b;
  } else {
    return c;
  }
}

// Test
console.log(maxOfThree(5, 10, 3));   // 10
console.log(maxOfThree(20, 15, 18)); // 20
console.log(maxOfThree(7, 7, 10));   // 10

// 👉 Challenge: Return the smallest instead
```

### Task 6: Password Validator

```javascript
// Write function that validates password
function isValidPassword(password) {
  // Check length
  if (password.length < 8) {
    return { valid: false, reason: "Too short (min 8 characters)" };
  }
  
  // Check for number
  let hasNumber = false;
  for (let i = 0; i < password.length; i++) {
    if (!isNaN(password[i])) {
      hasNumber = true;
      break;
    }
  }
  
  if (!hasNumber) {
    return { valid: false, reason: "Must contain at least one number" };
  }
  
  return { valid: true, reason: "Strong password" };
}

// Test
console.log(isValidPassword("pass"));
console.log(isValidPassword("password"));
console.log(isValidPassword("password123"));

// 👉 Challenge: Add uppercase, lowercase, and special character checks
```

### Task 7: Simple Interest Calculator

```javascript
// Write function to calculate simple interest
function simpleInterest(principal, rate, time) {
  // Formula: (P * R * T) / 100
  let interest = (principal * rate * time) / 100;
  let total = principal + interest;
  
  return {
    principal: principal,
    interest: interest,
    total: total
  };
}

// Test
let result = simpleInterest(1000, 5, 2);
console.log(`Principal: ₹${result.principal}`);
console.log(`Interest: ₹${result.interest}`);
console.log(`Total: ₹${result.total}`);

// 👉 Challenge: Add compound interest option
```

### Task 8: Array Operations with Functions

```javascript
// Function to find average of array
function findAverage(numbers) {
  let sum = 0;
  for (let i = 0; i < numbers.length; i++) {
    sum += numbers[i];
  }
  return sum / numbers.length;
}

// Function to find maximum in array
function findMax(numbers) {
  let max = numbers[0];
  for (let i = 1; i < numbers.length; i++) {
    if (numbers[i] > max) {
      max = numbers[i];
    }
  }
  return max;
}

// Test
let scores = [85, 92, 78, 90, 88];
console.log("Average:", findAverage(scores));
console.log("Highest:", findMax(scores));

// 👉 Challenge: Add findMin and findSum functions
```

---

## 11. 🔥 Challenge Problems (For the eager student)

### Challenge 1: Palindrome Checker

```javascript
// Write function that checks if a word reads same forwards/backwards
function isPalindrome(word) {
  // Remove spaces and convert to lowercase
  let cleanWord = word.toLowerCase().replace(/ /g, '');
  
  // Compare with reversed version
  let reversed = cleanWord.split('').reverse().join('');
  
  return cleanWord === reversed;
}

// Test words
console.log(isPalindrome("racecar"));    // true
console.log(isPalindrome("hello"));      // false
console.log(isPalindrome("A man a plan a canal panama")); // true

// TODO: Write your version without using .reverse()
```

### Challenge 2: Prime Number Checker

```javascript
// Write function that checks if a number is prime
function isPrime(num) {
  if (num < 2) return false;
  
  for (let i = 2; i < num; i++) {
    if (num % i === 0) {
      return false;
    }
  }
  return true;
}

// Test
console.log(isPrime(7));   // true
console.log(isPrime(10));  // false
console.log(isPrime(17));  // true

// TODO: Optimize to check only up to square root
```

### Challenge 3: Fibonacci Sequence

```javascript
// Write function that returns nth Fibonacci number
// Fibonacci: 0, 1, 1, 2, 3, 5, 8, 13...
function fibonacci(n) {
  if (n <= 0) return 0;
  if (n === 1) return 1;
  
  let a = 0, b = 1;
  for (let i = 2; i <= n; i++) {
    let temp = a + b;
    a = b;
    b = temp;
  }
  return b;
}

// Test
console.log(fibonacci(0)); // 0
console.log(fibonacci(1)); // 1
console.log(fibonacci(6)); // 8

// TODO: Return array of first n Fibonacci numbers
```

### Challenge 4: Roman Numeral Converter

```javascript
// Write function that converts numbers to Roman numerals
function toRoman(num) {
  const values = [1000, 900, 500, 400, 100, 90, 50, 40, 10, 9, 5, 4, 1];
  const symbols = ["M", "CM", "D", "CD", "C", "XC", "L", "XL", "X", "IX", "V", "IV", "I"];
  
  let result = "";
  for (let i = 0; i < values.length; i++) {
    while (num >= values[i]) {
      result += symbols[i];
      num -= values[i];
    }
  }
  return result;
}

// Test
console.log(toRoman(4));    // IV
console.log(toRoman(9));    // IX
console.log(toRoman(2024)); // MMXXIV

// TODO: Add reverse function (Roman to number)
```

### Challenge 5: Rock Paper Scissors Game

```javascript
// Write complete rock paper scissors game
function getComputerChoice() {
  let choices = ["rock", "paper", "scissors"];
  let randomIndex = Math.floor(Math.random() * 3);
  return choices[randomIndex];
}

function determineWinner(player, computer) {
  if (player === computer) return "tie";
  
  if (
    (player === "rock" && computer === "scissors") ||
    (player === "paper" && computer === "rock") ||
    (player === "scissors" && computer === "paper")
  ) {
    return "player";
  }
  
  return "computer";
}

function playGame(playerChoice) {
  let computerChoice = getComputerChoice();
  let winner = determineWinner(playerChoice, computerChoice);
  
  return {
    player: playerChoice,
    computer: computerChoice,
    winner: winner
  };
}

// Test
console.log(playGame("rock"));

// TODO: Add score tracking (best of 5)
```

### Challenge 6: ATM Machine Simulation

```javascript
// Build complete ATM system
let atmBalance = 10000;
let transactions = [];

function checkBalance() {
  return { balance: atmBalance };
}

function withdraw(amount) {
  if (amount <= 0) {
    return { success: false, message: "Invalid amount" };
  }
  if (amount > atmBalance) {
    return { success: false, message: "Insufficient balance" };
  }
  if (amount % 100 !== 0) {
    return { success: false, message: "Enter multiples of 100" };
  }
  
  atmBalance -= amount;
  transactions.push({ type: "WITHDRAW", amount: amount, date: new Date() });
  return { success: true, balance: atmBalance, message: "Please collect cash" };
}

function deposit(amount) {
  if (amount <= 0) {
    return { success: false, message: "Invalid amount" };
  }
  
  atmBalance += amount;
  transactions.push({ type: "DEPOSIT", amount: amount, date: new Date() });
  return { success: true, balance: atmBalance, message: "Deposit successful" };
}

function getLastTransactions(count = 5) {
  return transactions.slice(-count);
}

// Test ATM
console.log(checkBalance());
console.log(withdraw(500));
console.log(deposit(2000));
console.log(getLastTransactions());

// TODO: Add PIN verification
```

---

## 12. 🧠 Deep Understanding Check

**Ask your student these questions. He should answer WITHOUT looking at notes:**

### Basic Questions:
1. ❓ What is a function? Why do we need them?
2. ❓ What's the difference between a **parameter** and an **argument**?
3. ❓ Why is `return` important? What happens without it?
4. ❓ How do you call (use) a function?
5. ❓ What's the difference between function declaration and arrow function?

### Intermediate Questions:
6. ❓ What's wrong with: `function add(a,b) { a + b }`?
7. ❓ What's the output of: 
   ```javascript
   function test() { 
     return "Hello"; 
     console.log("World"); 
   }
   console.log(test());
   ```
8. ❓ Write a function that takes name and age and returns a sentence.
9. ❓ What's the difference between `console.log()` and `return`?
10. ❓ Why use arrow functions in React?

### Advanced Questions:
11. ❓ What is function scope? Give example.
12. ❓ Can a function call itself? What's that called?
13. ❓ What happens if you call a function with more arguments than parameters?
14. ❓ How do you write an arrow function that returns an object?
15. ❓ What's the difference between these:
    ```javascript
    const func1 = () => { name: "Rahul" };
    const func2 = () => ({ name: "Rahul" });
    ```

### Practical Scenarios:
16. ❓ Write a function that formats a phone number (10 digits → "XXX-XXX-XXXX")
17. ❓ Write a function that generates a random number between min and max
18. ❓ Write a function that checks if a year is a leap year
19. ❓ Write a function that counts vowels in a string
20. ❓ Write a function that capitalizes first letter of each word

> 👉 **He's learning properly** if he can explain concepts AND write code examples

---

## 13. 📊 Quick Reference Card

### Function