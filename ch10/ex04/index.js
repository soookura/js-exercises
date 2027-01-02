// デフォルトエクスポートのインポート
import NumberValue from "./class.js";
// 通常のインポートと名前変更を伴うインポート
import { add, subtract as subtract2 } from "./function.js";
// 再エクスポートモジュールのインポート
import { square } from "./middle.js";

console.log(add(1, 2)); // => 3
console.log(subtract2(5, 3)); // => 2
console.log(square(2)); // => 4
console.log(new NumberValue(10).getValue()); // => 10
