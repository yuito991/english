const LISTENING_RECALL_CARDS = [
  {
    prompt: "朝食には普段クロワッサンとか食べるの？",
    targets: ["pastries"],
    dialogue: [
      "A: Do you usually have pastries for breakfast?",
      "B: Sometimes. I especially love croissants."
    ],
    scene: "カフェのショーケースに山積みになったクロワッサンやデニッシュを見て、目を輝かせながら朝食について尋ねる学生。焼きたての香りに思わず顔がほころぶ。文字・字幕・吹き出しなしのアニメ風。"
  },
  {
    prompt: "このパンケーキ、すごくふわふわだね！",
    targets: ["fluffy"],
    dialogue: [
      "A: These pancakes are so fluffy!",
      "B: I'm glad you like them. I made them this morning."
    ],
    scene: "ホストファミリーの朝食で、雲のようにふっくらしたパンケーキを口に入れ、その軽さと柔らかさに目を見開いて感動する学生。作った人も誇らしげに笑っている。文字・字幕・吹き出しなしのアニメ風。"
  },
  {
    prompt: "あのカフェに行って、そのあと家に帰ろうよ。",
    targets: ["head over","head back"],
    dialogue: [
      "A: What should we do next?",
      "B: Let's head over to that café and then head back home.",
      "A: Sounds good!"
    ],
    scene: "街を歩く二人の学生。一人が楽しそうにカフェを指さしている。カフェへ向かう動きと、そこから自宅へ戻る動きを二つの場面と大きな矢印で対比する。文字・字幕・吹き出しなしのアニメ風。"
  },
  {
    prompt: "何か甘くない食事系のものが食べたい気分だな。",
    targets: ["savoury"],
    dialogue: [
      "A: Would you like a slice of cake?",
      "B: I'm in the mood for something savoury.",
      "A: How about a cheese and mushroom pie?"
    ],
    scene: "華やかなケーキを勧められた学生が首を横に振り、チーズがとろけるきのこ入りのパイを見つけた瞬間、興奮して身を乗り出す。甘いものと食事系の料理を明確に対比する。文字・字幕・吹き出しなしのアニメ風。"
  },
  {
    prompt: "このお店にはオーストラリアらしい品々がたくさんあるね！",
    targets: ["Australiana"],
    dialogue: [
      "A: This shop has a great collection of Australiana!",
      "B: Yeah, look at all those kangaroo figurines and vintage postcards."
    ],
    scene: "カンガルーやコアラの置物、オーストラリアの風景画、歴史を感じさせる工芸品に囲まれ、両手を広げて驚く観光客。オーストラリアならではの文化的な品々が宝の山のように並んでいる。文字・字幕・吹き出しなしのアニメ風。"
  },
  {
    prompt: "このきのこ、土や森を思わせる深みのある風味がするね。",
    targets: ["earthy"],
    dialogue: [
      "A: These mushrooms have a rich, earthy flavour.",
      "B: That's exactly why I love cooking with mushrooms."
    ],
    scene: "焼きたてのきのこを食べ、目を閉じて深い香りに浸る学生。その背後に、雨上がりの森、湿った土、苔、野生のきのこが幻想的に広がる。自然を感じさせる風味への感動を大げさに表現する。文字・字幕・吹き出しなしのアニメ風。"
  },
  {
    prompt: "路地裏にひっそりと素敵な小さなカフェがあるんだよ。",
    targets: ["hidden away"],
    dialogue: [
      "A: Do you know any good cafés around here?",
      "B: There's a lovely little café hidden away in a side street."
    ],
    scene: "にぎやかな大通りから狭い路地に入り、建物の陰に隠れた温かい照明のカフェを発見する二人。宝物を見つけたように目を見開き、興奮して店を指さしている。文字・字幕・吹き出しなしのアニメ風。"
  },
  {
    prompt: "今日は少しどんより曇っているけど、少なくとも雨は降っていないね。",
    targets: ["overcast"],
    dialogue: [
      "A: It's a bit overcast today, but at least it's not raining.",
      "B: We can still go for a walk, then."
    ],
    scene: "朝、外出しようと玄関を出た二人。空全体が巨大な灰色の雲に覆われ、青空がまったく見えない。一人は心配そうに空を見上げ、もう一人は雨が降っていないことに安心して笑っている。文字・字幕・吹き出しなしのアニメ風。"
  },
  {
    prompt: "外はカリカリで、中は柔らかいね！",
    targets: ["crispy"],
    dialogue: [
      "A: How are the roast potatoes?",
      "B: They're crispy on the outside and soft on the inside!"
    ],
    scene: "黄金色に焼けたじゃがいもをかじった瞬間、薄い表面がパリッと割れて細かな破片が飛び散る。断面には柔らかくほくほくした中身が見え、食べた学生は食感の違いに衝撃を受けている。文字・字幕・吹き出しなしのアニメ風。"
  },
  {
    prompt: "それって何かの略なの？",
    targets: ["abbreviation"],
    dialogue: [
      "A: I study at QUT.",
      "B: Is that an abbreviation for something?",
      "A: Yeah, Queensland University of Technology."
    ],
    scene: "大学で初対面の現地学生と話している留学生。聞き慣れない略語に頭を抱えて困惑している。現地学生は長い名前を短くまとめるような身振りをしながら、親切に説明している。文字・字幕・吹き出しなしのアニメ風。"
  },
  {
    prompt: "あとで雨が降ると思うよ。",
    targets: ["I reckon"],
    dialogue: [
      "A: Do you think we should take an umbrella?",
      "B: I reckon it'll rain later.",
      "A: Good idea. I'll grab one."
    ],
    scene: "オーストラリアの住宅の玄関先で、空の向こうに迫る巨大な雨雲を見ながら、自分の判断に基づいて雨を予想する学生。少し自信ありげな表情で空を指さし、友人は慌てて傘を取りに戻る。文字・字幕・吹き出しなしのアニメ風。"
  },
  {
    prompt: "部屋のずっと奥の方にあるよ！",
    targets: ["up the back"],
    dialogue: [
      "A: Where's my bag?",
      "B: It's up the back of the room!",
      "A: Oh, there it is!"
    ],
    scene: "非常に奥行きのある部屋で、自分のバッグを必死に探している学生。ホストファミリーが部屋のはるか奥を大きな身振りで指さす。学生がようやく小さく見えるバッグを発見し、驚いて口を大きく開けている。文字・字幕・吹き出しなしのアニメ風。"
  },
  {
    prompt: "こういうちょっとした飾り物を集めるのが好きなんだ。",
    targets: ["knick-knacks"],
    dialogue: [
      "A: I love collecting little knick-knacks like these.",
      "B: Really? You've already got quite a few!"
    ],
    scene: "小さな動物の置物、ミニチュアの建物、スノードームなどを両腕いっぱいに抱え、幸せそうに頬を赤らめる学生。隣の友人は、その大量の飾り物を見てあきれながらも笑っている。文字・字幕・吹き出しなしのアニメ風。"
  },
  {
    prompt: "さて、そろそろ行かなくちゃ。また明日ね！",
    targets: ["head off"],
    dialogue: [
      "A: It was great chatting with you.",
      "B: Well, I'd better head off. See you tomorrow!",
      "A: See you!"
    ],
    scene: "カフェで友達との会話を楽しんでいた学生が、時計を見て突然立ち上がる。リュックを肩に掛け、出口へ大きく一歩を踏み出しながら笑顔で手を振る。友人たちも名残惜しそうに手を振り返す。今いる場所を離れて出発する動きを強調する。文字・字幕・吹き出しなしのアニメ風。"
  }
].map(({prompt,targets,dialogue,scene},index)=>({
  id:`builtin-listening-recall-${String(index+1).padStart(2,'0')}`,
  kind:'quiz',mode:'listening',prompt,answer:targets.join(' | '),
  example:dialogue.join('\n'),focus:targets,position:index+1,tags:[],
  illustration:[(index%4)*100/3,Math.floor(index/4)*100/3,scene,'recall-listening']
}));
