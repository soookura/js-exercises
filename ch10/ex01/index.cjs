//必要なモジュールへの参照を取得する。
// require() が返すのは module.exports
const stats = require("./stats.cjs");
const BitSet = require("./sets.cjs").BitSet;
//モジュールを使ってコードを記述する。
let s = new BitSet(100); // 0〜100 の整数を入れられる空のセット
s.insert(10);
s.insert(20);
s.insert(30);
let average = stats.mean([...s]);

// 出力
console.log(average); // => 20
