/* 相反詞：場景[:參數]|英文|中文|相反的英文|中文|例句|中文|相反的例句|中文　（場景前面有 = 的是「一對的字」，不是相反）
   場景畫在 opp3d.js。改完跑 node ../tools/opp_check.cjs */
window.OPP_DATA = `
lamp|bright|亮亮的|dark|暗暗的|The lamp is on. The room is bright.|電燈開了，房間亮亮的。|The lamp is not on. The room is dark.|電燈沒開，房間暗暗的。
lamp|on|開著|off|關掉|The light is on.|電燈開著。|The light is off.|電燈關掉了。
size|big|大大的|small|小小的|The elephant is big.|大象大大的。|The mouse is small.|老鼠小小的。
size|large|很大的|little|小小的|It is a large elephant.|這是一隻很大的大象。|It is a little mouse.|這是一隻小老鼠。
size|huge|超級大|tiny|超級小|The elephant is huge.|大象超級大。|The mouse is tiny.|老鼠超級小。
tall|tall|高高的|short|矮矮的|The boy is tall.|男孩高高的。|The girl is short.|女孩矮矮的。
long|long|長長的|short|短短的|This pencil is long.|這枝鉛筆長長的。|That pencil is short.|那枝鉛筆短短的。
high|high|高高的|low|低低的|The bird flies high.|鳥飛得高高的。|The bird flies low.|鳥飛得低低的。
hot|hot|燙燙的|cold|冰冰的|The tea is hot.|茶燙燙的。|The juice is cold.|果汁冰冰的。
hot|warm|溫溫的|cool|涼涼的|The tea is warm.|茶溫溫的。|The juice is cool.|果汁涼涼的。
car|new|新新的|old|舊舊的|The car is new.|車子新新的。|The car is old.|車子舊舊的。
age|young|年輕的|old|年老的|The boy is young.|男孩很年輕。|Grandpa is old.|爺爺年紀大了。
age|child|小孩|adult|大人|Tom is a child.|Tom 是小孩。|Grandpa is an adult.|爺爺是大人。
race|fast|快快的|slow|慢慢的|The rabbit is fast.|兔子跑得快。|The turtle is slow.|烏龜走得慢。
race|quick|很快的|slow|慢慢的|The rabbit is quick.|兔子動作很快。|The turtle is slow.|烏龜動作很慢。
mood|happy|開心的|sad|難過的|She is happy.|她很開心。|She is sad.|她很難過。
mood|laugh|笑|cry|哭|We laugh.|我們笑。|The girl starts to cry.|女孩開始哭。
mood|smile|微笑|cry|哭|I smile at you.|我對你微笑。|Don't cry.|不要哭。
apple|good|好的|bad|壞掉的|This apple is good.|這顆蘋果是好的。|This apple is bad.|這顆蘋果壞掉了。
score:100:10|best|最好的|worst|最差的|This is my best score.|這是我最好的成績。|This is my worst score.|這是我最差的成績。
score:90:50|better|比較好|worse|比較差|This score is better.|這個分數比較好。|This score is worse.|這個分數比較差。
score:80:40|pass|及格|fail|不及格|I pass the test.|我考試及格了。|I fail the test.|我考試不及格。
plate|clean|乾淨的|dirty|髒髒的|The plate is clean.|盤子乾乾淨淨。|The plate is dirty.|盤子髒髒的。
glass|full|滿滿的|empty|空空的|The glass is full.|杯子滿滿的。|The glass is empty.|杯子空空的。
glass|much|很多（不能數的）|little|很少（不能數的）|There is much juice.|有很多果汁。|There is little juice.|只有一點點果汁。
belly|hungry|肚子餓|full|吃飽了|He is hungry.|他肚子餓。|He is full.|他吃飽了。
scale|heavy|重重的|light|輕輕的|The stone is heavy.|石頭重重的。|The feather is light.|羽毛輕輕的。
books|thick|厚厚的|thin|薄薄的|This book is thick.|這本書厚厚的。|That book is thin.|那本書薄薄的。
cats|fat|胖胖的|thin|瘦瘦的|This cat is fat.|這隻貓胖胖的。|That cat is thin.|那隻貓瘦瘦的。
lift|strong|很有力氣|weak|沒有力氣|He is strong.|他很有力氣。|He is weak.|他沒有力氣。
drop|hard|硬硬的|soft|軟軟的|The stone is hard.|石頭硬硬的。|The pillow is soft.|枕頭軟軟的。
math|easy|簡單的|difficult|很難的|This question is easy.|這一題很簡單。|This question is difficult.|這一題很難。
math|easy|簡單的|hard|很難的|The math is easy.|數學很簡單。|The math is hard.|數學很難。
rain|dry|乾乾的|wet|濕濕的|I am dry.|我身上乾乾的。|I am wet.|我全身濕濕的。
door|open|打開|close|關上|Open the door.|打開門。|Close the door.|關上門。
lift2|up|往上|down|往下|The balloon goes up.|氣球往上。|The balloon comes down.|氣球往下。
lift2|rise|升高|fall|掉下來|The balloon can rise.|氣球會升高。|The balloon can fall.|氣球會掉下來。
box|in|在裡面|out|在外面|The cat is in the box.|貓在箱子裡。|The cat is out of the box.|貓在箱子外面。
home|inside|在裡面|outside|在外面|The dog is inside.|狗在屋子裡。|The dog is outside.|狗在屋子外面。
table|on|在上面|under|在下面|The cat is on the table.|貓在桌子上。|The cat is under the table.|貓在桌子下面。
bridge|over|在上方|under|在下方|The bird flies over the bridge.|鳥從橋上方飛過。|The bird flies under the bridge.|鳥從橋下方飛過。
sea|above|在上面|below|在下面|The bird is above the water.|鳥在水面上。|The fish is below the water.|魚在水面下。
cake|before|之前|after|之後|This is the cake before lunch.|這是午餐之前的蛋糕。|This is the cake after lunch.|這是午餐之後的蛋糕。
tree|front|前面|behind|在後面|The dog is in front of the tree.|狗在樹的前面。|The dog is behind the tree.|狗在樹的後面。
turn|front|前面|back|後面|This is the front.|這是前面。|This is the back.|這是後面。
arrow|left|左邊|right|右邊|Turn left.|向左轉。|Turn right.|向右轉。
check|right|對的|wrong|錯的|The answer is right.|答案是對的。|The answer is wrong.|答案是錯的。
check|correct|正確的|wrong|錯的|It is correct.|這是正確的。|It is wrong.|這是錯的。
check|true|真的|false|假的|It is true.|這是真的。|It is false.|這是假的。
walk|come|過來|go|過去|Come here.|過來這裡。|Go to school.|去上學。
bus|arrive|到達|leave|離開|The bus will arrive.|公車要到站了。|The bus will leave.|公車要離開了。
doorway|enter|進去|leave|離開|Enter the room.|進去房間。|Leave the room.|離開房間。
cart:1|push|推|pull|拉|Push the box.|推箱子。|Pull the box.|拉箱子。
shop|buy|買|sell|賣|I buy an apple.|我買蘋果。|They sell apples.|他們賣蘋果。
gift|give|給|take|拿|I give you a gift.|我給你禮物。|You take the gift.|你拿走禮物。
gift:book|lend|借給別人|borrow|跟別人借|I lend you a book.|我把書借給你。|You borrow my book.|你跟我借書。
gift:mail|send|寄出|receive|收到|I send a letter.|我寄出一封信。|You receive a letter.|你收到一封信。
light|start|開始|stop|停下來|Green light. Start!|綠燈，出發！|Red light. Stop!|紅燈，停！
run|start|開始|finish|完成|Start the race.|開始比賽。|Finish the race.|跑完比賽。
run|begin|開始|end|結束|The race will begin.|比賽要開始了。|The race will end.|比賽要結束了。
win|win|贏|lose|輸|You win!|你贏了！|I lose. It is OK.|我輸了，沒關係。
find|find|找到|lose|弄丟|I find my ball.|我找到球了。|I lose my ball.|我弄丟球了。
peek|show|露出來|hide|躲起來|The cat shows its face.|貓露出臉。|The cat can hide.|貓會躲起來。
peek|appear|出現|hide|躲起來|The cat will appear.|貓會出現。|The cat will hide.|貓會躲起來。
food|love|很喜歡|hate|很討厭|I love apples.|我很喜歡蘋果。|I hate bugs.|我很討厭蟲。
food|like|喜歡|hate|討厭|I like this apple.|我喜歡這顆蘋果。|I hate this bug.|我討厭這隻蟲。
think|remember|記得|forget|忘記|I remember my key.|我記得帶鑰匙。|I forget my key.|我忘記帶鑰匙。
sit|sit|坐下|stand|站著|Please sit down.|請坐下。|Please stand up.|請站起來。
bed|sleep|睡覺|wake|醒來|I sleep at night.|我晚上睡覺。|I wake up in the morning.|我早上醒來。
talk:?:!|ask|問|answer|回答|I ask a question.|我問問題。|You answer me.|你回答我。
talk:?:!|question|問題|answer|答案|This is a question.|這是問題。|This is an answer.|這是答案。
talk:♪:👂|speak|說|listen|聽|I speak to you.|我對你說話。|You listen to me.|你聽我說話。
talk:ABC:💡|teach|教|learn|學|I teach you English.|我教你英文。|You learn English.|你學英文。
ball|throw|丟|catch|接住|Throw the ball.|丟球。|Catch the ball.|接住球。
put|put|放進去|take|拿出來|Put the apple in the box.|把蘋果放進箱子。|Take the apple out.|把蘋果拿出來。
line|first|第一個|last|最後一個|The dog is first.|狗是第一個。|The cat is last.|貓是最後一個。
line|lead|帶頭|follow|跟著|The dog can lead.|狗會帶頭。|The cats follow.|貓跟著走。
clock:7:9|early|很早|late|太晚了|It is seven. I am early.|七點，我很早到。|It is nine. I am late.|九點，我遲到了。
day|day|白天|night|晚上|It is day.|現在是白天。|It is night.|現在是晚上。
day|sun|太陽|moon|月亮|I see the sun.|我看到太陽。|I see the moon.|我看到月亮。
day|morning|早上|evening|晚上|Good morning!|早安！|Good evening!|晚上好！
season|summer|夏天|winter|冬天|It is summer. It is hot.|夏天，好熱。|It is winter. It is cold.|冬天，好冷。
=two:boy:girl|boy|男生|girl|女生|He is a boy.|他是男生。|She is a girl.|她是女生。
=two:man:woman|man|男人|woman|女人|He is a man.|他是男人。|She is a woman.|她是女人。
=two:boy:girl|brother|哥哥、弟弟|sister|姊姊、妹妹|He is my brother.|他是我哥哥。|She is my sister.|她是我妹妹。
=two:man:woman|father|爸爸|mother|媽媽|He is my father.|他是我爸爸。|She is my mother.|她是我媽媽。
=two:boy:girl|son|兒子|daughter|女兒|He is their son.|他是他們的兒子。|She is their daughter.|她是他們的女兒。
=two:man:woman|uncle|叔叔、舅舅|aunt|阿姨、姑姑|He is my uncle.|他是我叔叔。|She is my aunt.|她是我阿姨。
=two:man:woman|husband|先生|wife|太太|He is her husband.|他是她的先生。|She is his wife.|她是他的太太。
=two:old:granny|grandfather|爺爺|grandmother|奶奶|He is my grandfather.|他是我爺爺。|She is my grandmother.|她是我奶奶。
=two:king:queen|king|國王|queen|皇后|He is a king.|他是國王。|She is a queen.|她是皇后。
money|rich|有錢的|poor|沒有錢的|He is rich.|他很有錢。|He is poor.|他沒有錢。
price|cheap|便宜的|expensive|很貴的|This cup is cheap.|這個杯子很便宜。|This watch is expensive.|這支手錶很貴。
sound|loud|大聲的|quiet|安靜的|The music is loud.|音樂很大聲。|It is quiet now.|現在很安靜。
sound|noisy|很吵的|quiet|安靜的|It is noisy here.|這裡很吵。|Please be quiet.|請安靜。
sound|noisy|很吵的|silent|沒有聲音的|The room is noisy.|房間很吵。|The room is silent.|房間沒有聲音。
flower|beautiful|美美的|ugly|醜醜的|The flower is beautiful.|花美美的。|The old flower is ugly.|枯掉的花醜醜的。
flower|pretty|漂亮的|ugly|醜醜的|What a pretty flower!|好漂亮的花！|The old flower is ugly.|枯掉的花醜醜的。
flower|alive|活著的|dead|死掉的|The flower is alive.|花還活著。|The flower is dead.|花死掉了。
flower|live|活著|die|死掉|Flowers live with water.|花有水就能活著。|Flowers die without water.|花沒有水就會死掉。
far|near|近近的|far|遠遠的|The dog is near.|狗離我近近的。|The dog is far away.|狗離我遠遠的。
far|here|這裡|there|那裡|The dog is here.|狗在這裡。|The dog is there.|狗在那裡。
count:12:2|many|很多（可以數的）|few|很少（可以數的）|There are many apples.|有很多蘋果。|There are few apples.|只有很少的蘋果。
count:10:4|more|比較多|less|比較少|I want more.|我想要多一點。|I want less.|我想要少一點。
count:12:1|most|最多|least|最少|This box has the most.|這一箱最多。|This box has the least.|這一箱最少。
count:12:0|all|全部|none|一個也沒有|All of the apples are here.|全部的蘋果都在這裡。|None of them are here.|一個也沒有。
count:12:0|everything|全部的東西|nothing|什麼都沒有|Everything is in the box.|全部都在箱子裡。|Nothing is in the box.|箱子裡什麼都沒有。
friends|together|在一起|alone|自己一個人|We play together.|我們一起玩。|I am alone.|我自己一個人。
friends|everyone|每個人|nobody|沒有人|Everyone is here.|每個人都在。|Nobody is with me.|沒有人和我在一起。
week:7:0|always|總是（每天）|never|從來不|I always brush my teeth.|我總是刷牙。|I never smoke.|我從來不抽菸。
week:5:1|often|常常|seldom|很少|I often read books.|我常常看書。|I seldom eat candy.|我很少吃糖果。
shape|same|一樣的|different|不一樣的|They are the same.|它們一樣。|They are different.|它們不一樣。
safe|safe|安全的|dangerous|危險的|It is safe here.|這裡很安全。|It is dangerous here.|這裡很危險。
work|busy|忙忙的|free|有空的|Dad is busy.|爸爸很忙。|Dad is free now.|爸爸現在有空。
work|busy|忙忙的|lazy|懶懶的|He is busy today.|他今天很忙。|He is lazy today.|他今天懶懶的。
kind|kind|對人很好|mean|對人很壞|He is kind. He shares.|他對人很好，會分享。|He is mean. He does not share.|他對人不好，不分享。
bug|brave|勇敢的|afraid|害怕的|I am brave.|我很勇敢。|I am afraid.|我很害怕。
sick|healthy|健康的|sick|生病的|She is healthy.|她很健康。|She is sick.|她生病了。
sick|well|身體好|ill|生病的|I feel well.|我身體很好。|I feel ill.|我覺得不舒服。
taste:lemon|sweet|甜甜的|sour|酸酸的|The candy is sweet.|糖果甜甜的。|The lemon is sour.|檸檬酸酸的。
taste:coffee|sweet|甜甜的|bitter|苦苦的|The candy is sweet.|糖果甜甜的。|The coffee is bitter.|咖啡苦苦的。
road|wide|寬寬的|narrow|窄窄的|This road is wide.|這條路寬寬的。|This road is narrow.|這條路窄窄的。
round|round|圓圓的|square|方方的|The clock is round.|時鐘圓圓的。|The box is square.|箱子方方的。
bw|black|黑色的|white|白色的|This cat is black.|這隻貓是黑色的。|That cat is white.|那隻貓是白色的。
compass:0|north|北邊|south|南邊|Go north.|往北走。|Go south.|往南走。
compass:1|east|東邊|west|西邊|The sun rises in the east.|太陽從東邊升起。|The sun sets in the west.|太陽從西邊下山。
ladder|top|最上面|bottom|最下面|The cat is at the top.|貓在最上面。|The cat is at the bottom.|貓在最下面。
dog|head|頭|tail|尾巴|This is the dog's head.|這是狗的頭。|This is the dog's tail.|這是狗的尾巴。
hat|with|有帶著|without|沒有帶|I go out with a hat.|我戴帽子出門。|I go out without a hat.|我沒戴帽子出門。
nod|yes|是、好|no|不是、不要|Yes, please.|好，麻煩你。|No, thank you.|不用，謝謝。
bye|hello|你好|goodbye|再見|Hello! Nice to see you.|你好！很高興見到你。|Goodbye! See you tomorrow.|再見！明天見。
spill|careful|小心的|careless|不小心的|Be careful.|要小心。|He is careless.|他不小心。
sky:rain|sunny|晴天|rainy|下雨天|It is sunny today.|今天是晴天。|It is rainy today.|今天是下雨天。
sky:cloud|sunny|晴天|cloudy|陰天|It is sunny today.|今天是晴天。|It is cloudy today.|今天是陰天。
angry|calm|平靜的|angry|生氣的|He is calm.|他很平靜。|He is angry.|他很生氣。
chair|present|有來|absent|沒有來|Amy is present.|Amy 有來。|Amy is absent.|Amy 沒有來。
tap|save|節省|waste|浪費|Save water.|節省用水。|Don't waste water.|不要浪費水。
bars|increase|變多|decrease|變少|The number will increase.|數字會變多。|The number will decrease.|數字會變少。
blocks|build|蓋起來|break|弄壞|I build a house.|我蓋一間房子。|Don't break it.|不要弄壞它。
blocks|fix|修好|break|弄壞|I can fix it.|我可以修好它。|Don't break it.|不要弄壞它。
blocks|success|成功|fail|失敗|It is a success!|成功了！|It is OK to fail.|失敗也沒關係。
place|city|城市|country|鄉下|I live in the city.|我住在城市。|Grandma lives in the country.|奶奶住在鄉下。
island|land|陸地|sea|海|The house is on land.|房子在陸地上。|The boat is on the sea.|船在海上。
cloud|upload|上傳|download|下載|Upload a photo.|上傳一張照片。|Download a song.|下載一首歌。
date|yesterday|昨天|tomorrow|明天|Yesterday was Monday.|昨天是星期一。|Tomorrow is Wednesday.|明天是星期三。
`;
