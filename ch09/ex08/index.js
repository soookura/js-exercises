// イベント時に発生するアクション
const Action = Object.freeze({
  NONE: Symbol("none"), // 何もしない
  SOUND_ALARM: Symbol("soundAlarm"), // アラームを鳴らす
  STOP_ALARM: Symbol("stopAlarm"), // アラームを止める
});

// GoF の State パターンを利用し、各状態をクラスとして独立させ、各イベントを各状態クラスのメソッドとして実装する
class Normal {
  setAlarm() {
    return { action: Action.NONE, next: new AlarmSet() };
  }
  cancelAlarm() {
    return { action: Action.NONE, next: this };
  }
  reachedToAlarmTime() {
    return { action: Action.NONE, next: this };
  }
  snooze() {
    return { action: Action.NONE, next: this };
  }
  elapseSnoozeTime() {
    return { action: Action.NONE, next: this };
  }
}

class AlarmSet {
  setAlarm() {
    return { action: Action.NONE, next: this };
  }
  cancelAlarm() {
    return { action: Action.NONE, next: new Normal() };
  }
  reachedToAlarmTime() {
    return { action: Action.SOUND_ALARM, next: new AlarmSounding() };
  }
  snooze() {
    return { action: Action.NONE, next: this };
  }
  elapseSnoozeTime() {
    return { action: Action.NONE, next: this };
  }
}

class AlarmSounding {
  setAlarm() {
    return { action: Action.NONE, next: this };
  }
  cancelAlarm() {
    return { action: Action.STOP_ALARM, next: new Normal() };
  }
  reachedToAlarmTime() {
    return { action: Action.NONE, next: this };
  }
  snooze() {
    return { action: Action.STOP_ALARM, next: new Snoozing() };
  }
  elapseSnoozeTime() {
    return { action: Action.NONE, next: this };
  }
}

class Snoozing {
  setAlarm() {
    return { action: Action.NONE, next: this };
  }
  cancelAlarm() {
    return { action: Action.NONE, next: new Normal() };
  }
  reachedToAlarmTime() {
    return { action: Action.NONE, next: this };
  }
  snooze() {
    return { action: Action.NONE, next: this };
  }
  elapseSnoozeTime() {
    return { action: Action.SOUND_ALARM, next: new AlarmSounding() };
  }
}

export { Action, Normal, AlarmSet, AlarmSounding, Snoozing };
