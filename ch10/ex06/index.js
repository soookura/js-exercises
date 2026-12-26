// エクスポートしないjsファイルを複数回importする場合、
// import文の前後やimport先のコードの実行順序はどうなりますか。
// 実証コードを作成し、予想してから実行結果を確認しなさい。
// 出題範囲: 10.3.2
console.log("1");
import "./function.js";
console.log("2");
import "./function.js"; // 2回目のimport
console.log("3");
