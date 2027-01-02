// 特定の年と月(1-12)を数値の引数で受け取り、その月の日数を返す関数
function getDaysInMonth(year, month) {
  // 翌月の0日目(前月の最終日)を設定することで、日数を算出する
  return new Date(year, month, 0).getDate();
}

// 期間の開始日と終了日を'YYYY-MM-DD'形式の日付で二つ引数で受け取り、その期間(開始日と終了日を含む)の土日以外の日数を返す関数
function countWeekdays(startDate, endDate) {
  const start = new Date(startDate); // 日時指定がないのでUTC
  const end = new Date(endDate);

  // startからendまで毎日曜日を確認し、土日以外であればカウントする
  let count = 0;
  for (let d = new Date(start); d <= end; d.setUTCDate(d.getUTCDate() + 1)) {
    const day = d.getUTCDay(); // 曜日を返す（0：日曜 ~ 6：土曜）
    if (day !== 0 && day !== 6) {
      count++;
    }
  }
  return count;
}

// 'YYYY-MM-DD'形式の日付とロケールを引数で受け取り、その日の曜日をロケールの形式の文字列で返す関数
function getDayOfWeek(dateString, locale) {
  const date = new Date(dateString); // UTC時刻
  return date.toLocaleDateString(locale, {
    weekday: "long", // 曜日の表示形式
    timeZone: "UTC", // 引数のsateStringはUTCとして読むため、表示のタイムゾーンもUTCでそろえる
  });
}

// ローカルのタイムゾーンにおいて先月 1 日 0 時 0 分 0 秒の Date オブジェクトを返す関数。
// ただし getMonth、setMonth は利用してはいけない。
function getFirstDayOfLastMonth() {
  const date = new Date();
  date.setDate(0); // ローカル時刻で先月の最終日を設定
  date.setDate(1); // 次に先月の1日に設定
  date.setHours(0, 0, 0, 0);
  return date;
}

export { getDaysInMonth, countWeekdays, getDayOfWeek, getFirstDayOfLastMonth };

// メモ：getDaysInMonth
// [mdn](https://developer.mozilla.org/ja/docs/Web/JavaScript/Reference/Global_Objects/Date/Date)
// => 例えば、new Date(2020, 5, 0) は、 2020 年 5 月 31 日を返します。

// メモ：countWeekdays
// [mdn](https://developer.mozilla.org/ja/docs/Web/JavaScript/Reference/Global_Objects/Date#%E6%97%A5%E6%99%82%E6%96%87%E5%AD%97%E5%88%97%E5%BD%A2%E5%BC%8F)
// => 日付のみの形式でもコンストラクタ関数への指定が可能
// => タイムゾーンオフセットがない場合、日付のみの形式は UTC 時刻として解釈され、日時形式は現地時間として解釈されます。
