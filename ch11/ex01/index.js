export class TypeMap {
  #map; // プライベートインスタンスフィールドの宣言
  constructor(entries) {
    this.#map = new Map();
    // map作成時も、インスタンスメソッドのsetを通し、型を確認する
    if (entries) {
      for (const [key, value] of entries) {
        this.set(key, value);
      }
    }
  }

  set(key, value) {
    // プリミティブの判定
    if (key === String) {
      if (typeof value !== "string") {
        throw new TypeError();
      }
    } else if (key === Number) {
      if (typeof value !== "number") {
        throw new TypeError();
      }
    } else if (key === Boolean) {
      if (typeof value !== "boolean") {
        throw new TypeError();
      }
    } else if (key === Symbol) {
      if (typeof value !== "symbol") {
        throw new TypeError();
      }
    } else if (key === BigInt) {
      if (typeof value !== "bigint") {
        throw new TypeError();
      }
    } else {
      // valueがオブジェクトであれば、通常のインスタンスの判定
      // valueがnull, undefinedの場合も以下ではじかれる
      // keyがコンストラクタ関数でない場合も、instanceofの処理の中でTypeErrorが投げられる
      if (!(value instanceof key)) {
        throw new TypeError();
      }
    }
    this.#map.set(key, value);
    return this; // 本来のMapもMap自身を返す
  }

  get(key) {
    return this.#map.get(key);
  }
}

// メモ instanceof
// 左辺のオペランドがオブジェクトでない場合は、false
// 右辺のオペランドがオブジェクトのクラスでない場合は、TypeError
