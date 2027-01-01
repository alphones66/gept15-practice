/* 動詞、形容詞、小字的 3D 圖。格式同 noun-data.js，第四欄是圖下面的說明「中文~English」。
   同一個字有第二個意思，就加一行「單字~2」。會動的一組：>x 從 到 秒（走過去）、>y（上下）、>s（變大）、>r（轉動）、>v 開始 結束 秒（出現一下），>. 結束 */
window.NOUN3D += `
bring|grass|@school 1.9 -1.2 .8;>x -2.4 .5 4;Pboy 0 0 1.05 carry 90;@book .72 .3 .36 .75|帶書來學校~bring a book to school
bring~2=cause=affect|rain|@house 0 -.3 1;@cloud -1.2 0 .7 3;@cloud 1.2 0 .7 3.1;>y -.7 0 4;b~#3ad 0 .35 .2 5 .7 2.6|下大雨，導致淹水
order||Pboy -1 0 1.05 point 50;s*#fff -.9 2.95 0 .5 1.5 .9 .2;e🍔 -.9 2.95 .15 .6 .6;@waiter 1 0 .85 0 -30|點餐：我要一個漢堡
order~2||Pboy -1.5 0 .7 none;Pgirl -.5 0 .9 none;Pman .6 0 1 none;e1→2→3#e33 -.4 2.9 0 2 .6|照順序排好，一個接一個
a=once=single||@apple 0 0 1;e1#e33 1.4 1.9 0 .7 .8|一個
the=certain=particular||@apple -1.6 0 .7;@apple 0 0 .9;@apple 1.6 0 .7;>y 0 .25 1.5;e⬇️ 0 2.5 0 .6 .6|就是這一個
A.M.|sky|@sun 0 -.5 .8 2.4;@home 0 -1 .7;e早上_8:00 -.1 -.4 .6 1.5 .45;eAM#e33 1.5 2.4 0 1 .6|上午，太陽剛出來
P.M.|sky|@sun 1.3 -1 .6 1;@time -1 0 .6;ePM#e33 .6 2.2 0 1.1 .7|下午，太陽要下山了
ability=able=skillful=skill=talent||Pboy 0 0 1.1 up;>y 0 .4 1.2;s#e43 -.9 2.8 0 .2;s#39e 0 3.1 0 .2;s#fc2 .9 2.8 0 .2|他會丟三顆球，很厲害
about=approximately||b#fff 0 .9 0 2.4 1.6 .1;e10？#e33 0 1.2 .07 1.2 .6;e9_10_11#555 0 .55 .07 1.6 .45|大約十個，差不多
abroad=overseas=foreign=international|sky|@world 0 0 .9;>x -2 2 4;@plane 0 1.4 .5 2.3|坐飛機去國外
accept||Pboy -.9 0 1.05 hold 60;Pgirl 1 0 1.05 hold -60;>x .6 -.3 3;@gift 0 .5 .35 1.1|收下禮物
achieve=succeed=successful=realize|grass|k#9a8 .4 1.1 -.3 1.9 2.2 6;Pboy .4 -.3 .7 up 0 2.1;b#e33 1.15 3.1 -.3 .5 .3 .04;c#853 .9 2.7 -.3 .03 .03 1.1|爬到山頂，做到了！
across|road|b*#fff 0 .03 1.2 1.6 .03 .25;b*#fff 0 .03 .7 1.6 .03 .25;b*#fff 0 .03 .2 1.6 .03 .25;b*#fff 0 .03 -.3 1.6 .03 .25;b*#fff 0 .03 -.8 1.6 .03 .25;@car -2 .4 .6;@tree 1.9 -1.9 .7;>z 1.6 -1.7 4;Pgirl 0 0 .9 walk 180|走過馬路，到對面
act=role||b#c22 0 .1 0 3.4 .2 1.4;@king -.8 0 .9 .2;Pgirl#f9c .8 0 .9 pray -30 .2;b#a22 -1.9 1.5 -.3 .4 3 .2;b#a22 1.9 1.5 -.3 .4 3 .2|在台上演國王
action=motion=movement=move=active||>x -1.5 1.5 3;Pboy 0 0 1.1 run 90;l*#9cf .03 -1.4 .9 0 -1 .9 0 -.7 .9 0;l*#9cf .03 -1.5 1.4 0 -1.1 1.4 0 -.7 1.4 0|動起來
move~2|road|@house 2 -1.2 .8;>x -2 1 4;@truck 0 .3 .6|搬家，搬到新家
activity=event|grass|Pboy -1.4 0 .9 kick 60;s#fff -.6 .2 .3 .2;Pgirl .2 0 .9 dance;Pman 1.6 0 .95 sing|大家一起參加活動
actually=really=fact=truth=true_=real||b#fff 0 1.1 0 2.3 1.6 .1;e1+1=2#333 -.2 1.1 .07 1.5 .6;>y 0 .1 1;e✔️ 1.2 1.9 .1 .7 .7|這是真的
add=addition=extra||>x -2 -.6 3;@apple 0 0 .7;>.;@apple .4 0 .7;@apple 1.6 0 .7;e+1#e33 -.6 2.3 0 .8 .6|多加一個蘋果
admire=appreciate||Pgirl -.9 0 1.05 clap 50;@picture .9 -.3 .75;e✨ .9 2.4 0 .6 .6|好漂亮的畫，好喜歡
admit=apologize=regret=sorry||Pboy -.7 0 1.05 bow;Pgirl .9 0 1.05 none -40;@glass 0 .9 .25 .1;eSorry#36c -.9 2.9 0 1.2 .5|做錯了，說對不起
adopt||Pwoman -.8 0 1.05 hold 50;>x 1.6 .4 3;Adog#c95 0 0 .7 180;>.;@heart -.2 0 .3 2.6|把小狗帶回家養
advance=forward=ahead=progress||>x -1.8 .6 3;Pboy 0 0 1 walk 90;>.;l#e33 .07 .9 .5 .4 1.4 .5 .4 2 .5 .4;k#e33 2.15 .5 .4 .2 .4 /0,0,-90|往前走
advantage=quality||b#fff 0 1.2 0 2.2 1.8 .1;e👍 -.5 1.2 .07 .9 .9;e+#2a3 .5 1.2 .07 .8 .9|好的地方
advice=advise=suggest||Pold -.9 0 1.05 talk 50;Pboy .9 0 .95 think -50;s*#fff -.3 2.9 0 .6 1.5 .8 .2;e☂️ -.3 2.9 .15 .6 .6|爺爺說：帶雨傘比較好
affair=matter=concern||Pman 0 0 1.05 think;e📋 -1.2 2 0 .8 .8;e📞 1.2 2 0 .8 .8;e📦 1 .9 .2 .8 .8|有很多事情要處理
again=repeat||Pboy -.6 0 1.05 hit 30;_b#c96 0 -.95 0 .08 .8 .08;%t#39e 1.2 1.6 0 .55 .08 300;e再一次#e33 1.2 1.6 .05 .8 .35|再做一次
against||b#a86 1 1.2 0 .3 2.4 1.6;Pboy .45 .1 1.05 none -20|背靠著牆
age||Pboy -1.3 0 .7 wave;e5歲#e33 -1.3 2 0 .8 .4;Pman 0 0 1.05 wave;e30歲#e33 0 2.9 0 .9 .4;Pold 1.4 0 1 wave;e70歲#e33 1.4 2.7 0 .9 .4|幾歲？
ago=past=former=recent||Pboy .9 0 1.05 think;s*#fff -.9 2 0 .9 1.2 .9 .2;@baby -.9 .2 .5 1.4|以前，他還是小寶寶
agree=OK=yeah=willing||Pboy -.7 0 1.05 nod 20;Pgirl .7 0 1.05 up -20;eOK!#2a3 0 2.9 0 1.1 .6|好！我同意
alike=similar||Pgirl#e5a -.6 0 1.1 wave;Pgirl#e5a .6 0 1.1 wave;e=#e33 0 2.8 0 .6 .6|兩個人好像，一樣的
allow=let=may||Pwoman -.9 0 1.05 nod 40;Pboy .8 0 .9 up -30;e🎮 .8 2.6 0 .7 .7;eOK#2a3 -.9 2.9 0 .8 .5|媽媽說：可以玩
almost=nearly=hardly||c~#bdf 0 1 0 .7 .6 2;>y -.9 -.06 3;c#4ae 0 .95 0 .66 .58 1.75;>.;l#e33 .04 -1 2 .5 1 2 .5|快要滿了，差一點點
along||b#4ae 0 .03 .6 5 .06 1;>x -2 2 4;Pgirl 0 -.5 1 walk 90|沿著河邊走
aloud||Pgirl -.4 0 1.1 read;_@book .1 .2 .28 -.8;eA_B_C#e33 1.1 2.4 0 1.3 .6;t*#f80 .3 2 .2 .3 .04 90 /0,0,-45|大聲念出來
already=complete=finish_||Pboy -.7 0 1.05 up;b#fff .9 1.1 0 1.3 1.6 .08;e✔️ .9 1.1 .06 .9 .9;e功課 .9 1.7 .06 .7 .3|功課已經寫完了
also=too=both||Pboy -.8 0 1.05 hold 20;@apple -.55 .7 .3 .9;Pgirl .8 0 1.05 hold -20;@apple .55 .7 .3 .9;e👍 0 2.6 0 .6 .6|他有蘋果，她也有
although=though=however=but=yet|rain|Pboy 0 0 1.1 run 50;^d#39e 0 .25 0 .4 .8;e但是還是去跑步#fff 0 2.9 0 2.4 .4|雖然下雨，但是他還是去跑步
altogether=total=sum_||@apple -1 0 .5;@apple 0 0 .5;@apple 1 0 .5;e1+1+1=3#e33 0 1.9 0 2.4 .6|全部加起來是三個
am=I=me=my=myself=personal||Pboy 0 0 1.2 hold;e我#e33 0 3 0 .6 .6;e👇 .8 2.9 0 .5 .5|我，我的
among||Pboy -1.3 0 .9 none;Pgirl#fb3 1.3 0 .9 none;Pgirl 0 .3 1.05 wave;Pman -.6 -.9 1 none;Pwoman .7 -.9 1 none|她在大家的中間
amount=size||@apple -1.7 0 .3;@apple -.8 0 .55;@apple .6 0 .95;e小_中_大#e33 -.3 2.3 0 2.6 .5|小、中、大
ancient=traditional=classical=classic|grass|@castle 0 0 1|古時候的城堡
and||@apple -.9 0 .8;e＋#e33 0 .8 0 .6 .6;@banana 1.1 0 .5|蘋果和香蕉
another=other=else||@apple -1.3 0 .6;>x 2.2 .7 3;@apple 0 0 .85;>.;e再一個#e33 .7 2.3 0 1 .4|另外一個
any=either=choice=choose=select=or=decide=decision=which||@apple -1.2 .3 .6;@banana 1.2 .3 .4;Pgirl 0 -.5 1.05 think;e？#e33 0 2.9 0 .6 .6|選哪一個？
anybody=anyone=somebody=someone=who=whom=whose||b#333 0 1.1 0 .9 1.6 .5;s#333 0 2.2 0 .45;e?#fff 0 1.4 .28 .8 1|是誰呢？
anything=something=what=whatever=such||@box 0 0 1;e?#e33 0 2.9 0 .8 1|裡面是什麼東西？
anywhere=somewhere=where=everywhere=throughout||@map 0 0 1;>y 0 .25 1.2;s#e33 .3 2.6 .4 .22;k#e33 .3 2.25 .4 .2 .5 /180|在哪裡？
anytime=when=ever||@time -.6 0 .9;e?#e33 1.2 1.3 0 .8 1|什麼時候？
anyway=whether=if|sky|@sun -1.2 -.3 .5 2.3;@cloud 1.3 0 .6 2.3;e💧 1.3 1.6 0 .4 .4;Pboy 0 0 1.05 think;e?#e33 0 2.8 0 .5 .6|如果出太陽？如果下雨？
appearance=good-looking=nice-looking=handsome||Pman#36c -.2 0 1.15 flex;^b#123 0 .05 .33 .5 .1 .08;e✨ 1.1 2.6 0 .7 .7|長得很好看
apply=paste||@card -.7 0 .8;>x 1.8 .2 3;e⭐ 0 1.2 .25 .7 .7|貼上去
are=you=your=yours=yourself||Pboy -.9 0 1.05 point 30;Pgirl .9 0 1.1 wave;e你#e33 .9 2.9 0 .6 .6|你，你的
argue=complain||Pboy -.7 0 1.05 angry 50;Pgirl .7 0 1.05 angry -50;e💢 0 2.7 0 .6 .6|吵架，很生氣
around||@tree 0 0 1;t#e33 0 .15 .2 1.5 .05 300 /90;k#e33 1.35 .15 -.55 .18 .4 /0,0,20;Pgirl -1.5 .4 .7 walk 30|繞著樹走
arrange=organize=sort=tidy=prepare||@shelf 0 -.4 .95;Pgirl 1.9 .3 1 point -70;e✨ 0 2.9 0 .5 .5|把東西排整齊
as=like_=than=compare=rather=prefer=measure_||b#5bf -.9 .5 0 .8 1 .8;b#f93 .9 1 0 .8 2 .8;e＞#e33 0 1 .3 .6 .6 /0,0,180|比一比，哪一個比較高
asleep=sleepy|night|b#a63 0 .35 0 2.6 .4 1.3;b#fff 0 .6 0 2.5 .2 1.2;Pboy 1.05 .1 .95 sleep 0 .95;b#58d .45 .95 .15 1.5 .4 1.15;eZzz#fff -.9 2.1 0 1 .5|睡著了
assume=guess=maybe=perhaps=probably=likely=might=possible=could||Pboy -.6 0 1.1 think;s*#fff .9 2.7 0 .7 1.2 .9 .2;e☀️ .6 2.8 .16 .5 .5;e🌧️ 1.2 2.6 .16 .5 .5|可能出太陽，可能下雨，猜猜看
at||@home 0 -.5 .8;s#e33 0 2.6 0 .22;k#e33 0 2.25 0 .2 .5 /180;Pboy .9 .6 .7 wave|在家裡，這個地點
attack=strike=struggle||Pboy -.9 0 1.05 hit 60;_b#ccc 0 -1.2 0 .1 1 .04;@dragon 1.1 0 .75 0 180;e💥 .2 1.5 .3 .6 .6|攻擊怪獸
attend=join=participate_||Pboy .3 -.4 .85 clap;Pgirl 1.2 -.4 .85 clap;Pman 2 -.4 .9 clap;>x -2.4 -.6 3;Pgirl#fb3 0 0 .95 walk 90|來參加，一起玩
attention=aware=notice_=focus_=beware||Pboy 0 0 1.1 wow;e⚠️ 1.1 2.5 0 .9 .8|注意！
available=free_||b#a63 -.9 .5 0 .8 .1 .8;@chair 0 0 1.1;eOK#2a3 0 2.5 0 .9 .5|有空位，可以坐
avoid=prevent_|road|r#888 .6 .25 .3 .4;>x -2 -.4 3;Pboy 0 .3 1 walk 90;>.;l#e33 .05 -.3 .1 .9 .5 .1 1.6 1.7 .1 .9;k#e33 1.9 .1 .75 .15 .3 /0,0,-90|避開石頭
away=leave_=quit|grass|@house -1.6 -.5 .8;>x -.9 2 4;Pboy 0 .3 .9 walk 90;_b#e43 0 -1 0 .3 .3 .15|離開了，去別的地方
babysit=care=feed||Pgirl -.7 0 1.1 hold 50;_c#fff 0 -.9 .1 .08 .08 .35;@baby .8 0 .7|照顧小寶寶，餵他喝奶
backward||>x 1.5 -1.5 3;Pboy 0 0 1.05 walk 90;>.;l#e33 .06 .8 .2 .6 0 .2 .6 -.8 .2 .6;k#e33 -1 .2 .6 .2 .4 /0,0,90|往後退
badly=horrible=terrible=serious||Pboy 0 0 1.1 cry;@house -1.7 -.6 .5;e👎 1.2 2.3 0 .8 .8;e0分#e33 1.2 1.4 0 .8 .5|糟糕，很慘
bake||b#556 .7 .9 -.1 1.6 1.8 1;b*#fb5 .7 .8 .42 1.2 .8 .05;@bread .7 .5 .3 .55;Pwoman -.9 0 1.05 point 50;^c#fff 0 .36 0 .26 .24 .3;^d#fff 0 .48 0 .32 1|用烤箱烤麵包
base=basis=basic=primary||b#39e 0 .2 0 2.2 .4 1.4;b#fc2 0 .65 0 1.5 .45 1;b#e43 0 1.1 0 .8 .45 .7;e←#e33 1.6 .2 0 .8 .6|最下面的，是基礎
bathe||@bathroom 0 0 1;Pboy -.1 -.1 .55 up 0 .45;+.2 1.5 0|在浴缸洗澡
wash||@sink -.2 -.3 1;Pgirl -1.2 .2 1 cook 50;s~#fff .1 1.5 .3 .15;s~#fff .35 1.7 .3 .1;s~#fff -.1 1.8 .3 .12|洗手，有泡泡
be=is=exist=it=its=itself||Acat#f93 0 0 1.2 -25;e這是貓#e33 0 2.5 0 1.3 .5|牠是一隻貓
beat||Pboy -.5 0 1.05 hit 30;_b#c96 0 -.95 0 .06 .7 .06;@drum .8 .3 .6|打鼓，咚咚咚
beat~2=win_||@third 0 0 .9;Pboy 0 0 .7 up 0 1.1|打敗別人，第一名
because=why=reason=therefore=thus=so||@banana -1.3 .2 .35;>r 0 55 3;Pboy .6 0 1 wow;>.;e❓ 1.9 2 0 .6 .6|為什麼跌倒？因為踩到香蕉皮
become=turn_into=develop||l#5b4 .12 -1.5 .2 0 -1.2 .4 0 -.9 .2 0 -.6 .35 0;k#e33 .1 .5 0 .15 .5 /0,0,-90;@butterfly 1.3 0 .8 1.2|毛毛蟲變成蝴蝶
behave=polite=manner=greet||Pboy -.8 0 1.05 bow;Pold .9 0 1.05 nod -40;e您好#e33 -.2 2.8 0 .9 .5|有禮貌，說您好
belief=believe=trust=faith_||Pboy -.5 0 1.05 hold 50;Pgirl .6 0 1.05 hold -50;@heart 0 0 .4 2.6;e👍 1.5 2 0 .5 .5|我相信你
belong=own=have=owner||Pgirl 0 0 1.1 hold;_@toy 0 .15 .35 -1;e我的#e33 1.1 2.4 0 .9 .5|這是我的
beside=by=next||b#a74 -.6 .5 0 1 1 1;s#e43 .4 .35 .3 .35;>y 0 .2 1.2;e⬇️ .4 1.3 .3 .5 .5|球在箱子旁邊
besides=including=include=contain||@box 0 -.4 .8;@apple -.5 .5 .35;@banana .3 .7 .2;@toy 1 .5 .4|箱子裡有蘋果、香蕉，還有小熊
between=center_||b#a74 -1.1 .5 0 1 1 1;b#a74 1.1 .5 0 1 1 1;s#e43 0 .38 .1 .38;>y 0 .2 1.2;e⬇️ 0 1.4 .1 .5 .5|球在兩個箱子中間
beyond=through=pass_|grass|@mountain .2 -.8 .8;>x -2.6 2.6 5;@plane 0 0 .5 2.3|飛過山，到更遠的地方
through~2||t#e33 0 1.3 0 .9 .12;>x -1.9 1.9 3;@bird 0 0 .6 1.3|穿過去
bit=little_||@cake -.9 0 .7;c#fda 1.3 .25 .2 .25 .25 .3;e一點點#e33 1.3 1.1 .2 1 .4|一點點蛋糕
bite||Pgirl 0 0 1.1 mic;_@apple 0 .15 .15 -1;e咔#e33 1 2.3 0 .5 .5|咬一口蘋果
blame=punish||Pwoman -.8 0 1.1 angry 50;Pboy .8 0 .9 sad -40;@glass 1.6 .5 .3|做錯事，被罵了
blank||b#fff 0 1.2 0 1.7 2.1 .08;l#39e .03 -.6 1.2 .06 0 1.2 .06 .6 1.2 .06;e?#aaa 0 1.6 .06 .5 .6|空白的，還沒有寫
blind||Pman -.2 0 1.1 walk 60;^b#111 0 .05 .34 .55 .16 .08;_c#fff 0 -1.1 0 .03 .03 1.5;Adog#eb7 1 .4 .6 -20|眼睛看不見，用拐杖走路
blow||Pgirl -.9 0 1.1 talk 60;@cake .8 .3 .55 .6;b#a63 .8 .3 .3 1.2 .6 1;l*#9cf .03 -.3 1.9 .2 0 1.95 .2 .3 1.9 .2;l*#9cf .03 -.3 1.7 .2 0 1.65 .2 .3 1.7 .2|吹蠟燭，呼～
boil||@pot 0 0 1;%k#f62 -.3 .1 .5 .15 .5;%k#f62 .3 .1 .5 .15 .5;+0 1.5 0;+.3 1.5 0;e100°C#e33 1.5 1.7 0 1 .5|水滾了，冒泡泡
bored=boring||Pboy 0 0 1.1 think;e😑 1.1 2.6 0 .8 .8;@time -1.3 -.4 .5 1|好無聊，沒事做
born||>s .3 1 3;@baby 0 0 1;>.;e🎉 1.3 1.9 0 .7 .7|小寶寶出生了
bother=interrupt||Pgirl -.7 0 1.05 read 0;_@book .1 .2 .28 -.8;>x 2 .9 2;Pboy 0 .2 .95 laugh -70;>.;e💢 -.7 2.8 0 .5 .5|她在看書，被打擾了
brief||b#fff -1 1.1 0 1.2 1.8 .08;l#888 .02 -1.4 1.5 .06 -1 1.5 .06 -.6 1.5 .06;l#888 .02 -1.4 1.2 .06 -1 1.2 .06 -.6 1.2 .06;l#888 .02 -1.4 .9 .06 -1 .9 .06 -.6 .9 .06;l#888 .02 -1.4 .6 .06 -1 .6 .06 -.6 .6 .06;k#e33 .2 1.1 0 .15 .4 /0,0,-90;b#ffd 1.2 1.1 0 .8 .6 .08;l#888 .02 .95 1.1 .06 1.2 1.1 .06 1.45 1.1 .06|很短，簡單說
broad=widen||b#767c86 0 .03 0 1 .06 2.4;>x 0 -1 3;b#767c86 0 .03 0 1 .06 2.4;>x 0 1 3;b#767c86 0 .03 0 1 .06 2.4;e←→#e33 0 1 0 1 .5|路變寬了
broadcast||@radio -.5 0 .9;t*#f80 .9 1.2 0 .3 .05 90 /0,0,-45;t*#f80 .9 1.2 0 .6 .05 90 /0,0,-45;t*#f80 .9 1.2 0 .9 .05 90 /0,0,-45|廣播，大家都聽得到
bundle||c#c84 -.3 1 0 .1 .1 2;c#c84 0 1 .1 .1 .1 2;c#c84 .3 1 0 .1 .1 2;c#c84 -.15 1 -.2 .1 .1 2;c#c84 .15 1 -.2 .1 .1 2;t#e33 0 1 -.03 .42 .07 /90|綁成一捆
burst||>v 0 .5 2;s#e43 0 1.6 0 .8 1 1.15 1;k#e43 0 .62 0 .15 .2;l#888 .02 0 .6 0 .1 .3 0 0 0 0;>v .5 1 2;e💥 0 1.6 .2 2 2;e砰！#e33 1.2 2.6 .2 .9 .6|氣球爆了，砰！
businessperson||Pman#234 0 0 1.15 wave;@bag .9 .4 .4;b#e33 0 1.5 .32 .1 .4 .04|做生意的人
can=capable_||Pboy 0 0 1.1 flex;e💪 1.2 2.4 0 .8 .8;e我會！#e33 -1.2 2.6 0 1 .5|我會！我可以
cancel||@calendar_ 0 0 1;l#e33 .09 -.9 .3 .3 0 1.1 .3 .9 1.9 .3;l#e33 .09 -.9 1.9 .3 0 1.1 .3 .9 .3 .3|取消，不去了
calendar_||b#ffe 0 1.1 0 1.8 1.9 .1;b#e43 0 1.9 .02 1.8 .4 .1;e🏖️ 0 1 .07 1 1
career=profession_||Pman#fff -1.4 0 1 wave;e👨‍⚕️ -1.4 2.7 0 .6 .6;Pwoman 0 0 1 wave;e👩‍🏫 0 2.7 0 .6 .6;Pman#36c 1.4 0 1 wave;e👮 1.4 2.7 0 .6 .6|醫生、老師、警察：各種工作
carry||>x -1.8 1.2 4;Pman 0 0 1.1 carry 90;_@box .25 .1 .35 -1.05|搬箱子
case||@bag 0 0 1|箱子、盒子
celebrate=celebration_||Pboy -1 0 1 up;Pgirl 1 0 1 up;@cake 0 .5 .5;*fire -1 3 -.5 .8 #e33;*fire 1 3.2 -.5 .8 #fc2|一起慶祝！
central=main=major||c#9cf 0 .1 0 1.8 1.8 .2;c#39e 0 .25 0 1.1 1.1 .15;s#e33 0 .6 0 .35;>y 0 .2 1.2;e⬇️ 0 1.6 0 .6 .6|正中間，最主要的
century||@castle -1.3 -.3 .55;l#e33 .05 -.3 .6 .3 .1 .6 .3 .4 .6 .3;k#e33 .55 .6 .3 .13 .3 /0,0,-90;@city 1.9 -.3 .5;e100年#e33 .2 2.4 0 1.3 .5|過了一百年
certainly=sure=must=confident=positive||Pboy 0 0 1.15 flex;e✔️ 1.2 2.4 0 .8 .8;e一定！#e33 -1.2 2.6 0 1 .5|一定可以！
change||>v 0 .5 3;Pgirl#e5a 0 0 1.15 wave;>v .5 1 3;Pgirl#39e 0 0 1.15 up;^c#fd8 0 .25 0 .5 .5 .05;^d#fd8 0 .26 0 .3 1;>.;%t#2a3 1.5 1.4 0 .4 .06 300|換一件衣服
chapter=part||@book -.9 0 .7;b#fff .9 .8 0 1 1.3 .05;e第1章#e33 .9 1 .04 .8 .35|書的第一章
charge||@phone -.3 0 .9;l#333 .05 -.3 .05 .1 .5 .2 .2 1.3 .1 .1;e⚡ -.3 1.1 .2 .8 .9;b#fff 1.4 .15 .1 .3 .3 .2|手機充電
chase||>x -1.9 .6 2.4;Adog#b74 0 0 .8 0;Acat#f93 1.5 .1 .6 0|狗追貓
cheat||Pboy -.9 0 1.05 read 30;b#fff -.5 1.1 .6 .6 .7 .04;Pgirl .8 0 1.05 write;b#a63 .8 .8 .6 1.2 .1 .7;l*#e33 .03 -.7 2 .4 0 1.6 .6 .7 1 .7;e🚫 0 2.8 0 .7 .7|偷看別人的答案，不可以
check=examine=confirm=review||Pgirl -.8 0 1.05 point 40;b#fff .9 1.2 0 1.4 1.8 .08;e✔️ .5 1.7 .06 .4 .4;e✔️ .5 1.2 .06 .4 .4;e✔️ .5 .7 .06 .4 .4;l#888 .02 .8 1.7 .06 1.1 1.7 .06 1.4 1.7 .06;l#888 .02 .8 1.2 .06 1.1 1.2 .06 1.4 1.2 .06;l#888 .02 .8 .7 .06 1.1 .7 .06 1.4 .7 .06|檢查一下，都對
childish=childlike=naughty=silly=foolish=stupid=dumb=crazy=mad=funny=humorous||Pboy 0 0 1.1 dance;^t#e43 0 .05 .36 .12 .05;e😜 1.2 2.6 0 .9 .9|做好笑的動作，呆呆的
chubby||>r -4 4 2;@fat 0 0 1|圓圓胖胖的
citizen=society=social=population_=national||=land 🧑‍🤝‍🧑 國民
claim=insist=emphasize=express||Pman -.3 0 1.1 talk 20;b#853 -.3 .6 .7 1 1.2 .4;s*#fff 1.3 2.6 0 .6 1.3 .8 .2;e是我的！#e33 1.3 2.6 .15 1.1 .45|大聲說出來
clear|sky|@sun 0 -.5 1 2.2;e沒有雲#36c 0 .5 0 1.4 .5|天空很清楚，沒有雲
clever=smart=intelligent=wise||Pboy -.3 0 1.1 think;^b#111 0 .05 .34 .5 .08 .06;@idea 1.1 0 .55 1.7|想到好方法，很聰明
click||@computer 0 -.4 .9;>y .15 0 .8;e👆 1.5 .7 .6 .7 .7|用滑鼠點一下
collect||@box 0 0 .6;e⭐ -.3 1.6 .1 .5 .5;e🪙 .3 1.7 .1 .5 .5;>y .8 0 2;e🐚 0 1.6 .3 .5 .5|一個一個收集起來
colorful|sky|@rainbow 0 0 1|五顏六色，像彩虹
comfortable=pleasant=enjoy||@sofa 0 -.2 1;Pgirl 0 .2 .95 sit 0 .35;e😌 1.2 2.3 0 .7 .7|坐沙發，好舒服
command||Pman#363 -.9 0 1.1 point 30;Adog#c95 .9 0 .8 180;e坐下！#e33 -.9 3 0 1.1 .5|下命令：坐下！
comment=opinion_=explain=say=tell=discuss=describe||Pgirl -.9 0 1.05 talk 40;Pboy .9 0 1.05 talk -40;s*#fff -.5 2.9 0 .5 1.4 .8 .2;e⚽ -.5 2.9 .13 .5 .5;s*#9ef .9 2.9 0 .4 1.4 .8 .2;e👍 .9 2.9 .12 .4 .4|說給他聽
common=ordinary=usual=usually=regular=daily=often_=normal_||@weekday 0 -.3 .9;Pboy 0 .5 .8 walk 20|每天都這樣，很平常
confuse=confusing_=wonder_||Pboy 0 0 1.1 think;e❓ -1 2.6 0 .6 .6;e❓ 0 3 0 .6 .6;e❓ 1 2.6 0 .6 .6|搞不清楚
consider=imagine=think||Pgirl -.5 0 1.1 think;s*#fff .9 2.8 0 .7 1.3 .9 .2;e🏝️ .9 2.8 .16 .8 .8;s*#fff .1 2.3 0 .12|想一想
contact=reply=answer_||Pboy -1 0 1.05 mic 20;_b#222 0 -1 .1 .12 .35 .05;Pgirl 1 0 1.05 mic -20;_b#222 0 -1 .1 .12 .35 .05;e📶 0 2.5 0 .7 .7|打電話聯絡
continue=keep=still=maintain||l#e33 .05 -2 .05 .8 0 .05 .8 2 .05 .8;k#e33 2.2 .05 .8 .15 .3 /0,0,-90;>x -2 1.6 5;Pboy 0 0 1 walk 90|一直走，沒有停
convenient||@store 0 -.6 .8;>x -2 .4 3;Pgirl 0 .9 .8 walk 90|商店就在旁邊，很方便
copy=print||b#fff -1 1 0 1.1 1.4 .06;e⭐ -1 1 .05 .7 .7;k#e33 0 1 0 .15 .4 /0,0,-90;b#fff 1 1 0 1.1 1.4 .06;e⭐ 1 1 .05 .7 .7|印出一樣的
courage||Pboy -.7 0 1.05 flex 30;@lion 1.1 0 .85 0 200|不怕獅子，很勇敢
create=make=invent=design=produce=production||Pboy -.9 0 1.05 cook 40;b#a63 .6 .6 0 1.8 .1 1;b#a63 .6 .3 0 1.4 .6 .7;@robot .6 0 .45 .65|做出一個機器人
crisis=dangerous_|dark|@house 0 0 1;%k#f62 -.4 1.9 .5 .3 .9;%k#f93 .3 2 .5 .35 1.1;%k#fc2 0 1.8 .6 .25 .8;e🚨 1.5 2.3 0 .7 .7|失火了，很危急
crowded||@crowd 0 0 1|人擠人
cruel=evil||@monster 0 0 1.1;>y 0 .1 1;e😈 1.5 2.1 0 .7 .7|很壞、很兇
cure=recover=treatment=treat||@doctor -.9 0 1;Pboy .9 0 .95 up;^b#fff 0 .2 .3 .3 .1 .08;e💊 0 2.6 0 .7 .7|醫生把病治好了
curious=interest||Pgirl -.7 0 1.05 wow 50;@box .9 0 .7;e❓ .9 2.2 0 .6 .6|裡面是什麼？好想知道
current=flow|grass|b#4ae 0 .03 .2 6 .06 1.4;>x -2 2 3;@boat 0 .2 .4 .1|水一直流
cut||@apple .5 0 .8;>y .6 0 1;b#dde .4 1.9 .2 1 .35 .05;b#333 1.2 1.97 .2 .6 .18 .1|用刀切蘋果
cute=lovely||>r -6 6 2;@rabbit 0 0 1.2;>.;@heart 1.2 0 .3 1.8|好可愛
date||b#ffe 0 1.1 0 1.8 1.9 .1;b#e43 0 1.9 .02 1.8 .4 .1;e1/1#333 0 1 .07 1.3 .8|幾月幾日
deaf||Pboy -.2 0 1.1 no;e👂 -1.2 2.2 0 .9 .9;l#e33 .07 -1.65 1.75 .1 -1.2 2.2 .1 -.75 2.65 .1|耳朵聽不見
deal=trade=pay=spend||Pboy -.9 0 1.05 hold 60;_b#4a6 0 -1 .05 .3 .03 .18;Pwoman .9 0 1.05 hold -60;_@apple 0 .1 .2 -1.1;e💰 0 2.5 0 .6 .6|付錢，拿到蘋果
dear=precious||Pgirl 0 0 1.1 hold;_@heart .2 .2 .3 -.9;e💎 1.2 2.3 0 .6 .6|很珍惜、很寶貝
debt||Pman 0 0 1.1 sad;e欠$1000#e33 0 3 0 1.8 .5;@wallet 1.4 .2 .4|欠別人錢，還沒還
decorate||@tree_x 0 0 1;Pgirl 1.6 .3 .95 point -60|把樹裝飾得漂亮
tree_x||@Christmas 0 0 1
deep|sea|b#4ae 0 1.5 0 3 3 1;l#fff .03 1.1 3 .6 1.1 1.5 .6 1.1 .1 .6;e10m#fff .5 1.5 .55 .8 .5;@fish -.7 .6 .3 .5|水很深
delay=later||@clock12 -1.1 0 .7;e🚌 1 .9 0 1 1;e遲到 1 2 0 .9 .45|晚了，還沒有來
delicious=yummy||Pboy 0 0 1.1 hold;_@hamburger .15 .2 .3 -1;e😋 1.1 2.5 0 .8 .8|好好吃！
deliver|road|@house 2 -1.1 .7;>x -2.2 .4 4;@motorcycle 0 .2 .75;@box -.45 .2 .25 .95|把東西送到家
democracy=democratic=elect||@election -.8 0 .9;Pgirl 1 .2 1 hold -50;_b#fff 0 -1 .1 .3 .4 .03|大家投票選
deny=refuse=reject=not=neither=nor=disagree_||Pboy 0 0 1.1 no;l#e33 .08 .8 1.9 .2 1.2 2.3 .2 1.6 2.7 .2;l#e33 .08 .8 2.7 .2 1.2 2.3 .2 1.6 1.9 .2;e不要#e33 -1.2 2.5 0 .9 .5|搖頭說：不要
department||@office 0 0 .9|一個一個部門
depend||Pold -.3 0 1.1 walk 60;_c#853 0 -1.1 0 .04 .04 1.3;Pboy .6 .2 .95 hold -20|靠別人幫忙
desire=want=hope||Pboy -.7 0 1.05 think;s*#fff .9 2.6 0 .7 1.2 .9 .2;@bicycle .9 .1 .45 2.3|好想要一台腳踏車
determine=effort=try=diligent||Pgirl -.1 .1 1.05 write;b#a63 0 .85 .7 1.8 .1 .9;b#fff 0 .92 .75 .6 .02 .5;^b#fff 0 .2 .02 .68 .09 .66;e🔥 1.2 2.4 0 .6 .6|很努力寫功課
diet||Pgirl -.5 0 1.1 hold;_c#fff 0 -1 .2 .3 .3 .04;@vegetable .9 .3 .5;e🥗 -.9 2.7 0 .7 .7|吃健康的東西
difference=different_||s#e43 -1 .7 0 .7;b#39e 1 .7 0 1.3 1.3 1.3;e≠#e33 0 1.9 0 .8 .6|圓的、方的，不一樣
dig|grass|d#853 .7 0 .2 .6 .5;Pman -.4 0 1.1 sweep 80;_c#a86 0 -.95 0 .04 .04 1;_b#888 0 -1.5 0 .3 .3 .06|用鏟子挖土
diplomat||@meeting 0 0 .9;e🌍 0 3 0 .7 .7|代表國家去開會的人
direct=straight||l#e33 .08 -1.8 .1 0 0 .1 0 1.6 .1 0;k#e33 1.85 .1 0 .22 .5 /0,0,-90;>x -1.8 .8 3;Pboy 0 -.3 .9 walk 90|直直走
director||Pman#333 -.6 0 1.1 point;@movie 1.2 -.5 .6|拍電影的人，告訴大家怎麼演
disappear=missing=lack||>v 0 .55 2.6;@rabbit 0 0 1;>v .55 1 2.6;e💨 0 1 0 1 1;>.;e?#e33 1.3 2 0 .6 .7|不見了！
discover=find_=investigate=seek||Pboy -.8 0 1.05 hold 50;_t#333 0 -1.1 .2 .22 .04;_c~#9df 0 -1.1 .2 .2 .2 .03 /90;@treasure .9 .3 .6;e❗ .9 1.9 0 .5 .6|發現寶藏了
dishonest=sneaky||@thief 0 0 1.1|偷偷的，不老實
divide=division=separate=share_||>x 0 -.5 2.6;c#fa4 -.15 .7 0 .7 .7 .3 180 /0,0,90;>x 0 .5 2.6;c#fa4 .15 .7 0 .7 .7 .3 180 /0,0,-90;>.;e➗ 0 2 0 .6 .6|分成兩半
dizzy||>r -8 8 2;Pgirl 0 0 1.1 sick;>.;%t#fc2 0 2.9 0 .5 .05 300 /70;e💫 1 2.5 0 .7 .7|頭暈暈的
do=operate=operation=function=work_||@computer .7 -.2 .8;Pboy -.9 .2 1 cook 50|正在做
doubt=suspicious_||Pman 0 0 1.1 think;e🤔 1.1 2.6 0 .9 .9;e真的嗎？ -1.3 2.6 0 1.2 .45|真的嗎？我不太相信
downstairs||@stairs_ .4 -.2 1;>x -1 1.1 3;>>y 1.7 0 3;Pgirl 0 .3 .8 walk 90|走下樓
stairs_||b#a86 -1.2 .8 0 .6 1.6 1;b#a86 -.6 .6 0 .6 1.2 1;b#a86 0 .4 0 .6 .8 1;b#a86 .6 .2 0 .6 .4 1
draw||b#fff .9 1.3 0 1.5 1.8 .08;s*#fc2 1.2 1.8 .06 .2 1 1 .2;l#39e .05 .4 1 .08 .8 1.3 .08 1.3 1 .08;Pgirl -.7 .1 1.05 write 50;_c#e43 0 -1 .1 .04 .02 .4|畫一張圖
drop||>y 1.6 0 1.5;@apple .6 .2 .4;>.;Pboy -.6 0 1.05 wow 40|東西掉下來了
during=period=while=term||@clock12 0 0 1;c*#fa6 0 1.2 .11 .8 .8 .02 90;e這段時間#e33 0 2.6 0 1.6 .5|在這段時間裡
each=every=everybody||Pboy -1.2 0 .95 hold;_@apple 0 .1 .22 -1;Pgirl 0 0 .95 hold;_@apple 0 .1 .22 -1;Pman 1.3 0 .95 hold;_@apple 0 .1 .22 -1|每個人都有一個
earn=gain=income=get||Pman -.5 0 1.1 hold 30;>y 1.5 .8 2;@coin .5 .6 .25;@money 1.4 0 .5;e+$#2a3 1.4 1.9 0 .8 .6|工作賺到錢
eastern||@compass_ 0 0 1;e東 1.35 1.2 .1 .5 .5;b#e33 .4 1.2 .14 .9 .12 .05|東邊
northern||@compass_ 0 0 1;e北 0 2.6 .1 .5 .5;b#e33 0 1.6 .14 .12 .9 .05|北邊
southern||@compass_ 0 0 1;e南 0 -.15 .1 .5 .5;b#e33 0 .8 .14 .12 .9 .05|南邊
western||@compass_ 0 0 1;e西 -1.35 1.2 .1 .5 .5;b#e33 -.4 1.2 .14 .9 .12 .05|西邊
compass_||c#fff 0 1.2 0 1 1 .15 /90;t#853 0 1.2 0 1 .08;s#333 0 1.2 .14 .1
eat||b#a63 0 .75 .7 1.6 .1 .9;Pboy 0 0 1.05 mic;_c#ccc 0 -1 0 .03 .03 .5;@rice .2 .8 .35 .8|吃飯
effect=result=product_||e🔘 -1.2 1 0 .8 .8;k#e33 -.2 1 0 .15 .4 /0,0,-90;>v 0 .5 2;s#888 .9 1.4 0 .6;>v .5 1 2;s*#fe5 .9 1.4 0 .6;e✨ 1.7 2.1 0 .5 .5|按一下，燈亮了：這是結果
effective=useful=helpful=use=used=user||Pboy -.5 0 1.05 hit 40;_b#853 0 -1 0 .06 .7 .06;_b#888 0 -1.35 0 .4 .18 .18;b#c96 .8 .35 .1 .9 .7 .6;c#ccc .6 .85 .1 .04 .04 .3|用槌子釘釘子，很有用
electric||@light .3 0 1;l#333 .04 .3 .1 .2 1 .05 .3 1.7 .5 0;b#fff 1.8 .6 0 .4 .5 .15;e⚡ 1.5 1.7 0 .6 .7|要插電的
element=source||@water -.9 0 .8;l#853 .01 0 0 0 0 0 0 0 .01 0;@sun 1 0 .6 1.3;e從這裡來#e33 0 2.7 0 1.4 .45|東西是從這裡來的
embarrass=shy||Pgirl 0 0 1.1 shy;e😳 1.1 2.5 0 .8 .8|不好意思，害羞
employ=hire||@boss -.9 0 .85;Pboy 1.1 .3 1 hold -50;_b#fff 0 -1 .1 .4 .5 .03;e錄用#e33 0 2.9 0 .9 .45|老闆請他來上班
encourage=inspire||Pman -.7 0 1.1 clap 40;Pboy .8 0 .95 run 20;e加油！#e33 0 3 0 1.1 .5|幫他加油
enemy||Pboy#39e -1 0 1.05 angry 70;Pman#e43 1 0 1.1 angry -70;e⚡ 0 1.9 0 .6 .7|互相對抗的人
enough=satisfy=pleased=glad=please||Pboy 0 0 1.1 belly;e😊 1.1 2.5 0 .8 .8;@bowl -1.2 .3 .4;e夠了#2a3 -1.2 1.6 0 .8 .45|吃飽了，夠了，好滿足
entire=whole||@pizza_ 0 0 1|整個，全部
pizza_||c#eb5 0 .1 0 1.5 1.5 .18;c#fd7 0 .2 0 1.3 1.3 .06;c#c32 -.5 .25 .4 .25 .25 .05;c#c32 .6 .25 .2 .25 .25 .05;c#c32 0 .25 -.5 .25 .25 .05;c#c32 .2 .25 .8 .25 .25 .05;e1個#e33 0 1.4 0 .8 .5
equal=fair||@law 0 0 1;@apple -.9 0 .25 1.05;@apple .9 0 .25 1.05;e=#e33 0 2.7 0 .6 .5|兩邊一樣多，很公平
especially=even=quite=very=super||s#e43 -1.5 .3 0 .3;s#e43 -.4 .5 0 .5;>s .9 1.1 1.2;s#e43 1.2 .9 0 .9;>.;e很大！#e33 1.2 2.3 0 1 .5|非常大！
exact=correct_=right_||@target 0 0 1;s#333 0 1.2 .25 .1;e✔️ 1.4 2.1 .1 .6 .6|剛剛好，正中間
example=instance=sample||b#fff 0 1.3 0 2.4 1.8 .1;e例：#e33 -.8 1.8 .07 .6 .4;e🍎_🍌_🍇 0 1 .07 1.9 .7;e水果#36c .3 1.8 .07 .8 .4|舉例：水果有蘋果、香蕉
excellent=great=fantastic=terrific=marvelous=wonderful=perfect=nice||@victory 0 0 1;e💯 1.3 2.6 0 .8 .8|好棒！
except||@apple -1.5 0 .5;@apple -.5 0 .5;@apple .5 0 .5;@banana 1.7 .1 .35;t#e33 1.7 .6 .2 .75 .05|都是蘋果，除了這個
excite||Pboy 0 0 1.1 up;>y 0 .2 .6;e🎢 1.3 2.4 0 .9 .9;e🤩 -1.3 2.4 0 .8 .8|好興奮！
excuse||Pboy -.6 0 1.05 talk;s*#fff .9 2.7 0 .6 1.5 .9 .2;e🐕📄 .9 2.7 .15 1.1 .6;e不是我…#555 -.9 3 0 1.1 .4|找理由：被狗吃掉了
forgive=pardon||Pboy -.6 0 1.05 bow;Pgirl .8 0 1.05 wave -40;@heart .3 0 .35 2.7;e沒關係#2a3 1 3.1 0 1.1 .45|沒關係，原諒你
expect=wait||Pgirl -.5 .2 1 none 60;@clock12 1.9 -.4 .5 1.2;c#39e .6 1.1 -.3 .05 .05 2.2;b#39e .6 2.2 -.3 .6 .5 .06;e🚌 .6 2.2 -.25 .4 .4|等公車
experience||Pboy -.8 0 1 surf;b#fc2 -.8 0 .1 1.5 .08 .5;s*#fff 1 2.3 0 .7 1 1 .2;e⛰️ .8 2.5 .16 .5 .5;e🏊 1.2 2.1 .16 .5 .5|做過很多事，有經驗
export|sea|>x -1 2 4;@ship 0 0 .9|用船送到外國賣
import|sea|>x 2 -1 4;@ship 0 0 .9 0 180|從外國用船運進來
failure=loser=lose_||Pboy 0 0 1.1 cry;e❌ 1.2 2.4 0 .7 .7|沒有成功，再試一次就好
loss||@wallet 1 .2 .5;Pman -.6 0 1.1 cry;>y 0 1 2;e💸 1 1.3 0 .7 .7|錢不見了，有損失
famous=popular||Pgirl 0 0 1.1 wave;^b#111 0 .05 .34 .5 .13 .07;Pboy -1.4 .5 .7 up 60;Pboy#f93 1.4 .5 .7 up -60;e📸 -1 2.3 0 .6 .6;e⭐ 0 3 0 .6 .6|大家都認識、都喜歡
fancy=fashionable=grand=royal||@queen 0 0 1.15;e💎 -1.1 2.4 0 .6 .6;e✨ 1.1 2.4 0 .7 .7|很華麗、很漂亮
favor||Pboy .6 0 1.05 hold -40;Pold -.7 0 1.05 walk 40;_c#853 0 -1.1 0 .04 .04 1.2;e🤝 0 2.8 0 .7 .7|幫別人一個忙
favorite||k#da6 -.9 .6 0 .35 1.1 24 /180;s#fbd -.9 1.35 0 .42;s#fff -.9 1.85 0 .34;s#e33 -.9 2.2 0 .1;Pgirl .7 0 1.1 up;@heart -.9 0 .4 2.5|最喜歡的
feel=feeling=sense=touch_||Pgirl -.6 0 1.05 point 50;@cat .9 .2 .7;e軟軟的#e33 .9 1.9 0 1.1 .45|摸一摸，感覺軟軟的
fill||c~#bdf 0 1 0 .7 .6 2;>s .1 1 3;c#4ae 0 .92 0 .66 .58 1.7;>.;l#4ae .07 .2 3 0 .1 2.4 0 .05 1.9 0|把杯子裝滿
final=end_|road|b#fff -1 1.3 0 .1 2.6 .1;b#fff 1.2 1.3 0 .1 2.6 .1;b#222 .1 2.4 0 2.3 .5 .1;e終點#fff .1 2.4 .07 1 .45;>x -2.4 .1 3;Pboy 0 .5 1 run 90|最後，到終點了
fine||Pgirl 0 0 1.15 up;e👌 1.1 2.5 0 .8 .8|很好，沒問題
fit||Pboy#39e -.6 0 1.15 flex;@shirt 1.2 0 .55 .6;eM#e33 1.2 2.4 0 .6 .5|大小剛剛好
healthy_=health=powerful=force||Pman 0 0 1.15 up;c!#888 0 2.9 .1 .05 .05 2.6 /0,0,90;c#333 -1.2 2.9 .1 .4 .4 .2 /0,0,90;c#333 1.2 2.9 .1 .4 .4 .2 /0,0,90|身體好，很有力氣
following=then=next_step||e①#e33 -1.5 1.8 0 .7 .7;@egg -1.5 0 .5;k#e33 -.7 .7 0 .13 .3 /0,0,-90;e②#e33 0 1.8 0 .7 .7;@duck 0 0 .7;k#e33 .9 .7 0 .13 .3 /0,0,-90;e③#e33 1.8 2.2 0 .7 .7;@goose 1.8 0 .7|接下來、然後
for=to=offer=provide=supply=generous=gentle=friendly||Pboy -.9 0 1.05 hold 60;Pgirl .9 0 1.05 hold -60;>x -.4 .4 2.5;@flower 0 .5 .5 1|給你！
frank=honest=honesty=sincere||Pboy -.3 0 1.1 hold;_@wallet .1 .1 .28 -1;@police 1.3 0 .95 0 -30;e👍 0 3 0 .6 .6|撿到錢包，老實交給警察
fresh|grass|@vegetable 0 0 1;e💧 -.7 1.8 .2 .4 .4;e✨ .8 1.8 .2 .5 .5|很新鮮，剛採的
frighten||Pgirl -.7 0 1.05 wow 40;>s .5 1 1.4;@ghost_ 1 0 1|嚇一跳！
ghost_||d#fff 0 .9 0 .6 1.2;c#fff 0 .5 0 .6 .7 .9;s*#111 -.2 1.1 .5 .09;s*#111 .2 1.1 .5 .09;s*#111 0 .8 .56 .1 1 1.4 .5
from||@school -1.6 -.6 .6;l#e33 .05 -.6 .3 .5 .5 .3 .5 1.5 .3 .5;k#e33 1.7 .3 .5 .15 .35 /0,0,-90;>x -.8 1.4 3.5;Pboy 0 .3 .8 walk 90|從學校走出來
fry||@pan 0 0 1;%k#f62 -.4 -.2 .2 .15 .4;%k#f62 .2 -.2 .2 .15 .4;+0 .4 0|用油煎，滋滋滋
further=farther_||@tree -1.9 0 .7;@tree 2 0 .7;>x -1.5 1.3 4;Pboy 0 .4 .8 walk 90;e→#e33 0 2.4 0 1.5 .6|走得更遠
gather=meet||>x -1.6 -.7 2.5;Pboy 0 0 1 walk 90;>x 1.6 .7 2.5;Pgirl 0 0 1 walk -90;>.;eHi!#e33 0 2.8 0 .8 .5|走過來，見面了
general=standard=rule_||Pman#563 0 0 1.15 salute;^c#563 0 .3 0 .34 .3 .15;e⭐ -.25 2 .35 .25 .25;e⭐ .1 2 .35 .25 .25|將軍
generation||Pold -1.5 0 1.05 wave;Pman 0 0 1.1 wave;Pboy 1.4 0 .75 wave;l#e33 .04 -1.1 .1 .7 -.7 .1 .7 -.4 .1 .7;l#e33 .04 .4 .1 .7 .8 .1 .7 1.1 .1 .7|爺爺、爸爸、小孩，三代
golden||b!#fc2 -.7 .3 0 1.1 .6 .7;b!#fc2 .7 .3 0 1.1 .6 .7;b!#fc2 0 .9 0 1.1 .6 .7;e✨ .9 1.7 0 .6 .6|金色的，亮亮的
greedy=selfish||Pboy 0 0 1.1 hold;_@hamburger .2 .2 .28 -1;@cake -1.3 .3 .45;@cola 1.2 .3 .6;@pie 0 1 .4;e都是我的！#e33 0 3 0 1.6 .45|全部都要，不分給別人
grow|grass|d#853 0 0 0 .7 .3;>s .15 1 4;@flower 0 0 1.6|種子慢慢長大
habit|sky|@toothbrush .8 .3 .4 1.5;Pboy -.4 0 1.1 mic;e每天#e33 .9 2.8 0 .9 .45|每天都刷牙，是好習慣
hall||b#eda 0 1.5 -1 4 3 .2;b#c22 -1.7 1.5 -.8 .5 3 .2;b#c22 1.7 1.5 -.8 .5 3 .2;b#a63 0 .2 -.4 4 .4 1.2;Pman 0 -.4 .8 talk 0 .4;@chair -1 .9 .4;@chair 0 .9 .4;@chair 1 .9 .4|大家集合的禮堂
hang||c#853 0 2.4 0 .05 .05 3 /0,0,90;@shirt .1 .1 .6 .6;>r -6 6 2;c#aaa .1 2.2 .1 .02 .02 .4|把衣服掛起來
happen=occur=suddenly_=sudden=accident_||@car -.9 0 .7;r#888 .9 .4 0 .5;>s .6 1.2 1;e💥 .1 1.2 .4 1 1|突然發生了！
he=him=his=himself||Pgirl -1 0 1.05 point 30;Pboy .9 0 1.1 wave;e他#36c .9 3 0 .6 .6|他，他的（男生）
she=her=hers=herself||Pboy -1 0 1.05 point 30;Pgirl .9 0 1.1 wave;e她#e33 .9 3 0 .6 .6|她，她的（女生）
they=them=their=themselves||Pboy -1.5 .3 1 point 40;Pgirl .4 0 1 wave;Pman 1.4 0 1.05 wave;e他們#e33 .9 3 0 1.1 .5|他們，他們的
we=us=our=ours=ourselves||Pboy -1.1 0 1 up;Pgirl 0 0 1 up;Pman 1.2 0 1.05 up;e我們#e33 0 3 0 1.1 .5|我們，我們的
hear||Pboy -.5 0 1.1 mic 20;@speaker 1.3 0 .8;t*#f80 .9 1.6 0 .3 .04 90 /0,0,135;t*#f80 .9 1.6 0 .5 .04 90 /0,0,135|聽到聲音
hey=hi||Pboy -.3 0 1.15 wave;s*#fff 1.1 2.7 0 .5 1.5 .9 .2;eHi!#e33 1.1 2.7 .13 .8 .5|嗨！你好
hit||Pboy -.7 0 1.05 hit 50;_b#c96 0 -1.1 0 .09 .9 .09;>x .2 1.6 1;s#fff 0 1.5 .3 .15|用球棒打球
hold||Pgirl 0 0 1.15 hold;_@toy .2 .2 .4 -1.1|抱著、拿著
homesick||Pgirl -.7 0 1.05 cry;s*#fff 1 2.5 0 .8 1.1 .9 .2;@house 1 .2 .4 2.1|想家，想回家
humble||Pboy 0 0 1.1 shy;e🏆 -1.2 1 0 .8 .8;e沒有啦#36c 1.1 2.7 0 1 .4|得獎了，但是不驕傲
humid|rain|Pman 0 0 1.1 sick;e💦 1 2.3 0 .6 .6;e濕濕的#fff 0 3 0 1.1 .45|空氣濕濕的
hurry=rush=rapid||>x -1.8 1.6 1.6;Pboy 0 0 1.05 run 90;>.;@clock12 0 -1 .5 1.9|快一點！來不及了
hurt=painful=sore||Pboy 0 0 1.1 cry;e🩹 .5 .7 .5 .5 .5;e好痛#e33 1.1 2.5 0 .8 .45|受傷了，好痛
ignore||Pboy -.8 0 1.05 wave 60;Pgirl .9 0 1.05 none 120;e… .9 2.8 0 .6 .4|不理他
importance=important=special=necessary=value=worth||b#fff 0 1.1 0 2 1.6 .1;l#888 .02 -.7 1.5 .07 0 1.5 .07 .7 1.5 .07;b*#fe5 0 1.1 .06 1.5 .3 .02;e重要！#e33 0 1.1 .08 1.1 .35;e⭐ 1.1 2 .1 .7 .7|很重要，要記住
improve||b#9cf -1.1 .3 0 .7 .6 .6;b#5bf 0 .6 0 .7 1.2 .6;b#39e 1.1 1 0 .7 2 .6;e60#e33 -1.1 .9 0 .6 .4;e80#e33 0 1.5 0 .6 .4;e100#e33 1.1 2.3 0 .8 .4|越來越好，進步了
independent||Pboy -.4 0 1.05 cook 20;@pan .7 .5 .5 .8;b#aaa .7 .4 .4 1.2 .7 .8;e自己來#2a3 0 2.9 0 1.1 .45|自己做，不用人幫忙
indicate=mark=underline||b#fff 0 1.1 0 2.4 1.4 .08;eI_like_cats.#333 0 1.3 .06 1.9 .45;>v .2 1 2;b*#e33 .45 1 .06 .8 .06 .02|在下面畫線
individual=unique||s#9ab -1.6 .5 0 .4;s#9ab -.7 .5 0 .4;s#e43 .3 .6 0 .5;s#9ab 1.3 .5 0 .4;>y 0 .2 1.2;e⬇️ .3 1.6 0 .5 .5|只有它不一樣，很特別
influence||b#333 -1.5 .5 0 .15 1 .5;b#333 -.9 .5 0 .15 1 .5 /0,0,-20;b#333 -.2 .5 0 .15 1 .5 /0,0,-40;b#333 .8 .5 0 .15 1 .5;b#333 1.4 .5 0 .15 1 .5;e👉 -2.1 1 0 .6 .6|推一個，後面都跟著倒
information=knowledge=know=understand=meaning||Pgirl -.6 0 1.1 read;_@book .1 .2 .3 -.8;@idea 1 0 .55 1.7;e懂了！#2a3 -.6 3 0 .9 .45|看書，知道了、懂了
into||b#a74 .7 .5 0 1.3 1 1.1;b#631 .7 1.01 0 1.1 .02 .9;>x -1.5 .7 2.4;>>y 2 1 2.4;s#e43 0 .1 0 .3|放進去裡面
introduce||Pwoman -1.1 0 1.05 point 20;Pboy .1 0 1 wave;Pgirl 1.3 0 1 wave;e這是小明#e33 .1 2.8 0 1.4 .45|介紹：這是小明
invite||Pgirl -.8 0 1.05 hold 40;_@card .1 .2 .25 -1;Pboy .9 0 1.05 up -30;e🎂 0 2.8 0 .7 .7|請你來我的生日會
jealous||Pboy 1 0 1.05 angry -40;Pgirl -.9 0 1.05 hold;_@gift 0 .2 .3 -1;e😒 1 2.9 0 .7 .7|她有，我沒有，不開心
jog|grass|@tree -1.5 -1 .8;@tree 1.6 -1 .8;>x -1.8 1.8 4;Pgirl 0 .2 1 run 90|慢慢跑步
just=only=simply||b#c84 0 .05 0 2.2 .1 1.2;@egg 0 0 .5;e只有1個#e33 0 1.7 0 1.4 .5|只有一個
kill||@mosquito 0 0 .7;>y 1.2 .5 .9;e🖐️ 0 1 .5 1 1|打死蚊子
knock||b#a63 .9 1.3 0 1.3 2.6 .15;s!#fc3 .45 1.2 .12 .1;Pboy -.3 .3 1.05 hit 60;e叩叩#e33 .3 2.9 .3 .9 .45|敲門，叩叩叩
latest=modern||@robot -.9 0 .8;@phone 1 0 .7;eNEW#e33 0 2.6 0 1.1 .5|最新的
lay=place=set||b#a63 .5 .5 0 1.8 1 1;>y .7 0 2;@book .6 .1 .35 1;>.;Pgirl -1 .1 1.05 hold 60|把書放在桌上
leadership||Pgirl#e43 1.4 0 1.1 walk 90;b#e43 1.75 2.7 .1 .5 .3 .03;c#853 1.5 2.1 .1 .02 .02 1.4;Pboy .3 0 .8 walk 90;Pboy#f93 -.6 0 .8 walk 90;Pboy#3a6 -1.5 0 .8 walk 90|走在前面帶大家
left-hand||Pboy 0 0 1.2 back;e左手→#e33 -1.6 1.5 .3 1.2 .5|左手，左邊
right-hand||Pboy 0 0 1.2 back;e←右手#e33 1.6 1.5 .3 1.2 .5|右手，右邊
legal||@law -.5 0 .9;e⭕ 1.3 1.5 0 1 1|法律說可以
level||c~#bdf 0 1 0 .7 .7 2;>y -.5 0 3;c#4ae 0 .6 0 .66 .66 1.1;>.;b#333 .75 .5 .1 .2 .03 .03;b#333 .75 1 .1 .2 .03 .03;b#333 .75 1.5 .1 .2 .03 .03;e←#e33 1.3 1.15 0 .6 .5|水有多高？
lie|grass|Pboy 1 0 1.05 sleep 0 .25;@tree -1.5 -1 .8|躺在草地上
lie~2||Pboy 0 0 1.1 none 60;^k#fb8 0 0 .65 .07 .8 /90;e不是我！#e33 1.1 2.8 0 1.2 .45|說謊，鼻子變長了
lift=raise||Pman 0 0 1.1 up;>y -.6 0 2;@box 0 .1 .5 2.5|用力舉高
local||@market 0 0 1|這裡的、當地的
lonely||Pboy 0 0 .9 sad;Pboy#9ab -2.1 -1 .6 up;Pgirl#9ab -1.5 -1 .6 up;e💧 .7 1.9 0 .4 .4|一個人，沒有人陪
look=see||Pboy -.7 0 1.05 point 50;l*#39e .02 -.3 1.9 .3 .3 1.9 .1 .9 1.9 0;@bird 1.4 0 .6 1.9;e👀 -.7 2.9 0 .7 .7|看！有小鳥
lot=several=some||@apple -1.6 0 .4;@apple -.8 .2 .4;@apple 0 0 .4;@apple .8 .2 .4;@apple 1.6 0 .4;@apple -.4 -.5 .4;@apple .5 -.5 .4|有好多個
lucky=opportunity||@luck -.9 0 .9;Pgirl .9 0 1.05 up;e🎁 .9 2.9 0 .6 .6|運氣真好
marry||@couple 0 0 1.1;e💍 0 3 0 .6 .6|結婚
maximum||c~#bdf 0 1 0 .7 .7 2;c#e43 0 .98 0 .66 .66 1.9;eMAX#e33 0 2.5 0 1.1 .5|最多，不能再多了
means=method=solution=solve=way||@puzzle -.8 0 .9;@key 1.2 0 .7;e想到方法#2a3 .2 2.7 0 1.5 .45|解決問題的方法
medium||@shirt -1.6 0 .4;@shirt 0 0 .6;@shirt 2 0 .85;eM#e33 0 1.8 0 .6 .5|不大不小，中間的
meter||@ruler 0 0 1;e1公尺=100公分#e33 0 2 0 2.6 .45|一公尺
minor=secondary_||s#e43 -.8 .9 0 .9;s#39e .9 .3 0 .3;>y 0 .2 1.2;e⬇️ .9 1.1 0 .4 .4|比較小的
miss||>x -.5 2.4 3;@bus 0 -.4 .7;>.;Pboy -1.6 .6 1 run 90|沒趕上公車，錯過了
miss~2||Pgirl -.7 0 1.05 think;s*#fff 1 2.5 0 .8 1.1 .9 .2;Pgranny 1 .1 .45 wave 0 2;@heart 1.7 0 .2 2.9|想念奶奶
monthly||@month 0 0 .9;%t#2a3 1.7 1.2 0 .4 .06 300|每個月一次
weekly||@week 0 0 .9;%t#2a3 2 1.2 0 .4 .06 300|每個星期一次
yearly||@year 0 0 .9;%t#2a3 2 1.2 0 .4 .06 300|每年一次
natural=wild|grass|@forest 0 -.5 .8;@deer 1.9 .7 .6|大自然裡的，野生的
need=require||Pboy -.5 0 1.05 sick;@water 1.1 .1 .7;e需要#e33 0 2.9 0 1 .45|口渴了，需要水
thirsty||Pboy -.5 0 1.05 sick;@sun -1.7 -.8 .4 2.7;@water 1.1 .1 .7|好渴，想喝水
negative||b!#99a 0 .8 0 1.6 .25 .25;e−#e33 0 1.7 0 .8 .5;e👎 1.3 1.7 0 .7 .7|不好的、負面的
nervous||Pgirl 0 0 1.1 sick;e💦 .9 2.6 0 .6 .6;e怦怦#e33 -1 2 0 .8 .45;@heart -1 .1 .3 1.3|好緊張，心跳很快
nod||Pboy 0 0 1.15 nod;e↕️ 1 2.4 0 .6 .7|點點頭
now||@clock12 -.5 0 .9;e現在！#e33 1.3 1.4 0 1.1 .5;>y 0 .2 1;e⬇️ -.5 2.7 0 .5 .5|就是現在
o'clock||@time -.3 0 1;e3點整#e33 1.5 1.3 0 1.1 .5|三點整
obey||@sign -1 -.3 .9;@car .9 .2 .7|看到 STOP 就停，遵守規定
of||@cat 0 0 1;@bell .75 .4 .2 .8;>x .2 0 1.5;e👈 1.9 1 .3 .6 .6|貓的鈴鐺
official||@government 0 0 1|政府的、正式的
formal||Pman#222 -.5 0 1.15 none;b#e33 -.5 1.55 .33 .25 .1 .05;Pwoman#222 .7 0 1.15 none|穿得很正式
omit||eA#333 -1.5 1 0 .6 .7;eB#333 -.6 1 0 .6 .7;>v 0 .5 2;eC#e33 .3 1 0 .6 .7;>.;eD#333 1.2 1 0 .6 .7;b#e33 .3 .5 0 .6 .05 .05|漏掉、省去一個
online||@computer 0 0 1;e🌐 0 1.6 .2 .7 .7;e📶 1.4 2.2 0 .6 .6|在網路上
pale||Pgirl 0 0 1.1 sick;e😰 1.1 2.5 0 .8 .8|臉白白的，不舒服
peaceful|grass|@peace 0 0 .9 1.4;@tree -1.6 -.5 .8;@tree 1.7 -.5 .8|很平靜
pick|grass|@tree .7 -.4 1.1;s#e43 .2 1.7 .5 .15;s#e43 1.1 2 .4 .15;Pgirl -.7 .3 1.05 point 50;s#e43 0 1.5 .6 .15|從樹上採果子
policy=principle||@rule 0 0 1|大家要照著做的規定
pollute||@pollution 0 0 1|把空氣、水弄髒
position||@map 0 0 1;s#e33 .3 2.3 .4 .22;k#e33 .3 1.95 .4 .2 .5 /180|在這個位置
pray=religious_||Pgirl 0 0 1.15 pray;e🙏 1.1 2.4 0 .7 .7|閉上眼睛祈禱
press||b#555 .7 .4 0 1.2 .8 1;>y .15 0 1;c#e33 .7 .85 0 .35 .35 .2;e👇 .7 1.5 .1 .7 .7;>.;Pboy -.9 0 1.05 point 50|按下按鈕
private=secret_||@lock -.7 0 .9;Pgirl 1.1 0 1.05 mic;e噓#36c 1.1 2.9 0 .6 .5|私人的，不給別人看
program||@TV 0 0 1|看電視節目
pronounce||@mouth -.6 0 .8;eB_b_b#e33 1.4 1.6 0 1.3 .6;t*#f80 .6 .9 .2 .3 .04 90 /0,0,-45|把字念出來
propose||Pman -.7 0 1 hold 60;_@ring 0 .15 .2 -1;Pwoman .8 0 1.05 wow -40;@heart 0 0 .4 2.7|求婚：嫁給我好嗎
protect|rain|Pman -.2 0 1.1 hold 20;@umbrella .3 .3 1.1 .9;Pgirl .7 .2 .75 none|撐傘保護她
proud||Pboy 0 0 1.15 flex;e🏅 0 1.5 .45 .5 .6;e✨ 1.1 2.6 0 .7 .7|我做到了，很驕傲
prove||b#fff 0 1.2 0 2.2 1.6 .1;e👣 -.5 1.2 .07 .7 .7;e=#333 .1 1.2 .07 .4 .4;e🐱 .7 1.2 .07 .7 .7;e✔️ 1.2 2.1 .1 .6 .6|有腳印，證明是貓
quarter||c#eb5 0 .7 0 .9 .9 .3 90 /90;e¼#e33 1.5 .9 0 .9 .9;t#ccc 0 .05 0 .9 .03 /90|四分之一塊
range=reach||Pboy -.5 0 1.1 up 20;@shelf 1.1 -.5 .8;e手伸高#e33 -.5 3.2 0 1.1 .4|伸手去拿
reach~2|road|@house 1.8 -.9 .9;>x -2.2 .6 3;@car 0 .3 .6;>.;e到了！#e33 0 2.6 0 1 .5|到達了
rare||@grass 0 0 .8;@luck .2 .4 .5 .4;e很少見#e33 0 2.4 0 1.2 .45|很少見
read||Pgirl 0 0 1.15 read;_@book .15 .25 .32 -.8|看書
ready||Pboy 0 0 1.1 salute;@bag .9 .3 .45;e準備好了！#2a3 0 3 0 1.6 .45|準備好了
recycle||@trash .3 0 1;e♻️ .3 .9 .7 .7 .7;>y 1.2 .3 1.6;c#39e .3 1.9 0 .15 .15 .5|回收瓶子
regard||Pboy -.5 0 1.05 salute 30;Pold .8 0 1.05 wave -20;@heart .1 0 .3 2.7|很尊敬他
relative||@family 0 0 1|家人、親戚
remind||Pwoman -.8 0 1.05 talk 40;Pboy .8 0 .95 wow -30;e☂️ 0 2.9 0 .7 .7;e別忘了！#e33 0 3.5 0 1.3 .45|別忘了帶雨傘
rent||@house -.5 0 1;@key 1.5 .2 .5;e每月$#e33 1.4 2 0 1.1 .45|付錢租房子
responsible||Pboy -.5 0 1.1 sweep 60;_c#a86 0 -.95 0 .04 .04 1;_b#fc5 0 -1.45 0 .4 .25 .15;@trash 1.1 .2 .5;e交給我#2a3 -.2 3 0 1.1 .45|我會做好，負責任
sweep||Pgirl -.4 0 1.1 sweep 60;_c#a86 0 -.95 0 .04 .04 1;_b#fc5 0 -1.45 0 .4 .25 .15;r#a75 .9 .1 .5 .1;r#a75 1.2 .1 .3 .08;r#a75 1 .1 .8 .08|掃地
return||l#e33 .07 -1.2 1.9 0 0 2.5 0 1.2 1.9 0;k#e33 -1.35 1.75 0 .17 .4 /0,0,130;@home -1.4 -.3 .5;>x 1.4 -.7 3;Pboy 0 .3 .8 walk -90|回來、回家
revise||b#fff 0 1.2 0 2.3 1.5 .08;ecatt#333 -.5 1.3 .06 .9 .5;b#e33 -.5 1.3 .07 1 .06 .02;ecat#e33 .6 1.3 .06 .8 .5;@pencil 1.5 .3 .5 .4|寫錯了，改成對的
rob=steal||@thief -.9 0 1;>x .8 0 2;@bag .2 .4 .4 .9;>.;Pwoman 1.5 0 1.05 wow -40|搶走、偷走別人的包包
roll||>x -1.6 1.6 2.4;%t#39e 0 .7 0 .5 .2;%b#fc2 0 .7 0 .8 .12 .1|滾過去
rub||Pboy 0 0 1.1 sad;e👋 .5 1.1 .5 .5 .5;e搓一搓#e33 1.1 2.5 0 1 .4|搓一搓、揉一揉
rude||Pboy -.7 0 1.05 angry 40;Pold .9 0 1.05 sad -30;e👅 -.7 2.9 0 .6 .6|沒有禮貌
scene||@view 0 0 1|漂亮的風景
second||@third 0 0 .9;Pgirl -.85 0 .7 up 0 .7;e2#e33 -.85 2.6 0 .5 .5|第二名
second~2||@clock12 0 0 1;>r 0 -40 1;e滴答#e33 1.3 2.2 0 .8 .45|一秒鐘，滴答
seem||s*#fff 0 2 0 .8 1.5 .9 .7;s*#fff -.8 1.8 0 .5;s*#fff .9 1.9 0 .5;e像兔子？ 0 .7 0 1.5 .5;s*#fff -.3 3 0 .2 .7 2 .6;s*#fff .3 3 0 .2 .7 2 .6|雲看起來像兔子
semester||@school -.9 -.3 .7;@calendar_ 1.5 .2 .7;e9月→1月#e33 .2 2.7 0 1.9 .45|一個學期
serve=service||@waiter -.8 0 1;b#a63 1 .5 0 1.4 1 1;@hamburger 1 .2 .4 1;Pgirl 1.9 -.3 .9 none -50|把餐點送上來，為你服務
shall=will=would||Pboy -.7 0 1.05 think;s*#fff .9 2.6 0 .7 1.3 .9 .2;@plane .9 .1 .3 2.6;e明天#e33 .9 1.6 0 .8 .4|以後要做的事
should||Pboy -.5 0 1.05 nod;_@toothbrush 0 .2 .1 -1;e應該刷牙#e33 0 3 0 1.6 .45;@tooth 1.1 .2 .5|應該要做
sharp||@knife -.5 0 1;@pencil .8 0 1;e⚠️ .1 2.6 0 .6 .5|尖尖的、很利，小心
shine|sky|@sun 0 0 1.1 1.5|太陽照亮大地
shoot|grass|c#888 1.5 1.3 -.2 .05 .05 2.6;b#fff 1.4 2.5 0 .05 .7 .9;t#e43 1.1 2.2 .1 .28 .04 /90;Pboy -1 0 1.05 up 60;>x -.9 1.1 1.6;s#f83 0 2.7 .1 .2|投籃
shut||b#eda 0 1.3 -.1 2 2.6 .1;>s 1 1 9;b#a63 0 1.2 0 1.2 2.3 .1;s!#fc3 .4 1.2 .1 .09;b#fff 0 1.7 .08 .95 .4 .03;eCLOSED#e33 0 1.7 .11 .85 .32|關起來了
side||b#39e 0 .7 0 1.3 1.3 1.3;b*#fc2 .67 .7 0 .03 1.3 1.3;e←#e33 1.4 .8 .3 .8 .6|邊邊、側面
sight||@eye -.8 0 .8;b#fff 1.3 1.1 0 1.1 1.7 .08;eE#333 1.3 1.6 .06 .6 .5;eF_P#333 1.3 1.05 .06 .6 .35;eT_O_Z#333 1.3 .65 .06 .6 .25|看得清楚嗎？
simple||b#fff 0 1.1 0 2.2 1.4 .1;e1+1=？#333 0 1.1 .07 1.7 .6;e😄 1.3 2.2 0 .7 .7|很簡單
since=until=till=within||@clock12 -1.3 0 .65;@time 1.4 0 .6;l#e33 .06 -.5 .8 .2 0 .8 .2 .5 .8 .2;k#e33 .65 .8 .2 .14 .3 /0,0,-90|從這時候到那時候
skinny=slender=slim||@giraffe 0 0 1;e瘦瘦的 1.3 1.6 0 1 .4|瘦瘦、細細的
slip||b~#9df 0 .03 .2 3 .05 1.5;>r 0 70 2;Pboy 0 0 1.05 wow|地板濕濕的，滑倒了
snowy|snow|@house -.7 -.3 1;d#fff -.7 1.2 -.3 .01 1;@winter 1.3 .3 .6|下很多雪
soon||@clock12 -1.1 0 .6;>x -.1 .9 2;@bus .6 0 .5;>.;e快來了#e33 .7 1.9 0 1.1 .45|很快就來了
soul=spirit||@angel 0 0 1|靈魂、精神
spell=spelling||b#e43 -1 .4 0 .7 .7 .7;ec#fff -1 .4 .36 .5 .55;b#39e 0 .4 0 .7 .7 .7;ea#fff 0 .4 .36 .5 .55;b#3a6 1 .4 0 .7 .7 .7;et#fff 1 .4 .36 .5 .55;e🐱 0 1.6 0 .9 .9|一個字母一個字母拼
spread||@bread -.3 0 .8;>x -.5 .5 1.6;b#ccc 0 1.1 .2 .6 .05 .2;b#fc5 0 1 .2 .5 .1 .4|把奶油抹開
stay||@house 0 -.4 1.1;Pgirl .1 .6 .7 wave;e不出門#e33 1.6 1.6 0 1 .4|留在家裡
stingy||Pman -.7 0 1.05 no;_@wallet 0 .15 .3 -1;Pboy .9 0 .9 hold -50;e不給！#e33 -.7 3 0 1 .45|捨不得花錢，不分享
stormy|rain|@storm 0 0 1|刮風下大雨
windy|sky|@wind 0 0 1;>r 0 -14 1.4;@tree -.3 .2 .9|風很大
strange||@fish#3c9 0 .1 .8 .4;l#853 .06 -.3 .3 .2 -.3 .1 .2 -.2 0 .3;l#853 .06 .3 .3 .2 .3 .1 .2 .4 0 .3;e？ 1.2 1.9 0 .6 .6|魚有腳？好奇怪
style||Pgirl#e5a -1.3 0 1 wave;^c#fd8 0 .25 0 .5 .5 .05;^d#fd8 0 .26 0 .3 1;Pgirl#222 0 0 1 wave;^b#111 0 .05 .34 .5 .13 .07;Pgirl#fb3 1.3 0 1 wave;^s#e33 .2 .3 .2 .12|不一樣的風格
survive|sea|@island 0 0 1;Pboy .6 .5 .6 up 0 .3;eSOS#e33 -1 2 0 .9 .45|在小島上活下來
swim|sea|>x -1.5 1.5 4;Pboy .8 0 1.1 swim;l*#fff .03 -.6 .1 .5 -.2 .2 .5 .2 .1 .5|游泳
system||@engine 0 0 1|一個帶動一個，一起運作
talkative||Pgirl -.8 0 1.05 talk 40;Pboy .9 0 1.05 sick -30;e💬 -.9 2.9 0 .7 .7;e💬 -.1 3.2 0 .7 .7;e💬 .6 2.9 0 .7 .7|很愛說話，說不停
thank=express_thanks||Pgirl -.6 0 1.05 bow;Pman .9 0 1.1 wave -30;eThank_you#e33 0 3 0 1.9 .5|謝謝你
that=those||Pboy -1.7 .3 1.05 point 30;@star 1.6 -.8 .5 2;e那個#e33 1.6 3.1 -.8 .9 .45|那個，遠遠的
this=these||Pboy -.5 0 1.05 point 30;@star .7 .3 .45 1.4;e這個#e33 .7 2.3 .3 .9 .45|這個，近近的
toward|grass|@house 1.9 -.5 .9;l#e33 .05 -1.2 .05 .8 -.2 .05 .8 .6 .05 .8;k#e33 .8 .05 .8 .15 .3 /0,0,-90;>x -2 .4 4;Pgirl 0 .3 .9 walk 90|朝著家走
topic||s*#fff 0 2.9 0 .6 1.6 .9 .2;e⚽ 0 2.9 .15 .7 .7;Pboy -1 0 1 talk 30;Pgirl 1 0 1 talk -30|聊什麼？聊足球
trace||s#853 -1.5 .05 0 .16 1.4 .2 .8;s#853 -.9 .05 .4 .16 1.4 .2 .8;s#853 -.3 .05 0 .16 1.4 .2 .8;s#853 .3 .05 .4 .16 1.4 .2 .8;Adog#b74 1.5 .2 .8 0|留下腳印
turn|road|l*#e33 .09 -1 .1 1 .3 .1 .9 .7 .1 0 .7 .1 -1;k#e33 .7 .1 -1.2 .2 .5 /-90;@car -1.5 .9 .6;e↪️ .7 1.5 -1 .7 .7|轉彎
twice||@jump -.9 0 .9;@jump .9 0 .9;e2次#e33 0 2.9 0 .8 .5|兩次
type||@computer 0 -.5 .9;>y .06 0 .5;e🙌 0 .5 .8 1 .7 /0,0,180|打字，答答答
upon||b#a74 0 .5 0 1.3 1 1.1;s#e43 0 1.4 0 .4;>y 0 .2 1.2;e⬇️ 0 2.3 0 .5 .5|在箱子上面
upper||@cabinet 0 0 1;e←上面#e33 1.9 2 0 1.1 .45|上面那一層
wear||Pboy 0 0 1.15 up;>y 1 0 2.4;c#e43 0 1.9 0 .44 .46 .5;c#fff 0 1.66 0 .47 .47 .08|穿上衣服
how||Pboy -.7 0 1.05 think;@puzzle 1 0 .7;e怎麼做？#e33 0 2.9 0 1.4 .5|要怎麼做？
wooden||b#a63 0 .5 0 1.5 1 1;l#742 .02 -.6 .8 .52 0 .7 .52 .6 .8 .52;l#742 .02 -.6 .4 .52 0 .3 .52 .6 .4 .52;@wood 1.9 0 .4|用木頭做的
sometimes|sky|>v 0 .7 4;@sun -1.1 -.5 .6 2.4;>v .7 1 4;@cloud 0 0 .8 3;e💧_💧 0 2.2 .2 .8 .4;>.;Pboy 0 0 1.05 wave|大部分出太陽，有時候陰陰的
anymore||Pman 0 0 1.1 no;b#fff 1.2 1.4 0 .7 .14 .14;b#f93 .78 1.4 0 .2 .14 .14;s*#e43 1.57 1.4 0 .08;+1.6 1.5 0;l#e33 .06 .75 .95 .2 1.2 1.4 .2 1.65 1.85 .2;e不再抽了#e33 0 3 0 1.5 .45|以後不再抽菸了
tip||@waiter .8 0 1 0 -30;Pman -1 0 1.05 hold 50;>y .8 1.2 2;@coin 0 .5 .2;>.;e小費#e33 0 2.9 0 .9 .45|給服務生小費
write||b#a63 0 .8 .7 1.8 .1 .9;b#fff .1 .87 .75 .7 .02 .5;Pgirl 0 0 1.05 write;_c#39e 0 -1 .1 .03 .02 .35|寫字
`.replace(/^\n/, '');
