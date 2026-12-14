// TODO: jose をインストールしたら SignJWT / jwtVerify / type JWTPayload を import する

// TODO: 環境変数 JWT_SECRET から秘密鍵を取得する
//   - 設定されていなければ「環境変数JWT_SECRETが設定されていません。」のエラーを投げる
//   - new TextEncoder().encode() で Uint8Array に変換し、secret に入れる

// TODO: トークンを生成する関数 generateToken(payload) を定義して export する
//   new SignJWT(payload) に続けて、次の4つをつなげる
//   - setProtectedHeader：アルゴリズムは HS256
//   - setIssuedAt       ：発行日時
//   - setExpirationTime ：有効期限は 1h
//   - sign              ：secret で署名

// TODO: トークンを検証する関数 verifyToken(token) を定義して export する
//   - jwtVerify() で検証し、payload を返す（algorithms は HS256 だけ許可）
//   - 失敗したら console.error でログを出し、null を返す

export {};
