import fs from "fs";
import path from "path";

import { QuizPackage } from "../types/quiz";

const PACKAGE_DIR = path.join(process.cwd(), "packages");

export interface PackageSummary {
  id: string;
  title: string;
  total: number;
}

export function getAllPackages(): PackageSummary[] {
  if (!fs.existsSync(PACKAGE_DIR)) {
    return [];
  }

  const files = fs
    .readdirSync(PACKAGE_DIR)
    .filter((file) => file.endsWith(".json"))
    .sort();

  const summaries: PackageSummary[] = [];

  for (const file of files) {
    const fullPath = path.join(PACKAGE_DIR, file);

    try {
      const content = fs.readFileSync(fullPath, "utf8").trim();

      // Trường hợp tệp rỗng
      if (!content) {
        console.warn(`[Cảnh báo] File JSON đang trống: "${file}". Tự động bỏ qua.`);
        continue;
      }

      const quiz: QuizPackage = JSON.parse(content);

      summaries.push({
        id: quiz.id,
        title: quiz.title,
        total: quiz.total,
      });
    } catch (error) {
      // Ghi nhận lỗi chi tiết kèm tên file để bạn dễ dàng debug
      console.error(`[Lỗi] Không thể phân tích cú pháp (parse) file "${file}":`, error);
    }
  }

  return summaries;
}

export function getPackage(id: string): QuizPackage {
  const file = path.join(
    PACKAGE_DIR,
    `${id}.json`
  );

  if (!fs.existsSync(file)) {
    throw new Error(`Không tìm thấy bộ đề với ID: ${id}`);
  }

  const content = fs.readFileSync(file, "utf8").trim();

  if (!content) {
    throw new Error(`Tệp tin JSON của bộ đề "${id}" hiện đang trống.`);
  }

  try {
    return JSON.parse(content);
  } catch (error) {
    console.error(`[Lỗi] Lỗi phân tích cú pháp tệp JSON của bộ đề "${id}":`, error);
    throw new Error(`Dữ liệu bộ đề "${id}" bị lỗi cấu trúc JSON hoặc bị hỏng.`);
  }
}