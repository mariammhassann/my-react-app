
// === some practice ===
// ====================================
// === DESCTRUCTURING & REST/SPREAD ===


console.log("\n--- Destructuring (objects & arrays) ---");
const user = { name: "Mariam", age: 21, city: "Cairo" };
const { name, age } = user;           // object destructuring
console.log("name:", name, "| age:", age);

const nums = [10, 20, 30, 40];
const [first, second, , fourth] = nums; // array destructuring + skip
console.log("first:", first, "| second:", second, "| fourth:", fourth);

console.log("\n--- Rest & Spread ---");
function sum(...values) {              // rest: gathers args
  return values.reduce((a, b) => a + b, 0);
}
console.log("sum(1,2,3):", sum(1, 2, 3));

const base = [1, 2, 3];
const extended = [...base, 4, 5];     // spread: expands array
console.log("extended:", extended);

const baseObj = { x: 1, y: 2 };
const merged = { ...baseObj, y: 99, z: 3 }; // spread objects (last wins)
console.log("merged:", merged);

// ========================================================================================
// === TEMPLATE LITERALS, TERNARY, ARROW FUNCTIONS, SHORT-CIRCUITING, OPTIONAL CHAINING ===

console.log("\n--- Template Literals ---");
const personName = "Mariam";
const greeting = `Hello ${personName}, welcome to JavaScript!`;
console.log(greeting);

console.log("\n--- Ternary Operator ---");
const ageCheck = 20;
const canDrive = ageCheck >= 18 ? "Yes, can drive 🚗" : "No, too young ❌";
console.log("Can drive?", canDrive);

console.log("\n--- Arrow Functions ---");
const square = (x) => x * x;
console.log("Square of 5:", square(5));

console.log("\n--- Short-Circuiting && and || ---");
const loggedIn = true;
console.log("Welcome message:", loggedIn && "Welcome back, Mariam!");
const username = "";
console.log("Default username:", username || "Guest");

console.log("\n--- Optional Chaining ---");
const profile = { user: { email: "mariam@test.com" } };
console.log("Email:", profile?.user?.email); // safe access
const emptyProfile = {};
console.log("Email:", emptyProfile?.user?.email); // undefined, no error
