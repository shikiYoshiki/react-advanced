import { NextResponse } from "next/server";
import { executeQuery } from "@/lib/db";
import { type ProductData } from "@/types/product";

// 商品データの型定義
type Product = Pick<
  ProductData,
  "id" | "name" | "price" | "image_url" | "review_avg" | "review_count"
>;

// おすすめ商品：販売数が多い順に3件
const pickUpSql = `
  SELECT id, name, price, image_url
  FROM products
  ORDER BY sales_count DESC
  LIMIT 3
;`;

// 新着商品：登録日時が新しい順に4件
const newArrivalSql = `
  SELECT id, name, price, image_url
  FROM products
  ORDER BY created_at DESC
  LIMIT 4
;`;

// 注目商品：注目商品フラグが立っている商品からランダムに4件
const hotItemsSql = `
  SELECT id, name, price, image_url
  FROM products
  WHERE is_featured = true
  ORDER BY RAND()
  LIMIT 4
;`;

export async function GET() {
  try {
    const [pickUp, newArrival, hotItems] = await Promise.all([
      executeQuery<Product>(pickUpSql),
      executeQuery<Product>(newArrivalSql),
      executeQuery<Product>(hotItemsSql),
    ]);
    return NextResponse.json({ pickUp, newArrival, hotItems });
  } catch (err) {
    console.error("トップページ商品取得エラー", err);
    return NextResponse.json(
      { message: "サーバーエラーが発生しました。" },
      { status: 500 },
    );
  }
}
