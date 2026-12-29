export default {
  n: 4, date: '2026/12/10', vi: 'Điều kiện và kế hoạch', zh: '條件與計畫：Nếu… thì…',
  goal: '用 nếu…thì… 談計畫，用 nếu không 提醒後果。',
  vocab: [
    { t: '計畫與活動', w: `
kế hoạch | 計畫 | chưa có kế hoạch | 還沒有計畫
dự định | 打算 | dự định đi du lịch | 打算去旅行
chuẩn bị | 準備 | chuẩn bị đi làm | 準備去上班
quyết định | 決定 | quyết định mua | 決定購買
thay đổi | 改變 | thay đổi kế hoạch | 改變計畫
hẹn | 約、約定 | hẹn gặp bạn | 約朋友見面
gặp | 見面、遇見
đợi / chờ | 等待
gọi điện | 打電話 | gọi điện cho bạn | 打電話給朋友
nhắn tin | 傳訊息 | nhắn tin cho tôi | 傳訊息給我
đặt vé | 訂票
đặt phòng | 訂房
đặt bàn | 訂位
đi du lịch | 去旅行
đi mua sắm | 去購物
đi dạo | 去散步
đi siêu thị | 去超市` },
    { t: '時間', w: `
hôm nay | 今天
ngày mai | 明天
ngày kia | 後天
tối nay | 今天晚上
cuối tuần này | 這個週末
tuần sau | 下週
tháng sau | 下個月
lần sau | 下次
đúng giờ | 準時 | đến đúng giờ | 準時到達
kịp | 來得及
không kịp | 來不及 | không kịp ăn sáng | 來不及吃早餐` },
    { t: '條件與情況', w: `
có thể | 可以、可能
cần | 需要
đủ | 足夠 | có đủ tiền | 有足夠的錢
có thời gian | 有時間 | có đủ thời gian | 有足夠的時間
có cơ hội | 有機會 | có cơ hội đi Việt Nam | 有機會去越南
có vấn đề | 有問題
thời tiết | 天氣 | thời tiết đẹp | 天氣好
trời đẹp | 天氣好
tiện | 方便
bất tiện | 不方便
hết chỗ | 沒有位子` },
    { t: '課堂用語', w: `
Em hiểu hết. | 我都明白。
thí nghiệm | 實驗
thử nghiệm | 試驗、測試` },
  ],
  grammar: [
    { id: 'neuthi', t: 'Nếu… thì…', zh: '如果……就……', pat: 'Nếu + 條件, thì + 結果',
      note: 'nếu 後面接條件，thì 後面接結果。條件清楚時 thì 可以省略；主詞相同時可以省略一個；sẽ 也不是每次都要加。',
      ex: `
Nếu trời mưa thì tôi sẽ ở nhà. | 如果下雨，我就會待在家裡。
Nếu bạn rảnh thì chúng ta đi uống cà phê nhé! | 如果你有空，我們就一起去喝咖啡吧！
Nếu trời mưa, tôi sẽ ở nhà. | 如果下雨，我會待在家裡。（省略 thì）
Nếu có tiền thì tôi sẽ mua. | 如果有錢，我就會買。（省略主詞）
Nếu đói thì ăn đi! | 如果餓了就吃吧！（不加 sẽ）`,
      q: `
C: Nếu bạn đói … | thì chúng ta đi ăn cơm nhé! | thì uống nước đi. ;; thì hỏi giáo viên nhé! ;; thì nhắn tin cho tôi nhé!
C: Nếu bạn không hiểu … | thì hỏi giáo viên nhé! | thì tôi sẽ mua cái điện thoại này. ;; thì uống nước đi. ;; thì tôi sẽ ở nhà.
C: Nếu tôi có đủ tiền … | thì tôi sẽ mua cái điện thoại này. | thì bạn nên nghỉ ngơi. ;; thì hỏi giáo viên nhé! ;; thì uống nước đi.
C: Nếu bạn không rảnh … | thì chúng ta gặp nhau lần sau. | thì uống nước đi. ;; thì tôi sẽ mua cái điện thoại này. ;; thì ăn cơm đi.
F: {Nếu} tôi có đủ tiền {thì} tôi sẽ mua cái áo này. | 如果我有足夠的錢，我就會買這件衣服。 | vì, nên
F: {Nếu} bạn không hiểu {thì} hỏi tôi nhé! | 如果你不懂，就問我吧！ | nên, khi
O: nếu / tôi / rảnh / thì / tôi / sẽ / đi chơi | 如果我有空，我就會出去玩。
O: nếu / bạn / đến muộn / thì / nhắn tin / cho tôi / nhé | 如果你會遲到，就傳訊息給我喔。
O: nếu / bạn / chưa / ăn cơm / thì / chúng ta / đi ăn / nhé | 如果你還沒吃飯，我們就去吃飯吧。
X: Nếu trời mưa [nên] tôi sẽ ở nhà. | Nếu trời mưa thì tôi sẽ ở nhà. | nếu 搭配 thì，vì 才搭配 nên。
X: Vì tôi mệt [thì] tôi đi ngủ sớm. | Vì tôi mệt nên tôi đi ngủ sớm. | vì 搭配 nên。
X: Nếu ngày mai tôi rảnh [vì] tôi sẽ đi chơi. | Nếu ngày mai tôi rảnh thì tôi sẽ đi chơi. | 結果前面用 thì。
X: Nếu bạn rảnh thì [nên] chúng ta đi uống cà phê nhé! | Nếu bạn rảnh thì chúng ta đi uống cà phê nhé! | 已經有 thì，不再需要 nên。
T: 如果明天有空，我就會去購物。 | Nếu ngày mai rảnh thì tôi sẽ đi mua sắm. | Nếu ngày mai tôi rảnh thì tôi sẽ đi mua sắm.
T: 如果你不懂，就問老師吧！ | Nếu bạn không hiểu thì hỏi giáo viên nhé! | Nếu bạn không hiểu thì hỏi cô giáo nhé! ;; Nếu bạn không hiểu thì hỏi cô giáo đi!
T: 如果天氣好，我就會去散步。 | Nếu thời tiết đẹp thì tôi sẽ đi dạo. | Nếu trời đẹp thì tôi sẽ đi dạo.
T: 如果我有機會，我想去越南旅行。 | Nếu tôi có cơ hội thì tôi muốn đi du lịch Việt Nam. | Nếu có cơ hội thì tôi muốn đi du lịch Việt Nam. ;; Nếu có cơ hội, tôi muốn đi du lịch Việt Nam.` },
    { id: 'neukhong', t: 'Nếu không…', zh: '如果不……／否則', pat: 'A. Nếu + S + không + V, thì … ／ B. 句子. Nếu không, + 後果',
      note: '用法 A 是否定的條件「如果不……」。用法 B 代替前面整句話，意思是「否則、不然」。',
      ex: `
Nếu trời không mưa thì tôi sẽ đi chơi. | 如果不下雨，我就會出去玩。
Bạn nên đi ngủ sớm. Nếu không, ngày mai bạn sẽ rất mệt. | 你應該早點睡，否則明天會很累。
Bạn phải đi ngay. Nếu không, bạn sẽ đến muộn. | 你必須馬上出發，不然會遲到。
Chúng ta phải đặt bàn trước. Nếu không, có thể sẽ hết chỗ. | 我們必須先訂位，不然可能會沒有位子。`,
      q: `
C: Bạn nên ăn sáng. Nếu không, … | bạn sẽ đói. | bạn sẽ no. ;; bạn sẽ vui. ;; bạn sẽ đến đúng giờ. | 這裡的 nếu không 是「不然」，後面接不好的結果。
C: 「Bạn phải đi ngay. Nếu không, bạn sẽ đến muộn.」裡的 nếu không 是？ | 否則、不然 | 如果沒有空 ;; 如果不去
O: nếu / bạn / không / rảnh / thì / chúng ta / gặp nhau / lần sau | 如果你沒空，我們就下次見。
T: 你應該早點睡，不然明天會很累。 | Bạn nên đi ngủ sớm, nếu không ngày mai bạn sẽ rất mệt. | Bạn nên ngủ sớm nếu không ngày mai bạn sẽ rất mệt. ;; Bạn nên ngủ sớm, nếu không ngày mai sẽ rất mệt.
T: 如果你沒空，我們就下次見。 | Nếu bạn không rảnh thì chúng ta gặp lần sau. | Nếu bạn không rảnh thì chúng ta gặp nhau lần sau. ;; Nếu bạn bận thì chúng ta gặp lần sau nhé.` },
    { id: 'khi', t: 'khi / vì / nếu', zh: '「的時候」「因為」「如果」怎麼選', pat: 'khi 一定會發生的時間點 ／ vì 已知原因 ／ nếu 不確定的條件',
      note: '同一個句子換掉連接詞，意思就不同：Vì ngày mai tôi rảnh nên…（確定有空）、Nếu ngày mai tôi rảnh thì…（還不確定）。',
      ex: `
Khi rảnh, tôi thường nghe nhạc. | 有空的時候，我常聽音樂。
Khi bạn đến công ty, nhớ gọi cho tôi nhé! | 你到公司的時候，記得打給我喔！`,
      q: `
F: {Khi} rảnh, tôi thường nghe nhạc. | 有空的時候，我常聽音樂。 | vì, nên, thì
F: {Khi} bạn đến công ty, nhớ gọi cho tôi nhé! | 你到公司的時候，記得打給我喔！ | vì, nên, thì
F: Tôi không đi chơi {vì} hôm nay tôi bận. | 我不出去玩，因為今天很忙。 | nếu, thì, nên
F: Trời đang mưa {nên} tôi không muốn ra ngoài. | 正在下雨，所以我不想出門。 | nếu, khi, vì` },
    { id: 'on4', t: 'hơn · bằng · hay · sắp', zh: '複習：比較、選擇、快要', pat: 'A + Adj + hơn + B ／ A không + Adj + bằng + B ／ A hay B?',
      note: 'hơn 是「比較……」，không…bằng 是「沒有……那麼……」。',
      ex: `
Cái áo này đẹp hơn cái áo kia. | 這件衣服比那件漂亮。
Phòng tôi không rộng bằng phòng bạn. | 我的房間沒有你的房間大。
Bạn muốn uống cà phê hay trà sữa? | 你想喝咖啡還是奶茶？`,
      q: `
F: Phòng tôi không rộng {bằng} phòng bạn. | 我的房間沒有你的大。 | đều, thì, nên
F: Tôi {thường} uống cà phê vào buổi sáng. | 我通常早上喝咖啡。 | bằng, hơn, chưa
T: 這件衣服沒有那件衣服漂亮。 | Cái áo này không đẹp bằng cái áo kia.
T: 你想喝咖啡還是奶茶？ | Bạn muốn uống cà phê hay trà sữa?
T: 我快要去越南旅行了。 | Tôi sắp đi du lịch Việt Nam rồi.
T: 我還沒吃午餐。 | Tôi chưa ăn trưa.` },
  ],
  listen: `
Nếu bạn mệt thì bạn nên nghỉ ngơi. | 如果你累了，就應該休息。
Nếu bạn đến muộn thì nhắn tin cho tôi nhé! | 如果你會遲到，就傳訊息給我喔！
Nếu tôi có tiền thì tôi sẽ mua cái áo này. | 如果我有錢，我就會買這件衣服。
Nếu ngày mai rảnh thì tôi sẽ đi chơi. | 如果明天有空，我就會出去玩。
Bạn nên ăn sáng. Nếu không, bạn sẽ đói. | 你應該吃早餐，不然會餓。
Tôi đang làm việc, bạn gọi lại sau nhé. | 我正在工作，你晚點再打來。
Khi rảnh, tôi thường nghe nhạc. | 有空的時候，我常聽音樂。`,
  reading: {
    vi: 'Kế hoạch cuối tuần', zh: '週末計畫',
    p: [`
Cuối tuần này tôi không phải đi làm. | 這個週末我不用上班。
Tôi muốn đi chơi với bạn, nhưng chúng tôi chưa có kế hoạch. | 我想跟朋友出去玩，但我們還沒有計畫。`, `
Nếu thứ Bảy trời đẹp thì chúng tôi sẽ đi dạo và uống cà phê. | 如果星期六天氣好，我們就會去散步、喝咖啡。
Nếu trời mưa thì chúng tôi sẽ ở nhà xem phim. | 如果下雨，我們就會在家看電影。`, `
Chủ nhật tôi muốn đi siêu thị. | 星期天我想去超市。
Nếu có đủ thời gian thì tôi sẽ đi mua quần áo. | 如果時間夠，我會去買衣服。
Tôi muốn mua một chiếc áo mới, nhưng nếu đắt quá thì tôi sẽ không mua. | 我想買一件新衣服，但如果太貴就不買。`, `
Buổi tối tôi sẽ học tiếng Việt. | 晚上我會學越南語。
Vì tuần sau tôi rất bận nên tôi muốn học nhiều hơn vào cuối tuần này. | 因為下週很忙，所以我想在這個週末多學一點。`],
    q: `
C: Người này đã có kế hoạch chưa? | Chưa có kế hoạch | Có kế hoạch rồi ;; Không muốn đi chơi
C: Nếu trời mưa thì họ sẽ làm gì? | Ở nhà xem phim | Đi dạo và uống cà phê ;; Đi siêu thị
C: Nếu chiếc áo đắt quá thì người này có mua không? | Không mua | Vẫn mua ;; Mua hai chiếc
C: Tại sao người này muốn học nhiều hơn vào cuối tuần? | Vì tuần sau rất bận | Vì cuối tuần trời mưa ;; Vì sắp đi Việt Nam`,
  },
  speak: `
Nếu ngày mai bạn rảnh thì bạn sẽ làm gì? | 如果你明天有空，你會做什麼？ | Nếu ngày mai rảnh thì mình sẽ …
Nếu trời mưa thì bạn thường làm gì? | 如果下雨，你通常會做什麼？ | Nếu trời mưa thì mình thường …
Nếu bạn có nhiều tiền thì bạn muốn mua gì? | 如果你有很多錢，你想買什麼？ | Nếu có nhiều tiền thì mình muốn …
Nếu bạn có một tuần nghỉ thì bạn muốn đi đâu? | 如果你有一週的假期，你想去哪裡？ | Mình muốn đi … vì …
Nếu bạn không phải đi làm thì bạn sẽ dậy lúc mấy giờ? | 如果你不用上班，你會幾點起床？ | Mình sẽ dậy lúc …
Bạn thích đi chơi hay ở nhà hơn? Tại sao? | 你比較喜歡出去玩還是待在家？為什麼？ | Mình thích … hơn vì …`,
};
