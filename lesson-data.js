/* 今日短文（前 30 天，配合「課本常用字優先」的順序）和國中句型 30 個。改完跑 node ../tools/lesson_check.cjs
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
