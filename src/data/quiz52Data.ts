export type QuizStageId = 'stage-1' | 'stage-2' | 'stage-3' | 'stage-4';

export interface QuizStageMeta {
  id: QuizStageId;
  title: string;
  subtitle: string;
  questionCount: number;
}

export const QUIZ_STAGES: QuizStageMeta[] = [
  {
    id: 'stage-1',
    title: 'Chặng 1 · Tri thức & Lục bát',
    subtitle: 'Luật bằng trắc, gieo vần, ngắt nhịp, lục bát biến thể và khái niệm tu từ',
    questionCount: 13,
  },
  {
    id: 'stage-2',
    title: 'Chặng 2 · Ca dao & Chuyện cổ',
    subtitle: 'Chùm ca dao về quê hương đất nước và bài thơ Chuyện cổ nước mình',
    questionCount: 13,
  },
  {
    id: 'stage-3',
    title: 'Chặng 3 · Cây tre Việt Nam',
    subtitle: 'Nội dung, nghệ thuật, chi tiết và ý nghĩa biểu tượng trong văn bản của Thép Mới',
    questionCount: 13,
  },
  {
    id: 'stage-4',
    title: 'Chặng 4 · Thực hành Tiếng Việt',
    subtitle: 'Từ đồng âm, từ đa nghĩa, biện pháp hoán dụ và thành ngữ dân gian',
    questionCount: 13,
  },
];

interface BaseQuestion {
  id: string;
  stage: QuizStageId;
  topic: string;
  question: string;
  explanation: string;
}

export interface SingleChoiceQuestion extends BaseQuestion {
  type: 'single';
  options: string[];
  correctIndex: number;
}

export interface TrueFalseQuestion extends BaseQuestion {
  type: 'truefalse';
  statement: string;
  isTrue: boolean;
}

export interface FillBlankQuestion extends BaseQuestion {
  type: 'fillblank';
  promptBefore: string;
  promptAfter: string;
  acceptedAnswers: string[];
  hint?: string;
}

export interface MatchingQuestion extends BaseQuestion {
  type: 'matching';
  pairs: Array<{ left: string; right: string }>;
}

export interface OrderingQuestion extends BaseQuestion {
  type: 'ordering';
  correctOrder: string[];
  shuffledOrder: string[];
}

export interface MultiSelectQuestion extends BaseQuestion {
  type: 'multiselect';
  excerpt?: string;
  options: string[];
  correctIndices: number[];
}

export type DiverseQuizQuestion =
  | SingleChoiceQuestion
  | TrueFalseQuestion
  | FillBlankQuestion
  | MatchingQuestion
  | OrderingQuestion
  | MultiSelectQuestion;

export const QUIZ_52_QUESTIONS: DiverseQuizQuestion[] = [
  // =========================================================================
  // CHẶNG 1: TRI THỨC NGỮ VĂN & LUẬT THƠ LỤC BÁT (q1 - q13)
  // =========================================================================
  {
    id: 'q1',
    stage: 'stage-1',
    type: 'single',
    topic: 'Thơ lục bát · Cấu tạo dòng thơ',
    question: 'Thể thơ lục bát (6 – 8) có đặc điểm cấu tạo dòng thơ như thế nào?',
    options: [
      'Mỗi khổ gồm 4 dòng năm tiếng liên tiếp nhau.',
      'Các dòng thơ được sắp xếp thành từng cặp: một dòng sáu tiếng và một dòng tám tiếng.',
      'Mỗi cặp gồm một dòng bảy tiếng và một dòng tám tiếng.',
      'Số tiếng trong mỗi dòng hoàn toàn tự do, không cố định.',
    ],
    correctIndex: 1,
    explanation: 'Theo Tri thức Ngữ văn (trang 89), thơ lục bát sắp xếp các dòng thành từng cặp, gồm một dòng 6 tiếng (lục) và một dòng 8 tiếng (bát).',
  },
  {
    id: 'q2',
    stage: 'stage-1',
    type: 'single',
    topic: 'Thơ lục bát · Gieo vần',
    question: 'Cách gieo vần chuẩn của thơ lục bát diễn ra ở những tiếng nào?',
    options: [
      'Tiếng cuối dòng 6 vần với tiếng thứ tư của dòng 8.',
      'Tiếng cuối dòng 6 vần với tiếng thứ sáu của dòng 8; tiếng cuối dòng 8 vần với tiếng cuối dòng 6 tiếp theo.',
      'Tiếng thứ tư dòng 6 vần với tiếng thứ tư dòng 8.',
      'Chỉ gieo vần ở cuối hai dòng tám liền kề.',
    ],
    correctIndex: 1,
    explanation: 'Vần lưng và vần chân nối tiếp nhau: tiếng 6 dòng lục → tiếng 6 dòng bát → tiếng 8 dòng bát → tiếng 6 dòng lục tiếp theo.',
  },
  {
    id: 'q3',
    stage: 'stage-1',
    type: 'single',
    topic: 'Thơ lục bát · Thanh điệu',
    question: 'Trong dòng sáu và dòng tám của thơ lục bát thông thường, các tiếng thứ 4, 6, 8 mang thanh gì?',
    options: [
      'Tiếng 4 thanh bằng; tiếng 6 và 8 thanh trắc.',
      'Tiếng 4 thanh trắc; tiếng 6 và 8 thanh bằng.',
      'Cả ba tiếng 4, 6, 8 đều mang thanh bằng.',
      'Tiếng 4 và 6 thanh trắc; tiếng 8 thanh bằng.',
    ],
    correctIndex: 1,
    explanation: 'Tiếng 4 luôn là thanh trắc (sắc, hỏi, ngã, nặng); tiếng 6 và tiếng 8 luôn là thanh bằng (ngang, huyền).',
  },
  {
    id: 'q4',
    stage: 'stage-1',
    type: 'single',
    topic: 'Lục bát biến thể',
    question: 'Đặc điểm nào sau đây nhận diện một bài thơ thuộc thể "lục bát biến thể"?',
    options: [
      'Luôn tuân thủ tuyệt đối mô hình 6–8 tiếng ở mọi dòng.',
      'Có sự biến đổi số tiếng trong các dòng, cách gieo vần, phối thanh hoặc ngắt nhịp.',
      'Không sử dụng bất kì biện pháp tu từ nào.',
      'Chỉ viết về chủ đề chiến đấu giữ nước.',
    ],
    correctIndex: 1,
    explanation: 'Lục bát biến thể không hoàn toàn tuân theo luật lục bát thông thường mà có sự biến đổi số tiếng, gieo vần, phối thanh hoặc ngắt nhịp.',
  },
  {
    id: 'q5',
    stage: 'stage-1',
    type: 'truefalse',
    topic: 'Thơ lục bát · Đối bậc thanh bằng',
    question: 'Nhận định sau đây về thanh điệu trong dòng tám tiếng là Đúng hay Sai?',
    statement: 'Trong dòng tám tiếng của thơ lục bát chuẩn, nếu tiếng thứ sáu là thanh huyền thì tiếng thứ tám là thanh ngang và ngược lại.',
    isTrue: true,
    explanation: 'Đúng. SGK trang 89 nêu rõ: tiếng 6 và 8 trong dòng tám đều là thanh bằng nhưng đối bậc huyền – ngang để tạo nhạc tính ngân vang.',
  },
  {
    id: 'q6',
    stage: 'stage-1',
    type: 'truefalse',
    topic: 'Thơ lục bát · Ngắt nhịp',
    question: 'Nhận định sau đây về nhịp thơ lục bát là Đúng hay Sai?',
    statement: 'Thơ lục bát thông thường hay ngắt nhịp lẻ như 3/3 hoặc 3/5 ở tất cả các dòng.',
    isTrue: false,
    explanation: 'Sai. Thơ lục bát thông thường hay ngắt nhịp chẵn (2/2/2, 2/4, 4/4,...). Nhịp lẻ thường chỉ xuất hiện ở lục bát biến thể.',
  },
  {
    id: 'q7',
    stage: 'stage-1',
    type: 'truefalse',
    topic: 'Tri thức · Từ đa nghĩa & Đồng âm',
    question: 'Nhận định sau đây về từ đồng âm và từ đa nghĩa là Đúng hay Sai?',
    statement: 'Từ đồng âm là những từ có âm giống nhau nhưng nghĩa hoàn toàn khác nhau, không có mối liên hệ nào với nhau.',
    isTrue: true,
    explanation: 'Đúng. Khác với từ đa nghĩa (các nghĩa có liên quan với nhau), từ đồng âm có các nghĩa tách biệt, không liên hệ.',
  },
  {
    id: 'q8',
    stage: 'stage-1',
    type: 'fillblank',
    topic: 'Khởi động viết · Trần Đăng Khoa',
    question: 'Điền tiếng thích hợp vào chỗ trống để đúng vần và thanh điệu lục bát (theo Trần Đăng Khoa):',
    promptBefore: 'Tiếng chim vách núi nhỏ dần / Rì rầm tiếng suối khi',
    promptAfter: 'khi xa.',
    acceptedAnswers: ['gần'],
    hint: 'Gợi ý: từ trái nghĩa với "xa", vần -ân với "dần", mang thanh huyền.',
    explanation: 'Tiếng "gần" vần -ân với "dần" (tiếng 6 dòng trên) và mang thanh huyền để đối với "xa" (thanh ngang).',
  },
  {
    id: 'q9',
    stage: 'stage-1',
    type: 'fillblank',
    topic: 'Tri thức · Biện pháp Hoán dụ',
    question: 'Điền tên biện pháp tu từ thích hợp vào chỗ trống:',
    promptBefore: '',
    promptAfter: 'là biện pháp tu từ dùng từ ngữ vốn chỉ sự vật, hiện tượng này để gọi tên sự vật, hiện tượng khác có mối quan hệ tương cận (gần nhau).',
    acceptedAnswers: ['hoán dụ'],
    hint: 'Gồm 2 tiếng, bắt đầu bằng chữ "h".',
    explanation: 'Hoán dụ dựa trên mối quan hệ tương cận (gần nhau) giữa hai sự vật, hiện tượng để tăng khả năng gợi hình, gợi cảm.',
  },
  {
    id: 'q10',
    stage: 'stage-1',
    type: 'matching',
    topic: 'Thơ lục bát · Nối khái niệm',
    question: 'Nối tên khái niệm Ngữ văn ở cột trái với định nghĩa đúng ở cột phải:',
    pairs: [
      { left: 'Thơ lục bát', right: 'Cặp câu 6 tiếng – 8 tiếng xen kẽ' },
      { left: 'Từ đồng âm', right: 'Âm giống nhau, nghĩa không liên hệ' },
      { left: 'Từ đa nghĩa', right: 'Một từ có nhiều nghĩa liên quan nhau' },
      { left: 'Hoán dụ', right: 'Gọi tên sự vật dựa trên quan hệ tương cận' },
    ],
    explanation: 'Đây là 4 khái niệm cốt lõi trong mục Tri thức Ngữ văn trang 89.',
  },
  {
    id: 'q11',
    stage: 'stage-1',
    type: 'matching',
    topic: 'Thơ lục bát · Vị trí tiếng & Thanh điệu',
    question: 'Nối vị trí tiếng trong câu lục bát chuẩn với yêu cầu thanh điệu tương ứng:',
    pairs: [
      { left: 'Tiếng thứ 4 (dòng 6 & 8)', right: 'Luôn mang thanh Trắc (T)' },
      { left: 'Tiếng thứ 6 (dòng 6)', right: 'Thanh Bằng, hiệp vần với tiếng 6 dòng 8' },
      { left: 'Tiếng thứ 6 & 8 (dòng 8)', right: 'Đều thanh Bằng, đối huyền – ngang' },
    ],
    explanation: 'Việc nắm chắc các chốt âm 4 – 6 – 8 giúp đọc đúng nhịp và làm thơ lục bát chuẩn luật.',
  },
  {
    id: 'q12',
    stage: 'stage-1',
    type: 'ordering',
    topic: 'Thực hành · Quy trình làm thơ lục bát',
    question: 'Sắp xếp các bước làm một bài thơ lục bát (SGK trang 100) theo trình tự hợp lí:',
    correctOrder: [
      'Xác định đề tài gợi nhiều cảm xúc (quê hương, thiên nhiên, gia đình...)',
      'Hình dung cụ thể hình ảnh nổi bật và điều liên tưởng về đề tài',
      'Viết từng cặp câu 6–8 đảm bảo số tiếng, thanh bằng trắc và gieo vần',
      'Kiểm tra lại vần, nhịp và đặt nhan đề thích hợp cho bài thơ',
    ],
    shuffledOrder: [
      'Kiểm tra lại vần, nhịp và đặt nhan đề thích hợp cho bài thơ',
      'Xác định đề tài gợi nhiều cảm xúc (quê hương, thiên nhiên, gia đình...)',
      'Viết từng cặp câu 6–8 đảm bảo số tiếng, thanh bằng trắc và gieo vần',
      'Hình dung cụ thể hình ảnh nổi bật và điều liên tưởng về đề tài',
    ],
    explanation: 'Theo mục Viết trang 100: xác định đề tài → hình dung hình ảnh → thực hành viết theo cặp 6–8 → rà soát luật thơ và đặt nhan đề.',
  },
  {
    id: 'q13',
    stage: 'stage-1',
    type: 'multiselect',
    topic: 'Thơ lục bát · Phân loại thanh Bằng',
    question: 'Chọn TẤT CẢ các tiếng mang thanh Bằng (thanh ngang hoặc thanh huyền) trong danh sách dưới đây:',
    excerpt: '“Gió đưa cành trúc la đà / Tiếng chuông Trấn Võ canh gà Thọ Xương.”',
    options: [
      'cành',
      'trúc',
      'đà',
      'gà',
      'Võ',
      'Xương',
    ],
    correctIndices: [0, 2, 3, 5],
    explanation: 'Các tiếng "cành", "đà", "gà" (thanh huyền) và "Xương" (thanh ngang) đều là thanh Bằng. "trúc" (sắc) và "Võ" (ngã) là thanh Trắc.',
  },

  // =========================================================================
  // CHẶNG 2: VĂN BẢN 1 & 2 (CHÙM CA DAO & CHUYỆN CỔ NƯỚC MÌNH) (q14 - q26)
  // =========================================================================
  {
    id: 'q14',
    stage: 'stage-2',
    type: 'single',
    topic: 'Văn bản 1 · Chú thích địa danh Hà Nội',
    question: 'Trong bài ca dao 1, địa danh "Trấn Võ" chỉ di tích nào bên cạnh Hồ Tây?',
    options: [
      'Chùa Một Cột ở trung tâm kinh thành.',
      'Đền Quán Thánh (đền Trấn Vũ), thờ Huyền Thiên Trấn Vũ giữ hướng bắc Thăng Long.',
      'Làng làm giấy dó truyền thống Yên Thái.',
      'Khu vực Văn Miếu – Quốc Tử Giám.',
    ],
    correctIndex: 1,
    explanation: 'Chú thích (2) trang 90: Trấn Võ là ngôi đền bên cạnh Hồ Tây (đền Quán Thánh), xây dựng thời Lý.',
  },
  {
    id: 'q15',
    stage: 'stage-2',
    type: 'single',
    topic: 'Văn bản 1 · Biện pháp tu từ',
    question: 'Cụm từ "mặt gương Tây Hồ" trong bài ca dao 1 sử dụng biện pháp tu từ nào?',
    options: [
      'Hoán dụ',
      'Ẩn dụ',
      'Nói quá',
      'Điệp ngữ',
    ],
    correctIndex: 1,
    explanation: 'Tác giả dân gian ngầm ví mặt nước Hồ Tây phẳng lặng, trong xanh soi bóng trời mây như một tấm gương (ẩn dụ).',
  },
  {
    id: 'q16',
    stage: 'stage-2',
    type: 'single',
    topic: 'Văn bản 1 · Lục bát biến thể',
    question: 'Số tiếng ở các dòng trong bài ca dao 3 ("Đò từ Đông Ba...") phân bố theo mô hình nào?',
    options: [
      '6 – 8 – 6 – 8',
      '7 – 7 – 6 – 8',
      '6 – 6 – 8 – 8',
      '8 – 8 – 6 – 8',
    ],
    correctIndex: 1,
    explanation: 'Hai dòng đầu dài 7 tiếng ("Đò từ Đông Ba, đò qua Đập Đá" / "Đò về Vĩ Dạ, thẳng ngã ba Sình"), hai dòng sau 6–8 tiếng.',
  },
  {
    id: 'q17',
    stage: 'stage-2',
    type: 'single',
    topic: 'Văn bản 2 · Tác giả Lâm Thị Mỹ Dạ',
    question: 'Hai dòng thơ "Chỉ còn chuyện cổ thiết tha / Cho tôi nhận mặt ông cha của mình" thể hiện điều gì?',
    options: [
      'Sự tiếc nuối vì không còn được nghe kể chuyện cổ nữa.',
      'Chuyện cổ là chiếc cầu nối giúp thế hệ sau hiểu được tâm hồn, cốt cách, trí tuệ của cha ông.',
      'Chuyện cổ chỉ ghi chép lại các trận đánh lịch sử.',
      'Tác giả muốn thay đổi kết thúc các câu chuyện cổ tích.',
    ],
    correctIndex: 1,
    explanation: 'Chuyện cổ lưu giữ vẻ đẹp nhân hậu, công bằng, thông minh, độ lượng của ông cha để đời sau nhận ra cội nguồn dân tộc.',
  },
  {
    id: 'q18',
    stage: 'stage-2',
    type: 'truefalse',
    topic: 'Văn bản 1 · Nhịp chày Yên Thái',
    question: 'Nhận định sau đây về chú thích bài ca dao 1 là Đúng hay Sai?',
    statement: '"Nhịp chày Yên Thái" nhắc đến âm thanh chày giã gạo trắng ở vùng đồng bằng sông Cửu Long.',
    isTrue: false,
    explanation: 'Sai. Theo chú thích (5) trang 90, "Nhịp chày Yên Thái" là nhịp chày giã vỏ cây dó để làm giấy ở làng Yên Thái, thành Thăng Long xưa.',
  },
  {
    id: 'q19',
    stage: 'stage-2',
    type: 'truefalse',
    topic: 'Văn bản 2 · Thể thơ',
    question: 'Nhận định sau đây về bài thơ "Chuyện cổ nước mình" là Đúng hay Sai?',
    statement: 'Bài thơ "Chuyện cổ nước mình" của Lâm Thị Mỹ Dạ được viết theo thể thơ lục bát.',
    isTrue: true,
    explanation: 'Đúng. Bài thơ gồm 28 dòng sắp xếp thành các cặp 6–8 tiếng liền mạch, giàu chất dân gian.',
  },
  {
    id: 'q20',
    stage: 'stage-2',
    type: 'fillblank',
    topic: 'Văn bản 1 · Ghi nhớ lời ca dao',
    question: 'Điền 1 tiếng còn thiếu vào câu ca dao về cảnh đẹp xứ Lạng:',
    promptBefore: 'Đường lên xứ Lạng bao xa? / Cách một trái núi với ba',
    promptAfter: 'đồng.',
    acceptedAnswers: ['quãng'],
    hint: 'Từ chỉ khoảng đường đi không xa lắm (bắt đầu bằng "qu").',
    explanation: 'Nguyên văn: "Cách một trái núi với ba quãng đồng" (trang 90).',
  },
  {
    id: 'q21',
    stage: 'stage-2',
    type: 'fillblank',
    topic: 'Văn bản 2 · Ghi nhớ câu thơ',
    question: 'Điền 1 tiếng còn thiếu vào câu kết bài thơ "Chuyện cổ nước mình":',
    promptBefore: 'Nhưng bao chuyện cổ trên đời / Vẫn luôn mới mẻ rạng ngời',
    promptAfter: 'tâm.',
    acceptedAnswers: ['lương'],
    hint: 'Ghép với "tâm" tạo thành từ chỉ ý thức đạo đức bên trong con người.',
    explanation: 'Nguyên văn: "Vẫn luôn mới mẻ rạng ngời lương tâm" (trang 94).',
  },
  {
    id: 'q22',
    stage: 'stage-2',
    type: 'matching',
    topic: 'Văn bản 1 · Địa danh & Vùng miền',
    question: 'Nối các địa danh xuất hiện trong Chùm ca dao với tỉnh/thành phố tương ứng:',
    pairs: [
      { left: 'Trấn Võ, Thọ Xương, Yên Thái', right: 'Thăng Long – Hà Nội' },
      { left: 'Núi thành Lạng, sông Tam Cờ', right: 'Tỉnh Lạng Sơn' },
      { left: 'Đông Ba, Đập Đá, Vĩ Dạ, ngã ba Sình', right: 'Xứ Huế (Thừa Thiên Huế)' },
    ],
    explanation: 'Ba bài ca dao đưa người đọc đi dọc ba miền Bắc – Đông Bắc – Trung với những thắng cảnh nổi tiếng.',
  },
  {
    id: 'q23',
    stage: 'stage-2',
    type: 'matching',
    topic: 'Văn bản 2 · Câu thơ & Truyện cổ tích',
    question: 'Nối hình ảnh trong "Chuyện cổ nước mình" với câu chuyện dân gian tương ứng:',
    pairs: [
      { left: 'Thị thơm thì giấu người thơm', right: 'Truyện cổ tích Tấm Cám' },
      { left: 'Đẽo cày theo ý người ta', right: 'Truyện ngụ ngôn Đẽo cày giữa đường' },
      { left: 'Miếng trầu đỏ thắm nặng sâu tình người', right: 'Sự tích trầu cau' },
    ],
    explanation: 'Lâm Thị Mỹ Dạ đã khéo léo lồng ghép các tích truyện quen thuộc vào dòng thơ lục bát.',
  },
  {
    id: 'q24',
    stage: 'stage-2',
    type: 'ordering',
    topic: 'Văn bản 1 · Sắp xếp bài ca dao 1',
    question: 'Sắp xếp 4 dòng thơ của bài ca dao 1 theo đúng thứ tự trong sách giáo khoa:',
    correctOrder: [
      'Gió đưa cành trúc la đà',
      'Tiếng chuông Trấn Võ canh gà Thọ Xương.',
      'Mịt mù khói tỏa ngàn sương',
      'Nhịp chày Yên Thái, mặt gương Tây Hồ.',
    ],
    shuffledOrder: [
      'Mịt mù khói tỏa ngàn sương',
      'Gió đưa cành trúc la đà',
      'Nhịp chày Yên Thái, mặt gương Tây Hồ.',
      'Tiếng chuông Trấn Võ canh gà Thọ Xương.',
    ],
    explanation: 'Chú ý vần lưng nối giữa các dòng: "đà – gà", "Xương – sương – gương".',
  },
  {
    id: 'q25',
    stage: 'stage-2',
    type: 'ordering',
    topic: 'Văn bản 2 · Sắp xếp khổ thơ cảm nhận',
    question: 'Sắp xếp 4 dòng thơ được trích trong mục "Viết kết nối với đọc" (trang 95) theo đúng thứ tự:',
    correctOrder: [
      'Đời cha ông với đời tôi',
      'Như con sông với chân trời đã xa',
      'Chỉ còn chuyện cổ thiết tha',
      'Cho tôi nhận mặt ông cha của mình.',
    ],
    shuffledOrder: [
      'Chỉ còn chuyện cổ thiết tha',
      'Đời cha ông với đời tôi',
      'Cho tôi nhận mặt ông cha của mình.',
      'Như con sông với chân trời đã xa',
    ],
    explanation: 'Đoạn thơ nối vần mượt mà: "tôi – (trời)", "xa – tha".',
  },
  {
    id: 'q26',
    stage: 'stage-2',
    type: 'multiselect',
    topic: 'Văn bản 2 · Phẩm chất cha ông qua chuyện cổ',
    question: 'Trong đoạn thơ dưới đây, chuyện cổ giúp nhà thơ nhận ra những phẩm chất nào của ông cha?',
    excerpt: '“Cho tôi nhận mặt ông cha của mình / Rất công bằng, rất thông minh / Vừa độ lượng lại đa tình, đa mang.”',
    options: [
      'Công bằng',
      'Thông minh',
      'Độ lượng',
      'Kiêu ngạo',
      'Giàu tình cảm (đa tình, đa mang)',
    ],
    correctIndices: [0, 1, 2, 4],
    explanation: 'Tác giả ca ngợi cha ông rất công bằng, thông minh, độ lượng, giàu tình cảm và nặng lòng lo toan cho đời.',
  },

  // =========================================================================
  // CHẶNG 3: VĂN BẢN 3 — CÂY TRE VIỆT NAM (THÉP MỚI) (q27 - q39)
  // =========================================================================
  {
    id: 'q27',
    stage: 'stage-3',
    type: 'single',
    topic: 'Văn bản 3 · Hoàn cảnh sáng tác',
    question: 'Bài "Cây tre Việt Nam" (1955) của nhà văn Thép Mới ban đầu được viết để làm gì?',
    options: [
      'Truyện ngắn viết cho thiếu nhi.',
      'Lời bình cho bộ phim cùng tên của các nhà làm phim Ba Lan.',
      'Bài diễn văn khai giảng năm học mới.',
      'Bài thơ tự do đăng trên báo Văn nghệ.',
    ],
    correctIndex: 1,
    explanation: 'Theo tiểu sử trang 99, "Cây tre Việt Nam" là lời bình cho bộ phim cùng tên của các nhà làm phim Ba Lan.',
  },
  {
    id: 'q28',
    stage: 'stage-3',
    type: 'single',
    topic: 'Văn bản 3 · Đặc điểm cây tre',
    question: 'Trong phần mở đầu, những từ ngữ nào miêu tả rõ nét vẻ đẹp của cây tre Việt Nam?',
    options: [
      'Kì vĩ, đồ sộ, lộng lẫy, chói loà.',
      'Mộc mạc, nhũn nhặn, cứng cáp, dẻo dai, vững chắc, thanh cao, giản dị, chí khí.',
      'Yếu ớt, mong manh, dễ gãy.',
      'Khô cằn, gai góc, khó gần.',
    ],
    correctIndex: 1,
    explanation: 'Thép Mới ca ngợi tre: dáng vươn mộc mạc, màu tươi nhũn nhặn, lớn lên cứng cáp, dẻo dai, vững chắc, thanh cao, giản dị, chí khí như người.',
  },
  {
    id: 'q29',
    stage: 'stage-3',
    type: 'single',
    topic: 'Văn bản 3 · Chú thích từ "nhũn nhặn"',
    question: 'Trong cụm từ "màu tre tươi nhũn nhặn", từ "nhũn nhặn" được hiểu là gì?',
    options: [
      'Sắc xanh rực rỡ, chói loá dưới nắng.',
      'Khiêm tốn, nhún nhường; chỉ màu xanh bình dị, tươi mà không rực rỡ.',
      'Màu xanh sẫm đã héo úa.',
      'Dáng đứng cong queo, nghiêng ngả.',
    ],
    correctIndex: 1,
    explanation: 'Chú thích (2) trang 96: Nhũn nhặn là khiêm tốn, nhún nhường; ở đây nói về màu xanh bình dị, tươi mà không rực rỡ của tre.',
  },
  {
    id: 'q30',
    stage: 'stage-3',
    type: 'single',
    topic: 'Văn bản 3 · Giá trị biểu tượng',
    question: 'Vì sao Thép Mới khẳng định: "Cây tre mang những đức tính của người hiền là tượng trưng cao quý của dân tộc Việt Nam"?',
    options: [
      'Vì cây tre chỉ mọc duy nhất ở vùng đồng bằng Bắc Bộ.',
      'Vì các phẩm chất của tre (ngay thẳng, nhũn nhặn, cần cù, thuỷ chung, bất khuất) kết tinh vẻ đẹp tâm hồn dân tộc Việt Nam.',
      'Vì cây tre được dùng để xuất khẩu thu ngoại tệ.',
      'Vì cây tre có tuổi thọ hàng nghìn năm.',
    ],
    correctIndex: 1,
    explanation: 'Từ lao động, đời sống văn hoá đến chiến đấu bảo vệ Tổ quốc, tre luôn đồng hành và phản chiếu những đức tính cao đẹp của con người Việt Nam.',
  },
  {
    id: 'q31',
    stage: 'stage-3',
    type: 'truefalse',
    topic: 'Văn bản 3 · Tre trong tương lai',
    question: 'Nhận định sau đây về quan điểm của tác giả ở đoạn kết bài "Cây tre Việt Nam" là Đúng hay Sai?',
    statement: 'Tác giả cho rằng khi đất nước hiện đại hoá có nhiều sắt, thép và xi măng, cây tre sẽ biến mất hoàn toàn khỏi đời sống tinh thần người Việt.',
    isTrue: false,
    explanation: 'Sai. Thép Mới khẳng định dù sắt thép có nhiều hơn, "tre xanh vẫn là bóng mát", "vẫn mang khúc hát tâm tình" và còn mãi với dân tộc Việt Nam.',
  },
  {
    id: 'q32',
    stage: 'stage-3',
    type: 'truefalse',
    topic: 'Văn bản 3 · Câu tục ngữ cổ',
    question: 'Nhận định sau đây về câu nói cổ được trích trong bài là Đúng hay Sai?',
    statement: 'Câu người xưa nói “Trúc dẫu cháy, đốt ngay vẫn thẳng” nhằm ca ngợi sự thẳng thắn, bất khuất của tre và con người.',
    isTrue: true,
    explanation: 'Đúng. Hình ảnh đốt trúc vẫn giữ nguyên dáng thẳng dù bị lửa đốt biểu trưng cho khí phách kiên cường không chịu khuất phục.',
  },
  {
    id: 'q33',
    stage: 'stage-3',
    type: 'fillblank',
    topic: 'Văn bản 3 · Kháng chiến Nam Bộ',
    question: 'Điền tên loại tre được nhân dân Nam Bộ dùng làm vũ khí buổi đầu kháng chiến:',
    promptBefore: 'Muôn đời biết ơn chiếc gậy',
    promptAfter: 'đã dựng nên Thành đồng Tổ quốc!',
    acceptedAnswers: ['tầm vông'],
    hint: 'Loại tre thân nhỏ, cứng, đặc, không có gai (2 tiếng).',
    explanation: 'Theo chú thích (1) trang 97, chiếc gậy tầm vông gắn liền với truyền thống chiến đấu anh dũng của Nam Bộ – Thành đồng Tổ quốc.',
  },
  {
    id: 'q34',
    stage: 'stage-3',
    type: 'fillblank',
    topic: 'Văn bản 3 · Lời khẳng định mở đầu',
    question: 'Điền 2 tiếng còn thiếu vào câu mở đầu bài "Cây tre Việt Nam":',
    promptBefore: 'Cây tre là',
    promptAfter: 'thân của nông dân Việt Nam, bạn thân của nhân dân Việt Nam.',
    acceptedAnswers: ['người bạn'],
    hint: 'Cụm từ thể hiện sự gắn bó thân thiết như con người.',
    explanation: 'Nguyên văn trang 95: "Cây tre là người bạn thân của nông dân Việt Nam, bạn thân của nhân dân Việt Nam."',
  },
  {
    id: 'q35',
    stage: 'stage-3',
    type: 'matching',
    topic: 'Văn bản 3 · Giải thích từ ngữ',
    question: 'Nối các thuật ngữ trong "Cây tre Việt Nam" với phần giải thích đúng (trang 96–97):',
    pairs: [
      { left: 'Giang', right: 'Cây họ tre thân dẻo, thường chẻ lạt đan buộc' },
      { left: 'Đánh chắt', right: 'Trò chơi dân gian dùng que tre và hòn sỏi' },
      { left: 'Tầm vông', right: 'Loại tre thân đặc, không gai dùng làm gậy' },
      { left: 'Cho mai lấy trúc', right: 'Cách ví von ước nguyện kết duyên đôi lứa' },
    ],
    explanation: 'Các chú thích này giúp hiểu sâu hơn đời sống vật chất và tinh thần của làng quê Việt Nam xưa.',
  },
  {
    id: 'q36',
    stage: 'stage-3',
    type: 'matching',
    topic: 'Văn bản 3 · Vai trò của cây tre',
    question: 'Nối chi tiết gắn với cây tre ở cột trái với vai trò tương ứng ở cột phải:',
    pairs: [
      { left: 'Cối xay tre, dựng nhà, vỡ ruộng', right: 'Cánh tay của người nông dân' },
      { left: 'Chiếc nôi tre, giường tre, lạt gói bánh', right: 'Người nhà suốt một đời người' },
      { left: 'Gậy tre, chông tre, gậy tầm vông', right: 'Đồng chí chiến đấu giữ làng, giữ nước' },
      { left: 'Sáo tre, diều lá tre, múa sạp', right: 'Khúc nhạc đồng quê và niềm vui văn hoá' },
    ],
    explanation: 'Tác giả khắc họa hình ảnh cây tre toàn diện trong cả lao động, đời sống, chiến đấu và văn hoá.',
  },
  {
    id: 'q37',
    stage: 'stage-3',
    type: 'ordering',
    topic: 'Văn bản 3 · Bố cục mạch cảm xúc',
    question: 'Sắp xếp 4 chặng nội dung chính của văn bản "Cây tre Việt Nam" theo trình tự xuất hiện trong bài:',
    correctOrder: [
      'Giới thiệu phẩm chất mộc mạc, thanh cao, thẳng thắn của cây tre',
      'Tre gắn bó với lao động, mái ấm gia đình và tuổi thơ nông dân',
      'Tre trở thành vũ khí, đồng chí anh hùng trong cuộc kháng chiến',
      'Tiếng nhạc sáo diều, múa sạp và sức sống mãi mãi của tre trong tương lai',
    ],
    shuffledOrder: [
      'Tre trở thành vũ khí, đồng chí anh hùng trong cuộc kháng chiến',
      'Giới thiệu phẩm chất mộc mạc, thanh cao, thẳng thắn của cây tre',
      'Tiếng nhạc sáo diều, múa sạp và sức sống mãi mãi của tre trong tương lai',
      'Tre gắn bó với lao động, mái ấm gia đình và tuổi thơ nông dân',
    ],
    explanation: 'Mạch bài đi từ đặc điểm chung → đời sống hoà bình → chiến đấu bảo vệ Tổ quốc → tương lai đất nước.',
  },
  {
    id: 'q38',
    stage: 'stage-3',
    type: 'ordering',
    topic: 'Văn bản 3 · Vòng đời gắn bó',
    question: 'Sắp xếp các dấu mốc cuộc đời con người gắn bó với cây tre theo trình tự thời gian được nêu trong bài:',
    correctOrder: [
      'Thuở lọt lòng nằm trong chiếc nôi tre',
      'Tuổi thơ chơi đánh chắt bằng những que tre',
      'Tuổi trưởng thành dựng nhà, vỡ ruộng, xay thóc cùng tre',
      'Lúc nhắm mắt xuôi tay nằm trên giường tre chung thuỷ',
    ],
    shuffledOrder: [
      'Tuổi trưởng thành dựng nhà, vỡ ruộng, xay thóc cùng tre',
      'Lúc nhắm mắt xuôi tay nằm trên giường tre chung thuỷ',
      'Thuở lọt lòng nằm trong chiếc nôi tre',
      'Tuổi thơ chơi đánh chắt bằng những que tre',
    ],
    explanation: 'Từ thuở lọt lòng đến lúc nhắm mắt xuôi tay, tre sống có nhau, chết có nhau, chung thuỷ với con người.',
  },
  {
    id: 'q39',
    stage: 'stage-3',
    type: 'multiselect',
    topic: 'Văn bản 3 · Tre giữ gìn quê hương',
    question: 'Đọc câu văn sau và chọn TẤT CẢ những đối tượng mà cây tre góp phần bảo vệ trong kháng chiến:',
    excerpt: '“Tre giữ làng, giữ nước, giữ mái nhà tranh, giữ đồng lúa chín. Tre hi sinh để bảo vệ con người.”',
    options: [
      'Làng quê, Tổ quốc',
      'Mái nhà tranh của nhân dân',
      'Đồng lúa chín vàng',
      'Xe tăng, đại bác của quân thù',
      'Con người Việt Nam',
    ],
    correctIndices: [0, 1, 2, 4],
    explanation: 'Tre xung phong vào xe tăng, đại bác của địch để giữ làng, giữ nước, giữ mái nhà tranh, giữ đồng lúa chín và bảo vệ con người.',
  },

  // =========================================================================
  // CHẶNG 4: THỰC HÀNH TIẾNG VIỆT (ĐỒNG ÂM, ĐA NGHĨA, HOÁN DỤ) (q40 - q52)
  // =========================================================================
  {
    id: 'q40',
    stage: 'stage-4',
    type: 'single',
    topic: 'Từ đồng âm · Bài 2 (trang 92)',
    question: 'Trong hai câu: "Đứng bên ni đồng, ngó bên tê đồng..." và "Tôi mua cái bút này với giá hai mươi nghìn đồng", từ "đồng" thuộc hiện tượng nào?',
    options: [
      'Từ đa nghĩa',
      'Từ đồng âm',
      'Từ đồng nghĩa',
      'Biện pháp hoán dụ',
    ],
    correctIndex: 1,
    explanation: '"Đồng" (cánh đồng, ruộng đất) và "đồng" (đơn vị tiền tệ) phát âm giống nhau nhưng không có mối liên hệ nghĩa nào → Từ đồng âm.',
  },
  {
    id: 'q41',
    stage: 'stage-4',
    type: 'single',
    topic: 'Từ đa nghĩa · Bài 3 (trang 93)',
    question: 'Vì sao từ "trái" trong "nhiều trái xoài", "trái bóng", "trái núi" được xếp vào nhóm từ đa nghĩa?',
    options: [
      'Vì cả ba nghĩa đều phát triển dựa trên nét chung về hình khối tròn hoặc nhô lên.',
      'Vì cả ba từ đều chỉ hoa quả ăn được.',
      'Vì viết khác chữ nhưng đọc giống nhau.',
      'Vì không có bất kì sự liên quan nào về nghĩa.',
    ],
    correctIndex: 0,
    explanation: 'Từ nghĩa gốc "quả cây", từ "trái" chuyển nghĩa sang những sự vật có hình dáng tròn/khối tương tự (trái bóng, trái núi).',
  },
  {
    id: 'q42',
    stage: 'stage-4',
    type: 'single',
    topic: 'Hoán dụ · Câu thơ Việt Bắc',
    question: 'Trong câu thơ “Áo chàm đưa buổi phân li / Cầm tay nhau biết nói gì hôm nay” (Tố Hữu), hình ảnh "áo chàm" chỉ đối tượng nào?',
    options: [
      'Chiếc áo phơi ngoài sân.',
      'Những người dân Việt Bắc với trang phục đặc trưng là áo chàm.',
      'Người thợ dệt vải.',
      'Mùa thu ở miền núi phía Bắc.',
    ],
    correctIndex: 1,
    explanation: 'Hoán dụ lấy trang phục đặc trưng (áo chàm) để gọi tên người mang trang phục đó (đồng bào Việt Bắc).',
  },
  {
    id: 'q43',
    stage: 'stage-4',
    type: 'single',
    topic: 'Hoán dụ · Bài 1c (trang 100)',
    question: 'Cụm từ "áo cơm cửa nhà" trong câu "Chăm làm thì được áo cơm cửa nhà" mang ý nghĩa hoán dụ là gì?',
    options: [
      'Chỉ công việc may vá và nấu nướng.',
      'Chỉ cuộc sống ấm no, đầy đủ vật chất và mái ấm gia đình hạnh phúc.',
      'Chỉ nghề thợ mộc đóng cửa gỗ.',
      'Chỉ một món ăn truyền thống ngày Tết.',
    ],
    correctIndex: 1,
    explanation: 'Lấy những yếu tố cụ thể thiết yếu (áo mặc, cơm ăn, cửa nhà) để gọi tên cuộc sống ấm no, sung túc.',
  },
  {
    id: 'q44',
    stage: 'stage-4',
    type: 'truefalse',
    topic: 'Từ đa nghĩa & Đồng âm · Bài 4 (trang 93)',
    question: 'Nhận định sau đây về từ "cổ" là Đúng hay Sai?',
    statement: 'Trong các cụm từ "cổ con cò", "bình cao cổ" và "phố cổ", từ "cổ" ở "phố cổ" là từ đồng âm với từ "cổ" ở hai trường hợp còn lại.',
    isTrue: true,
    explanation: 'Đúng. "Cổ cò" và "cổ bình" là từ đa nghĩa (chỉ phần thắt nối phía trên); còn "phố cổ" nghĩa là xưa, lâu đời (đồng âm).',
  },
  {
    id: 'q45',
    stage: 'stage-4',
    type: 'truefalse',
    topic: 'Từ đồng âm · Bài 1 (trang 92)',
    question: 'Nhận định sau đây về từ "bóng" là Đúng hay Sai?',
    statement: 'Từ "bóng" trong "Bóng đã lăn ra khỏi đường biên dọc" và "Mặt bàn được đánh véc-ni thật bóng" là hai nghĩa chuyển của cùng một từ đa nghĩa.',
    isTrue: false,
    explanation: 'Sai. "Bóng" (quả cầu dùng chơi thể thao) và "bóng" (nhẵn mịn sáng loáng) không có mối liên hệ nghĩa với nhau → là từ đồng âm.',
  },
  {
    id: 'q46',
    stage: 'stage-4',
    type: 'truefalse',
    topic: 'Biện pháp tu từ · Bài 2a (trang 100)',
    question: 'Nhận định sau đây về hai dòng thơ "Đời cha ông với đời tôi / Như con sông với chân trời đã xa" là Đúng hay Sai?',
    statement: 'Hai dòng thơ sử dụng biện pháp tu từ so sánh để gợi cảm giác khoảng cách thời gian thăm thẳm giữa các thế hệ.',
    isTrue: true,
    explanation: 'Đúng. Từ so sánh "như" kết nối thời gian lịch sử ("đời cha ông với đời tôi") với không gian rộng lớn ("con sông với chân trời").',
  },
  {
    id: 'q47',
    stage: 'stage-4',
    type: 'fillblank',
    topic: 'Thành ngữ · Bài 3 (trang 100)',
    question: 'Điền tên thành ngữ gợi liên tưởng từ hai dòng thơ "Đẽo cày theo ý người ta / Sẽ thành khúc gỗ chẳng ra việc gì":',
    promptBefore: 'Thành ngữ:',
    promptAfter: '.',
    acceptedAnswers: ['đẽo cày giữa đường'],
    hint: 'Gồm 4 tiếng, nói về việc không có chính kiến vững vàng.',
    explanation: 'Thành ngữ "Đẽo cày giữa đường" khuyên ta biết lắng nghe có chọn lọc và giữ vững lập trường đúng đắn.',
  },
  {
    id: 'q48',
    stage: 'stage-4',
    type: 'fillblank',
    topic: 'Thành ngữ · Bài 4 (trang 100)',
    question: 'Điền 2 tiếng còn thiếu vào thành ngữ nói về sự tiếp nối thế hệ trong bài "Cây tre Việt Nam":',
    promptBefore: 'Tre già',
    promptAfter: '.',
    acceptedAnswers: ['măng mọc'],
    hint: 'Hình ảnh thế hệ thiếu nhi tiếp bước cha ông.',
    explanation: 'Thành ngữ "Tre già măng mọc" thể hiện quy luật tiếp nối giữa các thế hệ, lớp trẻ kế tục truyền thống cha anh.',
  },
  {
    id: 'q49',
    stage: 'stage-4',
    type: 'matching',
    topic: 'Hoán dụ · Bài 1 (trang 99–100)',
    question: 'Nối cụm từ hoán dụ ở cột trái với ý nghĩa biểu đạt đúng ở cột phải:',
    pairs: [
      { left: 'nhắm mắt xuôi tay', right: 'Sự qua đời, cái chết' },
      { left: 'mái nhà tranh', right: 'Gia đình, làng quê bình yên' },
      { left: 'đồng lúa chín', right: 'Thành quả lao động nông nghiệp' },
      { left: 'sắt thép (của quân thù)', right: 'Vũ khí, phương tiện chiến tranh hiện đại' },
    ],
    explanation: 'Hoán dụ giúp lời văn giàu hình ảnh, giàu sức biểu cảm và trang trọng hơn.',
  },
  {
    id: 'q50',
    stage: 'stage-4',
    type: 'matching',
    topic: 'Từ đồng âm · Ngữ cảnh phân biệt nghĩa',
    question: 'Nối câu chứa từ "đường" hoặc "chín" với đúng nghĩa của từ đó:',
    pairs: [
      { left: 'Đường lên xứ Lạng bao xa?', right: 'Lối đi lại nối hai địa điểm' },
      { left: 'Cây mía là nguyên liệu làm đường', right: 'Chất kết tinh có vị ngọt' },
      { left: 'Một nghề cho chín', right: 'Thành thạo, vững vàng về kĩ năng' },
      { left: 'còn hơn chín nghề', right: 'Số lượng (số 9)' },
    ],
    explanation: 'Nhờ sự kết hợp với các từ khác trong câu, ta phân biệt chính xác nghĩa của các từ đồng âm.',
  },
  {
    id: 'q51',
    stage: 'stage-4',
    type: 'ordering',
    topic: 'Thực hành · Quy trình phân biệt Đồng âm vs Đa nghĩa',
    question: 'Sắp xếp các bước để phân biệt đúng hai từ giống nhau về âm là đồng âm hay đa nghĩa:',
    correctOrder: [
      'Xác định ngữ cảnh và các từ kết hợp xung quanh từ cần xét trong từng câu',
      'Giải thích cụ thể nghĩa của từ trong mỗi trường hợp riêng biệt',
      'Đối chiếu các nghĩa xem chúng có điểm chung hoặc mối liên hệ nào không',
      'Kết luận: có liên hệ là từ đa nghĩa; hoàn toàn tách rời là từ đồng âm',
    ],
    shuffledOrder: [
      'Kết luận: có liên hệ là từ đa nghĩa; hoàn toàn tách rời là từ đồng âm',
      'Giải thích cụ thể nghĩa của từ trong mỗi trường hợp riêng biệt',
      'Xác định ngữ cảnh và các từ kết hợp xung quanh từ cần xét trong từng câu',
      'Đối chiếu các nghĩa xem chúng có điểm chung hoặc mối liên hệ nào không',
    ],
    explanation: 'Khung kiến thức trang 92–93 chỉ rõ: luôn dựa vào ngữ cảnh câu và xét mối liên hệ giữa các nghĩa.',
  },
  {
    id: 'q52',
    stage: 'stage-4',
    type: 'multiselect',
    topic: 'Biện pháp tu từ · Bài 2b (trang 100)',
    question: 'Chọn TẤT CẢ các biện pháp tu từ được sử dụng trong hai câu văn của Thép Mới dưới đây:',
    excerpt: '“Gậy tre, chông tre chống lại sắt thép của quân thù. Tre xung phong vào xe tăng, đại bác.”',
    options: [
      'Hoán dụ ("sắt thép" chỉ vũ khí, xe tăng, đại bác của địch)',
      'Nhân hoá ("Tre xung phong" như người chiến sĩ dũng cảm)',
      'So sánh ("như" nối hai sự vật)',
      'Điệp từ ("tre" lặp lại nhấn mạnh sức mạnh bền bỉ)',
    ],
    correctIndices: [0, 1, 3],
    explanation: 'Đoạn văn kết hợp hoán dụ ("sắt thép"), nhân hoá ("Tre xung phong") và điệp từ ("tre") để tôn vinh khí phách anh hùng của tre.',
  },
];
