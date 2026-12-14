import { executeQuery } from "@/lib/db";
import { NextRequest, NextResponse } from "next/server";
import { type ProductData } from "@/types/product";

// 商品データの型定義
type Product = Omit<ProductData, "description">;

// 全商品のデータを取得
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);

    let page = Number(searchParams.get("page")) || 1;
    let perPage = Number(searchParams.get("perPage")) || 16;

    page = Math.max(1, Math.min(page, 1000));
    perPage = Math.max(1, Math.min(perPage, 100));

    const offset = (page - 1) * perPage;

    const sort = searchParams.get("sort") ?? "new";

    let order = "";
    switch (sort) {
      case "priceAsc":
        order = "ORDER BY price ASC";
        break;

      case "new":
      default:
        order = "ORDER BY created_at DESC";
        break;
    }

    const keyword = searchParams.get("keyword")?.trim() || "";

    const where = keyword ? "WHERE (name LIKE ? OR description LIKE ?)" : "";

    const whereParams = keyword ? [`%${keyword}%`, `%${keyword}%`] : [];

    const productsParams = [...whereParams, perPage, offset];

    const countParams = [...whereParams];

    // 2つのデータベース操作を並行処理で実施
    const [products, totalItemsResult] = await Promise.all([
      // LIMITとOFFSETを使い、現在のページに表示する商品データだけを取得
      executeQuery<Product>(
        `
        SELECT *
        FROM products
        ${where}
        ${order}
        LIMIT ?
        OFFSET ?
        ;`,
        productsParams,
      ),
      // 商品データの全件数を取得
      executeQuery<{ count: number }>(
        `
        SELECT COUNT(*) AS count
        FROM products
        ${where}
        ;`,
        countParams,
      ),
    ]);

    const totalItems = totalItemsResult[0].count;
    const totalPages = Math.max(1, Math.ceil(totalItems / perPage));

    return NextResponse.json({
      products,
      pagination: { currentPage: page, perPage, totalItems, totalPages },
    });
  } catch (err) {
    console.error("商品取得エラー：", err);
    return NextResponse.json(
      { message: "サーバーエラーが発生しました。" },
      { status: 500 },
    );
  }
}
