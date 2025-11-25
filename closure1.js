// Function Implementation (Task 1 & Task 2 context)
function createCounter() {
  // 'count' is encapsulated via closure
  let count = 0; 

  return {
    // Methods use the 'count' from the outer scope
    increment: function() {
      count++;
      console.log(`Current count: ${count}`);
    },
    decrement: function() {
      count--;
      console.log(`Current count: ${count}`);
    },
    display: function() {
      console.log(`Current count: ${count}`);
    }
  };
}

// --- Demonstration of Multiple Counters (Task 3) ---

// Create two independent instances of the counter
const counter1 = createCounter();
const counter2 = createCounter();

console.log("--- Counter 1 Operations ---");
// Counter 1 operations
counter1.increment(); // Output: Current count: 1
counter1.increment(); // Output: Current count: 2
counter1.display();   // Output: Current count: 2

console.log("--- Counter 2 Operations ---");
// Counter 2 operations (independent state)
counter2.increment(); // Output: Current count: 1
counter2.decrement(); // Output: Current count: 0
counter2.display();   // Output: Current count: 0

console.log("--- Counter 1 Again ---");
counter1.display();   // Output: Current count: 2
