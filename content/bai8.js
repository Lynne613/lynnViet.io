export default {
  n: 8, date: '2026/12/24', vi: 'Cảm xúc và cảm nhận', zh: '情緒與感受',
  goal: '說出自己的感受和原因，也會用口語安慰別人。',
  vocab: [
    { t: '情緒與感受', w: `
hồi hộp | 緊張、忐忑 | hồi hộp trước khi thi | 考試前很緊張
háo hức | 興奮、期待 | háo hức đi du lịch | 興奮地期待旅行
mong chờ | 期待 | mong chờ ngày nghỉ | 期待放假
bất ngờ | 驚訝、意外 | cảm thấy bất ngờ | 感到驚訝
thất vọng | 失望 | hơi thất vọng | 有點失望
hài lòng | 滿意 | hài lòng với kết quả | 對結果滿意
tự tin | 有自信 | tự tin hơn | 更有自信
ngại | 不好意思、害羞 | ngại hỏi người khác | 不好意思問別人
xấu hổ | 丟臉、羞愧 | cảm thấy xấu hổ | 覺得丟臉
tức giận | 生氣 | rất tức giận | 很生氣
bình tĩnh | 冷靜 | giữ bình tĩnh | 保持冷靜
cô đơn | 孤單 | cảm thấy cô đơn | 覺得孤單
xúc động / cảm động | 感動 | rất xúc động | 很感動
tiếc | 可惜、惋惜 | Tiếc quá! | 太可惜了！
yên tâm | 放心 | cảm thấy yên tâm | 覺得放心` },
    { t: '自然口語', w: `
Không sao đâu! | 沒關係啦！
Đừng lo! | 別擔心！
Bình tĩnh nào! | 冷靜一下！
Mừng cho em quá! | 真替你開心！
Có chuyện gì vậy? | 發生什麼事了？
May quá! | 太好了、真幸運！
Làm chị hết hồn! / Giật cả mình! | 嚇我一跳！
Đâu có! | 哪有！` },
    { t: '課堂補充', w: `
tự nhiên | 自然
bản thân | 自己
cá nhân | 個人
lựa chọn | 選擇
không rõ | 不清楚
bạn thân | 好朋友、閨蜜
hướng nội | 內向
hướng ngoại | 外向
cấp 3 | 高中
học giỏi | 成績好
thành tích | 成績、成就
môn học | 科目
thi đậu / thi đỗ | 考上（thi đậu 是南部說法）
tay áo | 袖子
nước ngoài | 國外` },
  ],
  grammar: [
    { id: 'camthay', t: 'cảm thấy + 情緒 + vì…', zh: '覺得……因為……', pat: 'S + (cảm thấy) + hơi / rất + 情緒詞 + vì + 原因',
      note: '情緒詞是形容詞，可以直接接在主詞後面，也可以用 cảm thấy（感到）。',
      ex: `
Em cảm thấy hồi hộp vì ngày mai có bài thi. | 我覺得很緊張，因為明天有考試。
Chị hơi ngại vì không quen ai ở đây. | 我有點不好意思，因為這裡誰都不認識。`,
      q: `
C: Ngày mai em sẽ biết mình có thi đậu hay không. → Em cảm thấy … | hồi hộp | yên tâm ;; cô đơn ;; hài lòng
C: Một người bạn từ Việt Nam đến Đài Loan mà không nói trước với em. → Em rất … | bất ngờ | thất vọng ;; ngại ;; tiếc
C: Em mua vé xem phim nhưng hôm đó lại không thể đi. → Em cảm thấy rất … | tiếc | tự tin ;; háo hức ;; hài lòng
C: Em đã học rất nhiều nhưng điểm thi không tốt. → Em hơi … | thất vọng | háo hức ;; yên tâm ;; tự tin
C: Em sắp được gặp lại người bạn đã lâu không gặp. → Em rất … | háo hức | tức giận ;; xấu hổ ;; cô đơn
C: Em gọi một người bằng tên của người khác. → Em cảm thấy … | xấu hổ | tự tin ;; hài lòng ;; mong chờ
C: Em sống xa gia đình và không có ai để nói chuyện. → Em cảm thấy … | cô đơn | háo hức ;; yên tâm ;; bất ngờ
C: Em nhận được một bức thư rất tình cảm từ mẹ. → Em rất … | xúc động | tức giận ;; thất vọng ;; ngại
C: Bạn em đã về nhà an toàn. → Bây giờ em có thể … rồi. | yên tâm | hồi hộp ;; tức giận ;; tiếc
T: 你為什麼看起來這麼緊張？ | Sao nhìn bạn hồi hộp vậy? | Sao trông bạn hồi hộp vậy? ;; Tại sao trông bạn hồi hộp vậy?` },
    { id: 'gioitu', t: 'hài lòng với / mong chờ / ngại', zh: '情緒詞後面接什麼', pat: 'hài lòng với + N ／ mong chờ + N ／ ngại + V',
      note: '「對……滿意」用 với。mong chờ 直接接期待的事。ngại 直接接不好意思做的動作。',
      ex: `
Em rất hài lòng với kết quả thi hôm nay. | 我對今天的考試結果很滿意。
Em rất mong chờ chuyến du lịch tháng sau. | 我很期待下個月的旅行。
Em hơi ngại nói chuyện với người mới. | 我有點不好意思跟新認識的人說話。`,
      q: `
F: Bố mẹ chị rất hài lòng {với} công việc mới của chị. | 我爸媽對我的新工作很滿意。 | cho, của, bằng
O: em / rất / mong chờ / chuyến du lịch / tháng sau | 我很期待下個月的旅行。
O: em / hơi / ngại / hỏi / người khác | 我有點不好意思問別人。
T: 我對今天的考試結果很滿意。 | Em rất hài lòng với kết quả thi hôm nay. | Em rất hài lòng với kết quả bài thi hôm nay.
T: 我很期待下個月的旅行。 | Em rất mong chờ chuyến du lịch tháng sau.` },
    { id: 'lam', t: 'làm + 人 + 情緒', zh: '讓某人感到……', pat: 'A + làm + 人 + (rất) + 情緒詞',
      note: 'làm 本來是「做」，這裡是「使、讓」。',
      ex: `
Em nói như vậy làm chị rất xúc động. | 你這樣說讓我很感動。
Gần đây có chuyện gì làm em bất ngờ không? | 最近有什麼事讓你驚訝嗎？`,
      q: `
O: em / nói / như vậy / làm / chị / rất / xúc động | 你這樣說讓我很感動。
F: Gần đây có chuyện gì {làm} em bất ngờ không? | 最近有什麼事讓你驚訝嗎？ | nên, với, để` },
    { id: 'khongcon', t: 'không còn… nữa', zh: '不再……了', pat: 'S + không còn + Adj / V + nữa',
      note: '說「以前是，現在不是了」。常跟 bây giờ（現在）一起用。',
      ex: `
Lúc đầu chị rất hồi hộp, nhưng bây giờ thì không còn nữa. | 一開始我很緊張，但現在不會了。
Bây giờ, Hương không còn ngại đến lớp nữa. | 現在 Hương 不再害怕去上課了。`,
      q: `
F: Bây giờ, Hương không {còn} ngại đến lớp {nữa}. | 現在 Hương 不再不好意思去上課了。 | đều, sắp
O: bây giờ / em / không còn / hồi hộp / nữa | 現在我不再緊張了。
C: 哪一句是「現在我比以前更有自信」？ | Bây giờ em tự tin hơn trước đây. | Bây giờ em không còn tự tin nữa. ;; Trước đây em tự tin hơn bây giờ.` },
    { id: 'anui', t: '安慰與反應', zh: '什麼時候說哪一句', pat: 'Không sao đâu! ／ Đừng lo! ／ Tiếc quá! ／ Mừng cho em quá!',
      note: 'đừng + V 是「不要……」。句尾的 đâu 讓「沒關係」更自然。',
      ex: `
Đừng tức giận, bình tĩnh một chút. | 不要生氣，先冷靜一下。
Em cứ bình tĩnh, chúng ta vẫn còn nhiều thời gian. | 你慢慢來，我們還有很多時間。`,
      q: `
C: 朋友說他考上了，你說？ | Mừng cho em quá! | Tiếc quá! ;; Bình tĩnh nào! ;; Đừng lo!
C: 朋友不小心打翻你的水，一直道歉，你說？ | Không sao đâu! | May quá! ;; Mừng cho em quá! ;; Có chuyện gì vậy?
C: 朋友突然從背後拍你一下，你說？ | Giật cả mình! | Đừng lo! ;; Tiếc quá! ;; Không sao đâu!
C: 朋友說今天不能一起去看電影了，你說？ | Tiếc quá! | May quá! ;; Mừng cho em quá! ;; Giật cả mình!
C: 看到朋友在哭，你先問？ | Có chuyện gì vậy? | May quá! ;; Đâu có! ;; Tiếc quá!
T: 不要生氣，先冷靜一下。 | Đừng tức giận, bình tĩnh một chút. | Đừng tức giận, bình tĩnh nào! ;; Đừng giận, bình tĩnh một chút.` },
  ],
  listen: `
Chị hơi ngại vì không quen ai ở đây. | 我有點不好意思，因為這裡誰都不認識。
Em cứ bình tĩnh, chúng ta vẫn còn nhiều thời gian. | 你慢慢來，我們還有很多時間。
Chị không ngờ em vẫn còn nhớ chuyện đó. | 沒想到你還記得那件事。
Chị đang mong chờ đến ngày được gặp em. | 我很期待見到你的那一天。
Lúc đầu chị rất hồi hộp, nhưng bây giờ thì không còn nữa. | 一開始我很緊張，但現在不會了。
Chị hơi tiếc vì không mua chiếc váy đó. | 我有點可惜沒買那件裙子。
Khi biết mọi người đều khỏe, chị cảm thấy yên tâm hơn. | 知道大家都健康，我比較放心了。
Chị không tức giận, chỉ hơi thất vọng thôi. | 我沒有生氣，只是有點失望而已。
Sau khi sống ở nước ngoài một năm, chị tự tin hơn rất nhiều. | 在國外住了一年之後，我變得有自信多了。`,
  reading: {
    vi: 'Lớp học mới của Hương', zh: 'Hương 的新班級',
    p: [`
Tháng trước, Hương bắt đầu học tiếng Nhật ở một lớp mới. | 上個月 Hương 開始在新班級學日文。
Trước buổi học đầu tiên, Hương rất hồi hộp vì không quen ai trong lớp. | 第一堂課之前，Hương 很緊張，因為班上誰都不認識。`, `
Khi giáo viên hỏi tên và tuổi, Hương trả lời rất nhỏ vì hơi ngại. | 老師問名字和年齡時，Hương 因為害羞，回答得很小聲。
Sau đó, một bạn ngồi bên cạnh bắt đầu nói chuyện với Hương. | 後來旁邊的同學開始跟 Hương 說話。
Hai người phát hiện ra rằng họ đều thích nghe nhạc Nhật. | 兩個人發現他們都喜歡聽日本音樂。`, `
Sau buổi học, hai người cùng đi ăn. | 下課後兩個人一起去吃飯。
Hương cảm thấy rất vui vì vừa có một người bạn mới. | Hương 很開心，因為剛交到一個新朋友。`, `
Bây giờ, Hương không còn ngại đến lớp nữa. | 現在 Hương 不再害怕去上課了。
Cô ấy rất háo hức mỗi khi sắp đến giờ học và cũng tự tin hơn khi nói tiếng Nhật. | 每次快上課時她都很期待，說日文也更有自信了。`],
    q: `
C: Tại sao trước buổi học đầu tiên Hương rất hồi hộp? | Vì không quen ai trong lớp | Vì đến lớp muộn ;; Vì quên làm bài tập
C: Tại sao Hương trả lời rất nhỏ? | Vì hơi ngại | Vì bị bệnh ;; Vì tức giận
C: Hương và người bạn mới đều thích gì? | Nghe nhạc Nhật | Xem phim Nhật ;; Đi du lịch
C: Bây giờ Hương cảm thấy thế nào khi sắp đến giờ học? | Háo hức | Thất vọng ;; Cô đơn`,
  },
  speak: `
Em thường cảm thấy hồi hộp trước những việc gì? | 做什麼事情之前，你通常會緊張？ | Em thường hồi hộp trước khi …
Em có ngại gặp người mới không? | 你會不好意思認識新朋友嗎？ | Em hơi ngại vì … ／ Em không ngại vì …
Gần đây có chuyện gì làm em bất ngờ không? | 最近有什麼事情讓你驚訝嗎？ | Có, gần đây …
Em đang mong chờ điều gì nhất? | 你現在最期待什麼？ | Em đang mong chờ …
Khi nào em cảm thấy tự tin nhất? | 你什麼時候最有自信？ | Em cảm thấy tự tin nhất khi …
Em có dễ xúc động khi xem phim không? | 你看電影時容易感動嗎？ | Em (không) dễ xúc động vì …
Em thích làm bài tập một mình hay cùng bạn bè hơn? Tại sao? | 你比較喜歡自己做作業還是跟朋友一起？為什麼？ | Em thích … hơn vì …`,
};
