# 🟡 JAVASCRIPT COURSE – PART 2
## ⚙️ OPERATORS + 🧠 CONDITIONS (LOGIC BUILDING)


---

## Table of Contents

1. [Why This Topic is IMPORTANT](#1-why-this-topic-is-important)
2. [OPERATORS (Deep Understanding)](#2-operators-deep-understanding)
   - A. Arithmetic Operators
   - B. Assignment Operators
   - C. Comparison Operators
   - D. Logical Operators
3. [CONDITIONS (THIS IS PROGRAMMING)](#3-conditions-this-is-programming)
   - A. if Statement
   - B. if...else
   - C. else if
4. [Real-Life Examples](#4-real-life-examples-important)
5. [Common Mistakes](#5-common-mistakes-️-avoid-these)
6. [Practice Tasks](#6-️-practice-tasks-do-these-yourself)
7. [Deep Understanding Check](#7-️-deep-understanding-check)
8. [Challenge Problems](#8-🔥-challenge-problems-for-the-eager-student)
9. [Quick Reference Card](#9-📊-quick-reference-card)
10. [When to Move Next](#10-✅-when-to-move-next)

---

## 1. Why This Topic is IMPORTANT

Variables store data... but how do we **USE** that data?

**Real questions your code will answer:**
- ✅ Is the user an adult?
- ✅ What's the total price?
- ✅ Should login succeed or fail?
- ✅ Does the user have permission?
- ✅ Is the product in stock?

👉 **Solution:** Operators (do work) + Conditions (make decisions)

```javascript
// Without logic - static, useless code
let age = 20;
console.log("Age is 20"); // Always says same thing

// With logic - dynamic, intelligent code
let userAge = 20;
if (userAge >= 18) {
  console.log("You can vote!");
} else {
  console.log("Too young to vote");
}
---

## 2. OPERATORS (Deep Understanding)

> Operators are **symbols** that perform operations on data

### 🔢 A. Arithmetic Operators (Math)

These do mathematical calculations:

```javascript
let a = 10;
let b = 5;

console.log("Addition:", a + b);        // 15
console.log("Subtraction:", a - b);     // 5
console.log("Multiplication:", a * b);  // 50
console.log("Division:", a / b);        // 2
console.log("Remainder:", a % b);       // 0 (modulus)
```

#### 💡 Real Example: Shopping Cart

```javascript
let price = 100;
let quantity = 3;
let taxRate = 0.18; // 18% GST

let subtotal = price * quantity;
let tax = subtotal * taxRate;
let total = subtotal + tax;

console.log("Subtotal: ₹" + subtotal);    // ₹300
console.log("Tax (18%): ₹" + tax);        // ₹54
console.log("Final Total: ₹" + total);    // ₹354

// 👆 This is REAL e-commerce logic!
```

#### 🎮 Try It Yourself

```javascript
// Create a simple calculator
let num1 = 25;
let num2 = 7;

console.log(num1 + num2);  // Change operators to see different results
console.log(num1 - num2);
console.log(num1 * num2);
console.log(num1 / num2);
console.log(num1 % num2);  // Remainder when dividing
```

---

### 🔁 B. Assignment Operators (Shorthand)

These save time and make code cleaner:

```javascript
let x = 10;
console.log("Start:", x);

// Long way vs Short way
x = x + 5;   // Long way
x += 5;      // Short way - does same thing!

// All assignment shortcuts
x += 5;   // x = x + 5  → 15
x -= 2;   // x = x - 2  → 13
x *= 2;   // x = x * 2  → 26
x /= 2;   // x = x / 2  → 13
x %= 3;   // x = x % 3  → 1

console.log("Final:", x); // 1
```

#### 💡 Real Usage

```javascript
let score = 0;

// Player scores points
score += 10;  // Score: 10
score += 25;  // Score: 35
score -= 5;   // Score: 30 (penalty)

console.log("Final Score:", score);
```

---

### 🔍 C. Comparison Operators (VERY IMPORTANT)

> These return **true** or **false** - the foundation of decision making

```javascript
let a = 10;
let b = "10";
let c = 20;

// ❌ BAD PRACTICE (avoid these)
console.log(a == b);   // true (checks value only - DANGEROUS!)
console.log(a != b);   // false (also dangerous)

// ✅ ALWAYS USE THESE (strict comparison)
console.log(a === b);  // false (checks value AND type)
console.log(a !== b);  // true (strict not equal)

// Number comparisons
console.log(5 > 3);    // true
console.log(5 < 3);    // false
console.log(5 >= 5);   // true
console.log(5 <= 4);   // false

// Different types
console.log(10 === 10);     // true (both numbers)
console.log(10 === "10");   // false (number vs string)
console.log(true === 1);    // false (different types)
console.log(null === undefined); // false
```

#### 🎯 Golden Rule - NEVER FORGET

```javascript
// ALWAYS use === and !==
// NEVER use == and !=

// Why? Look at this bug:
if ("0" == false) {  // true! (but makes no sense!)
  console.log("This runs unexpectedly");
}

// Fixed version:
if ("0" === false) {  // false (makes sense!)
  console.log("This never runs");
}
```

---

### 🔗 D. Logical Operators (Decision Making Power)

These combine multiple conditions:

```javascript
// AND (&&) - ALL conditions must be true
console.log("AND Operator:");
console.log(true && true);   // true
console.log(true && false);  // false
console.log(false && true);  // false
console.log(false && false); // false

// OR (||) - AT LEAST ONE condition must be true
console.log("\nOR Operator:");
console.log(true || true);   // true
console.log(true || false);  // true
console.log(false || true);  // true
console.log(false || false); // false

// NOT (!) - REVERSES the value
console.log("\nNOT Operator:");
console.log(!true);   // false
console.log(!false);  // true
console.log(!(5 > 3)); // false (5>3 is true, then reversed)
```

#### 💡 Real Examples with Logical Operators

**Example 1: Club Entry System**
```javascript
let age = 20;
let hasID = true;
let isVIP = false;

// VIP OR (adult with ID)
if (isVIP || (age >= 18 && hasID)) {
  console.log("✅ Welcome to the club!");
} else {
  console.log("❌ Cannot enter");
}
```

**Example 2: Online Order Eligibility**
```javascript
let isLoggedIn = true;
let cartTotal = 500;
let hasCoupon = false;

// Free shipping if: logged in AND (cart > 300 OR has coupon)
if (isLoggedIn && (cartTotal > 300 || hasCoupon)) {
  console.log("🎉 Free shipping applied!");
} else {
  console.log("💰 Standard shipping charges apply");
}
```

**Example 3: Game Character**
```javascript
let health = 75;
let hasShield = true;
let isPoisoned = false;

// Can survive if: (health > 50 OR has shield) AND not poisoned
if ((health > 50 || hasShield) && !isPoisoned) {
  console.log("💪 Character survives!");
} else {
  console.log("💀 Game Over");
}
```

---

## 3. CONDITIONS (THIS IS PROGRAMMING)

> Conditions = making decisions in code = BRAIN of your program

### 🔥 A. `if` Statement (Single path)

```javascript
let age = 20;

if (age >= 18) {
  console.log("You are an adult");
  console.log("You can vote");
  console.log("You can drive");
}

// Code runs ONLY if condition is true
// If false, everything inside { } is skipped
```

**Flow Visualization:**
```
    Start
      ↓
Condition? → false → Skip block
      ↓ true
   Execute code
      ↓
    Continue
```

---

### 🔁 B. `if...else` (Two paths - choose one)

```javascript
let age = 16;

if (age >= 18) {
  console.log("Adult");
  console.log("Eligible to vote");
} else {
  console.log("Minor");
  console.log("Too young to vote");
}

// Always ONE path runs (never both, never none)
```

**Real Example: Login System**
```javascript
let password = "user123";

if (password === "user123") {
  console.log("🔓 Login successful!");
  console.log("Redirecting to dashboard...");
} else {
  console.log("🔒 Access denied!");
  console.log("Please check your password");
}
```

---

### 🔄 C. `else if` (Multiple paths - choose one)

```javascript
let marks = 75;

if (marks >= 90) {
  console.log("A+ Grade 🏆");
  console.log("Excellent work!");
} else if (marks >= 80) {
  console.log("A Grade 🎉");
  console.log("Very good!");
} else if (marks >= 70) {
  console.log("B Grade ✅");
  console.log("Good job!");
} else if (marks >= 60) {
  console.log("C Grade 📝");
  console.log("Can improve");
} else {
  console.log("Fail ❌");
  console.log("Need more practice");
}

// Checks in order from top to bottom
// Stops at FIRST condition that is true
```

**Flow Visualization:**
```
    Start
      ↓
Condition1? → true → Execute Block1 → Jump to End
      ↓ false
Condition2? → true → Execute Block2 → Jump to End
      ↓ false
Condition3? → true → Execute Block3 → Jump to End
      ↓ false
    Else Block
      ↓
     End
```

---

## 4. Real-Life Examples (IMPORTANT)

### 🛒 Example 1: E-commerce Discount System

```javascript
let cartTotal = 1250;
let isMember = true;
let couponCode = "SAVE20";

console.log("Cart Total: ₹" + cartTotal);

// Calculate discount
let discount = 0;

if (cartTotal > 1000 && isMember) {
  discount = 20;
  console.log("🏆 VIP Member + Bulk Purchase: 20% off!");
} else if (cartTotal > 1000) {
  discount = 15;
  console.log("🎉 Bulk Purchase: 15% off!");
} else if (isMember) {
  discount = 10;
  console.log("⭐ Member Discount: 10% off!");
} else if (couponCode === "SAVE20") {
  discount = 20;
  console.log("🎫 Coupon Applied: 20% off!");
} else {
  discount = 0;
  console.log("No discounts available");
}

let finalAmount = cartTotal - (cartTotal * discount / 100);
console.log("Final Amount: ₹" + finalAmount);
```

### 🔐 Example 2: Complete Login System

```javascript
let username = "john_doe";
let password = "pass123";
let isBlocked = false;
let loginAttempts = 2;
let maxAttempts = 3;

console.log("Attempting login...");

if (isBlocked) {
  console.log("❌ Account is blocked! Contact support.");
} else if (loginAttempts >= maxAttempts) {
  console.log("❌ Too many failed attempts! Account locked.");
} else if (username === "john_doe" && password === "pass123") {
  console.log("✅ Login successful!");
  console.log("Welcome back, " + username);
  console.log("Redirecting to dashboard...");
} else {
  console.log("❌ Invalid username or password");
  let attemptsLeft = maxAttempts - loginAttempts;
  console.log(`⚠️ ${attemptsLeft} attempts remaining`);
}
```

### 🌡️ Example 3: Weather App

```javascript
let temperature = 35;
let isRaining = false;
let isSunny = true;

console.log("Temperature: " + temperature + "°C");
console.log("Rain: " + (isRaining ? "Yes" : "No"));
console.log("Sunny: " + (isSunny ? "Yes" : "No"));

// Weather recommendation
if (temperature > 40) {
  console.log("🥵 Extreme heat warning!");
  console.log("Stay indoors, drink water");
} else if (temperature > 30) {
  if (isSunny) {
    console.log("☀️ Very hot and sunny");
    console.log("Wear sunscreen and hat");
  } else {
    console.log("🌤️ Warm day");
  }
} else if (temperature > 20) {
  if (isRaining) {
    console.log("🌧️ Pleasant with rain");
    console.log("Carry an umbrella");
  } else {
    console.log("🌼 Perfect weather!");
    console.log("Great day for outdoor activities");
  }
} else if (temperature > 10) {
  console.log("🍂 Cool day");
  console.log("Wear a jacket");
} else {
  console.log("❄️ Freezing cold!");
  console.log("Wear heavy winter clothes");
}
```

### 🎮 Example 4: Game Level Unlock System

```javascript
let playerScore = 2450;
let playerLevel = 3;
let hasCompletedPrevious = true;
let hasSpecialKey = false;

console.log("Score: " + playerScore);
console.log("Current Level: " + playerLevel);

// Check if can unlock next level
let canUnlockLevel4 = false;
let canUnlockLevel5 = false;

// Level 4 unlock: Score >= 2000 AND level >= 3
if (playerScore >= 2000 && playerLevel >= 3) {
  canUnlockLevel4 = true;
}

// Level 5 unlock: (Score >= 5000 OR hasSpecialKey) AND hasCompletedPrevious
if ((playerScore >= 5000 || hasSpecialKey) && hasCompletedPrevious) {
  canUnlockLevel5 = true;
}

// Display unlocks
if (canUnlockLevel5) {
  console.log("🎉 CONGRATULATIONS! Level 5 UNLOCKED!");
  console.log("You're a master player!");
} else if (canUnlockLevel4) {
  console.log("🎮 Great! Level 4 unlocked!");
  console.log("Need " + (5000 - playerScore) + " more points for Level 5");
} else {
  console.log("📈 Keep playing!");
  console.log("Need " + (2000 - playerScore) + " more points for Level 4");
}
```

---

## 5. Common Mistakes (⚠️ AVOID THESE)

### ❌ Mistake 1: Using `=` instead of `===`

```javascript
// WRONG - this ASSIGNS value 10 to age
let age = 15;

if (age = 10) {  // ❌ Always true! Creates bug!
  console.log("This ALWAYS runs - MAJOR BUG!");
}

// CORRECT - this COMPARES
if (age === 10) {  // ✅
  console.log("Age is exactly 10");
}

// This is such a common bug that some developers write:
if (10 === age) {  // "Yoda condition" - can't accidentally assign
  console.log("Safer but looks weird");
}
```

### ❌ Mistake 2: Using `==` (loose equality)

```javascript
// WRONG - unexpected results
console.log("" == false);   // true (empty string equals false?)
console.log("0" == false);  // true (string zero equals false?)
console.log(null == undefined); // true (different types equal?)
console.log([1,2] == "1,2"); // true (array equals string?)

// CORRECT - predictable results
console.log("" === false);   // false (clear!)
console.log("0" === false);  // false (clear!)
console.log(null === undefined); // false (clear!)
console.log([1,2] === "1,2"); // false (clear!)
```

### ❌ Mistake 3: Forgetting curly braces

```javascript
// RISKY - only first line is inside if
let age = 25;

if (age > 18)
  console.log("You are adult");
  console.log("You can vote"); // This ALWAYS runs! Not in if!

// SAFE - always use braces
if (age > 18) {
  console.log("You are adult");
  console.log("You can vote"); // Both inside condition
}
```

### ❌ Mistake 4: Wrong operator order

```javascript
// WRONG - confusing
if (age >= 18 && age <= 65 || age === 18) {
  // This logic is messy
}

// CORRECT - use parentheses for clarity
if ((age >= 18 && age <= 65) || age === 18) {
  // Clear what you mean
}
```

### ❌ Mistake 5: Not handling all cases

```javascript
// WRONG - missing else case
let score = 85;
let grade;

if (score >= 90) {
  grade = "A";
} else if (score >= 80) {
  grade = "B";
}
// If score < 80, grade is undefined! Bug!

// CORRECT - handle all cases
if (score >= 90) {
  grade = "A";
} else if (score >= 80) {
  grade = "B";
} else {
  grade = "F"; // Default case
}
```

---

## 6. 🎮 Practice Tasks (DO THESE YOURSELF)

> **Instructions:** Type each task, run it, then modify values to test

### Task 1: Even or Odd Checker

```javascript
// Write a program that checks if a number is even or odd
let number = 7;

// HINT: Use % operator (remainder)
// If number % 2 === 0 → even, else → odd

if (number % 2 === 0) {
  console.log(number + " is Even ✅");
} else {
  console.log(number + " is Odd 🔢");
}

// 👉 Try changing 'number' to: 10, 15, 22, 31, 100, 0
// 👉 Can you make it work for negative numbers?
```

### Task 2: Password Strength Checker

```javascript
let password = "mypassword123";

// Check password length
if (password.length >= 8 && password.length <= 20) {
  console.log("✅ Password length is good");
  
  // Additional checks
  if (password.length >= 12) {
    console.log("🔒 Strong password!");
  } else {
    console.log("👍 Medium password");
  }
} else if (password.length < 8) {
  console.log("❌ Password too short! Need at least 8 characters");
} else {
  console.log("❌ Password too long! Maximum 20 characters");
}

// 👉 Test with: "123", "pass123", "verylongpassword12345"
// 👉 Add check for numbers in password
```

### Task 3: Find the Biggest Number

```javascript
let a = 10;
let b = 20;
let c = 15;

// Find which number is largest
let largest;

if (a > b && a > c) {
  largest = a;
  console.log("A is largest: " + a);
} else if (b > a && b > c) {
  largest = b;
  console.log("B is largest: " + b);
} else if (c > a && c > b) {
  largest = c;
  console.log("C is largest: " + c);
} else {
  console.log("Some numbers are equal");
}

// 👉 Try different values: (5, 5, 5), (100, 50, 75), (0, -5, 10)
// 👉 Challenge: Also find the smallest number
```

### Task 4: Grade Calculator

```javascript
let score = 85;
let grade;
let feedback;

if (score >= 90) {
  grade = "A+";
  feedback = "Outstanding! 🏆";
} else if (score >= 80) {
  grade = "A";
  feedback = "Excellent work! 🎉";
} else if (score >= 70) {
  grade = "B";
  feedback = "Good job! ✅";
} else if (score >= 60) {
  grade = "C";
  feedback = "Satisfactory 📝";
} else if (score >= 50) {
  grade = "D";
  feedback = "Need improvement 📚";
} else {
  grade = "F";
  feedback = "Please work harder ❌";
}

console.log("Score: " + score);
console.log("Grade: " + grade);
console.log("Feedback: " + feedback);

// 👉 Test with: 95, 82, 67, 55, 45, 30
// 👉 Add percentage calculation
```

### Task 5: Weekend Checker with Activities

```javascript
let day = "Saturday";
let isHoliday = false;

if (day === "Saturday" || day === "Sunday") {
  console.log("🎉 It's weekend!");
  
  if (isHoliday) {
    console.log("🎊 Long weekend! Plan a trip!");
  } else {
    console.log("🏠 Relax at home or go out");
  }
  
  // Suggest activities
  if (day === "Saturday") {
    console.log("💡 Suggestion: Go for a movie or trek");
  } else {
    console.log("💡 Suggestion: Prepare for Monday");
  }
} else if (day === "Friday") {
  console.log("🥳 TGIF! Almost weekend!");
} else {
  console.log("💼 Work day - Stay focused");
  
  if (day === "Monday") {
    console.log("☕ Need extra coffee today");
  }
}

// 👉 Test with: "Monday", "Friday", "Saturday", "Sunday"
// 👉 Add more days with specific activities
```

### Task 6: ATM Withdrawal System

```javascript
let balance = 5000;
let withdrawAmount = 2000;
let isAccountActive = true;
let dailyLimit = 10000;
let withdrawnToday = 3000;

console.log("Current Balance: ₹" + balance);
console.log("Withdraw Request: ₹" + withdrawAmount);

if (!isAccountActive) {
  console.log("❌ Account is blocked! Contact bank");
} else if (withdrawAmount > balance) {
  console.log("❌ Insufficient balance!");
  console.log("Need ₹" + (withdrawAmount - balance) + " more");
} else if (withdrawAmount > dailyLimit) {
  console.log("❌ Exceeds daily limit of ₹" + dailyLimit);
} else if (withdrawnToday + withdrawAmount > dailyLimit) {
  let remaining = dailyLimit - withdrawnToday;
  console.log("❌ Daily limit remaining: ₹" + remaining);
} else if (withdrawAmount <= 0) {
  console.log("❌ Invalid amount");
} else {
  balance -= withdrawAmount;
  console.log("✅ Withdrawal successful!");
  console.log("💰 Please collect ₹" + withdrawAmount);
  console.log("📱 Remaining balance: ₹" + balance);
}

// 👉 Test different scenarios
// 👉 Add minimum balance check (₹500)
```

### Task 7: Traffic Light System

```javascript
let lightColor = "Red";
let pedestrianWaiting = true;
let emergencyVehicle = false;

console.log("🚦 Traffic Light: " + lightColor);

if (emergencyVehicle) {
  console.log("🚨 EMERGENCY VEHICLE! All others stop!");
} else if (lightColor === "Red") {
  console.log("🛑 STOP!");
  
  if (pedestrianWaiting) {
    console.log("🚶 Let pedestrians cross");
  }
} else if (lightColor === "Yellow") {
  console.log("⚠️ GET READY!");
  console.log("Slow down, light about to change");
} else if (lightColor === "Green") {
  console.log("✅ GO!");
  
  if (pedestrianWaiting) {
    console.log("⚠️ But watch for pedestrians");
  }
} else {
  console.log("❌ Invalid light color");
}

// 👉 Test: Red, Yellow, Green
// 👉 Add countdown timer
```

---

## 7. 🧠 Deep Understanding Check


### Basic Questions:
1. ❓ What's the difference between `==` and `===`?
2. ❓ What does the `%` operator do? Give an example.
3. ❓ What's the difference between `&&` and `||`?
4. ❓ How does `if-else if-else` work?
5. ❓ What happens if you use `=` instead of `===` in a condition?

### Intermediate Questions:
6. ❓ What's the output of: `console.log(5 > 3 && 10 < 5);`
7. ❓ Write code to check if a number is positive, negative, or zero
8. ❓ What's the difference between `x += 5` and `x = x + 5`?
9. ❓ Why should we always use braces `{}` with if statements?
10. ❓ What's a real-world scenario where you'd use `else if`?

### Advanced Questions:
11. ❓ Write an expression that's true only if age is between 18 and 60
12. ❓ What's the output of: `console.log("10" === 10);` and why?
13. ❓ How would you check if a number is divisible by both 3 and 5?
14. ❓ What's wrong with: `if (x = 5) { console.log("x is 5"); }`
15. ❓ Write code that gives discount based on total: >1000→20%, >500→10%, else→0%

> 👉 **He's learning properly** if he can explain these in his own words with examples

---

## 8. 🔥 Challenge Problems (For the eager student)

### Challenge 1: Triangle Type Identifier

```javascript
let side1 = 5, side2 = 5, side3 = 5;

// Triangle rules:
// Equilateral: all sides equal
// Isosceles: two sides equal
// Scalene: all sides different

// TODO: Write the code here
// HINT: Use multiple conditions

// Expected output:
// 5,5,5 → "Equilateral Triangle"
// 5,5,7 → "Isosceles Triangle"
// 3,4,5 → "Scalene Triangle"
```

### Challenge 2: Leap Year Checker

```javascript
let year = 2024;

// Leap year rules:
// Divisible by 4 AND (not divisible by 100 OR divisible by 400)

// TODO: Write the code here
// Test years: 2000 (leap), 1900 (not leap), 2024 (leap), 2023 (not)

// HINT: Use % operator and logical operators
```

### Challenge 3: Simple Calculator

```javascript
let num1 = 10;
let num2 = 5;
let operator = "+"; // Try: "+", "-", "*", "/", "%"

let result;

// TODO: Write calculator logic here
// Perform correct operation based on operator

// Expected:
// 10 + 5 = 15
// 10 - 5 = 5
// 10 * 5 = 50
// 10 / 5 = 2
// 10 % 5 = 0

// Bonus: Handle division by zero
```

### Challenge 4: Number Properties

```javascript
let number = 15;

// Check ALL properties of this number:
// 1. Is it positive?
// 2. Is it even or odd?
// 3. Is it divisible by 3?
// 4. Is it divisible by 5?
// 5. Is it a two-digit number?

// TODO: Write code that checks ALL and displays results
// Output format:
// "15 is positive"
// "15 is odd"
// "15 is divisible by 3"
// "15 is divisible by 5"
// "15 has 2 digits"
```

### Challenge 5: Rock Paper Scissors (Logic Part)

```javascript
let playerChoice = "rock";   // Try: "rock", "paper", "scissors"
let computerChoice = "paper"; // Try different values

let result;

// Rules:
// rock beats scissors
// scissors beats paper
// paper beats rock

// TODO: Write game logic to determine winner
// Output: "You win!", "Computer wins!", or "Tie!"

// HINT: Use nested if-else or multiple conditions
```

### Challenge 6: Electricity Bill Calculator

```javascript
let units = 350;

// Slab rates:
// First 100 units: ₹5 per unit
// Next 100 units: ₹7 per unit
// Next 100 units: ₹10 per unit
// Above 300 units: ₹15 per unit

let bill = 0;

// TODO: Calculate bill based on slabs
// Example: 350 units = (100*5) + (100*7) + (100*10) + (50*15)

// Bonus: Add fixed charge of ₹50 if bill > 500
// Bonus: Add 18% GST
```

### Challenge 7: Scholarship Eligibility

```javascript
let marks = 85;
let familyIncome = 250000; // Annual income in rupees
let isPhysicallyChallenged = false;
let category = "General"; // General, OBC, SC, ST

let scholarshipPercentage = 0;

// Scholarship rules:
// Marks >= 90 AND income < 2.5L → 100%
// Marks >= 80 AND income < 5L → 75%
// Marks >= 70 AND income < 8L → 50%
// SC/ST students with marks >= 60 → Additional 25%
// Physically challenged with marks >= 60 → Additional 25%

// TODO: Calculate final scholarship percentage

// Test cases:
// 95, 2L, General → 100%
// 85, 4L, SC → 75% + 25% = 100%
// 75, 6L, General → 50%
// 65, 10L, SC → 25% (only SC benefit)
```

---

## 9. 📊 Quick Reference Card

### Comparison Operators Table

| Operator | Meaning | Example | Result |
|----------|---------|---------|--------|
| `===` | Equal value & type | `5 === 5` | `true` |
| `!==` | Not equal value & type | `5 !== "5"` | `true` |
| `>` | Greater than | `10 > 5` | `true` |
| `<` | Less than | `10 < 5` | `false` |
| `>=` | Greater than or equal | `5 >= 5` | `true` |
| `<=` | Less than or equal | `5 <= 4` | `false` |

### Logical Operators Table

| Operator | Name | True when | Example |
|----------|------|-----------|---------|
| `&&` | AND | ALL conditions true | `age >= 18 && hasID` |
| `||` | OR | ANY condition true | `isVIP || isMember` |
| `!` | NOT | Opposite of condition | `!isBlocked` |

### Arithmetic Operators Table

| Operator | Operation | Example | Result |
|----------|-----------|---------|--------|
| `+` | Addition | `10 + 5` | `15` |
| `-` | Subtraction | `10 - 5` | `5` |
| `*` | Multiplication | `10 * 5` | `50` |
| `/` | Division | `10 / 5` | `2` |
| `%` | Modulus (Remainder) | `10 % 3` | `1` |

### Assignment Shorthand Table

| Shorthand | Meaning | Example (x=10) | Result |
|-----------|---------|----------------|--------|
| `+=` | Add and assign | `x += 5` | `15` |
| `-=` | Subtract and assign | `x -= 3` | `7` |
| `*=` | Multiply and assign | `x *= 2` | `20` |
| `/=` | Divide and assign | `x /= 2` | `5` |
| `%=` | Modulus and assign | `x %= 3` | `1` |

### Condition Structure Template

```javascript
// Single condition
if (condition) {
  // code runs if condition is true
}

// Two paths
if (condition) {
  // runs if true
} else {
  // runs if false
}

// Multiple paths
if (condition1) {
  // runs if condition1 is true
} else if (condition2) {
  // runs if condition1 is false AND condition2 is true
} else {
  // runs if all conditions are false
}

// Nested conditions
if (outerCondition) {
  if (innerCondition) {
    // runs if both are true
  }
}
```

---

## 10. ✅ When to Move Next

**Only move to FUNCTIONS when he can:**

### Basic Requirements:
- ✅ Write `if-else` conditions without copying examples
- ✅ Use `===` and `!==` correctly every time
- ✅ Combine conditions with `&&` and `||`
- ✅ Solve the 7 practice tasks independently
- ✅ Explain what his code does in plain English

### Intermediate Requirements:
- ✅ Fix broken conditions (debugging)
- ✅ Create nested conditions when needed
- ✅ Handle edge cases (zero, negative numbers, empty strings)
- ✅ Use modulus operator `%` confidently

### Advanced Check (Optional):
- ✅ Complete at least 3 challenge problems
- ✅ Explain why `==` is dangerous
- ✅ Write conditions without looking at reference
- ✅ Help another student understand a concept


```javascript
// Copy this and have him fill it out
console.log("=== MY READINESS CHECKLIST ===");
console.log("I understand operators: [YES/NO]");
console.log("I understand conditions: [YES/NO]");
console.log("I can use if-else: [YES/NO]");
console.log("I can use logical operators: [YES/NO]");
console.log("I solved all 7 tasks: [YES/NO]");
console.log("I can explain my code: [YES/NO]");
console.log("================================");
```

> 🎯 **When ALL boxes are checked → Ready for Functions!**

---

## 🔥 Final Motivation

> **"Variables store data. Conditions make decisions. Together, they create logic."**

> **"Every app you use - Instagram, Swiggy, Netflix, Spotify - runs on these same concepts."**

> **"You're not just learning syntax. You're learning how to THINK like a programmer."**

> **"The if statement is your first step toward building intelligent applications."**

---

## 🧭 NEXT LESSON PREVIEW

### 👉 FUNCTIONS (VERY POWERFUL – reusable logic)

**What you'll learn:**
- 📦 Write code once, use many times
- 🔄 Avoid repetition (DRY principle - Don't Repeat Yourself)
- 🛠️ Build real app features
- 🎯 Create reusable building blocks

**Why it matters:**
```javascript
// WITHOUT functions (what you know now)
let price1 = 100, tax1 = price1 * 0.18;
let price2 = 200, tax2 = price2 * 0.18;
let price3 = 150, tax3 = price3 * 0.18;
// Repetitive! 3 times same code!

// WITH functions (what you'll learn)
function calculateTax(price) {
  return price *