# 解答

- リファクタ機能は fn + F2 キーを使用

## エクスポート元の関数名を変更した場合

- CommonJS(ex03)では、エキスポート側の関数名を変更した場合、module.exportsに代入したオブジェクトの、プロパティの値だけが一緒に更新される形で、キー名は変更しなかった。インポートでは分割代入としてキー名を見るため、インポート側を変更せずともコードは問題なく動作した。

```javascript
// エキスポート側
const square2 = (x) => x ** 2;
// 略
module.exports = { square: square2, NumberValue };
```

```javascript
// インポート側
const { square, NumberValue } = require("./export.cjs");
```

- ESモジュール(ex04)では、エクスポート側でaddに名前を戻す形でエキスポートされるように修正された。これによりインポート側は修正なしで、問題なく動作した。

```javascript
// エキスポート側
const add2 = (x, y) => x + y;
// 略
export { add2 as add, subtract, square };
```

## デフォルトエクスポート

- エキスポート側のクラス名を変更したところ、インポート側の名前が追従する形で修正された。

```javascript
// エキスポート側
export default class NumberValue2 {
  // 略
}
```

```javascript
// インポート側
import NumberValue2 from "./class.js";
console.log(new NumberValue2(10).getValue()); // => 10
```

## 名前変更を伴うインポート

- エクスポート側でsubtractに名前を戻す形でエキスポートされるように修正され、インポート側では修正がなかった。インポート側では変わらずsubtract2としてインポートされ、問題なく動作した。

```javascript
// エキスポート側
const subtract3 = (x, y) => x - y;
// 略
export { add, subtract3 as subtract, square };
```

```javascript
// インポート側
import { subtract as subtract2 } from "./function.js";
console.log(subtract2(5, 3)); // => 2
```

## 再エキスポート

- おおもとのエクスポート側で関数名を変更した場合、squareに名前を戻す形でエキスポートされ、middle.jsでの再エキスポートでは、コードの修正が必要なかった。

```javascript
// エキスポート側
const square2 = (x) => x ** 2;
// 略
export { add, subtract, square2 as square };
```

- 再エキスポートをするモジュールで関数名を変更した場合、おおもとのエクスポート側のコード修正が行われないように、再エキスポート時に名前変更をする形に修正された。一方、インポート側ではエキスポートされる名前を参照するために、square2に関数名が修正された。

```javascript
// 再エキスポート
export { square as square2 } from "./function.js";
```

```javascript
// インポート側
import { square2 } from "./middle.js";
console.log(square2(2)); // => 4
```
