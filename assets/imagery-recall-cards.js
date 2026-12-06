const IMAGERY_RECALL_CARDS = [
  {
    prompt: '見てみて！これ、おもしろそうじゃない？',
    targets: ["Doesn't this look fun?"],
    dialogue: [
      "A: Hey, look! Doesn't this look fun?",
      'B: Yeah, it does! Wanna give it a try?',
      'A: Absolutely!'
    ],
    scene: '遊園地で友人が楽しそうなアトラクションを指さす'
  },
  {
    prompt: 'ごめん、今髪を乾かしてるんだ！少し待ってて！',
    targets: ["I'm drying my hair right now.", 'Give me a minute!'],
    dialogue: [
      'A: Can I come in for a second?',
      "B: Sorry, I'm drying my hair right now! Give me a minute!"
    ],
    scene: '浴室で髪を乾かしている人と、ドアをノックする友人'
  },
  {
    prompt: 'これってどうかな？\nうーん、たぶんいいんじゃないかな？',
    targets: ['What do you think of this?', "I think it's pretty good."],
    dialogue: [
      'A: What do you think of this?',
      "B: Hmm, I think it's pretty good."
    ],
    scene: '服屋でシャツを見せる友人と、考えてからうなずく友人'
  },
  {
    prompt: 'んー……まあ、そんな感じですね。',
    targets: ["Umm... yeah, that's about it."],
    dialogue: [
      'A: What do you like to do in your free time?',
      "B: I like reading books and playing video games. Umm... yeah, that's about it."
    ],
    scene: 'カフェで趣味の話を笑顔で締めくくる人'
  },
  {
    prompt: 'わあ、ここすごく居心地がいいね！',
    targets: ['cozy'],
    dialogue: [
      'A: Wow, this place is really cozy!',
      'B: Yeah, I could stay here all day.'
    ],
    scene: '暖かな照明のカフェで、柔らかいソファに座ってくつろぐ友人たち'
  },
  {
    prompt: 'ねえ、今日の午後って空いてる？',
    targets: ['Are you free this afternoon?'],
    dialogue: [
      'A: Hey, are you free this afternoon?',
      "B: Yeah! What's up?",
      'A: Wanna grab some coffee?',
      'B: Sure!'
    ],
    scene: '大学の授業が終わって教室を出た学生が、友人をコーヒーに誘う'
  },
  {
    prompt: 'すごくおもしろいよ。とはいえ、ちょっと高すぎるけどね。',
    targets: ['That said,'],
    dialogue: [
      "A: How's the new game?",
      "B: It's really fun. That said, it's a little too expensive."
    ],
    scene: 'ゲームを楽しそうに手に取った人が、値札を見て困った顔をする'
  },
  {
    prompt: 'できることなら乗らないね。',
    targets: ['Not if I can help it.'],
    dialogue: [
      'A: Do you usually take the train during rush hour?',
      'B: Not if I can help it.'
    ],
    scene: '駅のホームで、混雑した電車を見て乗りたくなさそうな人'
  },
  {
    prompt: '充電切れだよ。このスマホ、レンガも同然だね。',
    targets: ['might as well be ～'],
    focus: ['might as well be'],
    dialogue: [
      'A: Can you check the map on your phone?',
      "B: My battery's dead. This phone might as well be a brick."
    ],
    scene: '外出先でスマホが充電切れになり、道を調べられず困る二人'
  },
  {
    prompt: 'たとえ数分だけでも、毎日英語を話すようにしてるんだ。',
    targets: ['make an effort to do something'],
    focus: ['make an effort to speak English'],
    dialogue: [
      'A: How do you practice your English?',
      "B: I make an effort to speak English every day, even if it's just for a few minutes."
    ],
    scene: '忙しい一日の合間に、スマホに向かって英会話を練習する学生'
  },
  {
    prompt: 'イタリア料理がすごく好きだね。特にトマトとチーズを使った料理が好き。',
    targets: ['cuisine'],
    dialogue: [
      "A: What's your favorite type of cuisine?",
      'B: I really like Italian cuisine, especially dishes with tomatoes and cheese.',
      'A: Yeah, I love Italian food too!'
    ],
    scene: 'ピザやブルスケッタを囲み、イタリア料理について話す友人たち'
  },
  {
    prompt: 'IT企業に就職が決まったんだ！来月から働き始めるよ。',
    targets: ['got a job at a tech company', "I'm starting next month."],
    dialogue: [
      'A: What have you been up to lately?',
      "B: I got a job at a tech company! I'm starting next month.",
      'A: Oh, congratulations!'
    ],
    scene: '就職が決まって喜びの拳を突き上げる青年と、驚きながら祝福する友人'
  },
  {
    prompt: 'いろんな文化を経験して視野を広げたいんだ。',
    targets: ['broaden my perspective', 'by experiencing different cultures'],
    dialogue: [
      'I want to broaden my perspective by experiencing different cultures.'
    ],
    scene: '異文化交流会で、料理や楽器に目を輝かせて両手を広げる留学生'
  },
  {
    prompt: 'どこに行っても英語が聞こえるのは初めてなんだ。',
    targets: ["It's my first time hearing", 'everywhere I go'],
    dialogue: [
      "It's my first time hearing English everywhere I go."
    ],
    scene: 'オーストラリアの街角で、周囲の会話に驚き目を見開いて耳に手を当てる留学生'
  },
  {
    prompt: '日本とオーストラリアの違いについて話したいんだ。',
    targets: ['talk about', 'differences between Japan and Australia'],
    dialogue: [
      'I want to talk about differences between Japan and Australia.'
    ],
    scene: 'おにぎりとミートパイを囲み、身振り豊かに違いを語る留学生とホストファミリー'
  }
].map(({prompt,targets,focus=targets,dialogue,scene},index)=>{
  const column=index%4,row=Math.floor(index/4);
  return {
    id:`builtin-imagery-recall-${String(index+1).padStart(2,'0')}`,
    kind:'quiz',mode:'recall',prompt,answer:targets.join(' | '),
    example:dialogue.join('\n'),focus,position:index+1,tags:[],
    illustration:[column*100/3,row*100/3,scene,'recall-reactions']
  };
});
