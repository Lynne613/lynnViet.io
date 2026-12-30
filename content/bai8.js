// DAY 8 分頁有兩個單元：情緒與感受、常用副詞（講義頁內寫 DAY 9，仍屬 DAY 8 分頁）。
const camXuc = {
  vi: 'Cảm xúc và cảm nhận', zh: '情緒與感受',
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

const phoTu = {
  vi: 'Phó từ thường dùng', zh: '常用副詞與生活中的變化',
  vocab: [
    { t: '常用副詞', w: `
vẫn | 仍然、還是 | vẫn còn nhớ | 還記得
vẫn chưa | 仍然還沒 | vẫn chưa nhận được | 還沒收到
lại | 又、再 | lại quên | 又忘記
mãi | 一直、久久 | đợi mãi | 等了很久
luôn | 總是 | luôn nhớ | 總是記得
ngay | 馬上、立刻 | trả lời ngay | 馬上回覆
liền | 馬上（南部常用） | đi liền | 馬上去
dần dần | 漸漸地 | dần dần hiểu | 漸漸懂了
ngày càng | 越來越 | ngày càng tốt | 越來越好
gần như | 幾乎、差不多 | gần như mỗi ngày | 幾乎每天
hầu như | 幾乎 | hầu như không ăn | 幾乎不吃
ít nhất | 至少 | ít nhất hai lần | 至少兩次
nhiều nhất | 最多 | nhiều nhất ba người | 最多三個人
khoảng | 大約 | khoảng mười phút | 大約十分鐘
đột nhiên | 突然 | đột nhiên nhớ ra | 突然想起來` },
    { t: '課堂補充（副詞）', w: `
đồ ăn vặt | 零食
phù hợp | 合適
cuộc sống | 生活
thói quen | 習慣
quen với | 習慣於
bức ảnh / tấm ảnh | 照片
nước uống | 飲料
chất lượng | 品質
tiết kiệm | 節省、存錢
nhớ ra | 想起來
chuyển nhà | 搬家
bưu điện | 郵局
nhà ga | 火車站
khách | 客人
mở cửa | 開門、營業
đóng cửa | 關門
mỗi tháng | 每個月` },
  ],
  grammar: [
    { id: 'van', t: 'vẫn / vẫn chưa', zh: '仍然／仍然還沒', pat: 'S + vẫn + V / Adj ／ S + vẫn chưa + V',
      note: 'vẫn 表示到現在都沒變；vẫn chưa 表示到現在都還沒發生。順序固定是 vẫn chưa，不能說 chưa vẫn，前面也不加 đã。',
      ex: `
Em vẫn thích món ăn này. | 我還是喜歡這道菜。
Cửa hàng đó vẫn mở cửa. | 那家店仍然營業。
Em vẫn chưa chọn được món quà. | 我到現在還沒選好禮物。`,
      q: `
F: Em đã gửi email từ sáng nhưng đến bây giờ {vẫn chưa} nhận được câu trả lời. | 我早上就寄了 email，到現在還沒收到回覆。 | luôn, ngay, dần dần
F: Chị đã ăn món này nhiều lần nhưng {vẫn} thấy ngon. | 這道菜我吃過很多次，還是覺得好吃。 | vẫn chưa, khoảng, đột nhiên
X: Em [chưa vẫn] nhận được món quà. | Em vẫn chưa nhận được món quà. | 順序是 vẫn chưa。
X: Em [đã] vẫn chưa hoàn thành bài tập. | Em vẫn chưa hoàn thành bài tập. | 還沒發生的事不加 đã。
T: 我還記得她的名字。 | Em vẫn nhớ tên cô ấy. | Em vẫn còn nhớ tên cô ấy. ;; Em vẫn nhớ tên của cô ấy. ;; Em vẫn còn nhớ tên của cô ấy.
T: 我已經問過三個人了，但是還是不知道答案。 | Em đã hỏi ba người rồi nhưng vẫn không biết câu trả lời.` },
    { id: 'lai', t: 'lại + V / V + lại', zh: '又做／再做一次', pat: 'lại + V 又…… ／ V + lại 重新……一次',
      note: '位置不同，意思就不同。lại quên 是「又忘了」，常帶一點抱怨；nói lại 是「再說一次」。',
      ex: `
Chị lại quên tên người đó rồi. | 我又忘記那個人的名字了。
Em muốn xem lại bộ phim này. | 我想再看一次這部電影。
Chị có thể nói lại không? | 你可以再說一次嗎？`,
      q: `
F: Hôm qua em làm mất bút, hôm nay em {lại} làm mất bút nữa rồi. | 昨天我弄丟筆，今天又弄丟了。 | luôn, khoảng, vẫn chưa
C: 「再說一次」是？ | nói lại | lại nói ;; nói mãi | lại nói 是「又說」。
C: 「Em lại gọi nhầm số rồi.」是什麼意思？ | 我又打錯電話了。 | 我重新打一次電話了。 ;; 我馬上打電話。
X: Chị muốn [lại xem] bộ phim đó một lần nữa. | Chị muốn xem lại bộ phim đó một lần nữa. | 「重看」是 V + lại。
T: 我想再看一次這部電影。 | Em muốn xem lại bộ phim này. | Em muốn xem lại bộ phim này một lần nữa.` },
    { id: 'mailuon', t: 'mãi / luôn', zh: '久久一直／總是', pat: 'V + mãi (mà / nhưng không …) ／ S + luôn + V',
      note: 'mãi 放在動詞後面，說「做了很久」，常接沒有結果。luôn 放在動詞前面，說「每次都這樣」。',
      ex: `
Em tìm mãi mà không thấy. | 我找了很久都找不到。
Chị ấy luôn đến đúng giờ. | 她總是準時到。`,
      q: `
F: Chị gọi điện {mãi} mà không có ai nghe máy. | 我打了很久的電話都沒人接。 | luôn, ngay, ít nhất
F: Anh ấy {luôn} mang theo một chai nước khi đi làm. | 他上班時總是帶一瓶水。 | mãi, liền, đột nhiên
O: em / tìm / mãi / mà / không thấy / bức ảnh đó | 我找了很久都找不到那張照片。
T: 她總是準時到。 | Cô ấy luôn đến đúng giờ. | Chị ấy luôn đến đúng giờ.` },
    { id: 'ngay', t: 'ngay / liền', zh: '馬上、立刻', pat: 'V + ngay ／ V + liền',
      note: '都放在動詞後面。南部口語常用 liền，ngay 各地都通。luôn 在南部口語也可以表示「馬上」。',
      ex: `
Em trả lời ngay nhé! | 你馬上回覆喔！
Chị sẽ gọi liền. | 我馬上打。`,
      q: `
F: Khi nhận được tin nhắn của mẹ, em sẽ trả lời {ngay}. | 收到媽媽的訊息，我會馬上回覆。 | mãi, khoảng, dần dần
X: Chị sẽ [ngay] trả lời em. | Chị sẽ trả lời em ngay. | ngay 放在動詞後面。
C: 哪個是南部口語常說的「我馬上去」？ | Em đi liền đây. | Em đi mãi đây. ;; Em đi khoảng đây.
T: 如果你有問題，可以馬上打電話給我。 | Nếu bạn có vấn đề thì có thể gọi điện cho mình ngay. | Nếu bạn có vấn đề, có thể gọi cho mình ngay. ;; Nếu có vấn đề thì bạn có thể gọi điện cho mình ngay.` },
    { id: 'dandan', t: 'dần dần / ngày càng', zh: '漸漸地／越來越', pat: 'S + dần dần + V ／ S + ngày càng + Adj',
      note: 'dần dần 強調慢慢發生的過程；ngày càng 強調程度一直增加，後面接形容詞，不用再加 hơn。',
      ex: `
Chị dần dần quen với công việc mới. | 我漸漸習慣新工作了。
Em nói tiếng Việt ngày càng tự nhiên. | 我的越南語說得越來越自然。
Thành phố này ngày càng đông người. | 這個城市人越來越多。`,
      q: `
F: Sau một tháng sống ở đây, chị {dần dần} quen với mọi thứ. | 住了一個月之後，我漸漸習慣了一切。 | ngày càng, đột nhiên, ít nhất
F: Giá nhà ở thành phố này {ngày càng} cao. | 這個城市的房價越來越高。 | dần dần, ngay, mãi
X: Cuộc sống của em ngày càng [hơn tốt]. | Cuộc sống của em ngày càng tốt. | ngày càng 直接接形容詞。
T: 現在的生活越來越方便了。 | Cuộc sống bây giờ ngày càng tiện lợi. | Cuộc sống hiện tại ngày càng tiện lợi. ;; Cuộc sống bây giờ ngày càng tiện lợi hơn.
T: 我漸漸習慣一個人生活了。 | Em dần dần quen với việc sống một mình. | Em dần dần quen sống một mình.` },
    { id: 'haunhu', t: 'gần như / hầu như', zh: '幾乎', pat: 'S + gần như + V ／ S + hầu như + không + V',
      note: '兩個常可以互換。否定時順序是 hầu như không，不能把 không 放前面。',
      ex: `
Em gần như hiểu hết nội dung bộ phim. | 這部電影的內容我幾乎都懂。
Em hầu như không uống nước ngọt. | 我幾乎不喝汽水。
Chị hầu như ngày nào cũng đi bộ. | 我幾乎每天都走路。`,
      q: `
F: Em {hầu như} không xem tivi vì thích đọc sách hơn. | 我幾乎不看電視，因為比較喜歡看書。 | ít nhất, dần dần, ngay
X: Chị [không hầu như] uống cà phê. | Chị hầu như không uống cà phê. | 順序是 hầu như không。
O: em / hầu như / không / mua / nước uống / ở ngoài | 我幾乎不在外面買飲料。
T: 我幾乎每天都跟家人聯絡。 | Em gần như ngày nào cũng liên lạc với gia đình. | Em hầu như ngày nào cũng liên lạc với gia đình. ;; Em gần như mỗi ngày đều liên lạc với gia đình.` },
    { id: 'itnhat', t: 'ít nhất / nhiều nhất / khoảng', zh: '至少／最多／大約', pat: 'V + ít nhất / nhiều nhất / khoảng + 數量',
      note: '這三個都緊接在數量前面。',
      ex: `
Em cần ít nhất 30 phút. | 我至少需要三十分鐘。
Em chỉ có thể ở đây nhiều nhất ba ngày. | 我最多只能待在這裡三天。
Em sẽ đến đó khoảng 7 giờ. | 我大約七點會到。`,
      q: `
F: Chị cần {ít nhất} hai ngày để chuẩn bị mọi thứ. | 我至少需要兩天準備一切。 | đột nhiên, luôn, ngày càng
F: Phòng này chỉ có thể có {nhiều nhất} bốn người. | 這個房間最多只能有四個人。 | ít nhất, luôn, dần dần
F: Từ đây đến bến xe mất {khoảng} 25 phút. | 從這裡到車站大約要二十五分鐘。 | mãi, lại, ngay
X: Em [khoảng cần] hai tiếng để làm việc này. | Em cần khoảng hai tiếng để làm việc này. | khoảng 緊接在數量前面。
X: Chị muốn [ít nhất ở đây] ba ngày. | Chị muốn ở đây ít nhất ba ngày. | ít nhất 緊接在數量前面。
T: 我每個月最少去一次書店。 | Mỗi tháng em đi nhà sách ít nhất một lần. | Em đi nhà sách ít nhất một lần mỗi tháng.
T: 這件衣服大約五十萬越南盾。 | Cái áo này khoảng năm trăm ngàn đồng. | Chiếc áo này khoảng năm trăm nghìn đồng.` },
    { id: 'dotnhien', t: 'đột nhiên', zh: '突然', pat: '(đang + V) thì đột nhiên + V',
      note: '常說「正在做某事，突然……」。想起一件事是 nhớ ra，想到一個人是 nhớ đến。',
      ex: `
Em đang nói chuyện với chị gái thì đột nhiên nhớ ra ngày mai là sinh nhật của mẹ. | 我正在跟姐姐聊天，突然想到明天是媽媽的生日。`,
      q: `
F: Đang đi bộ trên đường, chị {đột nhiên} nhớ ra hôm nay là sinh nhật bố. | 走在路上時，我突然想起今天是爸爸的生日。 | ngày càng, ít nhất, luôn
O: em / đột nhiên / nhớ ra / một việc / rất quan trọng | 我突然想起一件很重要的事。` },
  ],
  listen: `
Chị đã chuyển nhà được ba tháng nhưng vẫn còn nhiều đồ ở nhà cũ. | 我搬家三個月了，但還有很多東西在舊家。
Em hỏi mãi mà anh ấy vẫn không trả lời. | 我問了很久，他還是不回答。
Khi biết kết quả, em nhớ báo ngay cho chị nhé! | 知道結果後，記得馬上告訴我喔！
Sau khi có con, chị dần dần thay đổi nhiều thói quen. | 有小孩之後，我漸漸改變了很多習慣。
Khu vực gần nhà ga ngày càng có nhiều cửa hàng. | 火車站附近的商店越來越多。
Chị gần như không còn thời gian để xem phim. | 我幾乎沒有時間看電影了。
Em cần chuẩn bị ít nhất hai bộ quần áo cho chuyến đi này. | 這趟旅行你至少要準備兩套衣服。
Mỗi nhóm có nhiều nhất năm người. | 每組最多五個人。
Từ nhà chị đến bưu điện mất khoảng mười lăm phút đi bộ. | 從我家走到郵局大約要十五分鐘。
Mặc dù đã lâu không gặp nhưng hai người vẫn nói chuyện rất vui vẻ. | 雖然很久沒見，兩個人還是聊得很開心。`,
  reading: {
    vi: 'Một cửa hàng nhỏ', zh: '一家小店',
    p: [`
Ba năm trước, Mai mở một cửa hàng bán quần áo gần trường đại học. | 三年前，Mai 在大學附近開了一家服飾店。
Lúc đầu, cửa hàng có rất ít khách. | 一開始店裡客人很少。
Có những ngày Mai đợi mãi mà không có ai đến mua đồ. | 有些日子 Mai 等了很久，都沒有人來買東西。`, `
Sau đó, Mai bắt đầu bán quần áo trên mạng. | 後來 Mai 開始在網路上賣衣服。
Cô ấy luôn trả lời tin nhắn của khách ngay khi có thời gian. | 她一有空就馬上回覆客人的訊息。
Dần dần, nhiều người biết đến cửa hàng của Mai hơn. | 漸漸地，更多人知道 Mai 的店。`, `
Bây giờ, cửa hàng ngày càng đông khách. | 現在店裡的客人越來越多。
Mỗi ngày Mai nhận được khoảng ba mươi tin nhắn. | Mai 每天大約收到三十則訊息。
Cô ấy hầu như không có thời gian nghỉ vào cuối tuần. | 她週末幾乎沒有時間休息。`, `
Mặc dù công việc khá bận nhưng Mai vẫn rất thích công việc của mình. | 雖然工作很忙，Mai 還是很喜歡自己的工作。
Cô ấy muốn mở thêm một cửa hàng vào năm tới, nhưng đến bây giờ vẫn chưa tìm được địa điểm phù hợp. | 她明年想再開一家店，但到現在還沒找到合適的地點。`],
    q: `
C: Lúc đầu cửa hàng có nhiều khách không? | Không, rất ít khách | Có, rất đông khách ;; Có khoảng ba mươi khách
C: Mai thường trả lời tin nhắn của khách khi nào? | Ngay khi có thời gian | Vào cuối tuần ;; Sau ba ngày
C: Tại sao cuối tuần Mai hầu như không có thời gian nghỉ? | Vì cửa hàng ngày càng đông khách | Vì Mai đi học ;; Vì cửa hàng ở xa nhà
C: Mai vẫn chưa làm được việc gì? | Tìm địa điểm phù hợp cho cửa hàng mới | Bán quần áo trên mạng ;; Trả lời tin nhắn của khách`,
  },
  speak: `
Có sở thích nào từ nhỏ đến bây giờ em vẫn còn giữ không? | 有沒有什麼興趣是從小到現在還保持的？ | Từ nhỏ đến bây giờ em vẫn …
Có việc gì em muốn làm từ lâu nhưng vẫn chưa làm không? | 有沒有什麼事想做很久了但還沒做？ | Em muốn … nhưng vẫn chưa …
Em thấy cuộc sống của mình ngày càng bận hơn hay rảnh hơn? | 你覺得自己的生活越來越忙還是越來越有空？ | Em thấy cuộc sống ngày càng … vì …
Có món đồ nào em luôn mang theo bên mình không? | 有沒有什麼東西是你總是帶在身上的？ | Em luôn mang theo …
Em hầu như không ăn những món gì? | 你幾乎不吃哪些食物？ | Em hầu như không ăn …
Em muốn dành ít nhất bao nhiêu thời gian cho bản thân mỗi ngày? | 你每天至少想留多少時間給自己？ | Em muốn dành ít nhất …
Có nơi nào em đã đến nhưng vẫn muốn quay lại không? | 有沒有去過但還想再去的地方？ | Em đã đến … nhưng vẫn muốn quay lại vì …`,
};

export default {
  n: 8, date: '2026/12/24', vi: 'Cảm xúc · Phó từ thường dùng', zh: '情緒與感受、常用副詞',
  goal: '說出自己的感受和原因，也會用 vẫn、lại、dần dần、ngày càng 說變化和頻率。',
  parts: [camXuc, phoTu],
};
