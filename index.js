const PI = 3.14;

function sayHello() {
  return "Hello";
}

function someNumber() {
  return 123;
}

function theDefault() {
  return "Some default export";
}

//named export
export { PI, sayHello, someNumber };
//default export
export default theDefault;
