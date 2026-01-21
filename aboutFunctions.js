function addition(a, b) {
  return a + b;
}

const substraction = function (a, b) {
  return a - b;
};

const addAndSubstraction = (a, b, c) => {
  return addition(substraction(a, b), c);
};

console.log(addAndSubstraction(1, 2, 3));
