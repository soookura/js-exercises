# 解答

- ch11/ex04/index.js の実装を完成させ型付き配列と通常の配列で行列の乗算の速度を比較してみなさい。また実行する前にどのような結果になるか予測しなさい。

## 予想

- Float64Arrayの要素は、JavaScriptの通常の数値と同じ型（書籍p303より）で必要なメモリが同じであるため、実行速度は変わらない予想。

## 結果1

```console
// 一回目
arrayMultiply: 970.8796000000002
typedArrayMultiply: 1531.0596

// 二回目
arrayMultiply: 1054.4630000000002
typedArrayMultiply: 1643.3980999999999


// 三回目
arrayMultiply: 901.2098999999998
typedArrayMultiply: 1365.3197999999998
```

- むしろ型付き配列のほうが速度が遅かった。
- [N, K, M] の値を小さくしても、基本型付き配列のほうが遅かった。
- 通常の配列も内部で最適化されており、計算処理はむしろ通常配列を使用したほうが良い？

## 結果2

- [N, K, M] の値を変えずに、Float32Arrayで再計測したところ、より顕著におそくなった。
- JavaScriptでは数値計算の際は64ビット使用する。そのために行列から数値を抜き出す際に32ビットから64ビットに変換、resultへの結果格納の際に32ビットに再変換を行って遅くなったと考えられる。

```console
// 一回目
arrayMultiply: 1066.0225
typedArrayMultiply: 4017.7509999999993

// 二回目
arrayMultiply: 881.2046999999998
typedArrayMultiply: 3121.529200000001


// 三回目
arrayMultiply: 1678.2652000000007
typedArrayMultiply: 2867.0753999999997
```
