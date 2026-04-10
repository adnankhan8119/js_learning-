# 🟡 JAVASCRIPT COURSE – PART 5
## 📦 ARRAYS & 🧱 OBJECTS (DEEP + REAL WORLD)

> 🎯 **Goal:** Master the two most important data structures in JavaScript
> 👨‍💻 **Prerequisite:** Variables + Loops mastered

---

## Table of Contents

1. [Why This Topic is CRITICAL](#1-why-this-topic-is-critical)
2. [ARRAYS - The Basics](#2-arrays-the-basics)
3. [Array Index System](#3-array-index-system-very-important)
4. [Important Array Methods](#4-important-array-methods)
5. [Looping Through Arrays](#5-looping-through-arrays)
6. [OBJECTS - The Basics](#6-objects-the-basics)
7. [Working with Objects](#7-working-with-objects)
8. [ARRAY OF OBJECTS (Most Important)](#8-array-of-objects-very-important)
9. [Modern Array Methods (VERY POWERFUL)](#9-modern-array-methods-very-powerful)
10. [Real-World Examples](#10-real-world-examples-important)
11. [Common Mistakes](#11-common-mistakes-️-avoid-these)
12. [Practice Tasks](#12-️-practice-tasks-very-important)
13. [Challenge Problems](#13-🔥-challenge-problems)
14. [Deep Understanding Check](#14-️-deep-understanding-check)
15. [Quick Reference Card](#15-📊-quick-reference-card)
16. [When to Move Next](#16-✅-when-to-move-next)

---

## 1. Why This Topic is CRITICAL

### The Problem: Simple Variables Aren't Enough

In real apps, data is NOT simple like this:

```javascript
let name = "Rahul";
let age = 25;
let city = "Ahmedabad";
// What if we have 1000 users? 1000 variables? IMPOSSIBLE!




Here's the **COMPLETE Part 5** in MDX format - ARRAYS & OBJECTS from zero to hero:

```mdx
# 🟡 JAVASCRIPT COURSE – PART 5
## 📦 ARRAYS & 🧱 OBJECTS (DEEP + REAL WORLD)

> 🎯 **Goal:** Master the two most important data structures in JavaScript
> 👨‍💻 **Prerequisite:** Variables + Loops mastered

---

## Table of Contents

1. [Why This Topic is CRITICAL](#1-why-this-topic-is-critical)
2. [ARRAYS - The Basics](#2-arrays-the-basics)
3. [Array Index System](#3-array-index-system-very-important)
4. [Important Array Methods](#4-important-array-methods)
5. [Looping Through Arrays](#5-looping-through-arrays)
6. [OBJECTS - The Basics](#6-objects-the-basics)
7. [Working with Objects](#7-working-with-objects)
8. [ARRAY OF OBJECTS (Most Important)](#8-array-of-objects-very-important)
9. [Modern Array Methods (VERY POWERFUL)](#9-modern-array-methods-very-powerful)
10. [Real-World Examples](#10-real-world-examples-important)
11. [Common Mistakes](#11-common-mistakes-️-avoid-these)
12. [Practice Tasks](#12-️-practice-tasks-very-important)
13. [Challenge Problems](#13-🔥-challenge-problems)
14. [Deep Understanding Check](#14-️-deep-understanding-check)
15. [Quick Reference Card](#15-📊-quick-reference-card)
16. [When to Move Next](#16-✅-when-to-move-next)

---

## 1. Why This Topic is CRITICAL

### The Problem: Simple Variables Aren't Enough

In real apps, data is NOT simple like this:

```javascript
let name = "Rahul";
let age = 25;
let city = "Ahmedabad";
// What if we have 1000 users? 1000 variables? IMPOSSIBLE!
```

### Real-World Data Looks Like This:

**Shopping Cart:**
```javascript
// Not like this ❌
let item1 = "Shoes";
let item2 = "T-shirt";
let item3 = "Watch";
// 100 items = 100 variables? NO!

// Like this ✅
let cart = ["Shoes", "T-shirt", "Watch", "Cap", "Jeans", ...];
// One variable holds everything!
```

**User Profile:**
```javascript
// Not like this ❌
let userName = "Rahul";
let userAge = 25;
let userCity = "Mumbai";
let userEmail = "rahul@email.com";

// Like this ✅
let user = {
  name: "Rahul",
  age: 25,
  city: "Mumbai",
  email: "rahul@email.com"
};
// One variable holds all related data!
```

**Users List (API Response):**
```javascript
let users = [
  { name: "Rahul", age: 25, city: "Mumbai" },
  { name: "Priya", age: 22, city: "Delhi" },
  { name: "Amit", age: 30, city: "Bangalore" },
  // Thousands of users in one array!
];
```

### Why This is CRITICAL for React

```jsx
// React components ALWAYS use arrays and objects
function UserList() {
  const [users, setUsers] = useState([]); // Array of objects
  
  return (
    <div>
      {users.map(user => (  // map() method
        <UserCard key={user.id} data={user} />  // Object passed as prop
      ))}
    </div>
  );
}
```

> 💡 **If you understand arrays & objects, you unlock 70% of JavaScript and 90% of React!**

---

## 2. ARRAYS (The Basics)

### 💡 Definition

> **An array is a collection of multiple values stored in a single variable**

Think of an array as:
- 📋 A numbered list
- 🚃 A train with multiple compartments
- 📚 A bookshelf with many books

### Creating Arrays

```javascript
// Empty array
let emptyArray = [];

// Array of strings
let fruits = ["apple", "banana", "mango", "orange"];

// Array of numbers
let numbers = [10, 20, 30, 40, 50];

// Array of mixed types (possible but not common)
let mixed = ["Rahul", 25, true, null];

// Array with different data types
let student = ["Rahul", 25, ["Math", "Science"], { grade: "A" }];
```

### Visual Representation

```
Array: fruits = ["apple", "banana", "mango", "orange"]

Index:      0         1         2         3
           ↓         ↓         ↓         ↓
Value:   "apple"  "banana"  "mango"  "orange"
```

### Accessing Array Elements

```javascript
let fruits = ["apple", "banana", "mango", "orange"];

console.log(fruits[0]);  // "apple"
console.log(fruits[1]);  // "banana"
console.log(fruits[2]);  // "mango"
console.log(fruits[3]);  // "orange"
console.log(fruits[4]);  // undefined (doesn't exist)

// Get last element dynamically
console.log(fruits[fruits.length - 1]);  // "orange"
```

### Array Properties

```javascript
let fruits = ["apple", "banana", "mango"];

// length property - how many items
console.log(fruits.length);  // 3

// Check if array
console.log(Array.isArray(fruits));  // true
console.log(Array.isArray("hello")); // false
```

---

## 3. Array Index System (VERY IMPORTANT)

### Understanding Indexes

```javascript
let colors = ["red", "blue", "green", "yellow", "purple"];

// Index positions:
// "red"    → index 0
// "blue"   → index 1
// "green"  → index 2
// "yellow" → index 3
// "purple" → index 4

console.log(colors[0]);  // "red"
console.log(colors[2]);  // "green"
console.log(colors[4]);  // "purple"
```

### Modifying Array Elements

```javascript
let fruits = ["apple", "banana", "mango"];

// Change existing element
fruits[1] = "blueberry";
console.log(fruits);  // ["apple", "blueberry", "mango"]

// Add at specific index
fruits[3] = "orange";
console.log(fruits);  // ["apple", "blueberry", "mango", "orange"]

// Add at non-sequential index (creates empty slots)
fruits[5] = "grape";
console.log(fruits);  // ["apple", "blueberry", "mango", "orange", empty, "grape"]
console.log(fruits[4]);  // undefined
```

### The Index Trap (Common Mistake)

```javascript
let fruits = ["apple", "banana", "mango"];

// ❌ WRONG - off by one error
for(let i = 1; i <= fruits.length; i++) {
  console.log(fruits[i]);  // banana, mango, undefined
}

// ✅ CORRECT
for(let i = 0; i < fruits.length; i++) {
  console.log(fruits[i]);  // apple, banana, mango
}
```

---

## 4. Important Array Methods

### Adding Items

```javascript
let fruits = ["apple", "banana"];

// push() - add to END
fruits.push("orange");
console.log(fruits);  // ["apple", "banana", "orange"]

// push() returns new length
let newLength = fruits.push("mango");
console.log(newLength);  // 4

// unshift() - add to START
fruits.unshift("grape");
console.log(fruits);  // ["grape", "apple", "banana", "orange", "mango"]
```

### Removing Items

```javascript
let fruits = ["apple", "banana", "mango", "orange", "grape"];

// pop() - remove from END (returns removed item)
let last = fruits.pop();
console.log(last);      // "grape"
console.log(fruits);    // ["apple", "banana", "mango", "orange"]

// shift() - remove from START (returns removed item)
let first = fruits.shift();
console.log(first);     // "apple"
console.log(fruits);    // ["banana", "mango", "orange"]
```

### Other Useful Methods

```javascript
let fruits = ["apple", "banana", "mango", "apple"];

// indexOf() - find position
console.log(fruits.indexOf("banana"));  // 1
console.log(fruits.indexOf("grape"));   // -1 (not found)
console.log(fruits.indexOf("apple"));   // 0 (first occurrence)

// lastIndexOf() - find from end
console.log(fruits.lastIndexOf("apple"));  // 3

// includes() - check if exists
console.log(fruits.includes("mango"));    // true
console.log(fruits.includes("grape"));    // false

// join() - convert to string
console.log(fruits.join(" - "));  // "banana - mango - apple"

// slice() - copy portion (doesn't modify original)
let citrus = ["lemon", "lime", "orange", "grapefruit"];
let sliced = citrus.slice(1, 3);
console.log(sliced);  // ["lime", "orange"]
console.log(citrus);  // unchanged

// splice() - add/remove anywhere (modifies original)
let numbers = [1, 2, 3, 4, 5];
numbers.splice(2, 1);  // remove 1 item at index 2
console.log(numbers);  // [1, 2, 4, 5]

numbers.splice(2, 0, 3);  // add 3 at index 2
console.log(numbers);  // [1, 2, 3, 4, 5]

// concat() - merge arrays
let arr1 = [1, 2];
let arr2 = [3, 4];
let merged = arr1.concat(arr2);
console.log(merged);  // [1, 2, 3, 4]
```

### Complete Example: Todo List

```javascript
let todos = [];

// Add tasks
todos.push("Learn JavaScript");
todos.push("Build a project");
todos.push("Practice coding");

console.log("All todos:", todos);

// Complete a task (remove)
let completed = todos.shift();
console.log("Completed:", completed);
console.log("Remaining:", todos);

// Check if task exists
if(todos.includes("Build a project")) {
  console.log("Task is still pending");
}

// Get task position
let position = todos.indexOf("Practice coding");
console.log("Practice coding is at index:", position);
```

---

## 5. Looping Through Arrays

### Traditional for Loop

```javascript
let fruits = ["apple", "banana", "mango", "orange"];

for(let i = 0; i < fruits.length; i++) {
  console.log(`Fruit ${i + 1}: ${fruits[i]}`);
}
// Output:
// Fruit 1: apple
// Fruit 2: banana
// Fruit 3: mango
// Fruit 4: orange
```

### for...of Loop (Modern, cleaner)

```javascript
let fruits = ["apple", "banana", "mango", "orange"];

for(let fruit of fruits) {
  console.log(fruit);
}
// Output:
// apple
// banana
// mango
// orange

// With index using entries()
for(let [index, fruit] of fruits.entries()) {
  console.log(`${index}: ${fruit}`);
}
// Output:
// 0: apple
// 1: banana
// 2: mango
// 3: orange
```

### forEach() Method (Functional approach)

```javascript
let fruits = ["apple", "banana", "mango", "orange"];

fruits.forEach(function(fruit) {
  console.log(fruit);
});

// With arrow function (cleaner)
fruits.forEach(fruit => console.log(fruit));

// With index
fruits.forEach((fruit, index) => {
  console.log(`${index}: ${fruit}`);
});
```

### Comparison of Looping Methods

```javascript
let scores = [85, 92, 78, 90, 88];

// Method 1: Traditional for loop
for(let i = 0; i < scores.length; i++) {
  console.log(scores[i]);
}

// Method 2: for...of loop
for(let score of scores) {
  console.log(score);
}

// Method 3: forEach
scores.forEach(score => console.log(score));

// When to use which:
// for loop - need index, need to modify array, need to break
// for...of - simple iteration, don't need index
// forEach - functional style, chain with other methods
```

---

## 6. OBJECTS (The Basics)

### 💡 Definition

> **An object is a collection of key-value pairs (properties)**

Think of an object as:
- 🏷️ A real-world entity with attributes
- 📇 A contact card with name, phone, email
- 🚗 A car with make, model, color

### Creating Objects

```javascript
// Empty object
let emptyObj = {};

// Object literal (most common)
let user = {
  name: "Rahul",
  age: 25,
  city: "Ahmedabad",
  isStudent: true
};

// Object with different value types
let person = {
  name: "Priya",
  age: 22,
  hobbies: ["reading", "music", "coding"],  // array as value
  address: {  // nested object
    street: "MG Road",
    city: "Delhi",
    pincode: 110001
  },
  isActive: true
};
```

### Visual Representation

```
Object: user = {
  name: "Rahul",
  age: 25,
  city: "Ahmedabad"
}

Key     →     Value
↓             ↓
name    →   "Rahul"
age     →   25
city    →   "Ahmedabad"
```

### Accessing Object Properties

```javascript
let user = {
  name: "Rahul",
  age: 25,
  city: "Mumbai"
};

// Dot notation (most common, preferred)
console.log(user.name);   // "Rahul"
console.log(user.age);    // 25
console.log(user.city);   // "Mumbai"

// Bracket notation (useful for dynamic keys)
console.log(user["name"]);  // "Rahul"
console.log(user["age"]);   // 25

// Bracket notation with variable
let key = "city";
console.log(user[key]);  // "Mumbai"

// Access nested properties
let student = {
  name: "Rahul",
  marks: {
    math: 85,
    science: 90,
    english: 78
  }
};
console.log(student.marks.math);     // 85
console.log(student["marks"]["science"]); // 90
```

### Adding/Updating Properties

```javascript
let user = {
  name: "Rahul",
  age: 25
};

// Add new property
user.city = "Mumbai";
user["email"] = "rahul@email.com";
console.log(user);
// { name: "Rahul", age: 25, city: "Mumbai", email: "rahul@email.com" }

// Update existing property
user.age = 26;
user["name"] = "Rahul Sharma";
console.log(user);
// { name: "Rahul Sharma", age: 26, city: "Mumbai", email: "rahul@email.com" }

// Delete property
delete user.email;
console.log(user);
// { name: "Rahul Sharma", age: 26, city: "Mumbai" }
```

### Object Methods

```javascript
let user = {
  name: "Rahul",
  age: 25,
  city: "Mumbai"
};

// Get all keys
console.log(Object.keys(user));   // ["name", "age", "city"]

// Get all values
console.log(Object.values(user)); // ["Rahul", 25, "Mumbai"]

// Get all key-value pairs
console.log(Object.entries(user));
// [["name", "Rahul"], ["age", 25], ["city", "Mumbai"]]

// Check if property exists
console.log(user.hasOwnProperty("name"));  // true
console.log("age" in user);                // true
console.log("email" in user);              // false
```

---

## 7. Working with Objects

### Looping Through Objects

```javascript
let user = {
  name: "Rahul",
  age: 25,
  city: "Mumbai"
};

// Method 1: for...in loop
for(let key in user) {
  console.log(`${key}: ${user[key]}`);
}
// Output:
// name: Rahul
// age: 25
// city: Mumbai

// Method 2: Object.keys() with forEach
Object.keys(user).forEach(key => {
  console.log(`${key}: ${user[key]}`);
});

// Method 3: Object.entries() (most useful)
for(let [key, value] of Object.entries(user)) {
  console.log(`${key} = ${value}`);
}
```

### Object Destructuring (Modern JavaScript)

```javascript
let user = {
  name: "Rahul",
  age: 25,
  city: "Mumbai",
  email: "rahul@email.com"
};

// Old way
// let name = user.name;
// let age = user.age;

// New way (destructuring)
let { name, age, city } = user;
console.log(name);  // "Rahul"
console.log(age);   // 25
console.log(city);  // "Mumbai"

// Rename variables
let { name: userName, age: userAge } = user;
console.log(userName);  // "Rahul"
console.log(userAge);   // 25

// Default values
let { country = "India" } = user;
console.log(country);  // "India"

// Nested destructuring
let student = {
  name: "Rahul",
  marks: {
    math: 85,
    science: 90
  }
};
let { marks: { math, science } } = student;
console.log(math);     // 85
console.log(science);  // 90
```

### Spread Operator with Objects

```javascript
let user = {
  name: "Rahul",
  age: 25,
  city: "Mumbai"
};

// Copy object
let copy = { ...user };
console.log(copy);  // { name: "Rahul", age: 25, city: "Mumbai" }

// Merge objects
let details = { email: "rahul@email.com", phone: "1234567890" };
let complete = { ...user, ...details };
console.log(complete);
// { name: "Rahul", age: 25, city: "Mumbai", email: "rahul@email.com", phone: "1234567890" }

// Update properties (immutably)
let updated = { ...user, age: 26 };
console.log(updated);  // { name: "Rahul", age: 26, city: "Mumbai" }
console.log(user);     // unchanged { name: "Rahul", age: 25, city: "Mumbai" }
```

---

## 8. ARRAY OF OBJECTS (VERY IMPORTANT)

### Why This is CRITICAL

> **This is how REAL apps store and manage data**

```javascript
// API response from Twitter
let tweets = [
  { id: 1, user: "Rahul", text: "Hello Twitter!", likes: 120 },
  { id: 2, user: "Priya", text: "Learning JavaScript", likes: 45 },
  { id: 3, user: "Amit", text: "React is awesome!", likes: 89 }
];

// API response from e-commerce
let products = [
  { id: 1, name: "iPhone", price: 70000, inStock: true },
  { id: 2, name: "Samsung", price: 60000, inStock: false },
  { id: 3, name: "Google Pixel", price: 65000, inStock: true }
];

// API response from food delivery
let orders = [
  { id: 101, customer: "Rahul", items: ["Pizza", "Coke"], total: 450 },
  { id: 102, customer: "Priya", items: ["Burger", "Fries"], total: 250 },
  { id: 103, customer: "Amit", items: ["Pasta"], total: 300 }
];
```

### Creating Array of Objects

```javascript
// Method 1: Direct declaration
let users = [
  { name: "Rahul", age: 25 },
  { name: "Priya", age: 22 },
  { name: "Amit", age: 30 }
];

// Method 2: Building dynamically
let products = [];
products.push({ id: 1, name: "Laptop", price: 50000 });
products.push({ id: 2, name: "Mouse", price: 1000 });
products.push({ id: 3, name: "Keyboard", price: 2000 });

// Method 3: Using loops
let students = [];
for(let i = 1; i <= 5; i++) {
  students.push({
    id: i,
    name: `Student ${i}`,
    grade: Math.floor(Math.random() * 40) + 60  // random grade 60-100
  });
}
```

### Accessing Data in Array of Objects

```javascript
let users = [
  { name: "Rahul", age: 25, city: "Mumbai" },
  { name: "Priya", age: 22, city: "Delhi" },
  { name: "Amit", age: 30, city: "Bangalore" }
];

// Access entire array
console.log(users);  // all users

// Access first user
console.log(users[0]);  // { name: "Rahul", age: 25, city: "Mumbai" }

// Access specific property of first user
console.log(users[0].name);  // "Rahul"
console.log(users[0]["age"]); // 25

// Access all names
console.log(users[0].name);  // "Rahul"
console.log(users[1].name);  // "Priya"
console.log(users[2].name);  // "Amit"
```

### Looping Through Array of Objects

```javascript
let products = [
  { name: "Laptop", price: 50000, brand: "Dell" },
  { name: "Mouse", price: 1000, brand: "Logitech" },
  { name: "Keyboard", price: 2000, brand: "HP" }
];

// Method 1: for loop
for(let i = 0; i < products.length; i++) {
  console.log(`${products[i].name}: ₹${products[i].price}`);
}

// Method 2: for...of (cleaner)
for(let product of products) {
  console.log(`${product.name} by ${product.brand}`);
}

// Method 3: forEach
products.forEach(product => {
  console.log(`Price of ${product.name}: ₹${product.price}`);
});

// Method 4: Access and display all properties
products.forEach(product => {
  console.log("\nProduct Details:");
  for(let key in product) {
    console.log(`${key}: ${product[key]}`);
  }
});
```

### Modifying Array of Objects

```javascript
let users = [
  { id: 1, name: "Rahul", age: 25 },
  { id: 2, name: "Priya", age: 22 },
  { id: 3, name: "Amit", age: 30 }
];

// Update a user's age
users[0].age = 26;
console.log(users[0]);  // { id: 1, name: "Rahul", age: 26 }

// Add new property to all users
users.forEach(user => {
  user.isActive = true;
});
console.log(users);
// [
//   { id: 1, name: "Rahul", age: 26, isActive: true },
//   { id: 2, name: "Priya", age: 22, isActive: true },
//   { id: 3, name: "Amit", age: 30, isActive: true }
// ]

// Add new user
users.push({ id: 4, name: "Neha", age: 28, isActive: true });

// Remove user by id
let idToRemove = 2;
users = users.filter(user => user.id !== idToRemove);
console.log(users);  // User with id 2 removed

// Update user by id
let userId = 3;
let index = users.findIndex(user => user.id === userId);
if(index !== -1) {
  users[index].name = "Amit Kumar";
}
```

---

## 9. Modern Array Methods (VERY POWERFUL)

### 🔄 map() - Transform Every Element (MOST IMPORTANT for React)

```javascript
let numbers = [1, 2, 3, 4, 5];

// Double each number
let doubled = numbers.map(num => num * 2);
console.log(doubled);  // [2, 4, 6, 8, 10]

// Convert to strings
let strings = numbers.map(num => `Number ${num}`);
console.log(strings);  // ["Number 1", "Number 2", "Number 3", "Number 4", "Number 5"]

// Extract specific property from objects
let users = [
  { name: "Rahul", age: 25 },
  { name: "Priya", age: 22 },
  { name: "Amit", age: 30 }
];
let names = users.map(user => user.name);
console.log(names);  // ["Rahul", "Priya", "Amit"]

// Add new property
let withEmail = users.map(user => ({
  ...user,
  email: `${user.name.toLowerCase()}@email.com`
}));
console.log(withEmail);

// React example (very common)
function UserList({ users }) {
  return (
    <div>
      {users.map(user => (
        <UserCard key={user.id} user={user} />
      ))}
    </div>
  );
}
```

### 🔍 filter() - Select Elements Based on Condition

```javascript
let numbers = [10, 25, 30, 45, 50, 65];

// Filter numbers greater than 30
let bigNumbers = numbers.filter(num => num > 30);
console.log(bigNumbers);  // [45, 50, 65]

// Filter even numbers
let evens = numbers.filter(num => num % 2 === 0);
console.log(evens);  // [10, 30, 50]

// Filter objects
let products = [
  { name: "Laptop", price: 50000, inStock: true },
  { name: "Mouse", price: 1000, inStock: true },
  { name: "Keyboard", price: 2000, inStock: false },
  { name: "Monitor", price: 15000, inStock: true }
];

let inStockProducts = products.filter(product => product.inStock);
console.log(inStockProducts);
// Only products with inStock: true

let expensiveProducts = products.filter(product => product.price > 10000);
console.log(expensiveProducts);
// [{ name: "Laptop", price: 50000 }, { name: "Monitor", price: 15000 }]

// Multiple conditions
let affordableInStock = products.filter(product => 
  product.price < 10000 && product.inStock
);
console.log(affordableInStock);  // [{ name: "Mouse", price: 1000 }]
```

### 🔍 find() - Find First Matching Element

```javascript
let users = [
  { id: 1, name: "Rahul", age: 25 },
  { id: 2, name: "Priya", age: 22 },
  { id: 3, name: "Amit", age: 30 }
];

// Find user with id = 2
let user = users.find(user => user.id === 2);
console.log(user);  // { id: 2, name: "Priya", age: 22 }

// Find first user over 25
let older = users.find(user => user.age > 25);
console.log(older);  // { id: 3, name: "Amit", age: 30 }

// Find by name
let rahul = users.find(user => user.name === "Rahul");
console.log(rahul);  // { id: 1, name: "Rahul", age: 25 }
```

### 🔍 some() - Check if ANY Element Matches

```javascript
let numbers = [1, 2, 3, 4, 5];

// Check if any number is greater than 4
let hasBigNumber = numbers.some(num => num > 4);
console.log(hasBigNumber);  // true

// Check if any number is negative
let hasNegative = numbers.some(num => num < 0);
console.log(hasNegative);  // false

// Check if any product is expensive
let products = [
  { name: "Mouse", price: 1000 },
  { name: "Keyboard", price: 2000 },
  { name: "Laptop", price: 50000 }
];
let hasExpensive = products.some(product => product.price > 30000);
console.log(hasExpensive);  // true
```

### 🔍 every() - Check if ALL Elements Match

```javascript
let numbers = [2, 4, 6, 8, 10];

// Check if all numbers are even
let allEven = numbers.every(num => num % 2 === 0);
console.log(allEven);  // true

// Check if all numbers are greater than 5
let allBig = numbers.every(num => num > 5);
console.log(allBig);  // false (2 and 4 are not)

// Check if all products are in stock
let products = [
  { name: "Mouse", inStock: true },
  { name: "Keyboard", inStock: true },
  { name: "Monitor", inStock: true }
];
let allInStock = products.every(product => product.inStock);
console.log(allInStock);  // true
```

### ➕ reduce() - Accumulate Values (Advanced)

```javascript
let numbers = [1, 2, 3, 4, 5];

// Sum all numbers
let sum = numbers.reduce((acc, curr) => acc + curr, 0);
console.log(sum);  // 15

// Product of all numbers
let product = numbers.reduce((acc, curr) => acc * curr, 1);
console.log(product);  // 120

// Find maximum
let max = numbers.reduce((acc, curr) => acc > curr ? acc : curr);
console.log(max);  // 5

// Sum of object property
let products = [
  { name: "Laptop", price: 50000 },
  { name: "Mouse", price: 1000 },
  { name: "Keyboard", price: 2000 }
];
let totalPrice = products.reduce((acc, product) => acc + product.price, 0);
console.log(totalPrice);  // 53000

// Group by category (advanced)
let fruits = ["apple", "banana", "apple", "orange", "banana", "apple"];
let count = fruits.reduce((acc, fruit) => {
  acc[fruit] = (acc[fruit] || 0) + 1;
  return acc;
}, {});
console.log(count);  // { apple: 3, banana: 2, orange: 1 }
```

### 🔄 Chaining Array Methods

```javascript
let products = [
  { name: "Laptop", price: 50000, category: "electronics" },
  { name: "Mouse", price: 1000, category: "electronics" },
  { name: "Shirt", price: 1500, category: "clothing" },
  { name: "Jeans", price: 2000, category: "clothing" },
  { name: "Phone", price: 30000, category: "electronics" }
];

// Get all electronics under 20000
let cheapElectronics = products
  .filter(product => product.category === "electronics")
  .filter(product => product.price < 20000)
  .map(product => product.name);

console.log(cheapElectronics);  // ["Mouse"]

// Get total of all electronics
let electronicsTotal = products
  .filter(product => product.category === "electronics")
  .reduce((acc, product) => acc + product.price, 0);

console.log(electronicsTotal);  // 81000

// Get all product names in uppercase
let productNames = products
  .map(product => product.name.toUpperCase());

console.log(productNames);  // ["LAPTOP", "MOUSE", "SHIRT", "JEANS", "PHONE"]
```

---

## 10. Real-World Examples (Important)

### 🛒 Example 1: Complete E-commerce Cart System

```javascript
// Product database
let products = [
  { id: 1, name: "iPhone 14", price: 70000, category: "electronics", inStock: true },
  { id: 2, name: "Samsung TV", price: 45000, category: "electronics", inStock: true },
  { id: 3, name: "Nike Shoes", price: 5000, category: "footwear", inStock: false },
  { id: 4, name: "Levi's Jeans", price: 3000, category: "clothing", inStock: true },
  { id: 5, name: "Apple Watch", price: 35000, category: "electronics", inStock: true }
];

// Shopping cart
let cart = [];

// Add to cart
function addToCart(productId, quantity = 1) {
  let product = products.find(p => p.id === productId);
  if(product && product.inStock) {
    let cartItem = cart.find(item => item.id === productId);
    if(cartItem) {
      cartItem.quantity += quantity;
    } else {
      cart.push({
        id: product.id,
        name: product.name,
        price: product.price,
        quantity: quantity
      });
    }
    console.log(`✅ Added ${quantity} x ${product.name} to cart`);
  } else {
    console.log(`❌ ${product.name} is out of stock`);
  }
}

// Remove from cart
function removeFromCart(productId) {
  let index = cart.findIndex(item => item.id === productId);
  if(index !== -1) {
    let removed = cart.splice(index, 1)[0];
    console.log(`🗑️ Removed ${removed.name} from cart`);
  }
}

// Update quantity
function updateQuantity(productId, quantity) {
  let item = cart.find(item => item.id === productId);
  if(item) {
    if(quantity <= 0) {
      removeFromCart(productId);
    } else {
      item.quantity = quantity;
      console.log(`🔄 Updated ${item.name} quantity to ${quantity}`);
    }
  }
}

// Calculate total
function calculateTotal() {
  let total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  return total;
}

// Apply discount
function applyDiscount(total) {
  if(total > 50000) return total * 0.9;  // 10% off
  if(total > 20000) return total * 0.95; // 5% off
  return total;
}

// View cart
function viewCart() {
  console.log("\n🛒 YOUR CART:");
  if(cart.length === 0) {
    console.log("Cart is empty");
    return;
  }
  
  cart.forEach(item => {
    console.log(`${item.name} x ${item.quantity} = ₹${item.price * item.quantity}`);
  });
  
  let subtotal = calculateTotal();
  let finalTotal = applyDiscount(subtotal);
  let discount = subtotal - finalTotal;
  
  console.log(`\nSubtotal: ₹${subtotal}`);
  if(discount > 0) console.log(`Discount: -₹${discount}`);
  console.log(`Total: ₹${finalTotal}`);
}

// Demo
addToCart(1, 1);  // iPhone
addToCart(5, 2);  // Apple Watch
addToCart(3, 1);  // Nike Shoes (out of stock)
viewCart();
updateQuantity(5, 1);
viewCart();
```

### 👤 Example 2: User Management System

```javascript
let users = [
  { id: 1, name: "Rahul", email: "rahul@email.com", age: 25, city: "Mumbai", isActive: true },
  { id: 2, name: "Priya", email: "priya@email.com", age: 22, city: "Delhi", isActive: true },
  { id: 3, name: "Amit", email: "amit@email.com", age: 30, city: "Bangalore", isActive: false },
  { id: 4, name: "Neha", email: "neha@email.com", age: 28, city: "Mumbai", isActive: true }
];

// Get all active users
let activeUsers = users.filter(user => user.isActive);
console.log("Active Users:", activeUsers);

// Get users by city
function getUsersByCity(city) {
  return users.filter(user => user.city === city);
}
console.log("Mumbai Users:", getUsersByCity("Mumbai"));

// Get user by email
function findUserByEmail(email) {
  return users.find(user => user.email === email);
}
console.log("Find by email:", findUserByEmail("priya@email.com"));

// Get all user names
let userNames = users.map(user => user.name);
console.log("All Names:", userNames);

// Get user statistics
function getUserStats() {
  let total = users.length;
  let active = users.filter(u => u.isActive).length;
  let averageAge = users.reduce((sum, u) => sum + u.age, 0) / total;
  
  return {
    totalUsers: total,
    activeUsers: active,
    inactiveUsers: total - active,
    averageAge: Math.round(averageAge),
    cities: [...new Set(users.map(u => u.city))]
  };
}
console.log("User Stats:", getUserStats());

// Search users
function searchUsers(query) {
  query = query.toLowerCase();
  return users.filter(user => 
    user.name.toLowerCase().includes(query) ||
    user.email.toLowerCase().includes(query) ||
    user.city.toLowerCase().includes(query)
  );
}
console.log("Search 'mu':", searchUsers("mu"));

// Add new user
function addUser(name, email, age, city) {
  let newId = Math.max(...users.map(u => u.id)) + 1;
  let newUser = {
    id: newId,
    name: name,
    email: email,
    age: age,
    city: city,
    isActive: true
  };
  users.push(newUser);
  console.log(`✅ Added user: ${name}`);
  return newUser;
}
addUser("Raj", "raj@email.com", 27, "Chennai");

// Deactivate user
function deactivateUser(userId) {
  let user = users.find(u => u.id === userId);
  if(user) {
    user.isActive = false;
    console.log(`🔴 Deactivated user: ${user.name}`);
  }
}
deactivateUser(1);
```

### 📊 Example 3: Analytics Dashboard

```javascript
let salesData = [
  { date: "2024-01-01", product: "Laptop", amount: 50000, quantity: 1 },
  { date: "2024-01-02", product: "Mouse", amount: 1000, quantity: 2 },
  { date: "2024-01-02", product: "Keyboard", amount: 2000, quantity: 1 },
  { date: "2024-01-03", product: "Laptop", amount: 50000, quantity: 1 },
  { date: "2024-01-03", product: "Mouse", amount: 1000, quantity: 3 },
  { date: "2024-01-04", product: "Monitor", amount: 15000, quantity: 1 },
  { date: "2024-01-05", product: "Keyboard", amount: 2000, quantity: 2 }
];

// Total revenue
let totalRevenue = salesData.reduce((sum, sale) => sum + sale.amount, 0);
console.log("Total Revenue: ₹" + totalRevenue);

// Total quantity sold
let totalItems = salesData.reduce((sum, sale) => sum + sale.quantity, 0);
console.log("Total Items Sold:", totalItems);

// Revenue by product
let revenueByProduct = salesData.reduce((acc, sale) => {
  acc[sale.product] = (acc[sale.product] || 0) + sale.amount;
  return acc;
}, {});
console.log("Revenue by Product:", revenueByProduct);

// Best selling product
let quantityByProduct = salesData.reduce((acc, sale) => {
  acc[sale.product] = (acc[sale.product] || 0) + sale.quantity;
  return acc;
}, {});
let bestProduct = Object.keys(quantityByProduct).reduce((a, b) => 
  quantityByProduct[a] > quantityByProduct[b] ? a : b
);
console.log("Best Selling Product:", bestProduct);

// Daily revenue
let dailyRevenue = salesData.reduce((acc, sale) => {
  acc[sale.date] = (acc[sale.date] || 0) + sale.amount;
  return acc;
}, {});
console.log("Daily Revenue:", dailyRevenue);

// Average order value
let avgOrderValue = totalRevenue / salesData.length;
console.log("Average Order Value: ₹" + avgOrderValue);

// Top 3 days
let topDays = Object.entries(dailyRevenue)
  .sort((a, b) => b[1] - a[1])
  .slice(0, 3);
console.log("Top 3 Days:", topDays);
```

### 🎮 Example 4: Movie Database

```javascript
let movies = [
  { id: 1, title: "Inception", genre: "Sci-Fi", rating: 8.8, year: 2010, director: "Nolan" },
  { id: 2, title: "The Dark Knight", genre: "Action", rating: 9.0, year: 2008, director: "Nolan" },
  { id: 3, title: "Interstellar", genre: "Sci-Fi", rating: 8.6, year: 2014, director: "Nolan" },
  { id: 4, title: "Pulp Fiction", genre: "Crime", rating: 8.9, year: 1994, director: "Tarantino" },
  { id: 5, title: "Fight Club", genre: "Drama", rating: 8.8, year: 1999, director: "Fincher" }
];

// Get movies by genre
function getMoviesByGenre(genre) {
  return movies.filter(movie => movie.genre === genre);
}
console.log("Sci-Fi Movies:", getMoviesByGenre("Sci-Fi"));

// Get movies by director
function getMoviesByDirector(director) {
  return movies.filter(movie => movie.director === director);
}
console.log("Nolan Movies:", getMoviesByDirector("Nolan"));

// Get top rated movies
function getTopRated(limit = 3) {
  return [...movies]
    .sort((a, b) => b.rating - a.rating)
    .slice(0, limit);
}
console.log("Top Rated:", getTopRated(3));

// Search movies
function searchMovies(query) {
  query = query.toLowerCase();
  return movies.filter(movie => 
    movie.title.toLowerCase().includes(query) ||
    movie.director.toLowerCase().includes(query)
  );
}
console.log("Search 'fight':", searchMovies("fight"));

// Get average rating by director
function getDirectorAverageRating() {
  let directorRatings = movies.reduce((acc, movie) => {
    if(!acc[movie.director]) {
      acc[movie.director] = { total: 0, count: 0 };
    }
    acc[movie.director].total += movie.rating;
    acc[movie.director].count++;
    return acc;
  }, {});
  
  let averages = {};
  for(let director in directorRatings) {
    averages[director] = directorRatings[director].total / directorRatings[director].count;
  }
  return averages;
}
console.log("Director Averages:", getDirectorAverageRating());

// Add new movie
function addMovie(title, genre, rating, year, director) {
  let newId = Math.max(...movies.map(m => m.id)) + 1;
  let newMovie = { id: newId, title, genre, rating, year, director };
  movies.push(newMovie);
  return newMovie;
}
addMovie("Django Unchained", "Western", 8.4, 2012, "Tarantino");
```

---

## 11. Common Mistakes (⚠️ AVOID THESE)

### ❌ Mistake 1: Confusing Array and Object

```javascript
// WRONG - using array for related data
let user = ["Rahul", 25, "Mumbai"];
console.log(user[0]); // "Rahul" - not readable
console.log(user[1]); // 25 - what is this?

// CORRECT - use object for related data
let user = {
  name: "Rahul",
  age: 25,
  city: "Mumbai"
};
console.log(user.name); // Clear and readable!

// CORRECT - use array for list of similar items
let users = [
  { name: "Rahul", age: 25 },
  { name: "Priya", age: 22 }
];
```

### ❌ Mistake 2: Off-by-One Errors

```javascript
let fruits = ["apple", "banana", "mango"];

// WRONG - goes out of bounds
for(let i = 0; i <= fruits.length; i++) {
  console.log(fruits[i]);  // Last iteration = undefined
}

// CORRECT
for(let i = 0; i < fruits.length; i++) {
  console.log(fruits[i]);
}
```

### ❌ Mistake 3: Not Using Strict Equality

```javascript
let users = [
  { id: "1", name: "Rahul" },
  { id: "2", name: "Priya" }
];

// WRONG - loose equality
let user = users.find(u => u.id == 1);  // Works but risky
console.log(user);  // { id: "1", name: "Rahul" }

// CORRECT - strict equality
let user2 = users.find(u => u.id === "1");  // Clear intention
```

### ❌ Mistake 4: Modifying Array While Iterating

```javascript
let numbers = [1, 2, 3, 4, 5];

// WRONG - removing while iterating forward
for(let i = 0; i < numbers.length; i++) {
  if(numbers[i] % 2 === 0) {
    numbers.splice(i, 1);  // Index shifts, skip elements
  }
}
console.log(numbers);  // [1, 3, 5] - works but bug-prone

// CORRECT - filter method
let numbers2 = [1, 2, 3, 4, 5];
let odds = numbers2.filter(n => n % 2 !== 0);
console.log(odds);  // [1, 3, 5]

// OR iterate backwards
let numbers3 = [1, 2, 3, 4, 5];
for(let i = numbers3.length - 1; i >= 0; i--) {
  if(numbers3[i] % 2 === 0) {
    numbers3.splice(i, 1);
  }
}
console.log(numbers3);  // [1, 3, 5]
```

### ❌ Mistake 5: Forgetting map() Returns New Array

```javascript
let numbers = [1, 2, 3];

// WRONG - not capturing return value
numbers.map(n => n * 2);
console.log(numbers);  // [1, 2, 3] - unchanged!

// CORRECT
let doubled = numbers.map(n => n * 2);
console.log(doubled);  // [2, 4, 6]
```

### ❌ Mistake 6: Using = Instead of === in Conditions

```javascript
let users = [
  { name: "Rahul", isActive: true },
  { name: "Priya", isActive: false }
];

// WRONG - assignment
let active = users.filter(user => user.isActive = true);
console.log(active);  // All users! (because assignment returns true)

// CORRECT
let active2 = users.filter(user => user.isActive === true);
console.log(active2);  // Only active users
```

### ❌ Mistake 7: Not Handling Empty Arrays

```javascript
let emptyArray = [];

// WRONG - accessing index on empty array
console.log(emptyArray[0]);  // undefined (no error but unexpected)

// CORRECT - check length first
if(emptyArray.length > 0) {
  console.log(emptyArray[0]);
} else {
  console.log("Array is empty");
}

// WRONG - find() on empty array
let result = emptyArray.find(x => x > 5);
console.log(result);  // undefined

// CORRECT - provide default
let result2 = emptyArray.find(x => x > 5) || null;
```

### ❌ Mistake 8: Mutating State in React (Important for future)

```javascript
// WRONG - direct mutation
let user = { name: "Rahul", age: 25 };
user.age = 26;  // Mutates original

// CORRECT - create new object
let updatedUser = { ...user, age: 26 };

// WRONG - mutating array
let numbers = [1, 2, 3];
numbers.push(4);  // Mutates original

// CORRECT - create new array
let newNumbers = [...numbers, 4];
```

---

## 12. 🎮 Practice Tasks (VERY IMPORTANT)

### Task 1: Create and Manipulate Arrays

```javascript
// Create an array of 5 favorite movies
let movies = ["Inception", "Interstellar", "Dark Knight", "Pulp Fiction", "Fight Club"];

// 1. Print the third movie
console.log(movies[2]);

// 2. Add a new movie at the end
movies.push("The Matrix");

// 3. Add a new movie at the beginning
movies.unshift("Avatar");

// 4. Remove the last movie
movies.pop();

// 5. Remove the first movie
movies.shift();

// 6. Print all movies using for loop
for(let i = 0; i < movies.length; i++) {
  console.log(`${i + 1}. ${movies[i]}`);
}

// 7. Check if "Inception" is in the array
console.log(movies.includes("Inception"));

// 8. Find index of "Dark Knight"
console.log(movies.indexOf("Dark Knight"));

// 👉 Challenge: Create a function that reverses an array without using .reverse()
```

### Task 2: Create User Profile Object

```javascript
// Create a user profile object
let userProfile = {
  username: "dev_rahul",
  fullName: "Rahul Sharma",
  age: 25,
  email: "rahul@example.com",
  isVerified: true,
  hobbies: ["coding", "reading", "gaming"],
  address: {
    city: "Mumbai",
    country: "India",
    pincode: 400001
  }
};

// 1. Print username
console.log(userProfile.username);

// 2. Print first hobby
console.log(userProfile.hobbies[0]);

// 3. Print city
console.log(userProfile.address.city);

// 4. Add new property 'followers'
userProfile.followers = 1000;

// 5. Update age
userProfile.age = 26;

// 6. Add new hobby
userProfile.hobbies.push("photography");

// 7. Delete isVerified property
delete userProfile.isVerified;

// 8. Print all keys
console.log(Object.keys(userProfile));

// 9. Print all values
console.log(Object.values(userProfile));

// 👉 Challenge: Loop through object and print all key-value pairs
```

### Task 3: Array of Products

```javascript
// Create array of product objects
let products = [
  { id: 1, name: "Laptop", price: 55000, category: "Electronics", inStock: true },
  { id: 2, name: "Mouse", price: 1200, category: "Electronics", inStock: true },
  { id: 3, name: "Keyboard", price: 2500, category: "Electronics", inStock: false },
  { id: 4, name: "Monitor", price: 18000, category: "Electronics", inStock: true },
  { id: 5, name: "Desk", price: 8000, category: "Furniture", inStock: true }
];

// 1. Print all product names
products.forEach(product => console.log(product.name));

// 2. Print all products under ₹10000
let cheap = products.filter(p => p.price < 10000);
console.log(cheap);

// 3. Find product with id = 3
let product3 = products.find(p => p.id === 3);
console.log(product3);

// 4. Get all in-stock products
let inStock = products.filter(p => p.inStock);
console.log(inStock);

// 5. Get all product names in uppercase
let names = products.map(p => p.name.toUpperCase());
console.log(names);

// 6. Calculate total value of all products
let totalValue = products.reduce((sum, p) => sum + p.price, 0);
console.log(totalValue);

// 7. Check if any product is out of stock
let hasOutOfStock = products.some(p => !p.inStock);
console.log(hasOutOfStock);

// 8. Check if all products are electronics
let allElectronics = products.every(p => p.category === "Electronics");
console.log(allElectronics);

// 👉 Challenge: Group products by category
```

### Task 4: Shopping Cart (Build from Scratch)

```javascript
// Start with empty cart
let cart = [];

// Add items to cart
cart.push({ id: 1, name: "Laptop", price: 55000, quantity: 1 });
cart.push({ id: 2, name: "Mouse", price: 1200, quantity: 2 });
cart.push({ id: 3, name: "Keyboard", price: 2500, quantity: 1 });

// 1. Calculate total items
let totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
console.log("Total items:", totalItems);

// 2. Calculate total price
let totalPrice = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
console.log("Total price: ₹" + totalPrice);

// 3. Update quantity of mouse to 3
let mouse = cart.find(item => item.id === 2);
if(mouse) mouse.quantity = 3;

// 4. Remove keyboard from cart
cart = cart.filter(item => item.id !== 3);

// 5. Add discount of 10% if total > 50000
let finalPrice = totalPrice > 50000 ? totalPrice * 0.9 : totalPrice;
console.log("Final price after discount: ₹" + finalPrice);

// 6. Print cart summary
console.log("\nCart Summary:");
cart.forEach(item => {
  console.log(`${item.name} x ${item.quantity} = ₹${item.price * item.quantity}`);
});

// 👉 Challenge: Add function to apply coupon code
```

### Task 5: Student Gradebook

```javascript
let students = [
  { name: "Rahul", grades: [85, 90, 78, 92], attendance: 95 },
  { name: "Priya", grades: [92, 88, 94, 89], attendance: 98 },
  { name: "Amit", grades: [70, 75, 68, 72], attendance: 85 },
  { name: "Neha", grades: [95, 92, 96, 94], attendance: 100 }
];

// 1. Calculate average grade for each student
students.forEach(student => {
  let avg = student.grades.reduce((sum, g) => sum + g, 0) / student.grades.length;
  console.log(`${student.name}: Average = ${avg.toFixed(2)}`);
});

// 2. Find student with highest average
let highest = students.reduce((highest, student) => {
  let avg = student.grades.reduce((s, g) => s + g, 0) / student.grades.length;
  let highestAvg = highest.grades.reduce((s, g) => s + g, 0) / highest.grades.length;
  return avg > highestAvg ? student : highest;
});
console.log("Highest average student:", highest.name);

// 3. Get all students with attendance > 90
let regularStudents = students.filter(s => s.attendance > 90);
console.log("Regular students:", regularStudents.map(s => s.name));

// 4. Add new property 'status' based on average
let withStatus = students.map(student => {
  let avg = student.grades.reduce((sum, g) => sum + g, 0) / student.grades.length;
  let status = avg >= 80 ? "Pass" : "Need Improvement";
  return { ...student, average: avg, status: status };
});
console.log(withStatus);

// 👉 Challenge: Find subject-wise topper
```

### Task 6: Todo List Application

```javascript
let todos = [
  { id: 1, task: "Learn JavaScript", completed: true, priority: "high" },
  { id: 2, task: "Build a project", completed: false, priority: "high" },
  { id: 3, task: "Practice coding", completed: false, priority: "medium" },
  { id: 4, task: "Review concepts", completed: false, priority: "low" }
];

// 1. Get all incomplete tasks
let incomplete = todos.filter(t => !t.completed);
console.log("Incomplete tasks:", incomplete);

// 2. Get all high priority tasks
let highPriority = todos.filter(t => t.priority === "high");
console.log("High priority:", highPriority);

// 3. Mark task with id=2 as completed
let taskToComplete = todos.find(t => t.id === 2);
if(taskToComplete) taskToComplete.completed = true;

// 4. Add new todo
todos.push({ id: 5, task: "Write documentation", completed: false, priority: "medium" });

// 5. Delete task with id=4
todos = todos.filter(t => t.id !== 4);

// 6. Get task names as array
let taskNames = todos.map(t => t.task);
console.log("All tasks:", taskNames);

// 7. Count completed vs incomplete
let completedCount = todos.filter(t => t.completed).length;
let incompleteCount = todos.length - completedCount;
console.log(`Completed: ${completedCount}, Incomplete: ${incompleteCount}`);

// 8. Sort by priority
let priorityOrder = { high: 1, medium: 2, low: 3 };
let sorted = [...todos].sort((a, b) => priorityOrder[a.priority] - priorityOrder[b.priority]);
console.log("Sorted by priority:", sorted);

// 👉 Challenge: Add due date functionality
```

---

## 13. 🔥 Challenge Problems

### Challenge 1: Weather App Data

```javascript
// Weather data for a week
let weatherData = [
  { day: "Monday", temp: 28, condition: "Sunny", humidity: 65 },
  { day: "Tuesday", temp: 26, condition: "Cloudy", humidity: 70 },
  { day: "Wednesday", temp: 30, condition: "Sunny", humidity: 60 },
  { day: "Thursday", temp: 25, condition: "Rainy", humidity: 85 },
  { day: "Friday", temp: 27, condition: "Cloudy", humidity: 75 },
  { day: "Saturday", temp: 29, condition: "Sunny", humidity: 62 },
  { day: "Sunday", temp: 31, condition: "Sunny", humidity: 58 }
];

// TODO: 
// 1. Find hottest day
// 2. Find average temperature
// 3. Count sunny days
// 4. Find days with humidity > 70
// 5. Get array of days with condition
// 6. Find if any rainy day exists
// 7. Check if all days are sunny
// 8. Group days by condition

```

### Challenge 2: Library Management System

```javascript
let library = [
  { id: 1, title: "1984", author: "George Orwell", year: 1949, genre: "Dystopian", available: true },
  { id: 2, title: "To Kill a Mockingbird", author: "Harper Lee", year: 1960, genre: "Fiction", available: false },
  { id: 3, title: "The Great Gatsby", author: "F. Scott Fitzgerald", year: 1925, genre: "Fiction", available: true },
  { id: 4, title: "Pride and Prejudice", author: "Jane Austen", year: 1813, genre: "Romance", available: true },
  { id: 5, title: "The Hobbit", author: "J.R.R. Tolkien", year: 1937, genre: "Fantasy", available: false }
];

// TODO:
// 1. Get all available books
// 2. Get books by genre
// 3. Get books published after 1950
// 4. Find book by title
// 5. Borrow a book (set available to false)
// 6. Return a book (set available to true)
// 7. Get all authors
// 8. Count books by genre
// 9. Get oldest book
// 10. Add new book

```

### Challenge 3: Employee Directory

```javascript
let employees = [
  { id: 101, name: "Rahul", department: "Engineering", salary: 75000, experience: 5 },
  { id: 102, name: "Priya", department: "Marketing", salary: 65000, experience: 4 },
  { id: 103, name: "Amit", department: "Engineering", salary: 85000, experience: 7 },
  { id: 104, name: "Neha", department: "Sales", salary: 60000, experience: 3 },
  { id: 105, name: "Raj", department: "Engineering", salary: 90000, experience: 8 }
];

// TODO:
// 1. Calculate total salary expense
// 2. Find highest paid employee
// 3. Get all engineers
// 4. Calculate average salary by department
// 5. Give 10% raise to employees with experience > 5
// 6. Find employee with most experience
// 7. Check if any employee earns > 100000
// 8. Get employee names as array
// 9. Group employees by department
// 10. Find second highest salary

```

---

## 14. 🧠 Deep Understanding Check

### Basic Questions:
1. ❓ What's the difference between an array and an object?
2. ❓ What index does an array start at?
3. ❓ How do you add an item to the end of an array?
4. ❓ How do you remove the last item from an array?
5. ❓ How do you access a property in an object?

### Intermediate Questions:
6. ❓ What does `map()` do? Give example.
7. ❓ What does `filter()` do? Give example.
8. ❓ How do you loop through an array of objects?
9. ❓ What's the difference between `find()` and `filter()`?
10. ❓ How do you add a new property to an existing object?

### Advanced Questions:
11. ❓ What's the difference between `some()` and `every()`?
12. ❓ How do you merge two arrays?
13. ❓ How do you create a copy of an object without modifying the original?
14. ❓ What does `reduce()` do? Give an example.
15. ❓ How do you remove duplicates from an array?

### Code Writing Questions:
16. ❓ Write code to find the largest number in an array
17. ❓ Write code to count how many times a value appears in an array
18. ❓ Write code to convert an array of objects into an array of specific properties
19. ❓ Write code to group an array of objects by a property
20. ❓ Write code to deeply clone a nested object

---

## 15. 📊 Quick Reference Card

### Arrays vs Objects

| Feature | Array | Object |
|---------|-------|--------|
| Purpose | List of items | Entity with properties |
| Access | By index `arr[0]` | By key `obj.name` |
| Order | Maintained | Not guaranteed |
| Use when | Same type of items | Related data about one thing |

### Common Array Methods

| Method | What it does | Returns |
|--------|--------------|---------|
| `push()` | Add to end | New length |
| `pop()` | Remove from end | Removed item |
| `unshift()` | Add to start | New length |
| `shift()` | Remove from start | Removed item |
| `map()` | Transform each item | New array |
| `filter()` | Select items | New array |
| `find()` | Find first match | Item or undefined |
| `some()` | Check any match | Boolean |
| `every()` | Check all match | Boolean |
| `reduce()` | Accumulate value | Single value |
| `includes()` | Check exists | Boolean |
| `indexOf()` | Find position | Index or -1 |

### Common Object Methods

| Method | What it does | Returns |
|--------|--------------|---------|
| `Object.keys()` | Get all keys | Array of keys |
| `Object.values()` | Get all values | Array of values |
| `Object.entries()` | Get key-value pairs | Array of arrays |
| `hasOwnProperty()` | Check property exists | Boolean |

### Array of Objects Patterns

```javascript
// Transform
let names = users.map(u => u.name);

// Filter
let adults = users.filter(u => u.age >= 18);

// Find
let user = users.find(u => u.id === 5);

// Check
let hasAdmin = users.some(u => u.role === "admin");
let allVerified = users.every(u => u.isVerified);

// Aggregate
let totalAge = users.reduce((sum, u) => sum + u.age, 0);

// Group
let byRole = users.reduce((group, u) => {
  group[u.role] = group[u.role] || [];
  group[u.role].push(u);
  return group;
}, {});
```

---

## 16. ✅ When to Move Next

**Only move to DOM when he can:**

### Basic Requirements:
- ✅ Create arrays and objects from scratch
- ✅ Access and modify array elements
- ✅ Access and modify object properties
- ✅ Loop through arrays using for, for...of, forEach
- ✅ Loop through objects using for...in

### Intermediate Requirements:
- ✅ Use map() to transform arrays
- ✅ Use filter() to select items
- ✅ Use find() to locate items
- ✅ Create and manipulate array of objects
- ✅ Understand and use basic array methods

### Advanced Check:
- ✅ Complete 5+ practice tasks
- ✅ Solve 2+ challenge problems
- ✅ Can explain array vs object use cases
- ✅ Understand why array of objects is important for React

### Student Self-Assessment:

```javascript
console.log("=== ARRAYS & OBJECTS READINESS CHECKLIST ===");
console.log("I understand arrays: [YES/NO]");
console.log("I understand objects: [YES/NO]");
console.log("I can use array methods (push, pop, map, filter): [YES/NO]");
console.log("I can loop through arrays and objects: [YES/NO]");
console.log("I can create array of objects: [YES/NO]");
console.log("I solved practice tasks: [YES/NO]");
console.log("=============================================");
```

> 🎯 **When ALL boxes are checked → Ready for DOM!**

---

## 🔥 Final Motivation

> **"If you understand arrays & objects, you unlock 70% of JavaScript and 90% of React."**

> **"Every real app - Instagram, Netflix, Swiggy, Uber - is built on arrays and objects."**

> **"You're not just learning syntax. You're learning how REAL applications store and manage data."**

---

## 🧭 NEXT LESSON PREVIEW

### 👉 DOM (Document Object Model)

**What you'll learn:**
- 🌐 How JavaScript controls websites
- 🖱️ Respond to clicks, hovers, and inputs
- ✏️ Change content, styles, and HTML dynamically
- 🎨 Build interactive web pages

**Why it's exciting:**
```javascript
// What you can do with DOM:
document.getElementById("btn").onclick = () => {
  document.getElementById("text").innerHTML = "You clicked!";
  document.body.style.backgroundColor = "blue";
};
// Your website comes ALIVE! 🚀
```

---

## 👇 Your Task


1. ✅ Type EVERY example (no copy-paste)
2. ✅ Modify values and see changes
3. ✅ Complete all practice tasks
4. ✅ Try challenge problems
5. ✅ Explain concepts in own words

👉 When ready, student says: **"Data Clear"**  
👉 Then you teach **DOM (real browser interaction)** 🚀

---

*"Data structures are the foundation. Master them, and everything else becomes easier."*