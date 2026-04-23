const circle = require('./circle');

const radius = 5;
console.log(`Circle with radius ${radius}:`);
console.log(`Circumference: ${circle.circumference(radius).toFixed(2)}`);
console.log(`Area: ${circle.area(radius).toFixed(2)}`);