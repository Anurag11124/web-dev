
//nested function
function outerFunction() {
  let name = "Mozilla"; // let block scope
  function innerFunction() {
    // displayName() is the inner function, that forms a closure
    console.log(name); // use variable declared in the parent function
  }
  innerFunction();
}
outerFunction();