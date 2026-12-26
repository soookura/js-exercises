# 解答

- none：改行やインデントはそのままに、エクスポートした2ファイルが**webpack_modules**にまとめられ、**webpack_require**を通して、index.cjs内で使用されている。p276と似た形。

- development：3ファイルそれぞれが1行でevalの中に記載されており、1つの**webpack_modules**にまとめられている。

- production：改行やインデントがない、BitSetがiと表記されているなどサイズを小さくしている。moduleやrequireも見当たらない？
