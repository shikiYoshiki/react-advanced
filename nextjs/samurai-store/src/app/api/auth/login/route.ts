import { NextRequest, NextResponse } from "next/server";
import bcrypt from "bcrypt";
import { executeQuery } from "@/lib/db";
// TODO: jwt.ts ができたら generateToken を import する

// JWTのクッキー名
const JWT_COOKIE = "authToken";

// ログインに使うユーザーデータの型定義
type LoginUser = {
  id: number;
  name: string;
  email: string;
  password: string; // ハッシュ化されたパスワード
  is_admin: boolean;
};

// メールアドレスが一致する、有効なユーザーを取得
const findUserSql = `
  SELECT *
  FROM users
  WHERE email = ? AND enabled = TRUE
;`;

// TODO: POST(request) を定義して export する
//   1. request.json() から email / password を取り出す
//   2. 未入力ならステータス400「メールアドレスとパスワードを入力してください。」
//   3. ユーザーを検索し、いなければステータス401「メールアドレスまたはパスワードが違います。」
//   4. bcrypt.compare() でパスワードを照合し、違えば3と同じ401を返す
//   5. generateToken() でトークンを作る（userId / name / email / isAdmin）
//   6. 「ログイン成功」のレスポンスを作り、response.cookies.set() でトークンを保存して返す
//      name: JWT_COOKIE / value: トークン / httpOnly: true
//      secure: 本番環境のときだけ true / sameSite: "strict"
//      maxAge: 1時間（秒単位） / path: "/"
//   7. 失敗時は console.error でログを出し、ステータス500でメッセージを返す
