

// Task 1
let cities = [
  "Reykjavik, Iceland",
  "Tokyo, Japan",
  "St. Louis, Missouri",
  "Chicago, Illinois",
  "Dublin, Ireland"
];
cities.forEach(city => console.log(city.toUpperCase()));
// Expected Output:
// "REYKJAVIK, ICELAND"
// "TOKYO, JAPAN"
// "ST. LOUIS, MISSOURI"
// "CHICAGO, ILLINOIS"
// "DUBLIN, IRELAND"


// Task 2
let numbers = [1, 2, 3, 4, 5];
let squares = numbers.map(num => num * num);
console.log(squares);
// Expected Output: [1, 4, 9, 16, 25]

// Task 3
let scores = [85, 42, 90, 75, 30, 100];
let highScores = scores.filter(score => score >= 80);
console.log(highScores);
// Expected Output: [85, 90, 100]

// Task 4
let favoriteFood = ["tea","chili", "pizza", "burgers", "smoothie", "cheez its"];   
let firstLongFood = favoriteFood.find(food => food.length > 4); // Find the first food with more than 4 letters
let firstLongFoodIndex = favoriteFood.findIndex(food => food.length > 4); // Find the index of the first food with more than 4 letters
console.log(firstLongFood); // Expected Output: "chili" // First food with more than 4 letters
console.log(firstLongFoodIndex); // Expected Output: 1  // Index of that food in the array


