export default {
  n: 6, date: '2026/12/20', vi: 'Hoạt động hằng ngày', zh: '高頻日常動詞與會話',
  goal: '用 25 個日常動詞聊早晨、宿舍生活和學習習慣。',
  vocab: [
    { t: '日常動詞（一）', w: `
ngủ dậy | 睡醒、起床 | ngủ dậy lúc 7 giờ | 七點起床
ngủ nướng | 賴床、睡懶覺 | ngủ nướng vào cuối tuần | 週末睡懶覺
ngủ quên | 睡過頭、不小心睡著 | ngủ quên trên xe buýt | 在公車上睡著
thay | 換 | thay quần áo | 換衣服
ghé qua | 順道去 | ghé qua siêu thị | 順道去超市
trở về | 返回 | trở về ký túc xá | 回宿舍
nằm | 躺 | nằm trên giường | 躺在床上
ngồi | 坐 | ngồi trên ghế | 坐在椅子上
dọn dẹp | 打掃、整理 | dọn dẹp phòng | 打掃房間
sắp xếp | 整理、安排 | sắp xếp đồ đạc | 整理東西
tranh thủ | 把握時間 | tranh thủ học bài | 把握時間讀書
tiếp tục | 繼續 | tiếp tục học | 繼續學` },
    { t: '日常動詞（二）', w: `
quên | 忘記 | quên làm bài tập | 忘記做作業
nhớ | 記得 | nhớ mang điện thoại | 記得帶手機
mang | 帶 | mang theo ô / dù | 帶雨傘
lấy | 拿 | lấy đồ trong túi | 拿袋子裡的東西
để | 放 | để điện thoại trên bàn | 把手機放在桌上
tìm | 找 | tìm chìa khóa | 找鑰匙
vội | 匆忙、趕時間 | vội đi học | 趕著去上課` },
    { t: '名詞', w: `
ký túc xá | 宿舍
chìa khóa | 鑰匙
tin nhắn | 訊息（名詞）
bí mật | 秘密
phòng làm việc | 辦公室
bài kiểm tra | 小考、隨堂測驗
bài thi / kỳ thi | 考試（期中期末、檢定）
món quà | 一份禮物
món ăn | 一道菜
món đồ | 一件東西
người khác | 別人` },
    { t: '口語表達', w: `
Thiệt hả? / Thật hả? | 真的嗎？（thiệt 是南部說法）
Vậy hả? / Thế hả? | 這樣啊？是嗎？
với lại | 而且、再加上
đôi khi / có khi | 有時候
vừa mới | 剛剛
năm sau / năm tới | 明年
ký | 公斤（口語）
tốt nghiệp | 畢業
đặc biệt | 特別
Chán quá! | 好無聊！` },
  ],
  grammar: [
    { id: 'ngu', t: 'ngủ nướng / ngủ quên / thức khuya', zh: '三個容易搞混的「睡」', pat: 'ngủ nướng 故意賴床 ／ ngủ quên 不小心睡過頭 ／ thức khuya 很晚才睡',
      note: '差別在「是不是故意的」。ngủ nướng 是想多睡一下，ngủ quên 是不小心。',
      ex: `
Chủ nhật em thích ngủ nướng. | 星期天我喜歡睡懶覺。
Em ngủ quên nên đi học muộn. | 我睡過頭，所以上課遲到。
Hôm qua em thức khuya học bài. | 昨天我熬夜讀書。`,
      q: `
F: Hôm qua em {thức khuya} học bài đến 12 giờ đêm. | 昨天我熬夜讀書到十二點。 | ngủ quên, ngủ nướng, nằm
F: Sáng nay em {ngủ quên} nên đi học muộn. | 今天早上我睡過頭，所以上課遲到。 | thức khuya, tiếp tục, ghé qua
C: 週末不用早起，故意多睡一會兒，是哪一個？ | ngủ nướng | ngủ quên ;; thức khuya ;; đi ngủ
T: 我今天睡過頭了。 | Hôm nay em ngủ quên. | Hôm nay em ngủ quên rồi.` },
    { id: 'quennho', t: 'quên / nhớ + V', zh: '忘記做、記得做', pat: 'quên + V ／ nhớ + V (+ nhé)',
      note: '後面直接接動詞。提醒別人時用 nhớ … nhé!',
      ex: `
Em quên mang điện thoại. | 我忘記帶手機。
Em nhớ làm bài tập nhé! | 你要記得做作業喔！
Nếu ngày mai trời mưa thì nhớ mang theo ô nhé! | 如果明天下雨，記得帶傘喔！`,
      q: `
F: Hôm nay em {quên} mang theo ô. | 今天我忘記帶傘。 | nằm, vội, thay
F: Ngày mai có bài kiểm tra, em {nhớ} mang bút nhé! | 明天有小考，記得帶筆喔！ | quên, để, tìm
O: em / quên / mang / điện thoại / rồi | 我忘記帶手機了。
T: 出門之前，你記得把窗戶關上。 | Trước khi ra ngoài, bạn nhớ đóng cửa sổ nhé. | Trước khi ra khỏi nhà, bạn nhớ đóng cửa sổ nhé.` },
    { id: 'tranhthu', t: 'tranh thủ / ghé qua', zh: '把握時間做、順道去', pat: 'tranh thủ + V ／ ghé qua + 地點',
      note: 'tranh thủ 常搭配 khi rảnh（有空時）或 trong khi（趁……的時候）。ghé qua 後面接地點，再接要做的事。',
      ex: `
Khi rảnh, em tranh thủ học từ mới. | 有空時，我把握時間學單字。
Trước khi về nhà, chị muốn ghé qua siêu thị. | 回家之前，我想順道去超市。`,
      q: `
F: Khi có thời gian rảnh, em {tranh thủ} học từ mới. | 有空的時候，我會把握時間學單字。 | ngủ quên, ghé qua, để
F: Trước khi về ký túc xá, em muốn {ghé qua} siêu thị. | 回宿舍之前，我想順道去超市。 | tiếp tục, tranh thủ, nằm
F: Trong khi mọi người đang ăn, em {tranh thủ} gọi điện cho mẹ. | 趁大家在吃飯的時候，我打電話給媽媽。 | để, lấy, thay
O: khi rảnh / em / tranh thủ / học / tiếng Việt | 有空的時候，我把握時間學越南語。 | em tranh thủ học tiếng Việt khi rảnh
T: 我想順道去超市。 | Em muốn ghé qua siêu thị.` },
    { id: 'layde', t: 'lấy / để / mang / tìm', zh: '拿、放、帶、找', pat: 'lấy (giúp) + 物 ／ để + 物 + 地點 ／ mang theo + 物 ／ tìm + 物',
      note: '請人幫忙拿：lấy giúp。「找到」是 tìm thấy，「還沒找到」是 chưa tìm thấy。',
      ex: `
Em có thể lấy giúp chị chai nước trong tủ lạnh không? | 你可以幫我拿冰箱裡的水嗎？
Ai đã để quyển sách này trên ghế vậy? | 誰把這本書放在椅子上的？
Chị đang tìm chìa khóa nhưng không biết để ở đâu. | 我在找鑰匙，但不知道放在哪裡。`,
      q: `
F: Em có thể {lấy} giúp chị chai nước trong tủ lạnh không? | 你可以幫我拿冰箱裡的水嗎？ | để, tìm, nằm
F: Ai đã {để} quyển sách này trên ghế vậy? | 誰把這本書放在椅子上的？ | mang, nhớ, tìm
F: Nếu đi biển thì em nhớ {mang} theo quần áo để thay nhé. | 如果去海邊，記得帶衣服來換喔。 | để, tìm, lấy
F: Chiếc áo này hơi bẩn, em muốn {thay} một chiếc áo khác. | 這件衣服有點髒，我想換另一件。 | để, nhớ, ghé qua
T: 你可以幫我拿一下桌上的那本書嗎？ | Bạn có thể lấy giúp mình quyển sách trên bàn được không? | Bạn có thể lấy giúp mình quyển sách trên bàn không?
T: 我不知道妹妹把我的衣服放在哪裡。 | Em không biết em gái để quần áo của em ở đâu. | Em không biết em gái em để quần áo của em ở đâu.` },
    { id: 'mon', t: 'món / cái', zh: '量詞：món 和 cái', pat: 'cái + 具體物件 ／ món + 菜、禮物、物品項目',
      note: 'cái 用在形狀明確的單一物件：cái bàn、cái túi。món 用在「一項」的東西，不管形狀：món quà 禮物、món ăn 菜、món đồ 東西、món tiền 一筆錢、món nợ 一筆債。',
      ex: `
Chị đang chuẩn bị một món quà cho sinh nhật của bạn. | 我正在準備朋友的生日禮物。
Món này ngon hơn món kia. | 這道菜比那道好吃。`,
      q: `
C: 「一份禮物」是？ | một món quà | một cái quà ;; một con quà ;; một quyển quà
C: 「一個袋子」是？ | một cái túi | một món túi ;; một con túi ;; một quyển túi
C: tin nhắn 和 nhắn tin 差在哪裡？ | tin nhắn 是名詞，nhắn tin 是動詞 | 兩個都是動詞 ;; tin nhắn 是動詞，nhắn tin 是名詞` },
  ],
  listen: `
Hôm qua chị thức khuya nên sáng nay chị ngủ quên. | 昨天我熬夜，所以今天早上睡過頭。
Chị đang chuẩn bị ra ngoài. | 我正準備出門。
Trước khi về nhà, chị muốn ghé qua siêu thị. | 回家之前，我想順道去超市。
Khi rảnh, chị thường tranh thủ học tiếng Trung. | 有空時，我常把握時間學中文。
Chị chưa hoàn thành công việc. | 我還沒完成工作。
Chị quên mang theo điện thoại. | 我忘記帶手機。
Sau khi ăn cơm, chị sẽ tiếp tục làm việc. | 吃完飯後，我會繼續工作。
Hôm nay chị chỉ muốn nằm trên giường nghỉ ngơi thôi. | 今天我只想躺在床上休息而已。
Chị đang tìm chìa khóa nhưng không biết để ở đâu. | 我在找鑰匙，但不知道放在哪裡。`,
  reading: {
    vi: 'Một ngày vội vàng', zh: '匆忙的一天',
    p: [`
Hôm qua chị thức khuya làm việc nên sáng nay chị ngủ quên. | 昨天我熬夜工作，所以今天早上睡過頭。
Chị thức dậy lúc 8 giờ và rất vội. | 我八點起床，非常匆忙。
Chị thay quần áo rồi ra ngoài, nhưng chị quên mang theo điện thoại. | 我換了衣服就出門，但忘記帶手機。`, `
Sau khi làm việc xong, chị ghé qua siêu thị mua một ít đồ ăn. | 工作結束後，我順道去超市買一點吃的。
Khi về nhà, chị dọn dẹp phòng rồi nấu cơm. | 回家後，我打掃房間，然後煮飯。
Buổi tối, chị tranh thủ học tiếng Trung một chút trước khi đi ngủ. | 晚上睡覺前，我把握時間學一點中文。`],
    q: `
C: Tại sao sáng nay chị ngủ quên? | Vì hôm qua thức khuya làm việc | Vì hôm nay không đi làm ;; Vì bị bệnh
C: Chị quên mang theo cái gì? | Điện thoại | Chìa khóa ;; Ô
C: Sau khi làm việc xong, chị đi đâu? | Siêu thị | Nhà bạn ;; Quán cà phê
C: Trước khi đi ngủ, chị tranh thủ làm gì? | Học tiếng Trung | Dọn dẹp phòng ;; Nấu cơm`,
  },
  speak: `
Cuối tuần em có thích ngủ nướng không? | 你週末喜歡睡懶覺嗎？ | Dạ có, … ／ Dạ không, …
Sau khi thức dậy, em thường làm gì đầu tiên? | 起床之後，你通常先做什麼？ | Đầu tiên em …
Em cần bao lâu để chuẩn bị đi học? | 你需要多久準備去上課？ | Em cần khoảng …
Nếu ngủ quên thì em sẽ làm gì? | 如果睡過頭，你會怎麼做？ | Nếu ngủ quên thì em sẽ …
Em hay dọn dẹp phòng vào lúc nào? | 你通常什麼時候整理房間？ | Em hay dọn dẹp phòng vào …
Em thường học từ mới như thế nào? | 你通常怎麼學新單字？ | Em thường …
Em thấy phát âm hay từ vựng khó hơn? | 你覺得發音還是單字比較難？ | Em thấy … khó hơn vì …
Khi không nhớ một từ tiếng Việt, em thường làm gì? | 想不起一個越南語單字時，你通常怎麼做？ | Em thường …`,
};
