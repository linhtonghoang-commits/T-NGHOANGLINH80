export interface FootnoteItem {
  id: string;
  term: string;
  explanation: string;
}

export interface ReadingQuestion {
  id: string;
  question: string;
  quote?: string[];
  modelAnswer: string;
}

export interface CaDaoPoem {
  id: string;
  number: string;
  title: string;
  region: string;
  isBienThe: boolean;
  lines: string[];
  rhythmBreaks: number[][]; // word indices after which a rhythm slash "/" appears
  source: string;
  imageUrl?: string;
  imageCaption?: string;
  footnotes: FootnoteItem[];
}

export const LESSON_INTRO = {
  unitNumber: 'Bài 4',
  title: 'Quê hương yêu dấu',
  series: 'Ngữ văn 6 · Tập 1 · Chân trời sáng tạo (trang 88–100)',
  epigraph: {
    lines: ['Việt Nam đất nước ta ơi', 'Mênh mông biển lúa đâu trời đẹp hơn.'],
    author: 'Nguyễn Đình Thi',
  },
  introduction: [
    'Cây có cội, nước có nguồn, con người có quê hương. Quê hương là nơi tổ tiên, ông bà, cha mẹ ta đã sinh sống. Quê hương là đất đai xứ sở, truyền thống ông cha, là những điều giản dị và thân thuộc ta gắn bó hằng ngày. Tình yêu quê hương là tình cảm ấm áp, chân thành, bền lâu của con người.',
    'Tình yêu quê hương đất nước Việt Nam từ xưa đến nay đã đi vào văn học, âm nhạc, hội hoạ, điện ảnh,... Trong bài học này, em sẽ cảm nhận tình yêu quê hương trong những bài ca dao và thơ trữ tình hiện đại viết theo thể lục bát – một thể thơ mang đậm bản sắc Việt Nam, cùng một văn bản thuộc thể loại khác kết nối về chủ đề.',
  ],
  objectives: [
    {
      id: 'obj-1',
      text: 'Nhận biết được số tiếng, số dòng, vần, nhịp của thơ lục bát; bước đầu nhận xét được nét độc đáo của bài thơ qua từ ngữ, hình ảnh, biện pháp tu từ; nhận biết tình cảm, cảm xúc của người viết.',
    },
    {
      id: 'obj-2',
      text: 'Nhận biết được từ đồng âm, từ đa nghĩa; nhận biết được hoán dụ và hiểu tác dụng của việc sử dụng hoán dụ.',
    },
    {
      id: 'obj-3',
      text: 'Bước đầu biết làm bài thơ lục bát và viết đoạn văn ghi lại cảm xúc sau khi đọc một bài thơ lục bát.',
    },
    {
      id: 'obj-4',
      text: 'Trình bày được ý kiến về một vấn đề trong đời sống.',
    },
    {
      id: 'obj-5',
      text: 'Trân trọng, tự hào về các giá trị văn hoá truyền thống và vẻ đẹp của quê hương, đất nước.',
    },
  ],
};

export const TRI_THUC_NGU_VAN = [
  {
    id: 'luc-bat',
    title: 'Thơ lục bát',
    points: [
      'Thơ lục bát (6 – 8) là thể thơ mà các dòng thơ được sắp xếp thành từng cặp, một dòng sáu tiếng và một dòng tám tiếng.',
      'Vần trong thơ lục bát: Tiếng cuối của dòng sáu vần với tiếng thứ sáu của dòng tám; tiếng cuối của dòng tám lại vần với tiếng cuối của dòng sáu tiếp theo.',
      'Thanh điệu trong thơ lục bát: Trong dòng sáu và dòng tám, các tiếng thứ sáu, thứ tám là thanh bằng còn tiếng thứ tư là thanh trắc. Riêng trong dòng tám, mặc dù tiếng thứ sáu và thứ tám đều là thanh bằng nhưng nếu tiếng thứ sáu là thanh huyền thì tiếng thứ tám là thanh ngang và ngược lại.',
      'Nhịp trong thơ lục bát: Thơ lục bát thường ngắt nhịp chẵn (2/2/2, 2/4, 4/4,...).',
    ],
  },
  {
    id: 'luc-bat-bien-the',
    title: 'Lục bát biến thể',
    points: [
      'Lục bát biến thể không hoàn toàn tuân theo luật thơ lục bát thông thường, có sự biến đổi số tiếng trong các dòng, biến đổi cách gieo vần, cách phối thanh, cách ngắt nhịp,...',
    ],
  },
  {
    id: 'dong-am-da-nghia',
    title: 'Từ đồng âm và từ đa nghĩa',
    points: [
      'Từ đồng âm là những từ có âm giống nhau nhưng nghĩa khác nhau, không có mối liên hệ nào với nhau.',
      'Từ đa nghĩa là từ có hai hoặc nhiều hơn hai nghĩa, các nghĩa này có liên quan với nhau.',
    ],
  },
  {
    id: 'hoan-du',
    title: 'Hoán dụ',
    points: [
      'Hoán dụ là biện pháp tu từ dùng từ ngữ vốn chỉ sự vật, hiện tượng này để gọi tên sự vật, hiện tượng khác có mối quan hệ tương cận (gần nhau) nhằm tăng khả năng gợi hình, gợi cảm cho sự diễn đạt.',
    ],
  },
];

export const CA_DAO_POEMS: CaDaoPoem[] = [
  {
    id: 'ca-dao-1',
    number: 'Bài 1',
    title: 'Cảnh đẹp kinh thành Thăng Long – Tây Hồ',
    region: 'Hà Nội',
    isBienThe: false,
    lines: [
      'Gió đưa cành trúc la đà',
      'Tiếng chuông Trấn Võ canh gà Thọ Xương.',
      'Mịt mù khói tỏa ngàn sương',
      'Nhịp chày Yên Thái, mặt gương Tây Hồ.',
    ],
    rhythmBreaks: [
      [2, 4],
      [4],
      [2, 4],
      [4],
    ],
    source: 'Nguyễn Xuân Kính – Phan Đăng Nhật – Phan Đăng Tài – Nguyễn Thuý Loan – Đặng Diệu Trang, Kho tàng ca dao người Việt, tập 1, NXB Văn hoá – Thông tin, Hà Nội, 2001, tr. 1145',
    imageUrl: '/src/assets/images/ca_dao_tay_ho_1795804984213.jpg',
    imageCaption: 'Minh hoạ cảnh sắc Tây Hồ trong sương sớm kinh thành Thăng Long xưa',
    footnotes: [
      {
        id: '1',
        term: 'Ca dao',
        explanation: 'Thơ trữ tình dân gian, nội dung biểu hiện đời sống tâm hồn, tình cảm của người bình dân. Ngôn ngữ ca dao giản dị, trong sáng, gần với lời ăn tiếng nói hằng ngày của nhân dân lao động.',
      },
      {
        id: '2',
        term: 'Trấn Võ',
        explanation: 'Một ngôi đền nằm bên cạnh Hồ Tây (còn có tên là đền Trấn Vũ, đền Quán Thánh). Đền được xây dựng vào thời Lý, thờ Huyền Thiên Trấn Vũ, một vị thần trấn giữ hướng bắc của Thăng Long xưa.',
      },
      {
        id: '3',
        term: 'Canh gà',
        explanation: 'Tiếng gà báo canh. Canh là đơn vị tính thời gian ban đêm ngày xưa. Người xưa chia một đêm ra thành năm canh, hai tiếng là một canh.',
      },
      {
        id: '4',
        term: 'Thọ Xương',
        explanation: 'Tên một huyện của thành Thăng Long xưa, nay là các quận Hoàn Kiếm, Hai Bà Trưng và một phần các quận Đống Đa, Ba Đình của Hà Nội.',
      },
      {
        id: '5',
        term: 'Nhịp chày Yên Thái',
        explanation: 'Nhịp chày giã dó (vỏ cây dó) để làm giấy ở làng Yên Thái, thành Thăng Long xưa.',
      },
      {
        id: '6',
        term: 'Tây Hồ',
        explanation: 'Tức Hồ Tây, một thắng cảnh nổi tiếng của Thủ đô Hà Nội, còn được gọi là đầm Xác Cáo, hồ Kim Ngưu, hồ Lãng Bạc,...',
      },
    ],
  },
  {
    id: 'ca-dao-2',
    number: 'Bài 2',
    title: 'Non nước xứ Lạng',
    region: 'Lạng Sơn',
    isBienThe: false,
    lines: [
      'Đường lên xứ Lạng bao xa?',
      'Cách một trái núi với ba quãng đồng.',
      'Ai ơi, đứng lại mà trông:',
      'Kìa núi thành Lạng, kìa sông Tam Cờ.',
    ],
    rhythmBreaks: [
      [2, 4],
      [4],
      [2, 4],
      [4],
    ],
    source: 'Vũ Ngọc Phan, Tục ngữ, ca dao, dân ca Việt Nam, NXB Thời đại, Hà Nội, 2010, tr. 118',
    footnotes: [
      {
        id: '7',
        term: 'Xứ Lạng',
        explanation: 'Tức Lạng Sơn, một tỉnh thuộc vùng Đông Bắc nước ta. Lạng Sơn có nhiều thắng cảnh như động Nhị Thanh, chùa Tam Thanh,...',
      },
      {
        id: '1-b',
        term: 'Sông Tam Cờ',
        explanation: 'Sông Tam Kì: một con sông của tỉnh Lạng Sơn.',
      },
    ],
  },
  {
    id: 'ca-dao-3',
    number: 'Bài 3',
    title: 'Sông Hương xứ Huế',
    region: 'Thừa Thiên Huế',
    isBienThe: true,
    lines: [
      'Đò từ Đông Ba, đò qua Đập Đá,',
      'Đò về Vĩ Dạ, thẳng ngã ba Sình.',
      'Lờ đờ bóng ngả trăng chênh',
      'Tiếng hò xa vọng, nặng tình nước non.',
    ],
    rhythmBreaks: [
      [3],
      [3],
      [2, 4],
      [4],
    ],
    source: 'Nguyễn Xuân Kính – Phan Đăng Nhật – Phan Đăng Tài – Nguyễn Thuý Loan – Đặng Diệu Trang, Kho tàng ca dao người Việt, tập 1, Sđd, tr. 917',
    imageUrl: '/src/assets/images/ca_dao_song_huong_1795804984619.jpg',
    imageCaption: 'Thuyền trên sông Hương (gợi cảm hứng từ tranh sơn dầu của Tô Ngọc Vân)',
    footnotes: [
      {
        id: '2-c',
        term: 'Đông Ba',
        explanation: 'Chợ nổi tiếng của Huế, nằm bên bờ bắc của sông Hương.',
      },
      {
        id: '3-c',
        term: 'Đập Đá',
        explanation: 'Một con đập của Huế, chạy ngang qua một nhánh sông Hương.',
      },
      {
        id: '4-c',
        term: 'Vĩ Dạ',
        explanation: 'Một ngôi làng nằm bên bờ sông Hương, phong cảnh thơ mộng, đã đi vào thơ ca nhạc hoạ.',
      },
      {
        id: '5-c',
        term: 'Ngã ba Sình',
        explanation: 'Ngã ba sông, nơi gặp nhau giữa sông Hương và sông Bồ.',
      },
    ],
  },
];

export const VAN_BAN_1_META = {
  id: 'vb1',
  label: 'Văn bản 1',
  title: 'Chùm ca dao về quê hương đất nước',
  preReading: [
    '1. Với em, nơi đâu là quê hương yêu dấu? Nếu có thể nói những ấn tượng đẹp đẽ và sâu sắc nhất về quê hương, em sẽ nói điều gì?',
    '2. Em thích bài thơ nào viết về quê hương? Hãy đọc diễn cảm một vài câu trong bài thơ đó.',
  ],
  questions: [
    {
      id: 'vb1-q1',
      question: '1. Đọc các bài ca dao 1, 2 và cho biết: Mỗi bài ca dao có mấy dòng? Cách phân bố số tiếng trong các dòng cho thấy đặc điểm gì của thơ lục bát?',
      modelAnswer: 'Mỗi bài ca dao 1 và 2 đều gồm 4 dòng thơ. Các dòng được sắp xếp theo từng cặp xen kẽ: dòng lẻ 6 tiếng, dòng chẵn 8 tiếng (6–8–6–8). Cách phân bố này thể hiện đặc điểm cơ bản về số dòng, số tiếng của thể thơ lục bát chính thể.',
    },
    {
      id: 'vb1-q2',
      question: '2. Đối chiếu với những điều được nêu trong mục Tri thức ngữ văn ở đầu bài học, hãy xác định cách gieo vần, ngắt nhịp và phối hợp thanh điệu trong các bài ca dao 1 và 2.',
      modelAnswer:
        '• Gieo vần: Bài 1: "đà" (tiếng 6 dòng 1) – "gà" (tiếng 6 dòng 2); "Xương" (tiếng 8 dòng 2) – "sương" (tiếng 6 dòng 3); "sương" (tiếng 6 dòng 3) – "gương" (tiếng 6 dòng 4). Bài 2: "xa" (tiếng 6 dòng 1) – "ba" (tiếng 6 dòng 2); "đồng" (tiếng 8 dòng 2) – "trông" (tiếng 6 dòng 3) – "sông" (tiếng 6 dòng 4).\n• Ngắt nhịp chẵn: 2/2/2, 4/4, 2/4 (riêng "Mịt mù khói tỏa ngàn sương" có thể ngắt 2/4 hoặc 2/2/2).\n• Thanh điệu: Tiếng thứ 4 mang thanh trắc ("trúc", "Võ", "tỏa", "Thái" / "Lạng", "núi", "lại", "Lạng"); tiếng 6 và 8 dòng tám đối bậc huyền–ngang ("gà" – "Xương"; "Hồ" – có cặp "đồng" – "trông" hoặc dòng 4 bài 1 "Tây Hồ" là ngang–huyền ở tiếng 7–8, riêng tiếng 6 "gương" ngang – tiếng 8 "Hồ" huyền).',
    },
    {
      id: 'vb1-q3',
      question: '3. So với hai bài ca dao đầu, bài ca dao 3 là bài lục bát biến thể. Hãy chỉ ra tính chất biến thể của thể thơ lục bát trong bài ca dao này trên các phương diện: số tiếng trong mỗi dòng, cách gieo vần, cách phối hợp thanh điệu,...',
      modelAnswer:
        '• Số tiếng: Dòng 1 có 7 tiếng, dòng 2 có 7 tiếng, dòng 3 có 6 tiếng, dòng 4 có 8 tiếng (7–7–6–8 thay vì 6–8–6–8).\n• Ngắt nhịp: Hai dòng đầu ngắt nhịp lẻ 3/4 ("Đò từ Đông Ba / đò qua Đập Đá", "Đò về Vĩ Dạ / thẳng ngã ba Sình").\n• Gieo vần: Có vần lưng ở vị trí biến đổi ("Ba" – "qua" – "Đá" – "Dạ" – "ba").\n• Thanh điệu: Tiếng thứ 4 ở dòng 1 là thanh ngang ("Ba"), dòng 2 là thanh bằng ("Dạ", mang thanh nặng là trắc nhưng tiếng 6 "ba" là ngang, tiếng 7 "Sình" là huyền – kết thúc ở tiếng 7 thanh bằng).',
    },
    {
      id: 'vb1-q4',
      question: '4. Trong cụm từ "mặt gương Tây Hồ", tác giả dân gian đã sử dụng biện pháp tu từ nào? Hãy nêu tác dụng của biện pháp tu từ đó.',
      modelAnswer:
        'Tác giả dân gian sử dụng biện pháp tu từ ẩn dụ (ví mặt nước Tây Hồ phẳng lặng, trong xanh, soi bóng mây trời như một tấm gương lớn). Tác dụng: làm tăng sức gợi hình, gợi cảm, giúp người đọc cảm nhận được vẻ đẹp tĩnh lặng, thanh bình, nên thơ của Hồ Tây lúc sáng sớm.',
    },
    {
      id: 'vb1-q5',
      question: '5. Nêu cảm nhận của em về tình cảm tác giả dân gian gửi gắm trong lời nhắn gửi: "Ai ơi, đứng lại mà trông". Hãy tìm một số câu ca dao có sử dụng từ "ai" hoặc có lời nhắn "Ai ơi...".',
      modelAnswer:
        'Lời nhắn gửi "Ai ơi, đứng lại mà trông" vừa thân thương, trìu mến như tiếng gọi của người bản xứ dành cho khách phương xa, vừa thể hiện niềm tự hào sâu sắc trước vẻ đẹp kì vĩ của núi thành Lạng và sông Tam Cờ.\nVí dụ ca dao tương tự: "Ai ơi bưng bát cơm đầy / Dẻo thơm một hạt đắng cay muôn phần", "Ai về Bình Định mà coi / Con gái Bình Định múa roi đi quyền".',
    },
    {
      id: 'vb1-q6',
      question: '6. Bài ca dao 3 đã sử dụng những từ ngữ, hình ảnh nào để miêu tả thiên nhiên xứ Huế? Những từ ngữ, hình ảnh đó giúp em hình dung như thế nào về cảnh sông nước nơi đây?',
      modelAnswer:
        'Các địa danh nối tiếp theo hành trình con đò: Đông Ba, Đập Đá, Vĩ Dạ, ngã ba Sình; cùng hình ảnh "bóng ngả trăng chênh", "lờ đờ", "tiếng hò xa vọng". Cảnh sông Hương hiện lên êm đềm, thơ mộng, mênh mang sóng nước dưới ánh trăng khuya, thấm đẫm điệu hò da diết và tình yêu nước non sâu nặng.',
    },
    {
      id: 'vb1-q7',
      question: '7. Các bài ca dao trữ tình thường bộc lộ trực tiếp tình cảm, cảm xúc của con người. Qua chùm ca dao trên, em cảm nhận được gì về tình cảm của tác giả dân gian đối với quê hương đất nước?',
      modelAnswer:
        'Tác giả dân gian gửi gắm tình yêu thiết tha, sự gắn bó sâu nặng với từng địa danh, dòng sông, ngọn núi, tiếng chuông chùa, nhịp chày lao động... Từ Thăng Long cổ kính, xứ Lạng hùng vĩ đến sông Hương thơ mộng, tất cả hòa quyện thành niềm tự hào về vẻ đẹp bình dị mà giàu bản sắc của quê hương đất nước.',
    },
  ] as ReadingQuestion[],
  writingPrompt: 'Viết đoạn văn (khoảng 5 – 7 câu) nêu cảm nghĩ của em về một danh lam thắng cảnh của quê hương đất nước.',
};

export interface FolkTaleHint {
  lineRange: [number, number];
  taleName: string;
  meaning: string;
}

export const VAN_BAN_2_DATA = {
  id: 'vb2',
  label: 'Văn bản 2',
  title: 'Chuyện cổ nước mình',
  author: 'Lâm Thị Mỹ Dạ',
  authorBio: 'Lâm Thị Mỹ Dạ sinh năm 1949, quê ở Quảng Bình. Thơ Lâm Thị Mỹ Dạ nhẹ nhàng, đằm thắm, trong trẻo, thể hiện một tâm hồn tinh tế, giàu yêu thương.',
  source: 'Lâm Thị Mỹ Dạ, Tuyển tập, NXB Hội Nhà văn, Hà Nội, 2011, tr. 203',
  preReading: [
    '1. Em biết những câu chuyện cổ nào của nước ta?',
    '2. Em thích những nhân vật nào trong các câu chuyện đó? Vì sao?',
  ],
  lines: [
    'Tôi yêu chuyện cổ nước tôi',
    'Vừa nhân hậu lại tuyệt vời sâu xa',
    'Thương người rồi mới thương ta',
    'Yêu nhau dù mấy cách xa cũng tìm',
    'Ở hiền thì lại gặp hiền',
    'Người ngay thì gặp người tiên độ trì',
    'Mang theo chuyện cổ tôi đi',
    'Nghe trong cuộc sống thầm thì tiếng xưa',
    'Vàng cơn nắng, trắng cơn mưa',
    'Con sông chảy có rặng dừa nghiêng soi',
    'Đời cha ông với đời tôi',
    'Như con sông với chân trời đã xa',
    'Chỉ còn chuyện cổ thiết tha',
    'Cho tôi nhận mặt ông cha của mình',
    'Rất công bằng, rất thông minh',
    'Vừa độ lượng lại đa tình, đa mang.',
    'Thị thơm thì giấu người thơm',
    'Chăm làm thì được áo cơm cửa nhà',
    'Đẽo cày theo ý người ta',
    'Sẽ thành khúc gỗ chẳng ra việc gì',
    'Tôi nghe chuyện cổ thầm thì',
    'Lời cha ông dạy cũng vì đời sau',
    'Đậm đà cái tích trầu cau',
    'Miếng trầu đỏ thắm nặng sâu tình người',
    'Sẽ đi qua cuộc đời tôi',
    'Bấy nhiêu thời nữa chuyển dời xa xôi',
    'Nhưng bao chuyện cổ trên đời',
    'Vẫn luôn mới mẻ rạng ngời lương tâm.',
  ],
  visualizeNote: 'HÌNH DUNG: Những màu sắc, đường nét miêu tả quê hương (Vàng cơn nắng, trắng cơn mưa / Con sông chảy có rặng dừa nghiêng soi).',
  folkTaleHints: [
    {
      lineRange: [4, 5],
      taleName: 'Tấm Cám & Thạch Sanh (triết lí ở hiền gặp lành)',
      meaning: 'Người hiền lành, ngay thẳng luôn được Bụt, Tiên giúp đỡ ("độ trì"), còn kẻ ác sẽ bị trừng phạt.',
    },
    {
      lineRange: [16, 17],
      taleName: 'Truyện cổ tích Tấm Cám',
      meaning: 'Hình ảnh quả thị thơm cất giữ cô Tấm hiền hậu, chăm chỉ, cuối cùng có cuộc sống ấm no hạnh phúc ("áo cơm cửa nhà").',
    },
    {
      lineRange: [18, 19],
      taleName: 'Truyện ngụ ngôn Đẽo cày giữa đường',
      meaning: 'Bài học về lập trường vững vàng, cần suy xét kĩ lưỡng chứ không nghe theo mọi ý kiến một cách thụ động.',
    },
    {
      lineRange: [22, 23],
      taleName: 'Sự tích trầu cau',
      meaning: 'Biểu tượng cho tình nghĩa vợ chồng, anh em son sắt thủy chung, đậm đà tình người Việt Nam.',
    },
  ] as FolkTaleHint[],
  footnotes: [
    { id: '1', term: 'Chuyện cổ', explanation: 'Câu chuyện được lưu truyền từ xa xưa.' },
    { id: '2', term: 'Độ trì', explanation: 'Cứu giúp.' },
    { id: '3', term: 'Độ lượng', explanation: 'Đức tính của người có tấm lòng khoan dung, rộng lượng, dễ tha thứ.' },
    { id: '4', term: 'Đa tình', explanation: 'Giàu tình cảm.' },
    { id: '5', term: 'Đa mang', explanation: 'Ràng buộc vào mình nhiều điều để phải lo lắng, bận tâm.' },
  ],
  questions: [
    {
      id: 'vb2-q1',
      question: '1. Bài thơ được viết theo thể thơ nào? Cho biết những dấu hiệu giúp em nhận ra thể thơ đó.',
      modelAnswer:
        'Bài thơ được viết theo thể thơ lục bát. Dấu hiệu nhận biết: cấu tạo theo từng cặp câu 6 tiếng – 8 tiếng xen kẽ đều đặn; gieo vần lưng và vần chân chuẩn xác ("tôi – vời", "xa – ta", "tìm – hiền" biến thanh/gần vần, "hiền – tiên", "trì – đi", "xưa – mưa", "soi – tôi", "xa – tha", "mình – minh"...); nhịp chẵn uyển chuyển.',
    },
    {
      id: 'vb2-q2',
      question: '2. Qua lời thơ, em nhận thấy bóng dáng của những câu chuyện cổ nào? Tìm từ ngữ, hình ảnh gợi liên tưởng đến những câu chuyện đó.',
      modelAnswer:
        '• Truyện Tấm Cám: "Thị thơm thì giấu người thơm / Chăm làm thì được áo cơm cửa nhà", "Ở hiền thì lại gặp hiền".\n• Truyện Đẽo cày giữa đường: "Đẽo cày theo ý người ta / Sẽ thành khúc gỗ chẳng ra việc gì".\n• Sự tích trầu cau: "Đậm đà cái tích trầu cau / Miếng trầu đỏ thắm nặng sâu tình người".\n• Ngoài ra còn gợi liên tưởng tới Thạch Sanh, Cây khế ("Người ngay thì gặp người tiên độ trì").',
    },
    {
      id: 'vb2-q3',
      question: '3. Chuyện cổ đã kể với nhà thơ những điều gì về vẻ đẹp tình người?',
      modelAnswer:
        'Chuyện cổ kể về tấm lòng nhân hậu, vị tha ("Thương người rồi mới thương ta"), tình yêu thương thủy chung vượt mọi cách xa, sự công bằng, thông minh, độ lượng, đa tình đa mang và tình nghĩa anh em, vợ chồng son sắt ("Miếng trầu đỏ thắm nặng sâu tình người").',
    },
    {
      id: 'vb2-q4',
      question: '4. Tình cảm của nhà thơ với những câu chuyện cổ được thể hiện như thế nào qua hai dòng thơ: "Chỉ còn chuyện cổ thiết tha / Cho tôi nhận mặt ông cha của mình"?',
      modelAnswer:
        'Nhà thơ trân trọng, yêu quý chuyện cổ như chiếc cầu nối thiêng liêng giữa hiện tại và quá khứ. Qua chuyện cổ, tác giả nhận ra tâm hồn, cốt cách, trí tuệ và vẻ đẹp nhân hậu của cha ông qua hàng nghìn năm lịch sử.',
    },
    {
      id: 'vb2-q5',
      question: '5. Hai dòng thơ "Tôi nghe chuyện cổ thầm thì / Lời cha ông dạy cũng vì đời sau" gợi cho em những suy nghĩ gì?',
      modelAnswer:
        'Chuyện cổ không chỉ để giải trí mà còn là những bài học đạo lí sâu sắc ông cha gửi gắm lại cho con cháu đời sau: sống nhân hậu, chăm chỉ, có chính kiến, biết giữ gìn tình nghĩa thủy chung.',
    },
    {
      id: 'vb2-q6',
      question: '6. Vì sao với nhà thơ, những câu chuyện cổ "Vẫn luôn mới mẻ rạng ngời lương tâm"?',
      modelAnswer:
        'Bởi dù thời gian có trôi đi, hoàn cảnh xã hội có đổi thay, những giá trị nhân văn cốt lõi trong chuyện cổ (lòng nhân ái, sự công bằng, tình yêu thương, lẽ sống ở hiền gặp lành) vẫn luôn đúng đắn, soi sáng lương tâm và hướng con người tới điều thiện.',
    },
  ] as ReadingQuestion[],
  writingPrompt: 'Viết đoạn văn (khoảng 5 – 7 câu) nêu cảm nhận của em về đoạn thơ: "Đời cha ông với đời tôi / Như con sông với chân trời đã xa / Chỉ còn chuyện cổ thiết tha / Cho tôi nhận mặt ông cha của mình."',
};

export interface BambooSection {
  id: string;
  heading: string;
  paragraphs: Array<{ type: 'prose' | 'verse'; text: string }>;
}

export const VAN_BAN_3_DATA = {
  id: 'vb3',
  label: 'Văn bản 3',
  title: 'Cây tre Việt Nam',
  author: 'Thép Mới',
  authorBio: 'Thép Mới (1925 – 1991) là nhà văn, nhà báo nổi tiếng. Tác phẩm của ông giàu chất trữ tình, cảm hứng nổi bật là ca ngợi tinh thần yêu nước của nhân dân ta. Bài "Cây tre Việt Nam" là lời bình cho bộ phim cùng tên của các nhà làm phim Ba Lan (viết năm 1955).',
  source: 'Theo Thép Mới, Cây tre Việt Nam, NXB Chính trị quốc gia, Hà Nội, 2001, tr. 353 – 357',
  imageUrl: '/src/assets/images/cay_tre_viet_nam_1795804985029.jpg',
  imageCaption: 'Thôn Dương Nội, Hà Đông (gợi cảm hứng từ tranh lụa của Trần Duy)',
  sections: [
    {
      id: 'sec-1',
      heading: '1. Vẻ đẹp và phẩm chất thanh cao của cây tre',
      paragraphs: [
        { type: 'prose', text: '[...] Cây tre là người bạn thân của nông dân Việt Nam, bạn thân của nhân dân Việt Nam.' },
        { type: 'prose', text: 'Nước Việt Nam xanh muôn ngàn cây lá khác nhau. Cây nào cũng đẹp, cây nào cũng quý, nhưng thân thuộc nhất vẫn là tre nứa. Tre Đồng Nai, nứa Việt Bắc, tre ngút ngàn Điện Biên Phủ, luỹ tre thân mật làng tôi... đâu đâu ta cũng có nứa tre làm bạn.' },
        { type: 'prose', text: 'Tre, nứa, trúc, mai, vầu mấy chục loại khác nhau, nhưng cùng một mầm non măng mọc thẳng. Vào đâu, tre cũng sống. Ở đâu, tre cũng xanh tốt. Dáng tre vươn mộc mạc, màu tre tươi nhũn nhặn. Rồi tre lớn lên, cứng cáp, dẻo dai, vững chắc. Tre trông thanh cao, giản dị, chí khí như người.' },
      ],
    },
    {
      id: 'sec-2',
      heading: '2. Tre gắn bó với lao động, đời sống và văn hoá Việt Nam',
      paragraphs: [
        { type: 'prose', text: 'Nhà thơ đã có lần ca ngợi:' },
        { type: 'verse', text: 'Bóng tre trùm mát rượi.' },
        { type: 'prose', text: 'Bóng tre trùm lên âu yếm làng, bản, xóm, thôn. Dưới bóng tre của ngàn xưa, thấp thoáng mái đình mái chùa cổ kính. Dưới bóng tre xanh, ta gìn giữ một nền văn hoá lâu đời. Dưới bóng tre xanh, đã từ lâu đời, người dân cày Việt Nam dựng nhà, dựng cửa, vỡ ruộng, khai hoang. Tre ăn ở với người đời đời kiếp kiếp. Tre, nứa, mai, vầu giúp người hàng nghìn công việc khác nhau. Tre là cánh tay của người nông dân.' },
        { type: 'verse', text: 'Cánh đồng ta năm đôi ba vụ\nTre với người vất vả quanh năm.' },
        { type: 'prose', text: 'Tre với người như thế đã mấy nghìn năm [...]. Tre vẫn phải còn vất vả mãi với người.' },
        { type: 'prose', text: 'Cối xay tre nặng nề quay, từ nghìn đời nay, xay nắm thóc.' },
        { type: 'prose', text: 'Trong mỗi gia đình nông dân Việt Nam, tre là người nhà, tre khăng khít với đời sống hằng ngày.' },
        { type: 'prose', text: 'Giang chẻ lạt, buộc mềm, khít chặt những mối tình quê. Cái thuở ban đầu thường nỉ non dưới bóng tre, bóng nứa.' },
        { type: 'verse', text: 'Lạt này gói bánh chưng xanh\nCho mai lấy trúc, cho anh lấy nàng...' },
        { type: 'prose', text: 'Tre còn là nguồn vui duy nhất của tuổi thơ. Các em bé còn có đồ chơi gì nữa ngoài mấy que chuyền đánh chắt bằng tre.' },
        { type: 'prose', text: '[...] Suốt một đời người, từ thuở lọt lòng trong chiếc nôi tre, đến khi nhắm mắt xuôi tay, nằm trên giường tre, tre với mình, sống có nhau, chết có nhau, chung thuỷ.' },
      ],
    },
    {
      id: 'sec-3',
      heading: '3. Tre anh hùng trong chiến đấu bảo vệ Tổ quốc',
      paragraphs: [
        { type: 'prose', text: 'Như tre mọc thẳng, con người không chịu khuất phục. Người xưa có câu: “Trúc dẫu cháy, đốt ngay vẫn thẳng”. Tre là thẳng thắn, bất khuất! Ta kháng chiến, tre lại là đồng chí chiến đấu của ta. Tre vốn cùng ta làm ăn, lại vì ta mà cùng ta đánh giặc.' },
        { type: 'prose', text: 'Buổi đầu, không một tấc sắt trong tay, tre là tất cả, tre là vũ khí. Muôn đời biết ơn chiếc gậy tầm vông đã dựng nên Thành đồng Tổ quốc! Và sông Hồng bất khuất có cái chông tre.' },
        { type: 'prose', text: 'Gậy tre, chông tre chống lại sắt thép của quân thù. Tre xung phong vào xe tăng, đại bác. Tre giữ làng, giữ nước, giữ mái nhà tranh, giữ đồng lúa chín. Tre hi sinh để bảo vệ con người. Tre, anh hùng lao động! Tre, anh hùng chiến đấu!' },
      ],
    },
    {
      id: 'sec-4',
      heading: '4. Khúc nhạc đồng quê và tre mãi đồng hành tới tương lai',
      paragraphs: [
        { type: 'prose', text: '[...] Nhạc của trúc, nhạc của tre là khúc nhạc của đồng quê. Nhớ một buổi nào, nồm nam cơn gió thổi, khóm tre làng rung lên man mác khúc nhạc đồng quê.' },
        { type: 'prose', text: 'Diều bay, diều lá tre bay lưng trời...\nSáo tre, sáo trúc vang lưng trời...\nGió đưa tiếng sáo, gió nâng cánh diều.' },
        { type: 'prose', text: 'Trời cao lồng lộng, đồng ruộng mênh mông hãy lắng nghe tiếng hát giữa trời cao của trúc, của tre...' },
        { type: 'prose', text: '[...] Điệu múa sạp tre có từ ngày chiến thắng Điện Biên. Sạp là những thanh tre gõ vào nhau. Tre của những đòn tre đã từng đỡ gánh nặng cho bước chân đi, đến chợ xa hay ra tiền tuyến, hôm nay ca vang gõ nhịp những bước chân ta nhảy múa.' },
        { type: 'prose', text: 'Tre già măng mọc. Măng mọc trên huy hiệu ở ngực thiếu nhi Việt Nam, lứa măng non của nước Việt Nam Dân chủ Cộng hoà.' },
        { type: 'prose', text: 'Các em, các em rồi đây lớn lên, sẽ quen dần với sắt, thép và xi măng cốt thép.\nNhưng, nứa, tre sẽ còn mãi với các em, còn mãi với dân tộc Việt Nam, còn mãi với chúng ta, với hạnh phúc, hoà bình.' },
        { type: 'prose', text: '[...] Ngày mai, trên đất nước này, sắt, thép có thể nhiều hơn tre, nứa. Nhưng, trên đường trường ta dấn bước, tre xanh vẫn là bóng mát. Tre vẫn mang khúc hát tâm tình. Tre sẽ càng tươi những cổng chào thắng lợi. Những chiếc đu tre vẫn dướn lên bay bổng. Tiếng sáo diều tre cao vút mãi.' },
        { type: 'prose', text: 'Cây tre Việt Nam! Cây tre xanh, nhũn nhặn, ngay thẳng, thuỷ chung, can đảm. Cây tre mang những đức tính của người hiền là tượng trưng cao quý của dân tộc Việt Nam.' },
      ],
    },
  ] as BambooSection[],
  footnotes: [
    { id: '1', term: 'Nứa, trúc, mai, vầu', explanation: 'Các loài cây cùng họ với tre.' },
    { id: '2', term: 'Nhũn nhặn', explanation: 'Khiêm tốn, nhún nhường; ở đây nói về màu xanh bình dị, tươi mà không rực rỡ của tre.' },
    { id: '3', term: 'Giang', explanation: 'Cây thuộc họ tre, thân dẻo, gióng dài, thường dùng chẻ lạt để đan lát, buộc,...' },
    { id: '4', term: 'Cho mai lấy trúc', explanation: 'Mai là cây hoa mai (không phải cây mai cùng họ với tre); mai và trúc là hai loài cây đẹp thường đi đôi với nhau trong văn chương, hội họa thời cổ để biểu thị sự hoà hợp, tương xứng; ở đây là cách ví von để nói về ước nguyện kết duyên đôi lứa.' },
    { id: '5', term: 'Đánh chắt', explanation: 'Còn gọi là chuyền thẻ: trò chơi dân gian của trẻ em, thường là của con gái, dùng một số que trải ra đất rồi tung một hòn sỏi hoặc một quả nhỏ lên lượm lấy que tre và hứng lấy vật vừa tung lên.' },
    { id: '6', term: 'Tầm vông', explanation: 'Loại tre thân nhỏ, cứng, đặc, không có gai, thường dùng làm gậy. Buổi đầu cuộc kháng chiến chống thực dân Pháp ở Nam Bộ, vì thiếu vũ khí, nhân dân ta đã dùng gậy tầm vông đánh giặc.' },
    { id: '7', term: 'Thành đồng Tổ quốc', explanation: 'Danh hiệu Chủ tịch Hồ Chí Minh tặng cho Nam Bộ trong cuộc chiến đấu bảo vệ độc lập, tự do.' },
    { id: '8', term: 'Việt Nam Dân chủ Cộng hoà', explanation: 'Quốc hiệu của nước ta ở thời điểm tác giả viết tác phẩm này (1955).' },
  ],
  questions: [
    {
      id: 'vb3-q1',
      question: '1. Vẻ đẹp của cây tre Việt Nam được tác giả miêu tả cụ thể qua những chi tiết, hình ảnh nào?',
      modelAnswer:
        'Tre mọc thẳng từ mầm non măng, vào đâu cũng sống, ở đâu cũng xanh tốt; dáng tre vươn mộc mạc, màu tre tươi nhũn nhặn; lớn lên cứng cáp, dẻo dai, vững chắc; dáng vẻ thanh cao, giản dị, chí khí như người.',
    },
    {
      id: 'vb3-q2',
      question: '2. Những từ ngữ nào trong văn bản biểu đạt rõ nhất đặc điểm của cây tre?',
      modelAnswer:
        'Những từ ngữ nổi bật: mộc mạc, tươi nhũn nhặn, cứng cáp, dẻo dai, vững chắc, thanh cao, giản dị, chí khí, thẳng thắn, bất khuất, thuỷ chung, can đảm, mang những đức tính của người hiền.',
    },
    {
      id: 'vb3-q3',
      question: '3. Khi nói về cây tre, tác giả đồng thời nói đến khung cảnh, cuộc sống, văn hoá của Việt Nam. Hãy chỉ ra những chi tiết đó trong bài.',
      modelAnswer:
        '• Khung cảnh & văn hoá: "Bóng tre trùm lên âu yếm làng, bản, xóm, thôn", "thấp thoáng mái đình mái chùa cổ kính", "gìn giữ một nền văn hoá lâu đời".\n• Đời sống lao động & sinh hoạt: dựng nhà dựng cửa, vỡ ruộng khai hoang, cối xay tre, giang chẻ lạt gói bánh chưng xanh, que chuyền đánh chắt của tuổi thơ, chiếc nôi tre, giường tre.\n• Nghệ thuật dân gian: sáo tre, sáo trúc, diều lá tre, điệu múa sạp Điện Biên, cổng chào thắng lợi, chiếc đu tre.',
    },
    {
      id: 'vb3-q4',
      question: '4. Vì sao tác giả có thể khẳng định: "Cây tre mang những đức tính của người hiền là tượng trưng cao quý của dân tộc Việt Nam"?',
      modelAnswer:
        'Vì những phẩm chất của cây tre cũng chính là phẩm chất cao đẹp của con người Việt Nam qua bao đời: cần cù chịu khó trong lao động, sống giản dị nhũn nhặn, thuỷ chung sâu nặng tình nghĩa, nhưng khi có giặc ngoại xâm lại thẳng thắn, kiên cường, bất khuất, sẵn sàng hi sinh để bảo vệ Tổ quốc.',
    },
    {
      id: 'vb3-q5',
      question: '5. Tìm một số chi tiết, hình ảnh cụ thể làm rõ cho lời khẳng định của tác giả: "Cây tre là người bạn thân của nông dân Việt Nam, bạn thân của nhân dân Việt Nam".',
      modelAnswer:
        '• Là "cánh tay của người nông dân": cùng dựng nhà, vỡ ruộng, xay thóc, vất vả quanh năm trên cánh đồng.\n• Là "người nhà": gắn bó suốt đời từ chiếc nôi tre thuở lọt lòng đến giường tre lúc nhắm mắt xuôi tay; là đồ chơi đánh chắt, là lạt giang buộc mối tình quê.\n• Là "đồng chí chiến đấu": gậy tầm vông, chông tre cùng nhân dân giữ làng, giữ nước.',
    },
    {
      id: 'vb3-q6',
      question: '6. Em đang sống ở thời điểm "ngày mai" mà tác giả nhắc đến trong văn bản, khi "sắt thép có thể nhiều hơn tre nứa". Theo em, vì sao cây tre vẫn là một hình ảnh vô cùng thân thuộc với đất nước, con người Việt Nam?',
      modelAnswer:
        'Dù đất nước ngày nay hiện đại với nhiều sắt thép, bê tông, cây tre vẫn thân thuộc vì tre đã ăn sâu vào kí ức văn hoá, nghệ thuật (sáo diều, múa sạp, đồ thủ công mĩ nghệ, bóng tre làng quê) và quan trọng hơn, tre là biểu tượng tinh thần cho bản lĩnh kiên cường, ngay thẳng, cần cù và thuỷ chung của dân tộc Việt Nam.',
    },
  ] as ReadingQuestion[],
};

export interface PracticeExercise {
  id: string;
  section: 'part1' | 'part2';
  number: string;
  title: string;
  prompt: string;
  type: 'choice-group' | 'classification';
  items: Array<{
    id: string;
    label: string;
    context: string;
    options: string[];
    correctIndex: number;
    explanation: string;
  }>;
}

export const VIETNAMESE_PRACTICE_EXERCISES: PracticeExercise[] = [
  {
    id: 'ttv-1-1',
    section: 'part1',
    number: 'Bài 1 (trang 92)',
    title: 'Từ đồng âm hay từ đa nghĩa: từ "bóng"',
    prompt: 'Trong ba trường hợp sau, ta có một từ "bóng" đa nghĩa hay các từ "bóng" đồng âm với nhau? Hãy xác định nghĩa đúng của từ "bóng" trong từng câu.',
    type: 'choice-group',
    items: [
      {
        id: 'ttv-1-1-a',
        label: 'Câu a',
        context: 'Lờ đờ bóng ngả trăng chênh / Tiếng hò xa vọng, nặng tình nước non.',
        options: [
          'Hình ảnh của vật do ánh sáng chiếu vào hắt lại (bóng trăng / bóng đêm)',
          'Vật hình cầu dùng để đá, đánh trong thể thao',
          'Bề mặt nhẵn mịn đến mức có thể phản chiếu ánh sáng',
        ],
        correctIndex: 0,
        explanation: '"Bóng" trong "bóng ngả trăng chênh" chỉ hình ảnh/ánh sáng mờ của ánh trăng khi về khuya (nghĩa gốc chỉ bóng dáng, ánh phản chiếu).',
      },
      {
        id: 'ttv-1-1-b',
        label: 'Câu b',
        context: 'Bóng đã lăn ra khỏi đường biên dọc.',
        options: [
          'Hình ảnh của vật do ánh sáng chiếu vào',
          'Quả cầu rỗng ruột bằng da hoặc cao su dùng để chơi thể thao (trái bóng)',
          'Bề mặt nhẵn láng phản chiếu ánh sáng',
        ],
        correctIndex: 1,
        explanation: '"Bóng" ở câu b là quả bóng (bóng đá), không liên quan về nghĩa với "bóng trăng" (a) hay "đánh bóng" (c) → đây là từ đồng âm.',
      },
      {
        id: 'ttv-1-1-c',
        label: 'Câu c',
        context: 'Mặt bàn được đánh véc-ni thật bóng.',
        options: [
          'Quả cầu dùng để đá trong trận đấu',
          'Nhẵn, mịn, có vẻ sáng loáng soi được gần như mặt gương',
          'Hình bóng con người trong kỉ niệm',
        ],
        correctIndex: 1,
        explanation: '"Bóng" ở câu c có nét liên quan với bóng phản chiếu ánh sáng (từ đa nghĩa với nghĩa a, hoặc xét tổng thể cả 3 trường hợp thì a và c có liên hệ nghĩa soi/phản chiếu còn b hoàn toàn là từ đồng âm với a và c).',
      },
    ],
  },
  {
    id: 'ttv-1-2',
    section: 'part1',
    number: 'Bài 2 (trang 92–93)',
    title: 'Phân biệt từ đồng âm qua ngữ cảnh',
    prompt: 'Phân biệt nghĩa của các từ in đậm trong những trường hợp sau và xác định chúng có phải là từ đồng âm hay không.',
    type: 'choice-group',
    items: [
      {
        id: 'ttv-1-2-a',
        label: 'Cặp a ("đường")',
        context: '“Đường lên xứ Lạng bao xa?” vs “Những cây mía óng ả này chính là nguyên liệu để làm đường.”',
        options: [
          'Là từ đồng âm: (1) lối đi lại; (2) chất kết tinh vị ngọt làm từ mía/củ cải — hai nghĩa không liên quan nhau.',
          'Là từ đa nghĩa: cùng xuất phát từ nghĩa chỉ vị ngọt.',
          'Là từ đồng nghĩa: đều dùng để miêu tả phong cảnh.',
        ],
        correctIndex: 0,
        explanation: '"Đường" (lối đi, khoảng không gian nối hai địa điểm) và "đường" (chất tạo ngọt) có âm giống nhau nhưng nghĩa hoàn toàn khác biệt, không liên hệ với nhau → Từ đồng âm.',
      },
      {
        id: 'ttv-1-2-b',
        label: 'Cặp b ("đồng")',
        context: '“Đứng bên ni đồng, ngó bên tê đồng, mênh mông bát ngát...” vs “Tôi mua cái bút này với giá hai mươi nghìn đồng.”',
        options: [
          'Là từ đa nghĩa vì cánh đồng rộng tạo ra tiền bạc.',
          'Là từ đồng âm: (1) khoảng đất rộng bằng phẳng để cày cấy; (2) đơn vị tiền tệ Việt Nam.',
          'Cả hai đều chỉ đơn vị đo lường diện tích.',
        ],
        correctIndex: 1,
        explanation: '"Đồng" (cánh đồng, ruộng đồng) và "đồng" (đơn vị tiền tệ) không có mối liên hệ nghĩa nào với nhau → Từ đồng âm.',
      },
    ],
  },
  {
    id: 'ttv-1-3',
    section: 'part1',
    number: 'Bài 3 (trang 93)',
    title: 'Nghĩa của từ "trái" — Từ đa nghĩa',
    prompt: 'Nghĩa của từ "trái" trong ba trường hợp dưới đây có liên quan với nhau không? Xác định nghĩa chuyển dựa trên đặc điểm hình khối.',
    type: 'choice-group',
    items: [
      {
        id: 'ttv-1-3-all',
        label: 'Cả 3 câu a, b, c',
        context: 'a. Cây xoài trước sân nhà em có rất nhiều trái.\nb. Bố vừa mua cho em một trái bóng.\nc. Cách một trái núi với ba quãng đồng.',
        options: [
          'Không liên quan — đây là ba từ đồng âm hoàn toàn.',
          'Có liên quan (Từ đa nghĩa): từ nghĩa gốc "quả cây" (a), chuyển nghĩa sang các sự vật có hình khối tròn hoặc nhô lên tương tự như "trái bóng" (b) và "trái núi" (c).',
          'Chỉ câu a và b liên quan, câu c là từ đồng âm.',
        ],
        correctIndex: 1,
        explanation: 'Nghĩa của từ "trái" trong cả ba câu đều có mối liên hệ dựa trên nét tương đồng về hình dáng (dạng khối tròn, nhô nổi) → Đây là từ đa nghĩa.',
      },
    ],
  },
  {
    id: 'ttv-1-4',
    section: 'part1',
    number: 'Bài 4 (trang 93)',
    title: 'Xác định từ "cổ" đa nghĩa và từ "cổ" đồng âm',
    prompt: 'Đọc ba câu sau và phân loại đúng từ "cổ" đa nghĩa và từ đồng âm với từ đa nghĩa đó.',
    type: 'choice-group',
    items: [
      {
        id: 'ttv-1-4-all',
        label: 'Phân loại từ "cổ"',
        context: 'a. Con cò có cái cổ cao.\nb. Con quạ tìm cách uống nước trong một chiếc bình cao cổ.\nc. Phố cổ tạo nên vẻ đẹp riêng của Hà Nội.',
        options: [
          'Từ "cổ" ở (a) và (b) là từ đa nghĩa (chỉ bộ phận nối đầu với thân / phần thắt hẹp gần miệng bình); "cổ" ở (c) là từ đồng âm (nghĩa là xưa, lâu đời).',
          'Từ "cổ" ở (b) và (c) là từ đa nghĩa; (a) là từ đồng âm.',
          'Cả ba câu đều dùng từ "cổ" đa nghĩa.',
        ],
        correctIndex: 0,
        explanation: 'Cổ con cò (nghĩa gốc: bộ phận cơ thể) và cổ chiếc bình (nghĩa chuyển: phần thắt lại ở phía trên đồ vật) có liên quan về hình dáng/vị trí → Đa nghĩa. Còn "phố cổ" (cổ kính, lâu đời) không liên quan → Đồng âm.',
      },
    ],
  },
  {
    id: 'ttv-1-5',
    section: 'part1',
    number: 'Bài 5 (trang 93)',
    title: 'Nghĩa của từ "nặng" trong câu ca dao',
    prompt: 'Giải thích nghĩa của từ "nặng" trong câu ca dao: "Tiếng hò xa vọng, nặng tình nước non."',
    type: 'choice-group',
    items: [
      {
        id: 'ttv-1-5-a',
        label: 'Giải thích nghĩa',
        context: 'Tiếng hò xa vọng, nặng tình nước non.',
        options: [
          'Có trọng lượng lớn, khó nhấc lên (nghĩa gốc).',
          'Nghĩa chuyển: sâu sắc, đậm đà, thiết tha, ở mức độ cao về mặt tình cảm.',
          'Chỉ thời tiết u ám, nặng nề.',
        ],
        correctIndex: 1,
        explanation: '"Nặng" trong "nặng tình nước non" được dùng theo nghĩa chuyển (từ đa nghĩa): tình cảm sâu nặng, tha thiết, gắn bó bền chặt với quê hương đất nước. Ví dụ khác: "bệnh nặng" (mức độ nghiêm trọng), "lời nói nặng nề" (gay gắt).',
      },
    ],
  },
  {
    id: 'ttv-2-1',
    section: 'part2',
    number: 'Bài 1 (trang 99–100)',
    title: 'Giải thích nghĩa hoán dụ của từ ngữ',
    prompt: 'Các từ ngữ in đậm trong những câu sau có nghĩa hoán dụ. Hãy chọn cách giải thích chính xác nhất.',
    type: 'choice-group',
    items: [
      {
        id: 'ttv-2-1-a',
        label: 'Câu a: "nhắm mắt xuôi tay"',
        context: 'Suốt một đời người, từ thuở lọt lòng trong chiếc nôi tre, đến khi nhắm mắt xuôi tay, nằm trên giường tre, tre với mình, sống có nhau, chết có nhau, chung thuỷ.',
        options: [
          'Chỉ hành động đi ngủ buổi tối.',
          'Chỉ cái chết (lấy dấu hiệu bên ngoài của người đã khuất để gọi tên sự việc qua đời một cách nhẹ nhàng, trang trọng).',
          'Chỉ sự mệt mỏi sau một ngày làm việc.',
        ],
        correctIndex: 1,
        explanation: '"Nhắm mắt xuôi tay" dùng dấu hiệu đi kèm của sự việc để gọi tên cái chết (quan hệ tương cận), giúp diễn đạt nhẹ nhàng, sâu lắng.',
      },
      {
        id: 'ttv-2-1-b',
        label: 'Câu b: "mái nhà tranh", "đồng lúa chín"',
        context: 'Tre giữ làng, giữ nước, giữ mái nhà tranh, giữ đồng lúa chín.',
        options: [
          'Lấy bộ phận / sự vật tiêu biểu ở nông thôn để chỉ cuộc sống bình yên của người dân và nền nông nghiệp quê hương.',
          'Chỉ đúng hai vật thể riêng lẻ là mái rơm và ruộng lúa.',
          'Là phép so sánh ví tre với nhà tranh.',
        ],
        correctIndex: 0,
        explanation: '"Mái nhà tranh" và "đồng lúa chín" là những hình ảnh gần gũi, tiêu biểu đại diện cho làng quê, gia đình và thành quả lao động của nhân dân Việt Nam.',
      },
      {
        id: 'ttv-2-1-c',
        label: 'Câu c: "áo cơm cửa nhà"',
        context: 'Thị thơm thì giấu người thơm / Chăm làm thì được áo cơm cửa nhà.',
        options: [
          'Chỉ những món đồ dùng bằng gỗ và vải.',
          'Chỉ cuộc sống ấm no, đầy đủ vật chất và hạnh phúc gia đình.',
          'Chỉ nghề thợ may và nghề làm ruộng.',
        ],
        correctIndex: 1,
        explanation: '"Áo cơm cửa nhà" lấy cái cụ thể gần gũi (cái mặc, cái ăn, nơi ở) để chỉ đời sống ấm no, sung túc nói chung.',
      },
    ],
  },
  {
    id: 'ttv-2-2',
    section: 'part2',
    number: 'Bài 2 (trang 100)',
    title: 'Chỉ ra biện pháp tu từ và nêu tác dụng',
    prompt: 'Xác định biện pháp tu từ được sử dụng trong hai đoạn trích sau và nêu tác dụng của chúng.',
    type: 'choice-group',
    items: [
      {
        id: 'ttv-2-2-a',
        label: 'Câu a',
        context: 'Đời cha ông với đời tôi / Như con sông với chân trời đã xa',
        options: [
          'So sánh ("Đời cha ông với đời tôi" như "con sông với chân trời"): gợi cảm giác khoảng cách thời gian thăm thẳm, mênh mông giữa các thế hệ.',
          'Hoán dụ: lấy con sông chỉ nghề đánh cá.',
          'Điệp ngữ: lặp lại từ "với" để liệt kê.',
        ],
        correctIndex: 0,
        explanation: 'Biện pháp so sánh (từ "như") giúp hình dung cụ thể sự xa cách của thời gian lịch sử qua hình ảnh không gian rộng lớn, sâu lắng của dòng sông và chân trời.',
      },
      {
        id: 'ttv-2-2-b',
        label: 'Câu b',
        context: 'Gậy tre, chông tre chống lại sắt thép của quân thù. Tre xung phong vào xe tăng, đại bác.',
        options: [
          'Chỉ có biện pháp so sánh.',
          'Kết hợp Hoán dụ ("sắt thép" chỉ vũ khí tối tân của quân xâm lược) và Nhân hoá ("Tre xung phong" như người chiến sĩ dũng cảm).',
          'Chỉ có biện pháp nói giảm nói tránh.',
        ],
        correctIndex: 1,
        explanation: '"Sắt thép" là hoán dụ (chất liệu thay cho vũ khí hiện đại của địch); "Tre xung phong" là nhân hoá làm nổi bật tinh thần quả cảm, bất khuất của cây tre và con người Việt Nam.',
      },
    ],
  },
  {
    id: 'ttv-2-3',
    section: 'part2',
    number: 'Bài 3 (trang 100)',
    title: 'Nghĩa của từ ngữ — Thành ngữ dân gian',
    prompt: 'Những dòng thơ "Đẽo cày theo ý người ta / Sẽ thành khúc gỗ chẳng ra việc gì" gợi liên tưởng đến thành ngữ nào và có ý nghĩa gì?',
    type: 'choice-group',
    items: [
      {
        id: 'ttv-2-3-a',
        label: 'Liên tưởng thành ngữ',
        context: 'Đẽo cày theo ý người ta / Sẽ thành khúc gỗ chẳng ra việc gì',
        options: [
          'Thành ngữ "Đẽo cày giữa đường": khuyên con người cần có chính kiến, lập trường vững vàng, không nên nghe theo mọi lời bàn tán một cách mù quáng.',
          'Thành ngữ "Ăn quả nhớ kẻ trồng cây": khuyên lòng biết ơn.',
          'Thành ngữ "Có công mài sắt, có ngày nên kim": khuyên sự kiên trì.',
        ],
        correctIndex: 0,
        explanation: 'Hai dòng thơ gợi nhắc thành ngữ "Đẽo cày giữa đường", nhắc nhở ta khi làm việc cần có chủ kiến, suy xét đúng sai trước ý kiến của người khác.',
      },
    ],
  },
  {
    id: 'ttv-2-4',
    section: 'part2',
    number: 'Bài 4 (trang 100)',
    title: 'Cách hiểu thành ngữ "Tre già măng mọc"',
    prompt: 'Dựa vào bài "Cây tre Việt Nam", em hiểu thành ngữ "Tre già măng mọc" có ý nghĩa gì?',
    type: 'choice-group',
    items: [
      {
        id: 'ttv-2-4-a',
        label: 'Ý nghĩa thành ngữ',
        context: 'Tre già măng mọc. Măng mọc trên huy hiệu ở ngực thiếu nhi Việt Nam, lứa măng non của nước Việt Nam Dân chủ Cộng hoà.',
        options: [
          'Chỉ sự tiếp nối giữa các thế hệ: thế hệ đi trước già đi sẽ có thế hệ trẻ kế tục, tiếp bước phát huy truyền thống tốt đẹp của dân tộc.',
          'Chỉ mùa xuân cây tre thường mọc nhiều măng non để làm thức ăn.',
          'Chỉ sự đối lập giữa người lớn tuổi và trẻ nhỏ.',
        ],
        correctIndex: 0,
        explanation: 'Trong "Cây tre Việt Nam", "tre già măng mọc" mang ý nghĩa quy luật tiếp nối thế hệ đầy tự hào: các em thiếu nhi ("lứa măng non") sẽ lớn lên tiếp bước cha ông xây dựng và bảo vệ đất nước.',
      },
    ],
  },
];

export interface QuizQuestion {
  id: string;
  topic: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export const QUIZ_TONG_HOP: QuizQuestion[] = [
  {
    id: 'q1',
    topic: 'Tri thức Ngữ văn · Luật thơ lục bát',
    question: 'Trong một cặp câu lục bát chuẩn (6–8), quy luật phối thanh ở các tiếng thứ 4, 6, 8 là gì?',
    options: [
      'Tiếng 4 là thanh bằng; tiếng 6 và 8 là thanh trắc.',
      'Tiếng 4 là thanh trắc; tiếng 6 và 8 là thanh bằng (dòng 8 đối bậc huyền – ngang).',
      'Tất cả các tiếng chẵn đều là thanh bằng.',
      'Tiếng cuối dòng 6 và tiếng cuối dòng 8 luôn cùng thanh huyền.',
    ],
    correctIndex: 1,
    explanation: 'Theo Tri thức Ngữ văn (trang 89): tiếng thứ 4 là thanh trắc; tiếng thứ 6 và 8 là thanh bằng; riêng trong dòng 8, nếu tiếng 6 thanh huyền thì tiếng 8 thanh ngang và ngược lại.',
  },
  {
    id: 'q2',
    topic: 'Tri thức Ngữ văn · Gieo vần lục bát',
    question: 'Cách gieo vần chuẩn của thơ lục bát diễn ra như thế nào?',
    options: [
      'Tiếng cuối dòng 6 vần với tiếng cuối dòng 8.',
      'Tiếng cuối dòng 6 vần với tiếng thứ 6 dòng 8; tiếng cuối dòng 8 vần với tiếng cuối dòng 6 tiếp theo.',
      'Tiếng thứ 4 dòng 6 vần với tiếng thứ 4 dòng 8.',
      'Chỉ gieo vần ở cuối các dòng chẵn.',
    ],
    correctIndex: 1,
    explanation: 'Đây là quy luật vần lưng – vần chân đặc trưng tạo nên âm điệu nhịp nhàng cho thơ lục bát Việt Nam.',
  },
  {
    id: 'q3',
    topic: 'Văn bản 1 · Chùm ca dao',
    question: 'Vì sao bài ca dao số 3 ("Đò từ Đông Ba, đò qua Đập Đá...") được xếp vào thể lục bát biến thể?',
    options: [
      'Vì có đủ 4 dòng theo đúng mô hình 6–8–6–8.',
      'Vì có biến đổi số tiếng (hai dòng đầu 7 tiếng), cách ngắt nhịp lẻ (3/4) và vị trí gieo vần.',
      'Vì bài ca dao không có vần điệu.',
      'Vì bài ca dao viết về đề tài sông nước xứ Huế.',
    ],
    correctIndex: 1,
    explanation: 'Bài ca dao 3 có số tiếng các dòng là 7–7–6–8, ngắt nhịp 3/4 ở hai dòng đầu và hiệp vần linh hoạt ở các tiếng địa danh.',
  },
  {
    id: 'q4',
    topic: 'Văn bản 1 · Biện pháp tu từ',
    question: 'Trong câu "Nhịp chày Yên Thái, mặt gương Tây Hồ", hình ảnh "mặt gương Tây Hồ" sử dụng biện pháp tu từ nào?',
    options: [
      'Hoán dụ',
      'Nhân hoá',
      'Ẩn dụ',
      'Nói quá',
    ],
    correctIndex: 2,
    explanation: 'Tác giả ngầm ví mặt nước Hồ Tây phẳng lặng, trong vắt phản chiếu bầu trời như một tấm gương (ẩn dụ dựa trên nét tương đồng).',
  },
  {
    id: 'q5',
    topic: 'Văn bản 2 · Chuyện cổ nước mình',
    question: 'Hai dòng thơ "Thị thơm thì giấu người thơm / Chăm làm thì được áo cơm cửa nhà" gợi nhắc đến câu chuyện cổ tích nào?',
    options: [
      'Sơn Tinh – Thuỷ Tinh',
      'Tấm Cám',
      'Thánh Gióng',
      'Sự tích Hồ Gươm',
    ],
    correctIndex: 1,
    explanation: 'Quả thị thơm cất giữ cô Tấm là chi tiết kinh điển trong truyện cổ tích Tấm Cám.',
  },
  {
    id: 'q6',
    topic: 'Văn bản 3 · Cây tre Việt Nam',
    question: 'Bài "Cây tre Việt Nam" của Thép Mới ban đầu được viết với mục đích gì?',
    options: [
      'Lời bình cho bộ phim tài liệu cùng tên của các nhà làm phim Ba Lan (1955).',
      'Bài thơ lục bát tặng thiếu nhi Việt Nam.',
      'Truyện ngắn viết về một làng quê ở Hà Đông.',
      'Bức thư gửi bộ đội ngoài chiến trường Điện Biên.',
    ],
    correctIndex: 0,
    explanation: 'Theo giới thiệu tác giả (trang 99), "Cây tre Việt Nam" là lời bình cho bộ phim cùng tên của các nhà làm phim Ba Lan.',
  },
  {
    id: 'q7',
    topic: 'Thực hành Tiếng Việt · Từ đồng âm & Đa nghĩa',
    question: 'Cặp từ "đồng" nào sau đây là hai từ đồng âm?',
    options: [
      'Cánh đồng lúa chín – Đứng bên ni đồng, ngó bên tê đồng',
      'Cánh đồng quê hương – Giá hai mươi nghìn đồng',
      'Chiếc cổ cao của con cò – Chiếc bình cao cổ',
      'Cây xoài nhiều trái – Trái bóng tròn',
    ],
    correctIndex: 1,
    explanation: '"Đồng" (ruộng đất) và "đồng" (tiền tệ) phát âm giống nhau nhưng nghĩa không có mối liên hệ nào nên là từ đồng âm.',
  },
  {
    id: 'q8',
    topic: 'Thực hành Tiếng Việt · Hoán dụ',
    question: 'Trong hai dòng thơ "Áo chàm đưa buổi phân li / Cầm tay nhau biết nói gì hôm nay" (Tố Hữu), "áo chàm" được dùng theo phép hoán dụ nào?',
    options: [
      'Lấy dấu hiệu (trang phục đặc trưng) để gọi người dân Việt Bắc.',
      'Lấy vật chứa để gọi vật bị chứa.',
      'Lấy bộ phận để gọi toàn thể.',
      'Lấy cái cụ thể để gọi cái trừu tượng.',
    ],
    correctIndex: 0,
    explanation: 'Quan hệ giữa trang phục (áo chàm) với người mang trang phục đó (đồng bào Việt Bắc) là quan hệ tương cận trong phép hoán dụ (trang 99–100).',
  },
  {
    id: 'q9',
    topic: 'Thực hành Tiếng Việt · Thành ngữ',
    question: 'Thành ngữ "Tre già măng mọc" trong văn bản "Cây tre Việt Nam" biểu đạt ý nghĩa gì?',
    options: [
      'Cây tre mọc rất nhanh vào mùa mưa.',
      'Sự tiếp nối vững vàng giữa các thế hệ: lớp trẻ tiếp bước lớp cha anh.',
      'Cây tre và cây măng là hai loài cây khác họ.',
      'Làng quê nào cũng có lũy tre xanh.',
    ],
    correctIndex: 1,
    explanation: 'Thành ngữ ca ngợi quy luật tiếp nối thế hệ, lứa măng non thiếu nhi sẽ kế tục sự nghiệp dựng nước và giữ nước của cha ông.',
  },
  {
    id: 'q10',
    topic: 'Viết · Khởi động làm thơ lục bát',
    question: 'Hoàn thành hai dòng thơ theo Trần Đăng Khoa sao cho đúng vần và thanh điệu lục bát: "Tiếng chim vách núi nhỏ dần / Rì rầm tiếng suối khi ... khi xa".',
    options: [
      'tới',
      'gần',
      'vắng',
      'mạnh',
    ],
    correctIndex: 1,
    explanation: 'Tiếng thứ 6 dòng tám phải mang thanh bằng và hiệp vần với tiếng thứ 6 dòng sáu ("dần" – thanh huyền, vần "-ân"). "Gần" vừa đúng vần "-ân", đúng thanh bằng (huyền) đối với "xa" (ngang), vừa hợp nghĩa với "khi xa".',
  },
];
