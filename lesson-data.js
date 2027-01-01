/* 今日短文（前 85 天，配合「課本常用字優先」的順序）和國中句型 30 個。改完跑 node ../tools/lesson_check.cjs
   短文：@天|英文標題|中文標題；一行一句「圖|英文|中文」；? 開頭是閱讀題「?問題|中文|對的|錯的|錯的|答案在第幾句」
   句型：@名稱|說明|公式（＋ 分開）|錯的寫法|對的寫法；一行一句「英文（[ ] 是空格）|中文|錯的選項／分開|為什麼」 */
window.LESSON_STORY = `
@1|In My Room|在我的房間
👧🛏️|I am Amy, and this is my room.|我是 Amy，這是我的房間。
👦👧|He is my brother, and she is my sister.|他是我弟弟，她是我妹妹。
🎒❓|"What is in your bag?" she asks.|「你的包包裡有什麼？」她問。
⚽|"It is a ball," I say.|「是一顆球。」我說。
😊❓|"Are you happy?" he asks.|「你開心嗎？」他問。
🔴⚽|"Yes! I want to play with the ball."|「開心！我想玩這顆球。」
?What is in the bag?|包包裡有什麼？|A ball.|A book.|A cat.|4
?Who is in the room?|誰在房間裡？|Amy, her brother, and her sister.|Amy and her teacher.|Amy and her dog.|2
?What does Amy want to do?|Amy 想做什麼？|Play with the ball.|Go to bed.|Eat lunch.|6
@2|A Box of Books|一箱書
🏠👦👧|Tom and Amy are at home.|Tom 和 Amy 在家。
📦📚|There is a box of books on the desk.|書桌上有一箱書。
📖❓|"Can we read this book?" Amy asks.|「我們可以看這本書嗎？」Amy 問。
👍|"Yes. It is a good book," Tom says.|「可以，這是一本好書。」Tom 說。
📕📗|"Do you like that book, too?"|「你也喜歡那本書嗎？」
🙅‍♀️📗|"No. I choose this one."|「不喜歡。我選這一本。」
🎧📖|They sit down and listen to the story.|他們坐下來聽故事。
?Where are the books?|書在哪裡？|In a box.|In a car.|Under the bed.|2
?Is it a good book?|這是一本好書嗎？|Yes, it is.|No, it is bad.|They do not say.|4
?What do they do in the end?|他們最後做什麼？|Listen to the story.|Go to school.|Play basketball.|7
@3|A New Teacher|新老師
🌅🏫|It is a nice morning at school.|這是學校裡美好的早晨。
👀👩‍🏫|"Look! Who is she?" Amy asks.|「你看！她是誰？」Amy 問。
👩‍🏫|She is Ms. Lin, a new teacher.|她是林老師，一位新老師。
✏️❓|"How do we write your name?" we ask.|「你的名字怎麼寫？」我們問。
📄🎨|We have some paper, and we make a card for her.|我們有一些紙，我們做一張卡片給她。
🤔|Amy can not answer one question.|Amy 有一題不會回答。
😊|"You will be fine," Ms. Lin says.|「你會沒事的。」林老師說。
?Who is Ms. Lin?|林老師是誰？|A new teacher.|A new student.|A doctor.|3
?What do they make?|他們做了什麼？|A card.|A cake.|A box.|5
?When is it?|這是什麼時候？|In the morning.|At night.|In the evening.|1
@4|The Picture|一張圖片
⏰🛌|I get up at seven today.|我今天七點起床。
🏫⏰|It is time to go to school.|該去上學了。
🧑‍🎓🖼️|A student has a picture.|一個學生有一張圖片。
👨‍👩‍👧‍👦|There are a lot of people in it.|裡面有很多人。
👨❓|"Where is the man?" I ask.|「那個男人在哪裡？」我問。
👧👧🏠|"He is at home," two girls say.|「他在家。」兩個女孩說。
💬🖼️|We talk about the picture.|我們聊這張圖片。
😊|I like it, too.|我也喜歡它。
?When do I get up?|「我」幾點起床？|At seven.|At eight.|At six.|1
?Where is the man?|那個男人在哪裡？|At home.|At school.|In the park.|6
?How many people are in the picture?|圖片裡有多少人？|A lot of people.|Only one.|No people.|4
@5|A New Friend|新朋友
👦✨|One day, a new boy comes to our class.|有一天，一個新來的男生來到我們班。
🏷️|His name is Ben, and he is from Tainan.|他的名字是 Ben，他從台南來。
🏀📖❓|"Do you want to play basketball or read?" I ask.|「你想打籃球還是看書？」我問。
🏀|"Let me play with you," he says.|「讓我跟你一起玩。」他說。
🎉|"Great! Come here. Let's go!"|「太好了！過來，我們走吧！」
👫|Now Ben is my good friend.|現在 Ben 是我的好朋友。
?Where is Ben from?|Ben 從哪裡來？|Tainan.|Taipei.|Japan.|2
?What does Ben want to do?|Ben 想做什麼？|Play basketball.|Read a book.|Go home.|4
?Who is Ben now?|現在 Ben 是誰？|My good friend.|My teacher.|My brother.|6
@6|Grandma's House|奶奶家
👵🏠|Last Sunday, I went to see my grandma.|上星期日，我去看奶奶。
👵😊|She is a nice old woman.|她是一位親切的老太太。
📚1️⃣|She has many books, but I like only one book.|她有很多書，但我只喜歡一本。
🍰3️⃣|"Do you want to eat?" she asked. We had three cakes.|「你想吃東西嗎？」她問。我們吃了三個蛋糕。
📺⚾|"Let's watch a game and talk," she said.|「我們來看比賽、聊聊天吧。」她說。
🏫⏰|"Sorry, I have an English class at four," I said.|「對不起，我四點有英文課。」我說。
?When did I see Grandma?|我什麼時候去看奶奶？|Last Sunday.|Today.|Last Monday.|1
?How many cakes did we have?|我們吃了幾個蛋糕？|Three.|Two.|Ten.|4
?Why can't I watch the game?|為什麼我不能看比賽？|I have a class.|I am sick.|I don't like Grandma.|6
@7|Cooking with Mom|和媽媽煮飯
👧|I am Amy, and I am a big girl now.|我是 Amy，我現在是大女孩了。
🍳📅|Every Saturday, I cook with Mom.|每個星期六，我和媽媽一起煮飯。
🙏|"I need your help, please," Mom says.|「我需要你幫忙，麻煩你。」媽媽說。
👌🍲|"OK!" I take out the pot.|「好！」我把鍋子拿出來。
👉🧂|The salt is on my right.|鹽在我的右邊。
🚗🏠|Then I see Dad's car.|然後我看到爸爸的車。
🏃‍♀️🚪|I run to the door.|我跑到門口。
😋|We are hungry, so we eat a lot.|我們很餓，所以吃了很多。
?When does Amy cook?|Amy 什麼時候煮飯？|Every Saturday.|Every night.|Every Monday.|2
?Who needs help?|誰需要幫忙？|Mom.|Dad.|The teacher.|3
?Why do they eat a lot?|他們為什麼吃很多？|They are hungry.|They are sad.|They are late.|8
@8|A Family Trip|家庭旅行
👩‍🏫❓|"What do you do with your family?" our teacher asks.|「你和家人一起做什麼？」我們老師問。
🎲🌙|"For example, we play games at night," I say.|「例如，我們晚上玩遊戲。」我說。
😊🎤|When I am happy, I sing.|我開心的時候會唱歌。
🧳📅|Next year, we want to take a trip.|明年，我們想去旅行。
💰❓|"How much is it?" Dad asks.|「要多少錢？」爸爸問。
👵❓|"Can Grandma come, too?" I ask.|「奶奶也可以來嗎？」我問。
💡|"Good idea! Do you have any questions?" Mom says.|「好主意！你有任何問題嗎？」媽媽說。
?What do they do at night?|他們晚上做什麼？|Play games.|Take a trip.|Go to school.|2
?When is the trip?|什麼時候去旅行？|Next year.|Tonight.|Next week.|4
?Who may come, too?|誰可能也會來？|Grandma.|The teacher.|A dog.|6
@9|Tom's Pet Dog|Tom 的狗
👦👦🐶|Tom and his brother have a pet dog.|Tom 和他的弟弟有一隻寵物狗。
🏠|Their house is small, but it is very nice.|他們的房子很小，但是很漂亮。
🏀📅|Yesterday, they played basketball.|昨天，他們打籃球。
🐶💨|Their dog always runs after the ball.|他們的狗總是追著球跑。
🥤❓|"Which drink do you want?" Mom asked.|「你們想要哪一種飲料？」媽媽問。
💧🙏|"Water, please. Thank you," Tom said.|「請給我水，謝謝。」Tom 說。
💪|"I know you work hard," Mom said.|「我知道你們很努力。」媽媽說。
?What did they do yesterday?|他們昨天做什麼？|They played basketball.|They went to a zoo.|They read books.|3
?What does the dog always do?|狗總是做什麼？|Run after the ball.|Sleep.|Drink milk.|4
?What does Tom want to drink?|Tom 想喝什麼？|Water.|Juice.|Tea.|6
@10|A Cool Weekend|涼爽的週末
📅🍃|It is the weekend, and it is cool today.|今天是週末，天氣很涼爽。
🌳👨‍👩‍👧|In the afternoon, we all go to the park.|下午，我們全部都去公園。
🏠5️⃣|After that, we go home at five.|之後，我們五點回家。
🍳|First, I help Mom in the kitchen.|首先，我在廚房幫媽媽。
🍽️🌆|We have dinner in the evening.|我們晚上吃晚餐。
📖🛏️|Then I find a book in my room.|然後我在房間裡找到一本書。
❤️📖|I love the story.|我很愛這個故事。
?Where do they go in the afternoon?|他們下午去哪裡？|To the park.|To school.|To the library.|2
?When do they go home?|他們幾點回家？|At five.|At three.|At ten.|3
?What do I find?|「我」找到什麼？|A book.|A ball.|A cat.|6
@11|Ten English Words|十個英文單字
👧🔤|My sister learns ten English words every week.|我妹妹每個星期學十個英文單字。
👨👧|On Sunday, our father helps her.|星期日，我們的爸爸幫她。
👋✅|"Hi, Dad! Can you check these words?"|「嗨，爸爸！你可以檢查這些單字嗎？」
👀|"Look! Two words are different."|「你看！有兩個字不一樣。」
🤔|"Think again," he says.|「再想一想。」他說。
🌤️|It is a beautiful day.|今天天氣很美。
🚶🌳|They walk to a park not far away.|他們走路去不遠的公園。
?How many words does she learn every week?|她每個星期學幾個單字？|Ten.|Two.|Five.|1
?Who helps her?|誰幫她？|Her father.|Her teacher.|Her mother.|2
?How do they go to the park?|他們怎麼去公園？|They walk.|By bus.|By car.|7
@12|Our Favorite Place|我們最愛的地方
🍜📅|My parents and I often eat at this place once a month.|我和爸媽常常一個月來這個地方吃一次。
❓🚪|"Are you ready?" Mom asks.|「你準備好了嗎？」媽媽問。
🚌⏳|We wait for the bus.|我們等公車。
🪑|We sit down at a big table.|我們在一張大桌子旁坐下。
👋👨|We also meet Uncle Lee there.|我們也在那裡遇見李叔叔。
👒👒|"Look at those hats!" I say.|「你看那些帽子！」我說。
😋|We all enjoy the food.|我們都很享受這些食物。
?How do they go there?|他們怎麼去那裡？|By bus.|By car.|They walk.|3
?Who do they meet?|他們遇見誰？|Uncle Lee.|A teacher.|Grandma.|5
?How often do they eat there?|他們多久去吃一次？|Once a month.|Every day.|Once a year.|1
@13|Mom's Birthday|媽媽的生日
📅5️⃣|It is May 10, Mom's birthday.|今天是五月十日，媽媽的生日。
👦🛍️|My tall brother and I buy some food together.|我和高高的哥哥一起買一些食物。
🎂⏰|We learn to make a cake for one hour.|我們花一個小時學做蛋糕。
❓⌛|"Why are you late?" Mom asks.|「你們為什麼遲到？」媽媽問。
🙇|"Sorry! Just a minute," I say.|「對不起！等一下就好。」我說。
🪑|We sit down with her.|我們和她一起坐下。
🎂🥛|We give her the cake and some milk.|我們給她蛋糕和一些牛奶。
?When is Mom's birthday?|媽媽的生日是哪一天？|May 10.|June 10.|May 1.|1
?What do they make?|他們做什麼？|A cake.|A card.|Noodles.|3
?What do they give Mom?|他們給媽媽什麼？|The cake and some milk.|A hat.|A toy.|7
@14|Ken Wants to Win|Ken 想要贏
🏙️🏀|Ken joined a city basketball team two months ago.|兩個月前，Ken 加入了市立籃球隊。
😟|He had a problem.|他有一個問題。
⌛|He was often late for practice.|他練習常常遲到。
🏆|"I really want to win," he said.|「我真的很想贏。」他說。
💪|"Then you need more time. Let's go together!" I said.|「那你需要更多時間。我們一起去吧！」我說。
👍|"Sure!" Ken said.|「當然好！」Ken 說。
⏰👬|Now we leave home at the same time.|現在我們在同一個時間出門。
🍎🍊|We share an apple and an orange.|我們分享一顆蘋果和一顆柳橙。
🎬|We only see a movie after practice.|我們練習完才看電影。
?What was Ken's problem?|Ken 的問題是什麼？|He was late.|He was sick.|He was hungry.|3
?What does Ken want?|Ken 想要什麼？|To win.|To sleep.|To cook.|4
?What do they share?|他們分享什麼？|An apple and an orange.|A cake.|A book.|8
@15|A Walk by the River|河邊散步
👨👨‍⚕️|Before lunch, Dad and I visit a doctor.|午餐前，我和爸爸去看醫生。
😴|"I am always tired," Dad says.|「我總是很累。」爸爸說。
🚶2️⃣0️⃣|"You should walk for twenty minutes every day."|「你應該每天走二十分鐘。」
🙋|"I have a question. Where can I walk?"|「我有一個問題。我可以在哪裡散步？」
🏞️|"I can show you a nice river. It might be fun!"|「我可以告訴你一條很美的河。可能會很好玩！」
▶️📅|We start today.|我們今天就開始。
🌉🌳|We walk over a bridge and sit by a tree.|我們走過一座橋，坐在樹旁。
?Who do they visit?|他們去看誰？|A doctor.|A teacher.|A friend.|1
?How long should Dad walk every day?|爸爸每天應該走多久？|Twenty minutes.|Two hours.|Five minutes.|3
?When do they start?|他們什麼時候開始？|Today.|Next week.|Next year.|6
@16|The Library Meeting|圖書館的會議
📅📚|On Monday, my group has a meeting in the library.|星期一，我的小組在圖書館開會。
🇹🇼📖|We read about life in Taiwan.|我們讀有關台灣生活的書。
🪟|We sit in front of a window.|我們坐在窗戶前面。
🎒⬇️|My bag is under the table.|我的包包在桌子下面。
4️⃣😋|At four, we are all hungry.|四點時，我們都餓了。
💧💬|We drink some water and chat.|我們喝點水、聊聊天。
😴|Tom wants to sleep.|Tom 想睡覺。
🏃🏁|"Let's have a race to the door!" I say.|「我們來比賽跑到門口！」我說。
?Where is the meeting?|在哪裡開會？|In the library.|In the park.|At home.|1
?Where is the bag?|包包在哪裡？|Under the table.|On the chair.|By the door.|4
?What does Tom want to do?|Tom 想做什麼？|Sleep.|Read.|Swim.|7
@17|A Little Child|一個小小孩
👶🚪|A little child comes to our home.|一個小小孩來我們家。
🏷️|His name is Leo.|他的名字是 Leo。
👋|"Hi, kid! Do you want to join us?" I ask.|「嗨，小朋友！你要加入我們嗎？」我問。
🟢🚗|We play with a green toy car.|我們玩一台綠色的玩具車。
🧃|I prepare some juice for him.|我準備一些果汁給他。
2️⃣🥤|"This is your second cup. That is enough," Mom says.|「這是你的第二杯了，這樣夠了。」媽媽說。
📦|"Look! We put everything in the box this way."|「你看！我們這樣把所有東西放進箱子。」
🧹|Then we clean the room.|然後我們打掃房間。
?Who is Leo?|Leo 是誰？|A little child.|A teacher.|A dog.|1
?What color is the toy car?|玩具車是什麼顏色？|Green.|Red.|Blue.|4
?What do they do in the end?|他們最後做什麼？|Clean the room.|Watch TV.|Go to the park.|8
@18|A Hot Friday|炎熱的星期五
☀️📅|It is a hot Friday in July.|這是七月裡一個炎熱的星期五。
👩‍⚕️|My aunt is a nurse.|我阿姨是護理師。
👗|She wears a white dress today.|她今天穿一件白色洋裝。
📖🚪|I study by the door.|我在門邊讀書。
👩👩‍⚕️👧|She stands between Mom and me.|她站在媽媽和我中間。
🏃‍♀️👍|"Exercise is a good thing," she says.|「運動是一件好事。」她說。
💃🍌|We dance, and then we eat bananas.|我們跳舞，然後吃香蕉。
💌|I give her a card.|我給她一張卡片。
?What is my aunt?|我阿姨的工作是什麼？|A nurse.|A cook.|A teacher.|2
?When is it?|這是什麼時候？|In July.|In January.|In May.|1
?What do they eat?|他們吃什麼？|Bananas.|Apples.|Cake.|7
@19|My Mother's Birthday|我媽媽的生日
🎂👩|Today is my mother's birthday.|今天是我媽媽的生日。
6️⃣⏰|She usually gets up at six.|她通常六點起床。
🏊‍♀️|She likes to swim because it keeps her healthy.|她喜歡游泳，因為游泳讓她保持健康。
🍵|She has free time today, and she teaches me to make tea.|她今天有空，她教我泡茶。
🍇📺|We eat fruit and watch a short movie on TV.|我們吃水果，在電視上看一部短片。
✋🎬|"Stop! Don't tell me the end!" she says.|「停！不要告訴我結局！」她說。
?When does she usually get up?|她通常幾點起床？|At six.|At seven.|At ten.|2
?Why does she like to swim?|她為什麼喜歡游泳？|It keeps her healthy.|It is cheap.|It is easy.|3
?What does she teach me?|她教我什麼？|To make tea.|To swim.|To sing.|4
@20|The Dancing Cat|會跳舞的貓
👨👧🏋️|Mr. Lin and his daughter live behind a gym.|林先生和他的女兒住在健身房後面。
🐱|They have a cute cat.|他們有一隻可愛的貓。
📹📅|On Saturday, they make a video.|星期六，他們拍了一支影片。
🎵✨|They use a special song.|他們用一首特別的歌。
🐱⬆️|The cat can jump high.|這隻貓可以跳得很高。
💃🐱|It can even dance!|牠甚至會跳舞！
🍱😋|The following day, they have a delicious lunch.|隔天，他們吃了一頓好吃的午餐。
?Where do they live?|他們住在哪裡？|Behind a gym.|In a school.|By the sea.|1
?What do they make on Saturday?|他們星期六做什麼？|A video.|A cake.|A toy.|3
?What can the cat do?|這隻貓會做什麼？|Dance.|Sing.|Cook.|6
@21|The Robot|機器人
👦🤖|My cousin has a robot.|我表哥有一個機器人。
🌍🤖|"Welcome to the robot world!" he says.|「歡迎來到機器人的世界！」他說。
📅▶️|The date is July 5, and our trip begins.|日期是七月五日，我們的旅行開始了。
👣🤖|The robot follows him step by step.|機器人一步一步跟著他。
🏖️🏘️|We go to the beach in our town.|我們去我們鎮上的海灘。
🤖🌊|Poor robot! It can not swim.|可憐的機器人！它不會游泳。
⛰️|We change our plan and go to the mountain.|我們改變計畫，去山上。
📱📸|I take a photo with my phone.|我用手機拍一張照片。
?Who has a robot?|誰有機器人？|My cousin.|My teacher.|My sister.|1
?What can't the robot do?|機器人不會做什麼？|Swim.|Walk.|Follow him.|6
?Where do they go in the end?|他們最後去哪裡？|The mountain.|The zoo.|The library.|7
@22|Take a Break|休息一下
👨💻|Dad is busy on his computer in the bedroom.|爸爸在臥室裡忙著用電腦。
☕|"Take a break. Let's go for a hike," Mom says.|「休息一下，我們去健行吧。」媽媽說。
🛤️|The road is long, but it is easy.|路很長，但是很好走。
🦋🐿️|There are many animals around us.|我們身邊有很多動物。
🐦‍⬛🐱|A black bird is as big as a cat!|有一隻黑色的鳥跟貓一樣大！
🍳🥘|Later, we cook two dishes at home.|後來，我們在家煮了兩道菜。
🎵|Dad plays a song on his music player.|爸爸用他的音樂播放器放一首歌。
?Where is Dad?|爸爸在哪裡？|In the bedroom.|In the kitchen.|At school.|1
?How is the road?|路怎麼樣？|Long but easy.|Short and hard.|Very dirty.|3
?What color is the bird?|鳥是什麼顏色？|Black.|White.|Red.|5
@23|A Day at the Zoo|動物園的一天
🦁🏫|The zoo is near our school.|動物園在我們學校附近。
🌤️😊|It is warm, and everyone is happy.|天氣很溫暖，每個人都很開心。
🔊❗|We hear a big noise. What happened?|我們聽到很大的聲音。發生什麼事了？
🐘😢|A young elephant looks sad.|一隻小象看起來很難過。
👞|Mr. Lin's son lost a shoe, and it is on the elephant!|林先生的兒子掉了一隻鞋，鞋子在大象身上！
❓😲|"Is it true?" "Yeah, it is!"|「這是真的嗎？」「對啊，是真的！」
🏫✏️|In the classroom, we write about it for homework.|在教室裡，我們把它寫成作業。
?Where is the zoo?|動物園在哪裡？|Near our school.|Near the sea.|Far away.|1
?How is the weather?|天氣怎麼樣？|Warm.|Cold.|Rainy.|2
?What is on the elephant?|大象身上有什麼？|A shoe.|A hat.|A bird.|5
@24|Grandma in the Hospital|奶奶住院
🏥👵|Grandma is in the hospital.|奶奶在醫院裡。
💡🛏️|Her room is big and bright.|她的房間又大又亮。
🍜🍼|Mom brings a bowl of noodles and a bottle of juice.|媽媽帶了一碗麵和一瓶果汁。
👩‍⚕️❤️|The nurses are kind, and they care about her.|護理師很親切，很關心她。
🥧🥛|She eats half of a pie and drinks a glass of milk.|她吃了半個派，喝了一杯牛奶。
😣|"It is hard to stay here," she says.|「待在這裡很難受。」她說。
🎨🏛️|"In fact, I want to go to the art museum!"|「其實，我想去美術館！」
?Where is Grandma?|奶奶在哪裡？|In the hospital.|At home.|In a museum.|1
?What does Mom bring?|媽媽帶什麼？|Noodles and juice.|Rice and tea.|A cake.|3
?Where does Grandma want to go?|奶奶想去哪裡？|The art museum.|The park.|The gym.|7
@25|By the Lake|湖邊
🍳👨|After breakfast, my uncle and I walk through the park.|早餐後，我和叔叔走過公園。
🏞️🔴🐟|We see a red fish in the lake.|我們在湖裡看到一條紅色的魚。
🐟|Its eyes are very big.|牠的眼睛很大。
✏️🐟|I draw the fish.|我畫這條魚。
🎾|Tennis is his number one sport.|網球是他最喜歡的運動。
😟🎾|We lose our ball. "Don't worry," he says.|我們弄丟了球。「別擔心。」他說。
➗💻|At home, I use the Internet to study math.|在家裡，我用網路讀數學。
?What color is the fish?|魚是什麼顏色？|Red.|Black.|Green.|2
?What sport does my uncle like?|叔叔喜歡什麼運動？|Tennis.|Baseball.|Soccer.|5
?What do they lose?|他們弄丟什麼？|The ball.|The fish.|The phone.|6
@26|A Party on the Farm|農場派對
📅🏃|On Tuesday, we have PE class.|星期二，我們有體育課。
☀️🤾|The sun is hot, and my classmates throw balls.|太陽很大，我的同學在丟球。
👟🟤|My shoes are dirty now.|我的鞋子現在很髒。
👨👩🐴|Mr. Wu and his wife have a horse.|吳先生和他太太有一匹馬。
🚪🎉|They open the door and have a party for us.|他們打開門，為我們辦派對。
🥚🥛|I eat an egg and drink a cup of milk.|我吃一顆蛋，喝一杯牛奶。
🐦🎵|A bird is still singing in the tree.|有一隻鳥還在樹上唱歌。
🚪👋|We close the door and go home.|我們關上門，然後回家。
?When do they have PE class?|他們什麼時候有體育課？|On Tuesday.|On Friday.|On Sunday.|1
?What animal does Mr. Wu have?|吳先生有什麼動物？|A horse.|A dog.|A pig.|4
?What do I eat?|「我」吃什麼？|An egg.|A cake.|Some rice.|6
@27|Miss Chen|陳小姐
🥶❌|It is never cold in August, but it is cold in January.|八月從來不冷，但是一月很冷。
👩📦|Miss Chen moved to our street last November.|陳小姐去年十一月搬到我們這條街。
🏠3️⃣|Her house is the third one.|她的房子是第三間。
⚾❓|"Whose baseball is this?" she asks.|「這是誰的棒球？」她問。
🙋‍♂️|"It is mine," a tall guy says.|「是我的。」一個高高的男生說。
👦|The other boy is his brother.|另一個男孩是他弟弟。
🍚🍓|She gives us some rice and a strawberry cake.|她給我們一些飯和一個草莓蛋糕。
?When did Miss Chen move?|陳小姐什麼時候搬來？|Last November.|Last August.|Last January.|2
?Which house is hers?|哪一間是她的房子？|The third one.|The first one.|The second one.|3
?What is this story about?|這個故事在說誰？|A new neighbor.|A doctor.|A cat.|2
@28|A Box from the USA|美國寄來的箱子
👩🇺🇸|My aunt lives in the USA.|我阿姨住在美國。
📦⬜|She sends me a big white box.|她寄給我一個白色的大箱子。
📦⬇️|I put it on the floor and open it.|我把它放在地板上打開。
🧸😊|I see a toy bear with a cute face.|我看到一隻臉很可愛的玩具熊。
🍇🍬|There are twelve grape candies, too.|還有十二顆葡萄糖果。
🎫💵|There is also a ticket. It is thirty dollars.|還有一張票，要三十美元。
🚸|We cross the road and go to the show.|我們過馬路去看表演。
🤫|We must be quiet there.|我們在那裡必須安靜。
?Where does my aunt live?|我阿姨住在哪裡？|In the USA.|In Taiwan.|In Japan.|1
?How many candies are there?|有幾顆糖果？|Twelve.|Thirty.|Two.|5
?How much is the ticket?|票要多少錢？|Thirty dollars.|Twelve dollars.|It is free.|6
@29|Summer Camp|夏令營
👧8️⃣👧7️⃣|Amy is eight, and her sister is seven.|Amy 八歲，她妹妹七歲。
🏕️🏝️|They are at a camp on an island.|她們在一座島上參加營隊。
🐭❗|"A mouse is on the desk! It is terrible!"|「書桌上有一隻老鼠！好可怕！」
🐭🍰|The mouse takes a piece of cake.|老鼠拿走一塊蛋糕。
⚽🧠|Amy is smart. She kicks a soccer ball, and it runs away.|Amy 很聰明。她踢一顆足球，老鼠就跑走了。
🌙✉️|Tonight, they write a letter to Mom.|今天晚上，她們寫一封信給媽媽。
🪆✏️|"Let's add a picture of my doll," her sister says.|「我們加上一張我娃娃的圖吧。」她妹妹說。
?How old is Amy?|Amy 幾歲？|Eight.|Seven.|Ten.|1
?What does the mouse take?|老鼠拿走什麼？|A piece of cake.|A letter.|A doll.|4
?Who do they write to?|她們寫信給誰？|Mom.|Dad.|The teacher.|6
@30|A Letter from Tina|Tina 的來信
✉️👧|Dear Amy,|親愛的 Amy：
🍳📅|I started a cooking course in February.|我二月開始上烹飪課。
😣➡️😊|It was difficult, but in April it was fun.|本來很難，但是到了四月就很好玩。
👩‍🍳🛒|Our teacher leads us to the market every week.|我們老師每個星期帶我們去市場。
🥚🍽️|We mix eggs and put them on a plate.|我們把蛋攪拌好，放在盤子上。
🦁🥤|I bought a lion cup for one hundred dollars.|我花一百元買了一個獅子杯子。
🏄‍♀️☀️|In June, I want to learn to surf.|六月，我想學衝浪。
✈️🎄|See you at the airport in December!|十二月機場見！
?When did Tina start the course?|Tina 什麼時候開始上課？|In February.|In June.|In December.|2
?How much was the cup?|杯子多少錢？|One hundred dollars.|Ten dollars.|Two hundred dollars.|6
?What does Tina want to learn in June?|Tina 六月想學什麼？|To surf.|To cook.|To draw.|7
@31|Guava Ice|芭樂冰
🔬⛰️|Our science team goes to a pond on a hill once a month.|我們科學隊一個月去一次山丘上的池塘。
🙈|"Close your eyes," Ken says.|「閉上你的眼睛。」Ken 說。
❓🍪|"I have a snack. Can you guess?"|「我有一個點心，你猜得到嗎？」
🍧😲|"I can't believe it! It is guava ice!" I say.|「我真不敢相信！是芭樂冰！」我說。
⚠️🧹|"If you drop it, you must mop the floor."|「如果你弄掉了，就要拖地。」
🏠🧹|At home, I mop the living room.|在家裡，我拖客廳的地。
🛁🧽|Ken cleans the bathroom.|Ken 打掃浴室。
?What snack does Ken have?|Ken 有什麼點心？|Guava ice.|Cookies.|Hot tea.|4
?How often do we go to the pond?|我們多久去一次池塘？|Once a month.|Every day.|Once a year.|1
?Who cleans the bathroom?|誰打掃浴室？|Ken.|Mom.|The teacher.|7
@32|The Art Test|美術考試
🏫🏢|My sister goes to a junior high school near a tall building.|我姊姊念的國中在一棟高高的大樓附近。
🎨📝|Today she has an art test.|今天她有美術考試。
👋🐾|"Hello, everyone! Draw an animal," the teacher says.|「大家好！畫一隻動物。」老師說。
🦊🧺|She draws a fox inside a basket.|她畫了一隻在籃子裡的狐狸。
👄|The fox has a blue blanket and a red mouth.|狐狸有藍色的毯子和紅色的嘴巴。
🦓|Her friend draws a zebra without any color.|她的朋友畫了一隻沒有顏色的斑馬。
⏰|"Hurry! It is time!"|「快一點！時間到了！」
👍🏸|"They are fine. Sometimes I play badminton after a test," the teacher says.|「畫得不錯。我有時候考完試會打羽球。」老師說。
?What test does she have?|她考什麼？|An art test.|A math test.|An English test.|2
?Where is the fox?|狐狸在哪裡？|Inside a basket.|Under a tree.|On a bed.|4
?What does her friend draw?|她的朋友畫什麼？|A zebra.|A dog.|A fish.|6
@33|The Monkey and the Key|猴子和鑰匙
9️⃣🥵|It is nine, and we are outside in the heat.|現在九點，我們在炎熱的戶外。
🔧🔑|Dad needs a tool and a yellow key to open the box.|爸爸需要一個工具和一把黃色鑰匙來開箱子。
🧂🍬|Both salt and sugar are in the box.|鹽和糖都在箱子裡。
🍳⏰|We spend one hour on lunch.|我們花一個小時做午餐。
🐒|However, a monkey comes to climb on the table.|可是，有一隻猴子來爬上桌子。
🐒🔑|It takes the key!|牠拿走了鑰匙！
🙋|A kind person helps us find it.|一個好心的人幫我們找到了。
📜😆|"We need a law: No monkeys here!" Dad says.|「我們需要一條法律：猴子不能來！」爸爸說。
?What color is the key?|鑰匙是什麼顏色？|Yellow.|Red.|Black.|2
?What is in the box?|箱子裡有什麼？|Salt and sugar.|Rice and eggs.|Books.|3
?What does the monkey take?|猴子拿走什麼？|The key.|The lunch.|The salt.|6
@34|Save the Paper|節省紙張
🍂🏫|In October, our school has a special program.|十月，我們學校有一個特別的活動。
🗑️📄|We collect trash and save paper.|我們收集垃圾、節省紙張。
📦🚪|We set a brown box by the side of the door.|我們在門的旁邊放一個棕色的箱子。
🍔❌|"Don't put food in it. That is wrong," I say.|「不要把食物放進去，那是錯的。」我說。
🌧️🧼|After the rain, we wash many bottles.|雨停之後，我們洗了很多瓶子。
😵|It feels like a million bottles!|感覺好像有一百萬個瓶子！
🍪🎁|Our teacher gives us a package of yummy cookies.|老師給我們一包好吃的餅乾。
🦉👍|"You are wise students," she says.|「你們是有智慧的學生。」她說。
?When is the program?|活動在什麼時候？|In October.|In May.|In July.|1
?What color is the box?|箱子是什麼顏色？|Brown.|White.|Green.|3
?What does the teacher give us?|老師給我們什麼？|Cookies.|Bottles.|Paper.|7
@35|Grandmother's Field|奶奶的田
👵🌾|My grandmother is a farmer.|我奶奶是農夫。
📅🌱|She works in the field from March to September.|她從三月到九月都在田裡工作。
🌅5️⃣|The sun begins to rise at five.|太陽五點開始升起。
😫💡|I wake up because the light is bright.|我醒來，因為光線很亮。
🐇⬆️|A rabbit can jump very high there.|那裡有一隻兔子可以跳很高。
🦷🍉|I have a bad tooth, but I still eat watermelon.|我有一顆蛀牙，但我還是吃西瓜。
😢👋|I hate to leave.|我不想離開。
📱❌🖊️|She has no cellphone, so I write to her with a pen.|她沒有手機，所以我用筆寫信給她。
?What does my grandmother do?|我奶奶做什麼工作？|She is a farmer.|She is a nurse.|She is a teacher.|1
?When does the sun rise?|太陽幾點升起？|At five.|At seven.|At nine.|3
?Why do I write to her with a pen?|我為什麼用筆寫信給她？|She has no cellphone.|She likes my pen.|She is a teacher.|8
@36|Grandfather's Garden|爺爺的花園
👴👕|My grandfather wears a blue shirt.|我爺爺穿一件藍色襯衫。
📅🌅|Every Wednesday, he gets up early.|每個星期三，他很早起床。
☀️|The sun begins to shine.|太陽開始發光。
🌷2️⃣|He walks in the garden twice a day.|他一天在花園散步兩次。
🌹💐|There are forty red flowers and fifty white ones.|有四十朵紅花和五十朵白花。
🪑|Then he takes a rest on a chair.|然後他在椅子上休息。
🛝|I play on the slide.|我玩溜滑梯。
🗣️|"Come here," he says in a soft voice.|「過來。」他用輕柔的聲音說。
?What color is his shirt?|他的襯衫是什麼顏色？|Blue.|Red.|White.|1
?How often does he walk in the garden?|他多久在花園散步一次？|Twice a day.|Once a week.|Twice a year.|4
?How many red flowers are there?|有幾朵紅花？|Forty.|Fifty.|Four.|5
@37|A Christmas Hunt|聖誕節尋寶
🎄🥶|It is Christmas, and the weather is cold.|今天是聖誕節，天氣很冷。
👦1️⃣4️⃣|My brother is fourteen, and I am fifteen.|我弟弟十四歲，我十五歲。
🥣🧈|We mix flour and butter in a pan.|我們在平底鍋裡混合麵粉和奶油。
🥞|"It should be thin," I explain.|「它應該要薄薄的。」我解釋。
🚗🚗|Dad is late because of the traffic.|爸爸因為塞車遲到了。
⏰8️⃣|We wait until eight.|我們等到八點。
🎁🙈|We hide a few gifts, and Dad has to hunt for them.|我們藏了幾個禮物，爸爸要去找。
🤕😆|"Don't hit your head!" we say.|「不要撞到頭喔！」我們說。
?How old is my brother?|我弟弟幾歲？|Fourteen.|Fifteen.|Eight.|2
?Why is Dad late?|爸爸為什麼遲到？|Because of the traffic.|Because he is sick.|Because of the rain.|5
?What does Dad have to do?|爸爸要做什麼？|Hunt for gifts.|Make a cake.|Wash the pan.|7
@38|A Halloween Sheep|萬聖節的綿羊
🎃🏫|It is Halloween at my sister's elementary school.|我妹妹的小學在過萬聖節。
🚌💺|We ride the bus and find a seat.|我們搭公車，找到一個座位。
🐑|She is a sheep with a round face.|她扮成一隻圓臉的綿羊。
😴💧|"I am a lazy sheep, and I am thirsty," she says.|「我是一隻懶惰的羊，我口渴了。」她說。
🏀🏮|They play a Chinese game on the basketball court.|他們在籃球場玩一個中國遊戲。
1️⃣🏆|She gets one point with her foot.|她用腳得到一分。
🥪💵|She wins a sandwich. It is not expensive, but it is good.|她贏了一個三明治。它不貴，但是很好吃。
🛁|At home, she takes a hot bath.|回到家，她洗了熱水澡。
?What is my sister on Halloween?|萬聖節我妹妹扮成什麼？|A sheep.|A cat.|A tiger.|3
?How do we go to school?|我們怎麼去學校？|By bus.|By car.|We walk.|2
?What does she win?|她贏了什麼？|A sandwich.|A hat.|A book.|7
@39|The Boy by the Gate|校門旁的男孩
🏫👩👨|Mrs. Wang and her husband live by the school gate.|王太太和她先生住在校門旁邊。
🔊📅|On Thursday, the street is noisy.|星期四，街上很吵。
👦7️⃣|Their son is in the seventh grade.|他們的兒子念七年級。
🎠📺❌|He seldom plays on the swing. He does not watch TV, either.|他很少盪鞦韆，也不看電視。
✏️🐯|He draws a fat tiger with a pencil.|他用鉛筆畫一隻胖老虎。
🖼️|He puts the picture on the shelf.|他把圖放在架子上。
💻🎵|Then he uses the computer to download a song.|然後他用電腦下載一首歌。
🕚🛏️|The clock says eleven. It is time for bed.|時鐘顯示十一點，該睡覺了。
?Where do they live?|他們住在哪裡？|By the school gate.|In the park.|By the sea.|1
?What does the boy draw?|男孩畫什麼？|A tiger.|A dog.|A house.|5
?What time does he go to bed?|他幾點睡覺？|At eleven.|At ten.|At seven.|8
@40|A Holiday Lunch|節日的午餐
🦃🇺🇸|Thanksgiving is a big holiday in the USA. Easter is a holiday, too.|感恩節是美國的大節日。復活節也是節日。
📋❓|"I wonder what is on the menu," Dad says.|「我想知道菜單上有什麼。」爸爸說。
🌭💵|A hot dog and a drink cost sixty dollars.|一個熱狗和一杯飲料要六十元。
🛒|At the market, Mom buys fruit.|媽媽在市場買水果。
⚖️🍈|She buys one kilogram of papaya. A kilogram is one thousand grams.|她買一公斤木瓜。一公斤是一千公克。
🙈🏃|After lunch, we play hide and seek.|午餐後，我們玩捉迷藏。
🔍|My role is to find everyone.|我的角色是找到每個人。
📸👋|We upload the photos and say goodbye.|我們上傳照片，然後說再見。
?How much are the hot dog and the drink?|熱狗和飲料要多少錢？|Sixty dollars.|Six dollars.|One thousand dollars.|3
?What fruit does Mom buy?|媽媽買什麼水果？|Papaya.|Bananas.|Apples.|5
?What do we play?|我們玩什麼？|Hide and seek.|Basketball.|Cards.|6
@41|A Pig at School|學校裡的豬
🏫👦|My brother goes to a senior high school.|我哥哥念高中。
🛝|There is a large playground beside the school.|學校旁邊有一個很大的操場。
🐷❗|Today, a pig with one black ear is on the ground!|今天，地上有一隻有黑耳朵的豬！
👉🚫|He points a finger at the sign. It says, "No animals."|他用手指著告示牌，上面寫「不可以帶動物」。
0️⃣🐷|"We have zero pigs at this school," the teacher says.|「我們學校一隻豬也沒有。」老師說。
😟❓|"Will they kill it?" I ask. "No, it is safe."|「他們會殺了牠嗎？」我問。「不會，牠很安全。」
📺🍽️|We see the news on television in the dining room.|我們在飯廳的電視上看到這則新聞。
🎭😆|"It is better than a movie at the theater!" I say.|「這比電影院的電影還好看！」我說。
?What is on the ground?|地上有什麼？|A pig.|A dog.|A ball.|3
?What does the sign say?|告示牌寫什麼？|No animals.|No food.|Be quiet.|4
?Where do we see the news?|我們在哪裡看到新聞？|In the dining room.|At the theater.|At school.|7
@42|Used Things|二手東西
👧1️⃣6️⃣|My cousin is sixteen, and I am thirteen.|我表姊十六歲，我十三歲。
♻️👗|She likes used things. It is her style.|她喜歡二手的東西，這是她的風格。
🚗|Uncle can drive us to the store.|叔叔可以開車載我們去店裡。
🐢🚗|"Please don't drive too fast," I say.|「請不要開太快。」我說。
☎️🖌️|She finds an old telephone and a brush.|她找到一台舊電話和一把刷子。
👃😆|I find an eraser. It looks like a nose!|我找到一個橡皮擦，看起來像鼻子！
💵|"I will pay eighty dollars," she says.|「我付八十元。」她說。
🐷💰|To save money is a good habit.|存錢是好習慣。
👋|"Come back soon! You can come anytime," the man says.|「早點再來！隨時都可以來。」老闆說。
?How old is my cousin?|我表姊幾歲？|Sixteen.|Thirteen.|Eighty.|1
?What does the eraser look like?|橡皮擦看起來像什麼？|A nose.|A car.|A telephone.|6
?How much does she pay?|她付多少錢？|Eighty dollars.|Sixteen dollars.|Eight dollars.|7
@43|Is It a Snake?|是蛇嗎？
👥🕛|At noon, seventy people visit Uncle Joe's farm.|中午，七十個人參觀 Joe 叔叔的農場。
🐷🦆🐄|He has seventeen pigs, eighteen ducks, and nineteen cows.|他有十七隻豬、十八隻鴨子和十九頭牛。
🐐😎|He also has a handsome goat.|他還有一隻很帥的山羊。
🐍❗|"Is that a real snake? Don't touch it!" I say.|「那是真的蛇嗎？不要碰它！」我說。
📏😆|It is only a ruler with a snake design.|那只是一把有蛇圖案的尺。
💵|It costs ninety dollars.|它要九十元。
🚻✨|The restroom is clean, and the toilet is new.|洗手間很乾淨，馬桶是新的。
?How many ducks does he have?|他有幾隻鴨子？|Eighteen.|Seventeen.|Nineteen.|2
?What is the snake?|那條蛇其實是什麼？|A ruler.|A real snake.|A toy car.|5
?How is the restroom?|洗手間怎麼樣？|Clean.|Dirty.|Dark.|7
@44|Animal Signs|十二生肖
🐭🐂|Everybody has an animal sign. I am a rat, and my brother is an ox.|每個人都有生肖。我屬鼠，我弟弟屬牛。
❓🐾|"What type of animal are you?" I ask Lily.|「你屬什麼動物？」我問 Lily。
🐲|"I am a dragon," she says.|「我屬龍。」她說。
🐲😊|Although the dragon is big, it is friendly.|雖然龍很大，但是牠很友善。
👨👩❌|Neither Dad nor Mom is a dragon.|爸爸和媽媽都不屬龍。
🖍️📏|We draw one on the sidewalk. Its size is one meter!|我們在人行道上畫一條龍，它的大小有一公尺！
⚖️🐲🐭|The dragon and the rat sit on a seesaw.|龍和老鼠坐在蹺蹺板上。
💻❓|"What is the meaning?" one user asks online.|「這是什麼意思？」一位網友在網路上問。
?What animal is Lily?|Lily 屬什麼？|A dragon.|A rat.|An ox.|3
?How is the dragon?|這條龍怎麼樣？|Big and friendly.|Small and sad.|Old and lazy.|4
?Where do we draw the dragon?|我們把龍畫在哪裡？|On the sidewalk.|On the wall.|In a book.|6
@45|Review the Lesson|複習功課
👋🙋|"Hey, Mr. Lee! Can you help me?" I ask him.|「嘿，李老師！你可以幫我嗎？」我問他。
📖|"Sure. Let's review the lesson."|「當然，我們來複習這一課。」
💿🎧|We listen to the CD while we read.|我們一邊讀，一邊聽 CD。
✏️|"Fill in the right word," he tells us.|「填入對的字。」他告訴我們。
🏦❓|"I don't know whether 'bank' is right," I say.|「我不知道 bank 對不對。」我說。
✅🌟|"It is correct! You are the best!"|「答對了！你最棒！」
5️⃣🔤|There are five words, and I know all of them.|有五個單字，我全部都會。
?Who helps me?|誰幫我？|Mr. Lee.|My dad.|My sister.|1
?What do we listen to?|我們聽什麼？|A CD.|A bird.|The news.|3
?How many words are there?|有幾個單字？|Five.|Ten.|Two.|7
@46|My Favorite Activity|我最愛的活動
❤️🔤|My favorite activity is a vocabulary game.|我最喜歡的活動是單字遊戲。
⭕🔁|I circle a new word and repeat it three times.|我圈出一個新單字，念三遍。
💪|"Try again. You will do well," Dad says.|「再試一次，你會做得很好。」爸爸說。
📦|I put the cards into a box.|我把卡片放進盒子裡。
😊✅|When I finish, I feel happy.|我做完的時候，覺得很開心。
👨‍💼💰|With this skill, I can get a good job and make money.|有了這個技能，我可以找到好工作、賺錢。
🛏️😴|Then I go to bed.|然後我去睡覺。
?What is my favorite activity?|我最喜歡什麼活動？|A vocabulary game.|A ball game.|A dance.|1
?How many times do I repeat the word?|我念單字幾遍？|Three times.|Once.|Ten times.|2
?How do I feel when I finish?|我做完覺得怎麼樣？|Happy.|Sad.|Angry.|5
@47|A Gift for Grandma|給奶奶的禮物
☀️👴|In summer, I stay with Grandpa.|夏天，我住在爺爺家。
💬🎁|We discuss a gift for Grandma.|我們討論要給奶奶的禮物。
📞🤫|"Let's call her! No, I mean, don't speak about it!" he says.|「我們打電話給她！不，我是說，不要說出去！」他說。
🛍️⬅️|We go to a shop on the left side of the main street.|我們去大街左邊的一家店。
🧣❄️|We buy something warm for winter.|我們買了冬天用的保暖東西。
🏠🎂|We go back home and cut a cake.|我們回家切蛋糕。
🎤👵|We sing for Grandma.|我們唱歌給奶奶聽。
?Who do I stay with in summer?|夏天我和誰住？|Grandpa.|My teacher.|My cousin.|1
?What do we buy?|我們買什麼？|Something warm.|A cold drink.|A phone.|5
?What do we do for Grandma?|我們為奶奶做什麼？|We sing.|We dance.|We swim.|7
@48|The Dance Show|舞蹈表演
💃📅|There is a dance show tomorrow.|明天有一場舞蹈表演。
👫📝|Lily and her partner have a plan.|Lily 和她的搭檔有一個計畫。
🧍🧍‍♀️|They stand in a line.|他們站成一排。
↩️✋|"Turn left and give me your hand," she says.|「向左轉，把你的手給我。」她說。
🎵🔊|The music is too loud.|音樂太大聲了。
💇‍♀️😢|"My hair! It will hurt!" She begins to cry.|「我的頭髮！會痛！」她開始哭。
🤝|"Tell me. Could I help you?" her partner asks.|「告訴我，我可以幫你嗎？」她的搭檔問。
🗺️📌|Then they post a map for their friends.|然後他們貼出一張地圖給朋友看。
?When is the show?|表演是什麼時候？|Tomorrow.|Today.|Next month.|1
?How is the music?|音樂怎麼樣？|Too loud.|Too slow.|Very short.|5
?What do they post?|他們貼出什麼？|A map.|A photo.|A menu.|8
@49|A Fall Trip|秋天的旅行
🍂🧳|Our topic today is a fall trip.|我們今天的主題是秋天的旅行。
🌳🏠|Most of us want to build a tree house.|我們大部分的人想蓋樹屋。
📚|First, we go to a bookstore.|首先，我們去一家書店。
🌸📖|"This flower book will interest you," a woman with glasses says.|「這本花的書會讓你感興趣。」一位戴眼鏡的女士說。
🍽️|Then we eat at a restaurant.|然後我們在餐廳吃飯。
🍰👕|I get cream on my clothes. Too bad!|我把奶油弄到衣服上，真糟糕！
💵👋|We leave a tip and go home.|我們留下小費，然後回家。
?When is the trip?|旅行在什麼季節？|In fall.|In summer.|In spring.|1
?Where do we go first?|我們先去哪裡？|A bookstore.|A park.|A zoo.|3
?What is on my clothes?|我的衣服上有什麼？|Cream.|Water.|A flower.|6
@50|On the Train|在火車上
🎄🚂|On Christmas Eve, we take a train.|聖誕夜，我們搭火車。
🏪🌟|We walk past a famous store near the station.|我們走過車站附近一家有名的店。
🍦😋|We can't leave without ice cream!|沒吃冰淇淋，我們不能走！
🎒😫|My bag is heavy, so I can't jog.|我的包包很重，所以我不能慢跑。
📰|I read an article on the train.|我在火車上讀一篇文章。
🥗📊|The title is "Eat Better," and there is a chart.|標題是「吃得更好」，還有一張圖表。
🛑🚉|This is the final stop.|這是最後一站。
?How do we travel?|我們怎麼去？|By train.|By car.|By bike.|1
?Why can't I jog?|我為什麼不能慢跑？|My bag is heavy.|My foot hurts.|It is raining.|4
?What is the article about?|文章在說什麼？|Food.|Trains.|Christmas.|6
@51|A Story about Japan|日本的故事
🇯🇵✈️|This story is about travel in Japan.|這個故事在說日本旅行。
🎸🌲|At the beginning, a man plays the guitar in a forest.|一開始，一個男人在森林裡彈吉他。
🌧️☂️❌|It rains, and he has no umbrella.|下雨了，他沒有雨傘。
🤒|Then he is sick.|然後他生病了。
👮🤝|The police come and help him.|警察來幫他。
📖⬆️|This part is at the top of page ten.|這個部分在第十頁的最上面。
✏️|"Underline the main event," our teacher says.|「把主要事件畫底線。」老師說。
💭⬜|"Then write your opinion in the blank."|「然後在空格寫下你的意見。」
?Where is the man?|那個男人在哪裡？|In a forest.|In a school.|On a boat.|2
?Who helps him?|誰幫他？|The police.|A doctor.|A teacher.|5
?What page is it on?|在第幾頁？|Page ten.|Page two.|Page one.|6
@52|My Own Bat|我自己的球棒
🎉🏖️|It is our vacation!|我們放假了！
👨❓|"Do you want anything?" Dad asks.|「你想要什麼東西嗎？」爸爸問。
⚾🏏|"I want my own baseball bat," I say.|「我想要自己的棒球棒。」我說。
📝|We order one in advance.|我們提前訂了一支。
🔴👍|"The red mark means it is a good bat," the man says.|「紅色記號表示這是好球棒。」那個人說。
🧾🏢|Dad pays the bill at the office.|爸爸在辦公室付帳單。
🤔🧸|"I thought you wanted another toy," Mom says.|「我以為你想要另一個玩具。」媽媽說。
📣🎉|Baseball games excite me. I shout, "Wonderful!"|棒球比賽讓我很興奮。我大喊：「太棒了！」
?What do I want?|我想要什麼？|A baseball bat.|A toy car.|A bike.|3
?What color is the mark?|記號是什麼顏色？|Red.|Blue.|Green.|5
?Who pays the bill?|誰付帳單？|Dad.|Mom.|I do.|6
@53|A Tennis Fan|網球迷
🎾😍|Ken is a big tennis fan.|Ken 是個大網球迷。
🌍❄️|He goes to a cold country to see a match. There is snow!|他去一個很冷的國家看比賽，那裡有雪！
🧥❤️|"Don't forget your coat. Your health is important," Mom says.|「別忘了外套，你的健康很重要。」媽媽說。
🛍️🤔|At the store, he can't decide.|在店裡，他無法決定。
🔴🧥|"Maybe I will pick the red one," he tells the clerk.|「也許我會選紅色的。」他告訴店員。
⏰|"Be quick!" his friend says.|「快一點！」他朋友說。
👨‍🍳👷|During the match, he sits with a waiter and a worker.|比賽的時候，他和一位服務生、一位工人坐在一起。
🦸🎾|The player is like a character in a movie!|那位球員就像電影裡的角色！
?What does Ken like?|Ken 喜歡什麼？|Tennis.|Baseball.|Cooking.|1
?How is the weather in that country?|那個國家天氣怎麼樣？|Cold.|Hot.|Warm.|2
?What color does he pick?|他選什麼顏色？|Red.|Black.|Blue.|5
@54|A Rainy Day Dream|雨天的夢
🌧️💭|On a rainy day, I have a dream.|一個下雨天，我做了一個夢。
🕊️🏞️|I can fly along the river.|我可以沿著河飛。
⛪⛵|I see a boat and an old church.|我看到一艘船和一座老教堂。
📜⛪|The church has a long history.|這座教堂有很長的歷史。
🦢🙂|A bird with a long neck sits on my head.|一隻脖子很長的鳥坐在我頭上。
🗣️❓|It speaks a different language.|牠說不一樣的語言。
🥁🎵|It plays the drum in a music club.|牠在音樂社團打鼓。
☕👀|Then I smell coffee and get up.|然後我聞到咖啡香，起床了。
🥗🚶|We eat salad at a shop one block away.|我們在一條街外的店吃沙拉。
?How is the weather?|天氣怎麼樣？|Rainy.|Sunny.|Windy.|1
?What sits on my head?|什麼坐在我頭上？|A bird.|A cat.|A hat.|5
?What does the bird play?|那隻鳥玩什麼樂器？|The drum.|The piano.|The guitar.|7
@55|Two Dogs|兩隻狗
🛕|There is a temple at the corner.|轉角有一座廟。
🐕🐕🍞|Two dogs fight for some bread there.|兩隻狗在那裡搶麵包。
💦😆|They are wet and funny.|牠們濕濕的，很好笑。
⚠️|"Be careful and keep yourself safe," Mom says.|「小心，保護好自己的安全。」媽媽說。
❓|"What else can we do?" I ask.|「我們還能做什麼？」我問。
👂👨|I hear an old man. "Let me be frank," he says.|我聽到一位老先生。「讓我老實說。」他說。
🔊🚫|"Loud voices can cause a fight."|「大聲說話會引起打架。」
🍞👍|We send the dogs more bread. It is an important action.|我們再送麵包給狗，這是重要的行動。
?Where is the temple?|廟在哪裡？|At the corner.|On the hill.|By the sea.|1
?What do the dogs want?|狗想要什麼？|Bread.|Water.|A ball.|2
?How do the dogs look?|狗看起來怎麼樣？|Wet and funny.|Clean and old.|Small and sad.|3
@56|The Singing Cook|會唱歌的廚師
🎤🌏|A singer wants to travel in Asia.|一位歌手想在亞洲旅行。
🚚🌸|In spring, he drives a food truck.|春天，他開一台餐車。
🥩🧀|He makes beef and cheese sandwiches.|他做牛肉起司三明治。
🍪💵|Each cookie is cheap, too.|每一片餅乾也很便宜。
👃😋|The air smells good.|空氣聞起來很香。
😊🎯|His purpose is to make people happy.|他的目的是讓大家開心。
❤️|"Nothing is better than this experience," he says.|「沒有什麼比這個經驗更好。」他說。
💌⭐|His fans send a message: "You will become a star!"|他的粉絲傳來訊息：「你會成為明星！」
?What does he drive?|他開什麼？|A food truck.|A bus.|A taxi.|2
?When does he drive it?|他什麼時候開？|In spring.|In winter.|In fall.|2
?How are the cookies?|餅乾怎麼樣？|Cheap.|Expensive.|Cold.|4
@57|By the Pool|游泳池邊
🧺🏊|We have a picnic by a popular pool.|我們在一個很受歡迎的游泳池邊野餐。
🚿📋|"Take a shower first" is a rule for every visitor.|「先沖澡」是每位訪客要遵守的規則。
🎸🎵|A band is already playing.|樂團已經在演奏了。
👒😅|My hat does not fit, but it can cover my face.|我的帽子不合，但可以遮住我的臉。
💪🏊|Tim is strong. He can swim for almost an hour.|Tim 很強壯，他可以游將近一個小時。
🐟❗|"There is a big fish in the pool!" he says.|「游泳池裡有一條大魚！」他說。
🤡|It is false. It is only a joke.|那是假的，只是一個玩笑。
😂❤️|We laugh with joy.|我們開心地笑。
?What should visitors do first?|訪客要先做什麼？|Take a shower.|Eat lunch.|Sing a song.|2
?How long can Tim swim?|Tim 可以游多久？|Almost an hour.|Ten minutes.|All day.|5
?Is there a fish in the pool?|游泳池裡有魚嗎？|No, it is a joke.|Yes, a big one.|Yes, two fish.|7
@58|A Special Meal|特別的一餐
👨‍🍳❤️|Dad makes a special meal for Mom.|爸爸為媽媽做特別的一餐。
🍳|He puts food in the wok and closes the lid.|他把食物放進炒鍋，蓋上蓋子。
🧹🛋️|I organize the living room.|我整理客廳。
🌹|I put a rose on the wood table.|我把一朵玫瑰放在木頭桌子上。
⭐🕰️|There is a star on the wall, below the clock.|牆上有一顆星星，在時鐘下面。
📸|There are family photos everywhere.|到處都是家人的照片。
🤵👞|Dad wears a suit and a new pair of shoes.|爸爸穿西裝和一雙新鞋。
🛋️🎷|They sit on the sofa and listen to jazz.|他們坐在沙發上聽爵士樂。
💋|Mom gives him a kiss.|媽媽親他一下。
?Who makes the meal?|誰做飯？|Dad.|Mom.|I do.|1
?What do I put on the table?|我在桌上放什麼？|A rose.|A clock.|A shoe.|4
?What music do they listen to?|他們聽什麼音樂？|Jazz.|Rock.|The piano.|8
@59|Mother's Day by the Sea|海邊的母親節
🌊🏨|It is Mother's Day, and we stay at a hotel by the sea.|今天是母親節，我們住在海邊的飯店。
🍕🍲|"Would you like pizza or soup?" Dad asks.|「你想要披薩還是湯？」爸爸問。
🌶️😣|The soup has too much pepper, and my throat hurts.|湯裡的胡椒太多，我的喉嚨很痛。
💧😂|"Someone needs water!" Mom says.|「有人需要水！」媽媽說。
💡💧|Water is a good solution.|水是好的解決方法。
🏬|Then we go to a department store.|然後我們去百貨公司。
🍓🫙|In the food department, we buy some jam.|我們在食品部買了一些果醬。
🧴|We also buy cream for Mom's skin.|我們也買了媽媽擦皮膚的乳霜。
🦵😫|My leg is tired, but I am happy.|我的腿很累，但是我很開心。
?Where is the hotel?|飯店在哪裡？|By the sea.|On a hill.|Near the school.|1
?What is wrong with the soup?|湯有什麼問題？|Too much pepper.|Too cold.|Too sweet.|3
?What do we buy in the food department?|我們在食品部買什麼？|Jam.|Pizza.|Shoes.|7
@60|At the Bakery|在麵包店
❄️☀️|It was snowy last week, but it is sunny today.|上星期下雪，但是今天是晴天。
🚕🥖|We take a taxi to a bakery.|我們搭計程車去麵包店。
🔔🚪|I hear the bell on the door.|我聽到門上的鈴聲。
🍯🍞|They sell honey bread here.|這裡賣蜂蜜麵包。
😱🍞|"Don't drop it!" Mom says, but I do.|「不要弄掉了！」媽媽說，但我還是弄掉了。
🐜🍞|An ant tries to reach the bread.|一隻螞蟻想要拿到麵包。
🐜🌍|Ants are common on the earth.|螞蟻在地球上很常見。
👮🍞|"It is my treat," a police officer says, and he buys me a new one.|「我請客。」一位警察說，他買了一個新的給我。
❤️|What a kind act!|多麼親切的行為！
?How do we go to the bakery?|我們怎麼去麵包店？|By taxi.|By bus.|We walk.|2
?What bread do they sell?|他們賣什麼麵包？|Honey bread.|Fruit bread.|Beef bread.|4
?Who buys me new bread?|誰買新麵包給我？|A police officer.|Mom.|The ant.|8
@61|The Big Moon|大月亮
🌕❓|"Have you ever seen such a big moon?" I ask.|「你看過這麼大的月亮嗎？」我問。
🪟👧|I am not alone. My sister is at the window, too.|我不是一個人，我妹妹也在窗邊。
🌕➡️|The moon is in the east.|月亮在東邊。
🍔🕳️|It looks like a hamburger with a hole!|它看起來像一個有洞的漢堡！
📖ℹ️|We read some helpful information about it.|我們讀了一些有幫助的月亮資料。
🚶💪|Then we walk one mile in total. It is healthy.|然後我們一共走了一英里，這樣很健康。
🖼️💪|I hang a picture of the moon, and my arm is tired.|我掛上一張月亮的圖，手臂好酸。
🌧️|"It is likely to rain tomorrow," she says.|「明天可能會下雨。」她說。
?Where is the moon?|月亮在哪一邊？|In the east.|In the west.|In the south.|3
?What does the moon look like?|月亮看起來像什麼？|A hamburger.|A ball.|A fish.|4
?How far do we walk?|我們走多遠？|One mile.|Ten miles.|Five miles.|6
@62|Where Is the Post Office?|郵局在哪裡？
🙋🏤|"Excuse me, sir. Where is the post office?" I ask.|「先生，不好意思，郵局在哪裡？」我問。
🛒👍|"It is next to the supermarket. It is very convenient."|「在超市旁邊，非常方便。」
🏍️🔧|He has to fix his motorcycle.|他必須修他的機車。
🤕|"I have a headache, but it is not serious," he says.|「我頭痛，但是不嚴重。」他說。
☀️🧥|"It is the effect of the hot sun." He takes off his coat.|「是大太陽的影響。」他脫下外套。
✈️|We see a plane in the sky.|我們看到天上有一架飛機。
🥛🐄|At the supermarket, I buy milk with a cow on the box.|在超市，我買了盒子上有乳牛的牛奶。
🥧🥬|I will bake a vegetable pie tonight.|今晚我會烤一個蔬菜派。
?Where is the post office?|郵局在哪裡？|Next to the supermarket.|Behind the school.|In the park.|2
?What does the man have to fix?|那位先生要修什麼？|His motorcycle.|His coat.|His phone.|3
?What will I bake?|我會烤什麼？|A vegetable pie.|A fruit cake.|Some bread.|8
@63|On the River|在河上
⛵❤️|My uncle's hobby is to sail. He loves nature.|我叔叔的興趣是開帆船，他熱愛大自然。
🐦☁️|The sky is full of birds.|天空滿滿都是鳥。
🌉|We pass under a bridge.|我們從一座橋下經過。
🚣|"This is your chance to row," he says.|「這是你划船的機會。」他說。
😨👍|I am afraid, but I am careful.|我很害怕，但是我很小心。
💪|It is good for my body.|這對我的身體很好。
🥤🌊|We see a cola can in the water.|我們看到水裡有一個可樂罐。
🗑️😟|"A thousand people leave garbage here," he says.|「有一千個人在這裡留下垃圾。」他說。
?What is my uncle's hobby?|叔叔的興趣是什麼？|To sail.|To cook.|To paint.|1
?What is in the sky?|天上有什麼？|Birds.|A plane.|Stars.|2
?What is in the water?|水裡有什麼？|A cola can.|A shoe.|A hat.|7
@64|The Missing Hat|不見的帽子
🚄🌅|We arrive in Tainan in the morning.|我們早上到達台南。
⛪🙏|We visit an old church. People thank God there.|我們參觀一座老教堂，人們在那裡感謝上帝。
🌳|We sit on the grass in the middle of a park.|我們坐在公園中間的草地上。
📝❓|Mom reads her list. "One item is missing!"|媽媽看她的清單。「少了一樣東西！」
👒💵|It is a pink hat. The price was low.|是一頂粉紅色的帽子，價錢很便宜。
🎉😄|"Surprise! Here it is," Dad says with a smile.|「驚喜！在這裡。」爸爸笑著說。
🏛️📝|I write a report: "How can we protect old buildings?"|我寫一份報告：「我們要怎麼保護老房子？」
?Where do we go?|我們去哪裡？|Tainan.|Taipei.|Japan.|1
?What is missing?|什麼不見了？|A pink hat.|A red bag.|A phone.|5
?Who has the hat?|帽子在誰那裡？|Dad.|Mom.|A teacher.|6
@65|The Tea Boss|賣茶的老闆
🍵👨‍💼|Mr. Hu is the boss of a small tea business.|胡先生是一家小茶行的老闆。
🌱⛰️|They grow tea on a hill.|他們在山丘上種茶。
♨️|"First, boil the water," he says.|「首先，把水煮開。」他說。
🏮|Tea is a major part of our culture.|茶是我們文化裡重要的部分。
⚖️👷|In his shop, all workers are equal.|在他店裡，所有員工都平等。
📖🎹|He likes to read a comic book or play the piano.|他喜歡看漫畫書或彈鋼琴。
🪁🎨|His children paint a kite. "Can you hold it?" "I don't mind."|他的孩子們在畫風箏。「你可以拿著嗎？」「我不介意。」
📬❤️|He gets mail: "Your tea is great. Please continue!"|他收到信：「你的茶很棒，請繼續！」
?What does Mr. Hu sell?|胡先生賣什麼？|Tea.|Kites.|Books.|1
?What should you do first?|首先要做什麼？|Boil the water.|Paint a kite.|Read a book.|3
?What do his children paint?|他的孩子們畫什麼？|A kite.|A wall.|A cup.|7
@66|Mei from Singapore|新加坡來的 Mei
👧🇸🇬|Mei is a shy girl from Singapore.|Mei 是一個從新加坡來的害羞女孩。
🔤👍|She can spell many simple English words.|她會拼很多簡單的英文單字。
📮|She likes to sort her cards. Each card has a stamp on it.|她喜歡整理卡片，每張卡片上都有郵票。
🦵😟|Her left leg is weak.|她的左腿沒有力氣。
🪜⚠️|"Don't slip on the stair!" I say, and I support her.|「不要在樓梯上滑倒！」我說，然後扶著她。
🎻🎭|She plays the violin in a school production.|她在學校的表演中拉小提琴。
🎵🍬|Her music is sweet. She loves rock music, too.|她的音樂很甜美，她也愛搖滾樂。
✋👏|"Raise your hand if you like it!" our teacher says.|「喜歡的請舉手！」我們老師說。
?Where is Mei from?|Mei 從哪裡來？|Singapore.|Japan.|The USA.|1
?What does she play?|她演奏什麼？|The violin.|The piano.|The drum.|6
?Which leg is weak?|哪一隻腿沒有力氣？|The left one.|The right one.|Both legs.|4
@67|A Trip to the Ocean|海洋之旅
👦🎓|My brother is in college.|我哥哥在念大學。
🎯🌊|His goal is to see the ocean.|他的目標是看海。
🏝️🗺️|He goes on a tour of an island.|他參加一座島的旅行團。
👮🌊|"The water level is high today," an official says.|「今天水位很高。」一位官員說。
🐟🍽️|It is a custom to eat fish there.|在那裡吃魚是一種習俗。
🎣✨|He tries to catch a fish with a blue tail. It looks like magic!|他想抓一條藍尾巴的魚，看起來像魔法！
🤒💊|Then he has a fever and a sore throat. He takes some medicine.|然後他發燒、喉嚨痛，他吃了一些藥。
📖❓|"Is this magazine yours?" a nurse asks.|「這本雜誌是你的嗎？」護理師問。
?What is his goal?|他的目標是什麼？|To see the ocean.|To buy a boat.|To be a nurse.|2
?What color is the tail?|尾巴是什麼顏色？|Blue.|Red.|Yellow.|6
?Why does he take medicine?|他為什麼吃藥？|He has a fever.|He is hungry.|He is thirsty.|7
@68|The Reporter|記者
☁️👩‍🏫|It is a cloudy Teacher's Day.|這是一個多雲的教師節。
🎤🏘️|A reporter drives to a small village by herself.|一位記者自己開車到一個小村莊。
🎭🔍|She looks for a local actor.|她在找一位當地的演員。
⬆️🪨|"Go straight. His house is behind a big stone," a man says.|「直走，他家在一塊大石頭後面。」一個男人說。
🕘|It is a quarter to ten.|現在是九點四十五分。
🚗❌|There is a minor problem. There is no space for her car.|有一個小問題，沒有地方停她的車。
💡👍|They solve it together.|他們一起解決了。
📷🍂|She uses her camera. Fall is the best season for photos!|她用她的相機。秋天是最適合拍照的季節！
?What day is it?|今天是什麼日子？|Teacher's Day.|Mother's Day.|Christmas.|1
?Who does the reporter look for?|記者在找誰？|An actor.|A doctor.|A singer.|3
?Where is his house?|他家在哪裡？|Behind a big stone.|Near the sea.|On a hill.|4
@69|New Year's Day|元旦
🎊💨|It is a windy New Year's Day.|這是一個颳風的元旦。
📞🇨🇦|My aunt calls from Canada.|我阿姨從加拿大打電話來。
🌊✈️|It is far away, across the sea.|那裡很遠，在海的另一邊。
🍲🐔|Mom cooks chicken and cabbage in a big pot.|媽媽用大鍋子煮雞肉和高麗菜。
🐸📄|My brother makes a paper frog.|我弟弟做了一隻紙青蛙。
🦷👨‍⚕️|"In the future, I want to be a dentist," he says.|「未來，我想當牙醫。」他說。
😊👏|We are proud of him.|我們以他為榮。
😳📔|"Don't embarrass me!" he says. I write it in my diary.|「不要讓我不好意思！」他說。我把這件事寫在日記裡。
?Where is my aunt?|我阿姨在哪裡？|In Canada.|In Japan.|In Taiwan.|2
?What does my brother make?|我弟弟做了什麼？|A paper frog.|A pot.|A cake.|5
?What does he want to be?|他想當什麼？|A dentist.|A cook.|A teacher.|6
@70|Our Secret|我們的祕密
🍁🛵|In autumn, Grandpa and I ride a scooter to the north.|秋天，爺爺和我騎機車到北部。
🪖✍️|He was a soldier, and now he is a writer.|他以前是軍人，現在是作家。
🚡🗼|We take a cable car to an old tower.|我們搭纜車到一座老塔。
🍖👨‍🍳|A vendor sells barbecue there.|有個攤販在那裡賣烤肉。
😣|I eat too much, and my stomach hurts.|我吃太多了，肚子好痛。
🤒|"I feel ill," I say.|「我覺得不舒服。」我說。
💡|"Here is some useful advice: don't eat too fast."|「給你一個有用的建議：不要吃太快。」
🤫|"Remember, this is our secret!"|「記得，這是我們的祕密！」
?What does Grandpa do now?|爺爺現在做什麼？|He is a writer.|He is a soldier.|He is a vendor.|2
?What does the vendor sell?|攤販賣什麼？|Barbecue.|Books.|Hats.|4
?Why does my stomach hurt?|我為什麼肚子痛？|I eat too much.|I am hungry.|I drink cold water.|5
@71|The Magician|魔術師
🎩🏘️|A magician comes to my hometown.|一位魔術師來到我的家鄉。
🌙✨|The sky is clear tonight.|今晚天空很晴朗。
🎭|The leader of the show wears an iron mask.|表演的領隊戴著鐵面具。
🔥👍|"Fire is one element of our show. There is no danger," he says.|「火是我們表演的一個元素，沒有危險。」他說。
🥏🍰|He turns a frisbee into a dessert!|他把飛盤變成甜點！
👒❓|"Is this hat yours?" "No, it is hers."|「這頂帽子是你的嗎？」「不，是她的。」
😅|"It was my mistake. I never lie!"|「是我弄錯了，我從不說謊！」
💍|"Will you marry me?" he asks her.|「你願意嫁給我嗎？」他問她。
🏆|We can't compare this show with others. It is the best!|這場表演沒有別的可以比，它是最棒的！
?Who comes to my hometown?|誰來到我的家鄉？|A magician.|A dentist.|A singer.|1
?What does the frisbee become?|飛盤變成什麼？|A dessert.|A hat.|A bird.|5
?What does the leader wear?|領隊戴著什麼？|An iron mask.|A red cap.|A blue suit.|3
@72|The Actress on the Ship|船上的女演員
🎬🚢|An actress is on a ship.|一位女演員在船上。
🧭⬇️|It goes south, not west.|船往南開，不是往西。
🐦🚢|Many birds fly above it.|很多鳥在船的上方飛。
😱🌊|The ship begins to shake.|船開始搖晃。
✋|"Don't rush! There is oil on the floor," the owner says.|「不要急！地板上有油。」船主說。
💡❌|"Please turn off the lights."|「請關掉燈。」
🙅|Two men refuse to help. They only think of themselves.|兩個男人拒絕幫忙，他們只想到自己。
🎥😆|Is it possible? It is only a movie trick!|這可能嗎？只是電影的特效！
🕊️|At last, there is peace.|最後，一切恢復平靜。
?Where does the ship go?|船往哪裡開？|South.|West.|North.|2
?What is on the floor?|地板上有什麼？|Oil.|Water.|Paper.|5
?Is the story real?|這件事是真的嗎？|No, it is a movie.|Yes, it is real.|Yes, it is on the news.|8
@73|A Family Affair|家裡的大事
🪖🇺🇸|Tom's dad was in the army in America.|Tom 的爸爸以前在美國當兵。
🎂👨‍👩‍👦|Today is his birthday. It is a big family affair.|今天是他的生日，這是家裡的大事。
💵❌|Tom has no cash for a gift.|Tom 沒有現金買禮物。
✈️🚲|"I can make a toy airplane. May I borrow your bicycle?" he asks me.|「我可以做一架玩具飛機。我可以借你的腳踏車嗎？」他問我。
👍|"Good choice!" I say.|「很好的選擇！」我說。
🎲😠|Then they play a game. "Don't cheat!" Dad is not angry.|然後他們玩遊戲。「不要作弊！」爸爸沒有生氣。
🎀🕯️|At the bottom of a box, there is a candle with a red bow.|箱子的底部有一根綁著紅色蝴蝶結的蠟燭。
📸|Click! I take a photo of them.|喀嚓！我幫他們拍了一張照片。
👦➡️👨|"You are almost an adult now," Dad tells Tom.|「你快要是大人了。」爸爸告訴 Tom。
?Whose birthday is it?|今天是誰的生日？|Tom's dad's.|Tom's.|My mom's.|2
?What can Tom make?|Tom 會做什麼？|A toy airplane.|A cake.|A bicycle.|4
?What is in the box?|箱子裡有什麼？|A candle.|Some cash.|A phone.|7
@74|The Duck by the Factory|工廠旁的鴨子
🏭🌑|The old factory is dark and empty.|那間舊工廠又暗又空。
⚠️|"Don't go in. It is dangerous," Dad says.|「不要進去，很危險。」爸爸說。
🦆|A duck lives near it.|有一隻鴨子住在附近。
☀️💧|The climate is dry, so the duck needs water.|氣候很乾燥，所以鴨子需要水。
🦆🍞|We feed it every day, but we never force it to eat.|我們每天餵牠，但是從不強迫牠吃。
🥤🗑️|I pick up an old comb and a Coke bottle.|我撿起一把舊梳子和一個可樂瓶。
💪|If we fail, we try again.|如果失敗了，我們就再試一次。
🌟|Small things make a big difference.|小事情會帶來很大的不同。
😊|It is a good feeling, and I am glad.|這種感覺很好，我很高興。
?How is the factory?|工廠怎麼樣？|Dark and empty.|New and bright.|Small and clean.|1
?What lives near the factory?|什麼住在工廠附近？|A duck.|A dog.|A goat.|3
?What does the duck need?|鴨子需要什麼？|Water.|A comb.|Coke.|4
@75|A Huge Egg|超大的蛋
👴🌾|Mr. Gao lives by himself on a small piece of land.|高先生自己住在一小塊土地上。
🪿🥚|He has a goose. It can lay a huge egg!|他有一隻鵝，牠會下很大的蛋！
👧🐨|His granddaughter wears a koala hat.|他的孫女戴著無尾熊帽子。
📏|"I can measure the egg by myself," she says.|「我可以自己量這顆蛋。」她說。
🍞😲|"It is as big as a loaf of bread!"|「它跟一條麵包一樣大！」
👾❓|"Is it a monster egg?"|「這是怪獸的蛋嗎？」
🏃‍♀️🦵|She runs in the hall and hurts her knee.|她在走廊跑步，膝蓋受傷了。
🍀🧺|"The egg will bring good luck. I can lend you a basket," he says.|「這顆蛋會帶來好運，我可以借你籃子。」他說。
?What animal does Mr. Gao have?|高先生有什麼動物？|A goose.|A koala.|A dog.|2
?How big is the egg?|蛋有多大？|As big as a loaf of bread.|As big as a car.|As big as a hat.|5
?What does she hurt?|她哪裡受傷？|Her knee.|Her head.|Her hand.|7
@76|Our Project|我們的計畫
♻️📰|Our project is to recycle newspaper.|我們的計畫是回收報紙。
👧👦💪|We do it by ourselves.|我們自己動手做。
👩🦜|Our neighbor gives us one pound of paper. She has a parrot.|鄰居給我們一磅的紙，她有一隻鸚鵡。
🧅😢|We help her cut an onion. It is painful!|我們幫她切洋蔥，好痛苦！
🥽👀|My eyes need protection.|我的眼睛需要保護。
🦜📜|The parrot can say a poem!|那隻鸚鵡會念一首詩！
😰👖|I am nervous, and I put my hand in my pocket.|我很緊張，把手放進口袋。
🌈|"Look! A rainbow! It is ours!"|「你看！彩虹！那是我們的！」
?What do we recycle?|我們回收什麼？|Newspaper.|Bottles.|Clothes.|1
?What animal does the neighbor have?|鄰居有什麼動物？|A parrot.|A cat.|A rabbit.|3
?What can the parrot do?|鸚鵡會做什麼？|Say a poem.|Cut an onion.|Draw a picture.|6
@77|Jay Makes Supper|Jay 做晚餐
👦👩‍💼|Jay is a teenager, and his mom is a secretary.|Jay 是青少年，他媽媽是祕書。
🏢💰|She works for a rich man, and she is always busy.|她替一位有錢人工作，總是很忙。
🍽️|Today, Jay makes supper.|今天，Jay 做晚餐。
🧽🚰|His first task is to clean the sink.|他的第一個任務是清洗水槽。
🧦😲|There is a sock in it! What a sight!|裡面有一隻襪子！真是奇景！
👟🥶|He has only one sneaker on. The temperature is low, and his toe is cold.|他只穿一隻運動鞋。氣溫很低，他的腳趾好冷。
🪢🔥|He jumps with a rope to get warm.|他跳繩讓身體變暖。
🍞🥚|Then he makes toast and eggs.|然後他做了吐司和蛋。
❤️👩|"To tell you the truth, I respect you, Mom," he says.|「老實說，媽，我很尊敬你。」他說。
?What does Jay's mom do?|Jay 的媽媽做什麼工作？|She is a secretary.|She is a cook.|She is a nurse.|1
?What is in the sink?|水槽裡有什麼？|A sock.|A spoon.|A fish.|5
?What does Jay make?|Jay 做了什麼？|Toast and eggs.|Rice and beef.|A cake.|8
@78|The Red Balloon|紅氣球
👶🎈|A baby has a red balloon.|一個寶寶有一顆紅氣球。
💨🎈|The wind takes it away.|風把它吹走了。
👀❓|We can't see it anywhere.|我們到處都看不到它。
🐶🔊|Then a dog begins to bark.|然後有一隻狗開始叫。
🧱🎈|The balloon is against a wall.|氣球靠在一面牆上。
👩‍🍳❓|"Does it belong to you?" a waitress asks.|「這是你的嗎？」一位女服務生問。
💔❤️|"I admit it is ugly now, but it has value for my baby," his mom says.|「我承認它現在很醜，但它對我的寶寶很有價值。」他媽媽說。
♻️|"Don't waste it. I can fix it."|「不要浪費，我可以修好它。」
🎈🎈|More balloons appear in the area.|這一區出現了更多氣球。
👶😊|The baby does not cry anymore.|寶寶不再哭了。
?What color is the balloon?|氣球是什麼顏色？|Red.|Blue.|Green.|1
?What takes the balloon away?|什麼把氣球帶走？|The wind.|A dog.|A waitress.|2
?Where is the balloon?|氣球在哪裡？|Against a wall.|In a tree.|Under a table.|5
@79|A Brave Teacher|勇敢的老師
👨‍🏫💪|Mr. Bai had cancer, but he is well now.|白老師得過癌症，但他現在好了。
🌟|He is a brave teacher.|他是一位勇敢的老師。
🎉|We celebrate with him today.|我們今天和他一起慶祝。
🥕🎂|I carry a carrot cake.|我拿著一個紅蘿蔔蛋糕。
🍭|Ann brings cotton candy. Besides, she draws a heart with chalk.|Ann 帶了棉花糖。而且，她用粉筆畫了一顆愛心。
🐛🧢|"There is a bug on your cap!" I say.|「你的帽子上有一隻蟲！」我說。
🤪|Everyone goes crazy!|大家都瘋狂了！
🔟😌|"Count to ten," Mr. Bai says.|「數到十。」白老師說。
🩸❤️|Then we have a conversation about giving blood.|然後我們聊捐血的事。
?How is Mr. Bai now?|白老師現在怎麼樣？|He is well.|He is angry.|He is sick.|1
?What cake do I carry?|我拿什麼蛋糕？|A carrot cake.|A fruit cake.|An ice cake.|4
?Where is the bug?|蟲在哪裡？|On his cap.|On the cake.|On the desk.|6
@80|The Fisherman in the Fog|霧中的漁夫
🌍💬|We have a discussion in geography class.|我們在地理課討論。
🤒|Ann has the flu, so she is not here.|Ann 得了流感，所以不在。
🇫🇷📖|We create a story about France and use a dictionary.|我們編一個法國的故事，還用了字典。
🎣🌫️|A fisherman is lost in the fog.|一位漁夫在霧裡迷路了。
😨|"I don't want to die!" he says.|「我不想死！」他說。
👗🧭|A girl in a white dress is his guide.|一個穿白洋裝的女孩當他的嚮導。
🏘️|They enter a small town. He did not expect it!|他們進入一個小鎮，他完全沒有想到！
🐟😊|The fish in his boat are dead, but he is safe.|他船上的魚死了，但是他很平安。
🤝|It is a story of friendship.|這是一個友情的故事。
?Why is Ann not here?|Ann 為什麼不在？|She has the flu.|She is late.|She is in France.|2
?Who is lost in the fog?|誰在霧裡迷路？|A fisherman.|A teacher.|A nurse.|4
?What is the girl wearing?|女孩穿什麼？|A white dress.|A red coat.|A blue hat.|6
@81|The Lawyer's Hero|律師的英雄
💌🇭🇰|A lawyer in Hong Kong gets an invitation.|香港的一位律師收到邀請。
📺🎤|It is an interview on TV.|是一個電視訪問。
🍜🍋|He has no time, so he eats instant noodles and drinks lemon tea.|他沒有時間，所以吃泡麵、喝檸檬茶。
🦸❓|"Who is your hero?" a woman asks.|「誰是你的英雄？」一位女士問。
🤴📖|"He is a king in a story."|「他是故事裡的一位國王。」
🏹🐑|"A hunter wants to kill a lamb, and the king saves it."|「一個獵人想殺一隻小羊，國王救了牠。」
❤️|"He may lack money, but he has a kind heart."|「他也許缺錢，但是他有一顆善良的心。」
🙏|"To be honest, I hope to be like him."|「老實說，我希望像他一樣。」
😄|They laugh together.|他們一起笑了。
?Where is the lawyer?|律師在哪裡？|In Hong Kong.|In Tainan.|In Canada.|1
?What does he eat?|他吃什麼？|Instant noodles.|Beef.|Pizza.|3
?Who is his hero?|他的英雄是誰？|A king.|A hunter.|A lawyer.|5
@82|New Year's Eve|除夕夜
🎆|It is New Year's Eve.|今天是除夕夜。
📬🥭|The mail carrier brings a big pack of fruit.|郵差送來一大包水果。
📝❤️|There is a note: "For a mango lover."|有一張紙條：「給愛吃芒果的人。」
📓🥩🥛|Mom writes in her notebook: meat and one liter of milk.|媽媽在筆記本上寫：肉和一公升牛奶。
💻💵|We shop online and spend less money.|我們在網路上買東西，花比較少錢。
🛑💰|"Five hundred dollars is our limit," Mom says.|「五百元是我們的上限。」媽媽說。
📺🖼️|On TV, I notice a painting from a national museum.|我在電視上注意到一幅國家博物館的畫。
🥭😆|It is a picture of a mango!|畫的是一顆芒果！
?Who brings the fruit?|誰送水果來？|The mail carrier.|Dad.|A teacher.|2
?How much is our limit?|我們的上限是多少錢？|Five hundred dollars.|Fifty dollars.|One thousand dollars.|6
?What is in the painting?|畫裡有什麼？|A mango.|A cow.|A mountain.|8
@83|The Lost Ring|不見的戒指
🚂🐢|We are on a slow train.|我們在一班慢車上。
📖🤫|Everyone is silent, and I study for a quiz.|大家都很安靜，我在準備小考。
🚭|"Do not smoke here," the sign says.|「這裡不可以抽菸。」告示牌寫著。
🍵👍|They serve tea, and the service is good.|他們提供茶，服務很好。
👋😟|A passenger touches my shoulder. "I lost my ring somewhere!"|一位乘客碰我的肩膀。「我的戒指不知道掉在哪裡了！」
💺🔍|"It is probably under your seat," I say.|「可能在你的座位下面。」我說。
💍✨|I find the pretty ring!|我找到那只漂亮的戒指了！
😊🙏|She is pleased, and her thanks are sincere.|她很高興，她的感謝很真誠。
😄|"It is my pleasure," I say.|「這是我的榮幸。」我說。
?Where are we?|我們在哪裡？|On a train.|On a plane.|At school.|1
?What does the passenger lose?|乘客弄丟什麼？|A ring.|A hat.|A ticket.|5
?Where is it probably?|它可能在哪裡？|Under her seat.|In her bag.|On the table.|6
@84|The Turtle and the Wallet|烏龜和錢包
🍳❤️|This term, cooking is my favorite subject.|這學期，烹飪是我最喜歡的科目。
🏫🌄|Our class goes to Taichung. The view is beautiful.|我們班去台中，風景很美。
🍅🍲|We make tomato soup.|我們做番茄湯。
🥄😋|"Taste it with this spoon," our teacher says.|「用這支湯匙嚐嚐看。」老師說。
🦷😣|It is good. I have a toothache, though.|很好喝，不過我牙齒痛。
😱👛|Ben is in trouble. He can't find his wallet.|Ben 有麻煩了，他找不到錢包。
🐢🛁|There is a turtle in a tub of water.|有一隻烏龜在一盆水裡。
👛🐢|The wallet is under the turtle!|錢包在烏龜下面！
💎🎤|"You found my treasure!" Ben gives a funny speech.|「你找到我的寶藏了！」Ben 發表一段好笑的演講。
?Where does our class go?|我們班去哪裡？|Taichung.|Taipei.|Tainan.|2
?What soup do we make?|我們做什麼湯？|Tomato soup.|Fish soup.|Beef soup.|3
?Where is the wallet?|錢包在哪裡？|Under the turtle.|In the soup.|On the bus.|8
@85|A Letter from Abroad|國外的來信
🕗✉️|At eight A.M., I get a letter from abroad.|早上八點，我收到一封國外的來信。
🏠✍️|My name and address are on it.|上面有我的名字和地址。
🏫❌|It is from Amy. She was absent from school last month.|是 Amy 寄來的，她上個月沒來上學。
🤕|She had an accident.|她發生了意外。
🚶‍♀️🌳|Now she is able to walk in the yard.|現在她能夠在院子裡走路了。
📖😊|"Actually, I read a whole book!" she writes.|「其實，我讀完了一整本書！」她寫道。
🎨|"In addition, I learned to draw. Please accept my picture."|「另外，我學會畫畫了。請收下我的圖。」
⭐💪|She is an active girl with great ability.|她是一個活潑又很有能力的女孩。
🙏🎯|I wish her well. She can achieve her goal.|我祝福她一切順利，她可以達成目標。
?What do I get at eight A.M.?|早上八點我收到什麼？|A letter.|A phone.|A cake.|1
?Why was Amy absent?|Amy 為什麼沒來上學？|She had an accident.|She was lazy.|She was on a tour.|4
?What did Amy learn?|Amy 學會什麼？|To draw.|To swim.|To cook.|7
`;
window.LESSON_PAT = `
@是什麼、怎麼樣|I 用 am。You、We、They 用 are。He、She、It 用 is。|誰 ＋ am／is／are ＋ 是什麼|She are my sister.|She is my sister.
I [am] a student.|我是學生。|is／are|I 後面用 am。
She [is] my sister.|她是我姊姊。|are／am|She 是一個人，用 is。
They [are] my friends.|他們是我的朋友。|is／am|They 是很多人，用 are。
He [is] very tall.|他很高。|are／am|He 是一個人，用 is。
We [are] happy today.|我們今天很開心。|is／am|We 是很多人，用 are。
@有……|說「某個地方有東西」。一個用 There is，很多個用 There are。|There is／are ＋ 東西 ＋ 地方|There is two cats here.|There are two cats here.
There [is] a book on the desk.|書桌上有一本書。|are／have|一本書，用 is。
There [are] two cats here.|這裡有兩隻貓。|is／has|兩隻，用 are。
There [is] some water in the cup.|杯子裡有一些水。|are／have|水不能一個一個數，用 is。
There [are] many people in the park.|公園裡有很多人。|is／has|很多人，用 are。
[Is] there a bus stop near here?|這附近有公車站嗎？|Are／Do|一個公車站，用 Is。
@會、可以|can 是「會、可以」。後面的動作不用變。|誰 ＋ can ＋ 動作（不變）|He can swims.|He can swim.
He can [swim].|他會游泳。|swims／swimming|can 後面的動作不變。
I can [ride] a bike.|我會騎腳踏車。|riding／rides|can 後面的動作不變。
She [can] cook dinner.|她會煮晚餐。|cans／is|誰都用 can，不加 s。
I [can't] open the door.|我打不開門。|am not／don't can|「不會、不可以」是 can't。
[Can] you help me, please?|可以請你幫我嗎？|Are／Cans|問「可以嗎」，Can 放最前面。
@他、她的動作加 s|他、她、牠一個人做，動作後面加 s。|He／She／It ＋ 動作加 s|She like music.|She likes music.
She [likes] music.|她喜歡音樂。|like／liking|She 是一個人，加 s。
He [plays] tennis every day.|他每天打網球。|play／playing|He 是一個人，加 s。
I [play] tennis every day.|我每天打網球。|plays／playing|I 不用加 s。
My mom [goes] to work by bus.|我媽媽搭公車上班。|go／going|媽媽是一個人，go 變 goes。
They [live] in Taipei.|他們住在台北。|lives／living|They 是很多人，不加 s。
@問「……嗎？」|問動作，用 Do 或 Does 開頭。後面的動作不變。|Do／Does ＋ 誰 ＋ 動作（不變）|Does he likes tea?|Does he like tea?
[Do] you like tea?|你喜歡茶嗎？|Does／Are|you 用 Do。
[Does] he like tea?|他喜歡茶嗎？|Do／Is|he 是一個人，用 Does。
Does she [have] a dog?|她有狗嗎？|has／having|前面有 Does，動作不變。
[Do] they live here?|他們住這裡嗎？|Does／Are|they 是很多人，用 Do。
Yes, he [does].|是的，他是。|do／is|用 Does 問，就用 does 回答。
@不……|「不做」用 don't 或 doesn't。後面的動作不變。|誰 ＋ don't／doesn't ＋ 動作（不變）|He don't eat fish.|He doesn't eat fish.
I [don't] like milk.|我不喜歡牛奶。|doesn't／am not|I 用 don't。
He [doesn't] eat fish.|他不吃魚。|don't／isn't|He 是一個人，用 doesn't。
She doesn't [watch] TV.|她不看電視。|watches／watching|doesn't 後面的動作不變。
We [don't] have class today.|我們今天沒有課。|doesn't／aren't|We 用 don't。
My dad [doesn't] drink coffee.|我爸爸不喝咖啡。|don't／isn't|爸爸是一個人，用 doesn't。
@正在做……|現在正在做，用 am／is／are，動作加 ing。|誰 ＋ am／is／are ＋ 動作 ing|I am read a book.|I am reading a book.
I am [reading] a book.|我正在看書。|read／reads|正在做，動作加 ing。
She is [cooking] now.|她現在正在煮飯。|cook／cooks|now 是現在，用 ing。
They [are] playing games.|他們正在玩遊戲。|is／do|They 用 are。
What [are] you doing?|你正在做什麼？|do／is|you 用 are。
Look! The dog is [running].|你看！狗正在跑。|run／runs|Look! 是現在看到，用 ing。
@問什麼、誰、哪裡|What 問東西，Who 問人，Where 問地方。|What／Who／Where ＋ is／are ＋ ……？|What is my bag?（想問在哪裡）|Where is my bag?
[What] is this? It is a pen.|這是什麼？這是一枝筆。|Who／Where|回答是東西，用 What。
[Who] is she? She is my aunt.|她是誰？她是我阿姨。|What／Where|回答是人，用 Who。
[Where] is my bag? It is on the chair.|我的包包在哪裡？在椅子上。|What／Who|回答是地方，用 Where。
[When] is your birthday? It is in May.|你的生日是什麼時候？在五月。|Where／Who|回答是時間，用 When。
[Why] are you late? I missed the bus.|你為什麼遲到？我沒搭上公車。|What／When|回答是原因，用 Why。
@多少|可以一個一個數，用 How many。不能數或問價錢，用 How much。|How many ＋ 很多個的東西｜How much ＋ 水、錢|How many water do you need?|How much water do you need?
How [many] books do you have?|你有幾本書？|much／old|書可以數，用 many。
How [much] water do you need?|你需要多少水？|many／long|水不能數，用 much。
How [much] is this hat?|這頂帽子多少錢？|many／old|問價錢，用 much。
How many [apples] do you want?|你想要幾顆蘋果？|apple／an apple|How many 後面要加 s。
How [many] students are there?|有多少個學生？|much／tall|學生可以數，用 many。
@時間 in、on、at|幾點用 at。哪一天用 on。哪個月、哪一年用 in。|at ＋ 幾點｜on ＋ 哪一天｜in ＋ 月、年|I get up on seven.|I get up at seven.
I get up [at] seven.|我七點起床。|on／in|七點是幾點，用 at。
We have PE [on] Monday.|我們星期一有體育課。|at／in|星期一是哪一天，用 on。
My birthday is [in] June.|我的生日在六月。|on／at|六月是月份，用 in。
I take a shower [in] the evening.|我晚上洗澡。|on／at|早上、下午、晚上用 in the。
I went to bed [at] ten last night.|我昨晚十點上床睡覺。|on／in|十點是幾點，用 at。
@常常、總是|always 總是，often 常常，never 從不。放在動作前面，放在 is 後面。|誰 ＋ always／often／never ＋ 動作|I go always to bed at ten.|I always go to bed at ten.
I [always] brush my teeth at night.|我晚上總是刷牙。|never／am|意思是「總是」。
She [often] walks to school.|她常常走路上學。|never／is|意思是「常常」。
He is [never] late.|他從不遲到。|always／often|意思是「從不」。
I [usually] get up at six.|我通常六點起床。|never／am|意思是「通常」。
We [sometimes] eat out.|我們有時候在外面吃。|always／never|意思是「有時候」。
@以前是……|說以前，am 和 is 變 was，are 變 were。|誰 ＋ was／were ＋ ……|I am sick yesterday.|I was sick yesterday.
I [was] sick yesterday.|我昨天生病。|am／were|yesterday 是以前，用 was。
They [were] at home last night.|他們昨晚在家。|was／are|They 的以前用 were。
It [was] hot last week.|上星期很熱。|is／were|last week 是以前，用 was。
[Were] you busy yesterday?|你昨天忙嗎？|Are／Was|you 的以前用 Were。
She [wasn't] at school yesterday.|她昨天不在學校。|isn't／weren't|「以前不是」用 wasn't。
@以前做了……|說以前做的事，動作要換成過去的樣子。|誰 ＋ 動作 ed（或特別的字）|I go to the zoo yesterday.|I went to the zoo yesterday.
I [played] basketball yesterday.|我昨天打籃球。|play／playing|yesterday 是以前，加 ed。
We [went] to the zoo last Sunday.|我們上星期日去動物園。|go／goed|go 的以前是 went。
She [ate] an apple this morning.|她今天早上吃了一顆蘋果。|eat／eated|eat 的以前是 ate。
He [saw] a movie last night.|他昨晚看了一部電影。|sees／seed|see 的以前是 saw。
Dad [bought] a new car last year.|爸爸去年買了一輛新車。|buys／buyed|buy 的以前是 bought。
@問以前做了嗎|問以前的事，用 Did 開頭。後面的動作不變。|Did ＋ 誰 ＋ 動作（不變）|Did you went home?|Did you go home?
[Did] you go home yesterday?|你昨天回家了嗎？|Do／Were|yesterday 是以前，用 Did。
Did she [call] you last night?|她昨晚打電話給你嗎？|called／calls|有 Did，動作不變。
Did they [see] the movie?|他們看了那部電影嗎？|saw／seeing|有 Did，動作不變。
What [did] you eat for lunch yesterday?|你昨天午餐吃什麼？|do／were|問以前，用 did。
No, I [didn't].|沒有，我沒有。|don't／wasn't|用 Did 問，就用 didn't 回答。
@以前沒有做|「以前沒做」用 didn't。後面的動作不變。|誰 ＋ didn't ＋ 動作（不變）|I didn't ate lunch.|I didn't eat lunch.
I didn't [eat] lunch yesterday.|我昨天沒吃午餐。|ate／eating|didn't 後面的動作不變。
He [didn't] come to school yesterday.|他昨天沒來學校。|doesn't／wasn't|yesterday 是以前，用 didn't。
We didn't [watch] TV last night.|我們昨晚沒看電視。|watched／watches|didn't 後面的動作不變。
She didn't [go] to the party.|她沒去派對。|went／goes|didn't 後面的動作不變。
They [didn't] win the game last week.|他們上星期沒贏比賽。|don't／weren't|last week 是以前，用 didn't。
@請做、不要做|叫別人做事，動作放最前面。叫別人不要做，加 Don't。|（Please）＋ 動作｜Don't ＋ 動作|Don't running here.|Don't run here.
Please [sit] down.|請坐下。|sits／sitting|叫別人做，動作不變。
[Open] your book, please.|請打開你的書。|Opens／Opening|動作放最前面，不變。
[Don't] run in the classroom.|不要在教室裡跑。|Not／No|「不要」用 Don't。
Don't [touch] it.|不要碰它。|touching／touches|Don't 後面的動作不變。
Please [be] quiet.|請安靜。|is／are|叫別人「保持」用 be。
@我們一起……吧|邀別人一起做，用 Let's。後面的動作不變。|Let's ＋ 動作（不變）|Let's going home.|Let's go home.
Let's [go] home.|我們回家吧。|going／goes|Let's 後面的動作不變。
[Let's] play basketball.|我們打籃球吧。|Let／We|「一起做吧」用 Let's。
Let's [have] lunch together.|我們一起吃午餐吧。|having／has|Let's 後面的動作不變。
Let's [not] go out today.|我們今天不要出去吧。|don't／no|「不要」是 Let's not。
How about [seeing] a movie?|看電影怎麼樣？|see／saw|How about 後面，動作加 ing。
@想要做、需要做|want、need 後面接動作，中間要加 to。|誰 ＋ want／need ＋ to ＋ 動作|I want go home.|I want to go home.
I want [to go] home.|我想回家。|go／going|want 後面要加 to。
She wants [to buy] a hat.|她想買一頂帽子。|buy／buying|want 後面要加 to。
We need [to study] for the test.|我們需要為考試讀書。|study／studying|need 後面要加 to。
What do you want to [do]?|你想做什麼？|doing／does|to 後面的動作不變。
He [wants] to be a doctor.|他想當醫生。|want／wanting|He 是一個人，want 加 s。
@喜歡做……|enjoy 後面的動作要加 ing。like 後面可以加 ing。|誰 ＋ like／enjoy ＋ 動作 ing|I enjoy read books.|I enjoy reading books.
I enjoy [reading] books.|我很喜歡看書。|read／to read|enjoy 後面加 ing。
She likes [swimming].|她喜歡游泳。|swim／swims|like 後面可以加 ing。
They enjoy [singing] together.|他們喜歡一起唱歌。|sing／to sing|enjoy 後面加 ing。
Do you like [cooking]?|你喜歡煮飯嗎？|cooks／cooked|like 後面可以加 ing。
[Swimming] is fun.|游泳很好玩。|Swim／Swims|把動作當主角，加 ing。
@以後會……|will 是「以後會」。後面的動作不變。|誰 ＋ will ＋ 動作（不變）|I will calls you.|I will call you.
I will [call] you tomorrow.|我明天會打電話給你。|calls／called|will 後面的動作不變。
It [will] rain tomorrow.|明天會下雨。|is／was|tomorrow 是以後，用 will。
She will [be] fourteen next year.|她明年就十四歲了。|is／was|will 後面用 be。
We [won't] be late.|我們不會遲到。|don't／aren't|「以後不會」是 won't。
[Will] you come to my party tomorrow?|你明天會來我的派對嗎？|Did／Are|問以後，Will 放最前面。
@打算要……|已經想好要做，用 be going to。|誰 ＋ am／is／are ＋ going to ＋ 動作|I going to visit her.|I am going to visit her.
I [am] going to visit my grandma.|我打算去看奶奶。|is／do|I 用 am。
She is [going] to buy a phone.|她打算買手機。|go／goes|一定是 going to。
They are going to [play] tennis.|他們打算打網球。|playing／played|going to 後面的動作不變。
[Are] you going to study tonight?|你今晚打算讀書嗎？|Do／Is|you 用 Are。
What is he going to [do]?|他打算做什麼？|doing／does|going to 後面的動作不變。
@比較……|兩個比一比，字尾加 er，後面加 than。長的字用 more。|A ＋ is ＋ 比較er ＋ than ＋ B|I am tall than you.|I am taller than you.
I am [taller] than my sister.|我比妹妹高。|tall／tallest|有 than，加 er。
A bus is [bigger] than a car.|公車比汽車大。|big／biggest|有 than，big 變 bigger。
Today is hotter [than] yesterday.|今天比昨天熱。|then／that|「比」是 than。
This book is [more] interesting than that one.|這本書比那本有趣。|most／very|interesting 很長，用 more。
Your score is [better] than mine.|你的分數比我的好。|good／best|good 的比較是 better。
@最……|三個以上，說「最」，用 the，字尾加 est。長的字用 most。|誰 ＋ is ＋ the ＋ 最est|He is the taller in our class.|He is the tallest in our class.
He is the [tallest] in our class.|他是我們班最高的。|taller／tall|全班裡最高，加 est。
It is the [most] beautiful park in the city.|這是市裡最美的公園。|more／very|beautiful 很長，用 most。
Who is the [oldest] of the three?|三個人裡誰年紀最大？|older／old|三個人，用最 est。
She is my [best] friend.|她是我最好的朋友。|better／good|good 的「最」是 best。
This is [the] longest river.|這是最長的河。|a／an|「最」前面用 the。
@因為、所以|because 是因為，so 是所以。一句話只用一個。|結果 ＋ because ＋ 原因｜原因, so ＋ 結果|Because I was sick, so I stayed home.|I was sick, so I stayed home.
I stayed home [because] I was sick.|我待在家，因為我生病了。|so／but|後面是原因，用 because。
I was hungry, [so] I ate a cake.|我很餓，所以吃了蛋糕。|because／but|後面是結果，用 so。
He is small, [but] he is strong.|他很小，但是很強壯。|so／because|前後不一樣，用 but。
She is happy [because] she won.|她很開心，因為她贏了。|so／or|後面是原因，用 because。
It is raining, [so] take an umbrella.|在下雨，所以帶把傘。|because／but|後面是結果，用 so。
@……的時候、之前、之後|when 是「的時候」，before 是「之前」，after 是「之後」。|一件事 ＋ when／before／after ＋ 另一件事|Wash your hands after you eat.（想說吃之前）|Wash your hands before you eat.
Wash your hands [before] you eat.|吃東西之前要洗手。|after／so|先洗手再吃，用 before。
Brush your teeth [after] you eat.|吃完東西之後要刷牙。|before／but|先吃再刷牙，用 after。
I was cooking [when] he called.|他打電話來的時候，我正在煮飯。|so／or|「的時候」用 when。
[When] I am sad, I listen to music.|我難過的時候會聽音樂。|So／But|「的時候」用 When。
Turn off the light [before] you leave.|離開之前要關燈。|after／because|先關燈再走，用 before。
@一定要、應該|must 是一定要，should 是應該。後面的動作不變。|誰 ＋ must／should ＋ 動作（不變）|You should to sleep.|You should sleep.
You should [sleep] more.|你應該多睡一點。|to sleep／sleeping|should 後面的動作不變。
We must [be] quiet here.|我們在這裡一定要安靜。|are／is|must 後面用 be。
You [shouldn't] eat too much candy.|你不應該吃太多糖。|aren't／not should|「不應該」是 shouldn't。
I [have] to do my homework.|我必須寫作業。|has／am|I 用 have to，也是「必須」。
She [has] to go now.|她現在必須走了。|have／is|She 是一個人，用 has to。
@給誰東西|給、拿給、買給：先說人，再說東西。|誰 ＋ give ＋ 人 ＋ 東西|Give the book me.|Give me the book.
Please give [me] the book.|請給我那本書。|I／my|「給我」用 me。
She gave [him] a card.|她給他一張卡片。|he／his|「給他」用 him。
Dad bought [her] a bike.|爸爸買給她一輛腳踏車。|she／hers|「給她」用 her。
He gave a card [to] his teacher.|他給老師一張卡片。|for／at|先說東西，再用 to 接人。
Mom made a cake [for] me.|媽媽做蛋糕給我。|to／at|make、buy 用 for 接人。
@看起來、聽起來|look 看起來，sound 聽起來，taste 嚐起來。後面放「怎麼樣」的字。|東西 ＋ looks／sounds／tastes ＋ 怎麼樣|You look happily.|You look happy.
You look [happy] today.|你今天看起來很開心。|happily／happiness|look 後面放 happy。
The cake tastes [good].|蛋糕嚐起來很好吃。|well／goodly|taste 後面放 good。
That [sounds] great!|聽起來很棒！|sound／sounding|That 是一個，加 s。
I feel [tired].|我覺得很累。|tire／tiredly|feel 後面放 tired。
He looks [like] his father.|他看起來像他爸爸。|as／at|後面是人，用 look like。
@花多少時間|說「做一件事要多久」，用 It takes。|It takes ＋ 人 ＋ 時間 ＋ to ＋ 動作|It takes me ten minutes walk home.|It takes me ten minutes to walk home.
It [takes] ten minutes to walk home.|走路回家要十分鐘。|spends／costs|說時間，It 用 takes。
It takes me an hour [to do] my homework.|我寫作業要一個小時。|do／doing|時間後面用 to。
How [long] does it take?|要花多久？|many／old|問多久，用 How long。
It took [him] two days to read the book.|他花了兩天看那本書。|he／his|take 後面用 him。
I [spend] an hour reading every day.|我每天花一小時看書。|take／cost|人「花時間」用 spend。
@已經做過……|用 have 或 has，後面的動作用「過去分詞」。|誰 ＋ have／has ＋ 過去分詞|I have see the movie.|I have seen the movie.
I have [seen] the movie.|我看過那部電影。|see／saw|have 後面，see 變 seen。
She [has] lived here for ten years.|她住在這裡十年了。|have／is|She 是一個人，用 has。
They have [finished] their homework.|他們已經寫完作業了。|finish／finishing|have 後面用 finished。
[Have] you ever been to Japan?|你去過日本嗎？|Did／Are|問「去過嗎」，用 Have。
We have known him [for] five years.|我們認識他五年了。|since／at|「多久」用 for。
`;
