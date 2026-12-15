// デフォルトエクスポートと名前付きエクスポートの両方をインポート
// 名前変更を伴うインポートを実施
import NumberValue2, { square as square2 } from "./middle.js";

console.log(square2(2)); // => 4

console.log(new NumberValue2(10).getValue()); // => 10
