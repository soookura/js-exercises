const { square, NumberValue } = require("./export.cjs");

console.log(square(2)); // => 4

console.log(new NumberValue(10).getValue()); // => 10
