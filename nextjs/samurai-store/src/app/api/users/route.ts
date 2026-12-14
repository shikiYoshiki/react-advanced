import { NextRequest, NextResponse } from "next/server";
import { executeQuery } from "@/lib/db";
import bcrypt from "bcrypt";

// メールアドレスの入力形式（使える記号は . と @ のみ）
const emailPattern = /^[a-zA-Z0-9.]+@[a-zA-Z0-9.]+$/;

// 同じメールアドレスの登録件数を取得（結果の型は { count: number }）
const countByEmailSql = `
  SELECT COUNT(*) AS count
  FROM users
  WHERE email = ?
;`;

// 一般ユーザーとして登録（? は name, email, ハッシュ化したパスワードの順）
const insertUserSql = `
  INSERT INTO users (name, email, password, is_admin, enabled)
  VALUES (?, ?, ?, false, true)
;`;

// TODO: POST(request) を定義して export する
export async function POST(request: NextRequest) {
  try {
    const { name, email, password } = await request.json();

    if (!name?.trim() || !email?.trim() || !password?.trim()) {
      return NextResponse.json(
        { message: "すべての項目を入力してください。" },
        { status: 400 },
      );
    }

    if (!emailPattern.test(email)) {
      return NextResponse.json(
        { message: "正しいメールアドレスの形式で入力してください。" },
        { status: 400 },
      );
    }

    const existingUser = await executeQuery<{ count: number }>(
      countByEmailSql,
      [email],
    );
    if (existingUser[0]?.count > 0) {
      return NextResponse.json(
        { message: "このメールアドレスはすでに登録されています。" },
        { status: 400 },
      );
    }

    if (password.length < 8) {
      return NextResponse.json(
        { message: "パスワードは8文字以上で入力してください。" },
        { status: 400 },
      );
    }

    const hashed = await bcrypt.hash(password, 10);

    await executeQuery(insertUserSql, [name, email, hashed]);
    return NextResponse.json({ message: "会員登録が完了しました。" });
    //   5. 失敗時は console.error でログを出し、ステータス500でメッセージを返す
  } catch (err) {
    console.error("会員登録エラー：", err);
    return NextResponse.json(
      { message: "サーバーエラーが発生しました。" },
      { status: 500 },
    );
  }
}
