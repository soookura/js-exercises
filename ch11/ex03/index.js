// 引数例： new Uint32Array([0x12345678, 0x87654321]);
export function littleToBig(uint32Array) {
  // 引数の数値配列が、実行環境のメモリ上に持っている生のバイト列(ArrayBuffer)を、DataViewクラスで包む
  // AI指摘：subarray()などで「配列の一部だけを切り出した Uint32Array」が渡されたときも、該当部分を正しく読み込めるよう、第二、第三引数が必要
  // 例： 引数new Uint32Array([0x12345678])でリトルエンディアンの環境なら、ここで[78],[56],[34],[12]というバイト列
  const argView = new DataView(
    uint32Array.buffer,
    uint32Array.byteOffset,
    uint32Array.byteLength,
  );

  // 出力用のバイト列の容器を作成
  const resultBuffer = new ArrayBuffer(uint32Array.byteLength); // 引数と同じバイト数分
  const resultView = new DataView(resultBuffer);

  uint32Array.forEach((_, index) => {
    // 生のバイト列をリトルエンディアン形式として読み込んだ場合の数値に直す
    // 例：[78],[56],[34],[12]というバイト列を、数値0x12345678とする
    const int = argView.getUint32(index * 4, true); // 引数は32ビット（4バイト）のため、オフセットを4ずつずらす

    // 得た数値をビッグエンディアン形式の並び順で、resultBufferに並べ直す
    // 例：数値0x12345678が、[12],[34],[56],[78]としてresultBufferに並べられる
    resultView.setUint32(index * 4, int, false);
  });
  // resultBufferの並びを、数値配列に変換
  // 例：[12],[34],[56],[78]は、（実行環境がリトルエンディアンなら）、[0x78563412]と出力される
  return new Uint32Array(resultBuffer);
}

// littleToBigの逆
export function bigToLittle(uint32Array) {
  // 例： 引数new Uint32Array([0x12345678])でリトルエンディアンの環境なら、ここで[78],[56],[34],[12]というバイト列
  const argView = new DataView(
    uint32Array.buffer,
    uint32Array.byteOffset,
    uint32Array.byteLength,
  );

  // 出力用のバイト列の容器を作成
  const resultBuffer = new ArrayBuffer(uint32Array.byteLength);
  const resultView = new DataView(resultBuffer);

  uint32Array.forEach((_, index) => {
    // 生のバイト列をビッグエンディアン形式として読み込んだ場合の数値に直す
    // 例：[78],[56],[34],[12]というバイト列を、数値0x78563412とする
    const int = argView.getUint32(index * 4, false);

    // 得た数値をリトルエンディアン形式の並び順で、resultBufferに並べ直す
    // 例：数値0x78563412が、[12],[34],[56],[78]としてresultBufferに並べられる
    resultView.setUint32(index * 4, int, true);
  });
  // resultBufferの並びを、数値配列に変換
  // 例：[12],[34],[56],[78]は、（実行環境がリトルエンディアンなら）、[0x78563412]と出力される
  return new Uint32Array(resultBuffer);
}

// const input = new Uint32Array([0x12345678]);

// const result1 = littleToBig(input);
// const result2 = bigToLittle(input);

// console.log(result1[0].toString(16)); // "78563412"
// console.log(result2[0].toString(16)); // "78563412"
