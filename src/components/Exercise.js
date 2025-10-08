
const arr = [":)" , ";->" , ":D" , ";o>" , ":o)" , ":o>" , ";~>"];

const newArr = arr.filter(x => /^[:;][-~]?[)D]$/.test(x));

console.log(newArr);

