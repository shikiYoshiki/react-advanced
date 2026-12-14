"use client"; // クライアント（ブラウザ）側で動作

import React from "react";
import { useRouter, useSearchParams } from "next/navigation";

// ページネーション共通コンポーネントに渡すデータ（props）の型定義
interface PaginationProps {
  currentPage: number;
  totalPages: number;
}

// ページネーション共通コンポーネント
export default function Pagination({
  currentPage,
  totalPages,
}: PaginationProps) {
  // TODO: useRouter() と useSearchParams() を使えるようにする
  const router = useRouter();
  const searchParams = useSearchParams();

  // TODO: handlePageChange(newPage) を定義する
  //   URLSearchParams で page を差し替え、router.push(`?${params.toString()}`) で遷移
  const handlePageChange = (newPage: number) => {
    const params = new URLSearchParams(searchParams.toString());
    params.set("page", String(newPage));
    router.push(`?${params.toString()}`);
  };

  // ページネーション系ボタンの共通スタイルを定義
  const baseClasses =
    "min-w-9 h-9 rounded border border-gray-300 mx-1 cursor-pointer";
  const hover = "hover:bg-gray-100 hover:text-gray-800";
  const active = "bg-indigo-500 text-white border-indigo-500";
  const disabled = "opacity-50";

  return (
    <nav
      className="flex justify-center items-center mt-8"
      aria-label="ページネーション"
    >
      {/* TODO: 前へ（&lt;）ボタン：1ページ目なら disabled */}
      <button
        onClick={() => handlePageChange(currentPage - 1)}
        disabled={currentPage === 1}
        className={`${baseClasses} text-gray-700 ${hover} ${currentPage === 1 ? disabled : ""}`}
      >
        &lt;
      </button>
      {/* TODO: Array.from({ length: totalPages }, ...) で各ページ番号ボタン：現在ページは active */}
      {Array.from({ length: totalPages }, (_, i) => {
        const page = i + 1;

        const isActive = page === currentPage;
        return (
          <button
            key={page}
            onClick={() => handlePageChange(page)}
            disabled={isActive}
            className={`${baseClasses} ${isActive ? active : "text-gray-700 " + hover}`}
          >
            {page}
          </button>
        );
      })}

      {/* TODO: 次へ（&gt;）ボタン：最終ページなら disabled */}
      <button
        onClick={() => handlePageChange(currentPage + 1)}
        disabled={currentPage === totalPages}
        className={`${baseClasses} text-gray-700 ${hover} ${currentPage === totalPages ? disabled : ""}`}
      >
        &gt;
      </button>
    </nav>
  );
}
