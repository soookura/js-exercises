// 各拡張子のマジックバイトは問題文中のwikipediaから取得
// 引数はArrayBuffer
export function detectFileType(buffer) {
  // 各拡張子のマジックバイト
  const PDF_MAGIC_BYTES = [[0x25, 0x50, 0x44, 0x46, 0x2d]];
  const ZIP_MAGIC_BYTES = [
    [0x50, 0x4b, 0x03, 0x04],
    [0x50, 0x4b, 0x05, 0x06],
    [0x50, 0x4b, 0x07, 0x08],
  ];
  const GIF_MAGIC_BYTES = [
    [0x47, 0x49, 0x46, 0x38, 0x37, 0x61],
    [0x47, 0x49, 0x46, 0x38, 0x39, 0x61],
  ];
  const PNG_MAGIC_BYTES = [[0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]];

  // 引数のbufferを持つデータ
  const data = new Uint8Array(buffer);

  const isMatch = (magicBytes) =>
    magicBytes.some((pattern) =>
      pattern.every((byte, index) => data[index] === byte),
    );

  if (isMatch(PDF_MAGIC_BYTES)) {
    return "PDF";
  } else if (isMatch(ZIP_MAGIC_BYTES)) {
    return "ZIP";
  } else if (isMatch(GIF_MAGIC_BYTES)) {
    return "GIF";
  } else if (isMatch(PNG_MAGIC_BYTES)) {
    return "PNG";
  } else {
    return "UNKNOWN";
  }
}
