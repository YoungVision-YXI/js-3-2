// ב
const fruits = ["בננה", "תפוח", "ענבים"];

let updatedFruits = fruits.concat(["תות"]); 
console.log("יש " + updatedFruits.length + " פירות"); 

const sortedFruits = updatedFruits.toSorted(); 
console.log(sortedFruits);
console.log(updatedFruits);

const backup = [...updatedFruits];
backup.push("אפרסק");
console.log("במקור יש " + updatedFruits.length + " פירות");

for (let i = 0; i < updatedFruits.length; i++) {
  console.log(updatedFruits[i]);
}