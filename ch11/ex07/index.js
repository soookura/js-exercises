function isParenthesesRight(str) {
  while (str.search(/\(\)/) !== -1) {
    str = str.replace(/\(\)/g, "");
  }
  if (str === "") {
    return true;
  } else {
    return str; // 残り分を返す
  }
}

console.log(isParenthesesRight("(()(()))")); // => true
console.log(isParenthesesRight("(((())))")); // => true
console.log(isParenthesesRight("((())")); // => (
console.log(isParenthesesRight("()()())")); // => )
