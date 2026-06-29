import { Question, ParsedQuiz } from "../types/quiz";

// Ánh xạ chữ cái lựa chọn sang chỉ số mảng (A -> 0, B -> 1, ...)
const LETTER_INDEX: Record<string, number> = {
  A: 0,
  B: 1,
  C: 2,
  D: 3,
  E: 4,
  F: 5,
  G: 6,
  H: 7,
  I: 8,
  J: 9,
};

// Ánh xạ ngược từ chỉ số sang chữ cái để báo lỗi chính xác
const INDEX_TO_LETTER = ["A", "B", "C", "D", "E", "F", "G", "H", "I", "J"];

// Định nghĩa cấu trúc trung gian trong quá trình parse câu hỏi
interface RawQuestion {
  id: number;
  questionLines: string[];
  choicesMap: Map<string, string[]>;
}

/**
 * Kiểm tra xem một dòng có phải là tiêu đề cần bỏ qua (ví dụ: "PHẦN II", "QUIZ", v.v.) hay không.
 */
function isIgnoredLine(line: string): boolean {
  const upper = line.trim().toUpperCase();
  if (upper === "") return false;

  // Bỏ qua các dòng định dạng tiêu đề phần như PHẦN II, PHẦN III, QUIZ, v.v.
  if (/^PHẦN\s+[IVXLCDM]+/i.test(upper)) return true;
  if (/^QUIZ/i.test(upper)) return true;
  if (/^ĐỀ\s+THI/i.test(upper)) return true;
  if (/^BÀI\s+TẬP/i.test(upper)) return true;

  return false;
}

export function parseInput(content: string): ParsedQuiz {
  // Tách nội dung thành các dòng độc lập, hỗ trợ cả định dạng xuống dòng Windows (\r\n) và Unix (\n)
  const lines = content.split(/\r?\n/);

  let section: "BEFORE_QUESTIONS" | "QUESTIONS" | "ANSWERS" = "BEFORE_QUESTIONS";

  const parsedQuestions: Question[] = [];
  const questionIds = new Set<number>();

  let currentQuestion: RawQuestion | null = null;
  let currentChoiceState: string | null = null; // null biểu thị đang đọc đề bài, hoặc chưa có câu hỏi nào

  const answerLines: string[] = [];

  /**
   * Đóng câu hỏi hiện tại đang xử lý, chuẩn hóa dữ liệu và thêm vào danh sách kết quả.
   */
  function commitCurrentQuestion() {
    if (!currentQuestion) return;

    // Chuẩn hóa và nối các dòng nội dung câu hỏi
    let questionText = currentQuestion.questionLines.join("\n").trim();
    questionText = questionText.replace(/\n+$/, "").trim();

    const choices: string[] = [];
    const letters = Array.from(currentQuestion.choicesMap.keys()).sort();

    // Kiểm tra tính liên tục của các lựa chọn (ví dụ: không được phép có A, C mà thiếu B)
    for (let idx = 0; idx < letters.length; idx++) {
      const expectedLetter = INDEX_TO_LETTER[idx];
      if (letters[idx] !== expectedLetter) {
        throw new Error(
          `Câu ${currentQuestion.id} bị lỗi cấu trúc: mong đợi lựa chọn '${expectedLetter}' nhưng lại gặp '${letters[idx]}'.`
        );
      }
    }

    // Ghép các dòng nội dung của từng lựa chọn
    for (const letter of letters) {
      const choiceLines = currentQuestion.choicesMap.get(letter) || [];
      let choiceText = choiceLines.join("\n").trim();
      choiceText = choiceText.replace(/\n+$/, "").trim();

      if (choiceText === "") {
        throw new Error(`Câu ${currentQuestion.id} thiếu nội dung cho đáp án ${letter}.`);
      }

      choices.push(choiceText);
    }

    // Một câu hỏi hợp lệ tối thiểu phải có 2 lựa chọn (ví dụ câu hỏi Đúng/Sai)
    if (choices.length < 2) {
      throw new Error(`Câu ${currentQuestion.id} phải có ít nhất 2 lựa chọn.`);
    }

    // Kiểm tra trùng câu hỏi
    if (questionIds.has(currentQuestion.id)) {
      throw new Error(`Trùng câu ${currentQuestion.id}.`);
    }

    questionIds.add(currentQuestion.id);

    parsedQuestions.push({
      id: currentQuestion.id,
      question: questionText,
      choices: choices,
      answer: [], // Sẽ được điền sau khi parse phần ĐÁP ÁN
    });

    currentQuestion = null;
    currentChoiceState = null;
  }

  // --- VÒNG LẶP STATE MACHINE DUYỆT TỪNG DÒNG ---
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    const trimmedLine = line.trim();

    // 1. Nhận diện chuyển đổi vùng dữ liệu (Section Boundaries)
    if (/^={3,}\s*CÂU\s*HỎI\s*={3,}/i.test(trimmedLine)) {
      section = "QUESTIONS";
      continue;
    }

    if (/^={3,}\s*ĐÁP\s*ÁN\s*={3,}/i.test(trimmedLine)) {
      commitCurrentQuestion(); // Đóng câu hỏi cuối cùng trước khi chuyển sang phần đáp án
      section = "ANSWERS";
      continue;
    }

    // Nếu chưa bắt đầu phần CÂU HỎI, bỏ qua dòng rác ở đầu tệp
    if (section === "BEFORE_QUESTIONS") {
      continue;
    }

    // --- PHẦN XỬ LÝ CÂU HỎI ---
    if (section === "QUESTIONS") {
      // Nhận diện dòng bắt đầu câu hỏi mới (ví dụ: "Câu 1:", "Câu  27 :")
      const questionMatch = trimmedLine.match(/^\s*Câu\s*(\d+)\s*:\s*(.*)$/i);

      if (questionMatch) {
        commitCurrentQuestion(); // Đóng câu hỏi đang xử lý dở dang (nếu có)

        const qId = Number(questionMatch[1]);
        const remainingText = questionMatch[2].trim();

        currentQuestion = {
          id: qId,
          questionLines: remainingText ? [remainingText] : [],
          choicesMap: new Map<string, string[]>(),
        };
        currentChoiceState = null;
        continue;
      }

      // Nhận diện dòng bắt đầu một lựa chọn (ví dụ: "A. abc", "B. ")
      const choiceMatch = trimmedLine.match(/^\s*([A-Z])\.\s*(.*)$/);

      if (choiceMatch && currentQuestion) {
        const choiceLetter = choiceMatch[1];
        const remainingText = choiceMatch[2].trim();

        currentChoiceState = choiceLetter;

        if (!currentQuestion.choicesMap.has(choiceLetter)) {
          currentQuestion.choicesMap.set(choiceLetter, []);
        }

        if (remainingText) {
          currentQuestion.choicesMap.get(choiceLetter)!.push(remainingText);
        }
        continue;
      }

      // Nhận diện và xử lý các dòng nội dung bổ sung (câu hỏi nhiều dòng hoặc lựa chọn nhiều dòng)
      if (currentQuestion) {
        if (currentChoiceState === null) {
          // Đang đọc phần nội dung câu hỏi
          if (trimmedLine !== "" || currentQuestion.questionLines.length > 0) {
            if (!isIgnoredLine(trimmedLine)) {
              currentQuestion.questionLines.push(line);
            }
          }
        } else {
          // Đang đọc phần nội dung của lựa chọn hiện tại
          if (trimmedLine !== "" || currentQuestion.choicesMap.get(currentChoiceState)!.length > 0) {
            currentQuestion.choicesMap.get(currentChoiceState)!.push(line);
          }
        }
      }
      continue;
    }

    // --- PHẦN THU THẬP ĐÁP ÁN ---
    if (section === "ANSWERS") {
      answerLines.push(line);
    }
  }

  // Đảm bảo đóng câu hỏi cuối cùng nếu kết thúc tệp mà chưa gặp ranh giới đáp án rõ ràng
  commitCurrentQuestion();

  // --- XỬ LÝ VÀ MAP ĐÁP ÁN SỬ DỤNG REGEX TOÀN CỤC ---
  const answerText = answerLines.join("\n");

  // Debug: Kiểm tra xem Parser có đọc trọn vẹn và đúng phân đoạn ĐÁP ÁN không
  console.log("=== DEBUG: PHÂN ĐOẠN ĐÁP ÁN (500 ký tự đầu) ===");
  console.log(answerText.substring(0, 500));
  console.log("=============================================");

  const answersMap = new Map<number, number[]>();

  // Regex thông minh: Hỗ trợ "Câu XX: A", "Câu XX: A hoặc B", "Câu XX: A và B"
  const answerRegex = /Câu\s*(\d+)\s*:\s*([A-J](?:\s*(?:hoặc|và)\s*[A-J])*)/gi;
  let match: RegExpExecArray | null;

  while ((match = answerRegex.exec(answerText)) !== null) {
    const qId = Number(match[1]);
    const rawAnswers = match[2];

    if (answersMap.has(qId)) {
      throw new Error(`Trùng đáp án câu ${qId}.`);
    }

    // Tách các ký tự đáp án bằng cách chuẩn hóa các liên từ
    const letters = rawAnswers
      .replace(/hoặc/gi, " ")
      .replace(/và/gi, " ")
      .replace(/[,;\.\+]/g, " ")
      .toUpperCase()
      .split(/\s+/)
      .filter((x) => x !== "");

    const answerIndexes: number[] = [];
    for (const letter of letters) {
      if (LETTER_INDEX[letter] !== undefined) {
        answerIndexes.push(LETTER_INDEX[letter]);
      }
    }

    if (answerIndexes.length === 0) {
      throw new Error(`Không tìm thấy đáp án hợp lệ cho câu ${qId} trong chuỗi: "${rawAnswers}"`);
    }

    answersMap.set(qId, answerIndexes);
  }

  // Debug: In thông tin đáp án thu thập được sau khi parse xong để theo dõi
  console.log("=== DEBUG: THỐNG KÊ ĐÁP ÁN PARSE ĐƯỢC ===");
  console.log({
    totalAnswers: answersMap.size,
    first: answersMap.get(1),
    second: answersMap.get(2),
    third: answersMap.get(3),
  });
  console.log("========================================");

  // --- KIỂM TRA TOÀN VẸN DỮ LIỆU (VALIDATION) ---

  // 1. Sắp xếp danh sách câu hỏi theo ID tăng dần
  parsedQuestions.sort((a, b) => a.id - b.id);

  // 2. Kiểm tra thiếu câu hỏi hoặc sai thứ tự liên tục
  for (let idx = 0; idx < parsedQuestions.length; idx++) {
    const expectedId = idx + 1;
    if (parsedQuestions[idx].id !== expectedId) {
      throw new Error(
        `Thiếu hoặc sai thứ tự câu hỏi. Mong đợi câu ${expectedId} nhưng gặp câu ${parsedQuestions[idx].id}.`
      );
    }
  }

  // 3. Kiểm tra tính hợp lệ và map đáp án vào từng câu hỏi
  for (const q of parsedQuestions) {
    const ans = answersMap.get(q.id);
    if (!ans || ans.length === 0) {
      throw new Error(`Thiếu đáp án câu ${q.id}.`);
    }

    // Kiểm tra xem chỉ số đáp án có vượt quá số lượng lựa chọn hiện có của câu hỏi hay không
    for (const index of ans) {
      if (index >= q.choices.length) {
        const letter = INDEX_TO_LETTER[index] || index.toString();
        throw new Error(
          `Đáp án chỉ định '${letter}' cho câu ${q.id} vượt quá số lượng lựa chọn hiện có của câu hỏi (chỉ có ${q.choices.length} lựa chọn).`
        );
      }
    }

    q.answer = ans;
  }

  // 4. Kiểm tra đáp án tham chiếu tới câu không tồn tại
  for (const qId of answersMap.keys()) {
    if (!questionIds.has(qId)) {
      throw new Error(`Đáp án câu ${qId} tham chiếu tới câu hỏi không tồn tại.`);
    }
  }

  // 5. Kiểm tra tính đồng bộ về số lượng (đảm bảo số lượng đáp án khớp hoàn toàn với số lượng câu hỏi)
  if (answersMap.size !== parsedQuestions.length) {
    for (const q of parsedQuestions) {
      if (!answersMap.has(q.id)) {
        throw new Error(`Thiếu đáp án câu ${q.id}.`);
      }
    }
    throw new Error(`Số lượng câu hỏi (${parsedQuestions.length}) và đáp án (${answersMap.size}) không khớp.`);
  }

  return { questions: parsedQuestions };
}