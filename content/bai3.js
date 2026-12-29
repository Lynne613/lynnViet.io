export default {
  n: 3, date: '2026/12/03', vi: 'Vì… nên…', zh: '說原因與結果，也／都',
  goal: '用 vì…nên… 說明原因，分清楚 cũng 和 đều。',
  vocab: [
    { t: '情緒與狀態', w: `
vui | 開心
buồn | 難過
mệt | 累
đói | 肚子餓
khát | 口渴
buồn ngủ | 想睡覺
bận | 忙
rảnh | 有空
lo lắng | 擔心、焦慮
căng thẳng | 緊張、有壓力
khỏe | 健康、有精神
ốm / bị bệnh | 生病（南部常說 bị bệnh）` },
    { t: '日常活動', w: `
thức khuya | 熬夜
dậy sớm | 早起
dậy muộn | 晚起
đi ngủ | 去睡覺
nghỉ ngơi | 休息
đi làm | 去上班
tan làm | 下班
tăng ca | 加班
đi học | 去上課
tập thể dục | 運動
đi chơi | 出去玩
ăn sáng | 吃早餐
về nhà | 回家
tắm | 洗澡` },
    { t: '天氣與生活情況', w: `
trời mưa | 下雨
trời nắng | 出太陽
trời lạnh | 天氣冷
trời nóng | 天氣熱
kẹt xe | 塞車
đến muộn / đến trễ | 遲到
hết tiền | 沒錢了
có việc | 有事
công ty | 公司
đồng nghiệp | 同事
đường | 道路
phải | 必須
bận rộn | 忙碌` },
    { t: '課堂用語', w: `
Trời ơi, tiếng Việt khó quá! | 天啊，越南語太難了！
Tạm biệt! | 再見！
cứu mạng | 救命
không làm gì | 沒做什麼
trên giường | 在床上` },
  ],
  grammar: [
    { id: 'cungdeu', t: 'cũng / đều', zh: '也／都', pat: 'A … , B cũng … → A và B đều …',
      note: 'cũng 是補充「另一個也一樣」；đều 是把前面提到的全部收在一起說「都」。兩個都放在動詞或形容詞前面。',
      ex: `
Tôi thích phở. Lan cũng thích phở. | 我喜歡河粉，Lan 也喜歡河粉。
Tôi và Lan đều thích phở. | 我和 Lan 都喜歡河粉。
Áo này đẹp. Áo kia cũng đẹp. | 這件衣服漂亮，那件也漂亮。
Hai chiếc áo đều đẹp. | 兩件衣服都漂亮。`,
      q: `
F: Tôi thích uống trà sữa, em gái tôi {cũng} thích uống trà sữa. | 我喜歡喝奶茶，我妹妹也喜歡喝奶茶。 | đều, chỉ, sắp
F: Anh ấy và chị ấy {đều} là người Việt Nam. | 他和她都是越南人。 | cũng, chỉ, hơn
C: Anh tôi cao. Em tôi cũng cao. 合成一句是？ | Anh và em tôi đều cao. | Anh và em tôi cao đều. ;; Đều anh và em tôi cao. | đều 放在形容詞 cao 前面。
T: 我和妹妹都喜歡喝奶茶。 | Tôi và em gái đều thích uống trà sữa. | Tôi và em gái tôi đều thích uống trà sữa.` },
    { id: 'vinen', t: 'Vì… nên…', zh: '因為……所以……', pat: 'Vì + 原因, nên + 結果',
      note: 'vì 也可以說成 bởi vì、tại vì；nên 也可以說 cho nên。前後主詞相同時，可以省略其中一個：Vì mệt nên tôi đi ngủ sớm. 主詞不同就要保留。',
      ex: `
Vì trời mưa nên tôi ở nhà. | 因為下雨，所以我待在家裡。
Vì tôi đói nên tôi ăn cơm. | 因為我肚子餓，所以我吃飯。
Vì mệt nên tôi đi ngủ sớm. | 因為很累，所以我早睡。
Vì mẹ tôi bị bệnh nên tôi không đi chơi. | 因為我媽媽生病了，所以我沒有出去玩。
Trời mưa nên tôi ở nhà. | 下雨，所以我待在家裡。`,
      q: `
F: {Vì} hôm qua tôi thức khuya {nên} hôm nay tôi rất mệt. | 因為昨天熬夜，所以今天我很累。 | thì, đều
O: vì / kẹt xe / nên / anh ấy / đến muộn | 因為塞車，所以他遲到了。
O: vì / tôi / chưa / ăn cơm / nên / tôi / rất / đói | 因為我還沒吃飯，所以我很餓。
O: vì / tôi / thích / Việt Nam / nên / tôi / học / tiếng Việt | 因為我喜歡越南，所以我學越南語。
O: vì / tôi / đang / làm việc / nên / tôi / không / rảnh | 因為我正在工作，所以我沒空。
X: Vì tôi đói [vì] tôi ăn cơm. | Vì tôi đói nên tôi ăn cơm. | 結果前面用 nên。
X: Vì tôi chưa ăn cơm nên tôi [không] đói. | Vì tôi chưa ăn cơm nên tôi đói. | 還沒吃飯應該會餓，所以拿掉 không。
X: [Tôi vì] trời mưa nên ở nhà tôi. | Vì trời mưa nên tôi ở nhà. | vì 要放在整個原因的最前面。
T: 因為塞車，所以我遲到了。 | Vì kẹt xe nên tôi đến trễ. | Vì kẹt xe nên tôi đến muộn.
T: 因為我很忙，所以我沒有時間。 | Vì tôi bận nên không có thời gian. | Vì tôi bận nên tôi không có thời gian. ;; Vì tôi rất bận nên tôi không có thời gian.
T: 因為明天我有空，所以我會出去玩。 | Vì ngày mai tôi rảnh nên tôi sẽ đi chơi.` },
    { id: 'bvia', t: '結果 + vì + 原因', zh: '先說結果，再說原因', pat: 'S + V/Adj + vì + 原因',
      note: '像中文的「我待在家，因為下雨」。這時候不需要 nên。',
      ex: `
Tôi ở nhà vì trời mưa. | 我待在家，因為下雨。
Tôi học tiếng Việt vì tôi thích Việt Nam. | 我學越南語，因為我喜歡越南。
Tôi không đi chơi vì tôi bận. | 我沒有出去玩，因為我很忙。`,
      q: `
O: tôi / không đi chơi / vì / tôi / bận | 我沒有出去玩，因為我很忙。
X: Tôi không đi chơi [nên] tôi bận. | Tôi không đi chơi vì tôi bận. | 「忙」是原因，前面要用 vì。
F: Tôi thường đi ngủ sớm {vì} tôi muốn dậy sớm. | 我通常早睡，因為我想早起。 | nên, đều, cũng
T: 我學越南語，因為我喜歡越南。 | Tôi học tiếng Việt vì tôi thích Việt Nam. | Tôi học tiếng Việt vì thích Việt Nam.
T: 我不想喝咖啡，因為我想早點睡。 | Tôi không muốn uống cà phê vì tôi muốn ngủ sớm. | Tôi không muốn uống cà phê vì muốn ngủ sớm. ;; Tôi không muốn uống cà phê vì tôi muốn đi ngủ sớm.` },
    { id: 'taisao', t: 'Tại sao…? / Sao… vậy?', zh: '問「為什麼」', pat: 'Tại sao + S + V? ／ Sao + S + Adj + vậy?',
      note: 'tại sao 放在句首。口語常簡短成 sao，句尾加 vậy。',
      ex: `
Tại sao bạn không ăn cơm? | 你為什麼不吃飯？
Sao bạn buồn vậy? | 你怎麼這麼難過？
Sao hôm nay bạn vui vậy? | 你今天怎麼這麼開心？`,
      q: `
O: tại sao / bạn / không / ăn cơm | 你為什麼不吃飯？
O: sao / bạn / buồn / vậy | 你怎麼這麼難過？
X: Tại sao [nên] bạn mệt? | Tại sao bạn mệt? | 問原因不需要 nên。
T: 你為什麼不想出去玩？ | Tại sao bạn không muốn đi chơi? | Sao bạn không muốn đi chơi?` },
    { id: 'on3', t: 'đang · sắp · chưa · rồi · chỉ…thôi', zh: '複習：時間與範圍小詞', pat: 'đang 正在 ／ sắp 快要 ／ chưa 還沒 ／ rồi 已經 ／ chỉ…thôi 只……而已',
      note: '這些小詞在每一課都會回來。đang、sắp、chưa 放在動詞前，rồi 放在句尾。chưa 放在句尾就是「……了嗎？」。',
      ex: `
Tôi đang học tiếng Việt. | 我正在學越南語。
Bạn ăn cơm chưa? | 你吃飯了嗎？
Tôi ăn cơm rồi. | 我吃過飯了。
Hôm nay tôi chỉ muốn ở nhà thôi. | 今天我只想待在家而已。`,
      q: `
F: Tôi {đang} học tiếng Việt. | 我正在學越南語。 | chưa, bằng, của
F: Bạn ăn cơm {chưa}? | 你吃飯了嗎？ | sắp, đều, đang
F: Ngày mai Lan đi Đà Nẵng. Lan {sắp} đi du lịch rồi. | 明天 Lan 去峴港，她快要去旅行了。 | chưa, chỉ, bằng
F: Hôm nay tôi {chỉ} muốn ở nhà thôi. | 今天我只想待在家而已。 | đều, sắp, hơn
F: Đây là điện thoại {của} ai? | 這是誰的手機？ | là, cũng, bằng
T: 我只想待在家裡而已。 | Tôi chỉ muốn ở nhà thôi.
T: 桌上有什麼？ | Trên bàn có gì?
T: 我覺得這道菜很好吃，但是有一點辣。 | Tôi thấy món này rất ngon nhưng hơi cay.` },
  ],
  listen: `
Vì hôm qua tôi thức khuya nên hôm nay tôi rất mệt. | 因為昨天熬夜，所以今天我很累。
Tôi không đi chơi vì trời đang mưa. | 我沒有出去玩，因為正在下雨。
Tại sao bạn không uống cà phê? | 你為什麼不喝咖啡？
Tôi không mua cái áo này vì nó hơi mắc. | 我不買這件衣服，因為有點貴。
Vì ngày mai tôi rảnh nên tôi sẽ đi chơi với bạn. | 因為明天我有空，所以我會跟朋友出去玩。
Tôi thường đi ngủ sớm vì tôi muốn dậy sớm. | 我通常早睡，因為我想早起。
Vì tôi thích đồ ăn Việt Nam nên tôi thường ăn phở. | 因為我喜歡越南菜，所以我常吃河粉。
Vì cái phòng này rộng hơn nên tôi thích cái phòng này hơn. | 因為這個房間比較大，所以我比較喜歡這個房間。`,
  reading: {
    vi: 'Một ngày bận rộn', zh: '忙碌的一天',
    p: [`
Hôm qua tôi rất bận. | 昨天我很忙。
Buổi sáng tôi dậy lúc 7 giờ. | 早上我七點起床。
Vì tôi dậy muộn nên tôi không ăn sáng. | 因為我晚起，所以沒有吃早餐。`, `
Tôi đi làm lúc 8 giờ. | 我八點去上班。
Vì kẹt xe nên tôi đến công ty muộn. | 因為塞車，所以我上班遲到了。
Buổi trưa tôi ăn cơm với đồng nghiệp. | 中午我跟同事吃飯。
Vì tôi rất đói nên tôi ăn nhiều cơm. | 因為我很餓，所以吃了很多飯。`, `
Hôm qua tôi tăng ca đến 8 giờ tối. | 昨天我加班到晚上八點。
Vì tôi rất mệt nên tôi không đi chơi với bạn. | 因為我很累，所以沒有跟朋友出去玩。
Tôi về nhà lúc 9 giờ tối. | 我晚上九點回到家。
Tôi ăn cơm, tắm và đi ngủ. | 我吃飯、洗澡，然後睡覺。`, `
Hôm nay tôi rất vui vì tôi không phải đi làm. | 今天我很開心，因為不用上班。
Tôi chỉ muốn ở nhà nghỉ ngơi thôi. | 我只想在家休息而已。`],
    q: `
C: Tại sao người này không ăn sáng? | Vì dậy muộn | Vì không đói ;; Vì hết tiền
C: Tại sao người này đến công ty muộn? | Vì kẹt xe | Vì trời mưa ;; Vì bị bệnh
C: Người này tăng ca đến mấy giờ? | 8 giờ tối | 7 giờ tối ;; 9 giờ tối | 晚上九點是回到家的時間。
C: Tại sao hôm nay người này rất vui? | Vì không phải đi làm | Vì được đi chơi với bạn ;; Vì ăn nhiều cơm`,
  },
  speak: `
Hôm nay bạn đã làm gì? | 你今天做了什麼？ | Hôm nay mình đã …
Bạn thường đi ngủ lúc mấy giờ? | 你通常幾點睡覺？ | Mình thường đi ngủ lúc …
Cuối tuần bạn thường làm gì? | 你週末通常做什麼？ | Cuối tuần mình thường …
Bạn thấy tiếng Việt như thế nào? | 你覺得越南語怎麼樣？ | Mình thấy tiếng Việt … vì …`,
};
