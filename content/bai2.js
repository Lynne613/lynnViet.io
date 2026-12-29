export default {
  n: 2, date: '2026/11/26', vi: 'Cấu trúc câu cơ bản', zh: '基本句型：日常活動與興趣',
  goal: '用「主詞＋動詞＋受詞」說日常活動，會否定，也會問「什麼」。',
  vocab: [
    { t: '基本動詞', w: `
ăn | 吃 | ăn cơm | 吃飯
uống | 喝 | uống nước | 喝水
học | 學習 | học tiếng Việt | 學越南語
đọc | 閱讀 | đọc sách | 看書
viết | 寫 | viết tiếng Việt | 寫越南文
nghe | 聽 | nghe nhạc | 聽音樂
nói | 說 | nói tiếng Trung | 說中文
xem | 看 | xem phim | 看電影
mua | 買 | mua quần áo | 買衣服
bán | 賣 | bán cà phê | 賣咖啡
làm | 做 | làm bài tập | 做作業
thích | 喜歡` },
    { t: '食物與飲料', w: `
cơm | 飯
phở | 越南河粉 | ăn phở | 吃河粉
bánh mì | 越南麵包 | ăn bánh mì | 吃越南麵包
bún | 米粉 | ăn bún | 吃米粉
nước | 水
cà phê | 咖啡 | uống cà phê | 喝咖啡
trà | 茶
sữa | 牛奶
trà sữa | 奶茶 | uống trà sữa | 喝奶茶
bia | 啤酒 | uống bia | 喝啤酒` },
    { t: '學習與娛樂', w: `
sách | 書
báo | 報紙 | đọc báo | 看報紙
phim | 電影
nhạc | 音樂
bài tập | 作業、練習
quần áo | 衣服` },
    { t: '課堂用語', w: `
gì | 什麼
cũng | 也
Em không hiểu. | 我不懂。
Không biết. | 不知道。
Nghe không hiểu. | 聽不懂。
Nói lại được không? | 可以再說一次嗎？
làm nghiên cứu | 做研究
trưa | 中午
khuya | 深夜
luyện tập | 練習
thực tập | 實習` },
  ],
  grammar: [
    { id: 'svo', t: 'S + V + O', zh: '肯定句', pat: '主詞 + 動詞 + 受詞',
      note: '語序和中文一樣：先說誰，再說做什麼，最後是對象。',
      ex: `
Tôi ăn cơm. | 我吃飯。
Anh ấy đọc sách. | 他看書。
Chúng tôi xem phim. | 我們看電影。
Cô ấy làm bài tập. | 她做作業。`,
      q: `
F: Cô ấy {nghe} nhạc. | 她聽音樂。 | xem, đọc, uống
F: Họ {xem} phim. | 他們看電影。 | nghe, đọc, ăn
F: Chúng tôi {làm} bài tập. | 我們做作業。 | mua, bán, uống
F: Anh ấy {bán} cà phê. | 他賣咖啡。 | mua, uống, làm
F: Cô ấy {mua} quần áo. | 她買衣服。 | bán, đọc, nghe
O: tiếng Việt / tôi / học | 我學越南語。 
O: anh ấy / sách / đọc | 他看書。
O: nghe / cô ấy / nhạc | 她聽音樂。
C: 「我學越南語」哪一句語序正確？ | Tôi học tiếng Việt. | Tôi tiếng Việt học. ;; Học tiếng Việt tôi.
T: 我吃飯。 | Tôi ăn cơm.
T: 他們看電影。 | Họ xem phim.` },
    { id: 'khong', t: 'S + không + V + O', zh: '否定句', pat: '主詞 + không + 動詞 + 受詞',
      note: 'không 放在動詞前面，和中文的「不」位置相同。',
      ex: `
Tôi không uống cà phê. | 我不喝咖啡。
Anh ấy không đọc sách. | 他不看書。
Họ không uống bia. | 他們不喝啤酒。`,
      q: `
O: không / tôi / uống / bia | 我不喝啤酒。
C: 「我不喝茶」哪一句正確？ | Tôi không uống trà. | Tôi uống không trà. ;; Không tôi uống trà.
X: Anh ấy [đọc không] sách. | Anh ấy không đọc sách. | không 要放在動詞前面。
X: [Không tôi] ăn cơm. | Tôi không ăn cơm. | 主詞在最前面，không 緊接在動詞前。
T: 他不看書。 | Anh ấy không đọc sách.
T: 她不喝咖啡。 | Cô ấy không uống cà phê. | Chị ấy không uống cà phê.` },
    { id: 'thich', t: 'S + thích + N / V', zh: '喜歡', pat: '主詞 + thích + 名詞／動詞',
      note: 'thích 後面可以接東西，也可以直接接動作。否定是 không thích。',
      ex: `
Tôi thích trà sữa. | 我喜歡奶茶。
Tôi thích nghe nhạc. | 我喜歡聽音樂。
Cô ấy thích mua quần áo. | 她喜歡買衣服。
Tôi không thích đọc báo. | 我不喜歡看報紙。`,
      q: `
O: cô ấy / mua / thích / quần áo | 她喜歡買衣服。
O: không / tôi / thích / đọc / báo | 我不喜歡看報紙。
C: 「她喜歡聽音樂」哪一句正確？ | Cô ấy thích nghe nhạc. | Cô ấy nghe thích nhạc. ;; Cô ấy thích nhạc nghe.
C: 「他不喜歡看電影」哪一句正確？ | Anh ấy không thích xem phim. | Anh ấy thích không xem phim. ;; Anh ấy không xem thích phim.
T: 我喜歡吃越南河粉。 | Tôi thích ăn phở.
T: 我不喜歡看報紙。 | Tôi không thích đọc báo.` },
    { id: 'gi', t: 'S + V + gì?', zh: '問「什麼」', pat: '主詞 + 動詞 + gì?',
      note: 'gì 站在受詞的位置，不用搬到句首。句尾加 vậy、thế、hả 會更口語，對長輩加 ạ。',
      ex: `
Bạn ăn gì? | 你吃什麼？
Bạn thích uống gì? | 你喜歡喝什麼？
Bạn học gì vậy? | 你在學什麼呀？`,
      q: `
O: bạn / thích / uống / gì | 你喜歡喝什麼？
C: 「你喜歡吃什麼」哪一句正確？ | Bạn thích ăn gì? | Bạn gì thích ăn? ;; Bạn ăn gì thích?
C: 對方回答「Tôi đọc sách.」，你剛才問了什麼？ | Bạn đọc gì? | Bạn nghe gì? ;; Bạn học gì? ;; Bạn xem gì?
T: 你喜歡喝什麼？ | Bạn thích uống gì? | Bạn thích uống gì vậy?` },
    { id: 'mayguio', t: 'lúc mấy giờ?', zh: '幾點做什麼', pat: 'S + V + lúc + 數字 + giờ (+ sáng / tối)',
      note: 'lúc 後面接時刻。早上加 sáng，晚上加 tối，深夜加 đêm。',
      ex: `
Em thức dậy lúc mấy giờ sáng? | 你早上幾點起床？
Em thức dậy lúc bảy giờ sáng. | 我早上七點起床。`,
      q: `
F: Em thức dậy {lúc} bảy giờ sáng. | 我早上七點起床。 | gì, mấy, khuya
O: em / thức dậy / lúc / mấy giờ / sáng | 你早上幾點起床？` },
  ],
  listen: `
Tôi uống nước. | 我喝水。
Anh ấy ăn phở. | 他吃河粉。
Cô ấy học tiếng Việt. | 她學越南語。
Tôi không uống trà. | 我不喝茶。
Họ không xem phim. | 他們不看電影。
Tôi thích uống cà phê. | 我喜歡喝咖啡。
Anh ấy thích đọc sách. | 他喜歡看書。
Cô ấy không thích uống bia. | 她不喜歡喝啤酒。
Bạn thích ăn gì? | 你喜歡吃什麼？`,
  reading: {
    vi: 'Sở thích của tôi', zh: '我的興趣',
    p: [`
Xin chào! | 你好！
Tôi tên là Anna. | 我叫 Anna。
Tôi là người Đài Loan. | 我是台灣人。
Tôi học tiếng Việt. | 我學越南語。`, `
Tôi thích ăn phở và bánh mì. | 我喜歡吃河粉和越南麵包。
Tôi thích uống cà phê. | 我喜歡喝咖啡。
Tôi không thích uống bia. | 我不喜歡喝啤酒。`, `
Tôi thích nghe nhạc và xem phim. | 我喜歡聽音樂和看電影。
Tôi không thích đọc báo. | 我不喜歡看報紙。`],
    q: `
C: Cô ấy là người nước nào? | Người Đài Loan | Người Việt Nam ;; Người Nhật
C: Cô ấy thích ăn gì? | Phở và bánh mì | Bún và cơm ;; Phở và bún
C: Cô ấy không thích uống gì? | Bia | Cà phê ;; Trà sữa
C: Cô ấy không thích đọc gì? | Báo | Sách ;; Bài tập`,
  },
  speak: `
Bạn thích ăn gì? | 你喜歡吃什麼？ | Mình thích ăn …
Bạn thích uống gì? | 你喜歡喝什麼？ | Mình thích uống …, không thích uống …
Bạn thức dậy lúc mấy giờ sáng? | 你早上幾點起床？ | Mình thức dậy lúc … giờ sáng.`,
};
