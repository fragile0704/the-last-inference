// Unlocks follow the playable calendar, not the computer clock. News paraphrases link to their sources.
const wire=[
 ['seat','found','2015.12.11',14,'OpenAI 宣布成立。首份公告列出研究目标和创始团队，Sam Altman 与 Elon Musk 任联合主席。',[[11,'招画插图的人吗？'],[1,'先招一个能看懂桌子安装图的人。']],OAI+'introducing-openai/'],
 ['seat','chair','2015.12.11 · 19:42',1,'day 1. 组装了六把椅子。余下七颗螺丝。',[[0,'很高兴我们有库存。'],[11,'你们有哪把椅子是确定能坐的吗？']]],
 ['seat','one','2015.12.11 · 21:10',0,'给未来十年写了一张清单。第二行是买个开瓶器。',[[1,'第一行？'],[0,'找到昨天买的开瓶器。']]],
 ['入职第二天','bread','2015.12 · 午后',10,'今日例汤来了一桌人，先问能不能拼桌，再问能不能拼两张优惠券。',[[11,'这两个问题的答案居然不同。']]],
 ['future','end','2015.12 · 周末',11,'街角那扇面包窗，每晚收摊前会往外多递一个纸袋。谁知道里面是什么？',[[10,'收据。不要神化本店。']]],
 ['2016.01','late','2016.01',6,'从零开始写一个闹钟。第 1 步，定义「明早」。第 2 步，发现现在已经是明早。',[[1,'欢迎来吃早餐。']]],
 ['route','go','2016.03.15',9,'首尔五番棋结束，AlphaGo 以 4 比 1 战胜李世石。第四局，李世石赢下一局。',[[11,'我爸只保存了第四局的报纸。'],[2,'我也想再看一遍那一局。']],'https://blog.google/innovation-and-ai/products/what-we-learned-in-seoul-with-alphago/'],
 ['route','gym','2016.04.27',14,'OpenAI Gym 测试版推出，为强化学习算法提供一组共同的测试环境。',[[6,'给它一辆车，它能把车开得非常有想象力。']],OAI+'openai-gym-beta/'],
 ['supper','soup','2016.05',10,'如果汤里有一片面包，汤还是汤。逐片增加面包。请问第几片开始算晚餐？',[[6,'把问题反过来。从一条面包里逐勺减汤。'],[11,'你不是店主吗？怎么还在问。']]],
 ['2016.08','dgx','2016.08',12,'黄仁勋将首台 DGX-1 交付给 OpenAI。',[[1,'今天被问得最多的是门有多宽。'],[11,'照片里那件皮衣也有产品编号吗？']],'https://www.top500.org/news/nvidia-delivers-dgx-1-supercomputer-in-a-box-to-openai/'],
 ['2016.12','snow','2016.12',11,'在湾区过冬的唯一证据，是办公室每个人都在室内穿外套。',[[1,'我们怀疑空调的开关接到了隔壁。']]],
 ['rain','taste','2017.06',14,'OpenAI 与 DeepMind 的研究者介绍如何利用人类对两段行为的比较来训练系统。',[[10,'我有两份汤。可以报销吗？']],OAI+'learning-from-human-preferences/'],
 ['2017.08','spoon','2017.08',10,'失物招领。一把黑伞，伞柄贴着「这把会开」。',[[11,'另一把呢？'],[10,'它只会关。']]],
 ['party','camera','2017.12',1,'年度工程事故。相机倒计时十秒。摄影师以为是十分钟。',[[0,'我们终于有一张所有人都笑得很自然的照片。'],[11,'想看。'],[1,'没有征求大家同意，留在屋里吧。']]],
 ['gift','fold','2017.12 · 次日',2,'一只纸鸟站不住，是腿的问题，还是桌子的问题？',[[1,'你换张桌子。'],[2,'换过了。现在怀疑是楼。']]],
 ['2018.04','fare','2018.02',9,'OpenAI 公布新的捐助方，并宣布 Musk 将退出董事会。',[[11,'有人把退董事会看成了公司解散。先点开原文吧。']],OAI+'openai-supporters/'],
 ['sentence','lang','2018.06',14,'OpenAI 发布语言理解研究，先用文本预训练，再面向具体任务进行调整。',[[6,'建议先试着手写一个很小的版本。']],OAI+'language-unsupervised/'],
 ['2018.12','film','2018.12',11,'新年愿望。拍照时别再叫后排的人蹲下了。',[[1,'我已把「后排」从说明里删掉。']]],
 ['lp','gpt2','2019.02.14',14,'GPT-2 研究公布。团队先发布较小版本，分阶段开放的决定引发讨论。',[[11,'公开到哪一步，才算公开？'],[10,'我连菜单都得分两天印。']],OAI+'better-language-models/'],
 ['lp','org','2019.03.11',14,'OpenAI 公布由非营利组织控制的有限回报结构 OpenAI LP。',[[11,'把初创时的公告重新翻出来了。两篇最好一起读。']],OAI+'openai-lp/'],
 ['2019.05','first','2019.05',10,'一位新客人挑了最靠近音箱的座位。她说，只有这样才能听清冰箱有没有跑调。',[[11,'这店的冰箱会降半音。']]],
 ['toast','azure','2019.07.22',9,'微软宣布向 OpenAI 投资十亿美元，并在 Azure 上合作建设计算基础设施。',[[1,'没有人想到剪彩要用剪刀。'],[10,'我有一把。上次借走的盘子也一起带回来。']],OAI+'microsoft-invests-in-and-partners-with-openai/'],
 ['seatmate','oldtable','2019.08',10,'更新：四片。第四片开始，汤就叫晚餐了。',[[6,'三年才跑完？'],[10,'中间换过面包，得从头开始。']]],
 ['postcard','api','2020.06',14,'OpenAI API 开始私测，开发者可以通过接口尝试语言模型。',[[11,'它把我住的街编得很漂亮。真想搬去那儿。']],OAI+'openai-api/'],
 ['pack','fold2','2020.11.30',9,'DeepMind 公布 AlphaFold 在 CASP14 上的结果，蛋白质结构预测引起跨领域关注。',[[11,'我第一次看到两个院系的朋友转发同一条新闻。']],'https://deepmind.google/blog/alphafold-a-solution-to-a-50-year-old-grand-challenge-in-biology/'],
 ['empty','exit','2020.12.29',14,'组织调整公告提及 Dario Amodei 将离开 OpenAI。公告没有解释每个人的私人决定。',[[11,'有一段采访又被剪成了十二秒。完整的在哪？']],OAI+'organizational-update/'],
 ['letter','a','2021.05.28',9,'Anthropic 公布首轮融资，联合创始人中有 Dario Amodei。',[[10,'新办公室离我们远吗？有人还压着一把伞。']],'https://www.anthropic.com/news/anthropic-raises-124-million-to-build-more-reliable-general-ai-systems'],
 ['2022.07','hopper','2022.03.22',12,'GTC 上，黄仁勋介绍 Hopper 架构和 H100。',[[1,'新型号发布时，我先在桌上摊开了卷尺。'],[11,'六年了，你还在量门？']],'https://nvidianews.nvidia.com/news/nvidia-announces-hopper-architecture-the-next-generation-of-accelerated-computing'],
 ['2022.10','course','2022.10',6,'讲一个东西之前，先新建一个空文件。四小时后，终于可以解释第一行为什么这么写。',[[11,'快进到第一行，进度条不够了。']]],
 ['preview','chat','2022.11.30',14,'ChatGPT 以研究预览形式开放。发布说明列出了可能生成貌似合理却错误的回答等局限。',[[10,'让它写明天的菜单。它说我们周三休息。'],[10,'我们从不休息。不过我喜欢这个想法。']],OAI+'chatgpt/'],
 ['launch','new','2022.12',0,'等了好几年的一个电话终于打来了。妈妈问，为什么它管我叫「尊敬的先生」。',[[1,'至少没写错你的名字。'],[11,'它把我介绍成了一座桥。']]],
 ['marchLight','musk','2023.02.17',9,'马斯克在 Twitter 批评 OpenAI 偏离创办时的开放目标，对商业化和微软的影响提出质疑。这是他的公开观点。',[[11,'把 2015 年的公告和 2019 年的结构调整都贴一下吧。'],[10,'我刚翻到了当年那条多出七颗螺丝的推。']],'https://fortune.com/2023/02/17/chatgpt-elon-musk-openai-microsoft-company-regulator-oversight/'],
 ['marchLight','mars','2023.02.17 · 夜',8,'开放。这个词怎么越写越短了？',[[11,'你是说代码，还是那扇门？'],[10,'那扇门我昨天推过。写着拉。']]],
 ['marchLight','four','2023.03.14',14,'GPT-4 研究介绍公开。能接受哪些输入，与当天哪些用户能使用哪些功能，是两个问题。',[[11,'能认出我画的车吗？我妈说像鞋。']],OAI+'gpt-4/'],
 ['2023.05','retro','2023.05',6,'找到七年前那辆小车的代码。作者留了句注释：「这个我明天一定会改。」',[[5,'明天到了吗？'],[6,'时区问题。']]],
 ['2023.08','llama','2023.07.18',9,'Meta 与微软介绍 Llama 2，开放模型权重并提供相应许可条件。',[[6,'有人已经在笔记本上试了。风扇比我先知道消息。']],'https://about.fb.com/news/2023/07/llama-2/'],
 ['2023.08','x','2023.07.24',9,'Twitter 换上 X 标志。许多人仍沿用旧称。',[[11,'蓝鸟不见了，旧截图里还有。']],'https://www.investing.com/news/stock-market-news/bird-has-flown-as-musk-twitter-ceo-yaccarino-say-x-logo-is-here-3131920'],
 ['2023.10','rare','2023.10',5,'那位一路加面包的朋友追问我第四片要切多厚。我决定停止这项长达七年的研究。',[[6,'数据集开放吗？'],[10,'已经吃完了。']]],
 ['fri','board','2023.11.17',14,'董事会宣布 Sam Altman 离任，Mira Murati 出任临时 CEO。有关原因，此时可确认的是公告给出的说法。',[[11,'有人转了一张明天停服的截图，出处呢？'],[10,'找不到。那张图的时间还被裁掉了。']],OAI+'openai-announces-leadership-transition/'],
 ['fri','chair2','2023.11.17 · 23:41',11,'翻到了 2015 年 Greg 关于椅子的旧帖。那时候评论区全在争谁坐第一把。今晚底下又多了几百个人。',[[10,'当年我在那间店打工。今晚我也在。']]],
 ['sat','quiet','2023.11.18',0,'有时候一间屋子会比你以为的小得多。',[[11,'这是说要回去？'],[10,'也可能只是电梯。求你们别再给一句话配十张图了。']]],
 ['sun','updates','2023.11.19',11,'我的帖子被引用成「内部人士称」。我连楼里的洗手间都找不到。',[[10,'你不是昨天还在楼下吗？'],[11,'楼下是公交车站。']]],
 ['mon','silent','2023.11.20 · 夜',2,'手机一直在亮。我还没想好哪一条应该先回。',[[11,'他上次发动态还在问纸鸟的事。'],[10,'别替人补下半句了。']]],
 ['mon','letter','2023.11.20',9,'员工联名信引发关注，公开报道持续更新。转发不等同于签名。',[[11,'请别再把我的名字补进那张表了。']],'https://www.theguardian.com/technology/2023/nov/22/sam-altman-openai-ceo-return-board-chatgpt'],
 ['tue','nightbus','2023.11.21',4,'晚班车还有三分钟。',[[11,'三分钟后会有消息吗？'],[5,'三分钟后会有车。']]],
 ['tue','terms','2023.11.21 · 晚',9,'双方就 Sam 回归达成原则性协议。正式任命仍待后续公告。',[[11,'刚删掉「正式」两个字。'],[10,'今天先收摊，明天再看。']],'https://www.theguardian.com/technology/2023/nov/22/sam-altman-openai-ceo-return-board-chatgpt'],
 ['returnSam','back','2023.11.29',14,'OpenAI 正式宣布 Sam Altman 回归，公布初始新董事会。',[[11,'今天才把这条标成已确认。']],OAI+'sam-altman-returns-as-ceo-openai-has-a-new-initial-board/'],
 ['2024.03','gemini','2023.12.06',9,'Google 介绍 Gemini 系列，发布多模态演示。',[[11,'从今天起我有三个聊天窗口，都让我先描述问题。']],'https://blog.google/innovation-and-ai/technology/ai/google-gemini-ai/'],
 ['2024.03','claude','2024.03.04',9,'Anthropic 发布 Claude 3 系列，公布三个不同规格的模型。',[[10,'原来在靠窗桌上画伞的人，现在名字在新闻里。']],'https://www.anthropic.com/news/claude-3-family'],
 ['2024.03','response','2024.03.05',14,'OpenAI 发表对马斯克诉讼的回应。此文代表公司一方的陈述。',[[11,'回头去读了当年的第一篇公告。']],OAI+'openai-elon-musk/'],
 ['farewell','leave','2024.05.14',9,'Ilya Sutskever 宣布离开 OpenAI。',[[11,'我记得他有条讲折纸的旧动态。找到了。']],'https://techcrunch.com/2024/05/14/ilya-sutskever-openai-co-founder-and-longtime-chief-scientist-departs/'],
 ['album','ssi','2024.06.19',9,'Ilya Sutskever、Daniel Gross 和 Daniel Levy 公布 Safe Superintelligence。',[[10,'有人在店里把纸巾叠成了三只鸟。']],'https://ssi.inc/'],
 ['wake','today','今天',7,'午休计时器响了三次。隔壁的人终于醒了，第一件事是摸摸口袋，看看工牌在不在。',[[11,'替我问问，梦里下雨了吗？']]]
]
function audience(text,parent){
 let author=parent?.by
 if(correction(text,parent))return [11,'收到，刚把你这条也转过去了。']
 if(threads.leak[0].test(text))return [10,'我这儿收到的那张连问号都给裁掉了。']
 if(threads.tired[0].test(text))return [11,'还醒着啊。咱俩谁先下线谁赢。']
 if(threads.tune[0].test(text))return [10,'借我抄一下歌单吧。店里这张快放烂了。']
 if(author===8||/火星|火箭|SpaceX/i.test(text))return [8,'上去之前先把返程票留好。']
 if(author===10||/汤|面包|晚饭|吃|饿/.test(text))return [10,'看到这条的时候还没打烊。给你留靠窗的位子？']
 if(/椅|螺丝/.test(text))return [1,'七颗。还有一颗是我从口袋里摸出来的。']
 if(/雨|伞/.test(text))return [11,'如果你在车站，往左挪半步。那块屋檐不漏。']
 if(/相机|合影|照片/.test(text))return [11,'照片里最右边的人，是不是还举着半块蛋糕？']
 if(parent?.id==='board'||parent?.id==='terms')return [11,'我把截图撤下来了。能贴一下原文吗？']
 if(author===6)return [6,'好问题。我先把例子删到只剩三行，明早再来。']
 if(author===0)return [0,'刚才那条没说清楚。等我想好怎么说。']
 if(author===1)return [1,'我刚试了一遍。好消息是能复现，坏消息也是。']
 if(author===2)return [2,'我想了一下。明天还能换一种问法吗？']
 if(threads.tinkering[0].test(text))return [10,'我叫了个懂行的来。别走。']
 if(threads.weather[0].test(text))return [11,'车站这儿已经挤满了。']
 return [11,text.includes('？')?'蹲一个答案。':parent?'等等，我得往上翻两条。':'差点切错号回你。']
}
