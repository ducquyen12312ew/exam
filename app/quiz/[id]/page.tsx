'use client';

import React, { useState, useEffect } from 'react';

// Helper đơn giản thay thế cho thư viện clsx / tailwind-merge để đảm bảo không lỗi import
function clsx(...classes: any[]) {
  return classes.filter(Boolean).join(' ');
}

// Bộ dữ liệu câu hỏi mẫu chất lượng cao để hiển thị thực tế trên môi trường xem trước
const MOCK_QUESTIONS = [
  {
    id: 'q1',
    text: 'Thủ đô của Việt Nam là thành phố nào?',
    options: ['TP. Hồ Chí Minh', 'Hà Nội', 'Đà Nẵng', 'Hải Phòng'],
    correctAnswer: 1,
    explanation: 'Hà Nội là thủ đô của nước Cộng hòa Xã hội Chủ nghĩa Việt Nam, là trung tâm chính trị, văn hóa và giáo dục lớn.'
  },
  {
    id: 'q2',
    text: 'Ngôn ngữ lập trình nào được sử dụng phổ biến nhất để phát triển giao diện Web?',
    options: ['Python', 'C++', 'JavaScript', 'Java'],
    correctAnswer: 2,
    explanation: 'JavaScript là ngôn ngữ lập trình cốt lõi của Web, được hỗ trợ bởi tất cả các trình duyệt hiện đại.'
  },
  {
    id: 'q3',
    text: 'Hành tinh nào gần Mặt Trời nhất trong Hệ Mặt Trời?',
    options: ['Sao Kim', 'Sao Hỏa', 'Sao Thủy', 'Trái Đất'],
    correctAnswer: 2,
    explanation: 'Sao Thủy (Mercury) là hành tinh nằm gần Mặt Trời nhất.'
  },
  {
    id: 'q4',
    text: 'Công thức hóa học của nước là gì?',
    options: ['CO2', 'H2O', 'NaCl', 'O2'],
    correctAnswer: 1,
    explanation: 'Nước được cấu tạo từ hai nguyên tử Hydro và một nguyên tử Oxy.'
  },
  {
    id: 'q5',
    text: 'Ký hiệu hóa học của vàng là gì?',
    options: ['Ag', 'Fe', 'Cu', 'Au'],
    correctAnswer: 3,
    explanation: 'Au bắt nguồn từ từ tiếng Latin "Aurum", nghĩa là hào quang rực rỡ.'
  },
  {
    id: 'q6',
    text: 'Ai là tác giả của tác phẩm văn học kinh điển "Truyện Kiều"?',
    options: ['Nguyễn Trãi', 'Nguyễn Du', 'Hồ Xuân Hương', 'Cao Bá Quát'],
    correctAnswer: 1,
    explanation: 'Truyện Kiều do đại thi hào Nguyễn Du sáng tác dựa trên tác phẩm Kim Vân Kiều truyện.'
  },
  {
    id: 'q7',
    text: 'Đỉnh núi nào cao nhất thế giới?',
    options: ['Phú Sĩ', 'Everest', 'K2', 'Fansipan'],
    correctAnswer: 1,
    explanation: 'Đỉnh Everest thuộc dãy Himalaya có độ cao 8.848m so với mực nước biển.'
  },
  {
    id: 'q8',
    text: 'Quốc gia nào có diện tích lớn nhất thế giới?',
    options: ['Trung Quốc', 'Hoa Kỳ', 'Nga', 'Canada'],
    correctAnswer: 2,
    explanation: 'Nga là quốc gia lớn nhất thế giới với tổng diện tích khoảng 17.1 triệu km².'
  },
  {
    id: 'q9',
    text: 'Đơn vị đo cường độ dòng điện là gì?',
    options: ['Volt (V)', 'Ampere (A)', 'Ohm (Ω)', 'Watt (W)'],
    correctAnswer: 1,
    explanation: 'Ampere là đơn vị đo cường độ dòng điện trong hệ đo lường quốc tế SI.'
  },
  {
    id: 'q10',
    text: 'Năm nào nước Việt Nam hoàn toàn thống nhất hai miền Nam Bắc?',
    options: ['1945', '1954', '1975', '1986'],
    correctAnswer: 2,
    explanation: 'Ngày 30 tháng 4 năm 1975 đánh dấu mốc lịch sử giải phóng miền Nam, thống nhất đất nước.'
  },
  {
    id: 'q11',
    text: 'Tế bào quang điện dùng để biến đổi năng lượng ánh sáng thành năng lượng nào?',
    options: ['Nhiệt năng', 'Cơ năng', 'Điện năng', 'Hóa năng'],
    correctAnswer: 2,
    explanation: 'Tế bào quang điện chuyển đổi trực tiếp năng lượng ánh sáng Mặt Trời thành điện năng nhờ hiệu ứng quang điện.'
  },
  {
    id: 'q12',
    text: 'Hệ điều hành Android được phát triển chủ yếu bởi tập đoàn nào?',
    options: ['Apple', 'Microsoft', 'Google', 'Samsung'],
    correctAnswer: 2,
    explanation: 'Hệ điều hành Android được mua lại và phát triển mạnh mẽ bởi Google từ năm 2005.'
  },
  {
    id: 'q13',
    text: 'Đại dương nào có diện tích lớn nhất thế giới?',
    options: ['Đại Tây Dương', 'Ấn Độ Dương', 'Bắc Băng Dương', 'Thái Bình Dương'],
    correctAnswer: 3,
    explanation: 'Thái Bình Dương chiếm hơn một phần ba diện tích bề mặt Trái Đất.'
  },
  {
    id: 'q14',
    text: 'Hợp chất nào chiếm tỉ lệ cao nhất trong không khí sạch?',
    options: ['Oxy (O2)', 'Nitơ (N2)', 'Cacbonic (CO2)', 'Argon (Ar)'],
    correctAnswer: 1,
    explanation: 'Khí Nitơ chiếm khoảng 78% thể tích bầu khí quyển Trái Đất.'
  },
  {
    id: 'q15',
    text: 'Đàn bầu là nhạc cụ truyền thống của quốc gia nào?',
    options: ['Trung Quốc', 'Việt Nam', 'Nhật Bản', 'Hàn Quốc'],
    correctAnswer: 1,
    explanation: 'Đàn bầu (độc huyền cầm) là nhạc cụ thuần túy bản địa đặc sắc nhất của Việt Nam.'
  },
  {
    id: 'q16',
    text: 'Bộ phận nào trong máy tính được coi là "não bộ" thực hiện mọi tính toán?',
    options: ['RAM', 'GPU', 'CPU', 'Ổ cứng SSD'],
    correctAnswer: 2,
    explanation: 'CPU (Central Processing Unit) là bộ vi xử lý trung tâm điều khiển và xử lý dữ liệu.'
  },
  {
    id: 'q17',
    text: 'Thành phố nào được mệnh danh là "Thành phố sương mù" của Việt Nam?',
    options: ['Sapa', 'Đà Lạt', 'Tam Đảo', 'Mộc Châu'],
    correctAnswer: 1,
    explanation: 'Đà Lạt nổi tiếng với khí hậu ôn đới quanh năm và sương mù lãng mạn bao phủ.'
  },
  {
    id: 'q18',
    text: 'Châu lục nào lạnh nhất và khô nhất trên Trái Đất?',
    options: ['Châu Á', 'Châu Âu', 'Châu Mỹ', 'Châu Nam Cực'],
    correctAnswer: 3,
    explanation: 'Châu Nam Cực là hoang mạc lớn nhất, lạnh nhất và nhiều gió nhất hành tinh.'
  },
  {
    id: 'q19',
    text: 'Tác giả của loạt tiểu thuyết nổi tiếng "Harry Potter" là ai?',
    options: ['J.K. Rowling', 'Stephen King', 'George R.R. Martin', 'J.R.R. Tolkien'],
    correctAnswer: 0,
    explanation: 'J.K. Rowling viết bộ truyện nổi tiếng này kể về thế giới phép thuật huyền bí.'
  },
  {
    id: 'q20',
    text: 'Vạn Lý Trường Thành là kỳ quan nằm ở quốc gia nào?',
    options: ['Ấn Độ', 'Ai Cập', 'Trung Quốc', 'Hy Lạp'],
    correctAnswer: 2,
    explanation: 'Vạn Lý Trường Thành được xây dựng bằng đất đá để bảo vệ Trung Hoa khỏi các cuộc tấn công phương bắc.'
  }
];

export default function App() {
  const [questions, setQuestions] = useState(MOCK_QUESTIONS);
  const [currentQuestionIdx, setCurrentQuestionIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [isStudyMode, setIsStudyMode] = useState(true); // true: Chế độ Luyện tập (Xem kết quả ngay), false: Chế độ Thi thử
  const [isShuffled, setIsShuffled] = useState(false);
  const [showResultModal, setShowResultModal] = useState(false);

  // Xử lý xáo trộn câu hỏi
  const handleShuffleToggle = () => {
    if (!isShuffled) {
      // Xáo trộn mảng câu hỏi
      const shuffled = [...questions].sort(() => Math.random() - 0.5);
      setQuestions(shuffled);
      setIsShuffled(true);
    } else {
      // Khôi phục về thứ tự gốc ban đầu
      setQuestions(MOCK_QUESTIONS);
      setIsShuffled(false);
    }
    // Reset lại câu đang chọn và câu trả lời để tránh nhầm lẫn
    setCurrentQuestionIdx(0);
    setAnswers({});
  };

  // Hỗ trợ chuyển câu hỏi bằng Phím Mũi Tên Trái/Phải trên bàn phím (Tiện lợi tối đa)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (questions.length === 0) return;
      
      if (e.key === 'ArrowLeft') {
        if (currentQuestionIdx > 0) {
          setCurrentQuestionIdx(currentQuestionIdx - 1);
        }
      } else if (e.key === 'ArrowRight') {
        if (currentQuestionIdx < questions.length - 1) {
          setCurrentQuestionIdx(currentQuestionIdx + 1);
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [currentQuestionIdx, questions.length]);

  const currentQuestion = questions[currentQuestionIdx];
  const userAnswer = answers[currentQuestionIdx];
  const isFirstQuestion = currentQuestionIdx === 0;
  const isLastQuestion = currentQuestionIdx === questions.length - 1;

  // Chọn đáp án
  const handleSelectOption = (optionIndex: number) => {
    setAnswers(prev => ({
      ...prev,
      [currentQuestionIdx]: optionIndex
    }));
  };

  // Tính toán kết quả thi
  const totalCorrect = questions.reduce((count, q, idx) => {
    return count + (answers[idx] === q.correctAnswer ? 1 : 0);
  }, 0);

  const resetQuiz = () => {
    setAnswers({});
    setCurrentQuestionIdx(0);
    setShowResultModal(false);
  };

  return (
    <div className="flex h-screen w-screen overflow-hidden bg-slate-50 font-sans text-slate-800">
      
      {/* SIDEBAR TỐI ƯU: Thu nhỏ ô chọn câu thành hàng 10 ô cực tiện */}
      <aside 
        className={clsx(
          "bg-white border-r border-slate-200 transition-all duration-300 flex flex-col shrink-0 overflow-hidden h-full z-20",
          isSidebarOpen ? "w-80" : "w-0"
        )}
      >
        {/* Tiêu đề Sidebar */}
        <div className="p-4 border-b border-slate-100 flex items-center justify-between shrink-0">
          <span className="font-bold text-slate-700 tracking-wide uppercase text-xs">Mục lục câu hỏi</span>
          <span className="text-xs bg-indigo-50 text-indigo-600 px-2 py-1 rounded-full font-semibold">
            {Object.keys(answers).length} / {questions.length} Đã làm
          </span>
        </div>

        {/* Ô CHỌN CÂU HỎI THU NHỎ - CHUẨN 1 HÀNG 10 CÂU */}
        <div className="flex-1 overflow-y-auto p-4 custom-scrollbar">
          <div className="grid grid-cols-10 gap-1.5">
            {questions.map((_, index) => {
              const isActive = currentQuestionIdx === index;
              const isAnswered = answers[index] !== undefined;

              return (
                <button
                  key={index}
                  onClick={() => setCurrentQuestionIdx(index)}
                  className={clsx(
                    "w-7 h-7 text-xs font-bold rounded-md flex items-center justify-center transition-all duration-150",
                    // Trạng thái đang chọn hiện tại
                    isActive && "bg-indigo-600 text-white shadow-md ring-2 ring-indigo-400 ring-offset-1 z-10",
                    // Trạng thái đã chọn đáp án nhưng không active
                    !isActive && isAnswered && "bg-emerald-500 text-white hover:bg-emerald-600",
                    // Trạng thái chưa làm và không active
                    !isActive && !isAnswered && "bg-slate-100 text-slate-600 hover:bg-slate-200 border border-slate-200/50"
                  )}
                  title={`Câu ${index + 1}`}
                >
                  {index + 1}
                </button>
              );
            })}
          </div>

          {/* Ghi chú màu sắc chỉ dẫn */}
          <div className="mt-8 pt-4 border-t border-slate-100 space-y-2.5 text-xs text-slate-500">
            <div className="flex items-center gap-2.5">
              <span className="w-3.5 h-3.5 rounded bg-indigo-600 ring-2 ring-indigo-400 ring-offset-1 inline-block" />
              <span className="font-medium">Đang làm hiện tại</span>
            </div>
            <div className="flex items-center gap-2.5">
              <span className="w-3.5 h-3.5 rounded bg-emerald-500 inline-block" />
              <span className="font-medium">Đã lựa chọn đáp án</span>
            </div>
            <div className="flex items-center gap-2.5">
              <span className="w-3.5 h-3.5 rounded bg-slate-100 border border-slate-200 inline-block" />
              <span className="font-medium">Chưa trả lời</span>
            </div>
          </div>
        </div>

        {/* Nút thoát / Về trang chủ ở đáy sidebar */}
        <div className="p-4 border-t border-slate-100 shrink-0 bg-slate-50/50">
          <button 
            onClick={() => alert("Chức năng quay về trang chủ.")}
            className="w-full py-2 px-4 rounded-lg text-sm font-semibold text-slate-600 hover:text-slate-900 bg-white border border-slate-200 hover:bg-slate-100 transition-colors flex items-center justify-center gap-2"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            Quay lại trang chủ
          </button>
        </div>
      </aside>

      {/* KHU VỰC CHÍNH CHỨA CÂU HỎI */}
      <div className="flex-1 flex flex-col h-full overflow-hidden relative">
        
        {/* Header điều khiển trên đầu */}
        <header className="bg-white border-b border-slate-200 px-6 py-3 shrink-0 flex items-center justify-between z-10">
          <div className="flex items-center gap-3">
            {/* Nút ẩn/hiện danh sách câu hỏi nhanh */}
            <button 
              onClick={() => setIsSidebarOpen(!isSidebarOpen)}
              className="p-2 hover:bg-slate-100 rounded-lg text-slate-500 transition-colors focus:outline-none"
              title="Ẩn/Hiện bảng danh sách câu hỏi"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={isSidebarOpen ? "M4 6h16M4 12h16M4 18h7" : "M4 6h16M4 12h16M4 18h16"} />
              </svg>
            </button>
            <h1 className="text-base font-bold text-slate-800 line-clamp-1">Bộ câu hỏi trắc nghiệm kiến thức tổng hợp</h1>
          </div>

          <div className="flex items-center gap-4">
            {/* Chế độ đảo câu hỏi */}
            <button
              onClick={handleShuffleToggle}
              className={clsx(
                "px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all border",
                isShuffled
                  ? "bg-amber-50 text-amber-700 border-amber-200"
                  : "bg-white text-slate-600 border-slate-200 hover:bg-slate-50"
              )}
            >
              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 1121.21 3v5h-5" />
              </svg>
              <span>{isShuffled ? "Đã xáo trộn" : "Đảo câu hỏi"}</span>
            </button>

            {/* Switch chuyển đổi Chế độ: Luyện tập / Thi thử */}
            <div className="flex items-center gap-2 bg-slate-100 p-1 rounded-lg border border-slate-200">
              <button
                onClick={() => setIsStudyMode(true)}
                className={clsx(
                  "px-2.5 py-1 text-xs font-bold rounded-md transition-all",
                  isStudyMode ? "bg-white text-indigo-600 shadow-sm" : "text-slate-500 hover:text-slate-800"
                )}
              >
                Luyện tập
              </button>
              <button
                onClick={() => setIsStudyMode(false)}
                className={clsx(
                  "px-2.5 py-1 text-xs font-bold rounded-md transition-all",
                  !isStudyMode ? "bg-white text-indigo-600 shadow-sm" : "text-slate-500 hover:text-slate-800"
                )}
              >
                Thi thử
              </button>
            </div>
          </div>
        </header>

        {/* Thanh tiến trình Progress Bar */}
        <div className="bg-white px-6 py-2 border-b border-slate-100 shrink-0">
          <div className="max-w-3xl mx-auto flex items-center gap-3">
            <div className="flex-1 bg-slate-100 h-2.5 rounded-full overflow-hidden">
              <div 
                className="bg-indigo-600 h-full transition-all duration-300 rounded-full" 
                style={{ width: `${((currentQuestionIdx + 1) / questions.length) * 100}%` }}
              />
            </div>
            <span className="text-xs font-bold text-slate-500 shrink-0">
              {Math.round(((currentQuestionIdx + 1) / questions.length) * 100)}%
            </span>
          </div>
        </div>

        {/* VÙNG NỘI DUNG CÂU HỎI + MŨI TÊN NỔI HAI BÊN */}
        <div className="flex-1 overflow-y-auto bg-slate-50/50 relative flex justify-center items-start custom-scrollbar">
          
          {/* Nút Mũi Tên Sang Trái Nổi (Sát lề trái - Hiện trên Desktop) */}
          <div className="absolute left-6 top-1/2 -translate-y-1/2 z-10 hidden md:block">
            <button
              onClick={() => setCurrentQuestionIdx(currentQuestionIdx - 1)}
              disabled={isFirstQuestion}
              className={clsx(
                "w-12 h-12 rounded-full flex items-center justify-center transition-all duration-200 shadow-md border focus:outline-none",
                isFirstQuestion
                  ? "bg-slate-100 text-slate-300 border-slate-200 cursor-not-allowed opacity-50"
                  : "bg-white text-slate-700 border-slate-200 hover:bg-indigo-500 hover:text-white hover:border-indigo-500 hover:scale-105 active:scale-95"
              )}
              title="Câu trước (Phím mũi tên Trái ◄)"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M15 19l-7-7 7-7" />
              </svg>
            </button>
          </div>

          {/* Khung câu hỏi chính */}
          <div className="w-full max-w-3xl px-6 py-8 md:px-12">
            <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 md:p-8">
              
              {/* Thẻ câu số bao nhiêu */}
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs font-bold text-indigo-600 bg-indigo-50 px-3 py-1 rounded-full uppercase tracking-wider">
                  Câu hỏi {currentQuestionIdx + 1}
                </span>
                {isStudyMode && userAnswer !== undefined && (
                  <span className={clsx(
                    "text-xs font-bold px-3 py-1 rounded-full",
                    userAnswer === currentQuestion.correctAnswer
                      ? "bg-emerald-50 text-emerald-700"
                      : "bg-rose-50 text-rose-700"
                  )}>
                    {userAnswer === currentQuestion.correctAnswer ? "Chính xác ✓" : "Chưa đúng ✗"}
                  </span>
                )}
              </div>

              {/* Đề bài */}
              <h2 className="text-lg md:text-xl font-bold text-slate-900 leading-snug mb-6">
                {currentQuestion.text}
              </h2>

              {/* Các phương án trả lời */}
              <div className="space-y-3">
                {currentQuestion.options.map((option, idx) => {
                  const isSelected = userAnswer === idx;
                  const isCorrectOption = currentQuestion.correctAnswer === idx;
                  
                  // Style thay đổi động theo chế độ luyện tập / thi thử
                  let optionStyle = "border-slate-200 hover:bg-slate-50 hover:border-slate-300";
                  let prefixStyle = "bg-slate-100 text-slate-600";

                  if (isStudyMode) {
                    if (userAnswer !== undefined) {
                      if (isCorrectOption) {
                        optionStyle = "border-emerald-500 bg-emerald-50/50 text-emerald-900 font-medium";
                        prefixStyle = "bg-emerald-500 text-white";
                      } else if (isSelected) {
                        optionStyle = "border-rose-500 bg-rose-50/50 text-rose-900";
                        prefixStyle = "bg-rose-500 text-white";
                      } else {
                        optionStyle = "border-slate-100 bg-slate-50/30 text-slate-400 cursor-not-allowed";
                        prefixStyle = "bg-slate-100 text-slate-400";
                      }
                    } else if (isSelected) {
                      optionStyle = "border-indigo-500 bg-indigo-50/50 text-indigo-900 font-medium";
                      prefixStyle = "bg-indigo-600 text-white";
                    }
                  } else {
                    // Chế độ thi thử (chỉ làm, không hiện kết quả đúng sai ngay lập tức)
                    if (isSelected) {
                      optionStyle = "border-indigo-500 bg-indigo-50/50 text-indigo-900 font-medium";
                      prefixStyle = "bg-indigo-600 text-white";
                    }
                  }

                  const labels = ['A', 'B', 'C', 'D'];

                  return (
                    <button
                      key={idx}
                      disabled={isStudyMode && userAnswer !== undefined}
                      onClick={() => handleSelectOption(idx)}
                      className={clsx(
                        "w-full text-left p-4 rounded-xl border-2 transition-all duration-150 flex items-center gap-4 focus:outline-none",
                        optionStyle
                      )}
                    >
                      <span className={clsx(
                        "w-7 h-7 shrink-0 rounded-lg flex items-center justify-center font-bold text-sm transition-colors",
                        prefixStyle
                      )}>
                        {labels[idx]}
                      </span>
                      <span className="text-sm md:text-base leading-relaxed">{option}</span>
                    </button>
                  );
                })}
              </div>

              {/* Giải thích câu hỏi (Chỉ hiện ở Chế độ Luyện tập sau khi đã chọn đáp án) */}
              {isStudyMode && userAnswer !== undefined && currentQuestion.explanation && (
                <div className="mt-6 p-4 bg-amber-50 border border-amber-200/60 rounded-xl transition-all duration-300">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-lg">💡</span>
                    <h4 className="text-sm font-bold text-amber-800">Giải thích chi tiết:</h4>
                  </div>
                  <p className="text-xs md:text-sm text-amber-900 leading-relaxed font-normal">
                    {currentQuestion.explanation}
                  </p>
                </div>
              )}

            </div>
          </div>

          {/* Nút Mũi Tên Sang Phải Nổi (Sát lề phải - Hiện trên Desktop) */}
          <div className="absolute right-6 top-1/2 -translate-y-1/2 z-10 hidden md:block">
            {isLastQuestion ? (
              <button
                onClick={() => setShowResultModal(true)}
                className="w-12 h-12 rounded-full flex items-center justify-center bg-emerald-500 text-white shadow-md hover:bg-emerald-600 hover:scale-105 active:scale-95 border border-emerald-400 focus:outline-none transition-all"
                title="Nộp bài thi và tổng kết kết quả"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M5 13l4 4L19 7" />
                </svg>
              </button>
            ) : (
              <button
                onClick={() => setCurrentQuestionIdx(currentQuestionIdx + 1)}
                className="w-12 h-12 rounded-full flex items-center justify-center bg-white text-slate-700 border border-slate-200 shadow-md hover:bg-indigo-500 hover:text-white hover:border-indigo-500 hover:scale-105 active:scale-95 focus:outline-none transition-all"
                title="Câu tiếp theo (Phím mũi tên Phải ►)"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M9 5l7 7-7 7" />
                </svg>
              </button>
            )}
          </div>
        </div>

        {/* FOOTER ĐIỀU HƯỚNG CỐ ĐỊNH (Luôn ở chân trang, không trôi) */}
        <footer className="bg-white border-t border-slate-200 px-6 py-4 shrink-0 shadow-[0_-2px_10px_rgba(0,0,0,0.02)]">
          <div className="max-w-3xl mx-auto flex items-center justify-between gap-4">
            
            <button
              onClick={() => setCurrentQuestionIdx(currentQuestionIdx - 1)}
              disabled={isFirstQuestion}
              className={clsx(
                'px-5 py-2.5 rounded-xl font-semibold text-sm transition-all flex items-center gap-2',
                isFirstQuestion
                  ? 'bg-slate-100 text-slate-400 cursor-not-allowed'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200 active:scale-98'
              )}
            >
              <span>← Trước</span>
            </button>

            <div className="text-sm font-bold text-slate-500 bg-slate-100 px-3 py-1.5 rounded-full">
              Câu {currentQuestionIdx + 1} / {questions.length}
            </div>

            {isLastQuestion ? (
              <button
                onClick={() => setShowResultModal(true)}
                className="px-6 py-2.5 rounded-xl font-semibold text-sm bg-emerald-500 text-white hover:bg-emerald-600 transition-all shadow-md active:scale-98 flex items-center gap-2"
              >
                <span>Nộp bài 🏁</span>
              </button>
            ) : (
              <button
                onClick={() => setCurrentQuestionIdx(currentQuestionIdx + 1)}
                className="px-6 py-2.5 rounded-xl font-semibold text-sm bg-indigo-500 text-white hover:bg-indigo-600 transition-all shadow-md active:scale-98 flex items-center gap-2"
              >
                <span>Tiếp →</span>
              </button>
            )}
          </div>
        </footer>

      </div>

      {/* MODAL TỔNG KẾT KẾT QUẢ ĐẸP MẮT */}
      {showResultModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
          <div className="bg-white rounded-3xl p-6 md:p-8 max-w-md w-full shadow-2xl border border-slate-100 text-center animate-in fade-in zoom-in-95 duration-200">
            <div className="w-20 h-20 bg-indigo-50 text-indigo-600 rounded-full flex items-center justify-center mx-auto mb-6 text-4xl">
              🏆
            </div>
            <h3 className="text-2xl font-black text-slate-900 mb-2">Chúc mừng bạn đã hoàn thành!</h3>
            <p className="text-slate-500 text-sm mb-6">Bạn đã cố gắng hoàn thành bộ câu hỏi kiểm tra kiến thức tổng hợp.</p>
            
            <div className="bg-slate-50 rounded-2xl p-4 mb-6 grid grid-cols-2 gap-4">
              <div className="border-r border-slate-200">
                <span className="text-xs text-slate-400 font-bold uppercase tracking-wider block mb-1">Số câu đúng</span>
                <span className="text-2xl font-extrabold text-emerald-600">{totalCorrect} / {questions.length}</span>
              </div>
              <div>
                <span className="text-xs text-slate-400 font-bold uppercase tracking-wider block mb-1">Tỉ lệ chính xác</span>
                <span className="text-2xl font-extrabold text-indigo-600">
                  {Math.round((totalCorrect / questions.length) * 100)}%
                </span>
              </div>
            </div>

            <div className="flex gap-3">
              <button
                onClick={resetQuiz}
                className="flex-1 py-3 px-4 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold rounded-xl transition-all"
              >
                Làm lại từ đầu
              </button>
              <button
                onClick={() => setShowResultModal(false)}
                className="flex-1 py-3 px-4 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-xl shadow-md transition-all"
              >
                Xem lại đáp án
              </button>
            </div>
          </div>
        </div>
      )}
      
      {/* CSS phụ trợ tùy biến scrollbar thanh lịch */}
      <style jsx global>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 6px;
          height: 6px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: transparent;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background-color: #cbd5e1;
          border-radius: 3px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background-color: #94a3b8;
        }
      `}</style>
    </div>
  );
}