import { NextResponse } from "next/server";

// JWTのクッキー名
const JWT_COOKIE = "authToken";

// TODO: POST() を定義して export する
//   1. NextResponse.redirect() で /?logged-out=1 へのリダイレクトを作る
//      （new URL() の第2引数に process.env.BASE_URL を渡す）
//   2. response.cookies.delete() でクッキーを削除する（path はログイン時と同じ "/"）
//   3. レスポンスを返す
//   4. 失敗時は console.error でログを出し、ステータス500でメッセージを返す
