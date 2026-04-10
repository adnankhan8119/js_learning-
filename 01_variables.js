// ============================================
// 2. What is a Variable? (Deep Understanding)
// ============================================
// A variable is a named memory location in the computer.
//
// Simple version:
// A variable is a container that stores data for later use.
//
// 🧩 Real Life Analogy:
// Imagine your kitchen with jars labeled:
// - Sugar
// - Salt
// - Tea
//
// 👉 The label = variable name
// 👉 The content = value

// 💻 In JavaScript:
let name = "Rahul";
// name → label
// "Rahul" → value
// = → assignment operator

// ============================================
// 3. How Variables Actually Work (Behind the Scenes)
// ============================================
// When you write:
let age = 25;
//
// JavaScript does:
// 1. Reserve memory
// 2. Store value 25
// 3. Link it with name "age"

// ============================================
// 4. Types of Variable Declarations
// ============================================

// ✅ 1. let (Modern & flexible)
let score = 10;
score = 20; // ✅ value can change - use when data is dynamic
console.log("Score:", score);

// ✅ 2. const (Constant - use by default)
const pi = 3.14;
// pi = 3.15;  // ❌ Error: cannot reassign - try uncommenting!

// ⚠️ Important exception with const objects:
const user = { name: "A" };
user.name = "B"; // ✅ allowed! Object content can change
console.log("User:", user);
// ❌ But you CANNOT do: user = { name: "C" };

// ❌ 3. var (Old - avoid)
var x = 10; // Has scope issues - not used in modern code

// ============================================
// 5. Naming Rules (Important!)
// ============================================

// ✅ Allowed:
let userName = "Amit";
let _count = 10;
let $price = 99;

// ❌ Not allowed (try uncommenting to see errors):
// let 1name = "A";     // starts with number
// let user-name = "";  // dash not allowed

// 🎯 Best Practice - use camelCase:
let userAge = 25;
let totalPrice = 100;

// ============================================
// 6. Data Types (Core Foundation)
// ============================================

// 🔤 String (Text)
let studentName = "Rahul"; // always in quotes

// 🔢 Number
let studentAge = 25;
let productPrice = 99.99;

// 🔘 Boolean (true/false)
let isLoggedIn = true;

// 📋 Array (Ordered list)
let fruits = ["apple", "banana", "mango"];
console.log("Fruits:", fruits);
console.log("First fruit:", fruits[0]);

// 🧱 Object (Real-world structure - MOST IMPORTANT for React)
let userProfile = {
  name: "Rahul",
  age: 25,
};
console.log("User Profile:", userProfile);
console.log("Name:", userProfile.name);

// ============================================
// 7. Let's Build Something REAL
// ============================================
// 👨‍💻 E-commerce Product Example:

const productName = "iPhone 14";
let price = 70000;
const inStock = true;

const product = {
  name: "iPhone 14",
  price: 70000,
  brand: "Apple",
};

console.log("Product:", product);

// ============================================
// 8. Common Beginner Mistakes
// ============================================

// ❌ Missing quotes:
// let name = Rahul;  // Error!

// ✅ Fix:
let correctName = "Rahul";

// ❌ String vs Number confusion:
let ageAsString = "25"; // This is a STRING, not a number!

// ❌ Using var (just don't)

// ============================================
// 9. 🎮 YOUR TURN - PRACTICE
// ============================================
// Create your own Profile System:

// TODO: Uncomment and fill in YOUR values:
// const username = "your_name";
// let followers = 0;
// const isVerified = true;

// const profile = {
//   username: "your_name",
//   followers: 0,
//   bio: "Learning React 🚀"
// };

// console.log(profile);

// ============================================
// 10. ✅ Deep Understanding Check
// ============================================
// Answer these in your head or to your teacher:
//
// 1. What is a variable?
// 2. Why not always use let?
// 3. What's the difference between array & object?
// 4. Can a const object change its content?
//
// 👉 If you can answer → you're learning properly!

// ============================================
// 11. 🔥 Quick Practice Exercises
// ============================================

// Exercise 1: Create a variable for your favorite movie
// TODO: Write code here

// Exercise 2: Create an object for a book (title, author, year)
// TODO: Write code here

// Exercise 3: Create an array of 3 hobbies
// TODO: Write code here

// Exercise 4: Change a let variable value
// TODO: Write code here

// ============================================
// 🧠 REMEMBER:
// "Coding is not about remembering syntax.
//  It's about understanding behavior."
// ============================================

// 🚀 When you've done all exercises and understood everything,
//    tell your teacher: "Variables Mastered"
//
// Then move to NEXT LESSON: Operators + Conditions
// ============================================
