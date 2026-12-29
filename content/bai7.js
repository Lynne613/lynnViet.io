export default {
  n: 7, date: '2026/12/23', vi: 'Tính từ thường dùng', zh: '日常形容詞與比較',
  goal: '描述房間、椅子、包包，會比較，也會說「不但……而且……」。',
  vocab: [
    { t: '日常形容詞', w: `
rộng | 寬敞、寬 | đường rộng | 寬的路
chật | 狹窄、擁擠、（衣服）緊 | chỗ ngồi chật | 擁擠的座位
thoải mái / dễ chịu | 舒服、自在 | ngồi thoải mái | 坐得舒服
khó chịu | 不舒服、不愉快 | cảm thấy khó chịu | 覺得不舒服
gọn gàng | 整齊 | bàn làm việc gọn gàng | 整齊的辦公桌
bừa bộn | 凌亂 | bàn học bừa bộn | 凌亂的書桌
tiện lợi | 方便、便利 | rất tiện lợi | 很方便
bất tiện | 不方便 | đi lại bất tiện | 交通不方便
ồn ào / ồn | 吵鬧 | đường phố ồn ào | 吵鬧的街道
yên tĩnh / im lặng | 安靜 | nơi yên tĩnh | 安靜的地方
nặng | 重 | túi xách nặng | 很重的包包
nhẹ | 輕 | máy tính nhẹ | 很輕的電腦
chắc chắn | 牢固、穩固 | chiếc bàn chắc chắn | 牢固的桌子
mềm | 柔軟 | ghế mềm | 柔軟的椅子
cứng | 硬 | giường cứng | 硬的床` },
    { t: '課堂補充', w: `
Giáng sinh vui vẻ! | 聖誕快樂！
mạng | 網路；命
mạng sống | 生命
trẻ em | 兒童、小孩
mọi thứ | 一切、所有東西
lý do | 理由、原因
động từ | 動詞
danh từ | 名詞
tính từ | 形容詞
lập trình viên | 程式設計師
Hẹn gặp lại ngày mai. | 明天見。
sân bay | 機場
hộ chiếu | 護照
triển lãm | 展覽
nửa tiếng | 半小時
thư viện | 圖書館
tầng | 樓層
ban công | 陽台` },
  ],
  grammar: [
    { id: 'hoi', t: 'hơi / khá / rất / quá + Adj', zh: '程度：有點、相當、很、太', pat: 'S + hơi / khá / rất + Adj ／ S + Adj + quá!',
      note: '形容詞直接當謂語，前面不要加 là。hơi 多半帶一點負面的感覺。不要同時用 quá 和 lắm。',
      ex: `
Cái túi này rất đẹp nhưng hơi nặng. | 這個包包很漂亮，但是有一點重。
Đi lại khá bất tiện. | 交通相當不方便。
Ở đây ồn quá! | 這裡太吵了！`,
      q: `
C: Chiếc vali này có rất nhiều đồ. → Chiếc vali này rất … | nặng | nhẹ ;; mềm ;; yên tĩnh
C: Có sáu người ngồi trong một chiếc xe nhỏ. → Chiếc xe hơi … | chật | rộng ;; nhẹ ;; gọn gàng
C: Trên bàn có rất nhiều sách, giấy và quần áo. → Cái bàn rất … | bừa bộn | gọn gàng ;; thoải mái ;; cứng
C: Trong thư viện không có ai nói chuyện. → Thư viện rất … | yên tĩnh | ồn ào ;; bất tiện ;; chật
C: Nhà em ở gần trường, gần chợ và gần trạm xe buýt. → Sống ở đây rất … | tiện lợi | bất tiện ;; khó chịu ;; bừa bộn
X: Chiếc bàn này [là] rất chắc chắn. | Chiếc bàn này rất chắc chắn. | 形容詞當謂語時不需要 là。
X: Em không thích ngồi ở nơi quá ồn ào [lắm]. | Em không thích ngồi ở nơi quá ồn ào. | 已經有 quá，不再加 lắm。
T: 這個包包很漂亮，但是有一點重。 | Cái túi này rất đẹp nhưng hơi nặng. | Chiếc túi này rất đẹp nhưng hơi nặng.` },
    { id: 'hon', t: 'hơn / không… bằng', zh: '比較、沒有那麼', pat: 'A + Adj + hơn + B ／ A không + Adj + bằng + B',
      note: 'hơn 放在形容詞後面。用了 không…bằng 就不能再加 hơn。名詞後面加「Adj + hơn」表示「比較……的」：một nơi yên tĩnh hơn。',
      ex: `
Phòng làm việc của mẹ rộng hơn phòng làm việc của ba. | 媽媽的辦公室比爸爸的寬敞。
Cái ghế này không thoải mái bằng cái ghế kia. | 這張椅子沒有那張舒服。
Em muốn tìm một nơi yên tĩnh hơn. | 我想找一個比較安靜的地方。`,
      q: `
X: Em thấy cái ghế này [hơn mềm] cái ghế kia. | Em thấy cái ghế này mềm hơn cái ghế kia. | hơn 要在形容詞後面。
X: Chiếc máy tính này không nhẹ [hơn] bằng chiếc máy tính kia. | Chiếc máy tính này không nhẹ bằng chiếc máy tính kia. | 用 không…bằng 就不加 hơn。
F: Chị gái em nói tiếng Anh tốt {hơn} em. | 我姐姐英文說得比我好。 | bằng, đều, với
F: Chiếc xe này không đẹp {bằng} chiếc xe của anh trai em. | 這輛車沒有我哥哥的車漂亮。 | hơn, nhất, đều
O: cái bàn này / rất nặng / nhưng / chắc chắn / hơn / cái bàn kia | 這張桌子很重，但是比那張牢固。
T: 我想找一個比較安靜的地方看書。 | Em muốn tìm một nơi yên tĩnh hơn để đọc sách. | Em muốn tìm một chỗ yên tĩnh hơn để đọc sách.
T: 這張椅子沒有那張椅子舒服。 | Cái ghế này không thoải mái bằng cái ghế kia. | Chiếc ghế này không thoải mái bằng chiếc ghế kia.` },
    { id: 'ca', t: 'cả A lẫn B / đều', zh: 'A 和 B 都', pat: 'cả A và B = cả A lẫn B ／ S (hai…) + đều + Adj',
      note: '用 đều 就不要再用 cũng，也不用在句尾加 cả hai。',
      ex: `
Em có thể nghe tiếng xe cả ngày lẫn đêm. | 不管白天晚上，我都聽得到車聲。
Cả hai phòng đều rộng rãi, nhưng phòng này yên tĩnh hơn. | 兩個房間都很寬敞，但是這間比較安靜。`,
      q: `
X: Hai chiếc giường này [cũng] đều mềm. | Hai chiếc giường này đều mềm. | cũng 和 đều 選一個，這裡用 đều。
F: Em có thể nghe tiếng xe cả ngày {lẫn} đêm. | 不管白天晚上都聽得到車聲。 | đều, hơn, với
T: 這兩個房間都很寬敞，但是這個房間比較安靜。 | Hai phòng này đều rộng nhưng phòng này yên tĩnh hơn. | Cả hai phòng đều rộng rãi nhưng phòng này yên tĩnh hơn. ;; Hai căn phòng này đều rất rộng nhưng phòng này yên tĩnh hơn.` },
    { id: 'khongnhung', t: 'không những… mà còn…', zh: '不但……而且……', pat: 'S + không những + A + mà còn + B',
      note: 'A 和 B 都要是同方向的描述（都是優點或都是缺點）。',
      ex: `
Nơi này không những yên tĩnh mà còn rất gần trường. | 這裡不但安靜，而且離學校很近。`,
      q: `
O: nơi này / không những / yên tĩnh / mà còn / rất gần trường | 這裡不但安靜，而且離學校很近。
F: Chiếc túi này {không những} đẹp {mà còn} rất nhẹ. | 這個包包不但漂亮，而且很輕。 | nếu, trước khi
C: 哪一句前後方向一致？ | Quán này không những rộng mà còn rất thoải mái. | Quán này không những rộng mà còn rất ồn. ;; Quán này không những đẹp mà còn rất bất tiện.` },
    { id: 'doi', t: 'đổi / thay', zh: '「換」的兩種說法', pat: 'đổi + A + lấy + B ／ thay + 新的或舊的東西',
      note: 'đổi 是「交換、改成另一個」，例如 đổi chỗ 換位子。thay 是「把舊的換掉」，例如 thay quần áo 換衣服。',
      ex: `
Chị muốn đổi chỗ vì ở đây hơi ồn ào. | 我想換位子，因為這裡有點吵。
Em muốn đổi cái ghế cứng này lấy một cái ghế mềm hơn. | 我想把這張硬的椅子換成軟一點的。
Sau khi thay chiếc ghế mới, chị cảm thấy thoải mái hơn. | 換了新椅子之後，我覺得比較舒服。`,
      q: `
C: 「換位子」怎麼說？ | đổi chỗ | thay chỗ ngồi mới ;; để chỗ ;; lấy chỗ
C: 「換衣服（穿上另一套）」怎麼說？ | thay quần áo | đổi chỗ ;; mang quần áo ;; tìm quần áo` },
    { id: 'on7', t: 'trước khi · rồi mới · vừa mới · chưa', zh: '複習：18 題文法填空精選', pat: '前六課的小詞混在一起',
      note: '這一組把前面學過的連接詞和時間詞混合出題，最接近實際說話時的選擇。',
      ex: `
Em vừa mới về từ thư viện, hôm nay ở đó hơi ồn ào. | 我剛從圖書館回來，那裡今天有點吵。
Em muốn hỏi ý kiến ba mẹ rồi mới quyết định. | 我想先問爸媽的意見再決定。`,
      q: `
F: Em muốn hỏi ý kiến ba mẹ {rồi mới} quyết định. | 我想先問爸媽的意見再決定。 | trong khi, bằng, đều
F: {Trước khi} đi máy bay, chúng ta cần chuẩn bị hộ chiếu. | 搭飛機之前，我們要準備護照。 | sau khi, rồi mới, bằng
F: {Sau khi} nhận được tiền, em sẽ mua vé tàu. | 收到錢之後，我會買車票。 | trước khi, rồi mới, của
F: Trong ba món này, em thích món {nào} nhất? | 這三道菜，你最喜歡哪一道？ | gì, bao nhiêu, của
F: Từ đây đến sân bay mất {bao nhiêu} phút? | 從這裡到機場要幾分鐘？ | nào, chưa, thôi
F: Em {chưa} đọc hết quyển sách này, em mới đọc được một nửa. | 我還沒看完這本書，才看了一半。 | sẽ, đều, sắp
F: Em {chỉ} uống một cốc nước {thôi}, không ăn gì cả. | 我只喝一杯水，什麼都不吃。 | đều, hơn
F: Ngày mai em muốn đi triển lãm {với} một người bạn. | 明天我想跟一個朋友去看展覽。 | của, bằng, nào
X: Em [vừa mới đã] trở về từ thư viện. | Em vừa mới trở về từ thư viện. | vừa mới 已經有「剛剛」的意思，不加 đã。
X: Em chỉ muốn [thôi] mua một đôi giày nhẹ thôi. | Em chỉ muốn mua một đôi giày nhẹ thôi. | thôi 只放在句尾。
T: 我剛跟老師聊完天。 | Em vừa nói chuyện với cô giáo xong. | Em vừa mới nói chuyện với cô giáo xong. ;; Em vừa nói chuyện xong với cô giáo.` },
  ],
  listen: `
Cái ghế bên cạnh cửa sổ thoải mái hơn cái ghế này. | 窗戶旁邊的椅子比這張舒服。
Chị muốn đổi chỗ vì ở đây hơi ồn ào. | 我想換位子，因為這裡有點吵。
Cái túi nhìn nhỏ nhưng nặng gần ba ký. | 這個袋子看起來小，但是重將近三公斤。
Em có thể để máy tính trên chiếc bàn kia, nó chắc chắn hơn. | 你可以把電腦放在那張桌子上，它比較穩。
Chị vừa tìm được một quán ăn khá rộng ở gần công ty. | 我剛找到一家公司附近滿寬敞的餐館。
Nếu ngồi ở đây thì chúng ta sẽ không nghe rõ nhau. | 如果坐在這裡，我們會聽不清楚彼此說話。
Chiếc giường này hơi cứng, nhưng chị ngủ rất ngon. | 這張床有點硬，但是我睡得很好。
Căn nhà tuy nhỏ nhưng mọi thứ đều rất gọn gàng. | 房子雖然小，但是一切都很整齊。`,
  reading: {
    vi: 'Một ngày ở thư viện mới', zh: '在新圖書館的一天',
    p: [`
Hôm qua, Linh và em gái đến một thư viện mới gần nhà. | 昨天 Linh 和妹妹去了家附近的新圖書館。
Thư viện có ba tầng. | 圖書館有三層樓。
Tầng một có rất nhiều sách cho trẻ em nên hơi ồn ào. | 一樓有很多童書，所以有點吵。
Tầng hai rộng hơn và có nhiều bàn để đọc sách. | 二樓比較寬敞，有很多可以看書的桌子。
Tầng ba nhỏ hơn nhưng rất yên tĩnh. | 三樓比較小，但是很安靜。`, `
Linh muốn ngồi ở tầng ba, nhưng em gái thích tầng hai vì ở đó có những chiếc ghế rất mềm. | Linh 想坐三樓，但妹妹喜歡二樓，因為那裡有很軟的椅子。
Hai chị em quyết định ngồi ở tầng hai. | 姐妹倆決定坐二樓。
Linh đọc sách tiếng Việt, còn em gái làm bài tập. | Linh 看越南文的書，妹妹做作業。`, `
Sau một tiếng, em gái cảm thấy hơi khó chịu vì ngồi lâu. | 一個小時後，妹妹因為坐太久覺得有點不舒服。
Hai người ra ngoài đi bộ khoảng mười phút rồi trở về thư viện và tiếp tục học. | 兩個人出去走了大約十分鐘，然後回圖書館繼續讀書。`, `
Linh rất thích thư viện này vì nó gần nhà, có nhiều sách và mọi thứ đều rất gọn gàng. | Linh 很喜歡這間圖書館，因為離家近、書很多，而且一切都很整齊。
Cô ấy muốn đến đây hai lần mỗi tuần. | 她想每個星期來兩次。`],
    q: `
C: Tại sao tầng một hơi ồn ào? | Vì có nhiều sách cho trẻ em | Vì có quán cà phê ;; Vì gần đường lớn
C: Tại sao em gái Linh thích tầng hai? | Vì có ghế rất mềm | Vì rất yên tĩnh ;; Vì có sách cho trẻ em
C: Tại sao hai chị em ra ngoài đi bộ? | Vì em gái ngồi lâu nên hơi khó chịu | Vì thư viện đóng cửa ;; Vì muốn đi siêu thị
C: Linh muốn đến thư viện bao lâu một lần? | Hai lần mỗi tuần | Một lần mỗi tuần ;; Mỗi ngày`,
  },
  speak: `
Em thích học ở nơi có nhiều người hay nơi yên tĩnh? | 你喜歡在人多的地方還是安靜的地方讀書？ | Em thích học ở nơi … vì …
Em thích đi xe buýt hay đi xe máy hơn? Cái nào tiện lợi hơn? | 你比較喜歡搭公車還是騎機車？哪個比較方便？ | Em thấy … tiện lợi hơn vì …
Khi đi du lịch, em thích mang nhiều đồ hay ít đồ? | 旅行時你喜歡帶很多東西還是少一點？ | Em thích mang …
Theo em, một quán cà phê đẹp cần có những gì? | 你覺得一家好的咖啡廳需要有什麼？ | Theo em, …
Em thích tháng nào nhất trong năm? Tại sao? | 一年中你最喜歡哪個月？為什麼？ | Em thích tháng … nhất vì …
Nếu một người bạn Việt Nam đến Đài Loan, em sẽ đưa bạn ấy đi đâu? | 如果有越南朋友來台灣，你會帶他去哪裡？ | Em sẽ đưa bạn ấy đi …`,
};
