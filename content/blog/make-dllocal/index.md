---
title: DLsiteのローカルライブラリを作れる「DLlocal」を作った
description: DLsiteが落ちてもそこそこ快適に作品を視聴できるように！
date: 2026-12-20
tags:
  - 開発
emoji: 💾
draft: false
---
## 落ちると困る

まぁDLsiteが落ちたことってあんまりないんですけどね、メンテナンスとかでサービスが一時的に利用できないとかは発生するわけで、そうすると当たり前ですがサービスを利用できなくなります。

買った作品を都度ダウンロードしておけば大丈夫なんでしょうけど、パソコンに置くのはもちろん、音声作品とかはスマホで寝るときに聞くことも多いため、どうする？と。

なのでライブラリを構築できるアプリを作成しました。

## DLlocal

[https://github.com/minittupoyo/dllocal](https://github.com/minittupoyo/dllocal)

こちらになります。

### スタック

バックエンドがGoで、フロントエンドがReactです。

### 機能

* **zipファイルのアップロード**  \
  フロントエンドからzipファイルをアップロードできます。
* **自己解凍形式のアーカイブに対応**  \
  分割ファイルの展開にも対応(フロントエンド側からは非対応)
* **プレイヤー**  \
  音声・動画をアプリ内でそのまま再生できます。
* **ビューワー**  \
  画像・テキスト・PDFをアプリ内でそのまま閲覧可能です。
* **メタデータ取得**  \
  作品の追加時に自動でメタデータを取得します。

他にもあったりはしますが、大体こんな機能がついています。

### 構築方法

```bash
git clone https://github.com/minittupoyo/dllocal.git
cd dllocal
cp docker-compose.example.yml docker-compose.yml
cp .env.example .env
docker compose up -d --build
```

`.env`で認証用のパスワードを設定してください。

### スクショ

![](../../assets/images/blog/make-dllocal/11df1_image.png)

ライブラリ画面(R18/R15作品のカバーはぼかされます)(R18作品のタイトルは私がモザイクをかけています)

![](../../assets/images/blog/make-dllocal/fa27b_image.png)

作品詳細画面

![](../../assets/images/blog/make-dllocal/2f554_image.png)

プレイヤー

![](../../assets/images/blog/make-dllocal/e1d72_image.png)

画像ビューワー(画像は見せられないため塗りつぶされています)

![](../../assets/images/blog/make-dllocal/a649a_image.png)

PDFビューワー(かなり濃いめのモザイク)

## スマホアプリも

Androidスマホ向けですが、DLsiteSoundに相当するアプリも作成しました。

私が音声作品をメインに購入しているから作成したってだけですね。

[https://github.com/minittupoyo/dllocal-sound](https://github.com/minittupoyo/dllocal-sound)

ロック画面・通知でのカバーアートの置き換えや本体スピーカーで再生されないような本家の機能もいくつかあります。

## 著作権に関する注意

* 正規に購入・ダウンロードした作品を、私的使用の範囲(個人または家庭内)で管理する目的でのみ使用してください
* 作品ファイルや展開したデータを第三者に配布・公開・共有することは、著作権法で禁じられています
* インターネットに公開したり、他人がアクセスできる環境で運用したりしないでください
* メタデータとカバー画像はDLsiteの公開ページから取得します。取得した情報の著作権は各権利者に帰属します
* 本ソフトウェアの利用によって生じた問題について、作者は責任を負いません

## おわり

思い立ったが即日って感じで作り始めて数時間で形になるんですからAIは良いですね。素晴らしい！

ほぼ私向けなものになりますので、使うときは自分用にフォークしてから使うのがいいと思います。API系はかなり破壊的な変更を繰り返しているので。

それじゃ！
