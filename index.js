// run `node index.js` in the terminal

// don't remove this line if are using prompt
const prompt = require('prompt-sync')();

const { areaOfCircle, areaOfRectangle, areaOfTriangle } = require('./shapes');

const circleArea = areaOfCircle(5);
const rectangleArea = areaOfRectangle(10, 20);
const triangleArea = areaOfTriangle(6, 8);

console.log(`Area of circle: ${circleArea}`);
console.log(`Area of rectangle: ${rectangleArea}`);
console.log(`Area of triangle: ${triangleArea}`);
