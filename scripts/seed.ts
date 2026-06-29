import fs from "fs";
import path from "path";

import { parseInput } from "../src/lib/parser";
import { QuizPackage } from "../src/types/quiz";

const ROOT = process.cwd();

const INPUT_PATH = path.join(ROOT, "scripts", "input.txt");
const OUTPUT_DIR = path.join(ROOT, "packages");

function getNextPackageNumber(): number {
  if (!fs.existsSync(OUTPUT_DIR)) {
    fs.mkdirSync(OUTPUT_DIR, { recursive: true });
    return 1;
  }

  const files = fs.readdirSync(OUTPUT_DIR);

  let max = 0;

  for (const file of files) {
    const match = file.match(/^package-(\d+)\.json$/i);

    if (!match) continue;

    const number = Number(match[1]);

    if (number > max) {
      max = number;
    }
  }

  return max + 1;
}

function main() {
  console.clear();

  console.log("==========================================");
  console.log("📚 QUIZ IMPORTER");
  console.log("==========================================");
  console.log("");

  if (!fs.existsSync(INPUT_PATH)) {
    throw new Error("Không tìm thấy scripts/input.txt");
  }

  const content = fs.readFileSync(INPUT_PATH, "utf8");

  const parsed = parseInput(content);

  const packageNumber = getNextPackageNumber();

  const quizPackage: QuizPackage = {
    id: `package-${packageNumber}`,
    title: `Bộ ${packageNumber}`,
    total: parsed.questions.length,
    createdAt: new Date().toISOString(),
    questions: parsed.questions,
  };

  const output = path.join(
    OUTPUT_DIR,
    `package-${packageNumber}.json`
  );

  fs.writeFileSync(
    output,
    JSON.stringify(quizPackage, null, 2),
    "utf8"
  );

  console.log("✅ Import thành công");
  console.log("");

  console.log("Tên bộ      :", quizPackage.title);
  console.log("ID          :", quizPackage.id);
  console.log("Số câu hỏi  :", quizPackage.total);
  console.log("File tạo ra :", output);

  console.log("");

  console.log("==========================================");
}

try {
  main();
} catch (error) {
  console.error("");

  console.error("❌ IMPORT THẤT BẠI");

  console.error("");

  console.error(error);

  process.exit(1);
}