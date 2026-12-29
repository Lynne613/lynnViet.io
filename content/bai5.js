export default {
  n: 5, date: '2026/12/17', vi: 'Trình tự hoạt động', zh: '動作的先後順序',
  goal: '說清楚做事的先後：之前、之後、同時、做完才做。',
  vocab: [
    { t: '日常生活', w: `
thức dậy | 起床 | sau khi thức dậy | 起床之後
đánh răng | 刷牙
rửa mặt | 洗臉
rửa tay | 洗手
thay quần áo | 換衣服
ăn trưa | 吃午餐
ăn tối | 吃晚餐
ra khỏi nhà / ra ngoài | 出門 | trước khi ra khỏi nhà | 出門之前
nấu cơm | 煮飯
rửa chén / rửa bát | 洗碗（rửa chén 是南部說法）
giặt quần áo | 洗衣服
gội đầu | 洗頭
dọn nhà | 打掃家裡` },
    { t: '學習與工作', w: `
bắt đầu | 開始
kết thúc | 結束
hoàn thành | 完成
làm bài tập | 做作業 | làm bài tập xong | 做完作業
ôn bài | 複習功課
học từ mới | 學生詞
ghi chép | 做筆記
kiểm tra | 檢查
họp | 開會
nghỉ hưu / về hưu | 退休` },
    { t: '先後順序', w: `
trước | 之前、先 | trước 8 giờ | 八點之前
sau | 之後
trước khi | 在……之前 | trước khi đi ngủ | 睡覺之前
sau khi | 在……之後 | sau khi tan làm | 下班之後
trong khi | 在……的同時 | trong khi làm việc | 工作的時候
xong | 完 | ăn cơm xong | 吃完飯
rồi / sau đó | 然後
rồi mới | ……之後才……
đầu tiên | 首先
tiếp theo | 接下來
cuối cùng | 最後
ngay lập tức | 立刻` },
    { t: '問單字的意思', w: `
nghĩa | 意思
từ này | 這個詞
Từ này có nghĩa là gì? | 這個詞是什麼意思？
Từ này có nghĩa là… | 這個詞的意思是……` },
  ],
  grammar: [
    { id: 'truockhi', t: 'trước khi…', zh: '在……之前', pat: 'Trước khi + A, S + B ／ S + B + trước khi + A',
      note: '後面接動作用 trước khi；後面接時間點只用 trước：trước 8 giờ、trước thứ Hai。',
      ex: `
Trước khi đi ngủ, tôi đánh răng. | 睡覺之前，我會刷牙。
Tôi ăn sáng trước khi đi làm. | 我上班之前吃早餐。
trước thứ Hai | 星期一之前`,
      q: `
F: {Trước khi} ăn cơm, tôi rửa tay. | 吃飯之前，我會洗手。 | sau khi, trong khi, rồi mới
F: {Trước khi} đi du lịch, tôi đặt vé máy bay. | 旅行之前，我會訂機票。 | sau khi, trong khi, rồi mới
O: trước khi / đi ngủ / tôi / đánh răng | 睡覺之前，我會刷牙。 | tôi đánh răng trước khi đi ngủ
O: trước khi / đến / gọi điện / cho tôi / nhé | 來之前，打電話給我喔。 | gọi điện cho tôi trước khi đến nhé
X: [Trước] tôi đi ngủ, tôi đánh răng. | Trước khi tôi đi ngủ, tôi đánh răng. | 後面是動作，要用 trước khi。
C: 「八點之前」怎麼說？ | trước 8 giờ | trước khi 8 giờ ;; 8 giờ trước khi | 時間點前面只用 trước。
T: 睡覺之前，我通常會看書。 | Trước khi đi ngủ, tôi thường đọc sách.
T: 我想在去越南之前學越南語。 | Tôi muốn học tiếng Việt trước khi đi Việt Nam. | Trước khi đi Việt Nam, tôi muốn học tiếng Việt.` },
    { id: 'saukhi', t: 'sau khi…', zh: '在……之後', pat: 'Sau khi + A, S + B ／ S + B + sau khi + A',
      note: '已經用了 sau khi，後面就不用再加 rồi。',
      ex: `
Sau khi tan làm, tôi về nhà. | 下班之後，我就回家。
Tôi thường đi dạo sau khi ăn tối. | 我吃完晚餐後常去散步。`,
      q: `
F: {Sau khi} thức dậy, tôi rửa mặt. | 起床之後，我會洗臉。 | trước khi, trong khi, rồi mới
O: tôi / thường / đi dạo / sau khi / ăn tối | 我吃完晚餐後常去散步。 | sau khi ăn tối tôi thường đi dạo
C: Trước khi đi làm, tôi ăn sáng. 換句話說？ | Sau khi ăn sáng, tôi đi làm. | Sau khi đi làm, tôi ăn sáng. ;; Trong khi ăn sáng, tôi đi làm.
C: Sau khi tắm, tôi đi ngủ. 換句話說？ | Trước khi đi ngủ, tôi tắm. | Trước khi tắm, tôi đi ngủ. ;; Trong khi tắm, tôi đi ngủ.
X: Sau khi tôi ăn cơm, [rồi] tôi đi dạo. | Sau khi ăn cơm, tôi đi dạo. | sau khi 和 rồi 選一個就好。
T: 起床之後，我會刷牙和洗臉。 | Sau khi thức dậy, tôi đánh răng và rửa mặt. | Sau khi thức dậy, tôi đánh răng rửa mặt.
T: 下班之後，我想回家休息。 | Sau khi tan làm, tôi muốn về nhà nghỉ ngơi.` },
    { id: 'trongkhi', t: 'trong khi…', zh: '在……的同時', pat: 'Trong khi + S₁ + V₁, S₂ + V₂',
      note: '兩個動作在同一段時間發生，主詞可以是不同的人。trong khi 只出現一次。',
      ex: `
Trong khi nấu cơm, tôi nghe nhạc. | 煮飯的同時，我會聽音樂。
Trong khi mẹ nấu cơm, tôi dọn nhà. | 媽媽煮飯的同時，我打掃家裡。`,
      q: `
F: {Trong khi} đợi bạn, tôi đọc sách. | 等朋友的同時，我看書。 | trước khi, sau khi, rồi mới
O: trong khi / nấu cơm / tôi / nghe nhạc | 煮飯的同時，我聽音樂。 | tôi nghe nhạc trong khi nấu cơm
X: Trong khi nấu cơm, tôi nghe nhạc [trong khi]. | Trong khi nấu cơm, tôi nghe nhạc. | trong khi 說一次就夠了。
T: 吃飯的同時，我會看電影。 | Trong khi ăn cơm, tôi xem phim.` },
    { id: 'xong', t: 'V + xong', zh: '做完……', pat: 'S + V + xong + O ／ S + V + O + xong',
      note: 'xong 一定要跟在動詞後面，可以在受詞前或受詞後。搭配：đã…xong 已經做完、chưa…xong 還沒做完、sắp…xong rồi 快做完了、…xong chưa? 做完了嗎。\nrồi 表示事情已經發生；xong 強調動作完成。',
      ex: `
Tôi làm xong bài tập rồi. | 我做完作業了。
Tôi chưa làm xong bài tập. | 我還沒做完作業。
Tôi sắp làm xong bài tập rồi. | 我快做完作業了。
Bạn làm xong bài tập chưa? | 你做完作業了嗎？
Tôi ăn cơm rồi. | 我吃過飯了。
Tôi ăn cơm xong rồi. | 我吃完飯了。`,
      q: `
F: Bạn làm {xong} bài tập chưa? | 你做完作業了嗎？ | rồi, sắp, đã
F: Tôi {sắp} ăn xong cơm rồi. | 我快吃完飯了。 | chưa, xong, mới
O: tôi / sắp / làm xong / bài tập / rồi | 我快做完作業了。
O: tôi / chưa / đọc xong / quyển sách này | 我還沒看完這本書。
O: bạn / ăn cơm / xong / chưa | 你吃完飯了嗎？
X: Tôi [xong làm] bài tập rồi. | Tôi làm xong bài tập rồi. | xong 要在動詞後面。
X: Tôi sắp [xong đọc] quyển sách này rồi. | Tôi sắp đọc xong quyển sách này rồi. | xong 要在動詞後面。
T: 我已經吃完飯了。 | Tôi ăn cơm xong rồi. | Tôi ăn xong cơm rồi. ;; Tôi đã ăn cơm xong rồi. ;; Tôi đã ăn xong cơm rồi.
T: 我還沒做完作業。 | Tôi chưa làm xong bài tập. | Tôi chưa làm bài tập xong.
T: 你看完電影了嗎？ | Bạn xem xong phim chưa? | Bạn xem phim xong chưa?` },
    { id: 'roimoi', t: 'A rồi B / A rồi mới B', zh: '先 A 然後 B／先 A 之後才 B', pat: 'S + V₁ + rồi + V₂ ／ S + V₁ (xong) + rồi mới + V₂',
      note: 'rồi 只說順序；rồi mới 強調「一定要先做完 A」。mới 在 rồi 後面，不能顛倒。',
      ex: `
Tôi ăn sáng rồi đi làm. | 我先吃早餐，然後去上班。
Tôi làm bài tập xong rồi mới xem phim. | 我做完作業之後才看電影。
Tôi tắm rồi mới đi ngủ. | 我洗完澡才睡覺。`,
      q: `
F: Tôi làm bài tập xong {rồi mới} xem phim. | 我做完作業才看電影。 | sắp, chưa, xong
O: tôi / làm việc xong / rồi mới / đi chơi | 我做完工作才出去玩。
X: Tôi làm bài tập [mới rồi] xem phim. | Tôi làm bài tập rồi mới xem phim. | 順序是 rồi mới。
C: Tôi học từ vựng trước khi học ngữ pháp. 換句話說？ | Tôi học từ vựng rồi mới học ngữ pháp. | Tôi học ngữ pháp rồi mới học từ vựng. ;; Trong khi học từ vựng, tôi học ngữ pháp.
T: 我先洗澡，然後睡覺。 | Tôi tắm rồi đi ngủ.
T: 我做完作業之後才出去玩。 | Tôi làm bài tập xong rồi mới đi chơi. | Tôi làm xong bài tập rồi mới đi chơi.` },
  ],
  listen: `
Trước khi đi ngủ, tôi thường đọc sách. | 睡覺之前，我通常看書。
Sau khi thức dậy, tôi đánh răng và rửa mặt. | 起床之後，我刷牙和洗臉。
Trong khi nấu cơm, tôi thường nghe nhạc. | 煮飯的時候，我常聽音樂。
Tôi sắp ăn cơm xong rồi. | 我快吃完飯了。
Tôi làm việc xong rồi mới đi chơi. | 我做完工作才出去玩。
Nếu tôi tan làm sớm thì tôi sẽ đi siêu thị. | 如果我提早下班，就會去超市。
Sau khi ăn tối, tôi chỉ muốn ở nhà nghỉ ngơi thôi. | 吃完晚餐後，我只想在家休息而已。
Vì ngày mai tôi phải dậy sớm nên hôm nay tôi muốn đi ngủ sớm. | 因為明天要早起，所以今天我想早點睡。`,
  reading: {
    vi: 'Một ngày của tôi', zh: '我的一天',
    p: [`
Tôi thường thức dậy lúc 7 giờ sáng. | 我通常早上七點起床。
Sau khi thức dậy, tôi đánh răng và rửa mặt. | 起床之後，我刷牙和洗臉。`, `
Trước khi đi làm, tôi thường ăn sáng và uống một ly cà phê. | 上班之前，我通常吃早餐，喝一杯咖啡。
Tôi ra khỏi nhà lúc 8 giờ. | 我八點出門。
Trong khi làm việc, tôi thường nghe nhạc vì tôi thích âm nhạc. | 工作的時候我常聽音樂，因為我喜歡音樂。`, `
Buổi trưa, tôi ăn cơm với đồng nghiệp. | 中午我跟同事吃飯。
Sau khi ăn trưa, tôi nghỉ ngơi một chút rồi làm việc tiếp. | 吃完午餐後，我休息一下，然後繼續工作。
Tôi thường tan làm lúc 6 giờ tối. | 我通常晚上六點下班。
Nếu hôm đó tôi không quá mệt thì tôi sẽ đi siêu thị trước khi về nhà. | 如果那天不太累，我回家前會去超市。`, `
Sau khi về nhà, tôi nấu cơm. | 回家之後，我煮飯。
Trong khi ăn cơm, tôi thường xem phim. | 吃飯的時候，我常看電影。
Buổi tối, tôi học tiếng Việt. | 晚上我學越南語。
Tôi học từ vựng rồi mới học ngữ pháp. | 我先學單字，之後才學文法。
Tôi làm bài tập xong rồi mới đi ngủ. | 我做完作業才睡覺。
Trước khi đi ngủ, tôi thường đọc sách khoảng 15 phút. | 睡覺之前，我通常看書大約十五分鐘。`],
    q: `
C: Tại sao người này thường nghe nhạc trong khi làm việc? | Vì thích âm nhạc | Vì rất mệt ;; Vì ở đó ồn ào
C: Nếu không quá mệt thì người này sẽ đi đâu trước khi về nhà? | Đi siêu thị | Đi dạo ;; Đi uống cà phê
C: Người này học từ vựng hay ngữ pháp trước? | Học từ vựng trước | Học ngữ pháp trước ;; Học cùng lúc
C: Người này thường đọc sách bao lâu? | Khoảng 15 phút | Khoảng 50 phút ;; Khoảng một tiếng`,
  },
  speak: `
Sau khi thức dậy, bạn thường làm gì? | 起床之後，你通常做什麼？ | Sau khi thức dậy, mình thường … rồi …
Trước khi đi ngủ, bạn thường làm gì? | 睡覺之前，你通常做什麼？ | Trước khi đi ngủ, mình thường …
Trong khi ăn cơm, bạn có xem phim không? | 吃飯的時候，你會看電影嗎？ | Có, … ／ Không, …
Hôm nay bạn làm việc xong chưa? | 你今天工作做完了嗎？ | Mình … xong rồi. ／ Mình chưa … xong.
Bạn thường học từ vựng hay ngữ pháp trước? | 你通常先學單字還是文法？ | Mình học … rồi mới học …`,
};
