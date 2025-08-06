// const { add, messageAdd, divide,messageDivide, multiply, messageMultiply, subtraction, messageSubtraction  } = require('./calculate');
const calculate = require('./calculate');

console.log(`add: 1+2  = ${calculate.add(1, 2)} : ${calculate.messageAdd}`);

console.log(`divid: 10/2 =  ${calculate.divide(10, 2)} : ${calculate.messageDivide}`);

console.log(`multiply: 10*2 ${calculate.multiply(10, 2)} : ${calculate.messageMultiply}`);

console.log(`subtract: 10-2 = ${calculate.subtraction(10, 2)} : ${calculate.messageSubtraction}`);

