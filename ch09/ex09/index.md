# 解答

## 1

### 単一責任の原則 (single-responsibility principle)

- 1つのクラスは、単一の責任を持つべきという考え。多数の役割を1つに詰め込むと、バグが発生しやすくなる。

### 開放閉鎖の原則（open/closed principle）

- クラスは、拡張にはオープンで、変更にはクローズドであるべきという考え。そのクラスを使用している箇所が多い場合、既存のコードを変更すると影響が大きくなりやすいため、新しいクラスを足すだけで機能を増やせる設計にすべき。

### リスコフの置換原則（Liskov substitution principle）

- 子クラスは、親クラスが実行できることをすべてできるようにすべきという考え。子が親で決めた約束を守らないと、使う側が安心して親の型を使えなくなってしまう。

### インターフェース分離の原則 (Interface segregation principle)

- クラスは、役割を果たすために必要な動作のみを実行する必要があるという考え。いらない機能まで実装させると、無駄なだけでなく、意図しないバグの原因にもなる。

### 依存性逆転の原則（dependency inversion principle）

- 上位モジュール（何をしたいか）は、下位モジュール（具体的な手段）に直接依存してはいけず、2つの間に導入したインターフェースに依存するようにする。下位モジュールの方も、そのインターフェースに合わせて作るようにする。

#### 引用

- [イラストで理解するSOLID原則](https://qiita.com/baby-degu/items/d058a62f145235a0f007)

## 2

### 依存性逆転の原則（dependency inversion principle）について

#### 満たさないコード

- 上位であるスイッチのクラスで、直接下位の電球クラスを呼び出しているため、このスイッチが電球専用になってしまう。

```javascript
// 下位：電球
class LightBulb {
  turn_on() {
    // 電源を入れる
  }
}
// 上位：スイッチ
class Switch {
  constructor() {
    this.bulb = new LightBulb();
  }
  press() {
    this.bulb.turnOn();
  }
}
```

#### 満たすコード

- インターフェースを用意したことで、引数に指定した機器のスイッチを作ることができるようになった。扇風機のスイッチを作る際も、スイッチクラスのコードを変更する必要がなく、拡張性が高い。

```javascript
// インターフェース
class Device {
  turnOn() {
    throw new Error("turnOn() を実装してください");
  }
}

// 下位：電球
class LightBulb extends Device {
  turnOn() {
    // 電球を光らせる
  }
}

// 下位：扇風機
class Fan extends Device {
  turnOn() {
    // 羽を回す
  }
}

// 上位：スイッチ
class Switch {
  constructor(device) {
    this.device = device; // 外から受け取る
  }
  press() {
    this.device.turnOn();
  }
}
```
