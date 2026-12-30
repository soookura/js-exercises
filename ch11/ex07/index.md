# 解答

- index.jsに判定用の関数を作成しました。

```javascript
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
```

- str.replace(/\(\)/g, "")でテキスト内の()を全て置換しますが、入れ子の括弧には対応できないため、上記のようにwhileループ等を使用する必要があり、正規表現だけで書くことは難しいと思います。
