

```mdx
# 🟡 JAVASCRIPT COURSE – PART 4
## 🔄 LOOPS (Automation & Repetition)

> 🎯 **Goal:** Teach  how to automate repetitive tasks
> 👨‍💻 **Prerequisite:** Variables + Logic + Functions mastered

---

## Table of Contents

1. [Why Loops Exist](#1-why-loops-exist-very-important)
2. [Real-Life Analogy](#2-real-life-analogy)
3. [The Problem Loops Solve](#3-the-problem-loops-solve)
4. [Types of Loops](#4-types-of-loops)
   - A. for Loop (Most Common)
   - B. while Loop
   - C. do...while Loop
5. [Loop Control](#5-loop-control-break-and-continue)
6. [Nested Loops](#6-nested-loops)
7. [Real Examples](#7-real-examples-important)
8. [Common Mistakes](#8-common-mistakes-️-avoid-these)
9. [Practice Tasks](#9-️-practice-tasks-very-important)
10. [Challenge Problems](#10-🔥-challenge-problems-for-the-eager-student)
11. [Deep Understanding Check](#11-️-deep-understanding-check)
12. [Quick Reference Card](#12-📊-quick-reference-card)
13. [When to Move Next](#13-✅-when-to-move-next)

---

## 1. Why Loops Exist (VERY IMPORTANT)

### The Problem: Repetitive Code

Without loops, imagine doing this:

```javascript
// Print numbers 1 to 1000
console.log(1);
console.log(2);
console.log(3);
// ... 997 more lines! 😭
// This is IMPOSSIBLE to write manually!
```

**With loops - ONE line does it all!**

```javascript
// Print numbers 1 to 1000
for(let i = 1; i <= 1000; i++) {
  console.log(i);
}
// 3 lines vs 1000 lines! 😊
```

### 💡 Definition

> **A loop is a control structure that repeats code multiple times**

Think of loops as:
- 🔄 **Automation** - Let computer do repetitive work
- 🏭 **Batch processor** - Process many items at once
- 📊 **Data processor** - Work with arrays and lists

---

## 2. Real-Life Analogy

### The Washing Machine 🧺

```
Without loop (manual):
- Wash shirt 1
- Wash shirt 2
- Wash shirt 3
- ... 50 times!

With loop (automatic):
- Set washing machine
- Press start
- Machine washes ALL clothes automatically
```

### More Examples:

| Real World | Programming Loop |
|------------|------------------|
| 🍕 Making 100 pizzas | Loop 100 times |
| 📱 Sending 1000 emails | Loop through contacts |
| 🏋️ Doing 10 pushups | Loop 10 times |
| 📚 Reading 50 pages | Loop 50 times |
| 🎵 Playing playlist | Loop through songs |

---

## 3. The Problem Loops Solve

### Without Loop (Hard Way):

```javascript
// Say "Happy Birthday" 5 times
console.log("Happy Birthday!");
console.log("Happy Birthday!");
console.log("Happy Birthday!");
console.log("Happy Birthday!");
console.log("Happy Birthday!");
// What if we need 100 times? Impossible!
```

### With Loop (Easy Way):

```javascript
// Say "Happy Birthday" 5 times
for(let i = 1; i <= 5; i++) {
  console.log("Happy Birthday!");
}
// Want 100 times? Just change 5 to 100!
```

### Working with Arrays (Most Important Use)

```javascript
// List of students
let students = ["Rahul", "Priya", "Amit", "Neha", "Raj"];

// Without loop - MANUAL (BAD)
console.log("Welcome", students[0]);
console.log("Welcome", students[1]);
console.log("Welcome", students[2]);
console.log("Welcome", students[3]);
console.log("Welcome", students[4]);

// With loop - AUTOMATIC (GOOD)
for(let i = 0; i < students.length; i++) {
  console.log("Welcome", students[i]);
}
// Works for 5 students OR 5000 students!
```

---

## 4. Types of Loops

### 🔄 A. for Loop (Most Common - 90% of use cases)

**Syntax Breakdown:**

```javascript
for(initialization; condition; increment) {
  // code to repeat
}
```

**Parts explained:**
- `initialization` - Where to start (let i = 0)
- `condition` - When to stop (i < 10)
- `increment` - How to change each time (i++)
- `{}` - Code to repeat

**Visual Flow:**
```
Start
  ↓
Initialize (i = 0)
  ↓
Check condition (i < 5?) → false → Exit loop
  ↓ true
Execute code inside {}
  ↓
Increment (i++)
  ↓
Go back to condition check
```

**Example 1: Count 1 to 5**
```javascript
for(let i = 1; i <= 5; i++) {
  console.log("Count:", i);
}
// Output:
// Count: 1
// Count: 2
// Count: 3
// Count: 4
// Count: 5
```

**Example 2: Count backwards**
```javascript
for(let i = 5; i >= 1; i--) {
  console.log("Countdown:", i);
}
// Output:
// Countdown: 5
// Countdown: 4
// Countdown: 3
// Countdown: 2
// Countdown: 1
```

**Example 3: Step by 2**
```javascript
for(let i = 0; i <= 10; i += 2) {
  console.log("Even numbers:", i);
}
// Output: 0, 2, 4, 6, 8, 10
```

**Example 4: Loop through array**
```javascript
let fruits = ["Apple", "Banana", "Mango", "Orange"];

for(let i = 0; i < fruits.length; i++) {
  console.log("Fruit:", fruits[i]);
}
// Output:
// Fruit: Apple
// Fruit: Banana
// Fruit: Mango
// Fruit: Orange
```

---

### 🔄 B. while Loop (When you don't know how many times)

**Syntax:**

```javascript
while(condition) {
  // code to repeat
}
```

**When to use:** When you don't know the exact number of iterations

**Example 1: Keep asking until correct**
```javascript
let password = "";
let correctPassword = "secret123";

while(password !== correctPassword) {
  password = prompt("Enter password:"); // In browser
  if(password !== correctPassword) {
    console.log("Wrong! Try again");
  }
}
console.log("Access granted!");
```

**Example 2: Count until condition met**
```javascript
let number = 1;
while(number <= 10) {
  console.log(number);
  number++;
}
// Output: 1 2 3 4 5 6 7 8 9 10
```

**Example 3: Game health system**
```javascript
let health = 100;
let damage = 15;

while(health > 0) {
  health -= damage;
  console.log(`Health: ${health}`);
  if(health <= 0) {
    console.log("Game Over!");
  }
}
```

**⚠️ WARNING: Infinite Loop!**
```javascript
// This will crash your browser!
while(true) {
  console.log("This never stops!");
}

// Always ensure condition becomes false
let i = 0;
while(i < 10) {
  console.log(i);
  i++; // ← MUST update variable
}
```

---

### 🔄 C. do...while Loop (Run at least once)

**Syntax:**

```javascript
do {
  // code to repeat
} while(condition);
```

**Difference from while:** Runs code FIRST, then checks condition

**Example 1: Menu system**
```javascript
let choice;
do {
  console.log("1. Start Game");
  console.log("2. Settings");
  console.log("3. Exit");
  choice = prompt("Enter your choice:");
  // Process choice
} while(choice !== "3");
// Menu shows at least once
```

**Example 2: Guess number game**
```javascript
let secretNumber = 7;
let guess;
let attempts = 0;

do {
  guess = parseInt(prompt("Guess number (1-10):"));
  attempts++;
  
  if(guess < secretNumber) {
    console.log("Too low!");
  } else if(guess > secretNumber) {
    console.log("Too high!");
  }
} while(guess !== secretNumber);

console.log(`Correct! Took ${attempts} attempts`);
```

**Comparison Table:**

| Loop Type | Runs at least | When to use |
|-----------|---------------|-------------|
| for | 0 times | Known number of iterations |
| while | 0 times | Unknown iterations, might not run |
| do...while | 1 time | Must run at least once |

---

## 5. Loop Control (break and continue)

### `break` - Exit loop completely

```javascript
// Stop when condition met
for(let i = 1; i <= 10; i++) {
  if(i === 5) {
    break;  // Exit loop when i reaches 5
  }
  console.log(i);
}
// Output: 1, 2, 3, 4 (stops at 5)
```

**Real example: Find first even number**
```javascript
let numbers = [3, 5, 7, 8, 11, 13];
let firstEven = null;

for(let i = 0; i < numbers.length; i++) {
  if(numbers[i] % 2 === 0) {
    firstEven = numbers[i];
    break;  // Found it! No need to continue
  }
}
console.log("First even:", firstEven); // 8
```

### `continue` - Skip current iteration

```javascript
// Skip specific values
for(let i = 1; i <= 5; i++) {
  if(i === 3) {
    continue;  // Skip 3
  }
  console.log(i);
}
// Output: 1, 2, 4, 5 (3 is skipped)
```

**Real example: Print odd numbers only**
```javascript
for(let i = 1; i <= 10; i++) {
  if(i % 2 === 0) {
    continue;  // Skip even numbers
  }
  console.log(i);
}
// Output: 1, 3, 5, 7, 9
```

**Another example: Skip unwanted data**
```javascript
let orders = [150, -5, 200, 0, 75, -10];

for(let i = 0; i < orders.length; i++) {
  if(orders[i] <= 0) {
    console.log(`Invalid order: ${orders[i]}`);
    continue;  // Skip invalid orders
  }
  console.log(`Processing order: ₹${orders[i]}`);
}
```

---

## 6. Nested Loops (Loops inside loops)

### Understanding Nested Loops

```javascript
// Outer loop runs 3 times
for(let i = 1; i <= 3; i++) {
  console.log(`Outer loop: ${i}`);
  
  // Inner loop runs 2 times for EACH outer loop
  for(let j = 1; j <= 2; j++) {
    console.log(`  Inner loop: ${j}`);
  }
}

// Total iterations: 3 × 2 = 6 times
```

**Visual output:**
```
Outer loop: 1
  Inner loop: 1
  Inner loop: 2
Outer loop: 2
  Inner loop: 1
  Inner loop: 2
Outer loop: 3
  Inner loop: 1
  Inner loop: 2
```

### Real Example 1: Multiplication Table

```javascript
// Create multiplication table (1 to 5)
for(let i = 1; i <= 5; i++) {
  console.log(`\nTable of ${i}:`);
  for(let j = 1; j <= 10; j++) {
    console.log(`${i} × ${j} = ${i * j}`);
  }
}
```

### Real Example 2: Pattern Printing

```javascript
// Print star pattern
for(let i = 1; i <= 5; i++) {
  let stars = "";
  for(let j = 1; j <= i; j++) {
    stars += "* ";
  }
  console.log(stars);
}
// Output:
// *
// * *
// * * *
// * * * *
// * * * * *
```

### Real Example 3: Find matching pairs

```javascript
let items = ["A", "B", "C"];

// Find all pairs
for(let i = 0; i < items.length; i++) {
  for(let j = i + 1; j < items.length; j++) {
    console.log(`Pair: ${items[i]}${items[j]}`);
  }
}
// Output:
// Pair: AB
// Pair: AC
// Pair: BC
```

### Real Example 4: 2D Array (Matrix)

```javascript
let matrix = [
  [1, 2, 3],
  [4, 5, 6],
  [7, 8, 9]
];

// Loop through 2D array
for(let i = 0; i < matrix.length; i++) {
  for(let j = 0; j < matrix[i].length; j++) {
    console.log(`matrix[${i}][${j}] = ${matrix[i][j]}`);
  }
}
```

---

## 7. Real Examples (Important)

### 🛒 Example 1: Shopping Cart Total

```javascript
let cart = [
  { name: "Laptop", price: 50000 },
  { name: "Mouse", price: 1000 },
  { name: "Keyboard", price: 2000 },
  { name: "Monitor", price: 15000 }
];

// Calculate total
let total = 0;
for(let i = 0; i < cart.length; i++) {
  total += cart[i].price;
  console.log(`Added ${cart[i].name}: ₹${cart[i].price}`);
}
console.log(`Total: ₹${total}`);

// Apply discount
let discount = 0;
if(total > 50000) discount = 10;
else if(total > 20000) discount = 5;

let finalAmount = total - (total * discount / 100);
console.log(`After ${discount}% discount: ₹${finalAmount}`);
```

### 📊 Example 2: Student Grade Calculator

```javascript
let students = [
  { name: "Rahul", marks: 85 },
  { name: "Priya", marks: 92 },
  { name: "Amit", marks: 67 },
  { name: "Neha", marks: 78 }
];

// Calculate class average
let totalMarks = 0;
for(let i = 0; i < students.length; i++) {
  totalMarks += students[i].marks;
}
let average = totalMarks / students.length;
console.log("Class Average:", average);

// Assign grades
for(let i = 0; i < students.length; i++) {
  let grade;
  if(students[i].marks >= 90) grade = "A+";
  else if(students[i].marks >= 80) grade = "A";
  else if(students[i].marks >= 70) grade = "B";
  else if(students[i].marks >= 60) grade = "C";
  else grade = "F";
  
  console.log(`${students[i].name}: ${students[i].marks} → Grade ${grade}`);
}
```

### 🎮 Example 3: Game Score Tracker

```javascript
let scores = [1200, 3400, 2800, 4100, 3500];

// Find highest score
let highest = scores[0];
for(let i = 1; i < scores.length; i++) {
  if(scores[i] > highest) {
    highest = scores[i];
  }
}
console.log("High Score:", highest);

// Calculate total score
let totalScore = 0;
for(let i = 0; i < scores.length; i++) {
  totalScore += scores[i];
}
console.log("Total Score:", totalScore);

// Filter scores above 3000
let highScores = [];
for(let i = 0; i < scores.length; i++) {
  if(scores[i] > 3000) {
    highScores.push(scores[i]);
  }
}
console.log("Scores above 3000:", highScores);
```

### 🔍 Example 4: Search in Array

```javascript
let products = [
  "iPhone 14",
  "Samsung Galaxy",
  "Google Pixel",
  "OnePlus 11",
  "Xiaomi Mi 11"
];

// Search for product
function searchProduct(searchTerm) {
  for(let i = 0; i < products.length; i++) {
    if(products[i].toLowerCase().includes(searchTerm.toLowerCase())) {
      console.log(`Found: ${products[i]}`);
      return true;
    }
  }
  console.log("Product not found");
  return false;
}

searchProduct("Pixel");  // Found: Google Pixel
searchProduct("Nokia");  // Product not found
```

### 🏧 Example 5: ATM PIN Attempts

```javascript
let correctPIN = "1234";
let attempts = 3;
let enteredPIN;

for(let i = 1; i <= attempts; i++) {
  enteredPIN = prompt(`Enter PIN (Attempt ${i}/${attempts}):`);
  
  if(enteredPIN === correctPIN) {
    console.log("✅ Access Granted!");
    console.log("Welcome to your account");
    break;  // Exit loop on success
  } else {
    let remaining = attempts - i;
    if(remaining > 0) {
      console.log(`❌ Wrong PIN! ${remaining} attempts left`);
    } else {
      console.log("🔒 Account locked! Too many failed attempts");
    }
  }
}
```

### 📝 Example 6: Todo List Manager

```javascript
let todos = [
  "Learn JavaScript",
  "Build a project",
  "Practice coding",
  "Review concepts"
];

// Display all todos
console.log("My Todo List:");
for(let i = 0; i < todos.length; i++) {
  console.log(`${i + 1}. ${todos[i]}`);
}

// Mark task as complete
function completeTask(index) {
  if(index >= 0 && index < todos.length) {
    let completed = todos[index];
    todos.splice(index, 1);
    console.log(`✅ Completed: ${completed}`);
  }
}

completeTask(1);  // Complete "Build a project"
console.log("\nUpdated List:");
for(let i = 0; i < todos.length; i++) {
  console.log(`${i + 1}. ${todos[i]}`);
}
```

---

## 8. Common Mistakes (⚠️ AVOID THESE)

### ❌ Mistake 1: Infinite Loop

```javascript
// WRONG - condition never becomes false
for(let i = 0; i >= 0; i++) {
  console.log(i);  // Runs forever!
}

// WRONG - missing increment
let i = 0;
while(i < 10) {
  console.log(i);  // i never changes!
}

// CORRECT
for(let i = 0; i < 10; i++) {
  console.log(i);
}
```

### ❌ Mistake 2: Off-by-One Errors

```javascript
let fruits = ["Apple", "Banana", "Mango"];

// WRONG - goes out of bounds
for(let i = 0; i <= fruits.length; i++) {
  console.log(fruits[i]);  // Last iteration = undefined
}

// CORRECT
for(let i = 0; i < fruits.length; i++) {
  console.log(fruits[i]);
}

// WRONG - misses first element
for(let i = 1; i < fruits.length; i++) {
  console.log(fruits[i]);  // Misses "Apple"
}

// CORRECT
for(let i = 0; i < fruits.length; i++) {
  console.log(fruits[i]);
}
```

### ❌ Mistake 3: Wrong Condition Logic

```javascript
// WRONG - condition never true
for(let i = 10; i < 5; i++) {
  console.log(i);  // Never runs
}

// WRONG - infinite loop
for(let i = 10; i > 0; i++) {
  console.log(i);  // i increases, always > 0
}

// CORRECT
for(let i = 10; i > 0; i--) {
  console.log(i);
}
```

### ❌ Mistake 4: Modifying Array While Looping

```javascript
let numbers = [1, 2, 3, 4, 5];

// WRONG - removing while iterating
for(let i = 0; i < numbers.length; i++) {
  if(numbers[i] === 3) {
    numbers.splice(i, 1);  // Array changes! Skip issues
  }
}
console.log(numbers); // [1, 2, 4, 5] - Works but risky

// CORRECT - loop backwards
for(let i = numbers.length - 1; i >= 0; i--) {
  if(numbers[i] === 3) {
    numbers.splice(i, 1);
  }
}
```

### ❌ Mistake 5: Using = instead of === in condition

```javascript
let x = 5;

// WRONG - assignment, not comparison
for(let i = 0; i = 10; i++) {
  console.log(i);  // Infinite loop!
}

// CORRECT
for(let i = 0; i < 10; i++) {
  console.log(i);
}
```

### ❌ Mistake 6: Forgetting let in loop variable

```javascript
// WRONG - creates global variable
for(i = 0; i < 5; i++) {
  console.log(i);
}

// CORRECT
for(let i = 0; i < 5; i++) {
  console.log(i);
}
```

---

## 9. 🎮 Practice Tasks (VERY IMPORTANT)

### Task 1: Print Numbers 1 to 50

```javascript
// Print all numbers from 1 to 50
for(let i = 1; i <= 50; i++) {
  console.log(i);
}

// 👉 Challenge: Print only even numbers
// 👉 Challenge: Print only numbers divisible by 5
```

### Task 2: Sum of First N Numbers

```javascript
// Calculate sum of numbers from 1 to 100
let sum = 0;
for(let i = 1; i <= 100; i++) {
  sum += i;
}
console.log("Sum:", sum);  // 5050

// 👉 Challenge: Make a function that takes N as parameter
// 👉 Challenge: Calculate sum of squares
```

### Task 3: Factorial Calculator

```javascript
// Calculate factorial of 5 (5! = 5×4×3×2×1)
let n = 5;
let factorial = 1;

for(let i = 1; i <= n; i++) {
  factorial *= i;
}
console.log(`${n}! = ${factorial}`);  // 120

// 👉 Challenge: Make function factorial(n)
// 👉 Challenge: Handle 0! = 1
```

### Task 4: Reverse an Array

```javascript
let fruits = ["Apple", "Banana", "Mango", "Orange", "Grapes"];

// Print array in reverse order
for(let i = fruits.length - 1; i >= 0; i--) {
  console.log(fruits[i]);
}

// 👉 Challenge: Create new reversed array
// 👉 Challenge: Reverse without using .reverse()
```

### Task 5: Find Maximum in Array

```javascript
let numbers = [45, 23, 78, 12, 89, 34, 67];

let max = numbers[0];
for(let i = 1; i < numbers.length; i++) {
  if(numbers[i] > max) {
    max = numbers[i];
  }
}
console.log("Maximum:", max);

// 👉 Challenge: Also find minimum
// 👉 Challenge: Find second largest
```

### Task 6: Count Vowels in String

```javascript
let text = "Hello World JavaScript";
let vowelCount = 0;
let vowels = "aeiouAEIOU";

for(let i = 0; i < text.length; i++) {
  if(vowels.includes(text[i])) {
    vowelCount++;
  }
}
console.log("Vowels:", vowelCount);

// 👉 Challenge: Count each vowel separately
// 👉 Challenge: Count consonants too
```

### Task 7: Multiplication Table

```javascript
let number = 7;

for(let i = 1; i <= 10; i++) {
  console.log(`${number} × ${i} = ${number * i}`);
}

// 👉 Challenge: Print tables from 1 to 10 (nested loop)
// 👉 Challenge: Format in a nice grid
```

### Task 8: Remove Duplicates from Array

```javascript
let numbers = [1, 2, 2, 3, 4, 4, 5, 1, 6];
let unique = [];

for(let i = 0; i < numbers.length; i++) {
  let isDuplicate = false;
  
  for(let j = 0; j < unique.length; j++) {
    if(numbers[i] === unique[j]) {
      isDuplicate = true;
      break;
    }
  }
  
  if(!isDuplicate) {
    unique.push(numbers[i]);
  }
}
console.log("Unique:", unique);

// 👉 Challenge: Use includes() method
// 👉 Challenge: Use Set (after learning about it)
```

### Task 9: FizzBuzz (Famous Interview Question)

```javascript
// Print 1 to 50
// For multiples of 3 print "Fizz"
// For multiples of 5 print "Buzz"
// For multiples of both print "FizzBuzz"

for(let i = 1; i <= 50; i++) {
  if(i % 3 === 0 && i % 5 === 0) {
    console.log("FizzBuzz");
  } else if(i % 3 === 0) {
    console.log("Fizz");
  } else if(i % 5 === 0) {
    console.log("Buzz");
  } else {
    console.log(i);
  }
}

// 👉 Challenge: Make it a function with parameters
// 👉 Challenge: Print instead of console.log
```

### Task 10: Star Pattern

```javascript
// Print this pattern:
// *
// * *
// * * *
// * * * *
// * * * * *

for(let i = 1; i <= 5; i++) {
  let stars = "";
  for(let j = 1; j <= i; j++) {
    stars += "* ";
  }
  console.log(stars);
}

// 👉 Challenge: Reverse pattern
// 👉 Challenge: Pyramid pattern
// 👉 Challenge: Diamond pattern
```

---

## 10. 🔥 Challenge Problems

### Challenge 1: Prime Number Checker

```javascript
// Check if a number is prime
function isPrime(num) {
  if(num < 2) return false;
  
  for(let i = 2; i < num; i++) {
    if(num % i === 0) {
      return false;
    }
  }
  return true;
}

// Find all primes up to 100
for(let i = 1; i <= 100; i++) {
  if(isPrime(i)) {
    console.log(i);
  }
}

// TODO: Optimize to check only up to square root
```

### Challenge 2: Palindrome Checker

```javascript
// Check if string is palindrome
function isPalindrome(str) {
  let cleaned = str.toLowerCase().replace(/ /g, '');
  
  for(let i = 0; i < cleaned.length / 2; i++) {
    if(cleaned[i] !== cleaned[cleaned.length - 1 - i]) {
      return false;
    }
  }
  return true;
}

console.log(isPalindrome("racecar"));  // true
console.log(isPalindrome("hello"));    // false

// TODO: Handle phrases with spaces
```

### Challenge 3: Binary Search

```javascript
// Search in sorted array
function binarySearch(arr, target) {
  let left = 0;
  let right = arr.length - 1;
  
  while(left <= right) {
    let mid = Math.floor((left + right) / 2);
    
    if(arr[mid] === target) {
      return mid;
    } else if(arr[mid] < target) {
      left = mid + 1;
    } else {
      right = mid - 1;
    }
  }
  return -1;
}

let sortedArray = [10, 20, 30, 40, 50, 60, 70];
console.log(binarySearch(sortedArray, 40));  // 3

// TODO: Count occurrences
```

### Challenge 4: Bubble Sort

```javascript
// Sort array using bubble sort
function bubbleSort(arr) {
  let sorted = [...arr];
  
  for(let i = 0; i < sorted.length - 1; i++) {
    for(let j = 0; j < sorted.length - 1 - i; j++) {
      if(sorted[j] > sorted[j + 1]) {
        // Swap
        let temp = sorted[j];
        sorted[j] = sorted[j + 1];
        sorted[j + 1] = temp;
      }
    }
  }
  return sorted;
}

let numbers = [64, 34, 25, 12, 22, 11, 90];
console.log(bubbleSort(numbers));

// TODO: Count number of swaps
// TODO: Optimize to stop if already sorted
```

### Challenge 5: Fibonacci Sequence

```javascript
// Generate Fibonacci numbers
function fibonacci(n) {
  let sequence = [];
  let a = 0, b = 1;
  
  for(let i = 0; i < n; i++) {
    sequence.push(a);
    let temp = a + b;
    a = b;
    b = temp;
  }
  return sequence;
}

console.log(fibonacci(10));  // [0, 1, 1, 2, 3, 5, 8, 13, 21, 34]

// TODO: Return only nth number
// TODO: Sum of first n Fibonacci numbers
```

### Challenge 6: Matrix Operations

```javascript
let matrix1 = [
  [1, 2],
  [3, 4]
];

let matrix2 = [
  [5, 6],
  [7, 8]
];

// Add two matrices
function addMatrices(m1, m2) {
  let result = [];
  
  for(let i = 0; i < m1.length; i++) {
    result[i] = [];
    for(let j = 0; j < m1[i].length; j++) {
      result[i][j] = m1[i][j] + m2[i][j];
    }
  }
  return result;
}

console.log(addMatrices(matrix1, matrix2));
// [[6, 8], [10, 12]]

// TODO: Matrix multiplication
// TODO: Transpose matrix
```

---

## 11. 🧠 Deep Understanding Check


### Basic Questions:
1. ❓ What is a loop? Why do we need it?
2. ❓ What are the 3 parts of a for loop?
3. ❓ How many times does this run: `for(let i = 0; i < 5; i++)`?
4. ❓ What's the difference between `while` and `do...while`?
5. ❓ What's an infinite loop? How to avoid it?

### Intermediate Questions:
6. ❓ What's the output?
   ```javascript
   for(let i = 0; i < 3; i++) {
     for(let j = 0; j < 2; j++) {
       console.log(i, j);
     }
   }
   ```
7. ❓ What's the difference between `break` and `continue`?
8. ❓ How do you loop through an array?
9. ❓ Write code to find sum of 1 to 100
10. ❓ When would you use `while` instead of `for`?

### Advanced Questions:
11. ❓ What happens if you modify array while looping?
12. ❓ How to loop backwards through an array?
13. ❓ What's a nested loop? Give example.
14. ❓ Write code to find if array contains a value
15. ❓ How to remove duplicates from array using loops?

### Code Writing Questions:
16. ❓ Write a loop that prints even numbers from 1 to 20
17. ❓ Write a loop that finds the largest number in an array
18. ❓ Write a loop that counts how many times 'a' appears in a string
19. ❓ Write a loop that creates a multiplication table
20. ❓ Write a loop that reverses a string

---

## 12. 📊 Quick Reference Card

### Loop Types Summary

| Loop | Syntax | Use Case |
|------|--------|----------|
| `for` | `for(init; cond; inc) {}` | Known number of times |
| `while` | `while(cond) {}` | Unknown iterations |
| `do...while` | `do {} while(cond)` | Must run at least once |

### For Loop Patterns

```javascript
// Forward
for(let i = 0; i < n; i++)

// Backward
for(let i = n - 1; i >= 0; i--)

// Step by 2
for(let i = 0; i < n; i += 2)

// Array iteration
for(let i = 0; i < arr.length; i++)

// Nested
for(let i = 0; i < n; i++) {
  for(let j = 0; j < m; j++) {
    // i × j iterations
  }
}
```

### Common Loop Patterns

```javascript
// Sum
let sum = 0;
for(let i = 1; i <= n; i++) {
  sum += i;
}

// Find max
let max = arr[0];
for(let i = 1; i < arr.length; i++) {
  if(arr[i] > max) max = arr[i];
}

// Count matches
let count = 0;
for(let i = 0; i < arr.length; i++) {
  if(condition) count++;
}

// Build new array
let result = [];
for(let i = 0; i < arr.length; i++) {
  result.push(transform(arr[i]));
}

// Search
let found = -1;
for(let i = 0; i < arr.length; i++) {
  if(arr[i] === target) {
    found = i;
    break;
  }
}
```

---

## 13. ✅ When to Move Next

**Only move to FUNCTIONS (if not done) or next topic when he can:**

### Basic Requirements:
- ✅ Write for loops without help
- ✅ Understand loop initialization, condition, increment
- ✅ Loop through arrays correctly
- ✅ Avoid infinite loops
- ✅ Use `break` and `continue` appropriately

### Intermediate Requirements:
- ✅ Write while loops when needed
- ✅ Use nested loops for patterns
- ✅ Solve FizzBuzz independently
- ✅ Calculate sums and averages using loops
- ✅ Find max/min in array

### Practice Check:
- ✅ Completed 7+ practice tasks
- ✅ Solved 3+ challenge problems
- ✅ Can explain code line by line
- ✅ Can debug loop errors


```javascript
console.log("=== LOOPS READINESS CHECKLIST ===");
console.log("I understand for loops: [YES/NO]");
console.log("I understand while loops: [YES/NO]");
console.log("I can loop through arrays: [YES/NO]");
console.log("I can use break and continue: [YES/NO]");
console.log("I can use nested loops: [YES/NO]");
console.log("I solved all practice tasks: [YES/NO]");
console.log("=================================");
```

> 🎯 **When ALL boxes are checked → Ready for Functions!**

---

## 🔥 Final Motivation

> **"Loops turn 1000 lines of code into 3 lines. That's the power of automation."**

> **"Every app you use - Instagram feed, YouTube playlist, Spotify queue - uses loops to handle lists of data."**

> **"Master loops, and you