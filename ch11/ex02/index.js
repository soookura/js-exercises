// f はオブジェクトを1つ引数に取る関数
export function cache(f) {
  const cachedMap = new WeakMap(); // クロージャーの活用
  return function (obj) {
    if (cachedMap.has(obj)) {
      return cachedMap.get(obj);
    } else {
      const result = f(obj);
      cachedMap.set(obj, result);
      return result;
    }
  };
}

export function slowFn(obj) {
  // 時間のかかる処理
  // 1からプロパティ名nの値までの和を出す関数
  let total = 0;
  for (let i = 1; i <= obj.n; i++) {
    total += i;
  }
  return total;
}

// cachedSlowFnを同じ引数で複数回呼び出すと、2回目以降はキャッシュが返る
// const cachedSlowFn = cache(slowFn);
