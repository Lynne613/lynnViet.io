// DAY 9 分頁有兩個單元：家事、房屋與宿舍（講義頁內寫 DAY 11，仍屬 DAY 9 分頁）。
const viecNha = {
  vi: 'Việc nhà', zh: '家事',
  vocab: [
    { t: '家事動詞', w: `
quét | 掃 | quét nhà | 掃地
lau | 擦、拖 | lau sàn nhà | 拖地板
phơi | 晾、曬 | phơi quần áo | 晾衣服
gấp | 摺、摺疊 | gấp quần áo | 摺衣服
ủi / là | 熨、燙 | ủi áo sơ mi | 燙襯衫
đổ rác | 倒垃圾 | đi đổ rác | 去倒垃圾
hút bụi | 吸塵 | hút bụi trong phòng | 在房間裡吸塵
chà | 刷、搓洗 | chà sàn nhà | 刷地板
ngâm | 浸泡 | ngâm quần áo | 泡衣服
vắt | 擰乾 | vắt khăn | 擰毛巾
treo | 掛 | treo áo lên | 把衣服掛起來
cất | 收好、收起來 | cất đồ vào tủ | 把東西收進櫃子
tưới | 澆水 | tưới cây | 給植物澆水
cho ăn | 餵食 | cho mèo ăn | 餵貓
sửa | 修理 | sửa vòi nước | 修水龍頭` },
    { t: '工具與用品', w: `
chổi | 掃把
cây lau nhà | 拖把
máy hút bụi | 吸塵器
khăn lau | 抹布
móc áo | 衣架
bàn ủi / bàn là | 熨斗
nước giặt | 洗衣精
nước rửa chén | 洗碗精
thùng rác | 垃圾桶
bụi | 灰塵
sàn nhà | 地板
vòi nước | 水龍頭` },
    { t: '家事補充', w: `
việc nhà | 家事 | làm việc nhà | 做家事
phân chia | 分配 | phân chia công việc nhà | 分配家事
nhờ | 請、拜託（人幫忙） | nhờ người khác sửa | 請別人修理
bị hỏng | 壞掉 | đồ bị hỏng | 壞掉的東西
ướt | 濕 | khăn vẫn còn ướt | 毛巾還是濕的
khô | 乾 | quần áo đã khô | 衣服已經乾了
bất tiện | 不方便 | hơi bất tiện | 有點不方便
ban công | 陽台
cửa kính | 玻璃門、玻璃窗
cầu thang | 樓梯
sân | 院子
thảm | 地毯
chăn | 棉被、毯子
gương | 鏡子
nồi | 鍋子
bức tranh | 畫
lá cây | 樹葉
máy giặt | 洗衣機` },
    { t: '上課筆記', w: `
ngày cuối cùng | 最後一天 | ngày cuối cùng của năm | 一年的最後一天
đáng thương | 可憐
nhớ nhanh hơn | 記得更快
dễ nhớ hơn | 更容易記
thực tế | 實際上、現實
trung bình | 平均
rửa tai lắng nghe | 洗耳恭聽 | Em xin rửa tai lắng nghe. | 我洗耳恭聽。
ngạc nhiên | 驚訝 | rất ngạc nhiên | 很驚訝
giải quyết | 處理、解決 | giải quyết chút việc | 辦點事情
tấm hình | 照片 | hai tấm hình này | 這兩張照片
chuyến đi | 旅程 | chuyến đi lần này | 這次的旅行
bớt / giảm | 減少 | bớt ăn đồ ngọt | 少吃甜食
tinh thần | 精神 | có tinh thần hơn | 更有精神
gió mạnh / gió to | 風大 | gió mạnh lắm | 風很大
thuê người | 花錢請人 | thuê người đến dọn nhà | 請人來打掃家裡
máy sấy quần áo | 烘衣機
chia đều | 平均分配 | chia đều công việc | 平均分配工作
phụ trách | 負責 | mỗi người phụ trách một việc | 每個人負責一件事
đổ mồ hôi | 流汗 | ít đổ mồ hôi hơn | 比較少流汗
áo len | 毛衣
biết hết / biết cả | 全部都會` },
  ],
  grammar: [
    { id: 'quet', t: 'quét / lau / chà', zh: '掃／擦、拖／刷', pat: 'quét + sân ／ lau + bàn, sàn nhà ／ chà + nồi',
      note: 'quét 是用掃把掃掉灰塵或垃圾；lau 是用布或拖把擦表面；chà 是用力刷，把污垢刷掉。用吸塵器是 hút bụi。',
      ex: `
Em đang quét sân. | 我正在掃院子。
Chị vừa lau cửa kính. | 我剛擦完玻璃窗。
Em phải chà cái nồi này. | 我得刷這個鍋子。`,
      q: `
F: Có nhiều lá cây ở trước cửa, em giúp chị {quét} sân nhé! | 門前有很多樹葉，你幫我掃一下院子吧！ | chà, vắt, ủi
F: Cửa kính bẩn quá, chị muốn {lau} một chút. | 玻璃窗太髒了，我想擦一下。 | quét, phơi, gấp
F: Cái nồi này rất bẩn, phải {chà} thật kỹ. | 這個鍋子很髒，要好好刷一刷。 | quét, treo, ủi
F: Thảm có rất nhiều bụi, chị cần {hút bụi}. | 地毯上有很多灰塵，我需要吸塵。 | đổ rác, tưới cây, gấp
T: 我找了很久都找不到掃把。 | Em tìm mãi mà không thấy cái chổi. | Em tìm mãi mà không thấy chổi. ;; Em tìm mãi mà không thấy cây chổi. ;; Em tìm mãi nhưng không thấy cái chổi.
T: 我已經掃完樓梯了，但是還沒拖地。 | Em đã quét xong cầu thang rồi nhưng vẫn chưa lau nhà. | Em đã quét cầu thang xong rồi nhưng vẫn chưa lau nhà. ;; Em đã quét xong cầu thang rồi nhưng chưa lau nhà. ;; Em đã quét xong cầu thang rồi nhưng vẫn chưa lau sàn nhà. ;; Em đã quét xong cầu thang rồi nhưng vẫn chưa lau sàn.
T: 我們家至少每個星期吸一次塵。 | Nhà em hút bụi ít nhất mỗi tuần một lần. | Nhà em hút bụi ít nhất một lần mỗi tuần. ;; Nhà em mỗi tuần hút bụi ít nhất một lần. ;; Gia đình em hút bụi ít nhất mỗi tuần một lần. ;; Gia đình em mỗi tuần hút bụi ít nhất một lần.` },
    { id: 'phoi', t: 'phơi / treo', zh: '晾、曬／掛', pat: 'phơi + 要弄乾的東西 ／ treo + N + ở / trên + 地點',
      note: 'phơi 是放在通風或有太陽的地方弄乾；treo 是掛在某個地方，不一定是為了弄乾。',
      ex: `
Em mang khăn ra ngoài phơi. | 我把毛巾拿到外面晾。
Hôm nay trời mưa nên không phơi chăn được. | 今天下雨，所以不能曬棉被。
Chị muốn treo một bức tranh trên tường. | 我想在牆上掛一幅畫。`,
      q: `
C: 「把洗好的棉被拿到太陽下弄乾」用哪個動詞？ | phơi | treo ;; cất ;; gấp
F: Khăn vẫn còn ướt, em mang ra ban công {phơi} đi. | 毛巾還是濕的，你拿到陽台晾吧。 | cất, gấp, tưới
F: Chị vừa mua một bức tranh và muốn {treo} nó trong phòng khách. | 我剛買了一幅畫，想掛在客廳。 | phơi, vắt, ngâm
T: 你可以幫我把這條毛巾掛起來嗎？ | Bạn có thể giúp mình treo cái khăn này lên không? | Bạn có thể giúp mình treo cái khăn này lên được không? ;; Bạn có thể treo cái khăn này lên giúp mình không? ;; Bạn có thể treo cái khăn này lên giúp mình được không? ;; Em có thể giúp chị treo cái khăn này lên không?
T: 今天風很大，不要把衣服晾在外面。 | Hôm nay gió rất to, đừng phơi quần áo ở ngoài. | Hôm nay gió to lắm, đừng phơi quần áo ở ngoài. ;; Hôm nay gió mạnh lắm, đừng phơi quần áo ở ngoài. ;; Hôm nay gió rất mạnh, đừng phơi quần áo ở ngoài. ;; Hôm nay gió to, đừng phơi quần áo ở ngoài. ;; Hôm nay gió lớn, đừng phơi quần áo ở ngoài. ;; Hôm nay gió rất lớn, đừng phơi quần áo ở ngoài. ;; Hôm nay gió rất to, đừng phơi quần áo ở bên ngoài. ;; Hôm nay gió rất lớn, đừng phơi quần áo ở bên ngoài.
T: 如果明天有太陽，我就把棉被拿出去曬。 | Nếu ngày mai có nắng thì em sẽ mang chăn ra ngoài phơi. | Nếu ngày mai có nắng, em sẽ mang chăn ra ngoài phơi. ;; Nếu ngày mai trời nắng thì em sẽ mang chăn ra ngoài phơi. ;; Nếu ngày mai trời nắng, em sẽ mang chăn ra ngoài phơi.` },
    { id: 'cat', t: 'để / cất', zh: '放／收好', pat: 'để + N + trên / ở + 地點 ／ cất + N + vào + 地點',
      note: 'để 只是放在某個地方；cất 是收好，或放回該放的位置，常接 vào（進）。',
      ex: `
Em để kính trên bàn. | 我把眼鏡放在桌上。
Em cất kính vào hộp sau khi sử dụng. | 我用完之後把眼鏡收進盒子。`,
      q: `
C: 「Em để kính trên bàn.」是什麼意思？ | 我把眼鏡放在桌上。 | 我把眼鏡收進盒子。 ;; 我在桌上找不到眼鏡。
C: 「把東西收好、放回原來的位置」是哪個動詞？ | cất | để ;; phơi ;; sửa
F: Em {cất} quần áo vào tủ sau khi gấp xong nhé! | 你摺完衣服之後收進衣櫃喔！ | ngâm, phơi, vắt
F: Quần áo đã khô rồi, em giúp chị {gấp} nhé! | 衣服已經乾了，你幫我摺一下吧！ | phơi, vắt, ngâm
O: em / cất / kính / vào hộp / sau khi / sử dụng | 我用完之後把眼鏡收進盒子。 | sau khi sử dụng em cất kính vào hộp
T: 你記得把這些文件收好。 | Bạn nhớ cất những tài liệu này nhé. | Bạn nhớ cất những tài liệu này. ;; Bạn nhớ cất kỹ những tài liệu này nhé. ;; Bạn nhớ cất các tài liệu này nhé. ;; Em nhớ cất những tài liệu này nhé.` },
    { id: 'ui', t: 'ủi / là', zh: '熨燙：南北說法不同', pat: '南部：ủi quần áo, bàn ủi ／ 北部：là quần áo, bàn là',
      note: '兩個都是「熨燙」。南部說 ủi，北部說 là。這裡的 là 是動詞，不是「是」。',
      ex: `
Em có thường ủi quần áo trước khi mặc không? | 你穿衣服之前常常燙衣服嗎？
Sau khi dùng bàn ủi xong, em nhớ cất vào chỗ cũ. | 熨斗用完後，記得收回原來的地方。`,
      q: `
C: 在胡志明市，「熨斗」通常怎麼說？ | bàn ủi | bàn là ;; móc áo ;; máy hút bụi
C: 「là áo sơ mi」的 là 是什麼意思？ | 熨燙 | 是 ;; 掛 ;; 洗
F: Chị muốn mặc áo sơ mi này nhưng áo chưa được {ủi}. | 我想穿這件襯衫，但是還沒燙。 | tưới, quét, hút bụi
T: 我不喜歡熨衣服，因為很花時間。 | Em không thích ủi quần áo vì rất mất thời gian. | Em không thích ủi đồ vì rất mất thời gian. ;; Em không thích ủi quần áo vì mất nhiều thời gian. ;; Em không thích là quần áo vì rất mất thời gian. ;; Em không thích là quần áo vì mất nhiều thời gian. ;; Em không thích ủi quần áo vì rất tốn thời gian.` },
    { id: 'choan', t: 'cho … ăn / tưới / vắt / sửa', zh: '其他家事動詞怎麼搭配', pat: 'cho + 動物 + ăn ／ tưới + cây ／ vắt + khăn ／ sửa + N',
      note: '餵動物是 cho + 動物 + ăn，動物放在中間。次數說「hai ngày một lần」（兩天一次）、「hai lần một ngày」（一天兩次）。',
      ex: `
Bố chị vừa sửa xong cái quạt trong phòng khách. | 我爸剛修好客廳的電風扇。
Em thường cho mèo ăn hai lần một ngày. | 我通常一天餵貓兩次。`,
      q: `
F: Trước khi đi làm, em nhớ {cho} mèo {ăn} nhé! | 上班之前記得餵貓喔！ | tưới, sửa
F: Cái khăn có nhiều nước quá, em phải {vắt} trước khi lau bàn. | 抹布的水太多了，擦桌子之前要先擰乾。 | tưới, ngâm, ủi
F: Cây này đã hai ngày chưa được {tưới} nước. | 這棵植物已經兩天沒澆水了。 | vắt, quét, lau
F: Vòi nước không dùng được nữa, em có biết ai có thể {sửa} không? | 水龍頭不能用了，你知道誰會修嗎？ | gấp, treo, phơi
F: Trước khi giặt, chị thường {ngâm} những chiếc áo quá bẩn trong nước. | 洗之前，我通常先把太髒的衣服泡在水裡。 | ủi, gấp, treo
F: Thùng rác đầy rồi, ai sẽ đi {đổ rác}? | 垃圾桶滿了，誰要去倒垃圾？ | hút bụi, tưới cây, lau nhà
X: Em nhớ [cho ăn mèo] nhé! | Em nhớ cho mèo ăn nhé! | 動物要放在 cho 和 ăn 的中間。
T: 你餵貓了嗎？ | Bạn đã cho mèo ăn chưa? | Bạn cho mèo ăn chưa? ;; Em đã cho mèo ăn chưa? ;; Em cho mèo ăn chưa?
T: 我通常兩天澆一次水。 | Em thường tưới cây hai ngày một lần. | Em thường hai ngày tưới cây một lần. ;; Em thường tưới nước hai ngày một lần. ;; Em thường hai ngày tưới nước một lần.
T: 你可以先把抹布擰乾嗎？ | Bạn có thể vắt khô khăn lau trước không? | Bạn có thể vắt khăn lau trước không? ;; Bạn có thể vắt khô khăn lau trước được không? ;; Bạn có thể vắt khăn lau trước được không?
T: 爸爸正在修理廚房的水龍頭。 | Bố đang sửa vòi nước trong bếp. | Bố em đang sửa vòi nước trong bếp. ;; Bố đang sửa vòi nước trong nhà bếp. ;; Bố đang sửa vòi nước ở nhà bếp. ;; Bố đang sửa vòi nước ở trong bếp.` },
    { id: 'trinhtu', t: '… trước, sau đó … / … xong rồi mới …', zh: '先……然後……／做完……才……', pat: 'S + V1 + trước, sau đó + V2 ／ S + V1 + xong rồi mới + V2',
      note: 'trước, sau đó 只說順序；xong rồi mới 強調「做完前一件，才做下一件」。',
      ex: `
Em quét nhà trước, sau đó lau nhà. | 我先掃地，然後拖地。
Em làm xong mọi việc rồi mới nghỉ ngơi. | 我做完所有的事才休息。`,
      q: `
O: em / ngâm / quần áo / trước, / sau đó / giặt / rồi / phơi | 我先泡衣服，然後洗，再拿去晾。
O: em / hút bụi / xong / rồi mới / lau sàn | 我吸完塵才拖地。
F: Em cho chó ăn {trước}, {sau đó} tưới cây rồi ra ngoài. | 我先餵狗，然後澆花，再出門。 | mới, trong khi
F: Em ủi áo sơ mi xong {rồi mới} treo lên móc. | 我燙完襯衫才掛到衣架上。 | trước khi, trong khi, vẫn chưa
X: Em lau nhà xong [mới rồi] nghỉ ngơi. | Em lau nhà xong rồi mới nghỉ ngơi. | 順序是 rồi mới。
T: 我想先把地板拖乾淨，再去洗澡。 | Em muốn lau sạch sàn nhà rồi mới đi tắm. | Em muốn lau sàn nhà sạch rồi mới đi tắm. ;; Em muốn lau sạch sàn nhà trước rồi mới đi tắm. ;; Em muốn lau sạch sàn nhà trước, sau đó đi tắm. ;; Em muốn lau nhà xong rồi mới đi tắm. ;; Em muốn lau sàn nhà trước rồi mới đi tắm.` },
    { id: 'hoinha', t: 'Đặt câu hỏi: việc nhà', zh: '看回答，想問題（家事）', pat: 'lúc nào / khi nào ／ ở đâu ／ tại sao ／ mất bao lâu ／ để làm gì ／ của ai',
      note: '先找出回答裡的重點是時間、地點、原因還是數量，再選疑問詞。「đã … chưa?」問做了沒，回答用 rồi 或 (vẫn) chưa。',
      ex: `
Em lau nhà mất bao lâu? | 你拖地要多久？
Cái bàn ủi màu trắng là của ai? | 白色的熨斗是誰的？`,
      q: `
C: 回答是「Em thường tưới cây vào buổi chiều.」，問題是？ | Em thường tưới cây vào lúc nào? | Em thường tưới cây ở đâu? ;; Ai thường tưới cây?
C: 回答是「Mẹ em đang lau cửa kính.」，問題是？ | Mẹ em đang làm gì? | Mẹ em đang ở đâu? ;; Cửa kính ở đâu?
C: 回答是「Chị mua cái chổi này ở siêu thị.」，問題是？ | Chị mua cái chổi này ở đâu? | Chị mua cái chổi này khi nào? ;; Cái chổi này của ai?
C: 回答是「Vì hôm nay trời mưa.」，問題是？ | Tại sao chị không phơi quần áo ở ngoài? | Khi nào chị phơi quần áo? ;; Chị phơi quần áo ở đâu?
C: 回答是「Em vẫn chưa gấp quần áo.」，問題是？ | Em đã gấp quần áo chưa? | Em gấp quần áo ở đâu? ;; Ai đang gấp quần áo?
C: 回答是「Khoảng hai mươi phút.」，問題是？ | Em lau nhà mất bao lâu? | Em lau nhà lúc mấy giờ? ;; Em lau nhà mấy lần một tuần?
C: 回答是「Em dùng khăn này để lau bàn.」，問題是？ | Em dùng khăn này để làm gì? | Em mua khăn này ở đâu? ;; Khăn này của ai?
C: 回答是「Bố em sẽ sửa máy giặt vào ngày mai.」，問題是？ | Khi nào bố em sẽ sửa máy giặt? | Bố em sửa máy giặt ở đâu? ;; Tại sao bố em sửa máy giặt?
C: 回答是「Em thường cho mèo ăn hai lần một ngày.」，問題是？ | Em thường cho mèo ăn mấy lần một ngày? | Em thường cho mèo ăn gì? ;; Em nuôi mấy con mèo?` },
    { id: 'onnha', t: 'Ôn tập 1', zh: '綜合複習：副詞與情緒詞', pat: 'hầu như không ／ vẫn còn ／ ít nhất ／ hài lòng với ／ dần dần',
      note: '這一組複習前幾天學過的字，順序和搭配忘記時可以回 DAY 8 看。',
      ex: `
Chị đã thử gọi cho ba người nhưng không có ai nghe máy. | 我試著打給三個人，但是沒有人接。
Chỗ này khá tiện lợi vì có thể đi bộ đến nhiều nơi. | 這裡很方便，因為走路就能到很多地方。
Chị muốn sắp xếp lại thời gian để có thể học thêm tiếng Trung. | 我想重新安排時間，才能多學一點中文。`,
      q: `
F: Chị {hầu như} không sử dụng tiền mặt khi đi mua đồ. | 我買東西的時候幾乎不用現金。 | ít nhất, khoảng, đột nhiên
F: Chị định mua một cái mới nhưng cái cũ {vẫn còn} dùng được. | 我打算買一個新的，但是舊的還能用。 | vẫn chưa, ngày càng, ít nhất
F: Em cứ bình tĩnh, chúng ta vẫn còn {khoảng} hai tiếng. | 你慢慢來，我們還有大約兩個小時。 | mãi, lại, ngay
F: Em đừng {ngại}, nếu không hiểu thì cứ hỏi {lại} nhé! | 別不好意思，不懂的話就再問一次喔！ | mãi, tiếc
T: 我妹妹每天至少喝兩瓶水。 | Mỗi ngày em gái em uống ít nhất hai chai nước. | Em gái em mỗi ngày uống ít nhất hai chai nước. ;; Em gái em uống ít nhất hai chai nước mỗi ngày.
T: 我已經在這裡住了兩年，但是還不認識隔壁的人。 | Em đã sống ở đây hai năm rồi nhưng mà vẫn chưa quen người ở nhà bên cạnh. | Em đã sống ở đây hai năm rồi nhưng vẫn chưa quen người ở nhà bên cạnh. ;; Em đã sống ở đây hai năm rồi nhưng vẫn chưa quen người bên cạnh. ;; Em đã sống ở đây hai năm rồi nhưng vẫn chưa quen hàng xóm. ;; Em đã sống ở đây được hai năm nhưng vẫn chưa quen hàng xóm. ;; Em đã sống ở đây được hai năm rồi nhưng vẫn chưa quen hàng xóm. ;; Em đã sống ở đây hai năm nhưng vẫn chưa quen hàng xóm. ;; Em đã sống ở đây hai năm rồi nhưng vẫn không quen hàng xóm.
T: 我對這次旅行的安排很滿意。 | Em rất hài lòng với cách sắp xếp chuyến đi lần này. | Em rất hài lòng với cách sắp xếp chuyến du lịch lần này. ;; Em rất hài lòng với kế hoạch của chuyến du lịch này. ;; Em rất hài lòng với sự sắp xếp của chuyến du lịch này. ;; Em rất hài lòng với kế hoạch chuyến du lịch này. ;; Em rất hài lòng với lịch trình của chuyến du lịch này. ;; Em rất hài lòng với kế hoạch du lịch lần này.` },
    { id: 'onnha2', t: 'trông có vẻ / không ngờ / tranh thủ … khi', zh: '看起來／沒想到／趁……的時候', pat: 'S + trông có vẻ + Adj ／ không ngờ + 句子 ／ tranh thủ + V + khi + … chưa …',
      note: '這一組是你在複習題寫過的句子。trông có vẻ 是「看起來好像」；「居然」可以說 không ngờ（沒想到）；「趁還沒……」是 tranh thủ … khi … chưa …。',
      ex: `
Câu hỏi này trông có vẻ rất đơn giản nhưng em đã nghĩ rất lâu. | 這個問題看起來很簡單，但是我想了很久。
Em rất ngạc nhiên vì không ngờ anh ấy biết tên em. | 我很驚訝，因為他居然知道我的名字。
Em muốn tranh thủ đi giải quyết chút việc khi ngân hàng chưa đóng cửa. | 我想趁銀行還沒關門的時候去辦點事情。`,
      q: `
F: Câu hỏi này {trông có vẻ} rất đơn giản nhưng em đã nghĩ rất lâu. | 這個問題看起來很簡單，但是我想了很久。 | không ngờ, tranh thủ, dần dần
F: Em muốn {tranh thủ} đi giải quyết chút việc {khi} ngân hàng chưa đóng cửa. | 我想趁銀行還沒關門的時候去辦點事情。 | không ngờ, nên
O: em / rất ngạc nhiên / vì / không ngờ / anh ấy / biết / tên em | 我很驚訝，因為他居然知道我的名字。
T: 你可以幫我看看這兩張照片有什麼不同嗎？ | Chị có thể xem giúp em hai tấm hình này khác nhau ở điểm nào được không? | Chị có thể xem giúp em hai tấm hình này khác nhau ở điểm nào không? ;; Chị có thể xem giúp em hai tấm ảnh này khác nhau ở điểm nào được không? ;; Chị có thể xem giúp em hai bức ảnh này khác nhau ở điểm nào được không? ;; Chị có thể xem giúp em hai tấm hình này có gì khác nhau không? ;; Chị có thể xem giúp em hai tấm ảnh này có gì khác nhau không?
T: 我以前不太喜歡運動，但是現在漸漸習慣了。 | Trước đây em không thích vận động lắm, nhưng bây giờ em dần dần quen với việc đó rồi. | Trước đây em không thích vận động lắm nhưng bây giờ em dần dần quen rồi. ;; Trước đây em không thích vận động lắm nhưng bây giờ dần dần quen rồi. ;; Trước đây em không thích tập thể dục lắm nhưng bây giờ em dần dần quen rồi. ;; Trước đây em không thích tập thể dục lắm nhưng bây giờ dần dần quen rồi.
T: 這張桌子很牢固，放很多東西也沒問題。 | Cái bàn này rất chắc chắn, để nhiều đồ lên cũng không sao. | Cái bàn này rất chắc chắn, để nhiều đồ cũng không sao. ;; Cái bàn này rất chắc chắn, để nhiều đồ lên cũng không có vấn đề gì. ;; Cái bàn này rất chắc chắn, để rất nhiều đồ lên cũng không sao.
T: 我已經把地址傳給她了，但是她還沒到。 | Em đã gửi địa chỉ cho cô ấy nhưng cô ấy chưa đến. | Em đã gửi địa chỉ cho cô ấy rồi nhưng cô ấy chưa đến. ;; Em đã gửi địa chỉ cho cô ấy rồi nhưng cô ấy vẫn chưa đến. ;; Em đã gửi địa chỉ cho cô ấy nhưng cô ấy vẫn chưa đến.` },
  ],
  listen: `
Em lấy cái khăn ở bên cạnh bồn rửa để lau gương nhé! | 你拿水槽旁邊的那條布來擦鏡子吧！
Chị đã quét cầu thang rồi nên em không cần quét lại đâu. | 我已經掃過樓梯了，你不用再掃一次。
Mấy chiếc áo ở ngoài ban công vẫn chưa khô. | 陽台上的那幾件衣服還沒乾。
Chị muốn treo cái đồng hồ ở giữa hai bức tranh. | 我想把時鐘掛在兩幅畫的中間。
Sau khi dùng bàn ủi xong, em nhớ cất vào chỗ cũ. | 熨斗用完後，記得收回原來的地方。
Bố chị vừa sửa xong cái quạt trong phòng khách. | 我爸剛修好客廳的電風扇。
Em đừng tưới nhiều nước quá, hôm qua chị vừa tưới rồi. | 你不要澆太多水，我昨天才澆過。
Trong khi chị lau cửa kính, em giúp chị gấp mấy cái khăn nhé! | 我擦玻璃窗的時候，你幫我摺那幾條毛巾吧！
Chị ngâm cái áo này từ sáng nhưng vẫn chưa giặt. | 這件衣服我從早上泡到現在，還沒洗。
Em có thể cho chó ăn trước khi đưa nó ra ngoài không? | 你帶狗出門之前，可以先餵牠嗎？
Chị hút bụi mãi mà vẫn còn bụi ở dưới ghế. | 我吸了很久，椅子下面還是有灰塵。
Cái chổi này quá ngắn nên quét sân hơi bất tiện. | 這支掃把太短，掃院子有點不方便。
Mỗi tối chị đều kiểm tra xem đã đổ rác chưa. | 我每天晚上都會檢查垃圾倒了沒。
Chị muốn sửa cái bàn cũ vì nó vẫn còn khá chắc chắn. | 我想修那張舊桌子，因為它還很牢固。
Nếu quần áo đã khô thì em lấy vào rồi gấp giúp chị nhé! | 衣服如果乾了，你就收進來幫我摺好喔！
Chị hầu như không sử dụng tiền mặt khi đi mua đồ. | 我買東西的時候幾乎不用現金。
Em muốn dành ít nhất một ngày để đi chơi với gia đình. | 我想至少留一天跟家人出去玩。
Chị đã thử gọi cho ba người nhưng không có ai nghe máy. | 我試著打給三個人，但是沒有人接。
Em đừng ngại, nếu không hiểu thì cứ hỏi lại nhé! | 你別不好意思，不懂的話就再問一次喔！
Chỗ này khá tiện lợi vì có thể đi bộ đến nhiều nơi. | 這裡很方便，因為走路就能到很多地方。
Chị định mua một cái mới nhưng cái cũ vẫn còn dùng được. | 我本來打算買一個新的，但是舊的還能用。
Em cứ bình tĩnh, chúng ta vẫn còn khoảng hai tiếng. | 你先冷靜一下，我們還有大約兩個小時。
Chị muốn sắp xếp lại thời gian để có thể học thêm tiếng Trung. | 我想重新安排時間，才能多學一點中文。`,
  reading: {
    vi: 'Một tuần sống cùng bạn', zh: '和朋友一起住的一週',
    p: [`
Tháng này, Lan chuyển đến sống cùng hai người bạn là Hạnh và Ngọc. | 這個月，Lan 搬去和兩個朋友 Hạnh 和 Ngọc 一起住。
Ba người có thời gian đi học và đi làm khác nhau nên không thể cùng làm việc nhà mỗi ngày. | 三個人上課和上班的時間不同，所以沒辦法每天一起做家事。`, `
Hạnh thường đi làm vào buổi chiều nên cô ấy có thời gian quét và lau nhà vào buổi sáng. | Hạnh 通常下午上班，所以早上有時間掃地和拖地。
Ngọc thích trồng cây nên mỗi ngày cô ấy đều tưới cây ở ban công. | Ngọc 喜歡種植物，所以每天都給陽台的植物澆水。`, `
Lan thường về nhà muộn. | Lan 通常很晚回家。
Vì vậy, cô ấy chỉ có thể đổ rác và làm một số việc nhỏ vào buổi tối. | 因此她晚上只能倒垃圾、做一些小事。`, `
Cuối tuần, cả ba cùng giặt quần áo, hút bụi và lau cửa kính. | 週末，三個人一起洗衣服、吸塵、擦玻璃窗。
Sau khi làm xong mọi việc, họ thường cùng nhau nấu một bữa ăn ngon. | 做完所有的事之後，她們常一起煮一頓好吃的。`, `
Tuần đầu tiên, cả ba đôi khi quên những việc mình cần làm. | 第一個星期，三個人有時候會忘記自己該做的事。
Sau đó, Lan viết một bảng công việc và treo lên tường. | 後來 Lan 寫了一張工作表，掛在牆上。
Nhờ vậy, mọi người biết mình cần làm gì và việc sống cùng nhau cũng ngày càng thoải mái hơn. | 這樣一來，大家都知道自己要做什麼，一起生活也越來越自在了。`],
    q: `
C: Tại sao ba người không thể cùng làm việc nhà mỗi ngày? | Vì thời gian đi học và đi làm khác nhau | Vì không thích làm việc nhà ;; Vì sống ở ba nơi khác nhau
C: Hạnh thường làm gì vào buổi sáng? | Quét và lau nhà | Đổ rác ;; Tưới cây
C: Ai là người tưới cây? | Ngọc | Lan ;; Hạnh
C: Tại sao Lan chỉ làm được một số việc nhỏ vào buổi tối? | Vì thường về nhà muộn | Vì phải nấu ăn ;; Vì đi làm vào buổi chiều
C: Sau khi hoàn thành việc nhà vào cuối tuần, họ thường làm gì? | Cùng nhau nấu một bữa ăn ngon | Đi xem phim ;; Đi ăn ở ngoài
C: Lan đã làm gì để giúp mọi người nhớ công việc? | Viết một bảng công việc và treo lên tường | Gọi điện cho mọi người ;; Làm hết mọi việc một mình`,
  },
  speak: `
Trong gia đình em, ai thường làm nhiều việc nhà nhất? | 在你家，誰通常做最多家事？ | Trong gia đình em, …
Em biết làm những công việc nhà nào? | 你會做哪些家事？ | Em biết …
Em không thích làm việc nhà nào nhất? Tại sao? | 你最不喜歡做哪一種家事？為什麼？ | Em không thích … nhất vì …
Em thích quét nhà hay dùng máy hút bụi hơn? | 你比較喜歡掃地還是用吸塵器？ | Em thích … hơn vì …
Em thường phơi quần áo ở đâu? | 你通常在哪裡晾衣服？ | Em thường phơi quần áo ở …
Khi có đồ bị hỏng, em thường tự sửa hay nhờ người khác sửa? | 東西壞掉時，你通常自己修還是請別人修？ | Em thường … vì …
Theo em, trẻ em bao nhiêu tuổi có thể bắt đầu giúp bố mẹ làm việc nhà? | 你覺得小孩幾歲可以開始幫父母做家事？ | Theo em, trẻ em khoảng … tuổi …
Nếu sống cùng bạn bè thì em muốn phân chia công việc nhà như thế nào? | 如果和朋友一起住，你想怎麼分配家事？ | Nếu sống cùng bạn bè thì em muốn …
Có thói quen nào em muốn thay đổi nhưng vẫn chưa thay đổi được không? | 有沒有什麼習慣你想改，但是還沒改掉？ | Em muốn thay đổi … nhưng vẫn chưa …
Nếu mỗi ngày chỉ có 20 phút để học tiếng Việt thì em sẽ học như thế nào? | 如果每天只有 20 分鐘學越南語，你會怎麼學？ | Nếu chỉ có 20 phút thì em sẽ …`,
};

const nhaO = {
  vi: 'Nhà ở và ký túc xá', zh: '房屋與宿舍',
  vocab: [
    { t: '租屋與宿舍', w: `
thuê | 租 | thuê một căn hộ | 租一間公寓
cho thuê | 出租 | cho thuê phòng | 出租房間
chủ nhà | 房東 | hỏi chủ nhà | 問房東
tiền thuê | 租金 | trả tiền thuê | 付租金
tiền cọc | 押金 | đóng tiền cọc | 繳押金
hợp đồng | 合約 | ký hợp đồng | 簽合約
chuyển nhà | 搬家 | sắp chuyển nhà | 快要搬家了
dọn vào | 搬進去 | dọn vào ở | 搬進去住
dọn ra | 搬出去 | dọn ra ngoài | 搬到外面
bạn cùng phòng | 室友 | sống với bạn cùng phòng | 跟室友一起住
hàng xóm | 鄰居 | nói chuyện với hàng xóm | 跟鄰居聊天
lối vào | 入口 | đứng ở lối vào | 站在入口
hành lang | 走廊 | đi qua hành lang | 經過走廊
tầng trệt | 一樓（地面層） | ở tầng trệt | 住在一樓
chỗ để xe | 停車位 | có chỗ để xe | 有停車位` },
    { t: '住處與設備', w: `
phòng trọ | 出租套房
căn hộ | 公寓（一戶）
chung cư | 公寓大樓
tòa nhà | 大樓
thang máy | 電梯
cầu thang bộ | 樓梯（相對於電梯）
sân thượng | 頂樓露臺
tầng hầm | 地下室
nhà vệ sinh chung | 共用廁所
nội thất | 家具、室內設備
tiền điện | 電費
tiền nước | 水費
chìa khóa dự phòng | 備用鑰匙
bảo vệ | 警衛` },
    { t: '租屋補充', w: `
bao gồm | 包含 | bao gồm tiền nước | 包含水費
thời hạn | 期限 | thời hạn sáu tháng | 期限六個月
nơi ở | 住處 | nơi ở mới | 新的住處
đồ đạc | 家當、隨身物品 | nhiều đồ đạc | 很多家當
quyết định | 決定 | quyết định ký hợp đồng | 決定簽合約
tốt nghiệp | 畢業 | sau khi tốt nghiệp | 畢業之後
cãi nhau | 吵架 | chưa bao giờ cãi nhau | 從來沒吵過架
thân thiện | 友善、親切 | khá thân thiện | 滿友善的
hợp lý | 合理 | giá hợp lý | 價格合理
lý tưởng | 理想的 | nơi ở lý tưởng | 理想的住處
đi thẳng | 直走
rẽ trái | 左轉` },
  ],
  grammar: [
    { id: 'thue', t: 'thuê / cho thuê', zh: '租／出租', pat: 'S + thuê + 房間 (+ trong + 時間) ／ 房東 + cho thuê + 房間',
      note: '要住的人用 thuê，房東把房子租給別人用 cho thuê。',
      ex: `
Chị muốn thuê một căn hộ có thể nhìn thấy biển. | 我想租一間看得到海的公寓。
Căn nhà này có ba phòng đang cho thuê. | 這棟房子有三個房間正在出租。`,
      q: `
C: 你是房東，想把空房間租給別人，你說？ | Tôi muốn cho thuê phòng này. | Tôi muốn thuê phòng này. ;; Tôi muốn dọn vào phòng này.
F: Em muốn {thuê} một căn phòng trong sáu tháng. | 我想租一間房間住六個月。 | cho thuê, dọn ra, ký
F: Nếu có vấn đề về máy lạnh, em có thể gọi cho {chủ nhà}. | 冷氣有問題的話，可以打給房東。 | hàng xóm, bảo vệ, bạn cùng phòng
F: Người sống bên cạnh nhà em là {hàng xóm} của em. | 住在我家隔壁的人是我的鄰居。 | chủ nhà, bảo vệ, bạn cùng phòng
F: Em và {bạn cùng phòng} thường chia nhau tiền điện và tiền nước. | 我和室友通常分攤電費和水費。 | chủ nhà, hàng xóm, bảo vệ
T: 我想租一間有自己浴室的房間。 | Em muốn thuê một phòng có phòng tắm riêng. | Em muốn thuê một căn phòng có phòng tắm riêng. ;; Em muốn thuê phòng có phòng tắm riêng. ;; Em muốn thuê một phòng có nhà tắm riêng. ;; Em muốn thuê một phòng có nhà vệ sinh riêng.
T: 我還沒決定要租哪一間房。 | Em vẫn chưa quyết định thuê phòng nào. | Em chưa quyết định thuê phòng nào. ;; Em vẫn chưa quyết định sẽ thuê phòng nào. ;; Em chưa quyết định sẽ thuê phòng nào.
T: 我想找一位生活習慣跟我差不多的室友。 | Em muốn tìm một người bạn cùng phòng có thói quen sống khá giống em. | Em muốn tìm một bạn cùng phòng có thói quen sống khá giống em. ;; Em muốn tìm một người bạn cùng phòng có thói quen sinh hoạt giống em. ;; Em muốn tìm một bạn cùng phòng có thói quen sinh hoạt giống em. ;; Em muốn tìm một người bạn cùng phòng có thói quen sống giống em.` },
    { id: 'coc', t: 'tiền thuê / tiền cọc / hợp đồng', zh: '租金、押金、合約', pat: 'trả + tiền thuê ／ đóng + tiền cọc ／ ký + hợp đồng',
      note: '講義的搭配：租金用 trả（付），押金用 đóng（繳），合約用 ký（簽）。問有沒有包含：có bao gồm … không?',
      ex: `
Nếu em ký hợp đồng một năm thì tiền thuê sẽ rẻ hơn một chút. | 如果你簽一年的合約，租金會便宜一點。
Tiền nước tháng này cao hơn tháng trước khá nhiều. | 這個月的水費比上個月高很多。`,
      q: `
C: 「簽合約」是？ | ký hợp đồng | đóng hợp đồng ;; trả hợp đồng
F: Trước khi nhận chìa khóa, em cần đóng hai triệu đồng {tiền cọc}. | 拿鑰匙之前，要先繳兩百萬越南盾的押金。 | tiền thuê, hợp đồng, nội thất
F: Mỗi tháng chị trả bốn triệu đồng {tiền thuê}. | 我每個月付四百萬越南盾的租金。 | tiền cọc, hợp đồng, chìa khóa
F: Em nên đọc kỹ {hợp đồng} trước khi ký. | 簽之前應該仔細看合約。 | tiền cọc, hành lang, nội thất
T: 這間房子的租金包含水費嗎？ | Tiền thuê nhà này có bao gồm tiền nước không? | Tiền thuê căn nhà này có bao gồm tiền nước không? ;; Tiền thuê của nhà này có bao gồm tiền nước không? ;; Tiền thuê của căn nhà này có bao gồm tiền nước không? ;; Tiền thuê nhà này đã bao gồm tiền nước chưa?
T: 我可以先看看合約嗎？ | Em có thể xem hợp đồng trước không? | Em có thể xem hợp đồng trước được không? ;; Em có thể xem trước hợp đồng không? ;; Em có thể xem trước hợp đồng được không?
T: 如果我只住三個月，需要付多少押金？ | Nếu em chỉ ở ba tháng thì cần đóng bao nhiêu tiền cọc? | Nếu em chỉ ở ba tháng thì em cần đóng bao nhiêu tiền cọc? ;; Nếu em chỉ ở ba tháng thì phải đóng bao nhiêu tiền cọc? ;; Nếu em chỉ sống ba tháng thì cần đóng bao nhiêu tiền cọc? ;; Nếu em chỉ thuê ba tháng thì cần đóng bao nhiêu tiền cọc? ;; Nếu em chỉ ở ba tháng thì cần trả bao nhiêu tiền cọc?
T: 簽合約之前，我想再看一次房間。 | Trước khi ký hợp đồng, em muốn xem lại phòng một lần nữa. | Trước khi ký hợp đồng, em muốn xem lại phòng. ;; Trước khi ký hợp đồng, em muốn xem phòng một lần nữa. ;; Trước khi ký hợp đồng, em muốn xem lại căn phòng một lần nữa. ;; Em muốn xem lại phòng một lần nữa trước khi ký hợp đồng.` },
    { id: 'don', t: 'dọn vào / dọn ra / chuyển nhà', zh: '搬進去／搬出去／搬家', pat: 'dọn vào ↔ dọn ra ／ chuyển nhà + vì + 原因',
      note: 'vào 是「進」，ra 是「出」。chuyển nhà 說「搬家」這整件事。「某個時間才……」用 mới。',
      ex: `
Nếu em muốn dọn ra thì nhớ báo cho chị trước một tháng nhé! | 如果你想搬出去，記得提前一個月告訴我喔！
Trước khi dọn vào, em có thể nhờ chủ nhà sửa lại cửa sổ. | 搬進去之前，你可以請房東把窗戶修好。`,
      q: `
F: Phòng đã chuẩn bị xong nên em có thể {dọn vào} từ ngày mai. | 房間準備好了，你明天就可以搬進去。 | dọn ra, cho thuê, rẽ trái
F: Chị đã tìm được nơi ở mới và sẽ {dọn ra} vào tuần sau. | 我找到新的住處了，下個星期會搬出去。 | dọn vào, cho thuê, đi thẳng
T: 我下個星期才可以搬進去。 | Tuần sau em mới có thể dọn vào. | Tuần sau em mới dọn vào được. ;; Đến tuần sau em mới có thể dọn vào. ;; Tuần sau em mới có thể dọn vào ở.
T: 我想搬家，因為現在住的地方離公司太遠。 | Em muốn chuyển nhà vì nơi ở hiện tại quá xa công ty. | Em muốn chuyển nhà vì nơi ở hiện tại cách công ty quá xa. ;; Em muốn chuyển nhà vì chỗ ở hiện tại quá xa công ty. ;; Em muốn chuyển nhà vì nơi em đang ở quá xa công ty. ;; Em muốn chuyển nhà vì nơi em đang sống quá xa công ty. ;; Em muốn chuyển nhà vì chỗ ở hiện tại cách công ty quá xa.` },
    { id: 'tang', t: 'tầng trệt / lầu 1 / tầng 1', zh: '樓層：南北算法不同', pat: '南部：tầng trệt → lầu 1 → lầu 2 ／ 北部：tầng 1 → tầng 2 → tầng 3',
      note: '南部把地面那層叫 tầng trệt，往上一層才是 lầu 1，等於台灣的二樓。北部把地面那層叫 tầng 1，算法跟台灣一樣。\n租房或問路時，最好先確認這棟大樓怎麼算。',
      ex: `
Chỗ để xe ở tầng trệt chỉ dành cho những người sống trong tòa nhà. | 一樓的停車位只給住在大樓裡的人。
Phòng này ở lầu 2. | 這間房在三樓。（南部說法）
Phòng này ở tầng 2. | 這間房在二樓。（北部說法）`,
      q: `
C: 在胡志明市，朋友說「Em ở lầu 1」，是台灣說的幾樓？ | 二樓 | 一樓 ;; 三樓
C: 南部說的「lầu 3」是台灣說的幾樓？ | 四樓 | 三樓 ;; 二樓
C: 在河內，「tầng 1」通常是哪一層？ | 地面那一層 | 往上一層 ;; 地下室
C: 「地下室」是？ | tầng hầm | tầng trệt ;; sân thượng ;; hành lang
O: chỗ để xe / ở / tầng trệt | 停車位在一樓。` },
    { id: 'toanha', t: 'hành lang / lối vào / thang máy / sân thượng', zh: '大樓裡的地方', pat: 'ở + 地點 ／ đi bằng + thang máy ／ lên + sân thượng',
      note: '搭電梯是 đi bằng thang máy 或 đi thang máy，走樓梯是 đi cầu thang bộ。上頂樓用 lên（上去）。',
      ex: `
Từ lối vào, em đi thẳng rồi rẽ trái là thấy thang máy. | 從入口直走再左轉，就會看到電梯。
Mỗi tầng đều có một nhà vệ sinh chung ở cuối hành lang. | 每層樓的走廊盡頭都有一間共用廁所。`,
      q: `
F: Không nên để quá nhiều đồ ở ngoài {hành lang} vì mọi người cần đi qua. | 走廊上不該放太多東西，因為大家要經過。 | sân thượng, thang máy, hợp đồng
F: Em đang đứng ở {lối vào} của tòa nhà nhưng không thấy bảo vệ. | 我站在大樓的入口，但是沒看到警衛。 | sân thượng, hành lang, chỗ để xe
F: Chung cư này không có {chỗ để xe} cho khách. | 這棟公寓大樓沒有給客人的停車位。 | lối vào, hành lang, thang máy
F: Chị sống ở tầng tám nên thường đi bằng {thang máy}. | 我住八樓，所以通常搭電梯。 | hành lang, lối vào, sân thượng
F: Buổi tối mọi người thường lên {sân thượng} để ngắm thành phố. | 晚上大家常上頂樓露臺看城市。 | tầng hầm, lối vào, thang máy
T: 這棟大樓沒有電梯，所以每天都要走樓梯。 | Tòa nhà này không có thang máy nên ngày nào cũng phải đi cầu thang bộ. | Tòa nhà này không có thang máy nên mỗi ngày đều phải đi cầu thang bộ. ;; Tòa nhà này không có thang máy nên ngày nào cũng phải đi thang bộ. ;; Tòa nhà này không có thang máy nên mỗi ngày đều phải đi thang bộ. ;; Tòa nhà này không có thang máy nên ngày nào cũng phải đi cầu thang. ;; Tòa nhà này không có thang máy nên mỗi ngày đều phải đi cầu thang.
T: 這裡的停車位夠大嗎？ | Chỗ để xe ở đây có đủ lớn không? | Chỗ để xe ở đây có đủ rộng không? ;; Chỗ để xe ở đây có đủ to không? ;; Chỗ để xe ở đây đủ lớn không?
T: 你可以在入口等我嗎？ | Bạn có thể đợi mình ở lối vào không? | Bạn có thể đợi mình ở lối vào được không? ;; Bạn có thể chờ mình ở lối vào không? ;; Bạn có thể chờ mình ở lối vào được không?
T: 我們可以在頂樓露臺晾衣服嗎？ | Chúng tôi có thể phơi quần áo trên sân thượng không? | Chúng em có thể phơi quần áo trên sân thượng không? ;; Chúng ta có thể phơi quần áo trên sân thượng không? ;; Chúng tôi có thể phơi quần áo ở sân thượng không? ;; Chúng em có thể phơi quần áo ở sân thượng không? ;; Chúng ta có thể phơi quần áo ở sân thượng không? ;; Chúng tôi có thể phơi quần áo trên sân thượng được không? ;; Chúng em có thể phơi quần áo trên sân thượng được không?` },
    { id: 'hoithue', t: 'Đặt câu hỏi: thuê nhà', zh: '看回答，想問題（租屋）', pat: 'bao nhiêu ／ mấy tháng / bao lâu ／ tầng mấy ／ có … không ／ khi nào ／ cùng ai',
      note: '看房時最常問的幾句。金額問 bao nhiêu，樓層問 tầng mấy，期限問 bao lâu。',
      ex: `
Em muốn hỏi xem có thể thuê căn hộ này theo tuần được không. | 我想問可不可以按週租這間公寓。
Bạn có biết số điện thoại của chủ nhà không? | 你知道房東的電話號碼嗎？`,
      q: `
C: 回答是「Tiền thuê là ba triệu rưỡi một tháng.」，問題是？ | Tiền thuê một tháng là bao nhiêu? | Khi nào em trả tiền thuê? ;; Hợp đồng có thời hạn bao lâu?
C: 回答是「Em cần đóng tiền cọc một tháng.」，問題是？ | Em cần đóng tiền cọc mấy tháng? | Em muốn thuê mấy phòng? ;; Em dọn vào tháng mấy?
C: 回答是「Hợp đồng có thời hạn sáu tháng.」，問題是？ | Hợp đồng có thời hạn bao lâu? | Khi nào ký hợp đồng? ;; Tiền cọc là bao nhiêu?
C: 回答是「Phòng này ở tầng ba.」，問題是？ | Phòng này ở tầng mấy? | Tòa nhà này có mấy tầng? ;; Phòng này có thang máy không?
C: 回答是「Có, nhưng chỗ để xe khá nhỏ.」，問題是？ | Ở đây có chỗ để xe không? | Chỗ để xe ở đâu? ;; Em đi làm bằng gì?
C: 回答是「Em có thể dọn vào từ ngày 15.」，問題是？ | Khi nào em có thể dọn vào? | Khi nào em phải dọn ra? ;; Em sẽ ở bao lâu?
C: 回答是「Không, tiền điện chưa bao gồm trong tiền thuê.」，問題是？ | Tiền thuê có bao gồm tiền điện không? | Tiền điện tháng này bao nhiêu? ;; Tiền thuê có bao gồm nội thất không?
C: 回答是「Em sẽ sống cùng hai người bạn.」，問題是？ | Em sẽ sống cùng ai? | Em sẽ sống ở đâu? ;; Em sẽ sống ở đó bao lâu?
C: 回答是「Vì nơi ở hiện tại quá xa công ty.」，問題是？ | Tại sao em muốn chuyển nhà? | Khi nào em chuyển nhà? ;; Công ty của em ở đâu?
T: 你知道房東的電話號碼嗎？ | Bạn có biết số điện thoại của chủ nhà không? | Bạn có biết số điện thoại chủ nhà không? ;; Bạn biết số điện thoại của chủ nhà không?
T: 我想問鄰居附近有沒有便利商店。 | Em muốn hỏi hàng xóm xem gần đây có cửa hàng tiện lợi không. | Em muốn hỏi hàng xóm gần đây có cửa hàng tiện lợi không. ;; Em muốn hỏi hàng xóm xem ở gần đây có cửa hàng tiện lợi không. ;; Em muốn hỏi hàng xóm xem gần đây có cửa hàng tiện lợi nào không.` },
    { id: 'onthue', t: 'Ôn tập 2', zh: '綜合複習：副詞與日常動作', pat: 'mặc dù … nhưng vẫn ／ trong khi ／ đột nhiên nhớ ra ／ càng ngày càng',
      note: 'càng ngày càng 和 ngày càng 一樣是「越來越」。「趁……的時候」可以說 trong khi，或 tranh thủ lúc。',
      ex: `
Càng ngày chị càng thích cuộc sống ở đây. | 我越來越喜歡這裡的生活。
Chị muốn tranh thủ lúc có nắng để phơi mấy cái khăn. | 我想趁有太陽的時候晾幾條毛巾。
Em nhớ lấy chăn vào trước khi trời tối nhé! | 天黑之前記得把棉被收進來喔！`,
      q: `
F: Em đừng vội, cửa hàng {vẫn còn} mở cửa. | 別急，店還開著。 | vẫn chưa, đột nhiên, ít nhất
F: Bố chị {hầu như} không bao giờ mua đồ trên mạng. | 我爸幾乎從來不在網路上買東西。 | dần dần, khoảng, ngay
F: Chị đã thử làm món này ba lần nhưng {vẫn chưa} hài lòng. | 這道菜我試做了三次，還是不滿意。 | luôn, ngày càng, ngay
F: Em hơi {ngại} khi phải nhờ những người không quen giúp đỡ. | 要請不熟的人幫忙，我有點不好意思。 | háo hức, yên tâm, hài lòng
T: 雖然今天沒有課，但我還是很早就起床了。 | Mặc dù hôm nay không có lớp nhưng em vẫn dậy rất sớm. | Tuy hôm nay không có lớp nhưng em vẫn dậy rất sớm. ;; Mặc dù hôm nay không có tiết học nhưng em vẫn dậy rất sớm. ;; Mặc dù hôm nay không phải đi học nhưng em vẫn dậy rất sớm. ;; Mặc dù hôm nay không có lớp học nhưng em vẫn dậy rất sớm.
T: 我希望每個月至少可以讀完一本書。 | Em hy vọng mỗi tháng có thể đọc xong ít nhất một quyển sách. | Em hy vọng có thể đọc xong ít nhất một quyển sách mỗi tháng. ;; Em hy vọng mỗi tháng có thể đọc xong ít nhất một cuốn sách. ;; Em hy vọng mỗi tháng có thể đọc hết ít nhất một quyển sách.
T: 我突然想到冰箱裡還有昨天買的水果。 | Em đột nhiên nhớ ra trong tủ lạnh vẫn còn trái cây mua hôm qua. | Em đột nhiên nhớ ra trong tủ lạnh còn trái cây mua hôm qua. ;; Em đột nhiên nhớ ra trong tủ lạnh vẫn còn hoa quả mua hôm qua. ;; Đột nhiên em nhớ ra trong tủ lạnh vẫn còn trái cây mua hôm qua. ;; Em đột nhiên nhớ ra trong tủ lạnh vẫn còn trái cây em mua hôm qua.
T: 我想把這張舊照片掛在客廳的牆上。 | Em muốn treo bức ảnh cũ này trên tường phòng khách. | Em muốn treo tấm ảnh cũ này trên tường phòng khách. ;; Em muốn treo bức ảnh cũ này lên tường phòng khách. ;; Em muốn treo tấm ảnh cũ này lên tường phòng khách. ;; Em muốn treo bức ảnh cũ này trên tường của phòng khách. ;; Em muốn treo bức ảnh cũ này ở trên tường phòng khách.` },
  ],
  listen: `
Chủ nhà nói tiền thuê sẽ không thay đổi trong sáu tháng tới. | 房東說接下來六個月租金不會變。
Nếu em muốn dọn ra thì nhớ báo cho chị trước một tháng nhé! | 如果你想搬出去，記得提前一個月告訴我喔！
Chị đang tìm người thuê căn phòng ở cuối hành lang. | 我正在找人租走廊盡頭的那間房。
Em có thể lấy chìa khóa dự phòng ở chỗ bảo vệ. | 你可以到警衛那裡拿備用鑰匙。
Hôm qua có một gia đình mới chuyển đến sống ở tầng trên. | 昨天有一家人剛搬到樓上住。
Tiền nước tháng này cao hơn tháng trước khá nhiều. | 這個月的水費比上個月高很多。
Chị muốn thuê một căn hộ có thể nhìn thấy biển. | 我想租一間看得到海的公寓。
Trước khi dọn vào, em có thể nhờ chủ nhà sửa lại cửa sổ. | 搬進去之前，你可以請房東把窗戶修好。
Chỗ để xe ở tầng trệt chỉ dành cho những người sống trong tòa nhà. | 一樓的停車位只給住在大樓裡的人。
Chị đã sống cùng người bạn này gần ba năm mà chưa bao giờ cãi nhau. | 我和這個朋友一起住了快三年，從來沒吵過架。
Nếu em ký hợp đồng một năm thì tiền thuê sẽ rẻ hơn một chút. | 如果你簽一年的合約，租金會便宜一點。
Mỗi tầng đều có một nhà vệ sinh chung ở cuối hành lang. | 每層樓的走廊盡頭都有一間共用廁所。
Hàng xóm vừa mang cho chị một ít trái cây. | 鄰居剛拿了一些水果給我。
Em nhớ kiểm tra tất cả nội thất trước khi nhận phòng nhé! | 交屋之前記得檢查所有的家具喔！
Từ lối vào, em đi thẳng rồi rẽ trái là thấy thang máy. | 從入口直走再左轉，就會看到電梯。`,
  reading: {
    vi: 'Căn phòng đầu tiên của Nam', zh: 'Nam 的第一間租屋',
    p: [`
Sau khi tốt nghiệp đại học, Nam tìm được một công việc ở Đà Nẵng. | 大學畢業後，Nam 在峴港找到一份工作。
Vì nhà của bố mẹ ở khá xa nên Nam quyết định thuê một căn phòng gần công ty. | 因為爸媽家很遠，Nam 決定在公司附近租一間房。`, `
Lúc đầu, Nam tìm được một phòng có tiền thuê rất rẻ. | 一開始，Nam 找到一間租金很便宜的房間。
Tuy nhiên, phòng nằm ở tầng năm của một tòa nhà không có thang máy. | 不過，房間在一棟沒有電梯的大樓的五樓。
Nam có nhiều sách và đồ đạc nên cảm thấy khá bất tiện. | Nam 的書和家當很多，所以覺得很不方便。`, `
Sau đó, một người bạn giới thiệu cho Nam một căn hộ nhỏ. | 後來，一個朋友介紹給 Nam 一間小公寓。
Tiền thuê cao hơn phòng trước một triệu đồng mỗi tháng, nhưng căn hộ có đầy đủ nội thất, có chỗ để xe và chỉ cách công ty mười phút đi bộ. | 租金每個月比前一間貴一百萬越南盾，但是家具齊全、有停車位，走路到公司只要十分鐘。`, `
Nam đến xem phòng vào thứ Bảy. | Nam 星期六去看房。
Sau khi nói chuyện với chủ nhà và kiểm tra mọi thứ, Nam quyết định ký hợp đồng sáu tháng. | 跟房東談過、檢查完所有東西之後，Nam 決定簽六個月的合約。`, `
Ngày Nam dọn vào, một người hàng xóm đã giúp Nam mang đồ lên phòng. | Nam 搬進去那天，一位鄰居幫他把東西搬上樓。
Nam rất bất ngờ vì mọi người ở đây khá thân thiện. | Nam 很驚訝，因為這裡的人都滿親切的。`, `
Bây giờ, Nam đã sống ở đó được bốn tháng. | 現在 Nam 已經在那裡住了四個月。
Anh ấy rất hài lòng với nơi ở mới và muốn tiếp tục thuê thêm một năm. | 他對新住處很滿意，想再續租一年。`],
    q: `
C: Tại sao Nam muốn thuê phòng gần công ty? | Vì nhà của bố mẹ khá xa | Vì tiền thuê rất rẻ ;; Vì muốn sống cùng bạn
C: Căn phòng đầu tiên có điểm gì bất tiện? | Ở tầng năm nhưng không có thang máy | Tiền thuê quá cao ;; Không có cửa sổ
C: Ai giới thiệu căn hộ thứ hai cho Nam? | Một người bạn | Chủ nhà ;; Một người hàng xóm
C: Từ căn hộ đến công ty mất bao lâu? | Mười phút đi bộ | Mười phút đi xe ;; Nửa tiếng đi bộ
C: Nam làm gì trước khi ký hợp đồng? | Nói chuyện với chủ nhà và kiểm tra mọi thứ | Mua thêm nội thất ;; Mang đồ lên phòng
C: Tại sao Nam muốn tiếp tục thuê căn hộ này? | Vì rất hài lòng với nơi ở mới | Vì chủ nhà giảm tiền thuê ;; Vì chưa tìm được công việc mới`,
  },
  speak: `
Em đã từng sống ở bao nhiêu nơi khác nhau? | 你曾經住過幾個不同的地方？ | Em đã từng sống ở …
Khi tìm nơi ở mới, em quan tâm đến điều gì nhất? | 找新住處時，你最在意什麼？ | Em quan tâm nhất đến … vì …
Em thích thuê phòng có sẵn nội thất hay tự mua nội thất? | 你喜歡租有家具的房間，還是自己買家具？ | Em thích … hơn vì …
Em thích sống ở tầng cao hay tầng thấp? Tại sao? | 你喜歡住高樓層還是低樓層？為什麼？ | Em thích sống ở tầng … vì …
Em nghĩ một người bạn cùng phòng tốt cần có những thói quen gì? | 你覺得好的室友需要有哪些生活習慣？ | Em nghĩ một người bạn cùng phòng tốt cần …
Theo em, tiền thuê nhà bao nhiêu là hợp lý đối với sinh viên? | 你覺得對學生來說，多少房租才合理？ | Theo em, khoảng … là hợp lý vì …
Nếu chủ nhà không cho nuôi mèo thì em sẽ làm gì? | 如果房東不允許養貓，你會怎麼辦？ | Nếu chủ nhà không cho nuôi mèo thì em sẽ …
Em muốn thay đổi điều gì ở nơi mình đang sống? | 你想改變目前住處的哪些地方？ | Em muốn thay đổi …
Em muốn sống một mình hay có bạn cùng phòng? | 你想一個人住還是有室友？ | Em muốn … vì …
Có điều gì em không thể chấp nhận ở nơi mình sống? | 住的地方有什麼是你不能接受的？ | Em không thể chấp nhận …`,
};

export default {
  n: 9, date: '2026/12/31', vi: 'Việc nhà · Nhà ở và ký túc xá', zh: '家事、房屋與宿舍',
  goal: '會說做家事的動作和順序，也會看房、問租金和押金、說自己住的地方。',
  parts: [viecNha, nhaO],
};
