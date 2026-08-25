// let n = 0;

// function increase() {
//   n++;
//   console.log(n);
// }

// increase(); // 1
// increase(); // 2
function hello() {
  console.log("Hello");
}

hello();

let Hello = () => {
  console.log("Ehsanul haque");
};
Hello();

function add(a, b) {
  console.log(a + b);
}
add(7, 8);

let addition = (a, b) => {
  console.log(a + b);
};
addition(5, 20);

function multiply(a, b) {
  return a * b;
}
let res = multiply(4, 5);
console.log(res);

let mul = (a, b) => {
  return a * b;
};
let resl = mul(5, 3);
console.log(resl);
function printEven() {
  for (let i = 1; i <= 10; i++) {
    if (i % 2 == 0) {
      console.log(i);
    }
  }
}

// Function Call
printEven();
function eve() {
  let arr = [7, 8, 5, 4, 6, 2, 12];
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] % 2 == 0) {
      console.log(i + " " + arr[i]);
    }
  }
}

eve();
