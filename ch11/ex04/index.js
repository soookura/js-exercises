// これから (N, K) と (K, M) の行列の乗算を行う (この値は色々変更して試すこと)
const [N, K, M] = [100, 200, 300];

// 配列版: (N, K) の行列を要素数 N * K の1次元配列で表現する ((i, j) は array[K * i + j] で参照)
const lhsA = Array(N * K)
  .fill(0.0)
  .map(() => Math.random());
const rhsA = Array(K * M)
  .fill(0.0)
  .map(() => Math.random());
const resultA = Array(N * M).fill(0.0);

function arrayMultiply() {
  resultA.fill(0.0);

  // 問題: ここで resultA に lhsA と rhsA の乗算結果を格納してね
  for (let n = 0; n < N; n++) {
    for (let m = 0; m < M; m++) {
      // 1回の積和(n=0, m=0のとき、メモの行列積ではresultA[0] = resultA[M*0 + 0] = 1*7 + 2*11 + 3*15)
      for (let k = 0; k < K; k++) {
        resultA[M * n + m] += lhsA[K * n + k] * rhsA[M * k + m];
      }
    }
  }
}

// メモ：以下の行列積を例に考える
// 左辺：2行3列の行列
// const lhsA = [1, 2, 3, 4, 5, 6]
// [
//   [1, 2, 3],
//   [4, 5, 6]
// ]

// 右辺：3行4列の行列
// const rhsA = [7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18];
// [
//   [ 7,  8,  9, 10],
//   [11, 12, 13, 14],
//   [15, 16, 17, 18]
// ]

// 結果：2行4列の行列
// const resultA = [74, 80, 86, 92, 173, 188, 203, 218];
// [
//   [ 74,  80,  86,  92],
//   [173, 188, 203, 218]
// ]

// 型付き配列版 (Float64Array 以外の型も試してみると良い)
const lhsB = new Float64Array(N * K).fill(0.0).map((_, i) => lhsA[i]);
const rhsB = new Float64Array(K * M).fill(0.0).map((_, i) => rhsA[i]);
const resultB = new Float64Array(N * M).fill(0.0);
// AIにresultへの足し込みが遅延の主な原因と言われたため、通常配列にして再実験をしました
// 結果、差は縮まりましたが、やはり型付き配列のほうが遅かったです
// const resultB = Array(N * M).fill(0.0);

function typedArrayMultiply() {
  resultB.fill(0.0);

  // 問題: ここで resultB に lhsB と rhsB の乗算結果を格納してね
  for (let n = 0; n < N; n++) {
    for (let m = 0; m < M; m++) {
      for (let k = 0; k < K; k++) {
        resultB[M * n + m] += lhsB[K * n + k] * rhsB[M * k + m];
      }
    }
  }
}

// 比較のためのベンチマークコード
const TEST_TIMES = 100;
const TESTS = [arrayMultiply, typedArrayMultiply];
function test(fn) {
  let result;
  for (let i = 0; i < TEST_TIMES; ++i) {
    result = fn();
  }
  return result;
}

// warmup
for (let i = 0; i < TESTS.length; ++i) {
  test(TESTS[i]);
}

// 測定開始
for (let i = 0; i < TESTS.length; ++i) {
  const start = performance.now();
  test(TESTS[i]);
  const end = performance.now();
  console.log(`${TESTS[i].name}: ${end - start}`);
}

// メモ：https://developer.mozilla.org/ja/docs/Web/API/Performance/now
// performance.now：高解像度のタイムスタンプをミリ秒で返す
