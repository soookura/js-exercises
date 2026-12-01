export class TypedMap {
  #map; // プライベートインスタンスフィールドの宣言
  constructor(keyType, valueType, entries) {
    if (entries) {
      for (const [k, v] of entries) {
        if (typeof k !== keyType || typeof v !== valueType) {
          throw new TypeError(`Wrong type for entry[${k},${v}]`);
        }
      }
    }
    this.#map = new Map(entries); // entriesに値がなく、undefinedでも空のMapが作成される：mdn引用
    this.keyType = keyType;
    this.valueType = valueType;
  }

  set(key, value) {
    if (this.keyType && typeof key !== this.keyType) {
      throw new TypeError(`${key} is not of type ${this.keyType}`);
    }
    if (this.valueType && typeof value !== this.valueType) {
      throw new TypeError(`${value} is not of type ${this.valueType}`);
    }
    // return this.#map.set(key, value); // これだと隠したthis.mapのset()を抜きだして型エラーを突破できてしまう
    this.#map.set(key, value);
    return this; // 本来のMapもMap自身を返す
  }

  get size() {
    return this.#map.size;
  }

  get(key) {
    return this.#map.get(key);
  }

  has(key) {
    return this.#map.has(key);
  }
}

// メモ：entriesの例
// const entries = [
//   ["name", "Taro"],
//   ["age", 26]
// ];
