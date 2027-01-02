# 問題

- メールアドレスの正規表現として一般的には何を使うのが良いと考えられるか調べて記述しなさい。

## 解答

- 自身のプロジェクトでは、"zod"というスキーマバリデーションライブラリが使用されている。
- 自作せず、広く使用されているライブラリを採用するのがよいと思う。独自の正規表現はex08でも述べたようなReDoSなどの悪意ある攻撃に繋がりそう。

```javascript
import * as z from "zod";

const emailSchema = z.email({
  error: "正しいメールアドレスを入力してください",
});
emailSchema.parse("user@example.com");
```

- [引用](https://zod.dev/api#emails)

- [その正規表現の書き方で大丈夫？ ReDoS 攻撃の怖さと対策方法](https://yamory.io/blog/about-redos-attack)
