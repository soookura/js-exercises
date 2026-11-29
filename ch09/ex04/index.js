// classを使った記法
class Warrior_class {
  constructor(atk) {
    this.atk = atk;
  }
  attack() {
    return this.atk * 2;
  }
}

class MagicWarrior_class extends Warrior_class {
  constructor(atk, mgc) {
    super(atk);
    this.mgc = mgc;
  }
  attack() {
    return super.attack() + this.mgc;
  }
}

// prototypeを使った記法
function Warrior_prototype(atk) {
  this.atk = atk;
}
Warrior_prototype.prototype = {
  attack() {
    return this.atk * 2;
  },
};

function MagicWarrior_prototype(atk, mgc) {
  // コンストラクト呼び出しをされた際に、atkの値はコンストラクタ関数：Warrior_prototypeに追従できるようにする
  Warrior_prototype.call(this, atk);
  this.mgc = mgc;
}
// 戦士クラスのプロトタイプを継承したうえで、attackメソッドを上書きする
// .prototype.constructorは魔法戦士クラスを参照するように修正
MagicWarrior_prototype.prototype = Object.create(Warrior_prototype.prototype);
MagicWarrior_prototype.prototype.constructor = MagicWarrior_prototype;
MagicWarrior_prototype.prototype.attack = function () {
  // 魔法戦士のattackメソッドでは、戦士としての attackの値を引き継ぐようにする
  const attackFromWarrior = Warrior_prototype.prototype.attack.call(this);
  return attackFromWarrior + this.mgc;
};

export {
  Warrior_class,
  MagicWarrior_class,
  Warrior_prototype,
  MagicWarrior_prototype,
};
