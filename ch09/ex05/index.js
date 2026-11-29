export function instanceOf(object, constructor) {
  return Object.prototype.isPrototypeOf.call(constructor.prototype, object);
}

// メモ;
// isPrototypeOf()：あるオブジェクトが、別のオブジェクトのプロトタイプチェーンに存在するか調べる
// Object.getPrototypeOf()：あるオブジェクトの直接のプロトタイプを取得する
