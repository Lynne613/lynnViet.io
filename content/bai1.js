export default {
  n: 1, date: '2026/11/19', vi: 'Làm quen', zh: '發音、人稱與自我介紹',
  goal: '分得出六個聲調，會問名字、國籍和會說的語言。',
  sounds: true,
  vocab: [
    { t: '人稱代詞', w: `
tôi | 我（正式、中性）
chúng tôi | 我們（不包含聽話的人）
chúng ta | 我們（包含聽話的人）
bạn | 你 | các bạn | 你們
anh ấy | 他
cô ấy | 她
họ | 他們、她們` },
    { t: '稱呼搭配', w: `
mình – bạn | 我 – 你（朋友，禮貌親切）
tớ – cậu | 我 – 你（好朋友之間）
tao – mày | 我 – 你（粗魯或非常親密）
anh – em | 哥哥 – 弟弟／妹妹
chị – em | 姐姐 – 弟弟／妹妹
cô | 女老師、阿姨、姑姑
thầy | 男老師
bố / ba | 爸爸（ba 是南部說法）
mẹ / má | 媽媽（má 是南部說法）` },
    { t: '國家與語言', w: `
Việt Nam | 越南 | tiếng Việt | 越南語
Trung Quốc | 中國 | tiếng Trung | 中文
Đài Loan | 台灣 | người Đài Loan | 台灣人
Nhật Bản | 日本 | tiếng Nhật | 日文
Hàn Quốc | 韓國 | tiếng Hàn | 韓文
Thái Lan | 泰國 | tiếng Thái | 泰文
Mỹ | 美國 | người Mỹ | 美國人
Anh | 英國 | tiếng Anh | 英文
Pháp | 法國 | tiếng Pháp | 法文
Đức | 德國 | tiếng Đức | 德文
Nga | 俄羅斯 | tiếng Nga | 俄文
Úc | 澳洲 | người Úc | 澳洲人` },
  ],
  grammar: [
    { id: 'ten', t: 'Bạn tên là gì?', zh: '問名字', pat: 'S + tên là + 名字',
      note: '把 gì（什麼）放在名字的位置就是問句。也可以說「Tên của bạn là gì?」。對方年紀比你大時，把 bạn 換成 anh 或 chị。',
      ex: `
Bạn tên là gì? | 你叫什麼名字？
Tôi tên là Lynn. | 我叫 Lynn。
Tên của tôi là Lynn. | 我的名字是 Lynn。`,
      q: `
C: 怎麼用越南語問對方的名字？ | Bạn tên là gì? | Bạn là người gì? ;; Bạn nói gì? ;; Bạn đến từ đâu?
C: 對方是比你大一點的男生，要怎麼稱呼？ | anh | chị ;; em ;; bà | chị 是姐姐，em 是弟弟或妹妹，bà 是奶奶。
F: {Bạn} tên là gì? | 你叫什麼名字？ | tiếng, người, nước
O: tên / của / tôi / là / Lynn | 我的名字是 Lynn。` },
    { id: 'quoctich', t: 'Bạn là người nước nào?', zh: '問國籍、來自哪裡', pat: 'S + là + người + 國家',
      note: '說「哪國人」用 người ＋ 國家，前面一定要有 là。「來自」是 đến từ。',
      ex: `
Bạn là người nước nào? | 你是哪國人？
Tôi là người Đài Loan. | 我是台灣人。
Bạn đến từ nước nào? | 你來自哪個國家？
Tôi đến từ Đài Loan. | 我來自台灣。`,
      q: `
F: Tôi {là} người Việt Nam. | 我是越南人。 | tên, nói, đến
F: Bạn đến {từ} nước nào? | 你來自哪個國家？ | là, nói, tên
C: 「我是中國人」怎麼說？ | Tôi là người Trung Quốc. | Tôi là tiếng Trung. ;; Tôi nói Trung Quốc. ;; Tôi đến tiếng Trung. | người 是「人」，tiếng 是「語言」。
C: 怎麼問對方從哪裡來？ | Bạn đến từ đâu? | Bạn tên là gì? ;; Bạn nói tiếng gì? ;; Bạn là ai?
T: 我是台灣人。 | Tôi là người Đài Loan.
O: bạn / là / người / nước / nào | 你是哪國人？` },
    { id: 'bietnoi', t: 'Tôi biết nói tiếng Việt', zh: '會說什麼語言', pat: 'S + biết nói + tiếng + 語言',
      note: '「會說」是 biết nói。語言前面要加 tiếng：tiếng Việt、tiếng Trung、tiếng Anh。連接兩個項目用 và。',
      ex: `
Bạn biết nói tiếng gì? | 你會說什麼語言？
Tôi biết nói tiếng Việt. | 我會說越南語。
Anh ấy biết nói tiếng Trung, tiếng Anh và tiếng Việt. | 他會說中文、英文和越南語。`,
      q: `
F: Tôi biết {nói} tiếng Anh. | 我會說英文。 | là, tên, người
C: 怎麼問對方會說什麼語言？ | Bạn biết nói tiếng gì? | Bạn là người nước nào? ;; Bạn tên là gì? ;; Bạn đến từ đâu?
T: 我會說越南語。 | Tôi biết nói tiếng Việt. | Tôi biết tiếng Việt.
O: tôi / biết nói / tiếng Trung / và / tiếng Anh | 我會說中文和英文。 | tôi biết nói tiếng Anh và tiếng Trung` },
    { id: 'ratvui', t: 'Rất vui được gặp bạn', zh: '很高興認識你', pat: 'Rất vui được + gặp / làm quen với + 人',
      note: '回答時加 cũng（也）：Tôi cũng rất vui được gặp bạn.',
      ex: `
Rất vui được gặp bạn. | 很高興認識你。
Rất vui được làm quen với bạn. | 很高興認識你。
Tôi cũng rất vui được gặp bạn. | 我也很高興認識你。`,
      q: `
F: Rất vui được {gặp} bạn. | 很高興認識你。 | nói, đến, biết
O: tôi / cũng / rất vui / được / gặp / bạn | 我也很高興認識你。
T: 很高興認識你。 | Rất vui được gặp bạn. | Rất vui được làm quen với bạn.` },
  ],
  listen: `
Bạn tên là gì? | 你叫什麼名字？
Bạn là người nước nào? | 你是哪國人？
Tôi đến từ Đài Loan. | 我來自台灣。
Tôi biết nói tiếng Trung. | 我會說中文。
Cô ấy là người Nhật. | 她是日本人。
Rất vui được gặp bạn. | 很高興認識你。`,
  speak: `
Bạn tên là gì? | 你叫什麼名字？ | Mình tên là …
Bạn là người nước nào? | 你是哪國人？ | Mình là người …
Bạn biết nói tiếng gì? | 你會說什麼語言？ | Mình biết nói tiếng … và tiếng …`,
};
