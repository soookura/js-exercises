export class LinkedList {
  #head = null;
  #tail = null;

  constructor() {
    this.#head = null;
    this.#tail = null;
  }

  push(value) {
    const newNode = { value, next: null };
    if (!this.#head) {
      this.#head = newNode;
      this.#tail = newNode;
    } else {
      this.#tail.next = newNode;
      this.#tail = newNode;
    }
  }

  pushAll(...items) {
    items.forEach((item) => this.push(item));
  }

  toString() {
    let current = this.#head;
    const values = [];
    while (current) {
      values.push(current.value);
      current = current.next;
    }
    return "[" + values.join(", ") + "]";
  }
}

/**
 * 要素のpush回数を記録するLinkedList
 */
// export class InstrumentedLinkedList extends LinkedList {
//   #pushCount = 0;

//   /**
//    * 要素のpush操作が行われた回数
//    */
//   get pushCount() {
//     return this.#pushCount;
//   }

//   push(item) {
//     super.push(item);
//     this.#pushCount++;
//   }

//   pushAll(...items) {
//     super.pushAll(...items);
//     this.#pushCount += items.length;
//   }
// }

// 上のpushAll()でカウントが二重になる理由
// 例えば、インスタンスlistを作り、list.pushAll("A", "B")を実行する
// 内部のsuper.pushAll("A", "B")では、スーパークラスであるLinkedListのpushAllにアクセスしながらも、
// メソッドの呼び出しコンテキストはlistを保つ(this = list)
// そのため、pushAll内の各ループ上で実行される、this.push()ではlist.push()、
// つまりInstrumentedLinkedListのpushメソッドを使用され、この中でもpushCountが1回増えるため、
// itemsの要素数の2倍、カウントされることとになる。

export class InstrumentedLinkedList {
  #pushCount = 0;
  #linkedList = new LinkedList();

  get pushCount() {
    return this.#pushCount;
  }

  push(item) {
    this.#linkedList.push(item);
    this.#pushCount++;
  }

  pushAll(...items) {
    this.#linkedList.pushAll(...items);
    this.#pushCount += items.length;
  }

  toString() {
    return this.#linkedList.toString();
  }
}

// メモ
// this.linkedListが外部から直接操作可能だと、pushCountが以下のように正しく動作しないため、プライベートに閉じる
// const list = new InstrumentedLinkedList()
// list.linkedList.push("A")
// list.pushCount = 0
