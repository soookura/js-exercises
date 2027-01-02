<!-- JavaScript/TypeScript の有名な日付操作の OSS リポジトリであるdate-fns、Luxon、Day.jsのそれぞれが、src ディレクトリ以下がどのようなまとまりでモジュール分割されているか分析して、それぞれ 2、3 段落程度で記述しなさい。 -->

# 解答

## date-fns

- [src以下のコード](https://github.com/date-fns/date-fns/tree/main/pkgs/core/src)

```text
src/
├── addDays/
│   └── index.ts
├── addMonths/
│   └── index.ts
├── differenceInDays/
│   └── index.ts
.
.
.
├── _lib/
├── fp/
├── locale/
└── index.ts
```

- 日付を操作する関数ごとにディレクトリを分け、\_libには共通処理がまとめられている。

- src直下のindex.tsでは、すべての日付操作用の関数がまとめて再エクスポートされている。これによってユーザーは、内部のファイル構成を意識させずに、共通の入り口から関数のimportが可能になる。

## Luxon

- [src以下のコード](https://github.com/moment/luxon/tree/master/src)

```text
src/
├── datetime.js
├── duration.js
.
.
.
├── impl/
│   ├── formatter.js
│   ├── locale.js
│   └── ...
└── zones/
    ├── IANAZone.js
    ├── FixedOffsetZone.js
    └── ...
```

- src直下では、主要なファイルとして、日時を表現するクラスを持つdatetime.jsや、時間の長さを表現するクラスを持つduration.jsなど、概念ごとにモジュールを区別している。

- implディレクトリでは、日時のフォーマット処理など、主要なクラスで使用される共通処理がまとめられ、タイムゾーンに関する実装のみzonesディレクトリにまとめられている。

## Day.js

- [src以下のコード](https://github.com/iamkun/dayjs/tree/dev/src)

```text
src/
├── index.js
├── constant.js
├── utils.js
├── locale/
│   ├── en.js
│   └── ja.js
└── plugin/
    ├── utc/
    │   └── index.js
    ├── timezone/
        └── index.js
```

- src直下のindex.jsにはコアの機能が書かれている。utils.jsには共通処理、constant.jsには定数と、役割ごとにモジュールが区別され、それぞれがindex.jsで使用されている。

- localeディレクトリには、en.js, ja.jsなど国ごとの日付ルールが分けられてまとめられており、pluginディレクトリには、UTCやタイムゾーンなどの追加機能を、機能ごとに分割する形でおかれている。
