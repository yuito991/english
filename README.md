# English Speaking App

GitHub Pagesで公開するための英語学習アプリです。

## 公開ファイル

- `index.html`: GitHub Pagesで表示される本体
- `assets/a2-good-language-learner.js`: A2リスニング教材の本文と段落ごとの再生位置
- `assets/a2-good-language-learner.mp3`: [Kokoro](https://github.com/hexgrad/kokoro) の米国英語音声で生成したナレーション
- `assets/b1-cafe-weekend.js` と `assets/b1-cafe-weekend.mp3`: カフェを題材にしたB1台本と豪州英語のナレーション。音声は [Data Craftsmanの豪州英語Piperモデル](https://huggingface.co/DataCraftsmanAustralia/piper-en_AU-librivox-medium)（Ophelia Darcy、ベース音声 Jenny (Dioco)）で生成。
- `assets/idiom-dialogues.js` と `assets/idiom-dialogues.mp3`: [元動画](https://youtu.be/-hNLtsV4qXk)の文字起こしから抜粋した20表現・38場面。Kokoroの女性音声Heartで一人の用例を読み、対話はAをHeart、Bを男性音声Michaelに割り当てています。初期再生速度は0.85倍です。
- `assets/idiom-practice.js` と `assets/idiom-practice.mp3`: 上記の教材を使った20問の穴埋め。イディオムの直前で無音になり、初期速度0.85倍で約4秒後に正解を含むセリフが流れます。
- `assets/situational-dialogues.js` と `assets/situational-dialogues.mp3`: 日常英会話8場面の英文、和訳、学習フレーズ。音声はEleven v4（A: Talia、B: Darian）で生成。各場面から再生でき、初期速度は0.85倍です。
- `assets/vocab-study-scenes.jpg`: 単語クイズの初期カード5枚に使う生成イラスト。
- `assets/imagery-recall-cards.js`: イメージ想起クイズの15問。日本語の問題文、英語の原文、強調する表現、イラストの位置をまとめています。
- `assets/imagery-recall-reactions.jpg`: 15場面のイラストを並べた4列×4行の画像。遊園地、就職の報告、オーストラリアでの交流などを、文字や吹き出しなしで、表情と身振りを誇張したアニメ風に描いています。左上から問題順に使い、最後の1枠は未使用です。
- `outputs/osaru_english.html`: 作業用の元ファイル
- `outputs/supabase_setup.sql`: Supabase同期用のSQL

## GitHub Pages設定

GitHubのリポジトリで次のように設定します。

1. `Settings` を開く
2. `Pages` を開く
3. `Source` を `Deploy from a branch` にする
4. `Branch` を `main` にする
5. `Folder` を `/ (root)` にする
6. `Save` を押す

公開URLは次の形になります。

```text
https://GitHubユーザー名.github.io/リポジトリ名/
```

## 更新方法

アプリを修正したら、変更した公開ファイルをGitHubに反映します。数分後にスマホとPCの同じURLへ反映されます。リスニング教材の分割や読み上げを変更したときは、台本とMP3をセットで更新してください。

追加したフレーズの同期には、アプリ内のSupabase同期設定を使います。

## 単語クイズ

カードの表は英語表現、裏はイメージ画像と例文です。4段階の自己評価で次回の復習を決めます。「忘れた」は1分後に再出題します。カード本体と評価は既存の同期設定を使い、画像ファイルは端末内のブラウザに保存されます。HTTPS画像URLは他の端末にも共有できます。カードは手入力または「AIにカード作成を頼む」で取り込めます。AI用APIキーは不要です。

「イメージ想起」は別のデッキです。日本語だけを見て思い出し、解答では画像と、学習対象を太字にした会話全文を確認します。3段階で定着度を記録し、復習日が来た苦手なカードを優先して、候補の中からランダムに1問出します。「イメージ想起」を選んで「カード追加」を押すと、日本語・学習対象・会話・画像を追加できます。
